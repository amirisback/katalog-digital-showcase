# Atomic Phase Plan — KaryaJahit Konveksi (Katalog Digital Showcase)

## Brand & Architecture Decisions
- **Brand:** KaryaJahit Konveksi
- **Domain:** Katalog digital konveksi seragam kerja, kaos sablon, polo bordir, jaket komunitas, dan totebag custom.
- **Business Flow:** Eksplorasi katalog -> pilih varian & hitung estimasi grosir -> kirim spesifikasi terformat otomatis ke WhatsApp (tanpa checkout otomatis & tanpa payment gateway).
- **Palette:**
  - Light: Warm Linen `#fafaf7`, Surface `#ffffff`, Ink `#1c1917`, Warm Terracotta `#c2410c`, WhatsApp Emerald `#15803d`.
  - Dark: Deep Espresso Charcoal `#110f0d`, Surface `#1b1815`, Ink `#f5f5f0`, Terracotta Glow `#fb923c`, WhatsApp Emerald `#16a34a`.
- **Dependencies:** Zero new npm packages; inline SVG icons + local product SVG mockups via `next/image`.

---

## Phase 1 — Cleanup, Config & Metadata
1. Hapus `src/app/demo-encryption/` agar rute demo tidak masuk produksi.
2. Perbarui `.env` untuk identitas `KaryaJahit Konveksi` dan `NEXT_PUBLIC_WHATSAPP_NUMBER`.
3. Perbarui `src/app/manifest.ts` (`name: "KaryaJahit Konveksi"`, `short_name: "KaryaJahit"`, warna tema linen & terakota).
4. Perbarui `src/lib/seo.ts` (fallback site name & URL pencarian `/katalog?q=...`).
5. Perbarui `e2e/app.test.ts` (hapus import & blok test `demo-encryption`, sesuaikan assertion manifest `"KaryaJahit Konveksi"`) serta `playwright/app.browser.ts`.

## Phase 2 — Design System & Product Mockup Assets
1. Setup token warna, radius, fokus aksesibilitas, `overflow-x: clip`, dan `prefers-reduced-motion` di `src/app/globals.css`.
2. Buat aset SVG produk konveksi lokal di `public/images/` (8 produk utama + 3 detail konstruksi) untuk dirender melalui `next/image`.

## Phase 3 — Data Model, Pricing Engine, WhatsApp Builder & i18n
1. Definisi tipe ketat di `src/types/catalog.ts`.
2. Data katalog konveksi realistis di `src/lib/catalog-data.ts` (kategori, 8 produk, spesifikasi teknis, MOQ, bahan, warna, ukuran, aplikasi logo, tier harga grosir).
3. Utilitas kalkulasi harga grosir & generator URL WhatsApp di `src/lib/pricing.ts` beserta unit test di `src/lib/__tests__/pricing.test.ts`.
4. Sinkronisasi key 100% identik pada `src/dictionaries/id.json` dan `src/dictionaries/en.json` sambil mempertahankan seluruh top-level keys bawaan.
5. Perbarui `src/app/sitemap.ts` dengan rute statis dan seluruh `/katalog/[slug]`.

## Phase 4 — Shared Components & Inquiry List (`localStorage`)
1. Buat `src/app/_components/icons.tsx` (custom SVG icons tanpa library tambahan).
2. Buat `src/app/_hooks/use-inquiry-list.ts` memakai `useSyncExternalStore` + `localStorage` untuk daftar inquiry sementara.
3. Buat `src/app/_components/wa-order-button.tsx`, `product-card.tsx`, `site-header.tsx`, `site-footer.tsx`, dan `inquiry-drawer.tsx`.
4. Pastikan `theme-switcher.tsx` & `language-switcher.tsx` tetap utuh di repo tetapi tidak dirender di UI utama.

## Phase 5 — Pages Implementation
1. `/` — Showcase hero, kategori unggulan, produk favorit, keunggulan custom order, dan CTA katalog & kalkulator.
2. `/katalog` — Pencarian instan, filter kategori, filter/urutkan MOQ & harga, kartu produk dengan tombol simpan ke inquiry (mendukung `searchParams`).
3. `/katalog/[slug]` — Galeri visual, tabel spesifikasi teknis & MOQ, tabel tier grosir, pemilih varian real-time (bahan, warna, ukuran, aplikasi logo, qty, catatan custom), tombol Order via WhatsApp & Simpan ke Inquiry.
4. `/estimasi` — Kalkulator estimasi order custom multi-opsi + rincian biaya + kirim ringkasan ke WhatsApp / simpan ke Inquiry.
5. `/cara-order` — Alur order custom 5 langkah, estimasi produksi, ketentuan DP/sampel/garansi, dan FAQ interaktif.

## Phase 6 — Verification & Delivery
1. Jalankan `bun run format`, `bun run typecheck`, `bun run lint`, `bun test`, dan `bun run build`.
2. Commit atomik dan push ke `origin master`.
