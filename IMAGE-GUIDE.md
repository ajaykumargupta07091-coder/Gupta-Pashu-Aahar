# GUPTA PASHU AAHAR – Image Guide

Ye guide batati hai ki website ki har photo kahan rakhi hai, kahan use hoti hai, aur apni asli product ya dukaan ki photo se kaise replace karni hai.

---

## 1. Photos kahan hain

- Sab photos `public/images/` folder me hain.
- Filenames ki list code me **sirf ek jagah** hai: `lib/images.ts`.
- Kisi bhi photo ka path badalna ho to sirf `lib/images.ts` badalna hai. Baaki kisi file ko chhune ki zaroorat nahi.
- **Logo aur favicon photo nahi hain.** Logo `components/Logo.tsx` me code (SVG) se bana hai, aur browser tab ka chhota logo `app/icon.svg` hai. Inhe replace karne ke liye developer ki zaroorat hogi.

---

## 2. Image inventory (abhi ki files)

| File (`public/images/`) | Pixel size | Kahan use hoti hai | Kis cheez ke liye |
| --- | --- | --- | --- |
| `hero.png` | 1392 × 752 (lagbhag 16:9) | Homepage ka hero banner; WhatsApp/Facebook share preview (Open Graph); Google structured data | Homepage banner (cattle / dairy farm) |
| `about.png` | 1184 × 880 (4:3) | Homepage ke "हमारे बारे में" section me; `/about` page par | Shop / dukaan ki photo |
| `wheat-bran.png` | 1184 × 880 (4:3) | Homepage featured + category card, `/products` card, `/products/wheat-bran`, cart row, `/wholesale` list | गेहूं चोकर (Wheat Bran) |
| `chana-bran.png` | 1184 × 880 (4:3) | Homepage category card, `/products` card, `/products/chana-bran`, cart row, `/wholesale` list | चना चोकर (Chana Bran) |
| `rice-bran.png` | 1184 × 880 (4:3) | Homepage category card, `/products` card, `/products/rice-bran`, cart row, `/wholesale` list | राइस ब्रान (Rice Bran) |
| `mustard-cake.png` | 1184 × 880 (4:3) | Homepage featured + category card, `/products` card, `/products/mustard-cake`, cart row, `/wholesale` list | सरसों खल (Mustard Cake) |
| `cottonseed-cake.png` | 1184 × 880 (4:3) | Homepage category card, `/products` card, `/products/cottonseed-cake`, cart row, `/wholesale` list | बिनौला खल (Cottonseed Cake) |
| `maize.png` | 1184 × 880 (4:3) | Homepage featured + category card, `/products` card, `/products/maize`, cart row, `/wholesale` list | मक्का (Maize) |
| `cattle-feed.png` | 1184 × 880 (4:3) | Homepage featured + category card, `/products` card, `/products/cattle-feed`, cart row, `/wholesale` list | पशु आहार – कंपाउंड फीड (Cattle Feed) |
| `mineral-mixture.png` | 1184 × 880 (4:3) | Homepage category card ("अन्य पशु आहार उत्पाद"), `/products` card, `/products/mineral-mixture`, cart row, `/wholesale` list | मिनरल मिश्रण (Mineral Mixture) |

**Dhyan dein:**
- Homepage ke "लोकप्रिय पशु आहार" (featured) section me sirf 4 products dikhte hain: `wheat-bran.png`, `mustard-cake.png`, `maize.png`, `cattle-feed.png`. Baaki 4 products `/products` page par dikhte hain.
- Har product ki ek hi photo char jagah automatically use hoti hai: category card, product card, product detail page, cart (aur wholesale list). Isliye ek file replace karne se sab jagah nayi photo aa jati hai.
- Abhi har file PNG hai aur size lagbhag 1.7–2 MB hai. Nayi photo chhoti (300–600 KB) ho to website mobile par aur tez chalegi.

---

## 3. Seedhe jawab

- **Homepage banner image:** `public/images/hero.png`
- **Shop (dukaan) image:** `public/images/about.png`
- **Product images:** neeche table me.

