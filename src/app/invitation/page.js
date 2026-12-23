import LakshitaaInvitation from "@/components/LakshitaaInvitation";
import { plainBars } from "@/lib/meta";

export const metadata = {
  title: "Lakshitaa, co-found Nexarrow ✦ a tiny invite",
  description:
    "A handmade, sticker-covered invite asking Lakshitaa to co-found Nexarrow.",
  // A private page: kept out of search results without naming it in robots.txt.
  robots: { index: false, follow: false },
};

export const viewport = plainBars;

export default function InvitationPage() {
  return <LakshitaaInvitation />;
}
