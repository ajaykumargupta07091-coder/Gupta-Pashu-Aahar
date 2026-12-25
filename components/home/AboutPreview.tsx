"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Wheat } from "lucide-react";
import { useLanguage } from "../LanguageProvider";
import { IMAGES } from "@/lib/images";

/** About Us preview on the homepage. */
export function AboutPreview() {
  const { t, lang } = useLanguage();
  // Place name shown in both scripts: active language first, the other below.
  const placePrimary = lang === "hi" ? "दरभंगा, बिहार" : "Darbhanga, Bihar";
  const placeSecondary = lang === "hi" ? "Darbhanga, Bihar" : "दरभंगा, बिहार";

  return (
    <section className="container-x py-14 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Image */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-forest-100 shadow-card">
            <Image
              src={IMAGES.shop}
              alt={t.about.imageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-forest-100 bg-white p-3.5 shadow-card sm:right-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-forest-950">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-extrabold text-forest-950">{placePrimary}</span>
              <span className="block text-xs font-semibold text-forest-700">
                {placeSecondary}
              </span>
            </span>
          </div>
        </div>

        {/* Text */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-forest-700">
            <Wheat className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
            {t.about.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-forest-950 sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-4 text-base font-semibold leading-relaxed text-forest-800">
            {t.about.lead}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-forest-800/80 sm:text-base">
            {t.about.p1}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-forest-800/80 sm:text-base">
            {t.about.p2}
          </p>

          <div className="mt-6">
            <Link href="/about" className="btn-outline">
              {t.nav.about}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
