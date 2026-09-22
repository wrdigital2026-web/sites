"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export const COOKIE_CONSENT_KEY = "wr_cookie_consent";
export const COOKIE_CONSENT_EVENT = "wr-cookie-consent-changed";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // localStorage only exists client-side, so this can't be a lazy useState initializer.
    try {
      const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function decide(value: "accepted" | "declined") {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
      window.dispatchEvent(
        new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value })
      );
    } catch {
      // localStorage indisponível: apenas fecha o banner nesta sessão
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-5">
      <div className="mx-auto max-w-2xl rounded-2xl bg-paper-raised shadow-[0_20px_50px_-15px_rgba(20,23,26,0.35)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="text-sm text-ink-soft">
          Usamos cookies para entender como você usa o site e melhorar sua
          experiência. Veja nossa{" "}
          <Link href="/politica-de-cookies" className="text-ink underline underline-offset-2">
            política de cookies
          </Link>
          .
        </p>
        <div className="flex gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => decide("declined")}
            className="rounded-full border border-line px-4 py-2 text-sm text-ink-soft hover:bg-paper transition-colors"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="rounded-full bg-ink text-paper px-4 py-2 text-sm font-medium hover:opacity-85 transition-opacity"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
