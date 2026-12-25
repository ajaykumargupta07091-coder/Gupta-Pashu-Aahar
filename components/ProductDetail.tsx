"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Info, MessageCircle, Phone, Truck } from "lucide-react";
import { QuantityPicker } from "./QuantityPicker";
import { useLanguage } from "./LanguageProvider";
import { formatRupees } from "@/lib/cart";
import { getCategory, type Product } from "@/lib/products";
import { getProductPriceInfo, isOutOfStock } from "@/lib/pricing";
import { productWholesaleLink } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";

export function ProductDetail({ product }: { product: Product }) {
  const { t, lang } = useLanguage();
  const category = getCategory(product.categoryId);
  const otherLang = lang === "hi" ? "en" : "hi";
  const priceInfo = getProductPriceInfo(product);
  const bagPrices = priceInfo.bags.filter((bag) => bag.price !== null);
  const outOfStock = isOutOfStock(product);

  return (
    <div className="container-x py-8 sm:py-12">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 transition-colors hover:text-forest-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t.product.back}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Product information */}
        <div className="lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-forest-100 bg-forest-50 shadow-card">
              <Image
                src={product.image}
                alt={product.imageAlt[lang]}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover"
              />
              {product.sample && (
                <span className="absolute left-3 top-3 rounded-full bg-gold-400 px-3 py-1 text-xs font-extrabold text-forest-950 shadow-sm">
                  {t.products.sampleBadge}
                </span>
              )}
            </div>

            <div>
              {category && (
                <p className="text-xs font-extrabold uppercase tracking-wider text-forest-600">
                  {t.product.categoryLabel}: {category.name[lang]}
                </p>
              )}
              <h1 className="mt-1.5 text-2xl font-extrabold leading-tight tracking-tight text-forest-950 sm:text-3xl">
                {product.name[lang]}
              </h1>
              <p className="mt-1 text-base font-semibold text-forest-700/80">
                {product.name[otherLang]}
              </p>

              <div className="mt-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                    outOfStock ? "bg-red-100 text-red-700" : "bg-forest-100 text-forest-800"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${outOfStock ? "bg-red-600" : "bg-forest-600"}`}
                    aria-hidden="true"
                  />
                  {outOfStock ? t.products.outOfStock : t.products.available}
                </span>
              </div>

              {/* Price */}
              <div className="mt-4">
                {product.pricePerKg !== null ? (
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-forest-950">
                      ₹{formatRupees(product.pricePerKg)}
                    </span>
                    <span className="text-sm font-bold text-forest-700">
                      / {t.products.pricePerKg}
                    </span>
                  </p>
                ) : bagPrices.length === 0 ? (
                  <>
                    <p className="inline-flex items-center gap-2 rounded-xl bg-gold-50 px-3.5 py-2.5 text-sm font-extrabold text-forest-950 ring-1 ring-gold-300/70">
                      <Phone className="h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
                      {t.common.contactForPrice}
                    </p>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-forest-700/75">
                      {t.product.priceMissing}
                    </p>
                  </>
                ) : null}
                {bagPrices.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5">
                    {bagPrices.map((bag) => (
                      <li
                        key={bag.size}
                        className="flex items-center justify-between gap-3 rounded-xl bg-forest-50/70 px-3.5 py-2 text-sm ring-1 ring-forest-100"
                      >
                        <span className="font-semibold text-forest-800">
                          {bag.size} KG {lang === "hi" ? "बोरी" : "bag"}
                        </span>
                        <span className="font-extrabold text-forest-950">
                          ₹{formatRupees(bag.price ?? 0)}{" "}
                          <span className="text-[11px] font-bold text-forest-700">
                            {t.products.perBag}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <h2 className="mt-5 text-xs font-extrabold uppercase tracking-wider text-forest-800">
                {t.product.aboutTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-forest-800/85 sm:text-base">
                {product.shortDescription[lang]}
              </p>

              <h2 className="mt-5 text-xs font-extrabold uppercase tracking-wider text-forest-800">
                {t.product.formatsTitle}
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm font-semibold text-forest-900">
                {product.availableFormats.loose && (
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
                    {t.products.looseFormat}
                  </li>
                )}
                {product.availableFormats.bags.map((size) => (
                  <li key={size} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
                    {size} KG {lang === "hi" ? "बोरी" : "bag"}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sample notice */}
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-gold-300/70 bg-gold-50 px-4 py-3 text-xs leading-relaxed text-forest-900 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
            <p>
              <strong className="font-extrabold">{t.product.sampleTitle}:</strong>{" "}
              {t.product.sampleText}
            </p>
          </div>
        </div>

        {/* Order panel */}
        <aside className="lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-forest-100 bg-white p-5 shadow-card sm:p-6">
              <h2 className="text-lg font-extrabold text-forest-950">{t.product.orderTitle}</h2>
              <div className="mt-4">
                <QuantityPicker product={product} />
              </div>
            </div>

            {/* Wholesale */}
            <div className="rounded-3xl border border-gold-300/70 bg-gold-50 p-5 sm:p-6">
              <h3 className="text-base font-extrabold text-forest-950">
                {t.product.wholesaleTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-forest-800/85 sm:text-sm">
                {t.product.wholesaleText}
              </p>
              <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                <a
                  href={productWholesaleLink(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold-400 px-3 text-sm font-bold text-forest-950 transition hover:bg-gold-300 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t.common.wholesaleInquiry}
                </a>
                <a
                  href={SITE.tel}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-forest-900 px-3 text-sm font-bold text-white transition hover:bg-forest-800 active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t.common.callNow}
                </a>
              </div>
            </div>

            {/* Delivery */}
            <div className="flex items-start gap-3 rounded-3xl border border-forest-100 bg-forest-50/70 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-forest-950">{t.product.deliveryTitle}</h3>
                <p className="mt-1 text-xs leading-relaxed text-forest-800/85 sm:text-sm">
                  {t.product.deliveryText}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
