"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { buildBulkInquiryWhatsAppUrl, formatRupiah } from "@/lib/pricing";
import { useInquiryList } from "@/app/_hooks/use-inquiry-list";
import {
  CheckCircleIcon,
  ClipboardListIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  WhatsAppIcon,
} from "./icons";

export function InquiryDrawer() {
  const {
    items,
    totalItems,
    totalQuantity,
    grandTotal,
    isOpen,
    toastMessage,
    updateQuantity,
    removeItem,
    clearList,
    openDrawer,
    closeDrawer,
  } = useInquiryList();

  const [buyerName, setBuyerName] = useState("");
  const [generalNote, setGeneralNote] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeDrawer();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDrawer]);

  const bulkWaUrl = buildBulkInquiryWhatsAppUrl({
    items,
    buyerName,
    generalNote,
  });

  return (
    <>
      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-4 right-4 z-50 mx-auto flex max-w-md items-center gap-2.5 rounded-xl border border-primary/30 bg-foreground px-4 py-3 text-xs font-medium text-background shadow-lg sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0"
        >
          <CheckCircleIcon className="h-4 w-4 shrink-0 text-primary" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={openDrawer}
            className="shrink-0 cursor-pointer underline underline-offset-2 hover:opacity-80"
          >
            Lihat
          </button>
        </div>
      ) : null}

      {totalItems > 0 && !isOpen ? (
        <button
          type="button"
          onClick={openDrawer}
          className="fixed bottom-5 right-5 z-40 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-foreground px-5 text-sm font-semibold text-background shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <ClipboardListIcon className="h-4 w-4 shrink-0" />
          <span>Daftar Inquiry</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
            {totalItems}
          </span>
        </button>
      ) : null}

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-drawer-title"
        >
          <button
            type="button"
            aria-label="Tutup Daftar Inquiry"
            onClick={closeDrawer}
            className="fixed inset-0 cursor-pointer bg-black/50 backdrop-blur-[1px]"
          />

          <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
              <div>
                <h2
                  id="inquiry-drawer-title"
                  className="text-base font-bold text-card-foreground"
                >
                  Daftar Inquiry Sementara
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {totalItems > 0
                    ? `${totalItems} jenis produk • ${totalQuantity} pcs total`
                    : "Kumpulkan beberapa item untuk dikirim sekaligus ke WhatsApp."}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Tutup panel inquiry"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
                  <ClipboardListIcon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  Daftar inquiry masih kosong
                </h3>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
                  Simpan produk dari katalog atau kalkulator estimasi untuk
                  mengirim beberapa spesifikasi sekaligus dalam satu pesan
                  WhatsApp.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <Link
                    href="/katalog"
                    onClick={closeDrawer}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                  >
                    Jelajahi Katalog
                  </Link>
                  <Link
                    href="/estimasi"
                    onClick={closeDrawer}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-background px-4 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    Buka Estimasi
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  {items.map((item) => {
                    const belowMoq = item.quantity < item.moq;
                    return (
                      <div
                        key={item.key}
                        className="rounded-xl border border-border bg-background p-3.5"
                      >
                        <div className="flex gap-3">
                          <Link
                            href={`/katalog/${item.slug}`}
                            onClick={closeDrawer}
                            className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-secondary"
                          >
                            <Image
                              src={item.image}
                              alt={item.productName}
                              width={80}
                              height={80}
                              unoptimized
                              className="h-full w-full object-cover"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/katalog/${item.slug}`}
                                onClick={closeDrawer}
                                className="line-clamp-2 text-xs font-semibold leading-snug text-foreground hover:text-primary"
                              >
                                {item.productName}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                aria-label={`Hapus ${item.productName}`}
                                className="shrink-0 cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                              >
                                <TrashIcon className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              {item.materialName} • {item.colorName}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {item.logoName} • {item.sizeNote}
                            </p>
                            {item.customNote ? (
                              <p className="mt-1 rounded-md bg-secondary px-2 py-1 text-[11px] text-secondary-foreground">
                                Catatan: {item.customNote}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.key,
                                  Math.max(1, item.quantity - 5)
                                )
                              }
                              aria-label="Kurangi 5 pcs"
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted"
                            >
                              <MinusIcon className="h-3 w-3" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              value={item.quantity}
                              onChange={(event) => {
                                const parsed = Number.parseInt(
                                  event.target.value,
                                  10
                                );
                                if (!Number.isNaN(parsed) && parsed > 0) {
                                  updateQuantity(item.key, parsed);
                                }
                              }}
                              aria-label={`Jumlah ${item.productName}`}
                              className="h-7 w-14 rounded-md border border-input bg-card text-center text-xs font-semibold text-foreground"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity + 5)
                              }
                              aria-label="Tambah 5 pcs"
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted"
                            >
                              <PlusIcon className="h-3 w-3" />
                            </button>
                            <span className="text-[11px] text-muted-foreground">
                              pcs
                            </span>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-foreground">
                              {formatRupiah(item.estimatedTotal)}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              {formatRupiah(item.unitPrice)} /pcs
                            </p>
                          </div>
                        </div>

                        {belowMoq ? (
                          <p className="mt-2 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                            Di bawah MOQ standar ({item.moq} pcs) — tetap bisa
                            didiskusikan via WA.
                          </p>
                        ) : null}
                      </div>
                    );
                  })}

                  <div className="space-y-3 rounded-xl border border-border bg-secondary/40 p-3.5">
                    <div>
                      <label
                        htmlFor="inquiry-buyer-name"
                        className="text-xs font-medium text-foreground"
                      >
                        Nama / Perusahaan / Komunitas (opsional)
                      </label>
                      <input
                        id="inquiry-buyer-name"
                        type="text"
                        value={buyerName}
                        onChange={(event) => setBuyerName(event.target.value)}
                        placeholder="Contoh: PT Maju Bersama / Panitia Dies Natalis"
                        className="mt-1 h-9 w-full rounded-lg border border-input bg-card px-3 text-xs text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-general-note"
                        className="text-xs font-medium text-foreground"
                      >
                        Catatan tambahan (opsional)
                      </label>
                      <textarea
                        id="inquiry-general-note"
                        rows={2}
                        value={generalNote}
                        onChange={(event) => setGeneralNote(event.target.value)}
                        placeholder="Target tanggal kirim, kota tujuan, atau permintaan sampel."
                        className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-border bg-card px-5 py-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Estimasi Total Keseluruhan
                    </span>
                    <span className="text-lg font-bold text-foreground">
                      {formatRupiah(grandTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Harga akhir dikonfirmasi tim produksi setelah cek desain
                    &amp; ketersediaan bahan. Tanpa checkout otomatis.
                  </p>

                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={bulkWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-semibold text-whatsapp-foreground shadow-xs transition-colors hover:bg-whatsapp-hover"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Kirim Semua ke WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={clearList}
                      className="inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-lg text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                    >
                      Kosongkan Daftar Inquiry
                    </button>
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>
      ) : null}
    </>
  );
}
