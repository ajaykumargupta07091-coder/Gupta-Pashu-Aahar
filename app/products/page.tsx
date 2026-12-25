import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products – Animal Feed Catalogue | पशु आहार उत्पाद",
  description:
    "Browse GUPTA PASHU AAHAR animal feed products: wheat bran (गेहूं चोकर), chana bran, rice bran, mustard cake, cottonseed cake, maize, cattle feed and mineral mixture. Order loose KG or 25/50 KG bags. Prices are confirmed by the shop.",
  path: "/products",
  keywords: [
    "animal feed products Darbhanga",
    "wheat bran price",
    "cattle feed",
    "पशु आहार उत्पाद",
    "थोक पशु आहार",
  ],
});

function GridFallback() {
  return (
    <div className="container-x py-8 sm:py-12" aria-busy="true">
      <div className="h-8 w-56 animate-pulse rounded-xl bg-forest-50" />
      <div className="mt-4 h-10 w-72 max-w-full animate-pulse rounded-xl bg-forest-50" />
      <div className="mt-8 flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4].map((item) => (
          <div key={item} className="h-9 w-24 animate-pulse rounded-full bg-forest-50" />
        ))}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="h-[520px] animate-pulse rounded-3xl bg-forest-50" />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="container-x py-8 sm:py-12">
      <Suspense fallback={<GridFallback />}>
        <ProductGrid />
      </Suspense>
    </div>
  );
}
