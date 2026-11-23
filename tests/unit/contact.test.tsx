// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "@/app/[lang]/contact/page";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT_PAGE as C } from "@/content/ro/contact";
import { contactFields, validateContactStep, type ContactInput } from "@/lib/forms";

const params = Promise.resolve({ lang: "ro" });
const base: ContactInput = { topics: [], message: "", name: "", email: "", phone: "", consent: false };

describe("the Contact page", () => {
  it("has one h1 and links its channels", async () => {
    render(await Contact({ params }));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Contact");
    expect(screen.getByRole("link", { name: "ava.events.26@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:ava.events.26@gmail.com",
    );
    expect(screen.getByRole("link", { name: "0730 301 996" })).toHaveAttribute("href", "https://wa.me/40730301996");
    expect(screen.getByRole("link", { name: "@ava.art.soul" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/ava.art.soul/",
    );
    expect(screen.getByText("București")).toBeInTheDocument();
  });
});

describe("validateContactStep / contactFields", () => {
  it("needs a topic in step 1, nothing in step 2, name + email + consent in step 3", () => {
    expect(validateContactStep(1, base)).toEqual({ topics: true });
    expect(validateContactStep(1, { ...base, topics: ["Consiliere"] })).toEqual({});
    expect(validateContactStep(2, base)).toEqual({});
    expect(validateContactStep(3, { ...base, email: "ana@" })).toEqual({ name: true, email: true, consent: true });
    expect(validateContactStep(3, { ...base, name: "Ana", email: "ana@exemplu.ro", consent: true })).toEqual({});
  });

  it("writes one readable line per answer", () => {
    const f = contactFields({ ...base, topics: ["Retreat", "Altceva"], name: " Ana ", email: "ana@exemplu.ro" });
    expect(f).toMatchObject({ "Ce îl interesează": "Retreat, Altceva", Mesaj: "—", Nume: "Ana", Telefon: "—" });
  });
});

describe("<ContactForm>", () => {
  const next = () => screen.getByRole("button", { name: C.next });

  it("blocks step 1 without a topic, then goes step to step, nothing lost going back", async () => {
    const u = userEvent.setup();
    render(<ContactForm copy={C} privacyHref="/ro/politica-de-confidentialitate" />);
    await u.click(next());
    const first = screen.getByRole("checkbox", { name: C.topics[0]! });
    expect(first).toHaveAttribute("aria-invalid", "true");
    expect(first).toHaveAccessibleDescription(C.errors.topics);
    expect(first).toHaveFocus();
    await u.click(screen.getByRole("checkbox", { name: "Consiliere" }));
    await u.click(next());
    expect(screen.getByText(C.steps[1]!)).toBeVisible();
    await u.type(screen.getByRole("textbox", { name: /Mesaj/ }), "Bună!");
    await u.click(next());
    expect(screen.getByText(C.steps[2]!)).toBeVisible();
    await u.click(screen.getByRole("button", { name: C.back }));
    expect(screen.getByRole("textbox", { name: /Mesaj/ })).toHaveValue("Bună!");
  });

  it("sends the message and says thank you", async () => {
    const u = userEvent.setup();
    render(<ContactForm copy={C} privacyHref="/ro/politica-de-confidentialitate" />);
    await u.click(screen.getByRole("checkbox", { name: "Retreat" }));
    await u.click(next());
    await u.click(next());
    await u.click(screen.getByRole("button", { name: C.submit }));
    expect(screen.getByRole("textbox", { name: C.name })).toHaveFocus();
    expect(screen.getByRole("textbox", { name: C.name })).toHaveAccessibleDescription(C.errors.name);
    await u.type(screen.getByRole("textbox", { name: C.name }), "Ana Pop");
    await u.type(screen.getByRole("textbox", { name: C.email }), "ana@exemplu.ro");
    await u.click(screen.getByRole("button", { name: C.submit }));
    expect(screen.getByRole("checkbox", { name: /Sunt de acord/ })).toHaveFocus();
    await u.click(screen.getByRole("checkbox", { name: /Sunt de acord/ }));
    await u.click(screen.getByRole("button", { name: C.submit }));
    expect(screen.getByRole("button", { name: C.sending })).toBeDisabled();
    // no Web3Forms key in tests: the dev stand-in answers after a moment
    expect(await screen.findByRole("heading", { name: C.done.title }, { timeout: 2000 })).toHaveFocus();
  });
});
