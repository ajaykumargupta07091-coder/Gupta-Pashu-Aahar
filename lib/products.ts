import type { Localized } from "./i18n";
import { IMAGES } from "./images";
import { getPricingFor, type AvailabilityStatus } from "./pricing";

export type CategoryId =
  | "wheat-bran"
  | "chana-bran"
  | "rice-bran"
  | "mustard-cake"
  | "cottonseed-cake"
  | "maize"
  | "cattle-feed"
  | "other-feed";

export type BagSize = 25 | 50;

export type Product = {
  id: string;
  slug: string;
  categoryId: CategoryId;
  name: Localized;
  shortDescription: Localized;
  image: string;
  imageAlt: Localized;
  /**
   * Retail price per KG in INR. Comes from lib/pricing.ts (single edit place).
   * `null` = price not confirmed -> "Price on Request".
   */
  pricePerKg: number | null;
  /**
   * Optional fixed bag prices (INR per bag), from lib/pricing.ts.
   * Empty object = every bag price is calculated as pricePerKg × bag size.
   */
  bagPrices: Partial<Record<BagSize, number>>;
  /** Editable stock switch from lib/pricing.ts: AVAILABLE or OUT_OF_STOCK. */
  availability: AvailabilityStatus;
  availableFormats: {
    loose: boolean;
    bags: BagSize[];
  };
  /** True while the product is an unconfirmed sample entry. */
  sample: boolean;
  keywords: string[];
};

export type Category = {
  id: CategoryId;
  name: Localized;
  description: Localized;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "wheat-bran",
    name: { hi: "गेहूं चोकर", en: "Wheat Bran" },
    description: { hi: "गेहूं पिसाई से मिलने वाला चोकर", en: "Bran from wheat milling" },
    image: IMAGES.wheatBran,
  },
  {
    id: "chana-bran",
    name: { hi: "चना चोकर", en: "Chana Bran" },
    description: { hi: "चना दाल से मिलने वाला चोकर", en: "Bran from chana dal" },
    image: IMAGES.chanaBran,
  },
  {
    id: "rice-bran",
    name: { hi: "राइस ब्रान", en: "Rice Bran" },
    description: { hi: "चावल मिलिंग से मिलने वाला ब्रान", en: "Bran from rice milling" },
    image: IMAGES.riceBran,
  },
  {
    id: "mustard-cake",
    name: { hi: "सरसों खल", en: "Mustard Cake" },
    description: { hi: "सरसों की खली (खल)", en: "Mustard oil cake" },
    image: IMAGES.mustardCake,
  },
  {
    id: "cottonseed-cake",
    name: { hi: "बिनौला खल", en: "Cottonseed Cake" },
    description: { hi: "बिनौला खल (कपास बीज खली)", en: "Cottonseed oil cake" },
    image: IMAGES.cottonseedCake,
  },
  {
    id: "maize",
    name: { hi: "मक्का", en: "Maize" },
    description: { hi: "मक्का दाना", en: "Maize kernels" },
    image: IMAGES.maize,
  },
  {
    id: "cattle-feed",
    name: { hi: "पशु आहार", en: "Cattle Feed" },
    description: { hi: "गाय-भैंस के लिए तैयार आहार", en: "Ready feed for cattle" },
    image: IMAGES.cattleFeed,
  },
  {
    id: "other-feed",
    name: { hi: "अन्य पशु आहार उत्पाद", en: "Other Animal Feed Products" },
    description: { hi: "मिनरल मिश्रण जैसे अन्य उत्पाद", en: "Other products like mineral mixture" },
    image: IMAGES.mineralMixture,
  },
];

/**
 * Sample product catalogue (names, descriptions, photos and formats).
 * All entries are marked `sample: true` until the owner confirms them.
 * Prices, bag prices and availability are NOT set here — edit them in lib/pricing.ts
 * (see PRICING-GUIDE.md).
 */
type CatalogEntry = Omit<Product, "pricePerKg" | "bagPrices" | "availability">;

