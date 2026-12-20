import { describe, it, expect } from "vitest";
import { CATALOG_PRODUCTS } from "@/lib/catalog-data";
import {
  formatRupiah,
  getActivePriceTier,
  calculateProductEstimate,
  buildProductWhatsAppMessage,
  buildProductWhatsAppUrl,
  buildBulkInquiryWhatsAppMessage,
} from "@/lib/pricing";
import type { InquiryItem } from "@/types/catalog";

describe("Pricing Engine & WhatsApp Message Builder", () => {
  const pdhProduct = CATALOG_PRODUCTS[0];

  it("formats IDR amounts cleanly in Indonesian locale", () => {
    expect(formatRupiah(125000)).toBe("Rp 125.000");
    expect(formatRupiah(2500000)).toBe("Rp 2.500.000");
  });

  it("selects the right wholesale price tier based on quantity", () => {
    expect(getActivePriceTier(pdhProduct.priceTiers, 24).unitPrice).toBe(
      125000
    );
    expect(getActivePriceTier(pdhProduct.priceTiers, 60).unitPrice).toBe(
      115000
    );
    expect(getActivePriceTier(pdhProduct.priceTiers, 120).unitPrice).toBe(
      105000
    );
    expect(getActivePriceTier(pdhProduct.priceTiers, 300).unitPrice).toBe(
      96000
    );
  });

  it("calculates material delta, logo delta, savings, and MOQ status accurately", () => {
    const calc = calculateProductEstimate({
      product: pdhProduct,
      materialId: "nagata-drill",
      logoOptionId: "bordir-2-titik",
      quantity: 50,
      speed: "reguler",
    });

    expect(calc.meetsMoq).toBe(true);
    expect(calc.baseUnitPrice).toBe(115000);
    expect(calc.materialDelta).toBe(15000);
    expect(calc.logoDelta).toBe(14000);
    expect(calc.urgencyDelta).toBe(0);
    expect(calc.finalUnitPrice).toBe(144000);
    expect(calc.subtotal).toBe(7200000);
    expect(calc.savingsPerUnit).toBe(10000);
    expect(calc.totalSavings).toBe(500000);
  });

  it("applies 15% express surcharge and flags quantity below MOQ", () => {
    const calc = calculateProductEstimate({
      product: pdhProduct,
      materialId: "american-drill",
      logoOptionId: "polos",
      quantity: 12,
      speed: "ekspres",
    });

    expect(calc.meetsMoq).toBe(false);
    expect(calc.urgencyDelta).toBe(Math.round(125000 * 0.15));
    expect(calc.finalUnitPrice).toBe(125000 + Math.round(125000 * 0.15));
  });

  it("generates structured WhatsApp order URL with product, variant, qty, estimate, and note", () => {
    const msg = buildProductWhatsAppMessage({
      productName: pdhProduct.name,
      sku: pdhProduct.sku,
      materialName: "Japan / Nagata Drill",
      colorName: "Navy Dongker",
      sizeNote: "M(10), L(20), XL(20)",
      logoName: "Bordir Komputer 2 Titik (Dada + Lengan)",
      quantity: 50,
      unitPrice: 144000,
      estimatedTotal: 7200000,
      customNote: "Tambah bordir nama di dada kanan",
    });

    expect(msg).toContain(pdhProduct.name);
    expect(msg).toContain("Japan / Nagata Drill");
    expect(msg).toContain("50 pcs");
    expect(msg).toContain("Rp 7.200.000");
    expect(msg).toContain("Tambah bordir nama di dada kanan");

    const url = buildProductWhatsAppUrl({
      productName: pdhProduct.name,
      sku: pdhProduct.sku,
      materialName: "Japan / Nagata Drill",
      colorName: "Navy Dongker",
      sizeNote: "Mix M-XL",
      logoName: "Polos",
      quantity: 50,
      unitPrice: 130000,
      estimatedTotal: 6500000,
    });
    expect(url.startsWith("https://wa.me/")).toBe(true);
    expect(url).toContain("text=");
  });

  it("generates combined bulk inquiry message for multiple items", () => {
    const items: InquiryItem[] = [
      {
        key: "item-1",
        productId: pdhProduct.id,
        slug: pdhProduct.slug,
        productName: pdhProduct.name,
        sku: pdhProduct.sku,
        image: pdhProduct.images[0].src,
        materialName: "American Drill 1919",
        colorName: "Navy Dongker",
        sizeNote: "Mix M-XL",
        logoName: "Bordir 2 Titik",
        quantity: 30,
        moq: 24,
        unitPrice: 139000,
        estimatedTotal: 4170000,
        customNote: "Lengan panjang",
      },
      {
        key: "item-2",
        productId: CATALOG_PRODUCTS[1].id,
        slug: CATALOG_PRODUCTS[1].slug,
        productName: CATALOG_PRODUCTS[1].name,
        sku: CATALOG_PRODUCTS[1].sku,
        image: CATALOG_PRODUCTS[1].images[0].src,
        materialName: "Cotton Combed 24s",
        colorName: "Terakota",
        sizeNote: "All size mix",
        logoName: "Plastisol 1 Sisi",
        quantity: 50,
        moq: 24,
        unitPrice: 73000,
        estimatedTotal: 3650000,
        customNote: "",
      },
    ];

    const bulkMsg = buildBulkInquiryWhatsAppMessage({
      items,
      buyerName: "PT Nusantara Maju",
      generalNote: "Butuh kirim ke Bandung sebelum tanggal 25",
    });

    expect(bulkMsg).toContain("PT Nusantara Maju");
    expect(bulkMsg).toContain("80 pcs (2 jenis produk)");
    expect(bulkMsg).toContain("Rp 7.820.000");
    expect(bulkMsg).toContain("Butuh kirim ke Bandung sebelum tanggal 25");
  });
});
