import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FAHRGASSE 18 – Geschenkeladen in Dreieichenhain",
    template: "%s | FAHRGASSE 18",
  },
  description: "Entdecke Taschen, Accessoires, Seifen, Pflegeprodukte und feine Genussideen bei FAHRGASSE 18 in Dreieichenhain.",
  applicationName: "FAHRGASSE 18",
  creator: "FAHRGASSE 18",
  publisher: "FAHRGASSE 18",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "FAHRGASSE 18",
    title: "FAHRGASSE 18 – Geschenkeladen in Dreieichenhain",
    description: "Taschen, Accessoires, Seifen, Pflegeprodukte und feine Genussideen bei FAHRGASSE 18 in Dreieichenhain.",
    url: "/",
    images: [{ url: "/images/open-graph.png", width: 1200, height: 630, alt: "FAHRGASSE 18 – Geschenke für alle Sinne" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAHRGASSE 18 – Geschenkeladen in Dreieichenhain",
    description: "Taschen, Accessoires, Seifen, Pflegeprodukte und feine Genussideen bei FAHRGASSE 18 in Dreieichenhain.",
    images: [{ url: "/images/open-graph.png", alt: "FAHRGASSE 18 – Geschenke für alle Sinne" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/lpclpws.css" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
