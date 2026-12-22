import { ART_SPRITE } from "@/components/site/ui";
import { getInsight, insights } from "@/content/insights";
import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const alt = "A Nexarrow guide to websites, apps, SEO, AI or cloud";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return insights.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const a = getInsight(slug);
  return ogImage({ eyebrow: `Insights · ${a.date}`, title: a.title, ground: a.ground, sprite: ART_SPRITE[a.art] });
}
