"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Info,
  MessageCircle,
  Phone,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
import { fill } from "@/lib/i18n";
import {
  formatKg,
  formatRupees,
  itemWeightKg,
  type CartItem,
} from "@/lib/cart";
import { getProductById } from "@/lib/products";
import { SITE, waLink } from "@/lib/site";
import {
  buildRetailOrderMessage,
  type DeliveryDistance,
  type Fulfillment,
} from "@/lib/whatsapp";

type FieldErrors = Partial<
  Record<
    "name" | "mobile" | "address" | "village" | "pincode" | "confirm" | "cart" | "distance",
    string
  >
>;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-bold text-red-600">
      {message}
    </p>
  );
}

export function CheckoutForm() {
  const { t, lang } = useLanguage();
  const { items, hydrated, totalWeightKg, subtotal, hasUnpriced } = useCart();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [village, setVillage] = useState("");
  const [pincode, setPincode] = useState("");
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [deliveryDistance, setDeliveryDistance] = useState<DeliveryDistance>("within10");
  const [confirm, setConfirm] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const itemLines = useMemo(
    () =>
      items
        .map((item) => {
          const product = getProductById(item.productId);
          return product ? { item, product } : null;
        })
        .filter((entry): entry is { item: CartItem; product: NonNullable<ReturnType<typeof getProductById>> } => entry !== null),
    [items]
  );

  function summaryFor(item: CartItem): string {
    if (item.mode === "loose") {
      return fill(t.cart.looseSummary, { kg: formatKg(item.quantity) });
    }
    return fill(t.cart.bagSummaryTotal, {
      bags: item.quantity,
      size: item.bagSizeKg ?? 0,
      total: formatKg(itemWeightKg(item)),
    });
  }

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanName = name.trim();
    let digits = mobile.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    const cleanAddress = address.trim();
    const cleanVillage = village.trim();
    const cleanPincode = pincode.replace(/\D/g, "");

    const nextErrors: FieldErrors = {};
    if (items.length === 0) nextErrors.cart = t.checkout.errors.cart;
    if (cleanName.length < 2) nextErrors.name = t.checkout.errors.name;
    if (!/^[6-9]\d{9}$/.test(digits)) nextErrors.mobile = t.checkout.errors.mobile;
    if (cleanAddress.length < 5) nextErrors.address = t.checkout.errors.address;
    if (cleanVillage.length < 2) nextErrors.village = t.checkout.errors.village;
    if (!/^[1-9]\d{5}$/.test(cleanPincode)) nextErrors.pincode = t.checkout.errors.pincode;
    if (!confirm) nextErrors.confirm = t.checkout.errors.confirm;
    if (fulfillment === "delivery" && deliveryDistance === "beyond10") {
      nextErrors.distance = t.checkout.errors.distance;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setWaUrl(null);
      return;
    }

    const message = buildRetailOrderMessage({
      name: cleanName,
      mobile: digits,
      address: cleanAddress,
      village: cleanVillage,
      pincode: cleanPincode,
      fulfillment,
      deliveryDistance,
      items,
    });
    const url = waLink(message);
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 150);
  }

  if (!hydrated) {
    return (
      <div className="container-x py-14 sm:py-20" aria-busy="true">
        <div className="mx-auto h-44 max-w-xl animate-pulse rounded-[2rem] bg-forest-50" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-14 sm:py-20">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-[2rem] border border-forest-100 bg-white px-6 py-12 text-center shadow-card">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
            <ShoppingCart className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-forest-950 sm:text-3xl">
            {t.cart.emptyTitle}
          </h1>
          <p className="mt-2 text-sm text-forest-800/75 sm:text-base">
            {t.checkout.emptyCart}
          </p>
          <Link href="/products" className="btn-primary mt-6">
            {t.cart.browse}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">
          {t.checkout.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-forest-800/75 sm:text-base">
          {t.checkout.sub}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Form */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-3xl border border-forest-100 bg-white p-5 shadow-card sm:p-6">
            <h2 className="text-lg font-extrabold text-forest-950">{t.checkout.formTitle}</h2>

            <div className="mt-4 grid gap-4">
              <div>
                <label htmlFor="co-name" className="label-text">
                  {t.checkout.name} <span className="text-red-500">*</span>
                </label>
                <input
                  id="co-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                  placeholder={t.checkout.namePh}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "co-name-err" : undefined}
                  className={`field ${errors.name ? "field-error" : ""}`}
                />
                <FieldError id="co-name-err" message={errors.name} />
              </div>

              <div>
                <label htmlFor="co-mobile" className="label-text">
                  {t.checkout.mobile} <span className="text-red-500">*</span>
                </label>
                <input
                  id="co-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={12}
                  value={mobile}
                  onChange={(event) => {
                    setMobile(event.target.value.replace(/\D/g, "").slice(0, 12));
                    clearError("mobile");
                  }}
                  placeholder={t.checkout.mobilePh}
                  aria-invalid={errors.mobile ? true : undefined}
                  aria-describedby={errors.mobile ? "co-mobile-err" : undefined}
                  className={`field ${errors.mobile ? "field-error" : ""}`}
                />
                <FieldError id="co-mobile-err" message={errors.mobile} />
              </div>

              <div>
                <label htmlFor="co-address" className="label-text">
                  {t.checkout.address} <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="co-address"
                  name="address"
                  rows={2}
                  autoComplete="street-address"
                  maxLength={200}
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    clearError("address");
                  }}
                  placeholder={t.checkout.addressPh}
                  aria-invalid={errors.address ? true : undefined}
                  aria-describedby={errors.address ? "co-address-err" : undefined}
                  className={`field h-auto py-3 ${errors.address ? "field-error" : ""}`}
                />
                <FieldError id="co-address-err" message={errors.address} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-village" className="label-text">
                    {t.checkout.village} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="co-village"
                    name="village"
                    type="text"
                    maxLength={80}
                    value={village}
                    onChange={(event) => {
                      setVillage(event.target.value);
                      clearError("village");
                    }}
                    placeholder={t.checkout.villagePh}
                    aria-invalid={errors.village ? true : undefined}
                    aria-describedby={errors.village ? "co-village-err" : undefined}
                    className={`field ${errors.village ? "field-error" : ""}`}
                  />
                  <FieldError id="co-village-err" message={errors.village} />
                </div>

                <div>
                  <label htmlFor="co-pincode" className="label-text">
                    {t.checkout.pincode} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="co-pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    value={pincode}
                    onChange={(event) => {
                      setPincode(event.target.value.replace(/\D/g, "").slice(0, 6));
                      clearError("pincode");
                    }}
                    placeholder={t.checkout.pincodePh}
                    aria-invalid={errors.pincode ? true : undefined}
                    aria-describedby={errors.pincode ? "co-pincode-err" : undefined}
                    className={`field ${errors.pincode ? "field-error" : ""}`}
                  />
                  <FieldError id="co-pincode-err" message={errors.pincode} />
                </div>
              </div>

              {/* Delivery or shop pickup */}
              <fieldset>
                <legend className="label-text">{t.checkout.fulfillment}</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 transition ${
                      fulfillment === "delivery"
                        ? "border-forest-900 bg-forest-50/70"
                        : "border-forest-100 bg-white hover:border-forest-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="fulfillment"
                      value="delivery"
                      checked={fulfillment === "delivery"}
                      onChange={() => {
                        setFulfillment("delivery");
                        clearError("confirm");
                      }}
                      className="mt-1 h-4 w-4 accent-[#14532D]"
                    />
                    <span>
                      <span className="flex items-center gap-2 text-sm font-extrabold text-forest-950">
                        <Truck className="h-4 w-4 text-forest-700" aria-hidden="true" />
                        {t.checkout.deliveryOpt}
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-forest-700">
                        {t.checkout.deliveryOptText}
                      </span>
                    </span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-3.5 transition ${
                      fulfillment === "pickup"
                        ? "border-forest-900 bg-forest-50/70"
                        : "border-forest-100 bg-white hover:border-forest-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="fulfillment"
                      value="pickup"
                      checked={fulfillment === "pickup"}
                      onChange={() => {
                        setFulfillment("pickup");
                        clearError("confirm");
                        clearError("distance");
                      }}
                      className="mt-1 h-4 w-4 accent-[#14532D]"
                    />
                    <span>
                      <span className="flex items-center gap-2 text-sm font-extrabold text-forest-950">
                        <Store className="h-4 w-4 text-forest-700" aria-hidden="true" />
                        {t.checkout.pickupOpt}
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-forest-700">
                        {t.checkout.pickupOptText}
                      </span>
                    </span>
                  </label>
                </div>

                {fulfillment === "delivery" && (
                  <div className="mt-3 rounded-2xl border border-forest-100 bg-white p-3.5">
                    <span className="label-text">{t.checkout.distanceTitle}</span>
                    <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
                      {(["within10", "beyond10"] as const).map((option) => (
                        <label
                          key={option}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border-2 p-3 transition ${
                            deliveryDistance === option
                              ? "border-forest-900 bg-forest-50/70"
                              : "border-forest-100 bg-white hover:border-forest-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="deliveryDistance"
                            value={option}
                            checked={deliveryDistance === option}
                            onChange={() => {
                              setDeliveryDistance(option);
                              clearError("distance");
                            }}
                            className="mt-1 h-4 w-4 shrink-0 accent-[#14532D]"
                          />
                          <span>
                            <span className="block text-sm font-extrabold text-forest-950">
                              {option === "within10" ? t.checkout.within10 : t.checkout.beyond10}
                            </span>
                            <span className="mt-0.5 block text-xs font-medium text-forest-700">
                              {option === "within10"
                                ? t.checkout.within10Text
                                : t.checkout.beyond10Text}
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>

                    {deliveryDistance === "beyond10" && (
                      <div
                        role="alert"
                        className="mt-2.5 rounded-xl border border-red-200 bg-red-50/70 p-3"
                      >
                        <p className="text-xs font-bold leading-relaxed text-red-700 sm:text-sm">
                          {t.checkout.beyond10Text}
                        </p>
                        <a
                          href={SITE.tel}
                          className="mt-2 inline-flex h-10 items-center gap-2 rounded-xl bg-forest-900 px-4 text-xs font-bold text-white transition hover:bg-forest-800"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          {t.checkout.callShop}: {SITE.phone}
                        </a>
                      </div>
                    )}
                    <FieldError id="co-distance-err" message={errors.distance} />
                  </div>
                )}
              </fieldset>

              {/* Confirm conditions */}
              <div>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-forest-100 bg-forest-50/60 p-3.5">
                  <input
                    type="checkbox"
                    checked={confirm}
                    onChange={(event) => {
                      setConfirm(event.target.checked);
                      clearError("confirm");
                    }}
                    aria-invalid={errors.confirm ? true : undefined}
                    aria-describedby={errors.confirm ? "co-confirm-err" : undefined}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#14532D]"
                  />
                  <span className="text-xs font-semibold leading-relaxed text-forest-900 sm:text-sm">
                    {fulfillment === "delivery"
                      ? t.checkout.confirmCheck
                      : t.checkout.confirmPickup}
                  </span>
                </label>
                <FieldError id="co-confirm-err" message={errors.confirm} />
              </div>
            </div>

            {errors.cart && (
              <p role="alert" className="mt-3 text-sm font-bold text-red-600">
                {errors.cart}
              </p>
            )}

            <button type="submit" className="btn-whatsapp mt-5 w-full">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {t.checkout.send}
            </button>

            {/* After WhatsApp opens */}
            {waUrl && (
              <div
                ref={resultRef}
                role="status"
                aria-live="polite"
                className="mt-5 scroll-mt-28 rounded-2xl border-2 border-forest-300 bg-forest-50 p-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-forest-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-extrabold text-forest-950">
                      {t.checkout.afterTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-forest-800/85 sm:text-sm">
                      {t.checkout.afterText}
                    </p>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-forest-800/75">
                      {t.checkout.afterNotOpened}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-bold text-white transition hover:bg-[#1fb457]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        {t.checkout.reopen}
                      </a>
                      <a
                        href={SITE.tel}
                        className="inline-flex h-10 items-center gap-2 rounded-xl bg-forest-900 px-4 text-xs font-bold text-white transition hover:bg-forest-800"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        {SITE.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order summary + delivery rules */}
        <aside className="lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-forest-100 bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-forest-950">
                  {t.checkout.orderTitle}
                </h2>
                <Link
                  href="/cart"
                  className="text-xs font-bold text-forest-700 underline-offset-2 hover:underline"
                >
                  {t.checkout.editCart}
                </Link>
              </div>

              <ul className="mt-3 divide-y divide-forest-50">
                {itemLines.map(({ item, product }) => (
                  <li key={item.id} className="flex items-start justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-forest-950">{product.name[lang]}</p>
                      <p className="mt-0.5 text-xs font-medium text-forest-700/80">
                        {summaryFor(item)}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-forest-800">
                      {formatKg(itemWeightKg(item))} KG
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-2 space-y-2 border-t border-dashed border-forest-100 pt-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="font-semibold text-forest-800/80">{t.cart.totalWeight}</dt>
                  <dd className="font-extrabold text-forest-950">
                    {formatKg(totalWeightKg)} KG
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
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
              <p className="mt-3 text-[11px] font-medium leading-relaxed text-forest-700/75">
                {t.cart.estimatedNote}
              </p>
            </div>

            <div className="rounded-3xl border border-forest-100 bg-forest-50/70 p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-forest-950">
                <Info className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                {t.checkout.deliveryTitle}
              </h2>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-forest-800/85">
                {t.checkout.deliveryRules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
