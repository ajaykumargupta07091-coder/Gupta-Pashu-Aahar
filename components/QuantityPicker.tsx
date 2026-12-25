"use client";

import { useMemo, useState } from "react";
import { Check, Minus, Package, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
import {
  formatKg,
  formatRupees,
  MAX_BAGS,
  parseBagCount,
  parseLooseKg,
  QUICK_KG_OPTIONS,
} from "@/lib/cart";
import { fill } from "@/lib/i18n";
import { getBagPrice, isOutOfStock, roundMoney } from "@/lib/pricing";
import type { BagSize, Product } from "@/lib/products";

/**
 * Flexible quantity selection:
 *  - Loose: customer enters any positive decimal weight in KG (no fixed options).
 *  - Bags: 25 KG or 50 KG bag, customer chooses the number of bags.
 * Total weight is calculated automatically.
 */
export function QuantityPicker({ product }: { product: Product }) {
  const { t, lang } = useLanguage();
  const { addItem } = useCart();

  const bagSizes = product.availableFormats.bags;
  const supportsLoose = product.availableFormats.loose;
  const supportsBags = bagSizes.length > 0;
  const bothModes = supportsLoose && supportsBags;

  const [mode, setMode] = useState<"loose" | "bag">(supportsLoose ? "loose" : "bag");
  const [kgInput, setKgInput] = useState("");
  const [bagSize, setBagSize] = useState<BagSize>(bagSizes[0] ?? 25);
  const [bagsInput, setBagsInput] = useState("1");
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const parsedKg = parseLooseKg(kgInput);
  const parsedBags = parseBagCount(bagsInput);

  const totalWeight = useMemo<number | null>(() => {
    if (mode === "loose") return parsedKg;
    if (parsedBags === null) return null;
    return parsedBags * bagSize;
  }, [mode, parsedKg, parsedBags, bagSize]);

  const outOfStock = isOutOfStock(product);
  const bagPrice = getBagPrice(product, bagSize);
  // Price for the current selection. Null until the shop confirms the price.
  const estimatedAmount: number | null =
    mode === "loose"
      ? parsedKg !== null && product.pricePerKg !== null
        ? roundMoney(parsedKg * product.pricePerKg)
        : null
      : parsedBags !== null && bagPrice.price !== null
        ? roundMoney(parsedBags * bagPrice.price)
        : null;

  const tabClass = (active: boolean) =>
    `h-9 rounded-lg text-xs font-bold transition-colors sm:text-sm ${
      active ? "bg-forest-900 text-white shadow-sm" : "text-forest-800 hover:bg-forest-50"
    }`;

  function resetFeedback() {
    setError("");
    setAdded(false);
  }

  function handleAdd() {
    setAdded(false);

    if (mode === "loose") {
      if (parsedKg === null) {
        setError(t.qty.errKg);
        return;
      }
      addItem({ productId: product.id, mode: "loose", quantity: parsedKg });
    } else {
      if (parsedBags === null) {
        const typed = Number.parseInt(bagsInput, 10);
        setError(Number.isFinite(typed) && typed > MAX_BAGS ? t.qty.errMax : t.qty.errBags);
        return;
      }
      addItem({
        productId: product.id,
        mode: "bag",
        quantity: parsedBags,
        bagSizeKg: bagSize,
      });
    }

    setError("");
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  // Out of stock: no quantity controls and no add-to-cart button.
  // Wholesale / availability inquiry stays available through WhatsApp on the card and page.
  if (outOfStock) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50/70 p-3.5 sm:p-4">
        <p className="flex items-center gap-2 text-sm font-extrabold text-red-700">
          <Package className="h-4 w-4 shrink-0" aria-hidden="true" />
          {t.qty.outOfStockTitle}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-forest-800/85">
          {t.qty.outOfStockText}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-forest-100 bg-forest-50/60 p-3.5 sm:p-4">
      {/* Mode switch: loose KG or bags */}
      <div
        role="group"
        aria-label={t.qty.title}
        className={`grid gap-1 rounded-xl bg-white p-1 shadow-sm ${
          bothModes ? "grid-cols-2" : "grid-cols-1"
        }`}
      >
        {supportsLoose && (
          <button
            type="button"
            aria-pressed={mode === "loose"}
            onClick={() => {
              setMode("loose");
              resetFeedback();
            }}
            className={tabClass(mode === "loose")}
          >
            {t.qty.loose}
          </button>
        )}
        {supportsBags && (
          <button
            type="button"
            aria-pressed={mode === "bag"}
            onClick={() => {
              setMode("bag");
              resetFeedback();
            }}
            className={tabClass(mode === "bag")}
          >
            {t.qty.bag}
          </button>
        )}
      </div>

      {mode === "loose" ? (
        <div className="mt-3 space-y-2.5">
          <label className="block">
            <span className="text-xs font-semibold text-forest-800">{t.qty.kgLabel}</span>
            <div className="mt-1 flex items-center gap-2">
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={kgInput}
                onChange={(event) => {
                  setKgInput(event.target.value.replace(/[^0-9.,]/g, "").slice(0, 9));
                  resetFeedback();
                }}
                placeholder={t.qty.kgPlaceholder}
                className="h-11 w-full min-w-0 rounded-xl border border-forest-200 bg-white px-3.5 text-base font-bold text-forest-950 outline-none transition placeholder:text-sm placeholder:font-medium placeholder:text-forest-400 focus:border-forest-500 focus:ring-2 focus:ring-forest-500/20"
              />
              <span className="shrink-0 rounded-lg bg-forest-900 px-2.5 py-2.5 text-xs font-extrabold leading-none text-white">
                KG
              </span>
            </div>
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-forest-700/80">
              {t.qty.quick}:
            </span>
            {QUICK_KG_OPTIONS.map((kg) => (
              <button
                key={kg}
                type="button"
                onClick={() => {
                  setKgInput(String(kg));
                  resetFeedback();
                }}
                className={`rounded-full border px-2.5 py-1 text-xs font-bold transition ${
                  kgInput === String(kg)
                    ? "border-forest-900 bg-forest-900 text-white"
                    : "border-forest-200 bg-white text-forest-800 hover:border-forest-400"
                }`}
              >
                {kg} KG
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          {bagSizes.length > 1 && (
            <div>
              <span className="text-xs font-semibold text-forest-800">{t.qty.bagSize}</span>
              <div className="mt-1 grid grid-cols-2 gap-1.5">
                {bagSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={bagSize === size}
                    onClick={() => {
                      setBagSize(size);
                      resetFeedback();
                    }}
                    className={`h-10 rounded-xl border-2 text-sm font-bold transition ${
                      bagSize === size
                        ? "border-forest-900 bg-forest-900 text-white"
                        : "border-forest-200 bg-white text-forest-800 hover:border-forest-400"
                    }`}
                  >
                    {size} KG {lang === "hi" ? "बोरी" : "bag"}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <span className="text-xs font-semibold text-forest-800">{t.qty.bagLabel}</span>
            <div className="mt-1 flex items-center gap-2">
              <button
                type="button"
                aria-label={t.qty.decreaseBags}
                disabled={(parsedBags ?? 1) <= 1}
                onClick={() => {
                  setBagsInput(String(Math.max(1, (parsedBags ?? 1) - 1)));
                  resetFeedback();
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-forest-200 bg-white text-forest-900 transition hover:bg-forest-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={bagsInput}
                onChange={(event) => {
                  setBagsInput(event.target.value.replace(/[^0-9]/g, "").slice(0, 3));
                  resetFeedback();
                }}
                aria-label={t.qty.bagLabel}
                className="h-10 w-full min-w-0 rounded-xl border border-forest-200 bg-white text-center text-base font-bold text-forest-950 outline-none transition focus:border-forest-500 focus:ring-2 focus:ring-forest-500/20"
              />
              <button
                type="button"
                aria-label={t.qty.increaseBags}
                onClick={() => {
                  setBagsInput(String(Math.min(MAX_BAGS, (parsedBags ?? 0) + 1)));
                  resetFeedback();
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-forest-200 bg-white text-forest-900 transition hover:bg-forest-50 active:scale-95"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-forest-700/80">
              {bagSize} KG × {(parsedBags ?? 0).toLocaleString("en-IN")} {lang === "hi" ? "बोरी" : "bag(s)"}
            </p>
            {bagPrice.price !== null && (
              <p className="mt-1 text-[11px] font-bold text-forest-700">
                {fill(t.qty.bagPriceEach, {
                  size: bagSize,
                  price: formatRupees(bagPrice.price),
                })}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Auto-calculated total weight */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 shadow-sm">
        <span className="text-xs font-semibold text-forest-700">{t.qty.totalWeight}</span>
        <span className="text-sm font-extrabold text-forest-950" aria-live="polite">
          {totalWeight !== null && totalWeight > 0 ? `${formatKg(totalWeight)} KG` : "—"}
        </span>
      </div>

      {/* Estimated amount for the selected quantity (only when a price is confirmed) */}
      {estimatedAmount !== null && (
        <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 shadow-sm">
          <span className="text-xs font-semibold text-forest-700">{t.qty.estimatedAmount}</span>
          <span className="text-sm font-extrabold text-forest-950" aria-live="polite">
            ₹{formatRupees(estimatedAmount)}
          </span>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-2 text-xs font-bold text-red-600">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleAdd}
        className={`mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-white transition-all duration-200 active:scale-[0.98] ${
          added
            ? "bg-forest-600"
            : "bg-forest-900 shadow-lg shadow-forest-900/20 hover:bg-forest-800"
        }`}
      >
        {added ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
        )}
        {added ? t.qty.added : t.qty.addToCart}
      </button>
    </div>
  );
}
