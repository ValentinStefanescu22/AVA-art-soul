"use client";

import { useEffect } from "react";

/**
 * Cloudflare Web Analytics (no cookies, no personal data, so no cookie banner). Added only on the site's own address:
 * the same build is tested on localhost (e2e, Lighthouse), where Cloudflare refuses the beacon's reports and the
 * browser logs errors, and local visits shouldn't be counted anyway.
 */
export function Analytics({ token, origin }: { token: string; origin: string }) {
  useEffect(() => {
    if (location.origin !== origin) return;
    const s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.dataset.cfBeacon = JSON.stringify({ token });
    document.body.appendChild(s);
  }, [token, origin]);
  return null;
}
