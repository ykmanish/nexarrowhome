import { automate as c } from "@/content/landing";
import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

const title = `${c.hero.lead} ${c.hero.tail}`;

export const alt = `${title} | Nexarrow`;
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ eyebrow: c.hero.eyebrow, title, ground: "ink", sprite: "spark" });
}
