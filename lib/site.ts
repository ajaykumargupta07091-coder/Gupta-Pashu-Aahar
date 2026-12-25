/**
 * Verified business information for GUPTA PASHU AAHAR.
 * Change the values here if the owner confirms different details.
 */
export const SITE = {
  nameEn: "GUPTA PASHU AAHAR",
  nameHi: "गुप्ता पशु आहार",
  phone: "9304879053",
  phoneIntl: "919304879053",
  tel: "tel:+919304879053",
  whatsappNumber: "https://wa.me/919304879053",
  hoursOpen: "08:00",
  hoursClose: "20:00",
  addressEn: "Ghoghraha Chowk, Jale Road, Near Government School, Darbhanga, Bihar – 846004, India",
  addressHi: "घोघराहा चौक, जाले रोड, राजकीय विद्यालय के पास, दरभंगा, बिहार – 846004, भारत",
  /**
   * Real Google Maps share link provided by the owner.
   * Opens the shop location in Google Maps.
   */
  mapsUrl: "https://maps.app.goo.gl/rJxJpcMFJTSfaCkT9?g_st=aw",
  /**
   * No reliable embed URL is available from the supplied share link, so the
   * site shows a clearly visible clickable Google Maps link instead of an
   * embedded map. Do not invent an embed URL or coordinates.
   */
  mapsEmbed: null as string | null,
  /**
   * PLACEHOLDER: set NEXT_PUBLIC_SITE_URL to the real production domain before launch.
   * Until then this fallback value is used for canonical, sitemap and robots URLs.
   * Do not treat this fallback as the final production domain.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gupta-pashu-aahar.vercel.app",
  deliveryRadiusKm: 10,
} as const;

/** Build a wa.me link for the business WhatsApp number. */
export function waLink(text?: string): string {
  if (!text) return SITE.whatsappNumber;
  return `${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
