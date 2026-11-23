import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Every page shows its texts in the page's language: pages and components read them through content(lang)
// (src/content/index.ts), never straight from src/content/ro/. Client components get their texts as props, so that
// the browser doesn't download every text of both languages (nor the date code some of them use).

const SRC = path.resolve(import.meta.dirname, "../../src");

function sources(dir: string): string[] {
  return readdirSync(path.join(SRC, dir), { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && /\.(ts|tsx)$/.test(e.name))
    .map((e) => path.join(e.parentPath, e.name));
}

/** The import statements of a file (multi-line ones joined), without the type-only ones, which leave no code. */
function valueImports(source: string): string[] {
  return [...source.matchAll(/^import\s(?!type\s)[^;]*?\sfrom\s+"([^"]+)";?$/gm)].map((m) => m[1]!);
}

const FILES = [...sources("components"), ...sources("app")].map((f) => ({
  file: path.relative(SRC, f),
  source: readFileSync(f, "utf8"),
}));
const CLIENT = FILES.filter((f) => /^["']use client["']/m.test(f.source));

describe("texts in the page's language", () => {
  it("finds the files and the client components (self-check)", () => {
    expect(FILES.length).toBeGreaterThan(20);
    expect(CLIENT.map((f) => f.file)).toContain(path.join("components", "layout", "Header.tsx"));
    const sample =
      'import "./a.css";\nimport type { Y } from "@/content/ro/b";\nimport {\n  X,\n} from "@/content/ro/a";';
    expect(valueImports(sample)).toEqual(["@/content/ro/a"]);
  });

  it.each(FILES)("$file takes no text values straight from src/content/ro/", ({ source }) => {
    expect(valueImports(source).filter((m) => m.startsWith("@/content/ro/"))).toEqual([]);
  });

  it.each(CLIENT)("$file (client) imports neither the registry nor src/content/ro/", ({ source }) => {
    expect(valueImports(source).filter((m) => m === "@/content" || m.startsWith("@/content/ro"))).toEqual([]);
  });
});
