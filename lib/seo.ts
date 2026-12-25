import type { Metadata } from "next";
import { SITE } from "./site";
import { IMAGES, IMAGE_SIZES } from "./images";

export const OG_IMAGE = {
  url: IMAGES.hero,
  width: IMAGE_SIZES.hero.width,
  height: IMAGE_SIZES.hero.height,
  alt: "Cows eating green fodder at a dairy farm — GUPTA PASHU AAHAR",
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

/** Build per-page metadata with canonical URL, Open Graph and Twitter tags. */
export function pageMetadata({ title, description, path, keywords }: PageMetaInput): Metadata {
  const url = path === "/" ? "/" : path;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "hi_IN",
      alternateLocale: ["en_IN"],
      siteName: SITE.nameEn,
      title: `${title} | ${SITE.nameEn}`,
      description,
      url,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.nameEn}`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/**
 * Local business structured data (JSON-LD).
 * Uses ONLY verified information from the brief: name, phone, address, hours, URL.
 * No ratings, no price range, no certifications.
 */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/#business`,
    name: SITE.nameEn,
    alternateName: SITE.nameHi,
    description:
      "Retail and wholesale animal feed shop in Darbhanga, Bihar. Wheat bran, chana bran, rice bran, mustard cake, cottonseed cake, maize, cattle feed and other animal feed products. Home delivery within 10 KM; delivery charges depend on location.",
    url: SITE.url,
    telephone: `+${SITE.phoneIntl}`,
    image: `${SITE.url}${IMAGES.hero}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ghoghraha Chowk, Jale Road, Near Government School",
      addressLocality: "Darbhanga",
      addressRegion: "Bihar",
      postalCode: "846004",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: SITE.hoursOpen,
        closes: SITE.hoursClose,
      },
    ],
    areaServed: {
      "@type": "Place",
      name: "Darbhanga, Bihar, India",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${SITE.phoneIntl}`,
      contactType: "sales",
      availableLanguage: ["Hindi", "English"],
    },
  };
}
