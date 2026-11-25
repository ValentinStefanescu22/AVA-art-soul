"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import o from "@/components/servicii/offer.module.css";
import type { CONTACT_PAGE } from "@/content/ro/contact";
import {
  CONTACT_STEPS,
  contactFields,
  sendForm,
  validateContactStep,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/forms";
import c from "./contact.module.css";

const noSubscribe = () => () => {};
type Status = "idle" | "sending" | "sent" | "network" | "unavailable";

function read(form: HTMLFormElement): ContactInput {
  const d = new FormData(form);
  const str = (k: string) => String(d.get(k) ?? "");
  return {
    topics: d.getAll("subiect").map(String),
    message: str("mesaj"),
    name: str("nume"),
    email: str("email"),
    phone: str("telefon"),
    consent: d.get("gdpr") === "on",
  };
}

/**
 * The Contact form, three steps like „Cere o ofertă” (same card, same rules: OfferForm): each step is checked before
 * going on, a wrong field gets its message and the focus, sent by email through Web3Forms. Without JavaScript all
 * three steps show one under the other. The texts (`copy`) come from the server page, in its language.
 */
export function ContactForm({ copy: C, privacyHref }: { copy: typeof CONTACT_PAGE; privacyHref: string }) {
  const live = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);

  function check(n: number): boolean {
    const found = validateContactStep(n, read(form.current!));
    setErrors(found);
    const first = CONTACT_STEPS[n - 1]!.find((f) => found[f]);
    if (first) form.current!.querySelector<HTMLElement>(`[data-f="${first}"]`)?.focus();
    return !first;
  }

  function go(n: number) {
    setStep(n);
    setErrors({});
    requestAnimationFrame(() =>
      form.current?.querySelector<HTMLElement>(`[data-s="${n}"] :is(input, textarea)`)?.focus({ preventScroll: true }),
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    if (step < 3) {
      if (check(step)) go(step + 1);
      return;
    }
    if (!check(3)) return;
    setStatus("sending");
    const botcheck = new FormData(form.current!).get("botcheck") === "on";
    const res = await sendForm(C.emailSubject, contactFields(read(form.current!)), botcheck, { copy: "contact" });
    setStatus(res.ok ? "sent" : res.reason);
  }

  if (status === "sent")
    return (
      <div className={o.card} role="status">
        <h2 className={o.doneT} ref={(el) => el?.focus()} tabIndex={-1}>
          {C.done.title}
        </h2>
        <p className={o.doneP}>{C.done.text}</p>
      </div>
    );

  const err = (f: ContactField) =>
    errors[f] ? { "aria-invalid": true as const, "aria-describedby": `ct-${f}-err` } : {};
  const msg = (f: ContactField) =>
    errors[f] && (
      <p className={o.err} id={`ct-${f}-err`}>
        {C.errors[f]}
      </p>
    );
  const shown = (n: number) => !live || n === step;

  return (
    <div className={o.card} data-live={live || undefined} style={{ "--s": step } as CSSProperties}>
      {live && (
        <>
          <div className={o.bar} aria-hidden="true">
            <i />
          </div>
          <p className={o.cnt} aria-live="polite">
            {C.stepBefore}
            <b>{step}</b>
            {C.stepAfter}
          </p>
        </>
      )}
      <noscript>
        <p className={o.err}>{C.noScript}</p>
      </noscript>
      <form ref={form} noValidate onSubmit={onSubmit} aria-busy={status === "sending"}>
        <input className={o.hp} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" />

        <div className={o.st} data-s="1" hidden={!shown(1)}>
          <h2>{C.steps[0]}</h2>
          <p className={c.hint}>{C.hint}</p>
          <fieldset>
            <legend className={o.vh}>{C.topicsLegend}</legend>
            <div className={o.opts}>
              {C.topics.map((t, i) => (
                <label key={t} className={o.ch}>
                  <input
                    type="checkbox"
                    name="subiect"
                    value={t}
                    data-f={i === 0 ? "topics" : undefined}
                    {...err("topics")}
                  />
                  <span>{t}</span>
                </label>
              ))}
            </div>
            {msg("topics")}
          </fieldset>
        </div>

        <div className={o.st} data-s="2" hidden={!shown(2)}>
          <h2>{C.steps[1]}</h2>
          <label className={o.fi}>
            <span className={o.fl}>
              {C.message} <small>{C.optional}</small>
            </span>
            <textarea className={c.msg} name="mesaj" rows={5} />
          </label>
        </div>

        <div className={o.st} data-s="3" hidden={!shown(3)}>
          <h2>{C.steps[2]}</h2>
          <div className={o.grid}>
            <div className={o.fi}>
              <label className={o.fl} htmlFor="ct-nume">
                {C.name}
              </label>
              <input id="ct-nume" data-f="name" type="text" name="nume" autoComplete="name" required {...err("name")} />
              {msg("name")}
            </div>
            <div className={o.fi}>
              <label className={o.fl} htmlFor="ct-email">
                {C.email}
              </label>
              <input
                id="ct-email"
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
            <label className={`${o.fi} ${o.wide}`}>
              <span className={o.fl}>
                {C.phone} <small>{C.optional}</small>
              </span>
              <input type="tel" name="telefon" autoComplete="tel" />
            </label>
          </div>
          <label className={o.ok}>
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
          <p className={o.err} role="alert">
            {C.errors[status]}
          </p>
        )}
        <div className={o.nav}>
          {live && (
            <button type="button" className={o.back} disabled={step === 1} onClick={() => go(step - 1)}>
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
