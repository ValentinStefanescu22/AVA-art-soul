import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// The content rules from CLAUDE.md, as a test: if a text breaks one, `npm test` fails and names the file.

/** Sentences where a normally forbidden word is correct (the legal delimitations required by CLAUDE.md). */
const ALLOWED_PHRASES = [
  "terapia ocupațională", // copii: „nu înlocuiesc logopedia, terapia ocupațională sau kinetoterapia”
  // Atelier privat 1:1, the required disclaimer and its FAQ question (docs/continut-site.md): the therapy a child
  // may need elsewhere, which the workshops do not replace.
  "terapia logopedică",
  "terapia de care are nevoie copilul",
  "terapii experiențiale și artterapie", // Alessia studiază (not a service she offers)
  // The same delimitations in English (E7, src/content/en/**).
  "speech therapy, occupational therapy or physiotherapy",
  "the therapy my child needs",
  "difference between counselling and therapy",
  "by a licensed psychotherapist",
  "experiential therapies and art therapy", // Despre noi: what she studies, not a service
  "Unifying Experiential Psychotherapy", // Despre noi, „Formări”: the master's programme's name
  // Întrebări frecvente, „Generale” (docs/continut-site.md, verbatim): the line between counselling and psychotherapy,
  // which only an authorised psychotherapist offers — i.e. not a service of hers.
  "diferența dintre consiliere și terapie",
  "doar de un psihoterapeut autorizat",
  // Her degrees, named as the diplomas name them (approved canvas copy): facts, not titles or services she offers.
  "cu licență în Psihologie", // Acasă, „Despre”
  "Am absolvit Psihologia", // Despre noi, the opening
  "Licență în Psihologie", // Despre noi, „Formări”
  "Psihodiagnoză, Psihoterapie Experiențială Unificatoare și Dezvoltare Personală", // Despre noi, „Formări”: the master's programme
];

const RULES: { name: string; pattern: RegExp }[] = [
  { name: "ș/ț must use comma below, not cedilla (ş ţ)", pattern: /[şţŞŢ]/ },
  { name: "Alessia is not a psychologist", pattern: /psiholog/i },
  { name: "Alessia is not a psychotherapist", pattern: /psihoterapeut/i },
  { name: "„terapie” / „art-terapie” is not a service offered", pattern: /\b(art-?)?terapi(e|a|i|ei)\b/i },
  { name: "the workshop address is never published", pattern: /Elefterie/i },
  // The same rules for the English pages (E7).
  { name: "Alessia is not a psychologist (EN)", pattern: /psychologist/i },
  { name: "Alessia is not a psychotherapist (EN)", pattern: /psychotherapist/i },
  {
    name: "„therapy” / „art therapy” is not a service offered (EN)",
    pattern: /\b(art[- ]?)?therap(y|ies|ist|ists)\b/i,
  },
  {
    name: "collaborators are „colaboratoare”, not team or co-founders",
    pattern: /co-?fondatoare|co-?organizatoare|echipa AVA|echipa noastră/i,
  },
];

export function contentViolations(text: string): string[] {
  let t = text;
  for (const phrase of ALLOWED_PHRASES) t = t.split(phrase).join("");
  return RULES.filter((r) => r.pattern.test(t)).map((r) => r.name);
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && /\.(ts|tsx)$/.test(e.name))
    .map((e) => path.join(e.parentPath, e.name))
    .filter((f) => !f.includes(`${path.sep}generated${path.sep}`));
}

describe("content rules (CLAUDE.md)", () => {
  it("catch what they should (self-check)", () => {
    expect(contentViolations("Sunt psiholog")).toHaveLength(1);
    expect(contentViolations("ședințe de art-terapie")).toHaveLength(1);
    expect(contentViolations("Atelier de ceramică şi pictură")).toHaveLength(1);
    expect(contentViolations("Strada Elefterie 31")).toHaveLength(1);
    expect(contentViolations("colegele din echipa AVA")).toHaveLength(1);
    expect(contentViolations("I'm a psychologist")).toHaveLength(1);
    expect(contentViolations("Art therapy sessions")).toHaveLength(1);
    expect(contentViolations("therapy sessions with Alessia")).toHaveLength(1);
  });

  it("allow the required legal delimitations", () => {
    expect(contentViolations("Nu înlocuiește psihoterapia sau tratamentul medical.")).toEqual([]);
    expect(contentViolations("Nu înlocuiesc logopedia, terapia ocupațională sau kinetoterapia.")).toEqual([]);
    expect(contentViolations("Studiez terapii experiențiale și artterapie.")).toEqual([]);
    expect(contentViolations("Cere o ofertă pentru echipa ta")).toEqual([]);
  });

  it.each(sourceFiles(path.resolve(import.meta.dirname, "../../src")))("%s follows them", (file) => {
    expect(contentViolations(readFileSync(file, "utf8"))).toEqual([]);
  });
});
