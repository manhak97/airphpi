export type RphTemplateId = 'kpm_standard' | 'modern_card' | 'compact_minimal' | 'islamic_premium';

export interface RphTemplateInfo {
  id: RphTemplateId;
  name: string;
  badge: string;
  description: string;
  features: string[];
  previewBg: string;
  recommendedFor: string;
}

export interface TeacherProfileType {
  nama_guru: string;
  nama_sekolah: string;
  kod_sekolah: string;
  mata_pelajaran: string;
  tahun_akademik: string;
  logo_sekolah: string;
}

export interface ScheduleSlot {
  id: string;
  tingkatan: number;
  kelas: string;
  hari: string;
  masa_mula: string;
  masa_tamat: string;
  jam_seminggu: number;
}

export interface RPTEntryType {
  id: string;
  minggu: string;
  tarikh: string;
  tingkatan: number;
  bidang: 'Al-Quran' | 'Hadis' | 'Akidah' | 'Fiqah' | 'Sirah' | 'Akhlak Islamiah';
  tajuk_jawi: string;
  tajuk_rumi: string;
  standard_kandungan: string;
  standard_pembelajaran: string;
  cadangan_aktiviti?: string;
  amali?: string;
  emk_perpaduan?: string;
  confirmed?: boolean;
}

export interface RPHType {
  id: string;
  rptId?: string;
  minggu: string;
  tarikh: string;
  hari: string;
  masa: string;
  tingkatan: number;
  kelas: string;
  bidang: string;
  tajuk: string;
  tajuk_jawi?: string;
  standard_kandungan: string;
  standard_pembelajaran: string;
  objektif_pembelajaran: string[];
  kriteria_kejayaan: string[];
  pengetahuan_sedia_ada: string;
  aktiviti_pdp: {
    set_induksi: string;
    langkah_1: string;
    langkah_2: string;
    langkah_3: string;
    penutup: string;
  };
  bbm: string[];
  kaedah_pdp: string[];
  pak21: string[];
  kbat: string[];
  emk: string[];
  pentaksiran: string[];
  nilai_murni: string[];
  refleksi: string;
}
