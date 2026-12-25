"use client";

import Link from "next/link";
import { ArrowLeft, Wheat } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="container-x flex flex-col items-center py-20 text-center sm:py-28">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-900 text-gold-400">
        <Wheat className="h-8 w-8" aria-hidden="true" />
      </span>
      <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.3em] text-gold-600">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-forest-800/75 sm:text-base">
        {t.notFound.text}
      </p>
      <Link href="/" className="btn-primary mt-7">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t.notFound.home}
      </Link>
    </div>
  );
}
