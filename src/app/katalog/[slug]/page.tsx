import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo, seoConfig } from "@/lib/seo";
import {
  CATALOG_PRODUCTS,
  getMinMaxPrice,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/catalog-data";
import { ProductCard } from "@/app/_components/product-card";
import { ProductDetailClient } from "./_components/product-detail-client";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const locale = await getCurrentLocale();

  if (!product) {
    return generatePageSeo({
      title: "Produk Tidak Ditemukan",
      description: "Produk katalog tidak ditemukan.",
      locale,
      pathname: `/katalog/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: product.name,
    description: `${product.tagline} MOQ ${product.moq} pcs, estimasi produksi ${product.leadTimeDays}.`,
    locale,
    pathname: `/katalog/${product.slug}`,
    images: [`${seoConfig.siteUrl}${product.images[0].src}`],
  });
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(slug, product.categoryId, 3);
  const { min, max } = getMinMaxPrice(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: product.images.map((img) => `${seoConfig.siteUrl}${img.src}`),
    brand: {
      "@type": "Brand",
      name: seoConfig.siteName,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice: min,
      highPrice: max,
      offerCount: product.priceTiers.length,
    },
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-primary">
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/katalog" className="hover:text-primary">
          Katalog
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/katalog?kategori=${product.categoryId}`}
          className="hover:text-primary"
        >
          {product.categoryName}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-foreground">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      {/* Related Products */}
      <section className="mt-16 border-t border-border pt-12">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Rekomendasi Lainnya
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground">
              Produk Terkait dalam Katalog
            </h2>
          </div>
          <Link
            href="/katalog"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Lihat semua produk
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((related) => (
            <ProductCard key={related.id} product={related} />
          ))}
        </div>
      </section>
    </main>
  );
}
