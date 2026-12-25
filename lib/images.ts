/**
 * Single list of every photo used by the website.
 *
 * All files live in `public/images/`.
 * To replace a photo, keep the SAME filename and overwrite the file in
 * `public/images/` (see IMAGE-GUIDE.md). No code change is needed in that case.
 * If you use a new filename or a JPG instead of PNG, change the path here only.
 */
export const IMAGES = {
  // Homepage banner
  hero: "/images/hero.png",
  // Shop / feed store photo (homepage About section + /about page)
  shop: "/images/about.png",

  // Product photos (also used on category cards, product page, cart and wholesale list)
  wheatBran: "/images/wheat-bran.png",
  chanaBran: "/images/chana-bran.png",
  riceBran: "/images/rice-bran.png",
  mustardCake: "/images/mustard-cake.png",
  cottonseedCake: "/images/cottonseed-cake.png",
  maize: "/images/maize.png",
  cattleFeed: "/images/cattle-feed.png",
  mineralMixture: "/images/mineral-mixture.png",
} as const;

/**
 * Pixel size of the files as they are saved today.
 * Used for social share (Open Graph) tags only.
 * If you save a photo with a different size, update the number here.
 */
export const IMAGE_SIZES = {
  hero: { width: 1392, height: 752 },
  product: { width: 1184, height: 880 },
} as const;
