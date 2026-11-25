// Sending the site's forms (Contact, „Cere o ofertă”) by email, through Web3Forms, plus a copy to our Worker
// (/api/cereri), shown on Alessia's page: if an email is lost or lands in spam, the message is still there.
// The access key is public by design (Web3Forms puts it in the page's HTML) and only lets someone send us an email.
// Until it exists, NEXT_PUBLIC_WEB3FORMS_KEY is empty: `next dev` pretends it worked, a production build answers
// "unavailable" so nobody believes a request went out.
import { EMAIL } from "./newsletter";

export const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export type SendResult = { ok: true } | { ok: false; reason: "network" | "unavailable" };

/**
 * Sends `fields` as an email titled `subject`, and (with `copy`) a copy to the Worker. `botcheck` is the hidden honeypot box: people
 * never see it, so if it is ticked a bot filled the form, and we answer "sent" without sending anything.
 * The answer is the email's: the copy is a safety net and its failure stays silent.
 */
export async function sendForm(
  subject: string,
  fields: Record<string, string>,
  botcheck: boolean,
  {
    key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
    fetchImpl = fetch,
    dev = process.env.NODE_ENV !== "production",
    /** which form, for the copy on Alessia's page; none for seat reservations, which are already there */
    copy,
  }: { key?: string; fetchImpl?: typeof fetch; dev?: boolean; copy?: "contact" | "oferta" } = {},
): Promise<SendResult> {
  if (botcheck) return { ok: true };
  if (!key) {
    if (!dev) return { ok: false, reason: "unavailable" };
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true };
  }
  const email = fetchImpl(WEB3FORMS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: key, subject, from_name: "Site AVA Art & Soul", ...fields }),
  });
  // keepalive: the copy still arrives if the visitor leaves the page right after „Mulțumim”
  if (copy)
    fetchImpl("/api/cereri", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: copy, fields }),
      keepalive: true,
    }).catch(() => {});
  try {
    const res = await email;
    const data = (await res.json().catch(() => ({}))) as { success?: boolean };
    return res.ok && data.success !== false ? { ok: true } : { ok: false, reason: "network" };
  } catch {
    return { ok: false, reason: "network" };
  }
}

// ---- „Cere o ofertă” (Pentru companii): three steps, each checked before going on.

export type OfferInput = {
  goals: string[];
  other: string;
  people: string;
  date: string;
  place: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  consent: boolean;
};
export type OfferField = "people" | "name" | "company" | "email" | "consent";
export type OfferErrors = Partial<Record<OfferField, true>>;

/** The fields each step asks for (step 1, the goals, is optional: some teams don't know yet). */
export const OFFER_STEPS: readonly (readonly OfferField[])[] = [
  [],
  ["people"],
  ["name", "company", "email", "consent"],
];

/** Which of a step's fields are wrong (step is 1-based); empty: go on. */
export function validateOfferStep(step: number, v: OfferInput): OfferErrors {
  const errors: OfferErrors = {};
  for (const f of OFFER_STEPS[step - 1] ?? []) {
    const bad =
      f === "people"
        ? !(Number(v.people) >= 1)
        : f === "email"
          ? !EMAIL.test(v.email.trim())
          : f === "consent"
            ? !v.consent
            : !v[f].trim();
    if (bad) errors[f] = true;
  }
  return errors;
}

/** The email Alessia receives: one readable line per answer, in Romanian. */
export function offerFields(v: OfferInput): Record<string, string> {
  const goals = v.goals.map((g) => (g === "altceva" ? `altceva: ${v.other.trim()}` : g));
  return {
    "Ce își doresc": goals.join(", ") || "—",
    "Număr de persoane": v.people,
    "Dată orientativă": v.date || "—",
    Locație: v.place.trim() || "—",
    Nume: v.name.trim(),
    Firmă: v.company.trim(),
    email: v.email.trim(),
    Telefon: v.phone.trim() || "—",
  };
}

// ---- Contact: three steps (what, message, how to answer), each checked before going on.

export type ContactInput = {
  topics: string[];
  message: string;
  name: string;
  email: string;
  phone: string;
  consent: boolean;
};
export type ContactField = "topics" | "name" | "email" | "consent";
export type ContactErrors = Partial<Record<ContactField, true>>;

/** The fields each step asks for (step 2, the message, is optional). */
export const CONTACT_STEPS: readonly (readonly ContactField[])[] = [["topics"], [], ["name", "email", "consent"]];

/** Which of a step's fields are wrong (step is 1-based); empty: go on. */
export function validateContactStep(step: number, v: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  for (const f of CONTACT_STEPS[step - 1] ?? []) {
    const bad =
      f === "topics"
        ? v.topics.length === 0
        : f === "email"
          ? !EMAIL.test(v.email.trim())
          : f === "consent"
            ? !v.consent
            : !v.name.trim();
    if (bad) errors[f] = true;
  }
  return errors;
}

/** The email Alessia receives: one readable line per answer, in Romanian. */
export function contactFields(v: ContactInput): Record<string, string> {
  return {
    "Ce îl interesează": v.topics.join(", ") || "—",
    Mesaj: v.message.trim() || "—",
    Nume: v.name.trim(),
    email: v.email.trim(),
    Telefon: v.phone.trim() || "—",
  };
}
