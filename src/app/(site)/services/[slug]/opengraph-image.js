import { getService, services } from "@/content/services";
import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const alt = "A Nexarrow service: websites, apps, online stores, software or AI";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  return ogImage({ eyebrow: s.name, title: s.titleLines.join(" "), ground: s.ground, sprite: s.sprite });
}
