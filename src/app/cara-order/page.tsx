import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/pricing";
import { WaOrderButton } from "@/app/_components/wa-order-button";
import {
  ArrowRightIcon,
  CalculatorIcon,
  CheckCircleIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@/app/_components/icons";
import { FaqAccordion } from "./_components/faq-accordion";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  return generatePageSeo({
    title: "Cara Order & FAQ",
    description:
      "Panduan alur pemesanan custom 5 langkah di KaryaJahit Konveksi, estimasi waktu produksi, ketentuan DP & sampel, garansi QC, dan FAQ.",
    locale,
    pathname: "/cara-order",
  });
}

const ORDER_STEPS = [
  {
    number: "01",
    title: "Pilih Model & Kumpulkan Referensi",
    description:
      "Telusuri katalog produk kami, sesuaikan pilihan bahan, warna, serta aplikasi bordir atau sablon. Anda bisa menyimpan beberapa produk sekaligus ke Daftar Inquiry Sementara.",
    output: "Daftar produk & spesifikasi awal",
  },
  {
    number: "02",
    title: "Hitung Estimasi & Kirim ke WhatsApp",
    description:
      "Gunakan tombol 'Order / Negosiasi via WhatsApp' atau kalkulator estimasi. Pesan terformat otomatis berisi rincian varian, jumlah, estimasi harga, dan catatan custom Anda.",
    output: "Ringkasan RFQ terkirim ke admin produksi",
  },
  {
    number: "03",
    title: "Konfirmasi Harga Final & Mockup Digital",
    description:
      "Tim kami memverifikasi stok kain, kompleksitas desain logo, serta jadwal antrean bengkel, lalu mengirimkan penawaran harga resmi beserta mockup digital untuk persetujuan Anda.",
    output: "Penawaran resmi & mockup siap produksi",
  },
  {
    number: "04",
    title: "Pembayaran DP & Opsi Sampel Fisik",
    description:
      "Produksi dimulai setelah DP 50% diterima (atau sampel fisik disetujui untuk pesanan besar di atas 100 pcs). Kami memberikan laporan progres saat tahap potong, aplikasi logo, dan jahit.",
    output: "SPK aktif & update progres berkala",
  },
  {
    number: "05",
    title: "QC 3 Tahap, Pelunasan & Pengiriman",
    description:
      "Seluruh barang melewati pengecekan ukuran, kerapian jahitan, kebersihan benang, dan setrika uap. Setelah foto hasil akhir disetujui dan pelunasan selesai, paket dikirim ke alamat Anda.",
    output: "Barang terkemas rapi + nomor resi",
  },
];

const LEAD_TIMES = [
  {
    category: "Kaos Sablon & Totebag Kanvas",
    moq: "24 – 50 pcs",
    regular: "7 – 10 hari kerja",
    express: "4 – 6 hari kerja (+15%)",
  },
  {
    category: "Polo Shirt Bordir Lacoste",
    moq: "24 pcs",
    regular: "8 – 12 hari kerja",
    express: "5 – 7 hari kerja (+15%)",
  },
  {
    category: "Kemeja PDH, Rompi & Wearpack",
    moq: "20 – 24 pcs",
    regular: "10 – 16 hari kerja",
    express: "7 – 9 hari kerja (+15%)",
  },
  {
    category: "Jaket Bomber & Hoodie Fleece",
    moq: "20 – 24 pcs",
    regular: "12 – 18 hari kerja",
    express: "8 – 11 hari kerja (+15%)",
  },
];

const POLICIES = [
  {
    icon: CheckCircleIcon,
    title: "Ketentuan DP & Pelunasan",
    points: [
      "DP minimal 50% sebelum pemotongan kain dan pembuatan film/matras bordir.",
      "Pelunasan 50% dilakukan setelah foto/video QC akhir dikonfirmasi dan sebelum pengiriman.",
      "Tidak ada pembayaran otomatis di website; rekening resmi hanya dikirim melalui WhatsApp admin.",
    ],
  },
  {
    icon: ClockIcon,
    title: "Ketentuan Sampel Produksi",
    points: [
      "Mockup digital (layout posisi logo & warna) diberikan gratis setelah brief jelas.",
      "Sampel fisik (1 pcs) tersedia opsional dengan biaya sampel yang memotong nilai total jika order dilanjutkan.",
      "Waktu pengerjaan sampel fisik sekitar 3–5 hari kerja di luar jadwal produksi massal.",
    ],
  },
  {
    icon: ShieldCheckIcon,
    title: "QC & Garansi Produksi",
    points: [
      "Pemeriksaan 3 tahap: hasil potong/pola, kualitas sablon/bordir, dan finishing jahit/kemas.",
      "Garansi perbaikan atau penggantian jika terdapat cacat jahitan, salah cetak desain yang sudah di-acc, atau salah ukuran.",
      "Klaim garansi dilayani maksimal 7 hari kalender sejak barang diterima dengan video unboxing.",
    ],
  },
];

