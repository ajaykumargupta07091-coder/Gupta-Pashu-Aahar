import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Hind, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SITE } from "@/lib/site";
import { localBusinessJsonLd, OG_IMAGE } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const hind = Hind({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const defaultTitle = `${SITE.nameEn} | ${SITE.nameHi} – Animal Feed Retail & Wholesale, Darbhanga, Bihar`;
const defaultDescription =
  "GUPTA PASHU AAHAR — retail and wholesale animal feed shop in Darbhanga, Bihar. Wheat bran (गेहूं चोकर), chana bran, rice bran, mustard cake, cottonseed cake, maize, cattle feed and other animal feed at fair prices. Home delivery within 10 KM. Call 9304879053.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: defaultTitle,
    template: `%s | ${SITE.nameEn}`,
  },
  description: defaultDescription,
  applicationName: SITE.nameEn,
  keywords: [
    "animal feed Darbhanga",
    "cattle feed Darbhanga",
    "pashu aahar Darbhanga",
    "पशु आहार दरभंगा",
    "पशु आहार दुकान बिहार",
    "wheat bran",
    "gehun chokar",
    "गेहूं चोकर",
    "chana chokar",
    "चना चोकर",
    "rice bran",
    "राइस ब्रान",
    "mustard cake",
    "सरसों खल",
    "cottonseed cake",
    "बिनौला खल",
    "maize feed",
    "मक्का",
    "cattle feed",
    "wholesale animal feed Bihar",
    "पशु आहार थोक बिहार",
    "GUPTA PASHU AAHAR",
  ],
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    siteName: SITE.nameEn,
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14532D",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="hi" className={`${jakarta.variable} ${hind.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
      </head>
      <body>
        <AppProviders>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <FloatingActions />
        </AppProviders>
      </body>
    </html>
  );
}
