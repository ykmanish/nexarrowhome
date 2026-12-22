"use client";

import { openConsent } from "@/lib/consent";

/** "Cookie settings": reopens the banner so a choice can be changed or withdrawn. */
export default function CookieSettings({ className = "", children = "Cookie settings" }) {
  return (
    <button type="button" onClick={openConsent} className={className}>
      {children}
    </button>
  );
}
