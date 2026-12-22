"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { consentCopy as t } from "@/content/consent";
import { CONSENT_OPEN_EVENT, readConsent, saveConsent } from "@/lib/consent";
import { paths } from "@/lib/routes";
import "./consent.css";

function Switch({ id, checked, locked, onChange, label }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={locked}
      onClick={() => onChange(!checked)}
      className="cc-switch"
    >
      <span />
    </button>
  );
}

/** Re-reads the saved choice when another tab changes it. */
function subscribe(onChange) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}
const needsChoice = () => readConsent() === null;
/** On the server, and while hydrating, the banner stays hidden. */
const hiddenOnServer = () => false;

/**
 * The cookie banner. Shown until a visitor chooses, and again whenever
 * "Cookie settings" fires CONSENT_OPEN_EVENT. "Reject all" sits beside
 * "Accept all" at the same size, as EU regulators expect, and nothing
 * non-essential runs until one of them (or a saved choice) is clicked.
 */
export default function ConsentBanner() {
  const undecided = useSyncExternalStore(subscribe, needsChoice, hiddenOnServer);
  const [reopened, setReopened] = useState(false);
  const [details, setDetails] = useState(false);
  const [prefs, setPrefs] = useState({ analytics: false, ads: false });
  const panel = useRef(null);
  const open = reopened || undecided;

  useEffect(() => {
    const reopen = () => {
      const current = readConsent();
      if (current) setPrefs({ analytics: current.analytics, ads: current.ads });
      setDetails(true);
      setReopened(true);
    };
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (open && details) panel.current?.focus();
  }, [open, details]);

  if (!open) return null;

  const choose = (choice) => {
    saveConsent(choice);
    setPrefs(choice);
    setReopened(false);
    setDetails(false);
  };

  return (
    <section
      ref={panel}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cc-title"
      aria-describedby="cc-body"
      className="cc"
    >
      <h2 id="cc-title" className="cc-title">
        {t.title}
      </h2>
      <p id="cc-body" className="cc-body">
        {t.body}{" "}
        <Link href={paths.privacy} className="cc-link">
          {t.policy}
        </Link>
      </p>

      {details && (
        <ul className="cc-cats">
          {t.categories.map((cat) => {
            const checked = cat.locked ? true : prefs[cat.key];
            return (
              <li key={cat.key}>
                <div>
                  <label htmlFor={`cc-${cat.key}`} className="cc-cat-name">
                    {cat.name}
                  </label>
                  <p>{cat.copy}</p>
                </div>
                <Switch
                  id={`cc-${cat.key}`}
                  label={cat.name}
                  checked={checked}
                  locked={cat.locked}
                  onChange={(v) => setPrefs((p) => ({ ...p, [cat.key]: v }))}
                />
              </li>
            );
          })}
        </ul>
      )}

      <div className="cc-actions">
        <button type="button" className="cc-btn" onClick={() => choose({ analytics: false, ads: false })}>
          {t.reject}
        </button>
        <button type="button" className="cc-btn cc-btn-accept" onClick={() => choose({ analytics: true, ads: true })}>
          {t.accept}
        </button>
      </div>
      {details ? (
        <button type="button" className="cc-text-btn" onClick={() => choose(prefs)}>
          {t.save}
        </button>
      ) : (
        <button type="button" className="cc-text-btn" onClick={() => setDetails(true)}>
          {t.customise}
        </button>
      )}
    </section>
  );
}
