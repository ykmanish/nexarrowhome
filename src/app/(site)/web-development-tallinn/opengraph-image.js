import { getLocation } from "@/content/locations";
import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

const l = getLocation("web-development-tallinn");

export const alt = `${l.seo.ogTitle} | Nexarrow`;
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ eyebrow: l.seo.og, title: l.seo.ogTitle, ground: l.ground, sprite: l.sprite });
}
