import LocationPage from "@/components/sections/LocationPage";
import { getLocation } from "@/content/locations";
import { pageMeta } from "@/lib/meta";

const location = getLocation("web-development-tallinn");

export const metadata = pageMeta({ ...location.seo, path: `/${location.slug}` });

export default function Page() {
  return <LocationPage location={location} />;
}
