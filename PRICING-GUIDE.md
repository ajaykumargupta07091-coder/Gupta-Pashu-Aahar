# GUPTA PASHU AAHAR – Price aur Stock Guide

Ye guide batati hai ki product ka **daam (price)** aur **stock status (available / out of stock)** kahan aur kaise badalna hai.

---

## 1. Sab kuch ek hi file me hai

Price aur availability badalne ke liye sirf **ek file** hai:

```
lib/pricing.ts  →  PRODUCT_PRICING
```

Product ka naam, photo, description, slug ya 25/50 KG bag option badalne ke liye `lib/products.ts` hai — lekin **daam aur stock `lib/pricing.ts` me hi rakhein**. `lib/products.ts` me ab koi price nahi likhi hai.

Har product ki entry aisi dikhti hai:

```ts
export const PRODUCT_PRICING: Record<string, ProductPricing> = {
  "wheat-bran":   { pricePerKg: null, availability: "AVAILABLE" },
  "chana-bran":   { pricePerKg: null, availability: "AVAILABLE" },
  "rice-bran":    { pricePerKg: null, availability: "AVAILABLE" },
  "mustard-cake": { pricePerKg: null, availability: "AVAILABLE" },
  "cottonseed-cake": { pricePerKg: null, availability: "AVAILABLE" },
  maize:          { pricePerKg: null, availability: "AVAILABLE" },
  "cattle-feed":  { pricePerKg: null, availability: "AVAILABLE" },
  "mineral-mixture": { pricePerKg: null, availability: "AVAILABLE" },
};
```

---

## 2. Teen settings

| Setting | Kya karta hai | Kya likhein |
| --- | --- | --- |
| `pricePerKg` | 1 KG ka khudra daam (INR me) | `30` jaisa number. Confirm na ho to `null`. |
| `bagPrices` (optional) | Ek poori bori ka fixed daam (INR per bag) | `{ 25: 700 }` = 25 KG bori ₹700. Jo bag size yahan nahi likha, uska daam `pricePerKg × bag size` se niklega. |
| `availability` | Product cart me jod sakte hain ya nahi | `"AVAILABLE"` ya `"OUT_OF_STOCK"` |

**Naam (keys) mat badlein** — ye product id / URL slug hi hain:
`wheat-bran`, `chana-bran`, `rice-bran`, `mustard-cake`, `cottonseed-cake`, `maize`, `cattle-feed`, `mineral-mixture`.

---

## 3. Price on Request (daam tay nahi)

- Jab tak daam confirm nahi hai, `pricePerKg: null` rakhein.
- Website par phir **"Price on Request"** dikhta hai (English) aur **"कीमत मांगने पर"** (Hindi).
- Website koi bhi daam apne aap nahi banati. `null` ka matlab hi hai "daam tay nahi".
- Agar sirf bori ka daam tay hai aur KG ka nahi, to `pricePerKg: null` rakhein aur `bagPrices` me bori ka daam likhein. Phir KG par "Price on Request" aur bori par uski keemat dikhegi.

---

## 4. Bori (25 KG / 50 KG) ka daam kaise nikaltа hai

Rule: **Bori ka daam = `pricePerKg × bori ka wazan`**, jab tak us bag size ke liye alag (fixed) daam `bagPrices` me na likha ho.

### Udaharan 1 – Sirf KG ka daam diya

```ts
"wheat-bran": { pricePerKg: 30, availability: "AVAILABLE" },
```

| Quantity | Website kya dikhati hai |
| --- | --- |
| 1 KG (ढीला) | ₹30 |
| 2.5 KG (ढीला) | ₹75 |
| 25 KG बोरी | ₹750 (30 × 25) |
| 50 KG बोरी | ₹1,500 (30 × 50) |
| 2 × 25 KG बोरी | ₹1,500 (2 × 750) |

### Udaharan 2 – 25 KG bori ka fixed daam, 50 KG auto

```ts
"wheat-bran": {
  pricePerKg: 30,
  bagPrices: { 25: 700 },
  availability: "AVAILABLE",
},
```

| Quantity | Website kya dikhati hai |
| --- | --- |
| 1 KG (ढीला) | ₹30 |
| 25 KG बोरी | ₹700 (fixed) |
| 50 KG बोरी | ₹1,500 (30 × 50, kyunki 50 ka fixed daam nahi diya) |
| 3 × 25 KG बोरी | ₹2,100 (3 × 700) |

### Udaharan 3 – Dono bori ke fixed daam

```ts
"cattle-feed": {
  pricePerKg: 28,
  bagPrices: { 25: 680, 50: 1350 },
  availability: "AVAILABLE",
},
```

### Udaharan 4 – Sirf bori ka daam, KG ka nahi

```ts
"mineral-mixture": {
  pricePerKg: null,
  bagPrices: { 25: 900, 50: 1750 },
  availability: "AVAILABLE",
},
```

KG (ढीला) par "Price on Request" dikhega; 25 KG aur 50 KG bori par ₹900 aur ₹1,750.

