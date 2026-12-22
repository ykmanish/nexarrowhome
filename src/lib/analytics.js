/**
 * Google Ads tracking, in one place. GTM_ID is the Google tag that Google Ads
 * created and manages; it already includes the Ads account (AW-18644406380)
 * as a destination, so conversion events sent with gtag reach it.
 */

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PB3KR7N2";

/** The "Submit lead form" conversion (primary goal, once per click). */
const LEAD_CONVERSION = "AW-18644406380/zxprCMLn_M8dEOygrLpF";

/**
 * Call once per successfully sent brief. Pushes the generic `generate_lead`
 * event (for a full Tag Manager setup later) and reports the Ads conversion.
 */
export function trackLead({ form, topic } = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "generate_lead", form, topic: topic || undefined });
  window.gtag?.("event", "conversion", {
    send_to: LEAD_CONVERSION,
    value: 1.0,
    currency: "INR",
  });
}
