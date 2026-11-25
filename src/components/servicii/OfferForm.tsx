"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import type { COMP_OFERTA } from "@/content/ro/servicii/pentru-companii";
import {
  OFFER_STEPS,
  offerFields,
  sendForm,
  validateOfferStep,
  type OfferErrors,
  type OfferField,
  type OfferInput,
} from "@/lib/forms";
import s from "./offer.module.css";

const noSubscribe = () => () => {};
type Status = "idle" | "sending" | "sent" | "network" | "unavailable";

/** Reads the form's current answers (the inputs keep their own values: nothing is lost between steps). */
function read(form: HTMLFormElement): OfferInput {
  const d = new FormData(form);
  const str = (k: string) => String(d.get(k) ?? "");
  return {
    goals: d.getAll("scop").map(String),
    other: str("altceva"),
    people: str("persoane"),
    date: str("data"),
    place: str("locatie"),
    name: str("nume"),
    company: str("firma"),
    email: str("email"),
    phone: str("telefon"),
    consent: d.get("gdpr") === "on",
  };
}

/**
 * „Cere o ofertă” one question at a time, like Typeform (CompOferta4Pasi): a progress bar, three steps, „Înapoi” and
 * „Mai departe”. Each step is checked before going on; a wrong field gets its message and the focus. Sent by email
 * through Web3Forms (src/lib/forms.ts). Before JavaScript runs, all three steps show one under the other.
 * The texts (`copy`) come from the server page, in its language.
 */
