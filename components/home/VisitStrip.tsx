"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { useLanguage } from "../LanguageProvider";
import { SITE, waLink } from "@/lib/site";

/** Compact "visit our shop" contact strip for the homepage. */
export function VisitStrip() {
  const { t, lang } = useLanguage();

  return (
    <section className="container-x pb-4 pt-2 sm:pb-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-forest-100 bg-white p-6 shadow-card sm:p-8 lg:p-10">
        <div
          className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gold-200/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-forest-700">
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-forest-950 sm:text-3xl">
              {t.contact.title}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-forest-900 sm:text-base">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-900 text-gold-400">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  <strong className="block font-extrabold">{t.brand.nameEn}</strong>
                  {lang === "hi" ? SITE.addressHi : SITE.addressEn}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-900 text-gold-400">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  <strong className="block font-extrabold">{t.contact.hours}</strong>
                  {t.contact.hoursValue}
                </span>
              </li>
            </ul>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-2">
            <a href={SITE.tel} className="btn-primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t.contact.callNow}
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.contact.whatsappBtn}
            </a>
            {SITE.mapsUrl && (
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline sm:col-span-2 lg:col-span-1 xl:col-span-2"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                {t.contact.viewOnMaps}
              </a>
            )}
            {SITE.mapsUrl && (
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline sm:col-span-2 lg:col-span-1 xl:col-span-2"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                {t.contact.directions}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
