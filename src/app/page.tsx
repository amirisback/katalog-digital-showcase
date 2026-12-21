import Image from "next/image";
import Link from "next/link";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import { CATALOG_CATEGORIES, getFeaturedProducts } from "@/lib/catalog-data";
import { buildWhatsAppLink } from "@/lib/pricing";
import { ProductCard } from "./_components/product-card";
import { WaOrderButton } from "./_components/wa-order-button";
import {
  ArrowRightIcon,
  CalculatorIcon,
  ClockIcon,
  LayersIcon,
  RulerIcon,
  ShieldCheckIcon,
} from "./_components/icons";

const HIGHLIGHTS = [
  { label: "Minimum Order", value: "Mulai 20 pcs" },
  { label: "Waktu Produksi", value: "7–18 hari kerja" },
  { label: "Standar Kontrol", value: "QC 3 tahap" },
  { label: "Transaksi", value: "Negosiasi via WA" },
];

const ADVANTAGES = [
  {
    icon: LayersIcon,
    title: "Pilihan Bahan & Gramasi Jelas",
    description:
      "Setiap produk dilengkapi detail jenis kain, ketebalan gramasi, serta selisih biaya transparan sebelum Anda menghubungi admin.",
  },
  {
    icon: CalculatorIcon,
    title: "Tier Harga Grosir Otomatis",
    description:
      "Ubah jumlah pesanan dan lihat langsung penyesuaian harga satuan tanpa menunggu balasan quotation pertama.",
  },
  {
    icon: RulerIcon,
    title: "Mockup & Opsi Sampel",
    description:
      "Tim pola menyiapkan layout bordir/sablon digital untuk persetujuan, serta opsi sampel fisik sebelum produksi massal.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Garansi Jahitan & QC Akhir",
    description:
      "Setiap lembar melewati pengecekan ukuran, kerapian benang, ketajaman aplikasi logo, dan setrika uap sebelum dikirim.",
  },
];

const MINI_STEPS = [
  {
    step: "01",
    title: "Pilih Model",
    desc: "Cari referensi di katalog atau simpan beberapa item ke Daftar Inquiry.",
  },
  {
    step: "02",
    title: "Atur Varian",
    desc: "Tentukan bahan, warna, ukuran, aplikasi logo, dan jumlah pesanan.",
  },
  {
    step: "03",
    title: "Kirim ke WhatsApp",
    desc: "Ringkasan spesifikasi dan estimasi otomatis terisi siap negosiasi.",
  },
  {
    step: "04",
    title: "Acc Mockup & DP",
    desc: "Konfirmasi desain, jadwal selesai, dan pembayaran DP produksi.",
  },
  {
    step: "05",
    title: "Produksi & Kirim",
    desc: "Proses jahit, QC 3 tahap, pelunasan, lalu pengiriman ke alamat Anda.",
  },
];

