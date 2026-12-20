"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CatalogCategory, CatalogProduct } from "@/types/catalog";
import { getMinMaxPrice } from "@/lib/catalog-data";
import { ProductCard } from "@/app/_components/product-card";
import { CalculatorIcon, CloseIcon, SearchIcon } from "@/app/_components/icons";

type SortOption =
  "unggulan" | "harga-terendah" | "harga-tertinggi" | "moq-terkecil";

interface CatalogBrowserProps {
  categories: CatalogCategory[];
  products: CatalogProduct[];
  initialCategory: string;
  initialQuery: string;
  initialSort: string;
}

const VALID_SORTS: SortOption[] = [
  "unggulan",
  "harga-terendah",
  "harga-tertinggi",
  "moq-terkecil",
];

function normalizeSort(value: string): SortOption {
  return VALID_SORTS.includes(value as SortOption)
    ? (value as SortOption)
    : "unggulan";
}

export function CatalogBrowser({
  categories,
  products,
  initialCategory,
  initialQuery,
  initialSort,
}: CatalogBrowserProps) {
  const validInitialCategory =
    initialCategory === "semua" ||
    categories.some((cat) => cat.id === initialCategory)
      ? initialCategory
      : "semua";

  const [selectedCategory, setSelectedCategory] =
    useState(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>(normalizeSort(initialSort));

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "semua" || product.categoryId === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        product.name,
        product.sku,
        product.categoryName,
        product.tagline,
        product.description,
        ...product.materials.map((m) => m.name),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === "harga-terendah") {
        return getMinMaxPrice(a).min - getMinMaxPrice(b).min;
      }
      if (sortBy === "harga-tertinggi") {
        return getMinMaxPrice(b).max - getMinMaxPrice(a).max;
      }
      if (sortBy === "moq-terkecil") {
        return a.moq - b.moq;
      }
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }
      return 0;
    });

    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  function resetFilters() {
    setSelectedCategory("semua");
    setSearchQuery("");
    setSortBy("unggulan");
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Toolbar Filter */}
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari produk, SKU, atau bahan (mis. drill, combed, taslan)..."
              aria-label="Cari produk di katalog"
              className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="catalog-sort"
              className="text-xs font-medium text-muted-foreground"
            >
              Urutkan:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(event) => setSortBy(normalizeSort(event.target.value))}
              className="h-10 rounded-xl border border-input bg-background px-3 text-xs font-semibold text-foreground"
            >
              <option value="unggulan">Unggulan</option>
              <option value="harga-terendah">Harga Grosir Terendah</option>
              <option value="harga-tertinggi">Harga Tertinggi</option>
              <option value="moq-terkecil">MOQ Terkecil</option>
            </select>

            <Link
              href="/estimasi"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-primary/30 bg-accent px-3.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent/80"
            >
              <CalculatorIcon className="h-3.5 w-3.5" />
              <span>Simulasi Estimasi</span>
            </Link>
          </div>
        </div>

        {/* Category Chips */}
        <div
          role="tablist"
          aria-label="Filter kategori produk"
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "semua"}
            onClick={() => setSelectedCategory("semua")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === "semua"
                ? "bg-foreground text-background"
                : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            Semua ({products.length})
          </button>

          {categories.map((category) => {
            const count = products.filter(
              (product) => product.categoryId === category.id
            ).length;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {category.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>
          Menampilkan{" "}
          <span className="font-semibold text-foreground">
            {filteredProducts.length}
          </span>{" "}
          dari {products.length} produk konveksi.
        </p>
        {selectedCategory !== "semua" ||
        searchQuery ||
        sortBy !== "unggulan" ? (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-semibold text-primary hover:underline"
          >
            Reset filter
          </button>
        ) : null}
      </div>

      {/* Grid Produk */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-foreground">
            Produk tidak ditemukan
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Coba kata kunci lain atau pilih kategori semua produk.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Tampilkan Semua Produk
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}
