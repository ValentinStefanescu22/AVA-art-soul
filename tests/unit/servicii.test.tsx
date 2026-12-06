// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import AtelierPrivat from "@/app/[lang]/ce-oferim/atelier-privat/page";
import AteliereDeGrup from "@/app/[lang]/ce-oferim/ateliere-de-grup/page";
import Consiliere from "@/app/[lang]/ce-oferim/consiliere/page";
import PentruCompanii from "@/app/[lang]/ce-oferim/pentru-companii/page";
import Retreaturi from "@/app/[lang]/ce-oferim/retreaturi/page";
import ScoliCopii from "@/app/[lang]/ce-oferim/scoli-si-copii/page";
import { OfferForm } from "@/components/servicii/OfferForm";
import { seatsText } from "@/lib/seats";
import { Tickets } from "@/components/servicii/Tickets";
import { ATELIERE } from "@/content/ateliere";
import { COMP_OFERTA } from "@/content/ro/servicii/pentru-companii";
import { offerFields, sendForm, validateOfferStep, type OfferInput } from "@/lib/forms";
import { keepOpen } from "./open-workshop";

// the examples below: 6 December open and paid by card, 18 December by bank transfer only
keepOpen("2026-12-06-craciun", { stripe: { url: "https://buy.stripe.com/test_x", linkId: "plink_test" } });
keepOpen("2026-12-18-craciun", { stripe: null });

const params = Promise.resolve({ lang: "ro" });
const PAGES: [string, (p: { params: typeof params }) => Promise<ReactElement>][] = [
  ["Ateliere de grup", AteliereDeGrup],
  ["Pentru companii", PentruCompanii],
  ["Consiliere 1:1", Consiliere],
  ["Dezvoltare prin artă", AtelierPrivat],
  ["Retreaturi", Retreaturi],
  ["Pentru școli și copii", ScoliCopii],
];

