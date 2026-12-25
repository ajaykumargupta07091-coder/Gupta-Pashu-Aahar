import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Your Cart – आपका कार्ट",
  description:
    "Review your GUPTA PASHU AAHAR cart. Change loose KG or bag quantities, check total weight and continue to send your order on WhatsApp.",
  path: "/cart",
});

export default function CartPage() {
  return <CartView />;
}