**Dhyan dein:** `bagPrices` me sirf wahi bag size likhein jo us product ke liye available hai (`lib/products.ts` me `availableFormats.bags` — abhi sab ke liye `[25, 50]`). Fixed daam hamesha **ek bori** ka hota hai, poore order ka nahi.

---

## 5. Available / Out of Stock

Har product ki `availability` ek hi line me badlein:

```ts
// Stock hai — cart me jod sakte hain
"wheat-bran": { pricePerKg: 30, availability: "AVAILABLE" },

// Stock nahi hai — cart me nahi jod sakte
"wheat-bran": { pricePerKg: 30, availability: "OUT_OF_STOCK" },
```

**OUT_OF_STOCK hone par website kya karti hai:**

- Product card par aur product page par **"आउट ऑफ स्टॉक / Out of Stock"** badge dikhta hai.
- Quantity picker aur **"कार्ट में जोड़ें"** button ki jagah message aata hai: "यह उत्पाद अभी उपलब्ध नहीं है।"
- Product cart me nahi jod sakte (button hi nahi hota; code bhi block karta hai).
- Agar wahi product pehle se LocalStorage cart me pada tha, to page load par wo line cart se hat jati hai, taaki WhatsApp order me out-of-stock product na jaye.
- **Thok poochh-taach WhatsApp par pehle ki tarah chalti rehti hai** — card par "थोक पूछताछ" button, product page par WhatsApp/Call buttons aur `/wholesale` page sab kaam karte hain.
- Website koi stock count ("50 bori bachi hain") nahi dikhati. Sirf status dikhata hai.

**Abhi ki stithi:** sabhi 8 products `AVAILABLE` hain aur `pricePerKg: null` hai, kyunki dukaan ne koi daam ya out-of-stock confirm nahi kiya. Sample notice ("नमूना उत्पाद — उपलब्धता और दाम की पुष्टि दुकान से करें") pehle ki tarah dikhta hai. Kisi product ke baare me Dukaan se pata chale ki stock nahi hai, to use turant `OUT_OF_STOCK` kar dein.

**Naya product jodne par:** agar `PRODUCT_PRICING` me uski entry nahi hogi, to website use safe side par rakhti hai — daam "Price on Request" aur status `OUT_OF_STOCK` (cart me nahi jayega).

---

## 6. Badlav ke baad kya karein

1. `lib/pricing.ts` me daam / availability badlein.
2. Terminal me project folder khol kar chalayein:

   ```bash
   npm run build
   ```

   (Local par dekhne ke liye `npm run dev`.)
3. Browser me hard refresh karein (`Ctrl + F5`).
4. Website Vercel par hai to naya code push/upload karke redeploy karein.

---

## 7. Check list (badlav ke baad)

- [ ] Product card aur product page par daam sahi dikh raha hai
- [ ] 25 KG aur 50 KG bori ka daam sahi hai (per KG × wazan, ya fixed daam)
- [ ] Cart me quantity badalne par "अनुमानित राशि / Estimated amount" sahi badalti hai
- [ ] WhatsApp order message me total weight aur estimated subtotal sahi hai
- [ ] Daam tay na ho to "Price on Request" / "कीमत मांगने पर" dikh raha hai (koi galat daam nahi)
- [ ] Out-of-stock product cart me nahi ja raha, aur uski WhatsApp thok poochh-taach chal rahi hai
- [ ] Hindi aur English dono me sahi text dikh raha hai
- [ ] `npm run build` bina error poora hua

---

## 8. Code me kahan kya hai (reference)

| File | Kya karta hai |
| --- | --- |
| `lib/pricing.ts` | **Sirf yahan** price, bag price aur availability badlein. Bag price / out-of-stock ke helper functions bhi yahin hain. |
| `lib/products.ts` | Product ka naam (हिंदी + English), description, photo, 25/50 KG bag options. Pricing `lib/pricing.ts` se jud jaati hai. |
| `lib/cart.ts` | Cart line ka daam: bori ke liye fixed bag price ya per KG × wazan; out-of-stock product ko cart me nahi jodta. |
| `lib/i18n.ts` | "Price on Request" / "कीमत मांगने पर", "उपलब्ध / Available", "आउट ऑफ स्टॉक / Out of Stock", "अनुमानित राशि" jaise texts. |
| `components/QuantityPicker.tsx` | Loose KG / 25-50 KG bori chunna, estimated amount dikhana, out-of-stock par message. |
| `components/ProductCard.tsx` | Card par daam, bag price, out-of-stock badge; "कार्ट में जोड़ें" aur "थोक पूछताछ" button. |
| `components/ProductDetail.tsx` | Product page par availability badge, per-KG aur bag price, out-of-stock message, WhatsApp thok poochh-taach. |
| `components/CartView.tsx`, `components/CheckoutForm.tsx` | Cart/checkout me estimated amount aur WhatsApp order. |
| `components/WholesaleContent.tsx` | Thok list aur WhatsApp poochh-taach (hamesha available). |

Koi database, backend ya paid service nahi hai. Cart LocalStorage (`gpa_cart_v1`) me hi rehta hai aur order WhatsApp par hi jata hai.
