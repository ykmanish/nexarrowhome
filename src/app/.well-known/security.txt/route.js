import { company } from "@/content/company";
import { paths } from "@/lib/routes";

/**
 * /.well-known/security.txt (RFC 9116): where to report a security problem.
 * It points at the contact page rather than an address, so it does not feed
 * the spam lists. The expiry date renews with every deploy.
 */
export const dynamic = "force-static";

export function GET() {
  const expires = new Date();
  expires.setUTCFullYear(expires.getUTCFullYear() + 1);
  const text = [
    `Contact: ${company.url}${paths.contact}`,
    `Expires: ${expires.toISOString().slice(0, 10)}T00:00:00.000Z`,
    "Preferred-Languages: en",
    `Canonical: ${company.url}/.well-known/security.txt`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
