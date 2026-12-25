"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { QuantityPicker } from "./QuantityPicker";
import { useLanguage } from "./LanguageProvider";
import { getCategory, type Product } from "@/lib/products";
import { formatRupees } from "@/lib/cart";
import { fill } from "@/lib/i18n";
import { getProductPriceInfo, isOutOfStock } from "@/lib/pricing";
import { productWholesaleLink } from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  const { t, lang } = useLanguage();
  const category = getCategory(product.categoryId);
  const otherLang = lang === "hi" ? "en" : "hi";
  const priceInfo = getProductPriceInfo(product);
  const bagPrices = priceInfo.bags.filter((bag) => bag.price !== null);
  const outOfStock = isOutOfStock(product);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-forest-50"
        aria-label={`${product.name[lang]} — ${t.products.viewDetails}`}
      >
        <Image
          src={product.image}
          alt={product.imageAlt[lang]}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.sample && (
          <span className="absolute left-3 top-3 rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-extrabold text-forest-950 shadow-sm">
            {t.products.sampleBadge}
          </span>
        )}
        {outOfStock && (
          <span className="absolute right-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
            {t.products.outOfStock}
          </span>
        )}
        {category && (
          <span className="absolute bottom-3 left-3 rounded-full bg-forest-950/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {category.name[lang]}
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-extrabold leading-snug text-forest-950 sm:text-xl">
          <Link href={`/products/${product.slug}`} className="transition-colors hover:text-forest-700">
            {product.name[lang]}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-forest-700/80">{product.name[otherLang]}</p>

        <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
          {product.shortDescription[lang]}
        </p>

        {/* Price */}
        <div className="mt-3.5">
          {product.pricePerKg !== null ? (
            <p className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-forest-950">
                ₹{formatRupees(product.pricePerKg)}
              </span>
              <span className="text-xs font-bold text-forest-700">
                {t.products.pricePerKg}
              </span>
            </p>
          ) : bagPrices.length === 0 ? (
            <p className="inline-flex items-start gap-1.5 rounded-lg bg-gold-50 px-2.5 py-1.5 text-xs font-bold leading-snug text-forest-900 ring-1 ring-gold-300/70">
              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-700" aria-hidden="true" />
              {t.common.contactForPrice}
            </p>
          ) : null}
          {bagPrices.length > 0 && (
            <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold text-forest-700">
              {bagPrices.map((bag) => (
                <span key={bag.size}>
                  {fill(t.products.bagPriceLabel, {
                    size: bag.size,
                    price: formatRupees(bag.price ?? 0),
                  })}
                </span>
              ))}
            </p>
          )}
        </div>

        {/* Available formats */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.availableFormats.loose && (
            <span className="rounded-full bg-forest-50 px-2.5 py-1 text-[11px] font-semibold text-forest-800 ring-1 ring-forest-100">
              {t.products.looseFormat}
            </span>
          )}
          {product.availableFormats.bags.map((size) => (
            <span
              key={size}
              className="rounded-full bg-forest-50 px-2.5 py-1 text-[11px] font-semibold text-forest-800 ring-1 ring-forest-100"
            >
              {size} KG {lang === "hi" ? "बोरी" : "bag"}
            </span>
          ))}
        </div>

        {/* Quantity picker + add to cart */}
        <div className="mt-4">
          <QuantityPicker product={product} />
        </div>

        {/* Wholesale inquiry */}
        <a
          href={productWholesaleLink(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-gold-400 bg-gold-50 text-sm font-bold text-forest-950 transition hover:bg-gold-100 active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t.common.wholesaleInquiry}
        </a>

        <Link
          href={`/products/${product.slug}`}
          className="mt-auto inline-flex items-center justify-center gap-1 pt-3 text-xs font-bold text-forest-700 transition-colors hover:text-forest-950"
        >
          {t.products.viewDetails}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
