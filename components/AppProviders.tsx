"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "./LanguageProvider";
import { CartProvider } from "./CartProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <CartProvider>{children}</CartProvider>
    </LanguageProvider>
  );
}
