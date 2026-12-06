// @vitest-environment jsdom
// Its own file: the seats answer (lib/seats.ts) is kept for the whole page, so it must start empty here.
import { render, screen, waitFor } from "@testing-library/react";
import { Tickets } from "@/components/servicii/Tickets";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it("the newsletter button stays away while a workshop has seats", async () => {
  vi.useFakeTimers({ now: new Date("2026-12-19T10:00:00Z"), toFake: ["Date"] });
  const fetch = vi
    .spyOn(globalThis, "fetch")
    .mockImplementation(async () => new Response(JSON.stringify({ seats: { "2026-12-20-craciun": 3 } })));
  render(<Tickets lang="ro" />);
  await waitFor(() => expect(fetch).toHaveBeenCalled());
  expect(await screen.findByText("Mai sunt 3 locuri libere")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Află primul când apare un nou atelier" })).toBeNull();
});
