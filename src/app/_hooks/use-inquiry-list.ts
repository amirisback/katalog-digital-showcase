"use client";

import { useSyncExternalStore } from "react";
import type { InquiryItem } from "@/types/catalog";

const STORAGE_KEY = "karyajahit_inquiry_list_v1";
const EMPTY_ITEMS: InquiryItem[] = [];

type Listener = () => void;

const listeners = new Set<Listener>();
let itemsCache: InquiryItem[] = EMPTY_ITEMS;
let hydrated = false;
let drawerOpen = false;
let lastToast: string | null = null;
let toastTimer: ReturnType<typeof setTimeout> | null = null;

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function isValidInquiryItem(value: unknown): value is InquiryItem {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<InquiryItem>;
  return (
    typeof candidate.key === "string" &&
    typeof candidate.productId === "string" &&
    typeof candidate.slug === "string" &&
    typeof candidate.productName === "string" &&
    typeof candidate.sku === "string" &&
    typeof candidate.image === "string" &&
    typeof candidate.materialName === "string" &&
    typeof candidate.colorName === "string" &&
    typeof candidate.sizeNote === "string" &&
    typeof candidate.logoName === "string" &&
    typeof candidate.quantity === "number" &&
    typeof candidate.moq === "number" &&
    typeof candidate.unitPrice === "number" &&
    typeof candidate.estimatedTotal === "number" &&
    typeof candidate.customNote === "string"
  );
}

function readFromStorage(): InquiryItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_ITEMS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_ITEMS;
    const valid = parsed.filter(isValidInquiryItem);
    return valid.length > 0 ? valid : EMPTY_ITEMS;
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeToStorage(items: InquiryItem[]) {
  if (typeof window === "undefined") return;
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  } catch {
    // Storage quota or private mode — keep in-memory cache working.
  }
}

function ensureHydrated(): boolean {
  if (hydrated || typeof window === "undefined") return false;
  hydrated = true;
  const loaded = readFromStorage();
  const changed = loaded !== EMPTY_ITEMS;
  itemsCache = loaded;
  return changed;
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  itemsCache = readFromStorage();
  notify();
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined" && listeners.size === 1) {
    window.addEventListener("storage", handleStorageEvent);
  }
  if (typeof window !== "undefined" && !hydrated) {
    const changed = ensureHydrated();
    if (changed) {
      queueMicrotask(notify);
    }
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined" && listeners.size === 0) {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

function getItemsSnapshot(): InquiryItem[] {
  return itemsCache;
}

function getItemsServerSnapshot(): InquiryItem[] {
  return EMPTY_ITEMS;
}

function getDrawerSnapshot(): boolean {
  return drawerOpen;
}

function getDrawerServerSnapshot(): boolean {
  return false;
}

function getToastSnapshot(): string | null {
  return lastToast;
}

function getToastServerSnapshot(): string | null {
  return null;
}

export function showInquiryToast(message: string) {
  lastToast = message;
  notify();
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    lastToast = null;
    toastTimer = null;
    notify();
  }, 2800);
}

export function addInquiryItem(item: InquiryItem): "added" | "updated" {
  ensureHydrated();
  const existingIndex = itemsCache.findIndex((i) => i.key === item.key);
  let status: "added" | "updated" = "added";

  if (existingIndex >= 0) {
    itemsCache = itemsCache.map((existing, idx) =>
      idx === existingIndex ? item : existing
    );
    status = "updated";
    showInquiryToast(`${item.productName} diperbarui di Daftar Inquiry`);
  } else {
    itemsCache = [item, ...itemsCache];
    showInquiryToast(`${item.productName} ditambahkan ke Daftar Inquiry`);
  }

  writeToStorage(itemsCache);
  notify();
  return status;
}

export function updateInquiryItemQuantity(key: string, quantity: number) {
  ensureHydrated();
  const safeQty = Number.isFinite(quantity)
    ? Math.max(1, Math.floor(quantity))
    : 1;
  itemsCache = itemsCache.map((item) => {
    if (item.key !== key) return item;
    return {
      ...item,
      quantity: safeQty,
      estimatedTotal: item.unitPrice * safeQty,
    };
  });
  writeToStorage(itemsCache);
  notify();
}

export function removeInquiryItem(key: string) {
  ensureHydrated();
  const next = itemsCache.filter((item) => item.key !== key);
  itemsCache = next.length > 0 ? next : EMPTY_ITEMS;
  writeToStorage(itemsCache);
  notify();
}

export function clearInquiryList() {
  ensureHydrated();
  itemsCache = EMPTY_ITEMS;
  writeToStorage(itemsCache);
  notify();
}

export function setInquiryDrawerOpen(open: boolean) {
  drawerOpen = open;
  notify();
}

export function useInquiryList() {
  const items = useSyncExternalStore(
    subscribe,
    getItemsSnapshot,
    getItemsServerSnapshot
  );
  const isOpen = useSyncExternalStore(
    subscribe,
    getDrawerSnapshot,
    getDrawerServerSnapshot
  );
  const toastMessage = useSyncExternalStore(
    subscribe,
    getToastSnapshot,
    getToastServerSnapshot
  );

  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const grandTotal = items.reduce((sum, item) => sum + item.estimatedTotal, 0);

  return {
    items,
    totalItems,
    totalQuantity,
    grandTotal,
    isOpen,
    toastMessage,
    addItem: addInquiryItem,
    updateQuantity: updateInquiryItemQuantity,
    removeItem: removeInquiryItem,
    clearList: clearInquiryList,
    openDrawer: () => setInquiryDrawerOpen(true),
    closeDrawer: () => setInquiryDrawerOpen(false),
    toggleDrawer: () => setInquiryDrawerOpen(!drawerOpen),
  };
}
