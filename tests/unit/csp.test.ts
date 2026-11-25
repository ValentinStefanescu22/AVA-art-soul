// @ts-expect-error — plain JS build script, tested through its exports
import { buildHeaders, cspFor, inlineScripts, mergeFlight, routeOf, sha256 } from "../../scripts/csp.mjs";

describe("scripts/csp.mjs", () => {
  it("hashes only inline scripts that the browser executes", () => {
    const html = [
      `<script src="/_next/a.js"></script>`,
      `<script>self.__next_f.push([1])</script>`,
      `<script type="application/ld+json">{"@type":"Person"}</script>`,
      `<script type="speculationrules">{"prerender":[]}</script>`,
    ].join("");
    expect(inlineScripts(html)).toEqual(["self.__next_f.push([1])", `{"prerender":[]}`]);
  });

  it("joins Next's back-to-back data scripts into one, in order, and leaves every other script alone", () => {
    const html = [
      `<script src="/_next/a.js" async=""></script>`,
      `<script>(self.__next_f=self.__next_f||[]).push([0])</script>`,
      `<script>self.__next_f.push([1,"a"])</script>`,
      `<script>self.__next_f.push([1,"b"])</script>`,
      `<div></div><script>self.__next_f.push([1,"c"])</script>`,
      `<script type="application/ld+json">{}</script>`,
    ].join("");
    const out = mergeFlight(html);
    expect(inlineScripts(out)).toEqual([
      `(self.__next_f=self.__next_f||[]).push([0]);\nself.__next_f.push([1,"a"]);\nself.__next_f.push([1,"b"])`,
      `self.__next_f.push([1,"c"])`,
    ]);
    expect(out).toContain(`<script src="/_next/a.js" async=""></script>`);
    expect(out).toContain(`<script type="application/ld+json">{}</script>`);
  });

  it("refuses to write a CSP longer than Cloudflare sends", () => {
    const hashes = Array.from({ length: 40 }, (_, i) => sha256(String(i)));
    expect(() => buildHeaders([{ route: "/ro/galerie", hashes }], { indexable: false, analytics: false })).toThrow(
      /\/ro\/galerie: the CSP is \d+ characters/,
    );
  });

  it("produces the standard CSP hash format", () => {
    // echo -n "alert(1)" | openssl dgst -sha256 -binary | base64
    expect(sha256("alert(1)")).toBe("'sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI='");
  });

  it("maps exported files to the URLs Cloudflare serves them at", () => {
    expect(routeOf("ro.html")).toBe("/ro");
    expect(routeOf("ro/ce-oferim/consiliere.html")).toBe("/ro/ce-oferim/consiliere");
    expect(routeOf("404.html")).toBeNull();
  });

  it("never allows unsafe-inline or eval for scripts", () => {
    const csp = cspFor(["'sha256-abc'"], { analytics: false });
    const scriptSrc = csp.split("; ").find((d: string) => d.startsWith("script-src"));
    expect(scriptSrc).toBe("script-src 'self' 'sha256-abc'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
  });

  it("opens only the Cloudflare analytics origins when analytics is on", () => {
    const csp = cspFor([], { analytics: true });
    expect(csp).toContain("script-src 'self' https://static.cloudflareinsights.com");
    expect(csp).toContain("connect-src 'self' https://cloudflareinsights.com");
  });

  it("lets the browser reach the newsletter service only when it is configured", () => {
    expect(cspFor([], { analytics: false, connectTo: ["https://assets.mailerlite.com"] })).toContain(
      "connect-src 'self' https://assets.mailerlite.com",
    );
    expect(cspFor([], { analytics: false })).toContain("connect-src 'self';");
  });

  it("lets only the two booking pages load Alessia's Cal.com calendar", () => {
    const pages = ["/ro/ce-oferim/consiliere", "/en/ce-oferim/atelier-privat", "/ro/contact"].map((route) => ({
      route,
      hashes: [],
    }));
    const rules = buildHeaders(pages, { indexable: false, analytics: false }).split("\n\n").slice(-3);
    expect(rules[0]).toContain("script-src 'self' https://app.cal.com;");
    expect(rules[0]).toContain("frame-src https://app.cal.com;");
    expect(rules[1]).toContain("frame-src https://app.cal.com;");
    expect(rules[2]).not.toContain("cal.com");
    expect(rules[2]).toContain("frame-src 'none';");
  });

  it("tells search engines to stay away until launch", () => {
    const pages = [{ route: "/ro", hashes: [] }];
    expect(buildHeaders(pages, { indexable: false, analytics: false })).toContain("X-Robots-Tag: noindex");
    expect(buildHeaders(pages, { indexable: true, analytics: false })).not.toContain("X-Robots-Tag");
  });
});
