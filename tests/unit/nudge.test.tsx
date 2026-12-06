// @vitest-environment jsdom
// Its own file: the seats answer (lib/seats.ts) is kept for the whole page, so it must start empty here.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OPEN_NEWSLETTER } from "@/components/home/PopupNewsletter";
import { Tickets } from "@/components/servicii/Tickets";

const NOTIFY = "Află primul când apare un nou atelier";
const at = (ymd: string) => vi.useFakeTimers({ now: new Date(`${ymd}T10:00:00Z`), toFake: ["Date"] });
const seats = (s: Record<string, number>) =>
  vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response(JSON.stringify({ seats: s })));
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("the button under the tickets", () => {
  it("is there only once every workshop listed is full, and opens the newsletter pop-up", async () => {
    at("2026-12-19"); // 6 Dec sold out, 13 and 18 past, 20 Dec the only one left
    seats({ "2026-12-20-craciun": 0 });
    const opened = vi.fn();
    window.addEventListener(OPEN_NEWSLETTER, opened);
    render(<Tickets lang="ro" />);
    await userEvent.click(await screen.findByRole("button", { name: NOTIFY }));
    expect(opened).toHaveBeenCalledOnce();
    window.removeEventListener(OPEN_NEWSLETTER, opened);
  });
});
