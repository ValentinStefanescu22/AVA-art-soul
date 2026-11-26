"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, Chevron } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { withTodos } from "@/components/ui/Todo";
import type { GRUP_TRANSFER } from "@/content/ro/servicii/ateliere-de-grup";
import { sendForm } from "@/lib/forms";
import { EMAIL } from "@/lib/newsletter";
import { liveSeats, seatsText } from "@/lib/seats";
import t from "./tickets.module.css";
import s from "./transfer.module.css";

type Copy = { signUp: string; payCard: string; soldOut: string; nextOne: string; transfer: typeof GRUP_TRANSFER };
type Props = {
  workshopId: string;
  title: string;
  /** The Stripe Payment Link; without one, „Mă înscriu” offers only the bank transfer (or Contact, seats unknown). */
  cardHref?: string;
  contactHref: string;
  soldOut: boolean;
  /** „Vezi următorul atelier” target when full (the next ticket with seats), if any. */
  nextHref?: string;
  copy: Copy;
  termsHref: string;
  bank: { beneficiary: string; name: string; iban: string };
  /** BCP 47 tag for the deadline's date and time („ro-RO”, „en-GB”). */
  dateTag: string;
};
type Field = "name" | "email" | "phone" | "address" | "terms";
type Done = { reference: string; amountLei: number; expiresAt: number };

/**
 * A ticket's actions: one „Mă înscriu” that opens two choices (Vali, 25 nov 2026): pay by card (Stripe) or hold the
 * seat for a bank transfer (once the Worker answers with the seats left). „Sold out” as the seats run out.
 */
