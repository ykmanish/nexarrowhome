import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Sent with every response. */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Nobody may show this site inside a frame of theirs, or add a plugin or a
  // <base> to it. Scripts are not listed here because the Google tag and the
  // booking calendar load their own.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
];

/**
 * Artwork is kept for a month, by browsers and by Cloudflare. A new picture
 * under an old name would stay unseen that long: when the pictures change, give
 * them new names or a new folder (they moved from /art to /pictures this way).
 */
const artworkCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // No "X-Powered-By: Next.js" header: it tells visitors nothing and crawlers less.
  poweredByHeader: false,
  // Only the older draft pages (/v2, /newone) still show stock photographs.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  // Pin the workspace root: a stray package-lock.json in the user's home dir
  // made Next infer the wrong root and emit a warning on every dev/build.
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/pictures/:path*", headers: artworkCache },
      { source: "/brand/:path*", headers: artworkCache },
    ];
  },
  async redirects() {
    return [
      // One address for the site: www leads to nexarrow.eu.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.nexarrow.eu" }],
        destination: "https://nexarrow.eu/:path*",
        permanent: true,
      },
      // Pages that moved or were renamed.
      { source: "/company", destination: "/about#company", permanent: true },
      { source: "/awards", destination: "/about#capabilities", permanent: true },
      { source: "/work/agency-cloud", destination: "/work/release-pipeline", permanent: true },
      // The partner network (and the open roles before it) is closed: it drew
      // unsolicited applications and spam rather than clients. Old links land
      // on the contact page, which only takes project briefs.
      { source: "/partners", destination: "/contact", permanent: true },
      { source: "/partners/:path*", destination: "/contact", permanent: true },
      { source: "/v2/partners", destination: "/contact", permanent: true },
      { source: "/careers", destination: "/about", permanent: true },
      { source: "/careers/:path*", destination: "/about", permanent: true },
      // Addresses people type by hand.
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
      { source: "/cookies", destination: "/cookie-policy", permanent: true },
      { source: "/how-we-work", destination: "/why-us", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blog/:slug", destination: "/insights/:slug", permanent: true },
      // The pictures moved on 23 December 2026; pages still open ask for the old address.
      { source: "/art/:path*", destination: "/pictures/:path*", permanent: true },
      // The two earlier drafts of the site no longer fit its content, so their
      // addresses lead to the real pages.
      { source: "/v2", destination: "/", permanent: true },
      { source: "/v2/:path*", destination: "/:path*", permanent: true },
      { source: "/newone", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
