import { RphTemplateId, RphTemplateInfo } from "../types";

export const rphTemplates: RphTemplateInfo[] = [
  {
    id: "kpm_standard",
    name: "Standard KPM (Jadual Rasmi)",
    badge: "Format Rasmi KPM",
    description: "Format rasmi jadual KPM berstruktur penuh dengan garisan jadual klasik. Sesuai untuk serahan rasmi Pentadbir, PPD, dan JPN.",
    features: [
      "Borang Jadual Klasik KPM",
      "Sempadan Hitam Kemas",
      "Lajur Aktiviti PdP Terperinci",
      "Standard Penilaian PPD/JPN"
    ],
    previewBg: "bg-slate-50 border-slate-900",
    recommendedFor: "Penyemakan Rasmi Pengetua/Guru Besar & Nazir"
  },
  {
    id: "modern_card",
    name: "Moden Kad (Gaya Kontemporari)",
    badge: "Moden & Visual",
    description: "Reka bentuk berasaskan kad moden dengan warna pastel hijau Zamrud, lencana tajuk dan pemisah langkah PdP yang visual.",
    features: [
      "Header Berwarna Soft Emerald",
      "Kad Komponen Kemas & Visual",
      "Lencana PAK21 & KBAT Terang",
      "Timeline Langkah PdP Interaktif"
    ],
    previewBg: "bg-emerald-50 border-emerald-800",
    recommendedFor: "Gaya Pengajaran Moden & Kemas"
  },
  {
    id: "compact_minimal",
    name: "Minimalis Kompak (1 Muka Surat)",
    badge: "Kompak 1 Muka",
    description: "Susun atur padat dan efisien disasarkan muat dalam 1 muka surat A4 untuk penjimatan pencetakan dan fail fizikal.",
    features: [
      "Format Padat A4 (1 Muka Surat)",
      "Susunan Grid 2 Lajur Ringkas",
      "Font Efisien & Mudah Dibaca",
      "Penjimatan Kertas Cetakan"
    ],
    previewBg: "bg-[#f8fafc] border-slate-700",
    recommendedFor: "Pencetakan Ringkas & Fail Ringkasan"
  },
  {
    id: "islamic_premium",
    name: "Premium Islamik (Bingkai & Jawi)",
    badge: "Premium Islamik",
    description: "Reka bentuk Islamik eksklusif dengan bingkai sempadan, header kaligrafi Jawi terserlah, dan sentuhan warna Hijau Zamrud Emas.",
    features: [
      "Header Kaligrafi Jawi Elegat",
      "Bingkai Sempadan Berganda",
      "Lencana Highlight PAK21/KBAT",
      "Aksen Emas & Hijau Zamrud"
    ],
    previewBg: "bg-amber-50/60 border-emerald-900",
    recommendedFor: "Fail Rekod Mengajar Islamik Eksklusif"
  }
];
