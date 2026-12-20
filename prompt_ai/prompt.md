Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Katalog Digital (Showcase)
- **Bentuk:** Daftar produk/paket lengkap dengan spesifikasi dan tombol order ke WhatsApp (tanpa checkout otomatis).
- **Alasan:** Memudahkan pembeli memilih varian atau hitung estimasi sebelum negosiasi harga atau order custom.
- **Cocok Untuk:** Konveksi, percetakan, katering, hampers, furnitur, supplier.

## ⚠️ Constraints & Rules

- **Tanpa checkout otomatis dan tanpa payment gateway** — semua transaksi diarahkan ke tombol order WhatsApp dengan pesan terformat otomatis.
- Wajib menampilkan spesifikasi detail produk/paket, minimum order (MOQ), pilihan varian (bahan, ukuran, warna, paket), dan estimasi harga interaktif.
- Format pesan WhatsApp (`https://wa.me/...`) wajib otomatis menyertakan nama produk, varian terpilih, jumlah pesanan, estimasi total, dan catatan custom pembeli.
- Sediakan filter kategori dan pencarian produk agar calon pembeli cepat menemukan item yang dibutuhkan.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk kategori produk, item katalog, spesifikasi teknis, opsi varian, tier harga grosir/paket, dan informasi MOQ.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens)
  2. Buat shared components (`header`, `footer`, `product-card`, `variant-selector`, `wa-order-button`, dll)
  3. Buat halaman satu per satu (`/`, `/katalog`, `/katalog/[slug]`, `/kalkulator-estimasi`, `/cara-order`)
  4. Polish: animasi, transitions, responsive check
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
