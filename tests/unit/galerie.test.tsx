// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Galerie from "@/app/[lang]/galerie/page";
import { ALBUMS, PHOTOS } from "@/content/galerie";

const params = Promise.resolve({ lang: "ro" });

describe("Galerie", () => {
  it("has one h1 and an alt on every image", async () => {
    const { container } = render(await Galerie({ params }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Galerie");
    for (const img of container.querySelectorAll("img")) expect(img.hasAttribute("alt")).toBe(true);
  });

  it("starts on all photos; an album filters the grid and glides to it", async () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    render(await Galerie({ params }));
    const grid = (name: string) => screen.getByRole("list", { name });
    expect(screen.getByRole("heading", { level: 2, name: "Toate fotografiile" })).toBeTruthy();
    expect(within(grid("Toate fotografiile")).getAllByRole("button")).toHaveLength(PHOTOS.length);
    const one = "Pauza de suflet #1";
    await userEvent.click(screen.getByRole("button", { name: new RegExp(one) }));
    expect(screen.getByRole("heading", { level: 2, name: one })).toBeTruthy();
    expect(within(grid(one)).getAllByRole("button")).toHaveLength(PHOTOS.filter((p) => p.album === "pauza-1").length);
    expect(screen.getByRole("button", { name: new RegExp(one) })).toHaveAttribute("aria-pressed", "true");
    await vi.waitFor(() => expect(scroll).toHaveBeenCalledWith({ block: "start" }));
    expect(ALBUMS[0]!.id).toBe("toate");
    // one album per workshop, plus all photos; every photo belongs to one of them
    expect(ALBUMS.map((a) => a.id)).toEqual(["toate", "liceu-1", "pauza-2", "pauza-1"]);
    for (const p of PHOTOS) expect(ALBUMS.some((a) => a.id === p.album)).toBe(true);
    // each thumbnail shows its own photo (looked up by id, not by place in the list)
    for (const b of within(grid(one)).getAllByRole("button")) {
      const p = PHOTOS.find((x) => b.getAttribute("aria-label")!.endsWith(x.alt))!;
      expect(b.querySelector("img")!.getAttribute("src")).toContain(p.image);
    }
  });
});
