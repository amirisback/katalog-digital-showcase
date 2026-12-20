import Link from "next/link";
import { CATALOG_CATEGORIES } from "@/lib/catalog-data";
import { buildWhatsAppLink } from "@/lib/pricing";
import { BrandMarkIcon, WhatsAppIcon } from "./icons";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppLink(
    "Halo KaryaJahit Konveksi, saya ingin menanyakan jadwal produksi dan katalog bahan terbaru."
  );

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMarkIcon className="h-8 w-8 text-primary" />
              <span className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-tight">
                  KaryaJahit
                </span>
                <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  Konveksi
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Bengkel konveksi custom untuk seragam kerja, kaos sablon, polo
              bordir, jaket komunitas, dan merchandise dengan transparansi bahan
              serta harga grosir.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-whatsapp px-4 text-xs font-semibold text-whatsapp-foreground transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Hubungi Admin Produksi</span>
            </a>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Kategori Produk
            </h2>
            <ul className="mt-4 space-y-2.5">
              {CATALOG_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/katalog?kategori=${category.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Navigasi
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Semua Katalog
                </Link>
              </li>
              <li>
                <Link
                  href="/estimasi"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Kalkulator Estimasi
                </Link>
              </li>
              <li>
                <Link
                  href="/cara-order"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Cara Order &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Jam Operasional Workshop
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li className="flex justify-between gap-2">
                <span>Senin – Jumat</span>
                <span className="font-medium text-foreground">
                  08.30 – 17.00
                </span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Sabtu</span>
                <span className="font-medium text-foreground">
                  09.00 – 15.00
                </span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Minggu / Libur</span>
                <span>Tutup (chat dibalas besok)</span>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-border bg-secondary/60 p-3 text-xs leading-relaxed text-muted-foreground">
              Pemesanan diproses manual melalui WhatsApp untuk konfirmasi bahan,
              mockup, sampel, dan penawaran harga final. Tidak ada pembayaran
              otomatis di situs ini.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {year} KaryaJahit Konveksi. Semua hak dilindungi.</p>
          <p>
            Diproduksi dengan standar QC bengkel • Pengiriman seluruh Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
