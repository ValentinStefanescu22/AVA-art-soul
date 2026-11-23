import { readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");

describe("CI", () => {
  it("runs the end-to-end tests in the Playwright image of the same version as @playwright/test", () => {
    const ci = readFileSync(path.join(root, ".github/workflows/ci.yml"), "utf8");
    const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
    const version = pkg.devDependencies["@playwright/test"].replace(/^[\^~]/, "");
    // a newer @playwright/test (Dependabot) needs the matching image, or its browsers are missing
    expect(ci).toContain(`mcr.microsoft.com/playwright:v${version}-noble`);
  });
});
