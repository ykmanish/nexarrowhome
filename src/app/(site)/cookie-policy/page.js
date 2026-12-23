import LegalDoc from "@/components/sections/LegalDoc";
import JsonLd from "@/components/site/JsonLd";
import { cookiePolicy } from "@/content/legal";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.cookies, path: paths.cookies });

export default function CookiePage() {
  return (
    <>
      <JsonLd data={webPage({ path: paths.cookies, name: pageSeo.cookies.title, description: pageSeo.cookies.description })} />
      <LegalDoc title="Cookie Policy" doc={cookiePolicy} ground="green" sprite="ball" />
    </>
  );
}