| Product (Hindi) | Product (English) | Page URL | Image file |
| --- | --- | --- | --- |
| गेहूं चोकर | Wheat Bran | `/products/wheat-bran` | `wheat-bran.png` |
| चना चोकर | Chana Bran | `/products/chana-bran` | `chana-bran.png` |
| राइस ब्रान | Rice Bran | `/products/rice-bran` | `rice-bran.png` |
| सरसों खल | Mustard Cake | `/products/mustard-cake` | `mustard-cake.png` |
| बिनौला खल | Cottonseed Cake | `/products/cottonseed-cake` | `cottonseed-cake.png` |
| मक्का | Maize | `/products/maize` | `maize.png` |
| पशु आहार (कंपाउंड फीड) | Cattle Feed (Compound Feed) | `/products/cattle-feed` | `cattle-feed.png` |
| मिनरल मिश्रण | Mineral Mixture | `/products/mineral-mixture` | `mineral-mixture.png` |

**Category cards (homepage):** har category apni product wali hi photo dikhati hai.

| Category | Image file |
| --- | --- |
| गेहूं चोकर / Wheat Bran | `wheat-bran.png` |
| चना चोकर / Chana Bran | `chana-bran.png` |
| राइस ब्रान / Rice Bran | `rice-bran.png` |
| सरसों खल / Mustard Cake | `mustard-cake.png` |
| बिनौला खल / Cottonseed Cake | `cottonseed-cake.png` |
| मक्का / Maize | `maize.png` |
| पशु आहार / Cattle Feed | `cattle-feed.png` |
| अन्य पशु आहार उत्पाद / Other Animal Feed Products | `mineral-mixture.png` |

---

## 4. Photo replace karne ka process

### Method A – Sabse aasan (same filename, code change nahi)

1. Nayi photo ko phone ya computer me khol kar edit karein:
   - Product ya shop photo: **4:3** me crop karein aur size **1184 × 880** pixel karein (kam se kam 800 × 600).
   - Homepage banner: size **1392 × 752** pixel karein (kam se kam 1200 × 648).
2. Photo ko **PNG** format me save karein, aur filename **bilkul pehle jaisa** rakhein (jaise `wheat-bran.png`). Chhote English letters aur hyphen hi use karein, space nahi.
3. Project folder ke andar `public/images/` me purani file ko nayi file se **overwrite (replace)** kar dein.
4. Terminal me project folder khol kar chalayein:

   ```bash
   npm run build
   ```

   Local par dekhne ke liye `npm run dev` bhi chala sakte hain.
5. Browser me page kholein aur **hard refresh** karein (`Ctrl + F5`).
6. Website Vercel par hai to naya code push/upload karke **redeploy** karein.

Bas. Design, layout aur baaki code kuch nahi badalna.

### Method B – Photo JPG me hai (PNG me badalna nahi chahte)

1. JPG file ko `public/images/` me usi naam se rakhein, jaise `wheat-bran.jpg`.
2. `lib/images.ts` me **ek line** badlein:

   ```ts
   // pehle
   wheatBran: "/images/wheat-bran.png",
   // ab
   wheatBran: "/images/wheat-bran.jpg",
   ```

3. `npm run build` chalayein. Baaki koi file nahi badalni.

### Method C – Naya filename use karna hai

1. Nayi photo `public/images/` me rakhein (jaise `wheat-bran-2026.png`).
2. `lib/images.ts` me us entry ka path badal dein.
3. `npm run build` chalayein.

**Note:** JPG ya PNG dono chalte hain. Next.js khud photo ko webp/avif me convert karke browser ko deta hai. `lib/images.ts` me har photo ka ek `key` hai (jaise `wheatBran`, `hero`, `shop`) — us key ka naam mat badlein, sirf path badlein.

---

## 5. Photo ke saath kya dhyan rakhein (layout aur crop)

