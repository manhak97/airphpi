import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable large payloads for base64 file uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Data file path for persistence
const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Default state structure
interface DBState {
  profile: {
    nama_guru: string;
    nama_sekolah: string;
    kod_sekolah: string;
    mata_pelajaran: string;
    tahun_akademik: string;
    logo_sekolah: string;
  };
  schedules: Array<{
    id: string;
    tingkatan: number;
    kelas: string;
    hari: string;
    masa_mula: string;
    masa_tamat: string;
    jam_seminggu: number;
  }>;
  rptEntries: Array<{
    id: string;
    minggu: string;
    tarikh: string;
    tingkatan: number;
    bidang: string;
    tajuk_jawi: string;
    tajuk_rumi: string;
    standard_kandungan: string;
    standard_pembelajaran: string;
    confirmed?: boolean;
  }>;
  rphs: Array<any>;
}

const DEFAULT_STATE: DBState = {
  profile: {
    nama_guru: "Ahmad Bin Ibrahim",
    nama_sekolah: "SMK Tun Hussein Onn",
    kod_sekolah: "AEA1234",
    mata_pelajaran: "Pendidikan Islam",
    tahun_akademik: "2026/2027",
    logo_sekolah: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&h=100&fit=crop&q=80",
  },
  schedules: [
    {
      id: "sch-1",
      tingkatan: 4,
      kelas: "4 Al-Farabi",
      hari: "Ahad",
      masa_mula: "08:00",
      masa_tamat: "09:00",
      jam_seminggu: 1,
    },
    {
      id: "sch-2",
      tingkatan: 4,
      kelas: "4 Al-Farabi",
      hari: "Selasa",
      masa_mula: "10:30",
      masa_tamat: "11:30",
      jam_seminggu: 1,
    }
  ],
  rptEntries: [],
  rphs: []
};

// Load helper
function loadDB(): DBState {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading db file, falling back to defaults", err);
  }
  return { ...DEFAULT_STATE };
}

// Save helper
function saveDB(data: DBState) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing db file", err);
  }
}

// Initialize Gemini SDK with telemetry header
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// API Endpoints

// 1. Get entire db state
app.get("/api/db", (req, res) => {
  res.json(loadDB());
});

// 2. Save entire db state or partials
app.post("/api/db", (req, res) => {
  const currentState = loadDB();
  const newState = { ...currentState, ...req.body };
  saveDB(newState);
  res.json({ status: "success", data: newState });
});

// 3. Reset to defaults
app.post("/api/db/reset", (req, res) => {
  saveDB(DEFAULT_STATE);
  res.json({ status: "success", data: DEFAULT_STATE });
});

