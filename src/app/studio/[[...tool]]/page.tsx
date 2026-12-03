import { NextStudio, metadata as studioMetadata, viewport } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { sanityConfigured } from "../../../../sanity/env";

export const metadata = { ...studioMetadata, robots: { index: false, follow: false } };
export { viewport };
export const dynamic = "force-static";

export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <main className="content-wrap">
        <h1>Sanity Studio verbinden</h1>
        <p>Trage die Sanity-Projekt-ID und das Dataset in die Umgebungsvariablen ein.</p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
