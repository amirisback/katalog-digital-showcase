import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KaryaJahit Konveksi",
    short_name: "KaryaJahit",
    description:
      "Katalog digital konveksi seragam kerja, kaos sablon, jaket komunitas, dan totebag custom dengan estimasi harga grosir dan order langsung via WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#c2410c",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
