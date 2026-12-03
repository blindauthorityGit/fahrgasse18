import { AssortmentScreen } from "@/components/assortment-screen";
import { getPageMetadata } from "@/sanity/lib/page-metadata";

export function generateMetadata() {
  return getPageMetadata("schmecken");
}

export default function Page() {
  return <AssortmentScreen category="schmecken" />;
}
