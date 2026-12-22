import LegalDoc from "@/components/sections/LegalDoc";
import JsonLd from "@/components/site/JsonLd";
import { termsAndConditions } from "@/content/legal";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import { webPage } from "@/lib/schema";

export const metadata = pageMeta({ ...pageSeo.terms, path: paths.terms });

export default function TermsPage() {
  return (
    <>
      <JsonLd data={webPage({ path: paths.terms, name: pageSeo.terms.title, description: pageSeo.terms.description })} />
      <LegalDoc title="Terms and Conditions" doc={termsAndConditions} ground="blue" sprite="doc" />
    </>
  );
}
