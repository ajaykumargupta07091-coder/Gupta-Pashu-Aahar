"use client";

import { Clock, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../LanguageProvider";
import { SITE } from "@/lib/site";
import { generalWholesaleLink } from "@/lib/whatsapp";

/** Premium wholesale call-to-action band (used on the homepage). */
export function WholesaleBanner() {
  const { t } = useLanguage();

  return (
    <section className="container-x py-6 sm:py-10">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 px-5 py-9 text-white shadow-glow sm:px-10 sm:py-12 lg:px-14">
        <div
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-400/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-forest-500/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-gold-300 ring-1 ring-white/15">
              {t.wholesale.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {t.wholesale.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest-100/85 sm:text-base">
              {t.wholesale.sub}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-gold-300">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t.wholesale.bannerSub}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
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
        </div>
      </div>
    </section>
  );
}
