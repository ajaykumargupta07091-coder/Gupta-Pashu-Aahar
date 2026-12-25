import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { getProductBySlug, PRODUCTS } from "@/lib/products";
import { IMAGE_SIZES } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const base = pageMetadata({
    title: `${product.name.en} (${product.name.hi}) – Animal Feed`,
    description: `${product.shortDescription.en} ${product.shortDescription.hi} Available in loose KG or 25/50 KG bags from GUPTA PASHU AAHAR, Darbhanga, Bihar. Call 9304879053 for price and availability.`,
    path: `/products/${product.slug}`,
    keywords: [...product.keywords, "animal feed Darbhanga", "पशु आहार"],
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [
        {
          url: product.image,
          width: IMAGE_SIZES.product.width,
          height: IMAGE_SIZES.product.height,
          alt: product.imageAlt.en,
        },
      ],
    },
    twitter: {
      ...base.twitter,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