export function OfferForm({ copy: C, privacyHref }: { copy: typeof COMP_OFERTA; privacyHref: string }) {
  const live = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<OfferErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);

  /** Checks a step; on a mistake, focuses the first wrong field and returns false. */
  function check(n: number): boolean {
    const found = validateOfferStep(n, read(form.current!));
    setErrors(found);
    const first = OFFER_STEPS[n - 1]!.find((f) => found[f]);
    if (first) form.current!.querySelector<HTMLElement>(`[data-f="${first}"]`)?.focus();
    return !first;
  }

  function go(n: number) {
    setStep(n);
    setErrors({});
    // after React shows the step: its first field takes the focus, without jumping the page
    requestAnimationFrame(() =>
      form.current?.querySelector<HTMLElement>(`[data-s="${n}"] :is(input, textarea)`)?.focus({ preventScroll: true }),
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    // „Mai departe” is the submit button of steps 1–2 too, so Enter in a field also goes on
    if (step < 3) {
      if (check(step)) go(step + 1);
      return;
    }
    if (!check(3)) return; // steps 1–2 were checked on the way here
    setStatus("sending");
    const v = read(form.current!);
    const botcheck = new FormData(form.current!).get("botcheck") === "on";
    const res = await sendForm(C.emailSubject, offerFields(v), botcheck, { copy: "oferta" });
    setStatus(res.ok ? "sent" : res.reason);
  }

  if (status === "sent")
    return (
      <div className={s.card} role="status">
        <h3 className={s.doneT} ref={(el) => el?.focus()} tabIndex={-1}>
          {C.done.title}
        </h3>
        <p className={s.doneP}>{C.done.text}</p>
      </div>
    );

  const err = (f: OfferField) =>
    errors[f] ? { "aria-invalid": true as const, "aria-describedby": `of-${f}-err` } : {};
  const msg = (f: OfferField) =>
    errors[f] && (
      <p className={s.err} id={`of-${f}-err`}>
        {C.errors[f]}
      </p>
    );
  const shown = (n: number) => !live || n === step;

  return (
    <div className={s.card} data-live={live || undefined} style={{ "--s": step } as CSSProperties}>
      {live && (
        <>
          <div className={s.bar} aria-hidden="true">
            <i />
          </div>
          <p className={s.cnt} aria-live="polite">
            {C.stepBefore}
            <b>{step}</b>
            {C.stepAfter}
          </p>
        </>
      )}
      <noscript>
        <p className={s.err}>{C.noScript}</p>
      </noscript>
      <form ref={form} noValidate onSubmit={onSubmit} aria-busy={status === "sending"}>
        {/* the honeypot: hidden from people and screen readers, only bots tick it */}
        <input className={s.hp} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" />

        <div className={s.st} data-s="1" hidden={!shown(1)}>
          <h3>{C.steps[0]}</h3>
          <fieldset>
            <legend className={s.vh}>{C.goalsLegend}</legend>
            <div className={s.opts}>
              {C.goals.map((g) => (
                <label key={g} className={s.ch}>
                  <input type="checkbox" name="scop" value={g} />
                  <span>{g}</span>
                </label>
              ))}
              <label className={`${s.ch} ${s.alt}`}>
                <input type="checkbox" name="scop" value="altceva" />
                <span>{C.otherGoal}</span>
              </label>
            </div>
            <label className={`${s.fi} ${s.altx}`}>
              <span className={s.fl}>{C.otherLabel}</span>
              <textarea name="altceva" rows={3} />
            </label>
          </fieldset>
        </div>

        <div className={s.st} data-s="2" hidden={!shown(2)}>
          <h3>{C.steps[1]}</h3>
          <div className={s.grid}>
            <div className={s.fi}>
              <label className={s.fl} htmlFor="of-persoane">
                {C.people}
              </label>
              <input
                id="of-persoane"
                data-f="people"
                type="number"
                name="persoane"
                min={1}
                inputMode="numeric"
                required
                {...err("people")}
              />
              {msg("people")}
            </div>
            <div className={s.fi}>
              <label className={s.fl} htmlFor="of-data">
                {C.date}
              </label>
              <input id="of-data" type="date" name="data" />
            </div>
            <label className={`${s.fi} ${s.wide}`}>
              <span className={s.fl}>{C.place}</span>
              <input type="text" name="locatie" placeholder={C.placePlaceholder} />
            </label>
          </div>
        </div>

        <div className={s.st} data-s="3" hidden={!shown(3)}>
          <h3>{C.steps[2]}</h3>
          <div className={s.grid}>
            <div className={s.fi}>
              <label className={s.fl} htmlFor="of-nume">
                {C.name}
              </label>
              <input id="of-nume" data-f="name" type="text" name="nume" autoComplete="name" required {...err("name")} />
              {msg("name")}
            </div>
            <div className={s.fi}>
              <label className={s.fl} htmlFor="of-firma">
                {C.company}
              </label>
              <input
                id="of-firma"
                data-f="company"
                type="text"
                name="firma"
                autoComplete="organization"
                required
                {...err("company")}
              />
              {msg("company")}
            </div>
            <div className={s.fi}>
              <label className={s.fl} htmlFor="of-email">
                {C.email}
              </label>
              <input
                id="of-email"
                data-f="email"
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                {...err("email")}
              />
              {msg("email")}
            </div>
            <label className={s.fi}>
              <span className={s.fl}>
                {C.phone} <small>{C.optional}</small>
              </span>
              <input type="tel" name="telefon" autoComplete="tel" />
            </label>
          </div>
          <label className={s.ok}>
            <input data-f="consent" type="checkbox" name="gdpr" required {...err("consent")} />
            <span>
              {C.consentBefore}
              <Link href={privacyHref}>{C.consentLink}</Link>
              {C.consentAfter}
            </span>
          </label>
          {msg("consent")}
        </div>

        {(status === "network" || status === "unavailable") && (
          <p className={s.err} role="alert">
            {C.errors[status]}
          </p>
        )}
        <div className={s.nav}>
          {live && (
            <button type="button" className={s.back} disabled={step === 1} onClick={() => go(step - 1)}>
              {C.back}
            </button>
          )}
          <Button variant="accentOnDark" type="submit" disabled={status === "sending"}>
            {status === "sending" ? C.sending : step < 3 && live ? C.next : C.submit}
          </Button>
        </div>
      </form>
    </div>
  );
}
