"use client";

import { IndianRupee, Info, Package, PhoneCall, Store, Truck } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { useLanguage } from "../LanguageProvider";

const ICONS = [Truck, IndianRupee, PhoneCall, Package, Store];

/** Delivery information section. Reused as the dedicated delivery block. */
export function DeliverySection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-forest-50/60 py-14 sm:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.delivery.eyebrow}
          title={t.delivery.title}
          subtitle={t.delivery.sub}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.delivery.items.map((item, index) => {
            const Icon = ICONS[index] ?? Truck;
            return (
              <article
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-forest-100 bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-forest-950">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-forest-800/80">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-6 flex max-w-3xl items-start justify-center gap-2 text-center text-xs font-medium leading-relaxed text-forest-800/75 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <span>{t.delivery.note}</span>
        </p>
      </div>
    </section>
  );
}
