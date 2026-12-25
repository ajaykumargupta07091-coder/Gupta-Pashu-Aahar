"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Info } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { useLanguage } from "./LanguageProvider";
import { CATEGORIES, isCategoryId, productsByCategory, PRODUCTS, type CategoryId } from "@/lib/products";

/**
 * Products catalogue with category filters.
 * The active category comes from the URL (?category=slug) so footer/category links work
 * and can be shared. No database: the catalogue is the static file lib/products.ts.
 */
export function ProductGrid() {
  const { t, L } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const active: CategoryId | "all" =
    categoryParam && isCategoryId(categoryParam) ? categoryParam : "all";

  const products = active === "all" ? PRODUCTS : productsByCategory(active);

  function selectCategory(id: CategoryId | "all") {
    router.replace(id === "all" ? "/products" : `/products?category=${id}`, {
      scroll: false,
    });
  }

  return (
    <div>
      <header className="mb-6 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-forest-700">
          {t.products.eyebrow}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">
          {t.products.pageTitle}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-forest-800/75 sm:text-base">
          {t.products.pageSub}
        </p>
      </header>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.categories.eyebrow}>
        <button
          type="button"
          aria-pressed={active === "all"}
          onClick={() => selectCategory("all")}
          className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
            active === "all"
              ? "bg-forest-900 text-white shadow-md shadow-forest-900/20"
              : "border border-forest-200 bg-white text-forest-900 hover:border-forest-400"
          }`}
        >
          {t.products.all}
        </button>
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={active === category.id}
            onClick={() => selectCategory(category.id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              active === category.id
                ? "bg-forest-900 text-white shadow-md shadow-forest-900/20"
                : "border border-forest-200 bg-white text-forest-900 hover:border-forest-400"
            }`}
          >
            {L(category.name)}
          </button>
        ))}
      </div>

      {/* Sample notice */}
      <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-gold-300/70 bg-gold-50 px-4 py-3 text-xs leading-relaxed text-forest-900 sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
        <p>
          <strong className="font-extrabold">{t.products.sampleTitle}:</strong>{" "}
          {t.products.sampleNote}
        </p>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-forest-700/75">
        {products.length} {t.products.countLabel}
      </p>

      {products.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-forest-100 bg-white p-10 text-center shadow-soft">
          <p className="text-base font-bold text-forest-950">{t.products.empty}</p>
          <button
            type="button"
            onClick={() => selectCategory("all")}
            className="btn-primary mt-5"
          >
            {t.products.showAll}
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
