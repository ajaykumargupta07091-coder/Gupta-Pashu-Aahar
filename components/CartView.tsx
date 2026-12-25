"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Minus, Plus, Scale, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
import { fill } from "@/lib/i18n";
import {
  formatKg,
  formatRupees,
  getLinePrice,
  itemWeightKg,
  MAX_BAGS,
  type CartItem,
} from "@/lib/cart";
import { getProductById } from "@/lib/products";

function CartRow({ item }: { item: CartItem }) {
  const { t, lang } = useLanguage();
  const { updateQuantity, removeItem } = useCart();
  const [draft, setDraft] = useState(String(item.quantity));

  useEffect(() => {
    setDraft(String(item.quantity));
  }, [item.quantity]);

  const product = getProductById(item.productId);
  if (!product) return null;

  const otherLang = lang === "hi" ? "en" : "hi";
  const weight = itemWeightKg(item);
  const price = getLinePrice(item, product);

  const summary =
    item.mode === "loose"
      ? fill(t.cart.looseSummary, { kg: formatKg(item.quantity) })
      : fill(t.cart.bagSummaryTotal, {
          bags: item.quantity,
          size: item.bagSizeKg ?? 0,
          total: formatKg(weight),
        });

  function handleChange(raw: string) {
    const clean =
      item.mode === "loose"
        ? raw.replace(/[^0-9.,]/g, "").slice(0, 9)
        : raw.replace(/[^0-9]/g, "").slice(0, 3);
    setDraft(clean);
    if (clean === "") return;
    const value =
      item.mode === "loose"
        ? Number.parseFloat(clean.replace(",", "."))
        : Number.parseInt(clean, 10);
    if (Number.isFinite(value)) updateQuantity(item.id, value);
  }

  function handleBlur() {
    const parsed =
      item.mode === "loose"
        ? Number.parseFloat(draft.replace(",", "."))
        : Number.parseInt(draft, 10);
    if (draft === "" || !Number.isFinite(parsed) || parsed <= 0) {
      setDraft(String(item.quantity));
    }
  }

  return (
    <article className="flex gap-3 rounded-2xl border border-forest-100 bg-white p-3.5 shadow-soft sm:gap-4 sm:p-4">
      <Link
        href={`/products/${product.slug}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-forest-50 sm:h-24 sm:w-24"
        aria-label={product.name[lang]}
      >
        <Image
          src={product.image}
          alt={product.imageAlt[lang]}
          fill
          loading="lazy"
          sizes="96px"
          className="object-cover"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-extrabold leading-snug text-forest-950 sm:text-lg">
              <Link href={`/products/${product.slug}`} className="hover:text-forest-700">
                {product.name[lang]}
              </Link>
            </h3>
            <p className="text-xs font-semibold text-forest-700/80">{product.name[otherLang]}</p>
            <p className="mt-1 text-xs font-bold text-forest-800 sm:text-sm">{summary}</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            aria-label={`${t.cart.remove}: ${product.name[lang]}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 sm:h-9 sm:w-9"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-forest-700/80">
              {t.cart.quantity} ({item.mode === "loose" ? "KG" : t.qty.bagUnit})
            </span>
            <div className="flex items-center gap-1.5">
              {item.mode === "bag" && (
                <button
                  type="button"
                  aria-label={t.qty.decreaseBags}
                  disabled={item.quantity <= 1}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-forest-200 bg-white text-forest-900 transition hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <input
                type="text"
                inputMode={item.mode === "loose" ? "decimal" : "numeric"}
                value={draft}
                onChange={(event) => handleChange(event.target.value)}
                onBlur={handleBlur}
                aria-label={`${t.cart.quantity} — ${product.name[lang]}`}
                className="h-11 w-20 rounded-lg border border-forest-200 bg-white text-center text-sm font-bold text-forest-950 outline-none transition focus:border-forest-500 focus:ring-2 focus:ring-forest-500/20 sm:h-9"
              />
              {item.mode === "bag" && (
                <button
                  type="button"
                  aria-label={t.qty.increaseBags}
                  disabled={item.quantity >= MAX_BAGS}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-forest-200 bg-white text-forest-900 transition hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="text-right">
            <span className="block text-[11px] font-bold uppercase tracking-wide text-forest-700/80">
              {t.cart.totalWeight}
            </span>
            <span className="text-sm font-extrabold text-forest-950">
              {formatKg(weight)} KG
            </span>
            <span className="mt-0.5 block text-xs font-bold text-forest-700">
              {price !== null ? `≈ ₹${formatRupees(price)}` : t.cart.itemPricePending}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CartView() {
  const { t } = useLanguage();
  const { items, hydrated, itemCount, totalWeightKg, subtotal, hasUnpriced, clearCart } =
    useCart();

  if (!hydrated) {
    return (
      <div className="container-x py-14 sm:py-20" aria-busy="true">
        <div className="mx-auto h-44 max-w-xl animate-pulse rounded-[2rem] bg-forest-50" />
      </div>
    );
  }

  if (itemCount === 0) {
    return (
      <div className="container-x py-14 sm:py-20">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-[2rem] border border-forest-100 bg-white px-6 py-12 text-center shadow-card">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
            <ShoppingCart className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-forest-950 sm:text-3xl">
            {t.cart.emptyTitle}
          </h1>
          <p className="mt-2 text-sm text-forest-800/75 sm:text-base">{t.cart.emptyText}</p>
          <Link href="/products" className="btn-primary mt-6">
            {t.cart.browse}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="mt-5 text-[11px] font-medium leading-relaxed text-forest-700/70">
            {t.cart.savedNote}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">
            {t.cart.title}
          </h1>
          <p className="mt-1.5 text-sm text-forest-800/75 sm:text-base">{t.cart.sub}</p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 transition-colors hover:text-forest-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.cart.keepShopping}
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-8">
          {items.map((item) => (
            <CartRow key={item.id} item={item} />
          ))}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (window.confirm(t.cart.clearConfirm)) clearCart();
              }}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.cart.clear}
            </button>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-3xl border border-forest-100 bg-white p-5 shadow-card sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-forest-950">{t.checkout.orderTitle}</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="inline-flex items-center gap-2 font-semibold text-forest-800/80">
                  <Scale className="h-4 w-4 text-forest-600" aria-hidden="true" />
                  {t.cart.totalWeight}
                </dt>
                <dd className="font-extrabold text-forest-950">
                  {formatKg(totalWeightKg)} KG
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-dashed border-forest-100 pt-3">
                <dt className="font-semibold text-forest-800/80">{t.cart.subtotal}</dt>
                <dd className="text-right font-extrabold text-forest-950">
                  {subtotal !== null ? (
                    `₹${formatRupees(subtotal)}`
                  ) : (
                    <span className="text-xs font-bold text-forest-700">
                      {t.cart.pricePending}
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            {hasUnpriced && (
              <p className="mt-3 rounded-xl bg-gold-50 px-3 py-2.5 text-xs font-medium leading-relaxed text-forest-900 ring-1 ring-gold-300/60">
                {t.cart.priceNote}
              </p>
            )}
            {subtotal !== null && (
              <p className="mt-3 text-xs leading-relaxed text-forest-700/80">
                {t.cart.estimatedNote}
              </p>
            )}

            <Link href="/checkout" className="btn-primary mt-5 w-full">
              {t.cart.proceed}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-4 text-center text-[11px] font-medium leading-relaxed text-forest-700/70">
              {t.cart.savedNote}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
