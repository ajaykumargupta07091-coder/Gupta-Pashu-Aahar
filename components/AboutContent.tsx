"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Handshake,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { IMAGES } from "@/lib/images";
import { SITE, waLink } from "@/lib/site";

const POINT_ICONS = [Handshake, Package, Store, ShoppingCart, MapPin];

export function AboutContent() {
  const { t, lang } = useLanguage();

  return (
    <div>
      {/* Header band */}
      <section className="relative overflow-hidden bg-gradient-to-b from-forest-50 to-cream">
        <div className="hero-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-white/90 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-forest-700">
              {t.about.eyebrow}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-forest-950 sm:text-4xl lg:text-5xl">
              {t.about.title}
            </h1>
            <p className="mt-4 text-base font-semibold leading-relaxed text-forest-800 sm:text-lg">
              {t.about.lead}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={SITE.tel} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t.common.callNow}
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.common.whatsappContact}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-forest-100 shadow-glow">
              <Image
                src={IMAGES.shop}
                alt={t.about.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="container-x py-12 sm:py-16">
        <div className="rounded-[2rem] border border-forest-100 bg-white p-6 shadow-soft sm:p-9">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-extrabold leading-tight text-forest-950 sm:text-3xl">
                {t.brand.name}
              </h2>
              <p className="mt-2 text-sm font-bold text-gold-600">{t.brand.nameEn}</p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-forest-700">
                {t.brand.kind}
              </p>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-forest-800/85 sm:text-base lg:col-span-8">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Focus points */}
      <section className="container-x pb-12 sm:pb-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl">
          {t.about.pointsTitle}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.about.points.map((point, index) => {
            const Icon = POINT_ICONS[index] ?? Users;
            return (
              <article
                key={point.title}
                className="rounded-2xl border border-forest-100 bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 text-base font-extrabold text-forest-950">{point.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-forest-800/80">{point.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 px-5 py-9 text-white shadow-glow sm:px-10 sm:py-12">
          <div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-400/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                {t.about.ctaTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-forest-100/85 sm:text-base">
                {t.about.ctaText}
              </p>
              <p className="mt-3 text-xs font-semibold text-gold-300">
                {lang === "hi" ? SITE.addressHi : SITE.addressEn}
              </p>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <a href={SITE.tel} className="btn-gold">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t.common.callNow}
              </a>
              <Link href="/wholesale" className="btn-outline-light">
                {t.nav.wholesale}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
