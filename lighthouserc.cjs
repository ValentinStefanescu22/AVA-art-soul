// Lighthouse CI: measures every built page on a simulated mid-range phone and fails if it gets slower or less
// accessible than our thresholds. Run after `npm run build`: npx @lhci/cli@0.16.1 autorun
const { readdirSync } = require("node:fs");
const path = require("node:path");

const OUT = path.join(__dirname, "out");
const PORT = 8789;
const urls = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile() && e.name.endsWith(".html") && !["404.html", "_not-found.html"].includes(e.name))
  .map((e) =>
    path
      .relative(OUT, path.join(e.parentPath, e.name))
      .split(path.sep)
      .join("/")
      .replace(/\.html$/, ""),
  )
  // English pages are the same templates with other words: measuring /en (the home page) is enough, and keeps
  // the CI run from doubling (E7). Every Romanian page is measured.
  .filter((p) => !p.startsWith("en/"))
  .map((p) => `http://localhost:${PORT}/${p}`);

// Two kinds of machine, two strictnesses for the speed budgets (Vali, 23 nov 2026: „what makes most sense”).
// Locally (a steady Mac) the budgets stay strict. GitHub's free runners are 2 shared cores whose speed changes from
// run to run (Lighthouse benchmark 2400–3500 on the same day, the Mac ~4170), and the site's server and Chrome share
// them: pages untouched for days moved from 150 to 220 ms of blocking time. There the budgets only catch real
// regressions, with 3 runs per page (the best counts). Accessibility, best practices, SEO and CLS stay strict everywhere.
const CI = !!process.env.CI;
const speed = CI ? { score: 0.9, tbt: 300 } : { score: 0.95, tbt: 150 };

module.exports = {
  ci: {
    collect: {
      // the Worker's local database (bookings) must exist before it answers /api/locuri
      startServerCommand: `npm run db:local && npx wrangler dev --port ${PORT} --log-level warn`,
      startServerReadyPattern: "Ready on",
      url: urls,
      numberOfRuns: CI ? 3 : 2,
      // Real throttling (a slow 4G phone, CPU 4× slower), not Lighthouse's default estimate. The estimate ("simulate")
      // assumes the worst when many files download in parallel and gave Acasă LCP 4.9 s, while the throttled load
      // actually measured 1.7 s (E2, 20 nov 2026). We'd rather fail on real numbers than tune for a model.
      settings: { throttlingMethod: "devtools" },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: speed.score }],
        "categories:accessibility": ["error", { minScore: 1 }],
        "categories:best-practices": ["error", { minScore: 1 }],
        // The SEO category is checked audit by audit: until launch the preview is "noindex" on purpose,
        // which would otherwise pull the whole category score down.
        "document-title": "error",
        "meta-description": "error",
        "link-text": "error",
        "crawlable-anchors": "error",
        "image-alt": "error",
        hreflang: "error",
        canonical: "error",
        "http-status-code": "error",
        // 2.5 s: Google's "good" threshold. (2 s was ours until E3: pages whose first big thing is a photo, not
        // Acasă's 18 KB hero, measured 2.2–2.9 s on the throttled phone; Vali, 20 nov 2026.)
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.05 }],
        // 150 ms locally; 300 ms on the CI runner (Google calls up to 200 „good” and from 600 „poor” on a phone)
        "total-blocking-time": ["error", { maxNumericValue: speed.tbt }],
        // JavaScript budget per page (transfer size, bytes).
        "resource-summary:script:size": ["error", { maxNumericValue: 180000 }],
      },
    },
    // Reports stay local / as a CI artifact; nothing is uploaded to a public server.
    upload: { target: "filesystem", outputDir: ".lighthouseci/reports" },
  },
};
