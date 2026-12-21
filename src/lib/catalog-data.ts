import type { CatalogCategory, CatalogProduct } from "@/types/catalog";

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "seragam-kerja",
    name: "Seragam Kerja & PDH",
    shortDesc:
      "Kemeja PDH, PDL lapangan, dan wearpack reflektif untuk kantor serta proyek.",
    moqLabel: "Mulai 24 pcs",
    image: "/images/seragam-pdh.webp",
  },
  {
    id: "kaos-polo",
    name: "Kaos Sablon & Polo",
    shortDesc:
      "Kaos cotton combed 24s/30s sablon plastisol dan polo shirt bordir komputer.",
    moqLabel: "Mulai 24 pcs",
    image: "/images/kaos-combed.webp",
  },
  {
    id: "jaket-outerwear",
    name: "Jaket & Rompi Komunitas",
    shortDesc:
      "Jaket bomber waterproof, hoodie fleece tebal, dan rompi ripstop multi-saku.",
    moqLabel: "Mulai 20 pcs",
    image: "/images/jaket-bomber.webp",
  },
  {
    id: "tas-merchandise",
    name: "Totebag & Merchandise",
    shortDesc:
      "Totebag kanvas marsoto dan seminar kit custom sablon untuk acara atau brand.",
    moqLabel: "Mulai 50 pcs",
    image: "/images/totebag-kanvas.webp",
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "prod-pdh-01",
    slug: "kemeja-seragam-pdh-drill",
    sku: "KJ-PDH-01",
    name: "Kemeja Seragam Kerja PDH Drill",
    categoryId: "seragam-kerja",
    categoryName: "Seragam Kerja & PDH",
    tagline:
      "Potongan rapi untuk operasional kantor, organisasi, dan instansi dengan dua saku tutup serta skoder bahu.",
    description:
      "Kemeja PDH custom dengan struktur kerah keras yang tidak mudah melengkung, jahitan rantai dua jarum pada ketiak, serta opsi bordir komputer langsung pada dada, lengan, dan punggung.",
    featured: true,
    moq: 24,
    leadTimeDays: "10–14 hari kerja",
    images: [
      {
        src: "/images/seragam-pdh.webp",
        alt: "Kemeja Seragam Kerja PDH Drill tampak depan",
        caption: "Tampak depan pola reguler PDH dua saku",
      },
      {
        src: "/images/detail-bordir.webp",
        alt: "Detail bordir komputer logo dada kemeja PDH",
        caption: "Aplikasi bordir komputer 12 jarum presisi",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan rantai dan overdeck",
        caption: "Konstruksi jahitan rantai & overdeck rapi",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "24 pcs (bisa mix ukuran)" },
      { label: "Pilihan Lengan", value: "Pendek atau Panjang (skoder lipat)" },
      {
        label: "Kerah & Plaket",
        value: "Interlining keras anti-lipat, 6 kancing",
      },
      {
        label: "Konstruksi Jahitan",
        value: "Jahitan rantai 11–12 SPI, obras 4 benang",
      },
      {
        label: "Estimasi Produksi",
        value: "10–14 hari kerja setelah acc mockup",
      },
      { label: "Kemasan", value: "Plastik OPP satuan + setrika uap" },
    ],
    materials: [
      {
        id: "american-drill",
        name: "American Drill 1919",
        gramasi: "210 gsm",
        priceDelta: 0,
        note: "Serat sedang, kuat, ekonomis untuk harian",
      },
      {
        id: "nagata-drill",
        name: "Japan / Nagata Drill",
        gramasi: "235 gsm",
        priceDelta: 15000,
        note: "Katun lebih tinggi, adem, tekstur halus",
      },
      {
        id: "taipan-tropical",
        name: "Taipan Tropical",
        gramasi: "200 gsm",
        priceDelta: 22000,
        note: "Lembut, jatuh rapi, nyaman dipakai di ruang ber-AC",
      },
    ],
    colors: [
      { id: "navy", name: "Navy Dongker", hex: "#2A3441" },
      { id: "slate", name: "Abu Slate", hex: "#475569" },
      { id: "khaki", name: "Khaki Sand", hex: "#A89F91" },
      { id: "hitam", name: "Hitam Pekat", hex: "#1C1917" },
      { id: "terracotta", name: "Terakota Bata", hex: "#C2410C" },
      { id: "putih", name: "Putih Bersih", hex: "#F5F5F4" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL (Custom)"],
    logoOptions: [
      {
        id: "polos",
        name: "Tanpa Logo (Polos)",
        priceDelta: 0,
        note: "Siap pakai tanpa aplikasi bordir",
      },
      {
        id: "bordir-2-titik",
        name: "Bordir Komputer 2 Titik (Dada + Lengan)",
        priceDelta: 14000,
        note: "Termasuk logo perusahaan & bendera/divisi",
      },
      {
        id: "bordir-3-titik",
        name: "Bordir Komputer 3 Titik (Dada + Lengan + Punggung)",
        priceDelta: 24000,
        note: "Tulisan punggung besar hingga lebar 26 cm",
      },
    ],
    priceTiers: [
      { minQty: 24, maxQty: 49, unitPrice: 125000, label: "24 – 49 pcs" },
      { minQty: 50, maxQty: 99, unitPrice: 115000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 249, unitPrice: 105000, label: "100 – 249 pcs" },
      { minQty: 250, maxQty: null, unitPrice: 96000, label: "250+ pcs" },
    ],
  },
  {
    id: "prod-kaos-02",
    slug: "kaos-sablon-cotton-combed-24s",
    sku: "KJ-TEE-02",
    name: "Kaos Sablon Custom Cotton Combed 24s",
    categoryId: "kaos-polo",
    categoryName: "Kaos Sablon & Polo",
    tagline:
      "Kaos 100% katun combed reaktif untuk event, komunitas, merchandise brand, dan seragam santai tim.",
    description:
      "Menggunakan rajutan katun combed murni dengan rib leher spandex 2 cm agar tidak melar setelah dicuci berkali-kali. Tersedia opsi sablon plastisol curing 170°C maupun DTF full-color.",
    featured: true,
    moq: 24,
    leadTimeDays: "7–10 hari kerja",
    images: [
      {
        src: "/images/kaos-combed.webp",
        alt: "Kaos Sablon Custom Cotton Combed 24s",
        caption: "Siluet reguler unisex Cotton Combed 24s",
      },
      {
        src: "/images/detail-sablon.webp",
        alt: "Detail sablon plastisol anti pecah",
        caption: "Sablon Plastisol & DTF warna solid tahan cuci",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan rantai pundak dan overdeck",
        caption: "Jahitan rantai pundak standar distro",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "24 pcs per desain" },
      {
        label: "Komposisi Bahan",
        value: "100% Cotton Combed Reaktif (bukan carded)",
      },
      { label: "Rib Kerah", value: "Rib spandex 2 cm anti-melar + bis dalam" },
      {
        label: "Konstruksi Jahitan",
        value: "Rantai bahu, overdeck 3 jarum lengan & bawah",
      },
      { label: "Estimasi Produksi", value: "7–10 hari kerja" },
      {
        label: "Label & Kemasan",
        value: "Opsi woven label custom + plastik OPP",
      },
    ],
    materials: [
      {
        id: "combed-30s",
        name: "Cotton Combed 30s",
        gramasi: "150–160 gsm",
        priceDelta: -4000,
        note: "Ringan dan sejuk untuk kegiatan outdoor",
      },
      {
        id: "combed-24s",
        name: "Cotton Combed 24s",
        gramasi: "180–190 gsm",
        priceDelta: 0,
        note: "Ketebalan ideal, tidak menerawang, paling laris",
      },
      {
        id: "combed-20s-heavy",
        name: "Cotton Combed 20s Heavy",
        gramasi: "210–220 gsm",
        priceDelta: 9000,
        note: "Tebal berstruktur untuk streetwear & merchandise premium",
      },
    ],
    colors: [
      { id: "terracotta", name: "Terakota", hex: "#C2410C" },
      { id: "hitam", name: "Hitam Jet", hex: "#1C1917" },
      { id: "putih", name: "Putih Natural", hex: "#F5F5F4" },
      { id: "forest", name: "Hijau Forest", hex: "#14532D" },
      { id: "navy", name: "Navy Gelap", hex: "#1E293B" },
      { id: "misty", name: "Abu Misty", hex: "#9CA3AF" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "Oversize (Custom)"],
    logoOptions: [
      {
        id: "polos",
        name: "Polos Tanpa Sablon",
        priceDelta: 0,
        note: "Kaos polos siap sablon sendiri",
      },
      {
        id: "plastisol-1-sisi",
        name: "Sablon Plastisol 1 Sisi (Maks. 3 Warna)",
        priceDelta: 12000,
        note: "Area A4 depan atau belakang, finishing doff/press",
      },
      {
        id: "plastisol-2-sisi",
        name: "Sablon Plastisol 2 Sisi (Dada + Punggung A3)",
        priceDelta: 20000,
        note: "Cocok untuk kaos panitia, komunitas, dan merchandise",
      },
      {
        id: "dtf-fullcolor",
        name: "Sablon DTF Full Color (2 Sisi)",
        priceDelta: 22000,
        note: "Ideal untuk desain gradasi warna tak terbatas",
      },
    ],
    priceTiers: [
      { minQty: 24, maxQty: 49, unitPrice: 68000, label: "24 – 49 pcs" },
      { minQty: 50, maxQty: 99, unitPrice: 61000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 299, unitPrice: 54000, label: "100 – 299 pcs" },
      { minQty: 300, maxQty: null, unitPrice: 48000, label: "300+ pcs" },
    ],
  },
  {
    id: "prod-polo-03",
    slug: "polo-shirt-bordir-lacoste-cvc",
    sku: "KJ-PLO-03",
    name: "Polo Shirt Bordir Lacoste CVC Pique",
    categoryId: "kaos-polo",
    categoryName: "Kaos Sablon & Polo",
    tagline:
      "Seragam kasual kantor, sales, dan panitia seminar dengan tekstur pique berpori serta kerah rajut rapi.",
    description:
      "Polo shirt berbahan Lacoste CVC 24s yang menyerap keringat dengan tetap menjaga bentuk kerah dan manset lengan. Plaket 3 kancing dijahit presisi dengan belahan samping diperkuat pita herringbone.",
    featured: true,
    moq: 24,
    leadTimeDays: "8–12 hari kerja",
    images: [
      {
        src: "/images/polo-lacoste.webp",
        alt: "Polo Shirt Bordir Lacoste CVC Pique",
        caption: "Polo shirt pique kerah & manset list kombinasi",
      },
      {
        src: "/images/detail-bordir.webp",
        alt: "Detail bordir logo dada polo shirt",
        caption: "Bordir logo dada kanan/kiri rapat dan bersih",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan polo shirt",
        caption: "Jahitan belahan samping & overdeck rapi",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "24 pcs per warna utama" },
      {
        label: "Kerah & Manset",
        value: "Kerah rajut flat-knit (bisa tambah list warna)",
      },
      { label: "Plaket", value: "3 kancing warna senada + kain keras tipis" },
      { label: "Belahan Bawah", value: "Side slit dengan penguat pita katun" },
      { label: "Estimasi Produksi", value: "8–12 hari kerja" },
      {
        label: "Rekomendasi Aplikasi",
        value: "Bordir komputer dada & punggung",
      },
    ],
    materials: [
      {
        id: "lacoste-cvc-24s",
        name: "Lacoste CVC Pique 24s",
        gramasi: "215 gsm",
        priceDelta: 0,
        note: "Seimbang adem dan awet warna untuk seragam rutin",
      },
      {
        id: "lacoste-cotton-20s",
        name: "Lacoste 100% Cotton 20s",
        gramasi: "235 gsm",
        priceDelta: 14000,
        note: "Lebih tebal, sangat lembut dan sejuk di kulit",
      },
    ],
    colors: [
      { id: "forest", name: "Hijau Botol", hex: "#1E3A2F" },
      { id: "navy", name: "Navy Korporat", hex: "#1E293B" },
      { id: "maroon", name: "Maroon Gelap", hex: "#7F1D1D" },
      { id: "putih", name: "Putih Tulang", hex: "#F5F5F4" },
      { id: "hitam", name: "Hitam", hex: "#1C1917" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL (Custom)"],
    logoOptions: [
      {
        id: "polos",
        name: "Polos Tanpa Bordir",
        priceDelta: 0,
        note: "Hanya polo shirt jadi sesuai warna pilihan",
      },
      {
        id: "bordir-dada",
        name: "Bordir Komputer 1 Titik (Dada Kiri)",
        priceDelta: 10000,
        note: "Lebar logo hingga 9 cm",
      },
      {
        id: "bordir-dada-punggung",
        name: "Bordir Komputer 2 Titik (Dada + Punggung)",
        priceDelta: 20000,
        note: "Logo dada + teks/website perusahaan di punggung",
      },
    ],
    priceTiers: [
      { minQty: 24, maxQty: 49, unitPrice: 92000, label: "24 – 49 pcs" },
      { minQty: 50, maxQty: 99, unitPrice: 84000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 249, unitPrice: 77000, label: "100 – 249 pcs" },
      { minQty: 250, maxQty: null, unitPrice: 71000, label: "250+ pcs" },
    ],
  },
  {
    id: "prod-jaket-04",
    slug: "jaket-bomber-komunitas-taslan",
    sku: "KJ-JKT-04",
    name: "Jaket Bomber Komunitas Taslan Waterproof",
    categoryId: "jaket-outerwear",
    categoryName: "Jaket & Rompi Komunitas",
    tagline:
      "Jaket luar tahan angin dan gerimis ringan untuk komunitas motor, tim lapangan, serta outerwear perusahaan.",
    description:
      "Menggunakan material Taslan Mayer anti-air ringan dengan furing dakron atau jaring lembut, resleting YKK metal/vislon, saku utility di lengan, dan rib elastis tebal pada kerah, pergelangan, serta pinggang.",
    featured: true,
    moq: 20,
    leadTimeDays: "14–18 hari kerja",
    images: [
      {
        src: "/images/jaket-bomber.webp",
        alt: "Jaket Bomber Komunitas Taslan Waterproof",
        caption: "Siluet jaket bomber saku lengan utility",
      },
      {
        src: "/images/detail-bordir.webp",
        alt: "Detail bordir patch emblem jaket bomber",
        caption: "Bordir langsung atau patch velcro custom",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan kuat pada jaket outerwear",
        caption: "Jahitan tindas rapi & resleting YKK",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "20 pcs per desain" },
      {
        label: "Lapisan Dalam (Furing)",
        value: "Quilting dakron 4 oz / kahatex lembut",
      },
      { label: "Resleting", value: "YKK Vislon / Metal No. 5 bergaransi" },
      {
        label: "Saku",
        value: "2 saku samping kancing + 1 saku lengan + 1 saku dalam",
      },
      { label: "Estimasi Produksi", value: "14–18 hari kerja" },
      { label: "Rib", value: "Rib polyester tebal anti-brudul" },
    ],
    materials: [
      {
        id: "taslan-mayer",
        name: "Taslan Mayer (Water-Repellent)",
        gramasi: "165 gsm",
        priceDelta: 0,
        note: "Halus, ringan, menolak percikan air hujan ringan",
      },
      {
        id: "taslan-jn",
        name: "Taslan JN Premium + Dakron",
        gramasi: "190 gsm",
        priceDelta: 22000,
        note: "Lebih tebal, empuk, tampilan semi-doff eksklusif",
      },
      {
        id: "kanvas-marsoto",
        name: "Baby Canvas Cotton",
        gramasi: "240 gsm",
        priceDelta: 28000,
        note: "Tampilan kasual matte, breathable untuk pemakaian harian",
      },
    ],
    colors: [
      { id: "espresso", name: "Charcoal Espresso", hex: "#3B3530" },
      { id: "navy", name: "Navy Midnight", hex: "#1E293B" },
      { id: "olive", name: "Army Olive", hex: "#3F4E3A" },
      { id: "hitam", name: "Hitam Matte", hex: "#18181B" },
      { id: "terracotta", name: "Rust Terakota", hex: "#9A3412" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL (Custom)"],
    logoOptions: [
      {
        id: "polos",
        name: "Polos Tanpa Bordir",
        priceDelta: 0,
        note: "Jaket bomber polos sesuai kombinasi warna",
      },
      {
        id: "bordir-dada-lengan",
        name: "Bordir Dada + Lengan (2 Titik)",
        priceDelta: 18000,
        note: "Termasuk bendera/emblem komunitas",
      },
      {
        id: "bordir-full-komunitas",
        name: "Bordir Lengkap (Dada + Lengan + Punggung Besar)",
        priceDelta: 35000,
        note: "Bordir punggung lebar hingga 28 cm",
      },
    ],
    priceTiers: [
      { minQty: 20, maxQty: 49, unitPrice: 195000, label: "20 – 49 pcs" },
      { minQty: 50, maxQty: 99, unitPrice: 180000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 199, unitPrice: 168000, label: "100 – 199 pcs" },
      { minQty: 200, maxQty: null, unitPrice: 155000, label: "200+ pcs" },
    ],
  },
  {
    id: "prod-hoodie-05",
    slug: "hoodie-fleece-heavyweight-custom",
    sku: "KJ-HDY-05",
    name: "Hoodie Custom Cotton Fleece Heavyweight",
    categoryId: "jaket-outerwear",
    categoryName: "Jaket & Rompi Komunitas",
    tagline:
      "Hoodie pullover atau zipper dengan fleece katun 300 gsm lembut di dalam untuk angkatan, startup, dan merchandise.",
    description:
      "Menggunakan bahan cotton fleece gramasi tebal yang hangat namun tidak gerah di ruang kerja. Dilengkapi tudung berlapis ganda (double-layer hood), tali bulat ujung besi, serta kantong kanguru yang diperkuat jahitan bartack.",
    featured: false,
    moq: 24,
    leadTimeDays: "12–16 hari kerja",
    images: [
      {
        src: "/images/hoodie-fleece.webp",
        alt: "Hoodie Custom Cotton Fleece Heavyweight",
        caption: "Hoodie boxy/reguler dengan double-layer hood",
      },
      {
        src: "/images/detail-sablon.webp",
        alt: "Detail sablon pada hoodie fleece",
        caption: "Cocok untuk sablon plastisol maupun bordir towel",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan overdeck hoodie",
        caption: "Jahitan overdeck rapi & bartack saku kanguru",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "24 pcs (bisa mix ukuran)" },
      { label: "Model", value: "Pullover (tanpa resleting) atau Zipper YKK" },
      {
        label: "Tudung (Hood)",
        value: "Double-layer fabric agar berdiri kokoh",
      },
      { label: "Tali & Eyelet", value: "Tali katun 8 mm + aglet metal" },
      { label: "Estimasi Produksi", value: "12–16 hari kerja" },
      { label: "Perawatan", value: "Anti-susut setelah pencucian standar" },
    ],
    materials: [
      {
        id: "fleece-cvc-280",
        name: "Fleece CVC 280 gsm",
        gramasi: "280 gsm",
        priceDelta: 0,
        note: "Lembut, ringan dipakai indoor maupun outdoor",
      },
      {
        id: "cotton-fleece-300",
        name: "Cotton Fleece 300 gsm Heavy",
        gramasi: "300 gsm",
        priceDelta: 20000,
        note: "Tebal bervolume, nyaman dan mewah untuk brand merch",
      },
      {
        id: "baby-terry-260",
        name: "Cotton Baby Terry 260 gsm",
        gramasi: "260 gsm",
        priceDelta: 8000,
        note: "Bagian dalam tidak berbulu, cocok iklim tropis",
      },
    ],
    colors: [
      { id: "taupe", name: "Warm Taupe", hex: "#7D6F63" },
      { id: "hitam", name: "Hitam Pekat", hex: "#1C1917" },
      { id: "slate", name: "Navy Slate", hex: "#334155" },
      { id: "oat", name: "Oatmeal Misty", hex: "#D6D3D1" },
      { id: "forest", name: "Hijau Pine", hex: "#14532D" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL", "Oversize (Custom)"],
    logoOptions: [
      {
        id: "polos",
        name: "Polos Tanpa Aplikasi",
        priceDelta: 0,
        note: "Hoodie polos siap branding sendiri",
      },
      {
        id: "sablon-plastisol",
        name: "Sablon Plastisol Depan + Belakang",
        priceDelta: 22000,
        note: "Tinta elastis mengikuti serat fleece",
      },
      {
        id: "bordir-komputer",
        name: "Bordir Komputer Dada + Lengan",
        priceDelta: 25000,
        note: "Tampilan premium untuk hoodie kantor & startup",
      },
    ],
    priceTiers: [
      { minQty: 24, maxQty: 49, unitPrice: 158000, label: "24 – 49 pcs" },
      { minQty: 50, maxQty: 99, unitPrice: 145000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 199, unitPrice: 134000, label: "100 – 199 pcs" },
      { minQty: 200, maxQty: null, unitPrice: 124000, label: "200+ pcs" },
    ],
  },
  {
    id: "prod-rompi-06",
    slug: "rompi-lapangan-ripstop-multifungsi",
    sku: "KJ-VST-06",
    name: "Rompi Lapangan Ripstop Multi-Saku",
    categoryId: "jaket-outerwear",
    categoryName: "Jaket & Rompi Komunitas",
    tagline:
      "Rompi operasional tim survey, relawan, media, dan panitia outdoor dengan 4 saku fungsional dan pita reflektif.",
    description:
      "Dirancang untuk mobilitas lapangan menggunakan kain ripstop kotak anti-sobek, furing jaring (mesh) agar sirkulasi udara optimal, resleting depan penuh, serta panel velcro nama/logo lepas-pasang.",
    featured: false,
    moq: 20,
    leadTimeDays: "10–14 hari kerja",
    images: [
      {
        src: "/images/rompi-lapangan.webp",
        alt: "Rompi Lapangan Ripstop Multi-Saku",
        caption: "Rompi lapangan 4 saku cargo + pita reflektif",
      },
      {
        src: "/images/detail-bordir.webp",
        alt: "Detail bordir dan patch velcro rompi",
        caption: "Tersedia bordir langsung atau patch velcro",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan penguat saku rompi",
        caption: "Jahitan bartack pada sudut saku cargo",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "20 pcs" },
      { label: "Furing Dalam", value: "Jaring mesh breathable" },
      {
        label: "Fitur Saku",
        value: "2 saku dada + 2 saku cargo bawah + slot pulpen",
      },
      {
        label: "Visibilitas",
        value: "Opsional pita reflektif 2,5 cm melingkar",
      },
      { label: "Estimasi Produksi", value: "10–14 hari kerja" },
      {
        label: "Panel Identitas",
        value: "Opsi perekat velcro dada & punggung",
      },
    ],
    materials: [
      {
        id: "ripstop-pe",
        name: "Ripstop Cotton PE",
        gramasi: "215 gsm",
        priceDelta: 0,
        note: "Pola kotak anti-sobek, tahan gesekan lapangan",
      },
      {
        id: "american-drill-rompi",
        name: "American Drill + Furing Jaring",
        gramasi: "210 gsm",
        priceDelta: 6000,
        note: "Permukaan halus untuk tampilan semi-formal",
      },
      {
        id: "taslan-anti-air",
        name: "Taslan Waterproof + Dakron Tipis",
        gramasi: "180 gsm",
        priceDelta: 18000,
        note: "Tahan angin untuk area proyek terbuka",
      },
    ],
    colors: [
      { id: "olive", name: "Hijau Army", hex: "#525B44" },
      { id: "hitam", name: "Hitam Tactical", hex: "#292524" },
      { id: "navy", name: "Navy Proyek", hex: "#1E3A5F" },
      { id: "khaki", name: "Cokelat Khaki", hex: "#A1886C" },
    ],
    sizes: ["M", "L", "XL", "XXL", "3XL (Custom)"],
    logoOptions: [
      {
        id: "polos",
        name: "Polos Tanpa Bordir",
        priceDelta: 0,
        note: "Rompi jadi siap pakai",
      },
      {
        id: "bordir-2-titik",
        name: "Bordir Dada + Punggung",
        priceDelta: 18000,
        note: "Bordir langsung tahan cuci dan panas",
      },
      {
        id: "velcro-patch",
        name: "Bordir + Patch Velcro Lepas-Pasang (2 Set)",
        priceDelta: 24000,
        note: "Fleksibel untuk nama personel & logo instansi",
      },
    ],
    priceTiers: [
      { minQty: 20, maxQty: 49, unitPrice: 138000, label: "20 – 49 pcs" },
      { minQty: 50, maxQty: 99, unitPrice: 126000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 199, unitPrice: 116000, label: "100 – 199 pcs" },
      { minQty: 200, maxQty: null, unitPrice: 106000, label: "200+ pcs" },
    ],
  },
  {
    id: "prod-tote-07",
    slug: "totebag-kanvas-marsoto-custom",
    sku: "KJ-BAG-07",
    name: "Totebag Kanvas Marsoto Custom Sablon",
    categoryId: "tas-merchandise",
    categoryName: "Totebag & Merchandise",
    tagline:
      "Tas jinjing kanvas tebal untuk seminar kit, hampers korporat, retail packaging, dan souvenir komunitas.",
    description:
      "Dijahit dari kanvas marsoto 12 oz bertekstur kokoh dengan ukuran standar 34 × 40 cm (gusset bawah 8 cm), jahitan X-box penguat tali webbing agar mampu menahan beban laptop maupun buku seminar hingga 7 kg.",
    featured: false,
    moq: 50,
    leadTimeDays: "7–10 hari kerja",
    images: [
      {
        src: "/images/totebag-kanvas.webp",
        alt: "Totebag Kanvas Marsoto Custom Sablon",
        caption: "Totebag 34×40 cm dengan penguat tali jahitan X-box",
      },
      {
        src: "/images/detail-sablon.webp",
        alt: "Detail sablon logo pada totebag kanvas",
        caption: "Sablon tajam 1–3 warna atau DTF full-color",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan dalam totebag",
        caption: "Obras dalam rapat + opsi resleting penutup",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "50 pcs per desain" },
      {
        label: "Dimensi Standar",
        value: "34 × 40 cm + alas gusset 8 cm (bisa custom)",
      },
      {
        label: "Tali Jinjing",
        value: "Webbing katun 3 cm, panjang 60 cm, jahit X-box",
      },
      {
        label: "Penutup",
        value: "Opsi terbuka, perekat velcro, atau resleting YKK",
      },
      { label: "Estimasi Produksi", value: "7–10 hari kerja" },
      { label: "Daya Tampung", value: "Muat laptop 14–15 inci & map A4" },
    ],
    materials: [
      {
        id: "blacu-tebal",
        name: "Kain Blacu Grade A (Tebal)",
        gramasi: "180 gsm",
        priceDelta: -7000,
        note: "Pilihan ekonomis untuk seminar & event besar",
      },
      {
        id: "kanvas-marsoto",
        name: "Kanvas Marsoto 12 oz",
        gramasi: "320 gsm",
        priceDelta: 0,
        note: "Kokoh, serat tebal rapi, standar souvenir korporat",
      },
      {
        id: "kanvas-waterproof",
        name: "Kanvas Marsoto + Resleting & Furing",
        gramasi: "340 gsm",
        priceDelta: 11000,
        note: "Dilengkapi furing spunbond/katun & resleting atas",
      },
    ],
    colors: [
      { id: "broken-white", name: "Broken White Natural", hex: "#EFE6D8" },
      { id: "hitam", name: "Hitam", hex: "#1C1917" },
      { id: "navy", name: "Navy", hex: "#1E3A5F" },
      { id: "olive", name: "Olive", hex: "#525B44" },
      { id: "terracotta", name: "Terakota", hex: "#C2410C" },
    ],
    sizes: ["Standar 34×40 cm", "Landscape 38×30×10 cm", "Custom Ukuran"],
    logoOptions: [
      {
        id: "polos",
        name: "Polos Tanpa Sablon",
        priceDelta: 0,
        note: "Totebag polos siap pakai",
      },
      {
        id: "sablon-1-warna",
        name: "Sablon 1 Sisi (1–2 Warna)",
        priceDelta: 4500,
        note: "Ideal untuk logo perusahaan & nama acara",
      },
      {
        id: "sablon-fullcolor",
        name: "Sablon DTF Full Color (1 Sisi A4)",
        priceDelta: 9500,
        note: "Ilustrasi penuh warna tajam & meresap rapi",
      },
    ],
    priceTiers: [
      { minQty: 50, maxQty: 99, unitPrice: 36000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 299, unitPrice: 31000, label: "100 – 299 pcs" },
      { minQty: 300, maxQty: 499, unitPrice: 27000, label: "300 – 499 pcs" },
      { minQty: 500, maxQty: null, unitPrice: 23500, label: "500+ pcs" },
    ],
  },
  {
    id: "prod-wearpack-08",
    slug: "wearpack-safety-reflektif-proyek",
    sku: "KJ-WPK-08",
    name: "Wearpack Safety Reflektif Proyek",
    categoryId: "seragam-kerja",
    categoryName: "Seragam Kerja & PDH",
    tagline:
      "Seragam kerja lapangan standar K3 dengan pita reflektif 5 cm, resleting tertutup, dan jahitan double-stitch.",
    description:
      "Baju kerja proyek untuk sektor konstruksi, manufaktur, bengkel, dan tambang. Menggunakan Japan Drill tebal dengan pita scotchlite reflektif melingkar di badan dan lengan, kerah tegak, serta resleting tertutup klep anti-tersangkut.",
    featured: false,
    moq: 24,
    leadTimeDays: "12–16 hari kerja",
    images: [
      {
        src: "/images/wearpack-safety.webp",
        alt: "Wearpack Safety Reflektif Proyek",
        caption: "Atasan wearpack kombinasi warna + scotchlite 5 cm",
      },
      {
        src: "/images/detail-jahitan.webp",
        alt: "Detail jahitan double stitch wearpack",
        caption: "Jahitan double-stitch kuat di titik beban",
      },
      {
        src: "/images/detail-bordir.webp",
        alt: "Detail bordir logo K3 dan perusahaan",
        caption: "Bordir logo K3, bendera, dan identitas perusahaan",
      },
    ],
    specs: [
      { label: "Minimum Order (MOQ)", value: "24 pcs (atasan atau setelan)" },
      {
        label: "Pita Reflektif",
        value: "Scotchlite 5 cm menyala saat terkena sorot lampu",
      },
      {
        label: "Bukaan Depan",
        value: "Resleting YKK tertutup klep kancing/velcro",
      },
      {
        label: "Konstruksi Jahitan",
        value: "Double-stitch & bartack di semua sudut saku",
      },
      { label: "Estimasi Produksi", value: "12–16 hari kerja" },
      {
        label: "Opsi Setelan",
        value: "Tersedia atasan saja atau 1 set dengan celana cargo",
      },
    ],
    materials: [
      {
        id: "american-drill-wp",
        name: "American Drill 1919",
        gramasi: "210 gsm",
        priceDelta: 0,
        note: "Standar proyek umum, awet dan ekonomis",
      },
      {
        id: "japan-drill-wp",
        name: "Japan / Nagata Drill",
        gramasi: "235 gsm",
        priceDelta: 18000,
        note: "Lebih tebal, adem untuk kerja lapangan seharian",
      },
      {
        id: "setelan-japan-drill",
        name: "Setelan Atasan + Celana (Japan Drill)",
        gramasi: "235 gsm",
        priceDelta: 95000,
        note: "Paket lengkap baju wearpack dan celana safety",
      },
    ],
    colors: [
      { id: "navy-orange", name: "Navy – Oranye Safety", hex: "#1E3A5F" },
      { id: "orange-navy", name: "Oranye – Navy", hex: "#C2410C" },
      { id: "merah-abu", name: "Merah – Abu Gelap", hex: "#991B1B" },
      { id: "abu-kuning", name: "Abu Gelap – Stabilo", hex: "#3F3F46" },
    ],
    sizes: ["M", "L", "XL", "XXL", "3XL", "4XL (Custom)"],
    logoOptions: [
      {
        id: "polos",
        name: "Tanpa Bordir (Reflektif Saja)",
        priceDelta: 0,
        note: "Sudah termasuk pita reflektif 5 cm",
      },
      {
        id: "bordir-k3-perusahaan",
        name: "Bordir Paket K3 (Logo Perusahaan + Logo K3 + Bendera)",
        priceDelta: 18000,
        note: "Standar kelengkapan seragam proyek",
      },
      {
        id: "bordir-k3-punggung",
        name: "Bordir Paket K3 + Nama Perusahaan Punggung",
        priceDelta: 28000,
        note: "Tulisan punggung besar mudah terbaca di lapangan",
      },
    ],
    priceTiers: [
      { minQty: 24, maxQty: 49, unitPrice: 155000, label: "24 – 49 pcs" },
      { minQty: 50, maxQty: 99, unitPrice: 142000, label: "50 – 99 pcs" },
      { minQty: 100, maxQty: 249, unitPrice: 132000, label: "100 – 249 pcs" },
      { minQty: 250, maxQty: null, unitPrice: 122000, label: "250+ pcs" },
    ],
  },
];

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(categoryId: string): CatalogProduct[] {
  if (!categoryId || categoryId === "semua") {
    return CATALOG_PRODUCTS;
  }
  return CATALOG_PRODUCTS.filter(
    (product) => product.categoryId === categoryId
  );
}

export function getFeaturedProducts(): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter((product) => product.featured);
}

export function getRelatedProducts(
  currentSlug: string,
  categoryId: string,
  limit = 3
): CatalogProduct[] {
  const sameCategory = CATALOG_PRODUCTS.filter(
    (product) =>
      product.slug !== currentSlug && product.categoryId === categoryId
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = CATALOG_PRODUCTS.filter(
    (product) =>
      product.slug !== currentSlug && product.categoryId !== categoryId
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getMinMaxPrice(product: CatalogProduct): {
  min: number;
  max: number;
} {
  const prices = product.priceTiers.map((tier) => tier.unitPrice);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}
