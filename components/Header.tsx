"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, MessageCircle, Phone, ShoppingCart, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useCart } from "./CartProvider";
import { Logo } from "./Logo";
import { SITE, waLink } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

const NAV_LINKS: { href: string; key: keyof Dict["nav"] }[] = [
  { href: "/", key: "home" },
  { href: "/products", key: "products" },
  { href: "/about", key: "about" },
  { href: "/wholesale", key: "wholesale" },
  { href: "/contact", key: "contact" },
];

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const { t, lang, setLang, ready } = useLanguage();
  const { itemCount, hydrated } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const showBadge = hydrated && itemCount > 0;

  return (
    <header>
      {/* A. Top information bar */}
      <div className="bg-forest-950 text-forest-100">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5 text-[11px] font-medium sm:text-xs">
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={SITE.tel}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-300"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {SITE.phone}
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-300"
            >
              <MessageCircle className="h-3.5 w-3.5 text-forest-400" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {t.topbar.hours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {t.topbar.location}
            </span>
          </div>
        </div>
      </div>

      {/* B. Navigation */}
      <div className="sticky top-0 z-50 border-b border-forest-100 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
        <div className="container-x flex h-16 items-center justify-between gap-1.5 sm:h-[72px] sm:gap-3">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    active
                      ? "bg-forest-900 text-white"
                      : "text-forest-900 hover:bg-forest-50"
                  }`}
                >
                  {t.nav[link.key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
            {/* Language switcher: हिंदी / English */}
            <div
              role="group"
              aria-label={lang === "hi" ? "भाषा" : "Language"}
              className="flex items-center rounded-full border border-forest-200 bg-white p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang("hi")}
                aria-pressed={ready && lang === "hi"}
                aria-label={t.a11y.switchToHi}
                className={`h-7 whitespace-nowrap rounded-full px-2 text-[11px] font-extrabold transition-colors sm:h-8 sm:px-3 sm:text-xs ${
                  lang === "hi" ? "bg-forest-900 text-white" : "text-forest-800 hover:bg-forest-50"
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={ready && lang === "en"}
                aria-label={t.a11y.switchToEn}
                className={`h-7 whitespace-nowrap rounded-full px-2 text-[11px] font-extrabold transition-colors sm:h-8 sm:px-3 sm:text-xs ${
                  lang === "en" ? "bg-forest-900 text-white" : "text-forest-800 hover:bg-forest-50"
                }`}
              >
                English
              </button>
            </div>

            {/* Cart with item count */}
            <Link
              href="/cart"
              aria-label={`${t.a11y.cart}${showBadge ? ` (${itemCount})` : ""}`}
              className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-white transition hover:bg-forest-800 active:scale-95 sm:h-10 sm:w-10"
            >
              <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              {showBadge && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold-400 px-1 text-[11px] font-extrabold leading-none text-forest-950 ring-2 ring-cream">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-forest-200 bg-white text-forest-900 transition hover:bg-forest-50 sm:h-10 sm:w-10 lg:hidden"
            >
              {open ? <X className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            id="mobile-menu"
            className="max-h-[calc(100vh-4rem)] animate-slide-down overflow-y-auto border-t border-forest-100 bg-cream lg:hidden"
          >
            <nav className="container-x flex flex-col gap-1 py-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                      active
                        ? "bg-forest-900 text-white"
                        : "text-forest-950 hover:bg-forest-50"
                    }`}
                  >
                    {t.nav[link.key]}
                  </Link>
                );
              })}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-forest-100 pt-3">
                <a
                  href={SITE.tel}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-forest-900 text-sm font-bold text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {t.common.callNow}
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gold-400 text-sm font-bold text-forest-950"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
