"use client";

import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "./LanguageProvider";
import { CATEGORIES } from "@/lib/products";
import { SITE, waLink } from "@/lib/site";

const QUICK_LINKS = [
  { href: "/", key: "home" },
  { href: "/products", key: "products" },
  { href: "/wholesale", key: "wholesale" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
  { href: "/cart", key: "cart" },
] as const;

type QuickLinkKey = (typeof QUICK_LINKS)[number]["key"];

export function Footer() {
  const { t, lang, L } = useLanguage();
  const year = new Date().getFullYear();

  function linkLabel(key: QuickLinkKey): string {
    return key === "cart" ? t.cart.title : t.nav[key];
  }

  return (
    <footer className="mt-16 bg-forest-950 text-forest-100 sm:mt-24">
      <div className="container-x grid gap-10 py-12 sm:py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Logo variant="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest-200/85">
            {t.footer.blurb}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold text-gold-300 ring-1 ring-white/10">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {t.footer.hours}: {t.topbar.hours}
          </p>
        </div>

        {/* Quick links */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-gold-400">
            {t.footer.quickLinks}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-forest-200/90 transition-colors hover:text-white"
                >
                  {linkLabel(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-gold-400">
            {t.footer.categories}
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/products?category=${category.id}`}
                  className="text-forest-200/90 transition-colors hover:text-white"
                >
                  {L(category.name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-gold-400">
            {t.footer.contact}
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li>
              <a
                href={SITE.tel}
                className="inline-flex items-start gap-2.5 text-forest-100 transition-colors hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>
                  {SITE.phone}
                  <span className="block text-xs text-forest-300/80">{t.contact.callNow}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2.5 text-forest-100 transition-colors hover:text-white"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest-400" aria-hidden="true" />
                <span>
                  WhatsApp {SITE.phone}
                </span>
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-forest-200/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{lang === "hi" ? SITE.addressHi : SITE.addressEn}</span>
            </li>
            {SITE.mapsUrl && (
              <li>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold-300 transition-colors hover:text-white"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t.contact.viewOnMaps}
                </a>
              </li>
            )}
          </ul>
          <p className="mt-4 rounded-xl bg-white/5 px-3 py-2.5 text-xs leading-relaxed text-forest-200/85 ring-1 ring-white/10">
            {t.footer.deliveryNote}
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-forest-300/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t.brand.nameEn}. {t.footer.rights}
          </p>
          <p className="max-w-xl sm:text-right">{t.footer.sampleNote}</p>
        </div>
      </div>
    </footer>
  );
}
