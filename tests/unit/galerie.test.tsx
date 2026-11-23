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
    for (const p of PHOTOS) if (p.placeholder) expect(p.alt).toMatch(/provizorie/);
  });

  it("starts on all photos, and an album filters the grid", async () => {
    render(await Galerie({ params }));
    const grid = (name: string) => screen.getByRole("list", { name });
    expect(screen.getByRole("heading", { level: 2, name: "Toate fotografiile" })).toBeTruthy();
    expect(within(grid("Toate fotografiile")).getAllByRole("button")).toHaveLength(PHOTOS.length);
    await userEvent.click(screen.getByRole("button", { name: /Piese/ }));
    expect(screen.getByRole("heading", { level: 2, name: "Piese" })).toBeTruthy();
    expect(within(grid("Piese")).getAllByRole("button")).toHaveLength(PHOTOS.filter((p) => p.album === "piese").length);
    expect(screen.getByRole("button", { name: /Piese/ })).toHaveAttribute("aria-pressed", "true");
    expect(ALBUMS[0]!.id).toBe("toate");
  });
});
