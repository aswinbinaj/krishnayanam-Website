# KRISHNAYANAM (കൃഷ്ണായനം)
### Spiritual & Charity Organisation | കൊല്ലം, കേരളം
*Founded 2012 • Officially Registered 25 December 2015*

---

## 🌸 Overview
**KRISHNAYANAM** is a premier frontend-only web application built with a calm, editorial, **"Digital Temple"** aesthetic. Designed specifically for devotees and visitors across Kerala and worldwide, the website features generous white space, fluid typography (with native support for Malayalam and English), full-bleed spiritual imagery, slow soft motion, and bilingual localization (Malayalam default).

---

## ⚡ Tech Stack & Architecture
- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack, Partial Prerendering)
- **Language**: TypeScript (100% typed data models & interfaces)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom CSS design tokens
- **Typography**: 
  - English Headings: *Cormorant Garamond* (Serif)
  - English Body: *Inter* (Sans-serif)
  - Malayalam Headings: *Noto Serif Malayalam* (Serif)
  - Malayalam Body: *Anek Malayalam / Manjari* (Sans-serif)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) with `localStorage` persistence for Cart and Wishlist
- **Form Handling & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Icons**: Lucide Icons + Bespoke Scalable Vector Graphics for Social Channels & Sacred Lotus Mandala
- **Animations**: Soft CSS keyframe transitions and [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Bilingual i18n**: First-class Malayalam (default) & English toggle with zero hydration mismatch and persisted preference

---

## 🧭 Project Routes & Pages

| Route | Description |
| :--- | :--- |
| `/` | **Home**: Full-screen hero with rotating mandala watermark, countdown to Panchamahayagam (19 Nov 2026), 6 core program cards, horizontal event scroll, editable impact stats, store preview, gallery strip, and newsletter UI. |
| `/about` | **Our Story**: Journey from 2012 founding to 25 Dec 2015 official registration, vision, mission, milestones timeline, patrons, and official registration details. |
| `/programs` | **Programs Directory**: Filter chips for 6 categories (Spiritual, Charity, Knowledge, Cultural, Medical Camps, Pilgrimages). |
| `/programs/[slug]` | **Program Detail**: Hero, objectives, highlights, schedule, venue, photo gallery, related programs, and seva CTA. |
| `/panchamahayagam` | **Panchamahayagam 2026**: Chief Tantri Dr. Ramachandra Adiga (Kollur Mookambika Temple), 5 Yagas cards, 5-day vertical timeline, live countdown, pre-registration form with Zod validation, venue map embed, and FAQ accordion. |
| `/vaarshikam` | **Krishnayanam Vaarshikam**: 25 December 2026 foundation day celebrations, program schedule flow, and previous years gallery. |
| `/quest` | **Krishnayanam Quest**: All-Kerala quiz championship (editable 2027 date fallback), syllabus, 3-stage tournament timeline, cash awards, and school/college team entry form. |
| `/events` | **Events Directory**: View mode switcher (Card Grid, List View, and Vertical Timeline) + client-side `.ics` calendar file generator. |
| `/events/[slug]` | **Event Detail**: Event itinerary, map location, helpline, and `.ics` download. |
| `/store` | **Sacred Store**: Category filter tabs (Pooja, Books, Apparel, Prasadam, Audio/Video, Gifts), search, sort by price/newest, ProductCard grid. |
| `/store/[slug]` | **Product Detail**: Multi-image thumbnail gallery, variant selector, quantity selector, "Add to Cart", "Buy Now", specs tabs, and "You may also like" row. |
| `/cart` | **Cart**: Line items, quantity increments, coupon code input (e.g., `YAGAM2026`), shipping estimate, subtotal, and checkout CTA. |
| `/checkout` | **Checkout**: Contact details, Kerala PIN code validation (`6XXXXX`), payment method selector (UPI, Cards, Net Banking, COD), and mock order placement. |
| `/order-confirmation` | **Confirmation**: Order receipt summary, celebration confetti, delivery address, and tracking info. |
| `/wishlist` | **Wishlist**: Devotee saved products with direct add-to-cart or removal. |
| `/donate` | **Donation**: Preset buttons (₹100, ₹500, ₹1000, ₹5000, Custom), purpose picker, one-time vs monthly toggle, donor details form, copyable UPI/Bank details panel, QR code slot, and 80G transparency notice. |
| `/donate/thank-you` | **Donation Thank You**: Receipt reference, celebratory feedback, and return to home link. |
| `/gallery` | **Gallery & Media**: Masonry grid with modal Lightbox preview, event category filters, and embedded YouTube channel videos. |
| `/blog` & `/blog/[slug]` | **News & Spiritual Journal**: Articles on Vedic tantra, Annadanam seva, youth empowerment, and reading time. |
| `/contact` | **Contact**: Mathaatheetha Aathmeeya Sansthan address, helpline, WhatsApp links, Google Map link, and message form. |
| `/privacy-policy` | Legal privacy policies. |
| `/terms` | Legal terms of service. |
| `/refund-policy` | Store & prasadam refund guidelines. |
| `/shipping-policy` | Kerala and interstate dispatch estimates. |
| `/not-found` | Custom spiritual 404 page with rotating mandala and navigation fallback. |

---

## 🛠️ Where to Replace Placeholders

All content is cleanly organized in typed data files and configuration tokens so you can replace placeholders in seconds:

### 1. Logo & Favicon
- **Vector Logo**: Replace `/public/assets/logo.svg`
- **Raster Logo**: Replace `/public/assets/logo.png` (512x512 circular lotus mandala)
- Used automatically in the Header, Footer, Favicon, and as the subtle rotating watermark in heroes.

### 2. Brand Colours & Design Tokens
File: `src/app/globals.css`
```css
:root {
  --saffron-yellow: #F4B400; /* Replace with your exact saffron yellow */
  --deep-yellow:    #D99A00; /* Secondary yellow */
  --leaf-green:     #3E7D32; /* Primary action button green */
  --forest-green:   #1F4D2B; /* Deep brand green */
  --cream:          #FBF7EC; /* Editorial cream background */
  --ink:            #1A1A1A; /* Primary typography ink */
}
```

### 3. Contact Numbers, Social Links & Bank Details
File: `src/data/site.ts`
- **Helpline**: `95620 39084`
- **WhatsApp**: `90723 33297`, `83018 47010`
- **Email**: `contact@krishnayanam.org` (replace when official domain email is ready)
- **Bank Account Details**:
  - `accountName`: "KRISHNAYANAM CHARITABLE TRUST"
  - `accountNumber`: "38290100012345"
  - `ifscCode`: "SBIN0070054"
  - `bankName`: "State Bank of India (SBI)"
  - `branch`: "Neendakara Branch, Kollam"
  - `upiId`: "krishnayanam@sbi"
- **QR Code Image**: Replace `/public/assets/qr-code-placeholder.svg` with your actual bank UPI QR PNG/SVG.
- **Official Registration Number**: Edit `siteConfig.registrationNumber`.

### 4. Panchamahayagam & Quest Event Dates
- **Panchamahayagam Dates**: `src/data/events.ts` (currently `19–23 November 2026`).
- **Krishnayanam Quest Date**: `src/app/quest/page.tsx` (`QUEST_CONFIG.probableDate` and `dateFallbackText`).

### 5. Products & Store Inventory
File: `src/data/products.ts`
- Add, remove, or modify product prices, high-resolution imagery, variants, stock counts, and descriptions.

### 6. Photography & Real Event Photos
- Replace image URLs in `src/data/gallery.ts`, `src/data/programs.ts`, and `src/data/team.ts` with your actual high-resolution ashram photographs.

---

## 🚀 Running the Project Locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Open in your browser
http://localhost:3000

# 4. Create an optimized production build
npm run build

# 5. Start the production server
npm start
```

---

## ♿ Accessibility & Mobile Performance
- **WCAG AA Compliance**: High-contrast ratios on buttons, readable text, clear focus rings (`:focus-visible`).
- **Bilingual Typography**: Carefully calibrated fluid line-heights and font sizes with `clamp()` for both Malayalam and English.
- **Mobile First**: Optimized for seamless 4G browsing across smartphones in Kerala with Next.js image optimization and fast client transitions.
