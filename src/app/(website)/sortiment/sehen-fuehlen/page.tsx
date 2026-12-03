import { AssortmentScreen } from "@/components/assortment-screen";
import { getPageMetadata } from "@/sanity/lib/page-metadata";

export function generateMetadata() {
  return getPageMetadata("seeing");
}

export default function Page() {
  return <AssortmentScreen category="seeing" />;
}
