import { company } from "@/content/company";
import { pageSeo } from "@/content/seo";
import { COURT } from "@/lib/brand";

export default function manifest() {
  return {
    name: `${company.short}: web and app development`,
    short_name: company.short,
    description: pageSeo.home.description,
    start_url: "/",
    display: "browser",
    background_color: "#f1f3f9",
    theme_color: COURT.blue,
    lang: "en",
    categories: ["business", "productivity", "developer"],
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/logo.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
