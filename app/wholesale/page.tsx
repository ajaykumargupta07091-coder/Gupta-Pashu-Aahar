import type { Metadata } from "next";
import { WholesaleContent } from "@/components/WholesaleContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Wholesale Animal Feed – थोक खरीदारी पर विशेष दरें",
  description:
    "Wholesale animal feed in Darbhanga, Bihar. Bulk quantity orders welcome, special rates by quantity and direct price talk on phone. Call 9304879053 or message on WhatsApp for wholesale supply inquiries.",
  path: "/wholesale",
  keywords: [
    "wholesale animal feed Darbhanga",
    "wholesale cattle feed Bihar",
    "पशु आहार थोक",
    "थोक पशु आहार दरें",
  ],
});

export default function WholesalePage() {
  return <WholesaleContent />;
}
