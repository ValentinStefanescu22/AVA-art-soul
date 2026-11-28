// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import Cookies from "@/app/[lang]/cookies/page";
import Faq from "@/app/[lang]/intrebari-frecvente/page";
import Inscriere from "@/app/[lang]/inscriere-plata-si-anulare/page";
import Confidentialitate from "@/app/[lang]/politica-de-confidentialitate/page";
import Termeni from "@/app/[lang]/termeni-si-conditii/page";
import { Pieces } from "@/components/legal/Pieces";
import { FAQ_CATEGORIES } from "@/content/ro/intrebari-frecvente";
import { TABS_LABEL } from "@/content/ro/legal/tabs";
import { CONTACT, LEGAL } from "@/content/ro/layout";
import { href } from "@/lib/routes";

const params = Promise.resolve({ lang: "ro" });
type Page = (p: { params: typeof params }) => Promise<ReactElement>;
const PAGES: [string, string, Page][] = [
  ["Întrebări frecvente", "intrebariFrecvente", Faq],
  ["Înscriere, plată și anulare", "inscriere", Inscriere],
  ["Termeni și condiții", "termeni", Termeni],
  ["Politica de confidențialitate", "confidentialitate", Confidentialitate],
  ["Cookies", "cookies", Cookies],
];

describe("the five „Informații” pages", () => {
  it.each(PAGES)("%s: one h1, tabs mark it as the current page", async (title, key, Page) => {
    const { container } = render(await Page({ params }));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(title);
    const tabs = within(screen.getByRole("navigation", { name: TABS_LABEL }));
    expect(tabs.getAllByRole("link")).toHaveLength(5);
    const current = tabs.getAllByRole("link").filter((a) => a.getAttribute("aria-current") === "page");
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent(title);
    expect(current[0]).toHaveAttribute("href", href("ro", key as Parameters<typeof href>[1]));
    for (const a of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      expect(container.querySelector(a.getAttribute("href")!), a.getAttribute("href")!).not.toBeNull();
  });
});

describe("Întrebări frecvente", () => {
  it("lists every category with its count, each link pointing to a real section, and every question", async () => {
    const { container } = render(await Faq({ params }));
    const side = within(screen.getByRole("navigation", { name: "Categorii" }));
    for (const c of FAQ_CATEGORIES) {
      const link = side.getByRole("link", { name: new RegExp(`^${c.label}`) });
      expect(link).toHaveAttribute("href", `#${c.id}`);
      expect(link).toHaveTextContent(String(c.items.length));
      const section = container.querySelector(`#${c.id}`)!;
      expect(section).not.toBeNull();
      expect(within(section as HTMLElement).getByRole("heading", { level: 2, name: c.label })).toBeInTheDocument();
      expect(section.querySelectorAll("details")).toHaveLength(c.items.length);
      for (const item of c.items) expect(within(section as HTMLElement).getByText(item.q)).toBeInTheDocument();
    }
    expect(FAQ_CATEGORIES[0]!.items).toHaveLength(8);
  });

  it("starts with every question closed (as on the canvas) and ends with the card to the contact page", async () => {
    const { container } = render(await Faq({ params }));
    expect(container.querySelectorAll("details[open]")).toHaveLength(0);
    expect(screen.getByRole("link", { name: "Scrie-ne" })).toHaveAttribute("href", "/ro/contact");
  });

  it("renders links inside answers (none of today's answers has one, the pieces still support them)", () => {
    render(<Pieces lang="ro" parts={["Vezi ", { page: "consiliere", text: "consilierea" }, "."]} />);
    expect(screen.getByRole("link", { name: "consilierea" })).toHaveAttribute("href", "/ro/ce-oferim/consiliere");
  });
});

describe("the legal pages", () => {
  it.each([
    ["Înscriere, plată și anulare", Inscriere],
    ["Termeni și condiții", Termeni],
    ["Politica de confidențialitate", Confidentialitate],
  ] as [string, Page][])("%s shows the PFA data from LEGAL", async (_t, Page) => {
    const { container } = render(await Page({ params }));
    const text = container.textContent ?? "";
    expect(text).toContain(LEGAL.company);
    expect(text).toContain(LEGAL.cui);
    expect(text).toContain(LEGAL.office);
    expect(text).toContain(CONTACT.email);
  });

  it("show the last-update date (Claude updates it whenever a legal page changes)", async () => {
    render(await Cookies({ params }));
    expect(screen.getByText(/\d{1,2} \p{L}+ 20\d\d/u)).toBeInTheDocument();
  });

  it("Înscriere keeps the open question for the accountant visible, and never the workshop address", async () => {
    const { container } = render(await Inscriere({ params }));
    expect(container.textContent).toContain("[DE VERIFICAT CU CONTABILA");
    expect(container.textContent).not.toMatch(/Elefterie/i);
  });

  it("Confidențialitate has the data table with its four columns", async () => {
    render(await Confidentialitate({ params }));
    expect(screen.getAllByRole("columnheader").map((h) => h.textContent)).toEqual([
      "Când",
      "Ce date",
      "De ce",
      "Temeiul (GDPR)",
    ]);
  });
});
