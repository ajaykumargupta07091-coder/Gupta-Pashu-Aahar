"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { SITE, waLink } from "@/lib/site";

/** Fixed call and WhatsApp buttons for quick contact on every page. */
export function FloatingActions() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(true);

  // Hide the fixed buttons while the user is scrolling so they do not cover
  // content or action buttons. They reappear shortly after scrolling stops.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    function onScroll() {
      setVisible(false);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setVisible(true), 200);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-3 z-40 flex flex-col gap-2 transition-opacity duration-200 sm:bottom-6 sm:right-6 sm:gap-2.5 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.a11y.whatsapp}
        title={t.common.whatsapp}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glow transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-[52px] sm:w-[52px]"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
      <a
        href={SITE.tel}
        aria-label={t.a11y.call}
        title={t.common.callNow}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 text-gold-400 shadow-glow ring-2 ring-gold-400/50 transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-[52px] sm:w-[52px]"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