const CATALOG: CatalogEntry[] = [
  {
    id: "wheat-bran",
    slug: "wheat-bran",
    categoryId: "wheat-bran",
    name: { hi: "गेहूं चोकर", en: "Wheat Bran" },
    shortDescription: {
      hi: "गेहूं पिसाई से मिलने वाला चोकर, पशुओं के रोज़ाना के आहार में उपयोगी।",
      en: "Wheat bran from wheat milling, useful in the daily feed of livestock.",
    },
    image: IMAGES.wheatBran,
    imageAlt: { hi: "जूट की बोरी में गेहूं चोकर", en: "Wheat bran in a jute sack" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["wheat bran", "gehun chokar", "गेहूं चोकर", "chokar"],
  },
  {
    id: "chana-bran",
    slug: "chana-bran",
    categoryId: "chana-bran",
    name: { hi: "चना चोकर", en: "Chana Bran" },
    shortDescription: {
      hi: "चने की दाल प्रोसेसिंग से मिलने वाला चोकर, पशु आहार के लिए।",
      en: "Chickpea bran from chana dal processing, used in animal feed.",
    },
    image: IMAGES.chanaBran,
    imageAlt: { hi: "जूट की बोरी में चना चोकर", en: "Chana bran in a jute sack" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["chana bran", "chana chokar", "चना चोकर"],
  },
  {
    id: "rice-bran",
    slug: "rice-bran",
    categoryId: "rice-bran",
    name: { hi: "राइस ब्रान", en: "Rice Bran" },
    shortDescription: {
      hi: "चावल मिलिंग से मिलने वाला राइस ब्रान, पशु आहार में उपयोगी।",
      en: "Rice bran from rice milling, used in livestock feed.",
    },
    image: IMAGES.riceBran,
    imageAlt: { hi: "जूट की बोरी में राइस ब्रान", en: "Rice bran in a jute sack" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["rice bran", "chawal bran", "राइस ब्रान"],
  },
  {
    id: "mustard-cake",
    slug: "mustard-cake",
    categoryId: "mustard-cake",
    name: { hi: "सरसों खल", en: "Mustard Cake" },
    shortDescription: {
      hi: "सरसों के बीज से बना खल (सरसों की खली), पशु आहार में उपयोगी।",
      en: "Mustard oil cake (sarso khali) made from mustard seeds, used in animal feed.",
    },
    image: IMAGES.mustardCake,
    imageAlt: { hi: "सरसों खल की खली", en: "Mustard oil cake discs" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["mustard cake", "sarso khali", "सरसों खल"],
  },
  {
    id: "cottonseed-cake",
    slug: "cottonseed-cake",
    categoryId: "cottonseed-cake",
    name: { hi: "बिनौला खल", en: "Cottonseed Cake" },
    shortDescription: {
      hi: "कपास के बीज से बना बिनौला खल, पशुओं के आहार में उपयोग किया जाता है।",
      en: "Cottonseed oil cake (binola khali), used in livestock feed.",
    },
    image: IMAGES.cottonseedCake,
    imageAlt: { hi: "बिनौला खल की खली", en: "Cottonseed oil cake" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["cottonseed cake", "binola khali", "बिनौला खल"],
  },
  {
    id: "maize",
    slug: "maize",
    categoryId: "maize",
    name: { hi: "मक्का", en: "Maize" },
    shortDescription: {
      hi: "मक्का दाना, पशुओं और मुर्गीपालन के आहार में उपयोगी।",
      en: "Maize kernels, useful in livestock and poultry feed.",
    },
    image: IMAGES.maize,
    imageAlt: { hi: "जूट की बोरी में मक्का दाना", en: "Maize kernels in a jute sack" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["maize", "makka", "corn", "मक्का"],
  },
  {
    id: "cattle-feed",
    slug: "cattle-feed",
    categoryId: "cattle-feed",
    name: { hi: "पशु आहार (कंपाउंड फीड)", en: "Cattle Feed (Compound Feed)" },
    shortDescription: {
      hi: "गाय-भैंस के लिए तैयार कंपाउंड पशु आहार।",
      en: "Ready compound cattle feed for cows and buffaloes.",
    },
    image: IMAGES.cattleFeed,
    imageAlt: { hi: "कटोरी में पशु आहार पेलेट और पीछे गाय", en: "Cattle feed pellets in a bowl with a cow behind" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["cattle feed", "pashu aahar", "compound feed", "पशु आहार"],
  },
  {
    id: "mineral-mixture",
    slug: "mineral-mixture",
    categoryId: "other-feed",
    name: { hi: "मिनरल मिश्रण", en: "Mineral Mixture" },
    shortDescription: {
      hi: "पशुओं के आहार में मिलाने वाला मिनरल मिश्रण (पोषण पूरक)।",
      en: "Mineral mixture supplement to add to livestock feed.",
    },
    image: IMAGES.mineralMixture,
    imageAlt: { hi: "कटोरी में मिनरल मिश्रण", en: "Mineral mixture in a steel bowl" },
    availableFormats: { loose: true, bags: [25, 50] },
    sample: true,
    keywords: ["mineral mixture", "mineral mixture cattle", "मिनरल मिश्रण"],
  },
];

/**
 * Final product list used by the website.
 * Merges the catalogue above with the central price/availability settings.
 */
export const PRODUCTS: Product[] = CATALOG.map((entry) => {
  const pricing = getPricingFor(entry.id);
  return {
    ...entry,
    pricePerKg: pricing.pricePerKg,
    bagPrices: pricing.bagPrices ?? {},
    availability: pricing.availability,
  };
});

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getCategory(id: CategoryId): Category | undefined {
  return CATEGORIES.find((category) => category.id === id);
}

export function isCategoryId(value: string): value is CategoryId {
  return CATEGORIES.some((category) => category.id === value);
}

export function productsByCategory(categoryId: CategoryId): Product[] {
  return PRODUCTS.filter((product) => product.categoryId === categoryId);
}
