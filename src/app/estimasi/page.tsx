import type { Metadata } from "next";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { CATALOG_PRODUCTS } from "@/lib/catalog-data";
import { EstimatorClient } from "./_components/estimator-client";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  return generatePageSeo({
    title: "Kalkulator Estimasi Order",
    description:
      "Hitung estimasi biaya produksi seragam kerja, kaos sablon, polo bordir, jaket komunitas, dan totebag custom secara otomatis lalu kirim ringkasan ke WhatsApp.",
    locale,
    pathname: "/estimasi",
  });
}

export default function EstimatorPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Simulasi Anggaran
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Kalkulator Estimasi Order Custom
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Pilih jenis produk, bahan, aplikasi bordir/sablon, kuantitas, dan
          jadwal produksi untuk melihat perkiraan biaya secara real-time sebelum
          berkonsultasi ke tim produksi kami.
        </p>
      </div>

      <EstimatorClient products={CATALOG_PRODUCTS} />
    </main>
  );
}
