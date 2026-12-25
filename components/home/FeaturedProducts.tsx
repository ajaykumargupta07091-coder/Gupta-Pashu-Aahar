"use client";

import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { ProductCard } from "../ProductCard";
import { useLanguage } from "../LanguageProvider";
import { PRODUCTS } from "@/lib/products";

const FEATURED_IDS = ["wheat-bran", "cattle-feed", "maize", "mustard-cake"];

export function FeaturedProducts() {
  const { t } = useLanguage();
  const featured = PRODUCTS.filter((product) => FEATURED_IDS.includes(product.id));

  return (
    <section className="relative bg-gradient-to-b from-forest-50/70 via-forest-50/30 to-cream py-14 sm:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          subtitle={t.products.pageSub}
        />

        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 rounded-2xl border border-gold-300/70 bg-gold-50 px-4 py-3 text-xs leading-relaxed text-forest-900 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <p>
            <strong className="font-extrabold">{t.products.sampleTitle}:</strong>{" "}
            {t.products.sampleNote}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/products" className="btn-primary">
            {t.products.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