describe("the service pages", () => {
  it("Consiliere: the session types choose the Cal.com calendar, with a direct link as a fallback", async () => {
    render(await Consiliere({ params }));
    const types = within(screen.getByRole("group", { name: "Ședințele" })).getAllByRole("button");
    expect(types.map((b) => b.getAttribute("aria-pressed"))).toEqual(["true", "false", "false"]);
    const link = screen.getByRole("link", { name: "Programează-te direct pe cal.com" });
    expect(link).toHaveAttribute("href", "https://cal.com/ava-art-soul/discutie-de-cunoastere");
    await userEvent.click(types[1]!);
    expect(types[1]).toHaveAttribute("aria-pressed", "true");
    expect(link).toHaveAttribute("href", "https://cal.com/ava-art-soul/sedinta-de-consiliere-60");
  });

  it("Dezvoltare prin artă: adults and children, 1 to 3 in all, pick the Cal.com type for that mix and its price", async () => {
    render(await AtelierPrivat({ params }));
    const party = screen.getByRole("group", { name: "Cine vine" });
    const link = screen.getByRole("link", { name: "Programează-te direct pe cal.com" });
    const sum = within(party).getByRole("status");
    const btn = (n: string) => within(party).getByRole("button", { name: n });
    expect(link).toHaveAttribute("href", "https://cal.com/ava-art-soul/dezvoltare-prin-arta-1-adult");
    expect(sum).toHaveTextContent("1 adult250 lei");
    expect(btn("Mai puțin: Adulți")).toHaveAttribute("aria-disabled", "true"); // never 0 people
    await userEvent.click(btn("Mai mult: Copii și adolescenți"));
    await userEvent.click(btn("Mai mult: Adulți"));
    expect(sum).toHaveTextContent("2 adulți, 1 copil720 lei");
    expect(link).toHaveAttribute("href", "https://cal.com/ava-art-soul/dezvoltare-prin-arta-2-adulti-1-copil");
    expect(btn("Mai mult: Adulți")).toHaveAttribute("aria-disabled", "true"); // 3 at most
    await userEvent.click(btn("Mai mult: Adulți"));
    expect(sum).toHaveTextContent("2 adulți, 1 copil720 lei");
    await userEvent.click(btn("Mai puțin: Adulți"));
    await userEvent.click(btn("Mai puțin: Adulți"));
    await userEvent.click(btn("Mai mult: Copii și adolescenți"));
    expect(sum).toHaveTextContent("2 copii440 lei");
    expect(link).toHaveAttribute("href", "https://cal.com/ava-art-soul/dezvoltare-prin-arta-2-copii");
  });

  it.each(PAGES)("%s: one h1, and every link to #section has its section", async (title, Page) => {
    const { container } = render(await Page({ params }));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(title);
    for (const a of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      expect(container.querySelector(a.getAttribute("href")!), a.getAttribute("href")!).not.toBeNull();
  });

  it.each(PAGES.filter(([t]) => t !== "Retreaturi"))("%s ends with its FAQ, first answer open", async (_, Page) => {
    const { container } = render(await Page({ params }));
    const faq = container.querySelector("#intrebari")!;
    expect(within(faq as HTMLElement).getByRole("heading", { name: "Întrebări frecvente" })).toBeInTheDocument();
    expect(faq.querySelector("details")).toHaveAttribute("open");
  });

  it("Consiliere keeps the line between counselling and psychotherapy (CLAUDE.md)", async () => {
    render(await Consiliere({ params }));
    expect(screen.getByText(/nu înlocuiește psihoterapia sau tratamentul medical/)).toBeInTheDocument();
  });

  it("Dezvoltare prin artă says the workshops don't replace the child's therapy (CLAUDE.md)", async () => {
    render(await AtelierPrivat({ params }));
    expect(
      screen.getAllByText(/nu înlocuiesc terapia logopedică, ocupațională sau kinetoterapia/).length,
    ).toBeGreaterThan(0);
  });
});

describe("<Tickets>", () => {
  afterEach(() => vi.useRealTimers());
  const at = (ymd: string) => vi.useFakeTimers({ now: new Date(`${ymd}T10:00:00Z`), toFake: ["Date"] });

  it("lists this month's workshops and the ones after, nearest first; a past one shows full", () => {
    at("2026-11-20");
    const { container, unmount } = render(<Tickets lang="ro" />);
    const items = screen.getAllByRole("article");
    expect(items).toHaveLength(ATELIERE.filter((a) => a.date >= "2026-11-01").length);
    expect(items[0]).toHaveAccessibleName("Atelier de ceramică & socializare"); // 15 November, already past
    const past = within(container.querySelector("#atelier-2026-11-15-socializare") as HTMLElement);
    expect(past.getByText("Sold out")).toBeInTheDocument();
    expect(past.queryByRole("button", { name: "Mă înscriu" })).toBeNull();
    unmount();
    at("2026-12-01"); // the month is over: November's workshop is gone
    render(<Tickets lang="ro" />);
    expect(document.querySelector("#atelier-2026-11-15-socializare")).toBeNull();
  });

  it("a full workshop keeps its stamp and points to the next one with seats, not to a button", () => {
    at("2026-11-01");
    const { container } = render(<Tickets lang="ro" />);
    const full = container.querySelector("#atelier-2026-11-15-socializare")!;
    expect(within(full as HTMLElement).getByText("Sold out")).toBeInTheDocument();
    expect(within(full as HTMLElement).queryByRole("link", { name: "Mă înscriu" })).toBeNull();
    expect(within(full as HTMLElement).getByRole("link", { name: /Vezi următorul atelier/ })).toHaveAttribute(
      "href",
      "#atelier-2026-12-06-craciun",
    );
  });

  it("one „Mă înscriu” opens the payment choices; Escape closes them and gives the focus back", async () => {
    at("2026-11-20");
    const { container } = render(<Tickets lang="ro" />);
    const xmas = within(container.querySelector("#atelier-2026-12-06-craciun") as HTMLElement);
    const btn = xmas.getByRole("button", { name: "Mă înscriu" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(xmas.queryByRole("link", { name: "Plata cu card" })).toBeNull();
    await userEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    const craciun = ATELIERE.find((a) => a.id === "2026-12-06-craciun")!;
    expect(xmas.getByRole("link", { name: "Plata cu card" })).toHaveAttribute("href", craciun.stripe!.url);
    await userEvent.keyboard("{Escape}");
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(btn).toHaveFocus();
  });

  it("writes the seats left the Romanian way", () => {
    const c = {
      one: "Ultimul loc liber",
      many: "Mai sunt {n} locuri libere",
      manyDe: "Mai sunt {n} de locuri libere",
      none: "Ocupat",
    };
    expect(seatsText(1, c)).toBe("Ultimul loc liber");
    expect(seatsText(7, c)).toBe("Mai sunt 7 locuri libere");
    expect(seatsText(20, c)).toBe("Mai sunt 20 de locuri libere");
    expect(seatsText(0, c)).toBe("Ocupat");
  });

  it("shows the seats left live, and offers the bank transfer even without a Stripe link", async () => {
    at("2026-11-20");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({ seats: { "2026-12-06-craciun": 2, "2026-12-13-vision-board": 8, "2026-12-18-craciun": 8 } }),
      ),
    );
    const { container } = render(<Tickets lang="ro" />);
    const xmas = within(container.querySelector("#atelier-2026-12-06-craciun") as HTMLElement);
    expect(await xmas.findByText("Mai sunt 2 locuri libere")).toHaveAttribute("data-few", "true");
    const later = within(container.querySelector("#atelier-2026-12-18-craciun") as HTMLElement);
    expect(await later.findByText("Mai sunt 8 locuri libere")).not.toHaveAttribute("data-few");
    await userEvent.click(later.getByRole("button", { name: "Mă înscriu" }));
    expect(later.queryByRole("link", { name: "Plata cu card" })).toBeNull();
    expect(later.getByRole("button", { name: "Plata prin transfer bancar" })).toBeInTheDocument();
    vi.restoreAllMocks();
  });

  it("December tickets get the string of lights, and show the time and where", () => {
    at("2026-11-20");
    const { container } = render(<Tickets lang="ro" />);
    const xmas = container.querySelector("#atelier-2026-12-06-craciun")!;
    expect(xmas.querySelectorAll("i")).toHaveLength(17);
    expect(
      within(xmas as HTMLElement).getByText(/ora 16:00 · Strada Sfântul Elefterie 31, Cotroceni, sector 5/),
    ).toBeInTheDocument();
    expect(container.querySelector("#atelier-2026-12-18-craciun")).toHaveTextContent("ora 18:30");
    expect(container.querySelector("#atelier-2026-12-13-vision-board")).toHaveTextContent("KINK coffee, sector 3");
  });

  it("says so when no date is set", () => {
    at("2030-01-01");
    render(<Tickets lang="ro" />);
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByText(/o anunț în curând/)).toBeInTheDocument();
  });
});

