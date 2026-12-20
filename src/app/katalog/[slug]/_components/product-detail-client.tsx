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
  BookmarkIcon,
  CheckCircleIcon,
  ClockIcon,
  MinusIcon,
  PackageIcon,
  PlusIcon,
} from "@/app/_components/icons";

interface ProductDetailClientProps {
  product: CatalogProduct;
}

function formatDelta(delta: number): string {
  if (delta === 0) return "Standar";
  return delta > 0
    ? `+${formatRupiah(delta)}`
    : `-${formatRupiah(Math.abs(delta))}`;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem } = useInquiryList();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedMaterialId, setSelectedMaterialId] = useState(
    product.materials[0].id
  );
  const [selectedColorId, setSelectedColorId] = useState(product.colors[0].id);
  const [selectedSizes, setSelectedSizes] = useState<string[]>(
    product.sizes.slice(0, Math.min(3, product.sizes.length))
  );
  const [selectedLogoId, setSelectedLogoId] = useState(
    product.logoOptions[0].id
  );
  const [quantity, setQuantity] = useState(product.moq);
  const [speed, setSpeed] = useState<ProductionSpeed>("reguler");
  const [customNote, setCustomNote] = useState("");
  const [justSaved, setJustSaved] = useState(false);

  const selectedMaterial =
    product.materials.find((m) => m.id === selectedMaterialId) ??
    product.materials[0];
  const selectedColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  const selectedLogo =
    product.logoOptions.find((l) => l.id === selectedLogoId) ??
    product.logoOptions[0];

  const estimate = calculateProductEstimate({
    product,
    materialId: selectedMaterial.id,
    logoOptionId: selectedLogo.id,
    quantity,
    speed,
  });

  const sizeNote =
    selectedSizes.length > 0 ? selectedSizes.join(", ") : "Mix ukuran standar";

  const waUrl = buildProductWhatsAppUrl({
    productName: product.name,
    sku: product.sku,
    materialName: `${selectedMaterial.name} (${selectedMaterial.gramasi})`,
    colorName: selectedColor.name,
    sizeNote,
    logoName: selectedLogo.name,
    quantity: Math.max(1, quantity),
    unitPrice: estimate.finalUnitPrice,
    estimatedTotal: estimate.subtotal,
    speed,
    customNote,
  });

  const activeImage = product.images[activeImageIndex] ?? product.images[0];
  const presetQuantities = Array.from(
    new Set([product.moq, 50, 100, 250])
  ).sort((a, b) => a - b);

  function toggleSize(size: string) {
    setSelectedSizes((prev) =>
      prev.includes(size)
        ? prev.filter((item) => item !== size)
        : [...prev, size]
    );
  }

  function handleSaveToInquiry() {
    const key = `${product.id}__${selectedMaterial.id}__${selectedColor.id}__${selectedLogo.id}__${speed}`;
    addItem({
      key,
      productId: product.id,
      slug: product.slug,
      productName: product.name,
      sku: product.sku,
      image: product.images[0].src,
      materialName: `${selectedMaterial.name} (${selectedMaterial.gramasi})`,
      colorName: selectedColor.name,
      sizeNote,
      logoName: selectedLogo.name,
      quantity: Math.max(1, quantity),
      moq: product.moq,
      unitPrice: estimate.finalUnitPrice,
      estimatedTotal: estimate.subtotal,
      customNote: customNote.trim(),
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Left Column: Gallery + Specs + Tier Table */}
      <div className="space-y-8 lg:col-span-6">
        <div>
          <div className="overflow-hidden rounded-2xl border border-border bg-secondary">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={720}
              height={540}
              priority
              unoptimized
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex items-center justify-between gap-2 border-t border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
              <span>{activeImage.caption}</span>
              <span className="font-mono text-[11px]">
                {activeImageIndex + 1}/{product.images.length}
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.images.map((image, idx) => {
              const active = idx === activeImageIndex;
              return (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Tampilkan foto ${idx + 1}: ${image.caption}`}
                  className={`cursor-pointer overflow-hidden rounded-xl border-2 bg-secondary transition-all ${
                    active
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={240}
                    height={180}
                    unoptimized
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Technical Specifications Table */}
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-base font-bold text-card-foreground">
            Spesifikasi Teknis &amp; MOQ
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
          <div className="mt-5 overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-border">
                {product.specs.map((spec) => (
                  <tr
                    key={spec.label}
                    className="flex flex-col sm:table-row odd:bg-background even:bg-secondary/35"
                  >
                    <th
                      scope="row"
                      className="px-4 py-2.5 text-xs font-semibold text-foreground sm:w-2/5 sm:py-3"
                    >
                      {spec.label}
                    </th>
                    <td className="px-4 pb-2.5 pt-0 text-xs text-muted-foreground sm:py-3 sm:text-sm">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Wholesale Tier Table */}
        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-card-foreground">
              Tier Harga Grosir (Bahan Dasar)
            </h2>
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-accent-foreground">
              Belum termasuk delta varian
            </span>
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-secondary text-secondary-foreground">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Kuantitas</th>
                  <th className="px-4 py-2.5 text-right font-semibold">
                    Harga Dasar / pcs
                  </th>
                  <th className="px-4 py-2.5 text-right font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {product.priceTiers.map((tier) => {
                  const isActive = estimate.activeTier.minQty === tier.minQty;
                  return (
                    <tr
                      key={tier.label}
                      className={
                        isActive ? "bg-accent/70 font-semibold" : "bg-card"
                      }
                    >
                      <td className="px-4 py-3 text-foreground">
                        {tier.label}
                      </td>
                      <td className="px-4 py-3 text-right text-foreground">
                        {formatRupiah(tier.unitPrice)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {isActive ? (
                          <span className="inline-flex rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
                            Aktif
                          </span>
                        ) : (
                          <span className="text-[11px] text-muted-foreground">
                            Tier
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Right Column: Title + Variant Configurator + WA CTA */}
      <div className="space-y-6 lg:col-span-6">
        <div className="border-b border-border pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              {product.categoryName}
            </span>
            <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
              {product.sku}
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {product.tagline}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <PackageIcon className="h-4 w-4 text-primary" />
              MOQ {product.moq} pcs
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <ClockIcon className="h-4 w-4 text-primary" />
              {product.leadTimeDays}
            </span>
          </div>
        </div>

        {/* Material Selector */}
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-wide text-foreground">
            1. Pilih Bahan
          </legend>
          <div className="mt-2.5 space-y-2">
            {product.materials.map((material) => {
              const selected = material.id === selectedMaterial.id;
              return (
                <button
                  key={material.id}
                  type="button"
                  onClick={() => setSelectedMaterialId(material.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? "border-primary bg-accent/60"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {material.name}{" "}
                      <span className="font-mono text-xs font-normal text-muted-foreground">
                        ({material.gramasi})
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {material.note}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {formatDelta(material.priceDelta)}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Color Selector */}
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-wide text-foreground">
            2. Pilih Warna Utama:{" "}
            <span className="font-normal normal-case text-muted-foreground">
              {selectedColor.name}
            </span>
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {product.colors.map((color) => {
              const selected = color.id === selectedColor.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedColorId(color.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    selected
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-border shadow-xs"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Size Selector */}
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-wide text-foreground">
            3. Distribusi Ukuran (bisa pilih lebih dari satu)
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {product.sizes.map((size) => {
              const selected = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleSize(size)}
                  className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Logo Application */}
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-wide text-foreground">
            4. Aplikasi Logo (Bordir / Sablon)
          </legend>
          <div className="mt-2.5 space-y-2">
            {product.logoOptions.map((logo) => {
              const selected = logo.id === selectedLogo.id;
              return (
                <button
                  key={logo.id}
                  type="button"
                  onClick={() => setSelectedLogoId(logo.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? "border-primary bg-accent/60"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {logo.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {logo.note}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {formatDelta(logo.priceDelta)}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Quantity & Speed */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="detail-qty-input"
              className="text-xs font-semibold uppercase tracking-wide text-foreground"
            >
              5. Jumlah Pesanan (pcs)
            </label>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 5))}
                aria-label="Kurangi 5 pcs"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted"
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <input
                id="detail-qty-input"
                type="number"
                min={1}
                max={10000}
                value={quantity}
                onChange={(event) => {
                  const parsed = Number.parseInt(event.target.value, 10);
                  setQuantity(Number.isNaN(parsed) ? 1 : Math.max(1, parsed));
                }}
                className="h-10 w-full rounded-xl border border-input bg-card px-3 text-center text-sm font-bold text-foreground"
              />
              <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 5)}
                aria-label="Tambah 5 pcs"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {presetQuantities.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQuantity(preset)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
                    quantity === preset
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {preset} pcs
                </button>
              ))}
            </div>
            {!estimate.meetsMoq ? (
              <p className="mt-2 text-xs font-medium text-amber-700 dark:text-amber-400">
                Di bawah MOQ standar ({product.moq} pcs). Tetap dapat
                dikonsultasikan dengan admin via WA.
              </p>
            ) : null}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
              6. Jadwal Produksi
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSpeed("reguler")}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  speed === "reguler"
                    ? "border-primary bg-accent/60"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <p className="text-xs font-semibold text-foreground">Reguler</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {product.leadTimeDays}
                </p>
              </button>
              <button
                type="button"
                onClick={() => setSpeed("ekspres")}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  speed === "ekspres"
                    ? "border-primary bg-accent/60"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <p className="text-xs font-semibold text-foreground">
                  Ekspres +15%
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Prioritas antrean
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Custom Note */}
        <div>
          <label
            htmlFor="detail-custom-note"
            className="text-xs font-semibold uppercase tracking-wide text-foreground"
          >
            7. Catatan Custom (opsional)
          </label>
          <textarea
            id="detail-custom-note"
            rows={2}
            value={customNote}
            onChange={(event) => setCustomNote(event.target.value)}
            placeholder="Contoh: Tambah bordir nama per karyawan, kombinasi list kerah oranye, atau rincian ukuran M(10) L(14)..."
            className="mt-2 w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Live Estimate Summary & CTAs */}
        <div className="rounded-2xl border border-primary/30 bg-card p-5 shadow-xs sm:p-6">
          <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Estimasi Harga Satuan ({estimate.activeTier.label})
              </p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {formatRupiah(estimate.finalUnitPrice)}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  / pcs
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-muted-foreground">
                Estimasi Total ({Math.max(1, quantity)} pcs)
              </p>
              <p className="mt-1 text-xl font-bold text-primary">
                {formatRupiah(estimate.subtotal)}
              </p>
            </div>
          </div>

          <dl className="mt-4 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Harga dasar tier</dt>
              <dd className="font-medium text-foreground">
                {formatRupiah(estimate.baseUnitPrice)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">
                Selisih bahan ({selectedMaterial.name})
              </dt>
              <dd className="font-medium text-foreground">
                {formatDelta(estimate.materialDelta)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Aplikasi logo</dt>
              <dd className="font-medium text-foreground">
                {formatDelta(estimate.logoDelta)}
              </dd>
            </div>
            {estimate.urgencyDelta > 0 ? (
              <div className="flex justify-between">
                <dt className="text-muted-foreground">
                  Biaya percepatan ekspres (15%)
                </dt>
                <dd className="font-medium text-foreground">
                  +{formatRupiah(estimate.urgencyDelta)}
                </dd>
              </div>
            ) : null}
            {estimate.totalSavings > 0 ? (
              <div className="flex justify-between pt-1 text-emerald-700 dark:text-emerald-400">
                <dt className="font-medium">Hemat dari tier grosir</dt>
                <dd className="font-bold">
                  {formatRupiah(estimate.totalSavings)}
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <WaOrderButton
              href={waUrl}
              label="Order / Negosiasi via WhatsApp"
              size="lg"
              className="flex-1"
            />
            <button
              type="button"
              onClick={handleSaveToInquiry}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              {justSaved ? (
                <>
                  <CheckCircleIcon className="h-4 w-4 text-primary" />
                  <span>Tersimpan</span>
                </>
              ) : (
                <>
                  <BookmarkIcon className="h-4 w-4" />
                  <span>Simpan ke Inquiry</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Estimasi bersifat indikatif. Harga final &amp; jadwal produksi
            dikonfirmasi manual lewat WhatsApp. Butuh perbandingan antar produk?{" "}
            <Link
              href="/estimasi"
              className="font-semibold text-primary hover:underline"
            >
              Buka Kalkulator Estimasi
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
