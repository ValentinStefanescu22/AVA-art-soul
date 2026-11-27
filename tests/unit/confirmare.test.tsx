// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import Multumim from "@/app/[lang]/multumim/page";
import ProgramareFacuta from "@/app/[lang]/programare-facuta/page";
import { NotFound } from "@/components/confirmare/NotFound";
import { ATELIERE } from "@/content/ateliere";
import { dateParts, upcoming } from "@/lib/dates";
import { bookedHref } from "@/lib/cal";
import { buildIcs } from "@/lib/ics";
import { PAGES, href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const params = Promise.resolve({ lang: "ro" });

function visit(search: string) {
  window.history.replaceState({}, "", `/ro/multumim${search}`);
}

describe("confirmation pages", () => {
  it("Programarea e făcută: one h1, generic ticket, no calendar button", async () => {
    render(await ProgramareFacuta({ params }));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Programarea e făcută.");
    expect(screen.getByText("Programat")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Adaugă în calendar" })).toBeNull();
  });

  it("Programarea e făcută: after Cal.com, the ticket shows the service, day and hour", async () => {
    const to = bookedHref("/ro/programare-facuta", "sedinta-de-consiliere-90", {
      startTime: "2026-12-03T12:00:00.000Z",
      endTime: "2026-12-03T13:30:00.000Z",
      status: "PENDING",
    });
    window.history.replaceState({}, "", to);
    render(await ProgramareFacuta({ params }));
    expect(
      await screen.findByRole("heading", { level: 2, name: "Ședință de consiliere, 90 de minute" }),
    ).toBeInTheDocument();
    expect(screen.getByText("decembrie")).toBeInTheDocument();
    expect(screen.getByText("ora 14:00 · 90 de minute")).toBeInTheDocument();
    expect(screen.getByText("Alessia Văideanu · așteaptă confirmarea")).toBeInTheDocument();
    expect(screen.getByText("Trimis")).toBeInTheDocument();
  });

  it.each(["?serviciu=constructor&start=2026-12-03T12:00:00Z", "?serviciu=nu-exista", "?start=nu-e-data"])(
    "Programarea e făcută with %j: the generic ticket",
    async (q) => {
      window.history.replaceState({}, "", `/ro/programare-facuta${q}`);
      render(await ProgramareFacuta({ params }));
      expect(screen.getByRole("heading", { level: 2, name: "Programarea ta" })).toBeInTheDocument();
      expect(screen.getByText("Programat")).toBeInTheDocument();
    },
  );

  it("both are kept out of search engines", async () => {
    for (const key of ["multumim", "programareFacuta"] as const) {
      expect(PAGES[key].indexed).toBe(false);
      expect(pageMetadata("ro", key).robots).toMatchObject({ index: false });
    }
  });

  describe("Mulțumim", () => {
    const next = upcoming(ATELIERE).find((a) => a.time)!;

    it("one h1; with a known ?atelier= shows that workshop and the calendar button", async () => {
      visit(`?atelier=${next.id}`);
      render(await Multumim({ params }));
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(await screen.findByRole("heading", { level: 2, name: next.title })).toBeInTheDocument();
      expect(screen.getByText(dateParts(next.date, "ro").month)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Adaugă în calendar" })).toBeInTheDocument();
    });

    it.each(["", "?atelier=nu-exista"])("with %j shows the generic ticket and no calendar button", async (q) => {
      visit(q);
      render(await Multumim({ params }));
      expect(screen.getByRole("heading", { level: 2, name: "Atelierul tău" })).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Adaugă în calendar" })).toBeNull();
    });
  });
});

describe("buildIcs", () => {
  const ics = buildIcs(
    {
      uid: "x",
      title: "Atelier, cu; lut",
      date: "2026-12-06",
      time: "16:00",
      durationHours: 3,
      location: "Cotroceni, sector 6",
    },
    new Date("2026-11-23T10:00:00Z"),
  );
  it("uses Bucharest local times and CRLF line endings", () => {
    expect(ics).toContain("DTSTART;TZID=Europe/Bucharest:20261206T160000\r\n");
    expect(ics).toContain("DTEND;TZID=Europe/Bucharest:20261206T190000\r\n");
    expect(ics.split("\r\n").every((l) => !l.includes("\n"))).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
  });
  it("escapes commas and semicolons, and has the zone as location", () => {
    expect(ics).toContain("SUMMARY:Atelier\\, cu\\; lut\r\n");
    expect(ics).toContain("LOCATION:Cotroceni\\, sector 6\r\n");
  });
});

describe("NotFound", () => {
  it("one h1 and links to existing pages", () => {
    render(<NotFound lang="ro" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Pagina asta s-a crăpat la ardere.");
    expect(screen.getByRole("link", { name: "Acasă" })).toHaveAttribute("href", href("ro", "acasa"));
    expect(screen.getByRole("link", { name: "Ateliere de grup" })).toHaveAttribute(
      "href",
      href("ro", "ateliereDeGrup"),
    );
    expect(screen.getByRole("link", { name: "Ce oferim" })).toHaveAttribute("href", href("ro", "ceOferim"));
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", href("ro", "contact"));
  });
});
