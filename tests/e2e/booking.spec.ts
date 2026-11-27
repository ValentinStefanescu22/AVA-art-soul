import { expect, test } from "./pages";

// E8 part 2: the Cal.com calendar on Consiliere / Atelier privat. Tests never reach cal.com: a stand-in embed.js is
// served for https://app.cal.com, so this checks our side (loading when near, the CSP, the booking redirect).
const FAKE_EMBED = `
  window.__calFire = (ns, type, data) => {
    for (const a of window.Cal.ns[ns].q)
      if (a[0] === "on" && a[1].action === type) a[1].callback({ detail: { type, data, namespace: ns } });
  };`;

test.beforeEach(async ({ page }) => {
  await page.route("https://app.cal.com/**", (r) =>
    r.request().url().endsWith("/embed/embed.js")
      ? r.fulfill({ contentType: "text/javascript", body: FAKE_EMBED })
      : r.abort(),
  );
});

test("the calendar loads only near the screen, and a booking ends on Programarea e făcută", async ({
  page,
  problems,
}) => {
  const embed = page.waitForRequest("https://app.cal.com/embed/embed.js");
  await page.goto("/ro/ce-oferim/consiliere");
  expect(await page.evaluate(() => "Cal" in window)).toBe(false); // nothing from Cal.com on the first screen
  await page.locator("#programare").scrollIntoViewIfNeeded();
  await embed;
  await page.waitForFunction(() => "__calFire" in window);

  await page.getByRole("button", { name: /Ședință de consiliere, 60 de minute/ }).click();
  await expect(page.getByRole("link", { name: "Programează-te direct pe cal.com" })).toHaveAttribute(
    "href",
    "https://cal.com/ava-art-soul/sedinta-de-consiliere-60",
  );
  const fire = (data: Record<string, unknown>) =>
    page.evaluate(
      (d) =>
        (window as unknown as { __calFire: (...a: unknown[]) => void }).__calFire(
          "sedinta-de-consiliere-60",
          "bookingSuccessfulV2",
          d,
        ),
      data,
    );
  const slot = { startTime: "2026-12-03T12:00:00.000Z", endTime: "2026-12-03T13:00:00.000Z" };

  // paid session (Stripe in Cal.com): booked but not paid yet, so we stay for Cal.com's payment step
  await fire({ ...slot, status: "ACCEPTED", paymentRequired: true });
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/\/ro\/ce-oferim\/consiliere/);

  await fire({ ...slot, status: "ACCEPTED", paymentRequired: false });
  await expect(page).toHaveURL(/\/ro\/programare-facuta\?serviciu=sedinta-de-consiliere-60&/);
  await expect(page.getByRole("heading", { level: 2, name: "Ședință de consiliere, 60 de minute" })).toBeVisible();
  await expect(page.getByText("ora 14:00 · 60 de minute")).toBeVisible();
  expect(problems).toEqual([]);
});

test("the calendar also loads after arriving by a click from another page (that page's CSP stays)", async ({
  page,
  problems,
}) => {
  await page.goto("/ro");
  const embed = page.waitForRequest("https://app.cal.com/embed/embed.js");
  await page
    .locator('a[href="/ro/ce-oferim/consiliere"]')
    .first()
    .evaluate((a: HTMLAnchorElement) => a.click());
  await expect(page).toHaveURL(/\/ro\/ce-oferim\/consiliere$/);
  await page.locator("#programare").scrollIntoViewIfNeeded();
  await embed;
  await page.waitForFunction(() => "__calFire" in window); // the script ran: the CSP let it in
  expect(problems).toEqual([]);
});
