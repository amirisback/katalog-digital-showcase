import type {
  CatalogProduct,
  InquiryItem,
  PriceCalculation,
  PriceTier,
  ProductionSpeed,
} from "@/types/catalog";

const DEFAULT_WHATSAPP_NUMBER = "6281234567890";

export function getWhatsAppNumber(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
  if (!raw) {
    return DEFAULT_WHATSAPP_NUMBER;
  }
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 10 ? digits : DEFAULT_WHATSAPP_NUMBER;
}

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat("id-ID").format(rounded);
  return `Rp ${formatted}`;
}

export function getActivePriceTier(
  tiers: PriceTier[],
  quantity: number
): PriceTier {
  const sorted = [...tiers].sort((a, b) => a.minQty - b.minQty);
  let active = sorted[0];

  for (const tier of sorted) {
    if (quantity >= tier.minQty) {
      active = tier;
    }
  }

  return active;
}

export function calculateProductEstimate({
  product,
  materialId,
  logoOptionId,
  quantity,
  speed = "reguler",
}: {
  product: CatalogProduct;
  materialId: string;
  logoOptionId: string;
  quantity: number;
  speed?: ProductionSpeed;
}): PriceCalculation {
  const safeQty = Number.isFinite(quantity)
    ? Math.max(1, Math.floor(quantity))
    : product.moq;
  const activeTier = getActivePriceTier(product.priceTiers, safeQty);
  const firstTier = [...product.priceTiers].sort(
    (a, b) => a.minQty - b.minQty
  )[0];

  const material =
    product.materials.find((m) => m.id === materialId) ?? product.materials[0];
  const logo =
    product.logoOptions.find((l) => l.id === logoOptionId) ??
    product.logoOptions[0];

  const baseUnitPrice = activeTier.unitPrice;
  const materialDelta = material ? material.priceDelta : 0;
  const logoDelta = logo ? logo.priceDelta : 0;
  const subtotalBeforeSpeed = Math.max(
    1000,
    baseUnitPrice + materialDelta + logoDelta
  );
  const urgencyDelta =
    speed === "ekspres" ? Math.round(subtotalBeforeSpeed * 0.15) : 0;
  const finalUnitPrice = subtotalBeforeSpeed + urgencyDelta;
  const subtotal = finalUnitPrice * safeQty;
  const savingsPerUnit = Math.max(
    0,
    firstTier.unitPrice - activeTier.unitPrice
  );
  const totalSavings = savingsPerUnit * safeQty;

  return {
    activeTier,
    baseUnitPrice,
    materialDelta,
    logoDelta,
    urgencyDelta,
    finalUnitPrice,
    subtotal,
    savingsPerUnit,
    totalSavings,
    meetsMoq: safeQty >= product.moq,
  };
}

export function buildWhatsAppLink(message: string): string {
  const phone = getWhatsAppNumber();
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage({
  productName,
  sku,
  materialName,
  colorName,
  sizeNote,
  logoName,
  quantity,
  unitPrice,
  estimatedTotal,
  speed = "reguler",
  customNote,
}: {
  productName: string;
  sku: string;
  materialName: string;
  colorName: string;
  sizeNote: string;
  logoName: string;
  quantity: number;
  unitPrice: number;
  estimatedTotal: number;
  speed?: ProductionSpeed;
  customNote?: string;
}): string {
  const lines = [
    "Halo KaryaJahit Konveksi, saya ingin konsultasi / negosiasi order custom:",
    "",
    `Produk: ${productName} (${sku})`,
    `Bahan: ${materialName}`,
    `Warna: ${colorName}`,
    `Ukuran: ${sizeNote}`,
    `Aplikasi Logo: ${logoName}`,
    `Jumlah Pesanan: ${quantity} pcs`,
    `Jadwal Produksi: ${speed === "ekspres" ? "Ekspres (+15% percepatan)" : "Reguler"}`,
    `Estimasi Harga Satuan: ${formatRupiah(unitPrice)} / pcs`,
    `Estimasi Total: ${formatRupiah(estimatedTotal)}`,
  ];

  const trimmedNote = customNote?.trim();
  if (trimmedNote) {
    lines.push(`Catatan Custom: ${trimmedNote}`);
  }

  lines.push(
    "",
    "Mohon info ketersediaan bahan, sampel, dan penawaran finalnya. Terima kasih."
  );

  return lines.join("\n");
}

export function buildProductWhatsAppUrl(params: {
  productName: string;
  sku: string;
  materialName: string;
  colorName: string;
  sizeNote: string;
  logoName: string;
  quantity: number;
  unitPrice: number;
  estimatedTotal: number;
  speed?: ProductionSpeed;
  customNote?: string;
}): string {
  return buildWhatsAppLink(buildProductWhatsAppMessage(params));
}

export function buildBulkInquiryWhatsAppMessage({
  items,
  buyerName,
  generalNote,
}: {
  items: InquiryItem[];
  buyerName?: string;
  generalNote?: string;
}): string {
  const grandTotal = items.reduce((acc, item) => acc + item.estimatedTotal, 0);
  const totalQty = items.reduce((acc, item) => acc + item.quantity, 0);

  const lines = [
    "Halo KaryaJahit Konveksi, saya ingin meminta penawaran untuk daftar item berikut:",
  ];

  const trimmedBuyer = buyerName?.trim();
  if (trimmedBuyer) {
    lines.push(`Nama / Instansi: ${trimmedBuyer}`);
  }

  lines.push("");

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.productName} (${item.sku})`,
      `   - Varian: ${item.materialName}, Warna ${item.colorName}, Ukuran ${item.sizeNote}`,
      `   - Aplikasi: ${item.logoName}`,
      `   - Jumlah: ${item.quantity} pcs × ${formatRupiah(item.unitPrice)} = ${formatRupiah(item.estimatedTotal)}`
    );
    if (item.customNote.trim()) {
      lines.push(`   - Catatan: ${item.customNote.trim()}`);
    }
  });

  lines.push(
    "",
    `Total Kuantitas: ${totalQty} pcs (${items.length} jenis produk)`,
    `Estimasi Total Keseluruhan: ${formatRupiah(grandTotal)}`
  );

  const trimmedGeneral = generalNote?.trim();
  if (trimmedGeneral) {
    lines.push(`Catatan Tambahan: ${trimmedGeneral}`);
  }

  lines.push(
    "",
    "Mohon konfirmasi estimasi waktu produksi dan penawaran grosir terbaiknya."
  );

  return lines.join("\n");
}

export function buildBulkInquiryWhatsAppUrl(params: {
  items: InquiryItem[];
  buyerName?: string;
  generalNote?: string;
}): string {
  return buildWhatsAppLink(buildBulkInquiryWhatsAppMessage(params));
}
