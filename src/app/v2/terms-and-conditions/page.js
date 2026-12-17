import { termsAndConditions } from "@/content/legal";
import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import LegalPage from "@/components/v2/LegalPage";

export const metadata = v2Meta({ ...pageSeo.terms, path: paths.terms });

export default function V2Terms() {
  return <LegalPage title="Terms & Conditions" doc={termsAndConditions} />;
}
