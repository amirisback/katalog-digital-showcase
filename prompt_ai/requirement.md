## 🧠 Context

- **Nama Website:** Diserahkan ke AI (sesuai contoh konveksi / percetakan / katering / hampers / furnitur / supplier)
- **Jenis Website:** Katalog Digital (Showcase)
- **Bentuk:** Daftar produk/paket lengkap dengan spesifikasi dan tombol order ke WhatsApp (tanpa checkout otomatis).
- **Alasan:** Memudahkan pembeli memilih varian atau hitung estimasi sebelum negosiasi harga atau order custom.
- **Cocok Untuk:** Konveksi, percetakan, katering, hampers, furnitur, supplier.
- **Objective:** Membangun website Katalog Digital (Showcase) interaktif yang menampilkan daftar produk/paket beserta spesifikasi lengkap, pemilih varian, kalkulator estimasi harga, dan tombol order langsung ke WhatsApp tanpa checkout otomatis.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Pembeli ritel, reseller, event organizer, dan klien custom/grosir yang ingin cek spesifikasi dan estimasi biaya sebelum negosiasi lewat WhatsApp.
- **Tujuan Bisnis:** Mempermudah pembeli memilih varian dan menghitung estimasi mandiri sehingga chat WhatsApp yang masuk sudah siap negosiasi atau order custom.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Homepage** (`/`) — Hero showcase unggulan, kategori produk/paket populer, keunggulan custom order, dan CTA buka katalog.
2. **Daftar Katalog** (`/katalog`) — Grid produk/paket lengkap dengan filter kategori, pencarian, dan rentang harga/MOQ.
3. **Detail Produk / Paket** (`/katalog/[slug]`) — Galeri foto, tabel spesifikasi lengkap, pemilih varian (ukuran/bahan/warna/qty), perhitungan estimasi otomatis, catatan custom, dan tombol "Order / Tanya via WhatsApp".
4. **Kalkulator Estimasi Custom** (`/estimasi`) — Simulasi perhitungan estimasi order custom (pilih produk, varian, kuantitas/tier grosir) lalu kirim ringkasan ke WhatsApp.
5. **Cara Order & FAQ** (`/cara-order`) — Alur pemesanan custom, estimasi produksi, ketentuan DP/pengiriman, dan FAQ.

### Fitur Utama
- [ ] Katalog produk/paket dengan filter kategori & pencarian instan
- [ ] Tabel spesifikasi teknis & info minimum order (MOQ) per item
- [ ] Pemilih varian & tier harga kuantitas untuk menghitung estimasi biaya secara real-time
- [ ] Generator pesan WhatsApp otomatis (berisi produk, varian, qty, estimasi harga, dan catatan custom)
- [ ] Daftar simpan/bandingkan item (inquiry list sementara di localStorage) untuk dikirim sekaligus ke WhatsApp — tanpa checkout otomatis

### Desain & UI

- **Style:** Clean Showcase & Product-First — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Netral bersih dengan aksen tombol WhatsApp yang jelas — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau font lain dari Google Fonts
- **Layout:** Mobile-first, responsive
- **Dark Mode:** Wajib support

### Referensi Web
- Katalog digital modern untuk vendor custom/supplier dengan navigasi spesifikasi rapi dan CTA WhatsApp yang kontekstual.