export function TicketActions(p: Props) {
  const T = p.copy.transfer;
  const [left, setLeft] = useState<number | null>(null);
  const [errors, setErrors] = useState<Partial<Record<Field | "form", string>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [menu, setMenu] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const pick = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let on = true;
    liveSeats().then((all) => on && all && setLeft(all[p.workshopId] ?? 0));
    return () => {
      on = false;
    };
  }, [p.workshopId]);

  // The choices close on Escape (focus back on „Mă înscriu”) and on a tap anywhere else.
  useEffect(() => {
    if (!menu) return;
    const out = (e: PointerEvent) => !pick.current?.contains(e.target as Node) && setMenu(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      pick.current?.querySelector<HTMLElement>("button")?.focus();
    };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [menu]);

  const full = p.soldOut || left === 0;
  if (full) {
    return (
      <>
        {p.nextHref && (
          <a className={t.alt} href={p.nextHref}>
            {p.copy.nextOne} <ArrowDown className={t.dn} />
          </a>
        )}
        <span className={t.stamp}>{p.copy.soldOut}</span>
      </>
    );
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = {
      name: String(d.get("name") ?? "").trim(),
      email: String(d.get("email") ?? "").trim(),
      phone: String(d.get("phone") ?? "").trim(),
      address: String(d.get("address") ?? "").trim(),
      terms: d.get("terms") === "on",
      photoConsent: d.get("photo") === "on",
      botcheck: d.get("botcheck") === "on",
    };
    const found: Partial<Record<Field, string>> = {};
    if (!v.name) found.name = T.errors.name;
    if (!EMAIL.test(v.email)) found.email = T.errors.email;
    if (!v.phone) found.phone = T.errors.phone;
    if (!v.address) found.address = T.errors.address;
    if (!v.terms) found.terms = T.errors.terms;
    setErrors(found);
    const first = (["name", "email", "phone", "address", "terms"] as Field[]).find((f) => found[f]);
    if (first) return form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();

    setSending(true);
    try {
      const res = await fetch("/api/rezervare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workshopId: p.workshopId, ...v }),
      });
      const data = (await res.json().catch(() => ({}))) as Partial<Done> & { ok?: boolean; reason?: string };
      if (!data.ok || !data.reference) {
        setErrors({
          form: data.reason === "full" ? T.errors.full : data.reason === "busy" ? T.errors.busy : T.errors.network,
        });
        if (data.reason === "full") setLeft(0);
        return;
      }
      setDone({ reference: data.reference, amountLei: data.amountLei ?? 0, expiresAt: data.expiresAt ?? 0 });
      if (left !== null) setLeft(left - 1);
      // Alessia hears about it by email (Web3Forms), the same way as the other forms. A failure here is not the
      // visitor's problem: the seat is held and the reservation is on her page.
      void sendForm(
        T.emailSubject + p.title,
        {
          Atelier: p.title,
          Referință: data.reference,
          Nume: v.name,
          email: v.email,
          Telefon: v.phone,
          "Adresa de facturare": v.address,
          "Acord foto": v.photoConsent ? "da" : "nu",
          "Suma (lei)": String(data.amountLei ?? ""),
          // one tap from the email to her page, where she marks it paid once the money arrives
          "Marchează plata aici": `${location.origin}/admin`,
        },
        v.botcheck,
      );
    } catch {
      setErrors({ form: T.errors.network });
    } finally {
      setSending(false);
    }
  }

  const err = (f: Field) =>
    errors[f] ? (
      <p className={s.err} id={`${p.workshopId}-${f}-e`}>
        {errors[f]}
      </p>
    ) : null;
  const described = (f: Field) =>
    errors[f] ? { "aria-describedby": `${p.workshopId}-${f}-e`, "aria-invalid": true } : {};
  const until = done
    ? new Intl.DateTimeFormat(p.dateTag, {
        timeZone: "Europe/Bucharest",
        weekday: "long",
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(done.expiresAt))
    : "";

  return (
    <div className={s.acts}>
      {p.cardHref || left !== null ? (
        <div className={s.pick} ref={pick}>
          <Button
            variant="accent"
            type="button"
            aria-expanded={menu}
            aria-controls={`${p.workshopId}-pay`}
            onClick={() => setMenu((m) => !m)}
          >
            {p.copy.signUp}
            <Chevron className={s.chev} />
          </Button>
          <ul className={s.menu} id={`${p.workshopId}-pay`} hidden={!menu}>
            {p.cardHref && (
              <li>
                <a href={p.cardHref}>{p.copy.payCard}</a>
              </li>
            )}
            {left !== null && (
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    dlg.current?.showModal();
                  }}
                >
                  {T.open}
                </button>
              </li>
            )}
          </ul>
        </div>
      ) : (
        <Button variant="accent" href={p.contactHref}>
          {p.copy.signUp}
        </Button>
      )}
      {left !== null && (
        <>
          {/* the seats left, live, on every ticket: few left (3 or less) in terracotta */}
          <p className={s.left} data-few={left <= 3 || undefined}>
            {seatsText(left, T.seats)}
          </p>
          <dialog ref={dlg} className={s.dlg} aria-labelledby={`${p.workshopId}-tr-h`}>
            <button type="button" className={s.x} aria-label={T.close} onClick={() => dlg.current?.close()}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
            {done ? (
              <div className={s.done} role="status">
                <h2 id={`${p.workshopId}-tr-h`}>{T.done.title}</h2>
                <p>{T.done.text}</p>
                <dl>
                  <dt>{T.done.amount}</dt>
                  <dd>
                    <span>{done.amountLei} lei</span>
                    <CopyButton
                      text={String(done.amountLei)}
                      label={`${T.done.copy}: ${T.done.amount}`}
                      copied={T.done.copied}
                    />
                  </dd>
                  <dt>{T.done.to}</dt>
                  <dd>
                    <span>{p.bank.beneficiary}</span>
                    <CopyButton
                      text={p.bank.beneficiary}
                      label={`${T.done.copy}: ${T.done.to}`}
                      copied={T.done.copied}
                    />
                  </dd>
                  <dt>{T.done.iban}</dt>
                  <dd className={s.mono}>
                    <span>{withTodos(p.bank.iban)}</span>
                    <CopyButton text={p.bank.iban} label={`${T.done.copy}: ${T.done.iban}`} copied={T.done.copied} />
                  </dd>
                  <dt>{T.done.bank}</dt>
                  <dd>{p.bank.name}</dd>
                  <dt>{T.done.reference}</dt>
                  <dd className={s.mono}>
                    <b className={s.ref}>{done.reference}</b>
                    <CopyButton
                      text={done.reference}
                      label={`${T.done.copy}: ${T.done.reference}`}
                      copied={T.done.copied}
                    />
                  </dd>
                  <dt>{T.done.until}</dt>
                  <dd>{until}</dd>
                </dl>
                <p className={s.note}>{T.done.note}</p>
              </div>
            ) : (
              <form ref={form} onSubmit={submit} noValidate>
                <h2 id={`${p.workshopId}-tr-h`}>{T.title}</h2>
                <p className={s.lead}>
                  {p.title} · {T.lead}
                </p>
                <label htmlFor={`${p.workshopId}-name`}>{T.name}</label>
                <input id={`${p.workshopId}-name`} name="name" autoComplete="name" {...described("name")} />
                {err("name")}
                <label htmlFor={`${p.workshopId}-email`}>{T.email}</label>
                <input
                  id={`${p.workshopId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  {...described("email")}
                />
                {err("email")}
                <label htmlFor={`${p.workshopId}-phone`}>{T.phone}</label>
                <input
                  id={`${p.workshopId}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  {...described("phone")}
                />
                {err("phone")}
                <label htmlFor={`${p.workshopId}-address`}>{T.address}</label>
                <input
                  id={`${p.workshopId}-address`}
                  name="address"
                  autoComplete="street-address"
                  {...described("address")}
                />
                {err("address")}
                <div className={s.check}>
                  <input id={`${p.workshopId}-terms`} name="terms" type="checkbox" {...described("terms")} />
                  <label htmlFor={`${p.workshopId}-terms`}>
                    {T.terms[0]}
                    <a href={p.termsHref} target="_blank" rel="noopener">
                      {T.terms[1]}
                    </a>
                    {T.terms[2]}
                  </label>
                </div>
                {err("terms")}
                <div className={s.check}>
                  <input id={`${p.workshopId}-photo`} name="photo" type="checkbox" />
                  <label htmlFor={`${p.workshopId}-photo`}>{T.photo}</label>
                </div>
                {/* honeypot: hidden from people, ticked only by bots */}
                <input className={s.hp} name="botcheck" type="checkbox" tabIndex={-1} aria-hidden="true" />
                {errors.form && (
                  <p className={s.err} role="alert">
                    {errors.form}
                  </p>
                )}
                <Button variant="accent" type="submit" disabled={sending} className={s.submit}>
                  {sending ? T.sending : T.submit}
                </Button>
              </form>
            )}
          </dialog>
        </>
      )}
    </div>
  );
}
