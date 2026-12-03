import { LegalPage } from "@/components/legal-page";
import { getContent, isSanityContentActive } from "@/sanity/lib/content";
import { ImpressumPage } from "@/components/impressum-page";
import { getPageMetadata } from "@/sanity/lib/page-metadata";

export function generateMetadata() {
  return getPageMetadata("impressum");
}

export default async function ImpressumRoute() {
  if (await isSanityContentActive()) return <LegalPage type="impressum" content={await getContent("impressum")} />;

  return (
    <main>
      <ImpressumPage />
    </main>
  );
}
