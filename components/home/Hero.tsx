"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MessageCircle, Scale, Store, Truck, Wheat } from "lucide-react";
import { useLanguage } from "../LanguageProvider";
import { IMAGES } from "@/lib/images";
import { waLink } from "@/lib/site";

export function Hero() {
  const { t, lang } = useLanguage();

  const waText =
    lang === "hi"
      ? "नमस्ते गुप्ता पशु आहार, मुझे पशु आहार के बारे में जानकारी चाहिए।"
      : "Namaste GUPTA PASHU AAHAR, I want to know about your animal feed products.";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-50 via-cream to-cream">
      <div className="hero-pattern absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-300/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-forest-300/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-12 py-10 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
        {/* Text */}
        <div className="animate-fade-up lg:col-span-6 xl:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow-sm">
            <Wheat className="h-4 w-4 text-gold-500" aria-hidden="true" />
            {t.hero.badge}
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.14] tracking-tight text-forest-950 sm:text-5xl xl:text-6xl">
            {t.hero.titleA}{" "}
            <span className="relative inline-block">
              <span className="relative z-10">{t.hero.titleB}</span>
              <span
                className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded-sm bg-gold-300/70 sm:bottom-1.5 sm:h-4"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-forest-900/80 sm:text-lg">
            {t.hero.sub}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/products" className="btn-primary">
              {t.hero.ctaProducts}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.hero.ctaWhatsApp}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-forest-900/85">
            <li className="inline-flex items-center gap-2">
              <Store className="h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
              {t.hero.trust1}
            </li>
            <li className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
              {t.hero.trust2}
            </li>
            <li className="inline-flex items-center gap-2">
              <Scale className="h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
              {t.hero.trust3}
            </li>
          </ul>
        </div>

        {/* Visual */}
        <div className="relative animate-fade-in pb-8 lg:col-span-6 lg:pb-0 xl:col-span-5">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] border-4 border-white bg-forest-100 shadow-glow sm:aspect-[16/10]">
            <Image
              src={IMAGES.hero}
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-forest-950/85 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm sm:right-4 sm:top-4 sm:text-xs">
              <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {t.hero.floatBadge}
            </span>
          </div>

          <div className="absolute -bottom-1 left-3 right-3 mx-auto flex max-w-sm animate-float items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-3.5 shadow-card backdrop-blur sm:left-4 sm:right-auto sm:bottom-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
              <Wheat className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-extrabold leading-snug text-forest-950">
                {t.hero.floatTitle}
              </span>
              <span className="mt-0.5 block text-xs font-medium leading-snug text-forest-700">
                {t.hero.floatSub}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
