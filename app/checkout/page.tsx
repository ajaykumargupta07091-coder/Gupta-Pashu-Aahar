import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Checkout – चेकआउट (WhatsApp Order)",
  description:
    "Fill your delivery details and send your retail feed order to GUPTA PASHU AAHAR on WhatsApp. Home delivery within 10 KM; delivery charges depend on location. No online payment.",
  path: "/checkout",
});

export default function CheckoutPage() {
  return <CheckoutForm />;
}
