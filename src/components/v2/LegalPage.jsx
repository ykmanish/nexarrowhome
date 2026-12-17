import { company } from "@/content/company";
import { v2 } from "@/lib/routes";
import { DocBody, FactPills, PageHero } from "./sections";

/** A policy page in v2: the centred heading, then numbered sections beside a sticky table of contents. */
export default function LegalPage({ title, doc }) {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: v2.home }, { label: title }]} badge="Legal" lines={[[title]]} intro={doc.intro}>
        <FactPills
          facts={[
            ["Company", company.name],
            ["Registry", company.registry],
            ["Contact", company.email],
          ]}
        />
      </PageHero>
      <DocBody sections={doc.sections} numbered />
    </>
  );
}
