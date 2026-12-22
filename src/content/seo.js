/**
 * Search copy: the titles, descriptions and keywords search engines and
 * share cards show, and the markets the site is written for. Pages read their
 * entry from `pageSeo`; services, playbooks and insights carry their own
 * `seo` next to the rest of their content.
 *
 * Titles stay under ~60 characters with the " | Nexarrow" suffix the root
 * layout adds, descriptions around 150–160. Keywords are a short, honest
 * list per page: Google ignores the keywords tag, so what ranks is the same
 * words appearing naturally in the titles, headings and copy.
 */

/**
 * Where our buyers are. `hreflang` marks the English the site is written for
 * in each market; there is one English site, so every variant points at the
 * same URL and `x-default` catches everyone else.
 */
export const markets = [
  { name: "Estonia", short: "Estonia", hreflang: "en-EE", schema: { "@type": "Country", name: "Estonia" } },
  { name: "European Union", short: "Europe", hreflang: "en-IE", schema: { "@type": "Place", name: "European Union" } },
  { name: "United Kingdom", short: "UK", hreflang: "en-GB", schema: { "@type": "Country", name: "United Kingdom" } },
  { name: "United States", short: "US", hreflang: "en-US", schema: { "@type": "Country", name: "United States" } },
  { name: "India", short: "India", hreflang: "en-IN", schema: { "@type": "Country", name: "India" } },
];

/** Where clients are, for running copy. */
export const marketsLine = "Estonia, Europe, the UK and the US";

/**
 * Search console ownership codes. Paste the `content` value of each verification
 * meta tag (not the whole tag); empty ones are left off the site.
 * Google: search.google.com/search-console · Bing (also feeds DuckDuckGo,
 * Yahoo and ChatGPT search): bing.com/webmasters · Yandex: webmaster.yandex.com
 */
export const verification = {
  google: "",
  bing: "",
  yandex: "",
};

/**
 * When the words on the pages last changed, for the sitemap. Move it forward
 * when copy changes, not with every deploy.
 */
export const contentUpdated = "2026-12-22";

/** Open Graph locales: the primary one, then the rest of our markets. */
export const ogLocale = "en_GB";
export const ogAlternateLocales = ["en_IE", "en_US", "en_IN"];

/** The topics the company is known for, used in structured data. */
export const expertise = [
  "Website development",
  "Web application development",
  "Mobile app development",
  "E-commerce development",
  "UI and UX design",
  "Custom software development",
  "SaaS product development",
  "MVP development",
  "AI assistants and chatbots",
  "Workflow automation",
  "API development and integration",
  "Technical SEO",
  "Web accessibility",
  "Cloud hosting and DevOps",
];

/** Added to every page's keywords, after the page's own. */
export const siteKeywords = [
  "Nexarrow",
  "web development company Estonia",
  "web development Tallinn",
  "app development company Europe",
  "software development company Estonia",
];

/**
 * The static pages. `og` is the short label over the title on the page's
 * share image.
 */
export const pageSeo = {
  home: {
    title: "Web and App Development Company, Estonia | Nexarrow",
    description:
      "Nexarrow is a Tallinn-based web and app development company building websites, web apps, mobile apps and online stores across Europe. Fixed price, weekly demos.",
    og: "Tallinn, Estonia",
    ogTitle: "Websites, web apps and mobile apps for Europe.",
    keywords: [
      "web development company",
      "app development company",
      "website development Estonia",
      "web development company Tallinn",
      "web app development",
      "mobile app development",
      "e-commerce development",
      "software development company Europe",
      "fixed price web development",
    ],
  },
  services: {
    title: "Web, App and Software Development Services",
    description:
      "Website development, web apps, mobile apps, online stores, UI and UX design, custom software, SaaS, AI and cloud. One EU team from first sketch to ongoing support.",
    og: "Services",
    ogTitle: "Everything it takes to launch and look after it.",
    keywords: ["web development services", "app development services", "software development services", "full-service web development company", "end-to-end product development"],
  },
  approach: {
    title: "How We Work: Fixed Price and Weekly Demos",
    description:
      "How Nexarrow builds websites and apps: six clear stages from first call to ongoing care, one fixed price, milestone payments and a working demo every week.",
    og: "Process",
    ogTitle: "Six stages, one price, a demo every week.",
    keywords: ["web development process", "fixed price web development", "app development process", "milestone payments software", "agile web development"],
  },
  about: {
    title: "About Nexarrow, a Tech Company from Tallinn",
    description:
      "Nexarrow is a web, app and software development company registered in Tallinn, Estonia. Who we are, what we believe, how we work, and how to check us.",
    og: "About",
    ogTitle: "A small European team that ships.",
    keywords: ["about Nexarrow", "technology company Tallinn", "Estonian software company", "IT company Estonia", "EU registered software company"],
  },
  work: {
    title: "Website and App Project Playbooks",
    description:
      "Eight typical projects step by step: a company website, an online store, a mobile app, a SaaS product, an AI assistant and more, with scope, timeline and payments.",
    og: "Playbooks",
    ogTitle: "How we would build it, week by week.",
    keywords: ["website project plan", "app development timeline", "e-commerce project example", "SaaS MVP plan", "web development case study"],
  },
  insights: {
    title: "Insights on Websites, Apps, SEO and AI",
    description:
      "Practical guides on websites, web apps, mobile apps, technical SEO, AI and cloud hosting, written in plain language for people who run businesses.",
    og: "Insights",
    ogTitle: "Plain answers about websites, apps and AI.",
    keywords: ["web development blog", "app development guide", "technical SEO guide", "software for business", "website advice"],
  },
  contact: {
    title: "Contact: Book a Free Call or Send a Brief",
    description:
      "Tell us what you want to build. Book a free 30-minute call or send a short brief, and get a reply within 24 hours with a direction and a rough price.",
    og: "Contact",
    ogTitle: "Tell us what you want to build.",
    keywords: ["contact web development company", "website quote", "app development quote", "hire web developers Estonia", "free consultation web development"],
  },
  privacy: {
    title: "Privacy Policy",
    description: "What personal data Nexarrow OÜ collects, why, who it is shared with, how long it is kept, and the rights you have under the EU and UK GDPR.",
    og: "Legal",
    ogTitle: "Privacy Policy",
    keywords: [],
  },
  terms: {
    title: "Terms and Conditions",
    description: "The terms for using the Nexarrow website, and the standard terms our web, app and software projects are based on.",
    og: "Legal",
    ogTitle: "Terms and Conditions",
    keywords: [],
  },
  cookies: {
    title: "Cookie Policy",
    description: "Every cookie and browser storage item nexarrow.eu can set, what it does, how long it lasts, and how to change your choice at any time.",
    og: "Legal",
    ogTitle: "Cookie Policy",
    keywords: [],
  },
};
