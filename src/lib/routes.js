/**
 * Every internal URL is built here, so a route can move without hunting for
 * string literals across the pages.
 */

export const paths = {
  home: "/",
  services: "/services",
  service: (slug) => `/services/${slug}`,
  approach: "/why-us",
  about: "/about",
  insights: "/insights",
  article: (slug) => `/insights/${slug}`,
  work: "/work",
  caseStudy: (slug) => `/work/${slug}`,
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
  cookies: "/cookie-policy",
  tallinn: "/web-development-tallinn",
  europe: "/web-development-europe",
  /** Standalone campaign landing pages, with their own header and footer. */
  automate: "/automate",
  launch: "/launch",
};

/**
 * The same pages in the v2 design, under /v2. Each mirrors its classic
 * counterpart above and canonicalises to it, so only one version is indexed.
 */
export const v2 = {
  home: "/v2",
  services: "/v2/services",
  service: (slug) => `/v2/services/${slug}`,
  approach: "/v2/why-us",
  about: "/v2/about",
  insights: "/v2/insights",
  article: (slug) => `/v2/insights/${slug}`,
  work: "/v2/work",
  caseStudy: (slug) => `/v2/work/${slug}`,
  contact: "/v2/contact",
  privacy: "/v2/privacy-policy",
  terms: "/v2/terms-and-conditions",
};

/** True when `pathname` is `href` or a page nested under it. */
export function isWithin(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
