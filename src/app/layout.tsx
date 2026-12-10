import type { Metadata, Viewport } from "next";
import { Archivo, Public_Sans } from "next/font/google";
import "./globals.css";

// Archivo is loaded with its width axis so the headline style can run condensed.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CS Septic & Services | Septic Repair, New Systems & Service",
  description:
    "CS Septic & Services, a South Carolina septic company: septic repair, new septic systems, drain fields, aerobic systems, pumps and lift stations, risers and lids.",
  // metadataBase is intentionally unset: the production domain is not known yet.
  // Set it (e.g. metadataBase: new URL("https://...")) once the site is deployed so
  // social previews resolve to absolute URLs. The preview image itself comes from
  // src/app/opengraph-image.png and twitter-image.png.
  openGraph: {
    title: "CS Septic & Services | Septic Repair, New Systems & Service",
    description:
      "Septic repair, new systems, drain fields, aerobic systems, pumps and lift stations, risers and lids in South Carolina.",
    type: "website",
    siteName: "CS Septic & Services",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CS Septic & Services | Septic Repair, New Systems & Service",
    description:
      "Septic repair, new systems, drain fields, aerobic systems, pumps and lift stations, risers and lids in South Carolina.",
  },
  // Trial build: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141414",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${publicSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