- Har photo ek **fix box** me dikhti hai aur `object-cover` se crop hoti hai. Isliye aapki photo kisi bhi size ya aspect ratio ki ho, **layout ya design nahi tootega**. Photo stretch nahi hogi, sirf box ke hisaab se crop hogi.
- Zoom ya galat crop se bachne ke liye photo ka ratio same rakhein:

  | Jagah | Box ka ratio | Best size |
  | --- | --- | --- |
  | Homepage banner (desktop) | 16:10 | 1392 × 752 |
  | Homepage banner (mobile) | 16:11 | 1392 × 752 |
  | Product card, category card, Homepage About, `/about` shop photo | 4:3 | 1184 × 880 |
  | Product detail page | Square (1:1) | Beech me product rakhein; 4:3 photo bhi chalegi |
  | Cart row aur wholesale list | Square (chhota) | Same photo, box sirf 64–96 px ka hai |

- **Crop ka rule:** photo ki main cheez (product ya dukaan) **beech me** rakhein. Kinare (edges) mobile par kat sakte hain.
- **File size:** 2 MB se kam rakhein, **300–600 KB** sabse achha hai. Size kam karne ke liye Windows Paint ("Resize") ya free GIMP (gimp.org) use kar sakte hain. Koi paid service nahi chahiye.
- **Filename:** chhote letters, numbers aur hyphen (`-`) hi use karein. Space ya Hindi naam file me na rakhein.

---

## 6. Photo ke saath text (alt text) ka mel

- Har product photo ke liye alt text (screen reader aur SEO ke liye) `lib/products.ts` me `imageAlt` me hai — Hindi aur English dono me.
- Agar photo bilkul badal rahi hai (jaise asli packet ki photo), to `lib/products.ts` me us product ke `imageAlt.hi` aur `imageAlt.en` bhi naye photo ke hisaab se likh dein.
- Product ka Hindi/English naam aur description bhi usi file `lib/products.ts` me hai.

---

## 7. Homepage banner aur social share (Open Graph)

- `hero.png` hi WhatsApp, Facebook ya Google par link ka preview image bhi banti hai.
- Social preview ke liye 1200 × 630 sabse sahi hota hai, lekin 1392 × 752 bhi theek dikhta hai.
- Agar aap `hero.png` ka pixel size badalte hain, to `lib/images.ts` me `IMAGE_SIZES.hero` ke `width` aur `height` update kar dein. Isi jagah product images ke liye `IMAGE_SIZES.product` hai.

---

## 8. Code me images kahan-kahan use hoti hain (reference)

| File | Kya karta hai |
| --- | --- |
| `lib/images.ts` | Sab photos ke path ki ek list; path badalne ki jagah sirf yahi hai |
| `lib/products.ts` | Product aur category dono ki photo `IMAGES` se leta hai |
| `lib/seo.ts` | Social share (Open Graph) aur LocalBusiness JSON-LD me `IMAGES.hero` |
| `components/home/Hero.tsx` | Homepage banner (`IMAGES.hero`) |
| `components/home/AboutPreview.tsx` | Homepage About section me shop photo (`IMAGES.shop`) |
| `components/AboutContent.tsx` | `/about` page par shop photo (`IMAGES.shop`) |
| `components/home/CategoriesSection.tsx` | Category card ki photo (`category.image`) |
| `components/ProductCard.tsx` | Product card ki photo (`product.image`) |
| `components/ProductDetail.tsx` | Product detail page ki photo (`product.image`) |
| `components/CartView.tsx` | Cart row ki chhoti photo (`product.image`) |
| `components/WholesaleContent.tsx` | Wholesale list ki chhoti photo (`product.image`) |

Ab kisi component me photo ka path hard-code nahi hai. Sab `lib/images.ts` se aata hai.

---

## 9. Replace karne ke baad checklist

- [ ] Homepage: banner aur featured products ki nayi photo dikh rahi hai
- [ ] `/products` page aur product detail page (`/products/<slug>`) par nayi photo
- [ ] Cart me product ki chhoti photo nayi hai
- [ ] `/about` page par nayi shop photo
- [ ] `npm run build` bina error poora hua
- [ ] Browser hard refresh (`Ctrl + F5`) ke baad nayi photo dikh rahi hai
- [ ] Mobile par bhi photo theek crop ho rahi hai (product beech me dikh raha hai)
