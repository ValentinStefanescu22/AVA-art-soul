import { builtPages, expect, test } from "./pages";

// E6, on the real build: the files search engines and link previews fetch are served, and the data is readable.

test("sitemap.xml is served and lists the pages with their language alternates", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.ok()).toBe(true);
  const xml = await res.text();
  expect(xml).toContain("<urlset");
  expect(xml).toMatch(/<loc>[^<]*\/ro\/ce-oferim\/consiliere<\/loc>/);
  expect(xml).toContain('hreflang="x-default"');
  expect(xml).not.toContain("/ro/multumim");
});

for (const path of builtPages())
  test(`${path}: its link preview image is served`, async ({ page, request }) => {
    await page.goto(path);
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toMatch(/\/_img\/og-.+\.jpg$/);
    const res = await request.get(new URL(og!).pathname);
    expect(res.ok()).toBe(true);
    expect(res.headers()["content-type"]).toContain("image/jpeg");
  });

// One page per test: in WebKit, leaving a page while its links still prefetch logs the cancelled requests.
for (const [path, expected] of [
  ["/ro", ["ProfessionalService", "Person"]],
  ["/ro/ce-oferim/ateliere-de-grup", ["BreadcrumbList", "Event"]],
  ["/ro/ce-oferim/consiliere", ["BreadcrumbList"]],
] as const)
  test(`${path}: structured data is valid JSON, no CSP complaint`, async ({ page, problems }) => {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = new Set(blocks.flatMap((b) => [JSON.parse(b)].flat().map((d: { "@type": string }) => d["@type"])));
    expect([...types].sort()).toEqual([...expected].sort());
    expect(problems).toEqual([]);
  });
