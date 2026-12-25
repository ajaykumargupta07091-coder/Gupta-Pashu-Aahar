"use client";

import Image from "next/image";
import {
  Clock,
  IndianRupee,
  Info,
  MessageCircle,
  Package,
  Phone,
  PhoneCall,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { DeliverySection } from "./home/DeliverySection";
import { PRODUCTS, getCategory } from "@/lib/products";
import { SITE } from "@/lib/site";
import { generalWholesaleLink, productWholesaleLink } from "@/lib/whatsapp";

const BENEFIT_ICONS = [Package, IndianRupee, PhoneCall, MessageCircle];

export function WholesaleContent() {
  const { t, lang } = useLanguage();

  return (
    <div>
      {/* Header band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white">
        <div
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-400/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-forest-500/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-gold-300 ring-1 ring-white/15">
              {t.wholesale.eyebrow}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {t.wholesale.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-forest-100/85 sm:text-lg">
              {t.wholesale.sub}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={SITE.tel} className="btn-gold">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t.wholesale.callNow}
              </a>
              <a
                href={generalWholesaleLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.wholesale.whatsappInquiry}
              </a>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold-300">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t.wholesale.bannerSub}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-x py-12 sm:py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl">
          {t.wholesale.benefitsTitle}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.wholesale.benefits.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index] ?? Package;
            return (
              <article
                key={benefit.title}
                className="rounded-2xl border border-forest-100 bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-400 text-forest-950">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 text-base font-extrabold leading-snug text-forest-950">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-forest-800/80">{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Steps */}
      <section className="bg-forest-50/60 py-12 sm:py-16">
        <div className="container-x">
          <h2 className="text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl">
            {t.wholesale.stepsTitle}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {t.wholesale.steps.map((step) => (
              <article
                key={step.title}
                className="rounded-2xl border border-forest-100 bg-white p-5 shadow-soft"
              >
                <h3 className="text-lg font-extrabold text-forest-900">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-forest-800/80">{step.text}</p>
              </article>
            ))}
          </div>

          <p className="mt-6 flex max-w-3xl items-start gap-2.5 rounded-2xl border border-gold-300/70 bg-gold-50 px-4 py-3 text-xs font-medium leading-relaxed text-forest-900 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
            <span>{t.wholesale.note}</span>
          </p>
        </div>
      </section>

      {/* Sample product list with direct inquiry */}
      <section className="container-x py-12 sm:py-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl">
          {t.wholesale.listTitle}
        </h2>
        <p className="mt-2 text-sm text-forest-800/75">{t.wholesale.listNote}</p>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PRODUCTS.map((product) => {
            const category = getCategory(product.categoryId);
            return (
              <li
                key={product.id}
                className="flex min-w-0 items-center gap-3.5 rounded-2xl border border-forest-100 bg-white p-3.5 shadow-soft"
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-forest-50">
                  <Image
                    src={product.image}
                    alt={product.imageAlt[lang]}
                    fill
                    loading="lazy"
                    sizes="64px"
                    className="object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block break-words text-sm font-extrabold leading-snug text-forest-950 sm:text-base">
                    {product.name[lang]}
                  </span>
                  <span className="block text-xs font-semibold text-forest-700/80">
                    {category ? category.name[lang] : ""} · {t.common.contactForPrice}
                  </span>
                </span>
                <a
                  href={productWholesaleLink(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.common.wholesaleInquiry}: ${product.name[lang]}`}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-gold-400 px-3 text-xs font-extrabold text-forest-950 transition hover:bg-gold-300 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.common.wholesaleInquiry}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Delivery info */}
      <DeliverySection />

      {/* Direct contact strip */}
      <section className="container-x py-10 sm:py-14">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] border border-forest-100 bg-white p-6 shadow-card sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold leading-tight text-forest-950 sm:text-3xl">
              {t.wholesale.bannerTitle}
            </h2>
            <p className="mt-2 text-sm text-forest-800/80 sm:text-base">{t.wholesale.bannerSub}</p>
            <p className="mt-3 text-lg font-extrabold tracking-wide text-forest-900">
              {SITE.phone}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <a href={SITE.tel} className="btn-primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t.wholesale.callNow}
            </a>
            <a
              href={generalWholesaleLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.wholesale.whatsappInquiry}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
