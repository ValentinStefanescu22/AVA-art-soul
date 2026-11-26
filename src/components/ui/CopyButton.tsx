"use client";

import { useEffect, useState } from "react";
import s from "./copy-button.module.css";

/**
 * Copies a value (an IBAN, a payment reference, a discount code) to paste elsewhere. A tick for a moment once copied;
 * where the clipboard is refused, the value is selected instead, ready for the usual copy. Put it right after the
 * element that shows the value. Colours follow the text around it, so it works on light and dark backgrounds.
 */
export function CopyButton(p: { text: string; label: string; copied: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!ok) return;
    const id = setTimeout(() => setOk(false), 1600);
    return () => clearTimeout(id);
  }, [ok]);
  return (
    <button
      type="button"
      className={s.copy}
      data-ok={ok || undefined}
      aria-label={p.label}
      onClick={async (e) => {
        const value = e.currentTarget.previousElementSibling;
        try {
          await navigator.clipboard.writeText(p.text);
          setOk(true);
        } catch {
          if (value) getSelection()?.selectAllChildren(value);
        }
      }}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        {ok ? (
          <path d="M3.5 8.5l3 3 6-7" />
        ) : (
          <path d="M5.5 5.5V3.5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1h-2M3.5 5.5h6a1 1 0 011 1v6a1 1 0 01-1 1h-6a1 1 0 01-1-1v-6a1 1 0 011-1z" />
        )}
      </svg>
      <span className={s.sr} aria-live="polite">
        {ok ? p.copied : ""}
      </span>
    </button>
  );
}
