"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CatalogProduct, ProductionSpeed } from "@/types/catalog";
import {
  buildProductWhatsAppUrl,
  calculateProductEstimate,
  formatRupiah,
} from "@/lib/pricing";
import { useInquiryList } from "@/app/_hooks/use-inquiry-list";
import { WaOrderButton } from "@/app/_components/wa-order-button";
import {
  ArrowRightIcon,
  BookmarkIcon,
  CheckCircleIcon,
  MinusIcon,
  PlusIcon,
} from "@/app/_components/icons";

interface EstimatorClientProps {
  products: CatalogProduct[];
}

function formatDelta(delta: number): string {
  if (delta === 0) return "Standar";
  return delta > 0
    ? `+${formatRupiah(delta)}`
    : `-${formatRupiah(Math.abs(delta))}`;
}

export function EstimatorClient({ products }: EstimatorClientProps) {
  const { addItem } = useInquiryList();
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);

  const selectedProduct =
    products.find((p) => p.id === selectedProductId) ?? products[0];

  const [materialId, setMaterialId] = useState(selectedProduct.materials[0].id);
  const [colorId, setColorId] = useState(selectedProduct.colors[0].id);
  const [logoId, setLogoId] = useState(selectedProduct.logoOptions[0].id);
  const [sizeNote, setSizeNote] = useState("Mix S–XL");
  const [quantity, setQuantity] = useState(50);
  const [speed, setSpeed] = useState<ProductionSpeed>("reguler");
  const [customNote, setCustomNote] = useState("");
  const [justSaved, setJustSaved] = useState(false);

  const activeMaterial =
    selectedProduct.materials.find((m) => m.id === materialId) ??
    selectedProduct.materials[0];
  const activeColor =
    selectedProduct.colors.find((c) => c.id === colorId) ??
    selectedProduct.colors[0];
  const activeLogo =
    selectedProduct.logoOptions.find((l) => l.id === logoId) ??
    selectedProduct.logoOptions[0];

  const estimate = calculateProductEstimate({
    product: selectedProduct,
    materialId: activeMaterial.id,
    logoOptionId: activeLogo.id,
    quantity,
    speed,
  });

  function handleSelectProduct(nextProduct: CatalogProduct) {
    setSelectedProductId(nextProduct.id);
    setMaterialId(nextProduct.materials[0].id);
    setColorId(nextProduct.colors[0].id);
    setLogoId(nextProduct.logoOptions[0].id);
    setQuantity((prev) => Math.max(nextProduct.moq, prev));
  }

  const waUrl = buildProductWhatsAppUrl({
    productName: selectedProduct.name,
    sku: selectedProduct.sku,
    materialName: `${activeMaterial.name} (${activeMaterial.gramasi})`,
    colorName: activeColor.name,
    sizeNote: sizeNote.trim() || "Mix ukuran standar",
    logoName: activeLogo.name,
    quantity: Math.max(1, quantity),
    unitPrice: estimate.finalUnitPrice,
    estimatedTotal: estimate.subtotal,
    speed,
    customNote,
  });

  function handleSaveToInquiry() {
    const key = `${selectedProduct.id}__${activeMaterial.id}__${activeColor.id}__${activeLogo.id}__${speed}`;
    addItem({
      key,
      productId: selectedProduct.id,
      slug: selectedProduct.slug,
      productName: selectedProduct.name,
      sku: selectedProduct.sku,
      image: selectedProduct.images[0].src,
      materialName: `${activeMaterial.name} (${activeMaterial.gramasi})`,
      colorName: activeColor.name,
      sizeNote: sizeNote.trim() || "Mix ukuran standar",
      logoName: activeLogo.name,
      quantity: Math.max(1, quantity),
      moq: selectedProduct.moq,
      unitPrice: estimate.finalUnitPrice,
      estimatedTotal: estimate.subtotal,
      customNote: customNote.trim(),
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-12">
      {/* Left: Configuration Form */}
      <div className="space-y-6 lg:col-span-7">
        {/* Step 1: Select Product */}
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-sm font-bold uppercase tracking-wide text-foreground">
            1. Pilih Produk Referensi
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {products.map((product) => {
              const selected = product.id === selectedProduct.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => handleSelectProduct(product)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                    selected
                      ? "border-primary bg-accent/60"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <Image
                    src={product.images[0].src}
                    alt={product.name}
                    width={64}
                    height={48}
                    unoptimized
                    className="h-12 w-16 shrink-0 rounded-lg bg-secondary object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      MOQ {product.moq} pcs • {product.leadTimeDays}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Specs */}
        <section className="space-y-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-sm font-bold uppercase tracking-wide text-foreground">
            2. Atur Spesifikasi &amp; Kuantitas
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="est-material"
                className="text-xs font-semibold text-foreground"
              >
                Jenis Bahan
              </label>
              <select
                id="est-material"
                value={activeMaterial.id}
                onChange={(event) => setMaterialId(event.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-xs font-medium text-foreground"
              >
                {selectedProduct.materials.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.gramasi}) — {formatDelta(m.priceDelta)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-logo"
                className="text-xs font-semibold text-foreground"
              >
                Aplikasi Logo (Bordir / Sablon)
              </label>
              <select
                id="est-logo"
                value={activeLogo.id}
                onChange={(event) => setLogoId(event.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-xs font-medium text-foreground"
              >
                {selectedProduct.logoOptions.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} — {formatDelta(l.priceDelta)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-color"
                className="text-xs font-semibold text-foreground"
              >
                Warna Utama
              </label>
              <select
                id="est-color"
                value={activeColor.id}
                onChange={(event) => setColorId(event.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-xs font-medium text-foreground"
              >
                {selectedProduct.colors.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-size-note"
                className="text-xs font-semibold text-foreground"
              >
                Rincian Ukuran
              </label>
              <input
                id="est-size-note"
                type="text"
                value={sizeNote}
                onChange={(event) => setSizeNote(event.target.value)}
                placeholder="Contoh: S(5), M(15), L(20), XL(10)"
                className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Quantity Slider & Input */}
          <div className="border-t border-border pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="est-qty-input"
                className="text-xs font-semibold text-foreground"
              >
                Jumlah Pesanan (MOQ produk ini: {selectedProduct.moq} pcs)
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 10))}
                  aria-label="Kurangi 10 pcs"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-background hover:bg-muted"
                >
                  <MinusIcon className="h-3.5 w-3.5" />
                </button>
                <input
                  id="est-qty-input"
                  type="number"
                  min={1}
                  max={5000}
                  value={quantity}
                  onChange={(event) => {
                    const parsed = Number.parseInt(event.target.value, 10);
                    setQuantity(Number.isNaN(parsed) ? 1 : Math.max(1, parsed));
                  }}
                  className="h-8 w-20 rounded-lg border border-input bg-background text-center text-sm font-bold text-foreground"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 10)}
                  aria-label="Tambah 10 pcs"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-background hover:bg-muted"
                >
                  <PlusIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <input
              type="range"
              min={10}
              max={500}
              step={5}
              value={Math.min(500, Math.max(10, quantity))}
              onChange={(event) => setQuantity(Number(event.target.value))}
              aria-label="Geser jumlah pesanan"
              className="mt-4 w-full accent-[var(--primary)]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
              <span>10 pcs</span>
              <span>100 pcs</span>
              <span>250 pcs</span>
              <span>500+ pcs</span>
            </div>

            {!estimate.meetsMoq ? (
              <p className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
                Kuantitas di bawah MOQ standar ({selectedProduct.moq} pcs).
                Silakan hubungi admin WA untuk penyesuaian biaya produksi.
              </p>
            ) : null}
          </div>

          {/* Speed & Notes */}
          <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Kecepatan Produksi
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSpeed("reguler")}
                  className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                    speed === "reguler"
                      ? "border-primary bg-accent/60"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <p className="text-xs font-semibold text-foreground">
                    Reguler
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {selectedProduct.leadTimeDays}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setSpeed("ekspres")}
                  className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                    speed === "ekspres"
                      ? "border-primary bg-accent/60"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  <p className="text-xs font-semibold text-foreground">
                    Ekspres (+15%)
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    Prioritas produksi
                  </p>
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="est-note"
                className="text-xs font-semibold text-foreground"
              >
                Catatan Tambahan (opsional)
              </label>
              <textarea
                id="est-note"
                rows={2}
                value={customNote}
                onChange={(event) => setCustomNote(event.target.value)}
                placeholder="Deadline acara, lokasi pengiriman, atau detail bordir/sablon..."
                className="mt-2 w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Right: Summary & Tier Table */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-5">
          <div className="rounded-2xl border border-primary/30 bg-card p-6 shadow-xs">
            <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Ringkasan Estimasi
                </p>
                <h2 className="mt-1 text-lg font-bold text-foreground">
                  {selectedProduct.name}
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {activeMaterial.name} • {activeColor.name}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px] font-semibold text-secondary-foreground">
                {estimate.activeTier.label}
              </span>
            </div>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Harga dasar tier</dt>
                <dd className="font-medium text-foreground">
                  {formatRupiah(estimate.baseUnitPrice)} /pcs
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Penyesuaian bahan</dt>
                <dd className="font-medium text-foreground">
                  {formatDelta(estimate.materialDelta)}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Aplikasi logo</dt>
                <dd className="font-medium text-foreground">
                  {formatDelta(estimate.logoDelta)}
                </dd>
              </div>
              {estimate.urgencyDelta > 0 ? (
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">
                    Percepatan ekspres (15%)
                  </dt>
                  <dd className="font-medium text-foreground">
                    +{formatRupiah(estimate.urgencyDelta)}
                  </dd>
                </div>
              ) : null}

              <div className="border-t border-border pt-3 flex justify-between gap-2">
                <dt className="font-semibold text-foreground">
                  Estimasi satuan akhir
                </dt>
                <dd className="font-bold text-foreground">
                  {formatRupiah(estimate.finalUnitPrice)} /pcs
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-sm font-semibold text-foreground">
                  Total ({Math.max(1, quantity)} pcs)
                </dt>
                <dd className="text-2xl font-bold text-primary">
                  {formatRupiah(estimate.subtotal)}
                </dd>
              </div>

              {estimate.totalSavings > 0 ? (
                <div className="rounded-xl bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                  Hemat {formatRupiah(estimate.totalSavings)} dibanding harga
                  tier minimum ({formatRupiah(estimate.savingsPerUnit)}/pcs).
                </div>
              ) : null}
            </dl>

            <div className="mt-6 flex flex-col gap-2.5">
              <WaOrderButton
                href={waUrl}
                label="Kirim Estimasi ke WhatsApp"
                size="lg"
                fullWidth
              />
              <button
                type="button"
                onClick={handleSaveToInquiry}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {justSaved ? (
                  <>
                    <CheckCircleIcon className="h-4 w-4 text-primary" />
                    <span>Tersimpan di Daftar Inquiry</span>
                  </>
                ) : (
                  <>
                    <BookmarkIcon className="h-4 w-4" />
                    <span>Simpan ke Daftar Inquiry</span>
                  </>
                )}
              </button>
              <Link
                href={`/katalog/${selectedProduct.slug}`}
                className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <span>Lihat detail lengkap produk ini</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
              Catatan: Harga di atas adalah estimasi awal untuk perencanaan
              anggaran. Penawaran resmi mengikuti kerumitan desain, jumlah warna
              sablon, atau titik bordir final yang disepakati melalui WhatsApp.
            </p>
          </div>

          {/* Tier Breakdown Card */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
              Perbandingan Tier Grosir Produk Ini
            </h3>
            <ul className="mt-3 divide-y divide-border text-xs">
              {selectedProduct.priceTiers.map((tier) => {
                const isActive = estimate.activeTier.minQty === tier.minQty;
                return (
                  <li
                    key={tier.label}
                    className={`flex items-center justify-between py-2.5 ${
                      isActive
                        ? "font-bold text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    <span>
                      {tier.label} {isActive ? "← aktif" : ""}
                    </span>
                    <span
                      className={isActive ? "text-primary" : "text-foreground"}
                    >
                      {formatRupiah(tier.unitPrice)} /pcs
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
