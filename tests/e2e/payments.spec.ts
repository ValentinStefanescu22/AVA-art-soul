import { expect, test } from "./pages";

// E8: the tickets talk to the payment Worker (worker/index.ts) on the real build, with the local D1 database.

test("a ticket offers paying by bank transfer, checks the form, and shows where to pay", async ({ page, problems }) => {
  await page.goto("/ro/ce-oferim/ateliere-de-grup");
  const ticket = page.locator("#atelier-2026-12-13-vision-board");
  await ticket.getByRole("button", { name: "Mă înscriu" }).click();
  await expect(ticket.getByRole("link", { name: "Plata cu card" })).toHaveAttribute("href", /stripe\.com/);
  await ticket.getByRole("button", { name: "Plata prin transfer bancar" }).click();
  const dialog = page.getByRole("dialog"); // its name follows its heading: form, then confirmation
  await dialog.getByRole("button", { name: "Rezervă locul" }).click();
  await expect(dialog.getByLabel("Nume și prenume")).toBeFocused();
  await expect(dialog.getByText("Scrie-mi numele tău.")).toBeVisible();

  await dialog.getByLabel("Nume și prenume").fill("Test E2E");
  await dialog.getByLabel("Email").fill("test@example.ro");
  await dialog.getByLabel("Telefon").fill("0700000000");
  await dialog.getByLabel("Adresa de facturare").fill("Str. Lalelelor 1, București");
  await dialog.locator('input[name="terms"]').check();
  await dialog.getByRole("button", { name: "Rezervă locul" }).click();
  await expect(dialog.getByRole("heading", { name: "Locul tău e rezervat" })).toBeVisible();
  await expect(dialog.getByText("120 lei")).toBeVisible();
  await expect(dialog.getByText(/^[0-9A-F]{8}$/)).toBeVisible(); // the payment reference
  expect(problems).toEqual([]);
});

test("the seats API answers for every upcoming workshop", async ({ request }) => {
  const res = await request.get("/api/locuri");
  expect(res.ok()).toBe(true);
  const { seats } = (await res.json()) as { seats: Record<string, number> };
  expect(seats).toHaveProperty("2026-12-06-craciun");
  for (const n of Object.values(seats)) expect(n).toBeGreaterThanOrEqual(0);
});

test("Alessia's page is closed without Cloudflare Access", async ({ request }) => {
  expect((await request.get("/admin")).status()).toBe(403);
});

test("a webhook without Stripe's signature is refused", async ({ request }) => {
  const res = await request.post("/api/stripe/webhook", { data: { type: "checkout.session.completed" } });
  expect(res.status()).toBe(400);
});
