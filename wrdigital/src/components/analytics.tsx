"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from "./cookie-banner";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function Analytics() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    // localStorage only exists client-side, so this can't be a lazy useState initializer.
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsented(window.localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted");
    } catch {
      setConsented(false);
    }

    function onConsentChange(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      setConsented(detail === "accepted");
    }

    window.addEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
  }, []);

  if (!consented || !GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
