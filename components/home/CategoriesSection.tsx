"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { useLanguage } from "../LanguageProvider";
import { CATEGORIES } from "@/lib/products";

export function CategoriesSection() {
  const { t, lang, L } = useLanguage();
  const otherLang = lang === "hi" ? "en" : "hi";

  return (
    <section className="container-x py-14 sm:py-20">
      <SectionHeading
        eyebrow={t.categories.eyebrow}
        title={t.categories.title}
        subtitle={t.categories.sub}
      />

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.id}`}
            className="group flex flex-col overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-forest-50">
              <Image
                src={category.image}
                alt={L(category.name)}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span
                className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-forest-950/5 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute bottom-2.5 left-3 right-2 text-base font-extrabold leading-tight text-white drop-shadow sm:text-lg">
                {L(category.name)}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3 sm:p-4">
              <p className="text-xs font-bold text-forest-700 sm:text-sm">
                {category.name[otherLang]}
              </p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-forest-800/70">
                {L(category.description)}
              </p>
              <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-extrabold text-forest-800 group-hover:text-forest-950">
                {t.categories.view}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-5 text-center text-xs font-medium text-forest-700/70">
        {t.categories.sampleNote}
      </p>
    </section>
  );
}
