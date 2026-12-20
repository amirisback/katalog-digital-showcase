export type CategoryId =
  "seragam-kerja" | "kaos-polo" | "jaket-outerwear" | "tas-merchandise";

export interface CatalogCategory {
  id: CategoryId;
  name: string;
  shortDesc: string;
  moqLabel: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface MaterialOption {
  id: string;
  name: string;
  gramasi: string;
  priceDelta: number;
  note: string;
}

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface LogoApplicationOption {
  id: string;
  name: string;
  priceDelta: number;
  note: string;
}

export interface PriceTier {
  minQty: number;
  maxQty: number | null;
  unitPrice: number;
  label: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  tagline: string;
  description: string;
  featured: boolean;
  moq: number;
  leadTimeDays: string;
  images: ProductImage[];
  specs: ProductSpec[];
  materials: MaterialOption[];
  colors: ColorOption[];
  sizes: string[];
  logoOptions: LogoApplicationOption[];
  priceTiers: PriceTier[];
}

export interface PriceCalculation {
  activeTier: PriceTier;
  baseUnitPrice: number;
  materialDelta: number;
  logoDelta: number;
  urgencyDelta: number;
  finalUnitPrice: number;
  subtotal: number;
  savingsPerUnit: number;
  totalSavings: number;
  meetsMoq: boolean;
}

export interface InquiryItem {
  key: string;
  productId: string;
  slug: string;
  productName: string;
  sku: string;
  image: string;
  materialName: string;
  colorName: string;
  sizeNote: string;
  logoName: string;
  quantity: number;
  moq: number;
  unitPrice: number;
  estimatedTotal: number;
  customNote: string;
}

export type ProductionSpeed = "reguler" | "ekspres";
