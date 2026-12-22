/**
 * Cookie consent, wired to Google Consent Mode v2.
 *
 * Every visitor starts with advertising and analytics storage denied. The
 * Google tag still loads, but until someone accepts it sets no cookies and
 * sends only cookieless pings, which Google Ads uses for modelled conversions.
 * The choice is kept in localStorage under CONSENT_KEY and re-applied before
 * the tag loads on every later visit.
 *
 * Bump CONSENT_VERSION when the categories or their meaning change, so
 * everyone is asked again.
 */

export const CONSENT_KEY = "nexarrow-consent";
export const CONSENT_VERSION = 1;
/** Fired on window to reopen the banner, e.g. from "Cookie settings". */
export const CONSENT_OPEN_EVENT = "nexarrow:consent-open";

/** Consent Mode signals for a choice of { analytics, ads }. */
export function consentSignals({ analytics, ads }) {
  const ad = ads ? "granted" : "denied";
  return {
    ad_storage: ad,
    ad_user_data: ad,
    ad_personalization: ad,
    analytics_storage: analytics ? "granted" : "denied",
  };
}

/**
 * Runs inline in <head>, before the Google tag: sets the denied defaults,
 * then applies a saved choice if there is one. Plain ES5 so it runs anywhere.
 */
export const CONSENT_BOOT = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});gtag('set','ads_data_redaction',true);try{var c=JSON.parse(localStorage.getItem('${CONSENT_KEY}')||'null');if(c&&c.v===${CONSENT_VERSION}){var a=c.ads?'granted':'denied';gtag('consent','update',{ad_storage:a,ad_user_data:a,ad_personalization:a,analytics_storage:c.analytics?'granted':'denied'});if(c.ads)gtag('set','ads_data_redaction',false);}}catch(e){}})();`;

/** The saved choice, or null when the visitor has not chosen yet. */
export function readConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
    return saved && saved.v === CONSENT_VERSION ? saved : null;
  } catch {
    return null;
  }
}

/** Deletes cookies whose names start with any prefix, on this host and its parent domains. */
function clearCookies(prefixes) {
  const parts = location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`;domain=.${parts.slice(i).join(".")}`);
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0].trim();
    if (!prefixes.some((p) => name.startsWith(p))) continue;
    for (const d of domains) document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d}`;
  }
}

/** Saves a choice and tells the Google tag straight away. */
export function saveConsent({ analytics, ads }) {
  const choice = { v: CONSENT_VERSION, analytics: !!analytics, ads: !!ads, at: new Date().toISOString() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
  } catch {
    /* Private mode: the choice still applies to this page view. */
  }
  window.gtag?.("consent", "update", consentSignals(choice));
  window.gtag?.("set", "ads_data_redaction", !choice.ads);
  // Withdrawing also removes what Google already stored.
  if (!choice.ads) clearCookies(["_gcl_", "_gac_"]);
  if (!choice.analytics) clearCookies(["_ga"]);
  window.dataLayer?.push({ event: "consent_update", consent_analytics: choice.analytics, consent_ads: choice.ads });
  return choice;
}

/** Reopens the banner so a visitor can change or withdraw their choice. */
export function openConsent() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