// 4. Analyze RPT Document using Gemini (OCR + Jawi-to-Rumi translation + Structure Extraction)
app.post("/api/analyze-rpt", async (req, res) => {
  try {
    const { fileBase64, fileName, mimeType, tingkatan } = req.body;

    if (!ai) {
      return res.status(500).json({
        error: "Gemini API Key tidak dikonfigurasi. Sila masukkan API Key di Settings > Secrets.",
      });
    }

    if (!fileBase64 || !mimeType) {
      return res.status(400).json({ error: "Fail base64 dan jenis mime diperlukan." });
    }

    console.log(`Menganalisis RPT file: ${fileName}, Type: ${mimeType}, Tingkatan: ${tingkatan}`);

    const systemPrompt = `Anda adalah Pakar Kurikulum Pendidikan Islam KSSM Malaysia dan pakar penukar tulisan Jawi kepada Rumi.
Tugas anda adalah membaca dokumen RPT Pendidikan Islam (Tingkatan ${tingkatan}) yang dimuat naik dalam format PDF, Word, Excel, atau gambar.

Dokumen ini mungkin mengandungi tulisan Jawi, terutamanya pada lajur Bidang dan Tajuk (contoh: ڤنديديقن اسلام -> Pendidikan Islam, القرآن -> Al-Quran, عقيدة -> Akidah, سيره -> Sirah).

Lakukan langkah berikut:
1. Jalankan OCR dan baca keseluruhan dokumen tersebut (termasuk Jawi).
2. Ekstrak jadual Rancangan Pengajaran Tahunan (RPT) mengikut lajur: Minggu, Tarikh, Bidang, Tajuk (dalam tulisan Jawi), Tajuk (dalam Rumi), Standard Kandungan, dan Standard Pembelajaran.
3. Tukar tulisan Jawi ke tulisan Rumi secara dalaman dengan mengekalkan maksud dan istilah asal Pendidikan Islam KSSM.
4. Strukturkan data ke dalam format JSON Array. Setiap rekod mestilah mengikut schema ini:
{
  "minggu": "Contoh: Minggu 1",
  "tarikh": "Contoh: 10/03/2026 - 14/03/2026",
  "tingkatan": ${tingkatan},
  "bidang": "Pilih salah satu sahaja: 'Al-Quran' | 'Hadis' | 'Akidah' | 'Fiqah' | 'Sirah' | 'Akhlak Islamiah'",
  "tajuk_jawi": "Tajuk asal dalam tulisan Jawi (jika tiada dalam dokumen, biarkan kosong)",
  "tajuk_rumi": "Terjemahan rumi / tajuk dalam Rumi dari dokumen",
  "standard_kandungan": "Standard Kandungan penuh dari DSKP",
  "standard_pembelajaran": "Standard Pembelajaran yang dipelajari (boleh digabungkan jika banyak)"
}

Wajib pastikan tiada rekaan Standard Kandungan atau Standard Pembelajaran yang lari dari DSKP rasmi Pendidikan Islam KSSM Malaysia. Jika dokumen mengandungi tajuk yang disingkatkan, sila padankan dengan bidang kurikulum Pendidikan Islam yang betul.`;

    const userPrompt = `Sila analisis fail RPT Pendidikan Islam Tingkatan ${tingkatan} ini dan ekstrak jadual mengikut struktur mingguan. Kembalikan data dalam bentuk JSON array yang bersih.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        {
          inlineData: {
            data: fileBase64,
            mimeType: mimeType,
          },
        },
        {
          text: `${systemPrompt}\n\n${userPrompt}`,
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              minggu: { type: Type.STRING },
              tarikh: { type: Type.STRING },
              tingkatan: { type: Type.INTEGER },
              bidang: { type: Type.STRING },
              tajuk_jawi: { type: Type.STRING },
              tajuk_rumi: { type: Type.STRING },
              standard_kandungan: { type: Type.STRING },
              standard_pembelajaran: { type: Type.STRING }
            },
            required: [
              "minggu",
              "tarikh",
              "tingkatan",
              "bidang",
              "tajuk_jawi",
              "tajuk_rumi",
              "standard_kandungan",
              "standard_pembelajaran"
            ]
          }
        }
      },
    });

    const responseText = response.text || "[]";
    console.log("Gemini RPT Analysis Response received");
    
    let parsedData;
    try {
      parsedData = JSON.parse(responseText);
    } catch (e) {
      console.error("Failed to parse Gemini output as JSON", responseText);
      // Fallback clean regex extraction if JSON was wrapped in markdown
      const jsonMatch = responseText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        parsedData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Format respon tidak valid");
      }
    }

    res.json({ status: "success", data: parsedData });
  } catch (error: any) {
    console.error("RPT analysis error:", error);
    res.status(500).json({ error: error.message || "Gagal menganalisis fail RPT." });
  }
});

// Helper to parse duration minutes from time string (e.g. "08:00 - 09:30")
function parseDurationMinutes(masaStr: string): number {
  if (!masaStr) return 60;
  const parts = masaStr.split("-").map(p => p.trim());
  if (parts.length < 2) return 60;

  const parseTime = (tStr: string) => {
    const match = tStr.match(/(\d{1,2})[:.](\d{2})/);
    if (!match) return null;
    const h = parseInt(match[1], 10);
    const m = parseInt(match[2], 10);
    return h * 60 + m;
  };

  const start = parseTime(parts[0]);
  const end = parseTime(parts[1]);
  if (start === null || end === null || end <= start) {
    return 60;
  }

  const diff = end - start;
  if (diff <= 0 || diff > 360) return 60;
  return diff;
}

function getTimeBreakdown(masaStr: string) {
  const total = parseDurationMinutes(masaStr);

  if (total <= 30) {
    return {
      set_induksi: 5,
      langkah_1: 10,
      langkah_2: 10,
      langkah_3: 0,
      penutup: 5,
      totalMinutes: total
    };
  } else if (total <= 45) {
    return {
      set_induksi: 5,
      langkah_1: 15,
      langkah_2: 15,
      langkah_3: 5,
      penutup: 5,
      totalMinutes: total
    };
  } else if (total <= 60) {
    return {
      set_induksi: 5,
      langkah_1: 15,
      langkah_2: 20,
      langkah_3: 15,
      penutup: 5,
      totalMinutes: total
    };
  } else if (total <= 90) {
    return {
      set_induksi: 10,
      langkah_1: 25,
      langkah_2: 30,
      langkah_3: 15,
      penutup: 10,
      totalMinutes: total
    };
  } else if (total <= 120) {
    return {
      set_induksi: 10,
      langkah_1: 35,
      langkah_2: 40,
      langkah_3: 25,
      penutup: 10,
      totalMinutes: total
    };
  } else {
    const induksi = 10;
    const penutup = 10;
    const rem = Math.max(0, total - induksi - penutup);
    const l1 = Math.round(rem * 0.35);
    const l2 = Math.round(rem * 0.40);
    const l3 = rem - l1 - l2;
    return {
      set_induksi: induksi,
      langkah_1: l1,
      langkah_2: l2,
      langkah_3: Math.max(0, l3),
      penutup: penutup,
      totalMinutes: total
    };
  }
}

// 5. Generate Individual RPH using Gemini (or Bulk logic)
app.post("/api/generate-rph", async (req, res) => {
  try {
    const { teacherProfile, scheduleSlot, rptEntry, dskpDetails } = req.body;

    if (!ai) {
      return res.status(500).json({
        error: "Gemini API Key tidak dikonfigurasi. Sila masukkan API Key di Settings > Secrets.",
      });
    }

    const masaString = `${scheduleSlot.masa_mula} - ${scheduleSlot.masa_tamat}`;
    const totalMinutes = parseDurationMinutes(masaString);
    const breakdown = getTimeBreakdown(masaString);

    const prompt = `Anda adalah Pakar Pendidikan Islam KSSM Sekolah Menengah Malaysia.
Sila jana satu draf Rancangan Pengajaran Harian (RPH) Pendidikan Islam yang lengkap, profesional, dan mengikut format rasmi Kementerian Pendidikan Malaysia (KPM).

Maklumat Input:
- Nama Guru: ${teacherProfile.nama_guru}
- Sekolah: ${teacherProfile.nama_sekolah} (Kod: ${teacherProfile.kod_sekolah})
- Akademik: ${teacherProfile.tahun_akademik}
- Subjek: ${teacherProfile.mata_pelajaran}
- Tingkatan: ${rptEntry.tingkatan}
- Kelas: ${scheduleSlot.kelas}
- Hari: ${scheduleSlot.hari}
- Masa Kelas / Durasi: ${masaString} (${totalMinutes} Minit)
- Minggu: ${rptEntry.minggu}
- Tarikh: ${rptEntry.tarikh}
- Bidang: ${rptEntry.bidang}
- Tajuk: ${rptEntry.tajuk_rumi} (${rptEntry.tajuk_jawi || ''})
- Standard Kandungan: ${rptEntry.standard_kandungan || dskpDetails?.standard_kandungan || 'Mengikut sukatan'}
- Standard Pembelajaran: ${rptEntry.standard_pembelajaran || (dskpDetails?.standard_pembelajaran ? dskpDetails.standard_pembelajaran.join(", ") : 'Mengikut sukatan')}
- Cadangan Aktiviti RPT: ${rptEntry.cadangan_aktiviti || 'Tiada'}
- Amali RPT: ${rptEntry.amali || 'Tiada'}
- EMK & Elemen Perpaduan RPT: ${rptEntry.emk_perpaduan || 'Tiada'}

Sila jana kandungan RPH lengkap dengan kriteria berikut:
1. Objektif Pembelajaran: Tulis sekurang-kurangnya 2-3 objektif spesifik dan boleh diukur (Murid dapat...) mengikut Standard Pembelajaran.
2. Kriteria Kejayaan: Langkah-langkah kecil untuk murid mengukur kejayaan mereka sendiri hari ini.
3. Pengetahuan Sedia Ada: Apakah maklumat yang murid sudah tahu sebelum kelas (contoh: Murid pernah mendengar tajuk ini / sudah boleh membaca potongan ayat).
4. Aktiviti Pembelajaran & Pemudahcaraan (PdP) DILAKSANAKAN DALAM TEMPOH KELAS ${totalMinutes} MINIT. Sila sesuaikan jumlah & kedalaman aktiviti mengikut agihan masa berikut (Total ${totalMinutes} minit):
   - Set Induksi (${breakdown.set_induksi} minit)
   - Langkah 1 (${breakdown.langkah_1} minit)
   - Langkah 2 (${breakdown.langkah_2} minit)
   ${breakdown.langkah_3 > 0 ? `- Langkah 3 (${breakdown.langkah_3} minit)` : '- Langkah 3 (Diintegrasikan/Pengukuhan)'}
   - Penutup (${breakdown.penutup} minit)
   * Integrasikan dan perincikan "Cadangan Aktiviti RPT" dan "Amali RPT" yang dibekalkan ke dalam Langkah 1, 2 atau 3 di atas untuk memastikan keselarasan penuh kurikulum mengikut tempoh ${totalMinutes} minit ini.
5. Bahan Bantu Mengajar (BBM): Senaraikan bahan yang sesuai (contoh: Buku teks, slaid PowerPoint, kad imbasan, lcd projector, kertas mahjong, lembaran kerja).
6. Kaedah PdP: Contoh: Perbincangan, Talaqqi Musyafahah, Sumbangsaran, Simulasi, Berkumpulan.
7. Amalan Pembelajaran Abad Ke-21 (PAK21) yang digunakan (contoh: Think-Pair-Share, Gallery Walk, Round Robin).
8. Kemahiran Berfikir Aras Tinggi (KBAT): Nyatakan soalan KBAT atau aktiviti KBAT yang diuji.
9. Elemen Merentas Kurikulum (EMK): Mengandungi EMK asal daripada "EMK & Elemen Perpaduan RPT" berserta tambahan nilai murni atau bahasa yang sesuai.
10. Pentaksiran: Kaedah pentaksiran (Kuiz, Lembaran Kerja, Pemerhatian, Lisan).
11. Nilai Murni yang dipupuk (contoh: Bertanggungjawab, Khusyuk, Kasih sayang, Kerjasama, Hormat-menghormati).
12. Refleksi Guru (Disediakan ruangan kosong untuk diisi bilangan murid yang mencapai objektif, contoh: "___ / ___ orang murid dapat menguasai objektif pembelajaran dan diberikan latihan pengayaan. manakala ___ orang diberikan bimbingan.").

Sila kembalikan output RPH dalam format JSON yang bersih mengikut skema berikut:
{
  "objektif_pembelajaran": ["Murid dapat...", "Murid dapat..."],
  "kriteria_kejayaan": ["..."],
  "pengetahuan_sedia_ada": "...",
  "aktiviti_pdp": {
    "set_induksi": "...",
    "langkah_1": "...",
    "langkah_2": "...",
    "langkah_3": "...",
    "penutup": "..."
  },
  "bbm": ["..."],
  "kaedah_pdp": ["..."],
  "pak21": ["..."],
  "kbat": ["..."],
  "emk": ["..."],
  "pentaksiran": ["..."],
  "nilai_murni": ["..."],
  "refleksi": "___ daripada ___ murid dapat mencapai objektif pembelajaran..."
}`;

    console.log(`Generating RPH for: ${rptEntry.tajuk_rumi} - Week: ${rptEntry.minggu}`);

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            objektif_pembelajaran: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai objektif pembelajaran (contoh: 'Murid dapat...'). Minimum 2-3 objektif."
            },
            kriteria_kejayaan: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Langkah-langkah kecil untuk mengukur kejayaan murid."
            },
            pengetahuan_sedia_ada: {
              type: Type.STRING,
              description: "Maklumat yang murid sedia ketahui sebelum kelas bermula."
            },
            aktiviti_pdp: {
              type: Type.OBJECT,
              properties: {
                set_induksi: { type: Type.STRING, description: "Penerangan set induksi (5 minit)." },
                langkah_1: { type: Type.STRING, description: "Penerangan langkah 1 (15 minit), huraikan amalan/amali PdP." },
                langkah_2: { type: Type.STRING, description: "Penerangan langkah 2 (20 minit), huraikan tugasan murid." },
                langkah_3: { type: Type.STRING, description: "Penerangan langkah 3 (15 minit), huraikan pembentangan/aktiviti." },
                penutup: { type: Type.STRING, description: "Penerangan penutup kelas (5 minit)." }
              },
              required: ["set_induksi", "langkah_1", "langkah_2", "langkah_3", "penutup"]
            },
            bbm: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai Bahan Bantu Mengajar."
            },
            kaedah_pdp: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai kaedah PdP."
            },
            pak21: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai amalan PAK21."
            },
            kbat: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai soalan/aktiviti KBAT."
            },
            emk: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai Elemen Merentas Kurikulum (EMK)."
            },
            pentaksiran: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai kaedah pentaksiran."
            },
            nilai_murni: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Senarai nilai murni."
            },
            refleksi: {
              type: Type.STRING,
              description: "Templat refleksi (contoh: '___ daripada ___ murid dapat menguasai objektif...')."
            }
          },
          required: [
            "objektif_pembelajaran",
            "kriteria_kejayaan",
            "pengetahuan_sedia_ada",
            "aktiviti_pdp",
            "bbm",
            "kaedah_pdp",
            "pak21",
            "kbat",
            "emk",
            "pentaksiran",
            "nilai_murni",
            "refleksi"
          ]
        }
      },
    });

    const responseText = response.text || "{}";
    let parsedRPH;
    try {
      parsedRPH = JSON.parse(responseText);
    } catch (e) {
      console.error("Failed to parse RPH JSON response from Gemini:", responseText);
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedRPH = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Gagal menjana format RPH JSON yang sah.");
      }
    }

    // Combine with input metadata to form a complete RPH document
    const finalRPH = {
      id: `rph-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      rptId: rptEntry.id,
      minggu: rptEntry.minggu,
      tarikh: rptEntry.tarikh,
      hari: scheduleSlot.hari,
      masa: `${scheduleSlot.masa_mula} - ${scheduleSlot.masa_tamat}`,
      tingkatan: rptEntry.tingkatan,
      kelas: scheduleSlot.kelas,
      bidang: rptEntry.bidang,
      tajuk: rptEntry.tajuk_rumi,
      tajuk_jawi: rptEntry.tajuk_jawi || "",
      standard_kandungan: rptEntry.standard_kandungan || dskpDetails?.standard_kandungan || "",
      standard_pembelajaran: rptEntry.standard_pembelajaran || (dskpDetails?.standard_pembelajaran ? dskpDetails.standard_pembelajaran.join(", ") : ""),
      ...parsedRPH
    };

    res.json({ status: "success", rph: finalRPH });
  } catch (error: any) {
    console.error("RPH generation error:", error);
    res.status(500).json({ error: error.message || "Gagal menjana RPH." });
  }
});

// Serve frontend build static assets in production
if (process.env.NODE_ENV === "production") {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
} else {
  // Vite Dev Server middleware
  (async () => {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  })();
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AI RPH Pendidikan Islam KSSM backend running on port ${PORT}`);
});
