import type { Metadata } from "next";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS } from "@/lib/catalog-data";
import { CatalogBrowser } from "./_components/catalog-browser";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  return generatePageSeo({
    title: "Katalog Produk",
    description:
      "Jelajahi katalog lengkap KaryaJahit Konveksi: kemeja PDH, wearpack K3, kaos combed, polo bordir, jaket bomber, hoodie fleece, rompi lapangan, dan totebag kanvas.",
    locale,
    pathname: "/katalog",
  });
}

interface CatalogPageProps {
  searchParams: Promise<{
    kategori?: string;
    q?: string;
    sort?: string;
  }>;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const initialCategory =
    typeof params.kategori === "string" ? params.kategori : "semua";
  const initialQuery = typeof params.q === "string" ? params.q : "";
  const initialSort =
    typeof params.sort === "string" ? params.sort : "unggulan";

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Katalog Digital
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Katalog Produk Konveksi Custom
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Filter berdasarkan kategori, cari jenis bahan atau produk, lalu buka
          detail untuk simulasi varian dan kirim pesanan ke WhatsApp.
        </p>
      </div>

      <CatalogBrowser
        categories={CATALOG_CATEGORIES}
        products={CATALOG_PRODUCTS}
        initialCategory={initialCategory}
        initialQuery={initialQuery}
        initialSort={initialSort}
      />
    </main>
  );
}