export default async function Home() {
  const locale = await getCurrentLocale();
  const websiteJsonLd = generateWebsiteJsonLd(locale);
  const featuredProducts = getFeaturedProducts();
  const waConsultationUrl = buildWhatsAppLink(
    "Halo KaryaJahit Konveksi, saya ingin konsultasi pemesanan custom untuk perusahaan/komunitas saya."
  );

  return (
    <main className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />

      {/* Hero Section */}
      <section className="relative border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-accent px-3.5 py-1 text-xs font-semibold text-accent-foreground">
              <ClockIcon className="h-3.5 w-3.5" />
              Katalog Digital Konveksi Custom
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl">
              Seragam, Kaos &amp; Jaket Custom dengan Spesifikasi Jelas.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Telusuri katalog KaryaJahit Konveksi, simulasi harga grosir sesuai
              kuantitas, lalu kirim daftar spesifikasi langsung ke WhatsApp tim
              produksi tanpa checkout rumit.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/katalog"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary-hover"
              >
                <span>Jelajahi Katalog</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/estimasi"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <CalculatorIcon className="h-4 w-4" />
                <span>Kalkulator Estimasi</span>
              </Link>
            </div>

            <div className="mt-4">
              <WaOrderButton
                href={waConsultationUrl}
                label="Konsultasi Cepat via WhatsApp"
                variant="outline"
                size="sm"
              />
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <Link
                  href="/katalog/kemeja-seragam-pdh-drill"
                  className="group relative block overflow-hidden rounded-2xl border border-border bg-secondary"
                >
                  <Image
                    src="/images/seragam-pdh.webp"
                    alt="Kemeja Seragam Kerja PDH Drill"
                    width={480}
                    height={360}
                    priority
                    unoptimized
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="flex items-center justify-between border-t border-border bg-card px-3.5 py-2.5">
                    <span className="text-xs font-semibold text-foreground">
                      Kemeja PDH Drill
                    </span>
                    <span className="text-[11px] font-medium text-primary">
                      MOQ 24
                    </span>
                  </div>
                </Link>

                <div className="overflow-hidden rounded-2xl border border-border bg-secondary">
                  <Image
                    src="/images/detail-bordir.webp"
                    alt="Detail bordir komputer 12 jarum"
                    width={480}
                    height={300}
                    unoptimized
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="border-t border-border bg-card px-3.5 py-2">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      Bordir komputer presisi • Jahitan rantai kuat
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 sm:space-y-4 sm:pt-8">
                <Link
                  href="/katalog/jaket-bomber-komunitas-taslan"
                  className="group relative block overflow-hidden rounded-2xl border border-border bg-secondary"
                >
                  <Image
                    src="/images/jaket-bomber.webp"
                    alt="Jaket Bomber Komunitas Taslan"
                    width={480}
                    height={360}
                    priority
                    unoptimized
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="flex items-center justify-between border-t border-border bg-card px-3.5 py-2.5">
                    <span className="text-xs font-semibold text-foreground">
                      Jaket Bomber
                    </span>
                    <span className="text-[11px] font-medium text-primary">
                      MOQ 20
                    </span>
                  </div>
                </Link>

                <Link
                  href="/katalog/kaos-sablon-cotton-combed-24s"
                  className="group relative block overflow-hidden rounded-2xl border border-border bg-secondary"
                >
                  <Image
                    src="/images/kaos-combed.webp"
                    alt="Kaos Sablon Cotton Combed 24s"
                    width={480}
                    height={360}
                    unoptimized
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="flex items-center justify-between border-t border-border bg-card px-3.5 py-2.5">
                    <span className="text-xs font-semibold text-foreground">
                      Kaos Combed 24s
                    </span>
                    <span className="text-[11px] font-medium text-primary">
                      MOQ 24
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kategori Unggulan */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Kategori Produksi
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Pilihan Lini Konveksi Unggulan
            </h2>
          </div>
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>Lihat semua produk</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATALOG_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/katalog?kategori=${category.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:border-primary/40 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-secondary">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={480}
                  height={360}
                  unoptimized
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                  {category.moqLabel}
                </span>
                <h3 className="mt-1 text-base font-semibold text-card-foreground group-hover:text-primary">
                  {category.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {category.shortDesc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Produk Favorit */}
      <section className="border-y border-border bg-secondary/45">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Paling Banyak Dipesan
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Produk Favorit Klien
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Buka detail produk untuk mengatur kombinasi bahan, warna,
                aplikasi logo, dan melihat potongan harga tier grosir.
              </p>
            </div>
            <Link
              href="/katalog"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <span>Semua 8 Produk</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan Custom Order */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Standar Workshop
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Kenapa Pesan Custom di KaryaJahit
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-card-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mini Order Flow */}
        <div className="mt-14 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Alur Sederhana
              </p>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                5 Langkah dari Katalog hingga Pengiriman
              </h2>
            </div>
            <Link
              href="/cara-order"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <span>Baca ketentuan DP &amp; FAQ</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MINI_STEPS.map((step) => (
              <li
                key={step.step}
                className="rounded-2xl border border-border bg-background p-4"
              >
                <span className="font-mono text-xs font-bold text-primary">
                  {step.step}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="rounded-3xl border border-primary/20 bg-foreground px-6 py-10 text-background sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-background/75">
              Siap Mulai Produksi?
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Hitung Estimasi Biaya atau Diskusikan Desain Sekarang.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-background/75 sm:text-base">
              Gunakan kalkulator estimasi multi-opsi untuk menyusun anggaran
              pengadaan, atau kirim langsung spesifikasi Anda ke admin produksi
              melalui WhatsApp.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              href="/estimasi"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <CalculatorIcon className="h-4 w-4" />
              <span>Buka Kalkulator</span>
            </Link>
            <WaOrderButton
              href={waConsultationUrl}
              label="Chat WhatsApp"
              size="lg"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
