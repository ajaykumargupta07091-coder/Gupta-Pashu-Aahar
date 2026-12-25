"use client";

import {
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Store,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { SITE, waLink } from "@/lib/site";

export function ContactContent() {
  const { t, lang } = useLanguage();
  const address = lang === "hi" ? SITE.addressHi : SITE.addressEn;
  const cards = [
    {
      icon: Store,
      label: t.contact.business,
      value: lang === "hi" ? `${t.brand.name} (${t.brand.nameEn})` : t.brand.nameEn,
      href: null as string | null,
    },
    {
      icon: Phone,
      label: t.contact.phone,
      value: SITE.phone,
      href: SITE.tel,
    },
    {
      icon: MessageCircle,
      label: t.contact.whatsapp,
      value: SITE.phone,
      href: waLink(),
    },
    {
      icon: MapPin,
      label: t.contact.address,
      value: address,
      href: SITE.mapsUrl,
    },
    {
      icon: Clock,
      label: t.contact.hours,
      value: t.contact.hoursValue,
      href: null,
    },
  ];

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-forest-50 to-cream">
        <div className="hero-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative py-10 sm:py-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-white/90 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-forest-700">
            {t.contact.eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-forest-950 sm:text-4xl">
            {t.contact.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-forest-800/75 sm:text-base">
            {t.contact.sub}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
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
                className="btn-outline"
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
                className="btn-outline"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                {t.contact.directions}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Cards + map */}
      <section className="container-x py-10 sm:py-14">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            {cards.map((card) => {
              const Icon = card.icon;
              const body = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-extrabold uppercase tracking-wider text-forest-600">
                      {card.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold leading-relaxed text-forest-950 sm:text-base">
                      {card.value}
                    </span>
                  </span>
                </>
              );

              return card.href ? (
                <a
                  key={card.label}
                  href={card.href}
                  {...(card.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex items-start gap-4 rounded-2xl border border-forest-100 bg-white p-4 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card sm:p-5"
                >
                  {body}
                </a>
              ) : (
                <div
                  key={card.label}
                  className="flex items-start gap-4 rounded-2xl border border-forest-100 bg-white p-4 shadow-soft sm:p-5"
                >
                  {body}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {SITE.mapsEmbed ? (
              <>
                <div className="h-full overflow-hidden rounded-[2rem] border border-forest-100 bg-white p-2 shadow-card">
                  <iframe
                    src={SITE.mapsEmbed}
                    title={t.contact.mapTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-[340px] w-full rounded-[1.6rem] border-0 sm:h-[460px] lg:h-full lg:min-h-[460px]"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-forest-700/75">{t.contact.mapNote}</p>
              </>
            ) : (
              <div className="flex h-full min-h-[340px] items-center justify-center rounded-[2rem] border border-dashed border-forest-200 bg-forest-50/60 p-6 text-center shadow-soft sm:min-h-[460px]">
                <div className="max-w-sm space-y-3">
                  {SITE.mapsUrl ? (
                    <a
                      href={SITE.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex"
                    >
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      {t.contact.viewOnMaps}
                    </a>
                  ) : (
                    <p className="text-sm font-bold text-forest-900">{t.contact.mapPlaceholder}</p>
                  )}
                  <p className="text-xs text-forest-700/75">
                    {lang === "hi" ? SITE.addressHi : SITE.addressEn}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
