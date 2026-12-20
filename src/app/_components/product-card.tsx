"use client";

import Image from "next/image";
import Link from "next/link";
import type { CatalogProduct } from "@/types/catalog";
import { getMinMaxPrice } from "@/lib/catalog-data";
import { formatRupiah } from "@/lib/pricing";
import { useInquiryList } from "@/app/_hooks/use-inquiry-list";
import { ArrowRightIcon, BookmarkIcon, CheckCircleIcon } from "./icons";

interface ProductCardProps {
  product: CatalogProduct;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { items, addItem } = useInquiryList();
  const { min, max } = getMinMaxPrice(product);
  const defaultMaterial = product.materials[0];
  const defaultColor = product.colors[0];
  const defaultLogo = product.logoOptions[0];
  const defaultKey = `${product.id}__${defaultMaterial.id}__${defaultColor.id}__${defaultLogo.id}__reguler`;
  const isSaved = items.some((item) => item.productId === product.id);

  function handleQuickSave() {
    const firstTier = [...product.priceTiers].sort(
      (a, b) => a.minQty - b.minQty
    )[0];
    const unitPrice =
      firstTier.unitPrice + defaultMaterial.priceDelta + defaultLogo.priceDelta;

    addItem({
      key: defaultKey,
      productId: product.id,
      slug: product.slug,
      productName: product.name,
      sku: product.sku,
      image: product.images[0].src,
      materialName: defaultMaterial.name,
      colorName: defaultColor.name,
      sizeNote: "Mix ukuran standar",
      logoName: defaultLogo.name,
      quantity: product.moq,
      moq: product.moq,
      unitPrice,
      estimatedTotal: unitPrice * product.moq,
      customNote: "",
    });
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:border-primary/40 hover:shadow-md">
      <Link
        href={`/katalog/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-secondary"
      >
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          width={640}
          height={480}
          priority={priority}
          unoptimized
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-border/80 bg-card/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-foreground backdrop-blur-xs">
          MOQ {product.moq} pcs
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-foreground/85 px-2.5 py-1 font-mono text-[10px] font-medium text-background">
          {product.sku}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-primary">
            {product.categoryName}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {product.leadTimeDays}
          </span>
        </div>

        <h3 className="mt-2 text-base font-semibold leading-snug text-card-foreground">
          <Link
            href={`/katalog/${product.slug}`}
            className="transition-colors hover:text-primary"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.tagline}
        </p>

        <div className="mt-4 flex items-center gap-1.5">
          {product.colors.slice(0, 5).map((color) => (
            <span
              key={color.id}
              title={color.name}
              className="h-3.5 w-3.5 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
            />
          ))}
          {product.colors.length > 5 ? (
            <span className="ml-1 text-[11px] text-muted-foreground">
              +{product.colors.length - 5}
            </span>
          ) : null}
        </div>

        <div className="mt-auto border-t border-border pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Kisaran Grosir
              </p>
              <p className="mt-0.5 text-sm font-bold text-foreground">
                {formatRupiah(min)} – {formatRupiah(max)}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  /pcs
                </span>
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <Link
              href={`/katalog/${product.slug}`}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-semibold text-background transition-opacity hover:opacity-90"
            >
              <span>Detail &amp; Harga</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleQuickSave}
              aria-label={
                isSaved
                  ? `${product.name} sudah ada di Daftar Inquiry`
                  : `Simpan ${product.name} ke Daftar Inquiry`
              }
              title={
                isSaved
                  ? "Perbarui di Daftar Inquiry"
                  : "Simpan ke Daftar Inquiry"
              }
              className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                isSaved
                  ? "border-primary/40 bg-accent text-accent-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40 hover:text-primary"
              }`}
            >
              {isSaved ? (
                <CheckCircleIcon className="h-4 w-4" />
              ) : (
                <BookmarkIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
