import LegalDoc from "@/components/sections/LegalDoc";
import JsonLd from "@/components/site/JsonLd";
import { privacyPolicy } from "@/content/legal";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.privacy, path: paths.privacy });

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={webPage({ path: paths.privacy, name: pageSeo.privacy.title, description: pageSeo.privacy.description })} />
      <LegalDoc title="Privacy Policy" doc={privacyPolicy} ground="ink" sprite="lock" />
    </>
  );
}