describe("the offer form's rules", () => {
  const ok: OfferInput = {
    goals: ["O pauză reală", "altceva"],
    other: "  un atelier de Crăciun ",
    people: "12",
    date: "",
    place: "",
    name: "Ana Pop",
    company: "Firma SRL",
    email: "ana@firma.ro",
    phone: "",
    consent: true,
  };

  it("checks each step's own fields; the goals are optional", () => {
    expect(validateOfferStep(1, { ...ok, goals: [] })).toEqual({});
    expect(validateOfferStep(2, { ...ok, people: "" })).toEqual({ people: true });
    expect(validateOfferStep(2, { ...ok, people: "0" })).toEqual({ people: true });
    expect(validateOfferStep(3, { ...ok, name: " ", email: "ana@", consent: false })).toEqual({
      name: true,
      email: true,
      consent: true,
    });
    expect(validateOfferStep(3, ok)).toEqual({});
  });

  it("writes the email in readable lines", () => {
    const f = offerFields(ok);
    expect(f["Ce își doresc"]).toBe("O pauză reală, altceva: un atelier de Crăciun");
    expect(f["Dată orientativă"]).toBe("—");
    expect(f.email).toBe("ana@firma.ro");
  });
});

describe("sendForm", () => {
  const json = (body: unknown, status = 200) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

  it("never sends what a bot filled in, but tells it all went well", async () => {
    const fetchImpl = json({ success: true });
    expect(await sendForm("s", {}, true, { key: "k", fetchImpl })).toEqual({ ok: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("without a key: unavailable in production (nobody believes it was sent)", async () => {
    expect(await sendForm("s", {}, false, { key: "", dev: false })).toEqual({ ok: false, reason: "unavailable" });
  });

  it("posts the key, the subject and the fields to Web3Forms", async () => {
    const fetchImpl = json({ success: true });
    expect(await sendForm("Cerere", { Nume: "Ana" }, false, { key: "k", fetchImpl })).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0]!;
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(JSON.parse(init.body)).toMatchObject({ access_key: "k", subject: "Cerere", Nume: "Ana" });
    expect(fetchImpl).toHaveBeenCalledTimes(1); // no copy unless asked (seat reservations are already on her page)
  });

  it("with `copy`, also sends the answers to Alessia's page; its failure doesn't change the answer", async () => {
    const fetchImpl = vi.fn((url: string) =>
      url === "/api/cereri"
        ? Promise.reject(new TypeError("offline"))
        : Promise.resolve(new Response(JSON.stringify({ success: true }))),
    );
    expect(
      await sendForm("Cerere", { Nume: "Ana" }, false, { key: "k", fetchImpl: fetchImpl as never, copy: "oferta" }),
    ).toEqual({
      ok: true,
    });
    const [url, init] = fetchImpl.mock.calls[1] as unknown as [string, RequestInit];
    expect(url).toBe("/api/cereri");
    expect(init.keepalive).toBe(true);
    expect(JSON.parse(String(init.body))).toEqual({ kind: "oferta", fields: { Nume: "Ana" } });
  });

  it("reports a refused or failed request as a network problem", async () => {
    expect(await sendForm("s", {}, false, { key: "k", fetchImpl: json({ success: false }) })).toEqual({
      ok: false,
      reason: "network",
    });
    expect(await sendForm("s", {}, false, { key: "k", fetchImpl: json({}, 500) })).toEqual({
      ok: false,
      reason: "network",
    });
    const offline = vi.fn().mockRejectedValue(new TypeError("offline"));
    expect(await sendForm("s", {}, false, { key: "k", fetchImpl: offline })).toEqual({ ok: false, reason: "network" });
  });
});

describe("<OfferForm>", () => {
  const C = COMP_OFERTA;
  const next = () => screen.getByRole("button", { name: C.next });

  it("goes one step at a time and stops on a missing answer, with the message on the field", async () => {
    const u = userEvent.setup();
    render(<OfferForm copy={COMP_OFERTA} privacyHref="/ro/politica-de-confidentialitate" />);
    expect(screen.getByText(C.steps[0]!)).toBeVisible();
    expect(screen.getByText(C.steps[1]!)).not.toBeVisible();
    await u.click(screen.getByRole("checkbox", { name: "Altceva" }));
    await u.click(next());
    expect(screen.getByText(C.steps[1]!)).toBeVisible();
    await u.click(next());
    const people = screen.getByRole("spinbutton", { name: C.people });
    expect(people).toHaveAttribute("aria-invalid", "true");
    expect(people).toHaveAccessibleDescription(C.errors.people);
    expect(people).toHaveFocus();
    await u.type(people, "10");
    await u.click(next());
    expect(screen.getByText(C.steps[2]!)).toBeVisible();
    await u.click(screen.getByRole("button", { name: C.back }));
    expect(screen.getByText(C.steps[1]!)).toBeVisible();
    expect(people).toHaveValue(10); // nothing lost going back
  });

  it("sends the request and says thank you", async () => {
    const u = userEvent.setup();
    render(<OfferForm copy={COMP_OFERTA} privacyHref="/ro/politica-de-confidentialitate" />);
    await u.click(next());
    await u.type(screen.getByRole("spinbutton", { name: C.people }), "8");
    await u.click(next());
    await u.click(screen.getByRole("button", { name: C.submit }));
    expect(screen.getByRole("textbox", { name: C.name })).toHaveFocus();
    await u.type(screen.getByRole("textbox", { name: C.name }), "Ana Pop");
    await u.type(screen.getByRole("textbox", { name: C.company }), "Firma SRL");
    await u.type(screen.getByRole("textbox", { name: C.email }), "ana@firma.ro");
    await u.click(screen.getByRole("checkbox", { name: /Sunt de acord/ }));
    await u.click(screen.getByRole("button", { name: C.submit }));
    expect(screen.getByRole("button", { name: C.sending })).toBeDisabled();
    // no Web3Forms key in tests: the dev stand-in answers after a moment
    expect(await screen.findByRole("heading", { name: C.done.title }, { timeout: 2000 })).toHaveFocus();
  });
});
