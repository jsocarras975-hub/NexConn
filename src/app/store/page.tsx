import { StorePage } from "@/components/store-page";
import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/store", "en", "Store", "Digital goods from the studio: bot templates, UI kits, and scripts — one-production license, instant download.");

export default function Store() {
  return <StorePage locale="en" />;
}
