import { expect, test } from "./pages";

// E4: the six service pages, in a real browser (layout, CSS :has(), focus) — the logic is in tests/unit/servicii.test.tsx.

const SERVICES = [
  "ateliere-de-grup",
  "pentru-companii",
  "consiliere",
  "atelier-privat",
  "retreaturi",
  "scoli-si-copii",
];

for (const slug of SERVICES)
  test(`/ro/ce-oferim/${slug}: the main action is on the first screen (launch checklist 1)`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await page.goto(`/ro/ce-oferim/${slug}`);
    const hero = page.locator("main section").first();
    const action = hero.locator("a[class*=accent], button[type=submit]").first();
    await expect(action).toBeInViewport();
  });

test("„Cere o ofertă”: „Altceva” opens a field, and the steps go on only when answered", async ({ page, problems }) => {
  await page.goto("/ro/ce-oferim/pentru-companii#oferta");
  const form = page.locator("#oferta");
  const other = form.getByRole("textbox", { name: "Spune-ne ce" });
  await expect(other).toBeHidden();
  await form.getByText("Altceva", { exact: true }).click();
  await expect(other).toBeVisible();

  await form.getByRole("button", { name: "Mai departe" }).click();
  await expect(form.getByRole("heading", { name: "Despre echipă" })).toBeVisible();
  await form.getByRole("button", { name: "Mai departe" }).click();
  const people = form.getByRole("spinbutton", { name: "Număr de persoane" });
  await expect(people).toBeFocused();
  await expect(form.getByText("Scrie câte persoane sunt în echipă.")).toBeVisible();
  await page.keyboard.type("12");
  await page.keyboard.press("Enter");
  await expect(form.getByRole("heading", { name: "Cum vă contactăm" })).toBeVisible();
  await expect(form.getByText(/Pasul\s*3\s*din 3/)).toBeVisible();
  expect(problems).toEqual([]);
});
