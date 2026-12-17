import { privacyPolicy } from "@/content/legal";
import { pageSeo } from "@/content/seo";
import { v2Meta } from "@/lib/meta";
import { paths } from "@/lib/routes";
import LegalPage from "@/components/v2/LegalPage";

export const metadata = v2Meta({ ...pageSeo.privacy, path: paths.privacy });

export default function V2Privacy() {
  return <LegalPage title="Privacy Policy" doc={privacyPolicy} />;
}
