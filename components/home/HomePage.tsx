"use client";

import { Hero } from "./Hero";
import { CategoriesSection } from "./CategoriesSection";
import { FeaturedProducts } from "./FeaturedProducts";
import { WholesaleBanner } from "./WholesaleBanner";
import { DeliverySection } from "./DeliverySection";
import { AboutPreview } from "./AboutPreview";
import { VisitStrip } from "./VisitStrip";

/** Full homepage composition (client side, language-aware). */
export function HomePage() {
  return (
    <>
      <Hero />
      <CategoriesSection />
      <FeaturedProducts />
      <WholesaleBanner />
      <DeliverySection />
      <AboutPreview />
      <VisitStrip />
    </>
  );
}
