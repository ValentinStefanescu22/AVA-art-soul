import { expect, test } from "./pages";

// E7: the same page in the other language, one click away; English documents say they are English.

test("RO / EN in the header switches to the same page in English and back", async ({ page, isMobile }) => {
  test.skip(isMobile, "on phones the switch is in the menu sheet (next test)");
  await page.goto("/ro/ce-oferim/consiliere");
  await page
    .getByRole("group", { name: "Limba site-ului" })
    .first()
    .getByRole("link", { name: "EN", exact: true })
    .click();
  await expect(page).toHaveURL(/\/en\/ce-oferim\/consiliere$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("counselling", { ignoreCase: true });
  await page
    .getByRole("group", { name: "Site language" })
    .first()
    .getByRole("link", { name: "RO", exact: true })
    .click();
  await expect(page).toHaveURL(/\/ro\/ce-oferim\/consiliere$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ro");
});

test("on phones the switch is in the menu sheet", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phones only");
  await page.goto("/ro/contact");
  await page.getByRole("button", { name: "Deschide meniul" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("English legal pages say the Romanian version is binding", async ({ page }) => {
  await page.goto("/en/termeni-si-conditii");
  await expect(page.getByText(/Romanian version of this page is the legally binding one/)).toBeVisible();
});

test("hreflang links both languages", async ({ page }) => {
  await page.goto("/en/galerie");
  await expect(page.locator('link[rel="alternate"][hreflang="ro"]')).toHaveAttribute("href", /\/ro\/galerie$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en\/galerie$/);
});
