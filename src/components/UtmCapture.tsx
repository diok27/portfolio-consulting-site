"use client";

import { useEffect } from "react";

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export default function UtmCapture() {
  useEffect(() => {
    try {
      const q = new URLSearchParams(location.search);
      const utm = Object.fromEntries(UTM_KEYS.map((k) => [k, q.get(k) ?? ""]).filter(([, v]) => v));
      if (Object.keys(utm).length) sessionStorage.setItem("utm", JSON.stringify(utm));
      if (!sessionStorage.getItem("landing")) sessionStorage.setItem("landing", location.pathname);
    } catch {}
  }, []);
  return null;
}