const FAQ_ITEMS = [
  {
    question: "Apakah bisa pesan di bawah MOQ standar?",
    answer:
      "Bisa didiskusikan via WhatsApp. Untuk pesanan di bawah MOQ standar (misalnya 12–18 pcs), harga satuan biasanya menyesuaikan karena biaya setup pola, bordir, atau screen sablon dibagi lebih sedikit.",
  },
  {
    question: "Apakah dalam 1 pesanan bisa campur ukuran (mix size)?",
    answer:
      "Bisa. Anda bebas menggabungkan ukuran S, M, L, XL hingga ukuran jumbo (XXL–4XL) dalam satu batch produksi. Biasanya ukuran 3XL ke atas dikenakan penyesuaian kain tipis yang akan kami info jelas di penawaran.",
  },
  {
    question: "Bagaimana jika saya belum punya desain mockup?",
    answer:
      "Cukup kirimkan file logo (PNG transparan, PDF, AI, atau CDR) beserta sketsa kasar/referensi warna ke WhatsApp. Tim kami bantu susun mockup digital posisi logo sebelum produksi berjalan.",
  },
  {
    question: "Apakah melayani pengiriman ke luar kota / luar pulau?",
    answer:
      "Ya. Kami mengirim ke seluruh Indonesia menggunakan ekspedisi cargo ekonomis (JNE Trucking, J&T Cargo, Indah Cargo, atau armada sesuai preferensi perusahaan/instansi Anda).",
  },
  {
    question:
      "Kenapa website ini tidak memiliki keranjang checkout & pembayaran?",
    answer:
      "Pesanan konveksi custom membutuhkan verifikasi ketersediaan warna kain, kerumitan logo, distribusi ukuran, dan target deadline agar tidak terjadi salah produksi. Sistem Daftar Inquiry memudahkan Anda merangkum semua kebutuhan lalu bernegosiasi langsung dengan tim produksi kami.",
  },
];

export default function CaraOrderPage() {
  const waUrl = buildWhatsAppLink(
    "Halo KaryaJahit Konveksi, saya ingin bertanya lebih lanjut mengenai alur order custom dan ketersediaan jadwal produksi."
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Panduan Pemesanan
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Alur Order Custom, Estimasi &amp; Ketentuan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Proses pemesanan di KaryaJahit Konveksi dirancang sederhana dan
          transparan. Seluruh detail bahan, desain, dan jadwal dikunci sebelum
          produksi dimulai.
        </p>
      </div>

      {/* 5 Langkah Order */}
      <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
        {ORDER_STEPS.map((step) => (
          <article
            key={step.number}
            className="flex flex-col rounded-2xl border border-border bg-card p-5"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-mono text-xs font-bold text-accent-foreground">
              {step.number}
            </span>
            <h2 className="mt-4 text-sm font-bold leading-snug text-card-foreground">
              {step.title}
            </h2>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
              {step.description}
            </p>
            <div className="mt-4 border-t border-border pt-3">
              <p className="text-[11px] font-medium text-primary">
                Hasil: {step.output}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* Tabel Estimasi Produksi */}
      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Estimasi Waktu Produksi per Kategori
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Waktu kerja dihitung sejak persetujuan mockup final dan pembayaran DP
          diterima (tidak termasuk hari Minggu/libur nasional).
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="bg-secondary text-xs uppercase tracking-wide text-secondary-foreground">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Kategori Produk</th>
                <th className="px-5 py-3.5 font-semibold">MOQ Standar</th>
                <th className="px-5 py-3.5 font-semibold">Produksi Reguler</th>
                <th className="px-5 py-3.5 font-semibold">Opsi Ekspres</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {LEAD_TIMES.map((row) => (
                <tr key={row.category} className="hover:bg-secondary/30">
                  <td className="px-5 py-3.5 font-semibold text-foreground">
                    {row.category}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">
                    {row.moq}
                  </td>
                  <td className="px-5 py-3.5 text-foreground">{row.regular}</td>
                  <td className="px-5 py-3.5 font-medium text-primary">
                    {row.express}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Kebijakan DP, Sampel, Garansi */}
      <section className="mt-14 grid gap-6 lg:grid-cols-3">
        {POLICIES.map((policy) => {
          const Icon = policy.icon;
          return (
            <div
              key={policy.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-bold text-card-foreground">
                {policy.title}
              </h2>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {policy.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      {/* FAQ */}
      <section className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            FAQ
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Belum menemukan jawaban yang Anda cari? Admin produksi siap membantu
            diskusi bahan dan kebutuhan desain melalui WhatsApp.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <WaOrderButton
              href={waUrl}
              label="Tanya Admin via WhatsApp"
              size="md"
              fullWidth
            />
            <Link
              href="/estimasi"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <CalculatorIcon className="h-4 w-4" />
              <span>Hitung Estimasi Biaya</span>
            </Link>
            <Link
              href="/katalog"
              className="inline-flex items-center justify-center gap-1.5 pt-2 text-xs font-semibold text-primary hover:underline"
            >
              <span>Kembali ke Katalog Produk</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </main>
  );
}
