import { expect, test } from "./pages";

// E5: Evenimente, Galerie, Contact, the FAQ and legal pages, the confirmations and the 404 page, in a real browser.
// The logic is in tests/unit/{galerie,contact,legal-faq,confirmare}.test.tsx.

test("Evenimente: „În curând” with the newsletter sign-up on the first screen", async ({ page, problems }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ro/evenimente");
  await expect(page.getByRole("heading", { level: 1, name: "Evenimente" })).toBeVisible();
  await expect(page.locator("main").getByRole("button", { name: "Abonează-te" }).first()).toBeInViewport();
  expect(problems).toEqual([]);
});

test("Galerie: an album filters the grid, a photo opens full screen, Esc gives the focus back", async ({
  page,
  problems,
}) => {
  await page.goto("/ro/galerie");
  const grid = page.getByRole("list", { name: "Toate fotografiile" });
  const all = await grid.getByRole("listitem").count();
  await page.getByRole("button", { name: /^Pauza de suflet #1/ }).click();
  const album = page.getByRole("list", { name: "Pauza de suflet #1" });
  await expect(page.getByRole("heading", { level: 2, name: "Pauza de suflet #1" })).toBeInViewport(); // it glided there
  expect(await album.getByRole("listitem").count()).toBeLessThan(all);

  const first = album.getByRole("button").first();
  await first.click();
  const viewer = page.getByRole("dialog");
  await expect(viewer).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(first).toBeFocused();
  expect(problems).toEqual([]);
});

test("Contact: step 1 needs a choice, then the form goes on to the message", async ({ page, problems }) => {
  await page.goto("/ro/contact");
  const next = page.getByRole("button", { name: "Mai departe" });
  await next.click();
  await expect(page.getByText("Alege cel puțin o variantă.")).toBeVisible();
  await page.getByText("Consiliere", { exact: true }).click();
  await next.click();
  await expect(page.getByRole("heading", { name: "Spune-mi mai multe" })).toBeVisible();
  await expect(page.getByText(/Pasul\s*2\s*din 3/)).toBeVisible();
  expect(problems).toEqual([]);
});

// One page per test: in WebKit, leaving a page while its links are still prefetching logs the cancelled requests.
for (const [path, name] of [
  ["/ro/intrebari-frecvente", "Întrebări frecvente"],
  ["/ro/inscriere-plata-si-anulare", "Înscriere, plată și anulare"],
  ["/ro/termeni-si-conditii", "Termeni și condiții"],
  ["/ro/politica-de-confidentialitate", "Politica de confidențialitate"],
  ["/ro/cookies", "Cookies"],
] as const)
  test(`${path}: the FAQ and legal tabs, this page marked`, async ({ page, problems }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
    await expect(page.locator('main a[aria-current="page"]')).toHaveAttribute("href", path);
    expect(problems).toEqual([]);
  });

test("Mulțumim: the paid workshop fills the ticket and can go into the calendar", async ({ page, problems }) => {
  await page.goto("/ro/multumim?atelier=2026-12-06-craciun");
  await expect(page.getByText("Atelier cu tematică de Crăciun")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Adaugă în calendar" }).click();
  expect((await download).suggestedFilename()).toMatch(/\.ics$/);
  expect(problems).toEqual([]);
});

test("Mulțumim without a workshop: no invented date, no calendar button", async ({ page }) => {
  await page.goto("/ro/multumim");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Adaugă în calendar" })).toHaveCount(0);
});

test("an unknown address shows our 404 page, with the menu and a way back", async ({ page }) => {
  const res = await page.goto("/ro/pagina-care-nu-exista");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Pagina asta s-a crăpat la ardere." })).toBeVisible();
  await expect(page.getByRole("navigation").first()).toBeVisible();
  await page.locator("main").getByRole("link", { name: "Acasă" }).click();
  await expect(page).toHaveURL(/\/ro$/);
});
