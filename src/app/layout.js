import localFont from "next/font/local";
import Script from "next/script";
import ConsentBanner from "@/components/consent/ConsentBanner";
import { GTM_ID } from "@/lib/analytics";
import { CONSENT_BOOT } from "@/lib/consent";
import { SEASON_BOOT } from "@/lib/season";
import { company } from "@/content/company";
import { ogAlternateLocales, ogLocale, pageSeo, siteKeywords, verification } from "@/content/seo";
import "./globals.css";

/**
 * The type system: regular.otf for headings and Satre for running text, one
 * weight each. Both files are served from this site, so no visitor request
 * goes to a font provider (which matters under the GDPR). To change the
 * heading typeface, swap the one file and nothing else.
 */
const heading = localFont({
  src: "./font/regular.otf",
  variable: "--font-heading",
  weight: "400",
  display: "swap",
  adjustFontFallback: "Arial",
});

const body = localFont({
  src: "./font/satre.woff2",
  variable: "--font-body",
  weight: "400",
  display: "swap",
  adjustFontFallback: "Arial",
});

/**
 * Site-wide defaults. Every page overrides the title, description, keywords,
 * canonical and share card through pageMeta (lib/meta.js); what stays from
 * here is who publishes the site, how search engines may show it, and the
 * search console verification. Icons come from the icon, apple-icon and
 * manifest files beside this one.
 */
export const metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: pageSeo.home.title,
    template: `%s | ${company.short}`,
  },
  description: pageSeo.home.description,
  keywords: [...pageSeo.home.keywords, ...siteKeywords],
  applicationName: company.short,
  authors: [{ name: company.name, url: company.url }],
  creator: company.name,
  publisher: company.name,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "website",
    siteName: company.short,
    locale: ogLocale,
    alternateLocale: ogAlternateLocales,
    url: company.url,
    title: pageSeo.home.title,
    description: pageSeo.home.description,
  },
  twitter: {
    card: "summary_large_image",
    title: pageSeo.home.title,
    description: pageSeo.home.description,
  },
  verification: {
    google: verification.google || undefined,
    yandex: verification.yandex || undefined,
    other: verification.bing ? { "msvalidate.01": verification.bing } : undefined,
  },
};

/**
 * Pages reach under the strip a phone lays over the lower edge of its screen.
 * The colour of the browser's bars comes with each page's opening (lib/bars.js).
 */
export const viewport = { viewportFit: "cover" };

/**
 * Runs before first paint: applies the saved (or system) theme, flags that
 * motion is allowed and whether it is Christmas time (lib/season.js), so none
 * of them causes a flash once React takes over. The standalone invitation page
 * keeps its own fixed look. It keeps a name, since a page translated before it
 * has started is rebuilt by React from scratch, and MotionRoot then has to set
 * them all again.
 */
const BOOT = `(window.nxBoot=function(){try{var d=document.documentElement;if(location.pathname.indexOf('/invitation')===0)return;var t=localStorage.getItem('nexarrow-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark')d.classList.add('dark');d.style.colorScheme=t;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');${SEASON_BOOT}}catch(e){}})();`;

/**
 * The Google tag for the Ads campaign, loaded after the page is interactive
 * so it never slows first paint. It already carries the Ads account as a
 * destination, so the lead conversion (lib/analytics.js) needs no other script.
 * Consent defaults (lib/consent.js) are set in <head> before it loads.
 */
const GTM_BOOT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
        <ConsentBanner />
        <Script id="gtm-boot" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: GTM_BOOT }} />
        <Script id="gtm" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      </body>
    </html>
  );
}
