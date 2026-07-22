import React, { useState } from "react";
import { RPHType, TeacherProfileType, RphTemplateId } from "../types";
import { rphTemplates } from "../data/rphTemplates";
import { getTimeBreakdown } from "../utils/timeUtils";
import { 
  Search, FileText, Download, Printer, Copy, Edit2, Trash2, 
  Calendar, Clock, BookOpen, Check, X, Eye, 
  FileDown, Cloud, Loader2, CheckCircle, AlertTriangle, 
  Palette, LayoutGrid, CheckCircle2, Sparkles, ShieldCheck, Layers, Award
} from "lucide-react";
// @ts-ignore
import html2pdf from "html2pdf.js";
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  getGoogleAccessToken, 
  setGoogleAccessToken, 
  GoogleAuthProvider 
} from "../firebase";

interface Props {
  profile: TeacherProfileType;
  rphs: RPHType[];
  onSaveRphs: (rphs: RPHType[]) => void;
}

export default function RphViewer({ profile, rphs, onSaveRphs }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedForm, setSelectedForm] = useState<number | "all">("all");
  const [selectedRph, setSelectedRph] = useState<RPHType | null>(rphs.length > 0 ? rphs[0] : null);
  
  // Template State
  const [selectedTemplate, setSelectedTemplate] = useState<RphTemplateId>("kpm_standard");
  const [showTemplateModal, setShowTemplateModal] = useState(false);

  // Editing states for single RPH modal
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<RPHType | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Google Drive Integration States
  const [isDriveSaving, setIsDriveSaving] = useState(false);
  const [driveSuccessUrl, setDriveSuccessUrl] = useState<string | null>(null);
  const [driveError, setDriveError] = useState<string | null>(null);
  const [showDriveAuthModal, setShowDriveAuthModal] = useState(false);
  const [driveAuthLoading, setDriveAuthLoading] = useState(false);

  const activeTemplateInfo = rphTemplates.find(t => t.id === selectedTemplate) || rphTemplates[0];

  // Connect/Authorize Google Drive
  const handleConnectDrive = async () => {
    setDriveAuthLoading(true);
    setDriveError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        setGoogleAccessToken(credential.accessToken);
        setShowDriveAuthModal(false);
        if (selectedRph) {
          await saveToGoogleDrive(selectedRph, credential.accessToken);
        }
      } else {
        throw new Error("Gagal memperoleh token akses Google Drive.");
      }
    } catch (err: any) {
      console.error("Gagal menghubungkan Google Drive:", err);
      let errMsg = "Ralat ketika menyambung ke akaun Google.";
      if (err.code === "auth/popup-blocked") {
        errMsg = "Popup disekat oleh pelayar anda. Sila benarkan popup untuk menyambung Google Drive.";
      } else if (err.code === "auth/popup-closed-by-user") {
        errMsg = "Penyambungan dibatalkan.";
      }
      setDriveError(errMsg);
    } finally {
      setDriveAuthLoading(false);
    }
  };

  // Helper to construct a clean, self-contained DOM node for high-fidelity PDF export
  const createCleanPdfElement = (item: RPHType, templateId: RphTemplateId): HTMLElement => {
    const bd = getTimeBreakdown(item.masa || "");
    const container = document.createElement("div");
    container.style.width = "750px";
    container.style.padding = "24px";
    container.style.backgroundColor = "#ffffff";
    container.style.color = "#0f172a";
    container.style.fontFamily = "'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
    container.style.boxSizing = "border-box";
    container.style.fontSize = "12px";
    container.style.lineHeight = "1.5";

    let contentHtml = "";

    if (templateId === "kpm_standard") {
      contentHtml = `
        <div style="border-bottom: 3px solid #0f172a; padding-bottom: 12px; margin-bottom: 16px;">
          <span style="background-color: #0f172a; color: #ffffff; padding: 3px 8px; font-weight: 800; font-size: 10px; border-radius: 4px; text-transform: uppercase;">
            FORMAT STANDARD KPM
          </span>
          <h1 style="font-size: 20px; font-weight: 900; color: #0f172a; margin: 8px 0 2px 0; text-transform: uppercase;">Rancangan Pengajaran Harian (RPH)</h1>
          <p style="font-size: 12px; font-weight: 800; color: #065f46; margin: 0; text-transform: uppercase;">${profile.mata_pelajaran || 'PENDIDIKAN ISLAM'}</p>
          <p style="font-size: 11px; font-weight: 700; color: #475569; margin: 2px 0 0 0;">${profile.nama_sekolah} (${profile.kod_sekolah})</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 11px; background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px;">
          <tr>
            <td style="padding: 6px 10px; border: 1px solid #cbd5e1; width: 50%;"><strong>NAMA GURU:</strong> ${profile.nama_guru}</td>
            <td style="padding: 6px 10px; border: 1px solid #cbd5e1; width: 50%;"><strong>MINGGU & SESI:</strong> ${item.minggu} | ${profile.tahun_akademik || '2025/2026'}</td>
          </tr>
          <tr>
            <td style="padding: 6px 10px; border: 1px solid #cbd5e1;"><strong>TINGKATAN & KELAS:</strong> Tingkatan ${item.tingkatan} (${item.kelas})</td>
            <td style="padding: 6px 10px; border: 1px solid #cbd5e1;"><strong>TARIKH & HARI:</strong> ${item.tarikh} (${item.hari})</td>
          </tr>
          <tr>
            <td style="padding: 6px 10px; border: 1px solid #cbd5e1;" colspan="2"><strong>MASA:</strong> ${item.masa}</td>
          </tr>
        </table>

        <table style="width: 100%; border-collapse: collapse; font-size: 11px; border: 1px solid #0f172a;">
          <tr style="background-color: #f1f5f9;">
            <td style="padding: 8px; border: 1px solid #0f172a; width: 28%; font-weight: 800; color: #0f172a;">BIDANG & TAJUK</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">
              <strong>${item.bidang}</strong> - ${item.tajuk}
              ${item.tajuk_jawi ? `<div style="font-size: 16px; font-family: 'Amiri', 'Traditional Arabic', serif; text-align: right; margin-top: 4px; color: #065f46;">${item.tajuk_jawi}</div>` : ''}
            </td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">STANDARD KANDUNGAN</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.standard_kandungan}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">STANDARD PEMBELAJARAN</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.standard_pembelajaran}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">OBJEKTIF PEMBELAJARAN</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">
              <ul style="margin: 0; padding-left: 18px;">
                ${item.objektif_pembelajaran.map(o => `<li style="margin-bottom: 2px;">${o}</li>`).join('')}
              </ul>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">KRITERIA KEJAYAAN</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">
              <ul style="margin: 0; padding-left: 18px;">
                ${item.kriteria_kejayaan.map(k => `<li style="margin-bottom: 2px;">${k}</li>`).join('')}
              </ul>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">PENGETAHUAN SEDIA ADA</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.pengetahuan_sedia_ada}</td>
          </tr>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <td colspan="2" style="padding: 8px; text-align: center; font-weight: 900; font-size: 12px; text-transform: uppercase; border: 1px solid #0f172a;">
              AKTIVITI PENGAJARAN & PEMUDAHCARAAN (PdP)
            </td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #065f46;">SET INDUKSI (${bd.set_induksi} MIN)</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.aktiviti_pdp.set_induksi}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #065f46;">LANGKAH 1 (${bd.langkah_1} MIN)</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.aktiviti_pdp.langkah_1}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #065f46;">LANGKAH 2 (${bd.langkah_2} MIN)</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.aktiviti_pdp.langkah_2}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #065f46;">LANGKAH 3 (${bd.langkah_3} MIN)</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.aktiviti_pdp.langkah_3}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #065f46;">PENUTUP (${bd.penutup} MIN)</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.aktiviti_pdp.penutup}</td>
          </tr>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <td colspan="2" style="padding: 8px; text-align: center; font-weight: 900; font-size: 12px; text-transform: uppercase; border: 1px solid #0f172a;">
              ELEMEN SOKONGAN & REFLEKSI GURU
            </td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">BBM</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.bbm.join(', ')}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">KAEDAH PdP & PAK21</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">Kaedah: ${item.kaedah_pdp.join(', ')} <br/> PAK21: ${item.pak21.join(', ')}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">KBAT / EMK / PBD</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">KBAT: ${item.kbat.join(', ')} | EMK: ${item.emk.join(', ')} | PBD: ${item.pentaksiran.join(', ')}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #0f172a;">NILAI MURNI</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #0f172a;">${item.nilai_murni.join(', ')}</td>
          </tr>
          <tr style="background-color: #fef3c7;">
            <td style="padding: 8px; border: 1px solid #0f172a; font-weight: 800; color: #92400e;">REFLEKSI GURU</td>
            <td style="padding: 8px; border: 1px solid #0f172a; color: #78350f; font-weight: 700;">${item.refleksi}</td>
          </tr>
        </table>
      `;
    } else if (templateId === "modern_card") {
      contentHtml = `
        <div style="background-color: #064e3b; color: #ffffff; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
          <span style="background-color: #10b981; color: #064e3b; padding: 2px 8px; font-weight: 900; font-size: 10px; border-radius: 4px; text-transform: uppercase;">
            FORMAT KARTU MODEN
          </span>
          <h1 style="font-size: 18px; font-weight: 900; margin: 8px 0 4px 0; text-transform: uppercase; color: #ffffff;">RANCANGAN PENGAJARAN HARIAN</h1>
          <p style="font-size: 11px; margin: 0; opacity: 0.9;">${profile.nama_guru} | ${profile.nama_sekolah} | Tingkatan ${item.tingkatan} (${item.kelas}) | ${item.tarikh} (${item.hari})</p>
        </div>

        <div style="border: 2px solid #10b981; border-radius: 8px; padding: 12px; margin-bottom: 14px; background-color: #f0fdf4;">
          <div style="font-weight: 900; color: #064e3b; font-size: 12px; border-bottom: 2px solid #10b981; padding-bottom: 4px; margin-bottom: 8px;">
            TAJUK & STANDARD KURIKULUM
          </div>
          <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-bottom: 6px;">
            ${item.bidang} - ${item.tajuk}
          </div>
          ${item.tajuk_jawi ? `<div style="font-size: 18px; font-family: 'Amiri', serif; color: #065f46; text-align: right; margin-bottom: 8px;">${item.tajuk_jawi}</div>` : ''}
          <div style="font-size: 11px; color: #334155; margin-bottom: 4px;"><strong>Standard Kandungan:</strong> ${item.standard_kandungan}</div>
          <div style="font-size: 11px; color: #334155; margin-bottom: 4px;"><strong>Standard Pembelajaran:</strong> ${item.standard_pembelajaran}</div>
          <div style="font-size: 11px; color: #334155; margin-bottom: 4px;"><strong>Objektif:</strong> ${item.objektif_pembelajaran.join('; ')}</div>
          <div style="font-size: 11px; color: #334155;"><strong>Kriteria Kejayaan:</strong> ${item.kriteria_kejayaan.join('; ')}</div>
        </div>

        <div style="border: 2px solid #0f172a; border-radius: 8px; padding: 12px; margin-bottom: 14px; background-color: #ffffff;">
          <div style="font-weight: 900; color: #0f172a; font-size: 12px; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin-bottom: 8px; text-transform: uppercase;">
            ALUR AKTIVITI PdP VISUAL
          </div>
          <div style="margin-bottom: 8px; padding: 6px 8px; background-color: #f8fafc; border-left: 4px solid #10b981; border-radius: 4px;">
            <strong style="color: #065f46; font-size: 11px; display: block;">SET INDUKSI (${bd.set_induksi} MIN)</strong>
            <span style="font-size: 11px; color: #1e293b;">${item.aktiviti_pdp.set_induksi}</span>
          </div>
          <div style="margin-bottom: 8px; padding: 6px 8px; background-color: #f8fafc; border-left: 4px solid #0284c7; border-radius: 4px;">
            <strong style="color: #0369a1; font-size: 11px; display: block;">LANGKAH 1 (${bd.langkah_1} MIN)</strong>
            <span style="font-size: 11px; color: #1e293b;">${item.aktiviti_pdp.langkah_1}</span>
          </div>
          <div style="margin-bottom: 8px; padding: 6px 8px; background-color: #f8fafc; border-left: 4px solid #7c3aed; border-radius: 4px;">
            <strong style="color: #6d28d9; font-size: 11px; display: block;">LANGKAH 2 (${bd.langkah_2} MIN)</strong>
            <span style="font-size: 11px; color: #1e293b;">${item.aktiviti_pdp.langkah_2}</span>
          </div>
          <div style="margin-bottom: 8px; padding: 6px 8px; background-color: #f8fafc; border-left: 4px solid #ea580c; border-radius: 4px;">
            <strong style="color: #c2410c; font-size: 11px; display: block;">LANGKAH 3 (${bd.langkah_3} MIN)</strong>
            <span style="font-size: 11px; color: #1e293b;">${item.aktiviti_pdp.langkah_3}</span>
          </div>
          <div style="padding: 6px 8px; background-color: #f8fafc; border-left: 4px solid #059669; border-radius: 4px;">
            <strong style="color: #047857; font-size: 11px; display: block;">PENUTUP (${bd.penutup} MIN)</strong>
            <span style="font-size: 11px; color: #1e293b;">${item.aktiviti_pdp.penutup}</span>
          </div>
        </div>

        <div style="border: 2px solid #cbd5e1; border-radius: 8px; padding: 12px; background-color: #f8fafc;">
          <div style="font-weight: 900; color: #0f172a; font-size: 11px; margin-bottom: 6px; text-transform: uppercase;">ELEMEN SOKONGAN & REFLEKSI</div>
          <div style="font-size: 11px; color: #334155; margin-bottom: 4px;"><strong>BBM & PAK21:</strong> ${item.bbm.join(', ')} | ${item.pak21.join(', ')}</div>
          <div style="font-size: 11px; color: #334155; margin-bottom: 4px;"><strong>KBAT / EMK / PBD:</strong> KBAT: ${item.kbat.join(', ')} | EMK: ${item.emk.join(', ')} | PBD: ${item.pentaksiran.join(', ')}</div>
          <div style="font-size: 11px; color: #78350f; background-color: #fef3c7; padding: 6px 8px; border-radius: 4px; border: 1px solid #fde68a;">
            <strong>Refleksi Guru:</strong> ${item.refleksi}
          </div>
        </div>
      `;
    } else if (templateId === "compact_minimal") {
      contentHtml = `
        <div style="border-bottom: 2px solid #0f172a; padding-bottom: 6px; margin-bottom: 10px; text-align: center;">
          <h2 style="font-size: 16px; font-weight: 900; margin: 0; text-transform: uppercase; color: #0f172a;">RPH PENDIDIKAN ISLAM (MINIMALIS KOMPAK)</h2>
          <p style="font-size: 10px; font-weight: 700; color: #475569; margin: 2px 0 0 0;">
            Guru: ${profile.nama_guru} | Sekolah: ${profile.nama_sekolah} | T${item.tingkatan} (${item.kelas}) | ${item.tarikh} (${item.hari}, ${item.masa})
          </p>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 11px; border: 1px solid #0f172a;">
          <tr>
            <td style="width: 22%; background-color: #f1f5f9; padding: 6px; border: 1px solid #0f172a; font-weight: 800;">TAJUK</td>
            <td style="padding: 6px; border: 1px solid #0f172a;"><strong>${item.tajuk}</strong> ${item.tajuk_jawi ? `(${item.tajuk_jawi})` : ''} [${item.bidang}]</td>
          </tr>
          <tr>
            <td style="background-color: #f1f5f9; padding: 6px; border: 1px solid #0f172a; font-weight: 800;">SK & SP</td>
            <td style="padding: 6px; border: 1px solid #0f172a;"><strong>SK:</strong> ${item.standard_kandungan}<br/><strong>SP:</strong> ${item.standard_pembelajaran}</td>
          </tr>
          <tr>
            <td style="background-color: #f1f5f9; padding: 6px; border: 1px solid #0f172a; font-weight: 800;">OBJEKTIF</td>
            <td style="padding: 6px; border: 1px solid #0f172a;">${item.objektif_pembelajaran.join('; ')}</td>
          </tr>
          <tr>
            <td style="background-color: #f1f5f9; padding: 6px; border: 1px solid #0f172a; font-weight: 800;">KRITERIA KEJAYAAN</td>
            <td style="padding: 6px; border: 1px solid #0f172a;">${item.kriteria_kejayaan.join('; ')}</td>
          </tr>
          <tr>
            <td style="background-color: #f1f5f9; padding: 6px; border: 1px solid #0f172a; font-weight: 800;">AKTIVITI PdP</td>
            <td style="padding: 6px; border: 1px solid #0f172a;">
              1. <strong>Set Induksi:</strong> ${item.aktiviti_pdp.set_induksi}<br/>
              2. <strong>Langkah 1:</strong> ${item.aktiviti_pdp.langkah_1}<br/>
              3. <strong>Langkah 2:</strong> ${item.aktiviti_pdp.langkah_2}<br/>
              4. <strong>Langkah 3:</strong> ${item.aktiviti_pdp.langkah_3}<br/>
              5. <strong>Penutup:</strong> ${item.aktiviti_pdp.penutup}
            </td>
          </tr>
          <tr>
            <td style="background-color: #f1f5f9; padding: 6px; border: 1px solid #0f172a; font-weight: 800;">ELEMEN KSSM</td>
            <td style="padding: 6px; border: 1px solid #0f172a;">
              BBM: ${item.bbm.join(', ')} | PAK21: ${item.pak21.join(', ')} | KBAT: ${item.kbat.join(', ')} | PBD: ${item.pentaksiran.join(', ')}
            </td>
          </tr>
          <tr>
            <td style="background-color: #fef3c7; padding: 6px; border: 1px solid #0f172a; font-weight: 800; color: #78350f;">REFLEKSI</td>
            <td style="padding: 6px; border: 1px solid #0f172a; color: #78350f; font-weight: 700;">${item.refleksi}</td>
          </tr>
        </table>
      `;
    } else {
      // premium_islamic
      contentHtml = `
        <div style="border: 3px double #064e3b; padding: 14px; background-color: #fcfdfd; border-radius: 6px;">
          <div style="text-align: center; font-size: 18px; font-family: 'Amiri', 'Traditional Arabic', serif; color: #064e3b; margin-bottom: 6px; font-weight: bold;">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
          <div style="background-color: #064e3b; color: #fef08a; text-align: center; padding: 10px; font-size: 15px; font-weight: 900; border-radius: 6px; margin-bottom: 12px; text-transform: uppercase;">
            RANCANGAN PENGAJARAN HARIAN PENDIDIKAN ISLAM KSSM
          </div>
          <p style="text-align: center; font-size: 11px; font-weight: 700; color: #064e3b; margin: 0 0 12px 0;">
            Guru: ${profile.nama_guru} &nbsp;|&nbsp; ${profile.nama_sekolah} (${profile.kod_sekolah})<br/>
            Tingkatan ${item.tingkatan} (${item.kelas}) &nbsp;|&nbsp; Tarikh: ${item.tarikh} (${item.hari}) &nbsp;|&nbsp; Masa: ${item.masa}
          </p>

          <table style="width: 100%; border-collapse: collapse; font-size: 11px; border: 1px solid #064e3b;">
            <tr style="background-color: #ecfdf5; font-weight: 800; color: #064e3b;">
              <td colspan="2" style="padding: 8px; border: 1px solid #064e3b; font-size: 12px;">
                BIDANG: ${item.bidang} &nbsp;✦&nbsp; TAJUK: ${item.tajuk}
              </td>
            </tr>
            ${item.tajuk_jawi ? `
              <tr>
                <td colspan="2" style="padding: 8px; border: 1px solid #064e3b; text-align: right; font-size: 18px; font-family: 'Amiri', serif; color: #064e3b;">
                  ${item.tajuk_jawi}
                </td>
              </tr>
            ` : ''}
            <tr>
              <td style="width: 26%; padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #064e3b;">STANDARD KANDUNGAN</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.standard_kandungan}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #064e3b;">STANDARD PEMBELAJARAN</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.standard_pembelajaran}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #064e3b;">OBJEKTIF PEMBELAJARAN</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">
                <ul style="margin: 0; padding-left: 18px;">
                  ${item.objektif_pembelajaran.map(o => `<li style="margin-bottom: 2px;">${o}</li>`).join('')}
                </ul>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #064e3b;">KRITERIA KEJAYAAN</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">
                <ul style="margin: 0; padding-left: 18px;">
                  ${item.kriteria_kejayaan.map(k => `<li style="margin-bottom: 2px;">${k}</li>`).join('')}
                </ul>
              </td>
            </tr>
            <tr style="background-color: #064e3b; color: #ffffff;">
              <td colspan="2" style="padding: 8px; text-align: center; font-weight: 800; font-size: 11px; text-transform: uppercase; border: 1px solid #064e3b;">
                TATACARA & ALUR PENGAJARAN (PdP)
              </td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #065f46;">SET INDUKSI (${bd.set_induksi} MIN)</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.aktiviti_pdp.set_induksi}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #065f46;">LANGKAH 1 (${bd.langkah_1} MIN)</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.aktiviti_pdp.langkah_1}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #065f46;">LANGKAH 2 (${bd.langkah_2} MIN)</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.aktiviti_pdp.langkah_2}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #065f46;">LANGKAH 3 (${bd.langkah_3} MIN)</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.aktiviti_pdp.langkah_3}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #065f46;">PENUTUP (${bd.penutup} MIN)</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.aktiviti_pdp.penutup}</td>
            </tr>
            <tr style="background-color: #ecfdf5; color: #064e3b;">
              <td colspan="2" style="padding: 8px; text-align: center; font-weight: 800; font-size: 11px; text-transform: uppercase; border: 1px solid #064e3b;">
                PENILAIAN, ELEMEN KSSM & REFLEKSI GURU
              </td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #064e3b;">BBM / KAEDAH</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">${item.bbm.join(', ')} | Kaedah: ${item.kaedah_pdp.join(', ')}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #064e3b;">PAK21 / KBAT / EMK</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">PAK21: ${item.pak21.join(', ')} | KBAT: ${item.kbat.join(', ')} | EMK: ${item.emk.join(', ')}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #064e3b;">PENTAKSIRAN / NILAI</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #0f172a;">PBD: ${item.pentaksiran.join(', ')} | Nilai: ${item.nilai_murni.join(', ')}</td>
            </tr>
            <tr style="background-color: #fef3c7;">
              <td style="padding: 8px; border: 1px solid #064e3b; font-weight: 800; color: #78350f;">REFLEKSI GURU</td>
              <td style="padding: 8px; border: 1px solid #064e3b; color: #78350f; font-weight: 700;">${item.refleksi}</td>
            </tr>
          </table>
        </div>
      `;
    }

    container.innerHTML = contentHtml;
    return container;
  };

  // Upload PDF to Google Drive
  const saveToGoogleDrive = async (item: RPHType, tokenOverride?: string) => {
    const accessToken = tokenOverride || getGoogleAccessToken();
    if (!accessToken) {
      setShowDriveAuthModal(true);
      return;
    }

    setIsDriveSaving(true);
    setDriveError(null);
    setDriveSuccessUrl(null);
    
    document.body.classList.add("generating-pdf");
    await new Promise((resolve) => setTimeout(resolve, 100));

    const pdfWrapper = document.createElement("div");
    pdfWrapper.style.position = "fixed";
    pdfWrapper.style.top = "0";
    pdfWrapper.style.left = "0";
    pdfWrapper.style.width = "100vw";
    pdfWrapper.style.height = "100vh";
    pdfWrapper.style.zIndex = "999999";
    pdfWrapper.style.backgroundColor = "#ffffff";
    pdfWrapper.style.overflow = "auto";
    pdfWrapper.style.display = "flex";
    pdfWrapper.style.justifyContent = "center";
    pdfWrapper.style.alignItems = "flex-start";
    pdfWrapper.style.padding = "20px 0";

    const pdfContainer = createCleanPdfElement(item, selectedTemplate);
    pdfWrapper.appendChild(pdfContainer);
    document.body.appendChild(pdfWrapper);

    try {
      const opt = {
        margin: [10, 10, 10, 10],
        filename: `RPH_${selectedTemplate}_T${item.tingkatan}_${item.minggu.replace(/\s+/g, "_")}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          logging: false,
          backgroundColor: "#ffffff",
          letterRendering: true,
          scrollX: 0,
          scrollY: 0,
          windowWidth: 1000,
          onclone: (clonedDoc: Document) => {
            // strip oklch style tags to avoid html2canvas parser crash
            const styleTags = clonedDoc.querySelectorAll("style");
            styleTags.forEach((s) => {
              if (s.textContent && (s.textContent.includes("oklch") || s.textContent.includes("@import"))) {
                s.textContent = "";
              }
            });
          }
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      };

      // @ts-ignore
      const pdfBlob = await html2pdf().set(opt).from(pdfContainer).output('blob');

      const metadata = {
        name: `RPH_${selectedTemplate}_T${item.tingkatan}_${item.minggu.replace(/\s+/g, "_")}.pdf`,
        mimeType: 'application/pdf',
      };

      const boundary = 'foo_bar_boundary';
      const multipartBody = new Blob([
        `--${boundary}\r\n`,
        'Content-Type: application/json; charset=UTF-8\r\n\r\n',
        JSON.stringify(metadata),
        `\r\n--${boundary}\r\n`,
        'Content-Type: application/pdf\r\n\r\n',
        pdfBlob,
        `\r\n--${boundary}--`
      ], { type: `multipart/related; boundary=${boundary}` });

      const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: multipartBody
      });

      if (!response.ok) {
        if (response.status === 401) {
          setGoogleAccessToken(null);
          setShowDriveAuthModal(true);
          throw new Error("Sesi Google Drive telah tamat. Sila sambung semula.");
        }
        throw new Error(`Ralat API Google Drive: ${response.statusText}`);
      }

      const data = await response.json();
      if (data.id) {
        setDriveSuccessUrl(`https://drive.google.com/file/d/${data.id}/view`);
      } else {
        throw new Error("Gagal memproses fail di Google Drive.");
      }
    } catch (err: any) {
      console.error("Gagal memuat naik ke Google Drive:", err);
      setDriveError(err.message || "Ralat tidak dijangka berlaku ketika memuat naik ke Google Drive.");
    } finally {
      if (pdfWrapper.parentNode) {
        pdfWrapper.parentNode.removeChild(pdfWrapper);
      }
      document.body.classList.remove("generating-pdf");
      setIsDriveSaving(false);
    }
  };

  // Search and Filter RPH list
  const filteredRphs = rphs.filter((r) => {
    const matchesSearch =
      r.tajuk.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.bidang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.kelas.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.minggu.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesForm = selectedForm === "all" || r.tingkatan === selectedForm;
    return matchesSearch && matchesForm;
  });

  // Duplicate RPH
  const handleDuplicate = (item: RPHType, e: React.MouseEvent) => {
    e.stopPropagation();
    const duplicated: RPHType = {
      ...item,
      id: `rph-dup-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      kelas: `${item.kelas} (Salinan)`,
    };
    onSaveRphs([...rphs, duplicated]);
    alert("RPH telah diduplikasi!");
  };

  // Delete RPH
  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Adakah anda pasti mahu memadam RPH ini?")) {
      onSaveRphs(rphs.filter((r) => r.id !== id));
      if (selectedRph?.id === id) {
        setSelectedRph(null);
      }
    }
  };

  // Open Edit Modal
  const startEdit = (item: RPHType) => {
    setEditData({ ...item });
    setIsEditing(true);
  };

  // Save Edit
  const saveEdit = () => {
    if (editData) {
      const updatedList = rphs.map((r) => (r.id === editData.id ? editData : r));
      onSaveRphs(updatedList);
      setSelectedRph(editData);
      setIsEditing(false);
      setEditData(null);
      alert("RPH berjaya dikemaskini!");
    }
  };

  // Export Microsoft Word according to selected template
  const exportToWord = (item: RPHType, templateId: RphTemplateId = selectedTemplate) => {
    const bd = getTimeBreakdown(item.masa);
    let styles = "";
    let bodyContent = "";

    if (templateId === "kpm_standard") {
      styles = `
        body { font-family: 'Arial', sans-serif; line-height: 1.5; color: #0f172a; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th, td { border: 1px solid #000000; padding: 8px 10px; text-align: left; font-size: 11pt; }
        .header-table td { border: none; }
        .title { text-align: center; font-size: 14pt; font-weight: bold; margin-bottom: 15px; text-transform: uppercase; }
        .section-title { font-weight: bold; background-color: #f1f5f9; text-transform: uppercase; }
        .jawi { font-size: 16pt; font-family: 'Traditional Arabic', 'Amiri', serif; }
      `;
      bodyContent = `
        <div class="title">RANCANGAN PENGAJARAN HARIAN (RPH) PENDIDIKAN ISLAM KSSM</div>
        <table class="header-table" style="width: 100%; margin-bottom: 15px;">
          <tr>
            <td><strong>GURU:</strong> ${profile.nama_guru}</td>
            <td><strong>SEKOLAH:</strong> ${profile.nama_sekolah} (${profile.kod_sekolah})</td>
          </tr>
          <tr>
            <td><strong>AKADEMIK / TINGKATAN:</strong> ${profile.tahun_akademik} | Tingkatan ${item.tingkatan} (${item.kelas})</td>
            <td><strong>TARIKH / HARI:</strong> ${item.tarikh} (${item.hari})</td>
          </tr>
          <tr>
            <td><strong>MATA PELAJARAN:</strong> Pendidikan Islam</td>
            <td><strong>MASA:</strong> ${item.masa}</td>
          </tr>
        </table>
        <table>
          <tr><td style="width: 25%; font-weight: bold;">BIDANG / TAJUK</td><td>${item.bidang} - <strong>${item.tajuk}</strong> <span class="jawi">${item.tajuk_jawi ? `(${item.tajuk_jawi})` : ''}</span></td></tr>
          <tr><td style="font-weight: bold;">STANDARD KANDUNGAN</td><td>${item.standard_kandungan}</td></tr>
          <tr><td style="font-weight: bold;">STANDARD PEMBELAJARAN</td><td>${item.standard_pembelajaran}</td></tr>
          <tr><td style="font-weight: bold;">OBJEKTIF PEMBELAJARAN</td><td><ul>${item.objektif_pembelajaran.map(o => `<li>${o}</li>`).join('')}</ul></td></tr>
          <tr><td style="font-weight: bold;">KRITERIA KEJAYAAN</td><td><ul>${item.kriteria_kejayaan.map(k => `<li>${k}</li>`).join('')}</ul></td></tr>
          <tr><td style="font-weight: bold;">PENGETAHUAN SEDIA ADA</td><td>${item.pengetahuan_sedia_ada}</td></tr>
          <tr class="section-title"><td colspan="2" style="text-align: center; font-weight: bold;">AKTIVITI PENGAJARAN & PEMUDAHCARAAN (PdP)</td></tr>
          <tr><td style="font-weight: bold;">SET INDUKSI (${bd.set_induksi} MIN)</td><td>${item.aktiviti_pdp.set_induksi}</td></tr>
          <tr><td style="font-weight: bold;">LANGKAH 1 (${bd.langkah_1} MIN)</td><td>${item.aktiviti_pdp.langkah_1}</td></tr>
          <tr><td style="font-weight: bold;">LANGKAH 2 (${bd.langkah_2} MIN)</td><td>${item.aktiviti_pdp.langkah_2}</td></tr>
          <tr><td style="font-weight: bold;">LANGKAH 3 (${bd.langkah_3} MIN)</td><td>${item.aktiviti_pdp.langkah_3}</td></tr>
          <tr><td style="font-weight: bold;">PENUTUP (${bd.penutup} MIN)</td><td>${item.aktiviti_pdp.penutup}</td></tr>
          <tr class="section-title"><td colspan="2" style="text-align: center; font-weight: bold;">ELEMEN MERENTAS KURIKULUM & REFLEKSI GURU</td></tr>
          <tr><td style="font-weight: bold;">BBM</td><td>${item.bbm.join(', ')}</td></tr>
          <tr><td style="font-weight: bold;">KAEDAH PdP / PAK21</td><td>Kaedah: ${item.kaedah_pdp.join(', ')} | PAK21: ${item.pak21.join(', ')}</td></tr>
          <tr><td style="font-weight: bold;">KBAT / EMK</td><td>KBAT: ${item.kbat.join(', ')} | EMK: ${item.emk.join(', ')}</td></tr>
          <tr><td style="font-weight: bold;">PENTAKSIRAN / NILAI</td><td>PBD: ${item.pentaksiran.join(', ')} | Nilai: ${item.nilai_murni.join(', ')}</td></tr>
          <tr><td style="font-weight: bold;">REFLEKSI GURU</td><td>${item.refleksi}</td></tr>
        </table>
      `;
    } else if (templateId === "modern_card") {
      styles = `
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #0f172a; }
        .hero { background-color: #064e3b; color: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; }
        .hero h1 { margin: 0; font-size: 16pt; text-transform: uppercase; }
        .card-table { width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 15px; border: 2px solid #10b981; border-radius: 8px; overflow: hidden; }
        .card-table th { background-color: #ecfdf5; color: #064e3b; padding: 10px; font-size: 11pt; text-align: left; border-bottom: 2px solid #10b981; text-transform: uppercase; }
        .card-table td { padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 10.5pt; }
        .step-title { color: #047857; font-weight: bold; text-transform: uppercase; font-size: 9.5pt; }
      `;
      bodyContent = `
        <div class="hero">
          <h1>RANCANGAN PENGAJARAN HARIAN (GAYA MODEN)</h1>
          <p style="margin: 5px 0 0 0; font-size: 10pt;">Guru: ${profile.nama_guru} | Sekolah: ${profile.nama_sekolah} | Tingkatan ${item.tingkatan} (${item.kelas}) | Tarikh: ${item.tarikh} (${item.hari}) | Masa: ${item.masa}</p>
        </div>
        <table class="card-table">
          <tr><th colspan="2">TAJUK & STANDARD KURIKULUM KSSM</th></tr>
          <tr><td style="width: 25%; font-weight: bold;">BIDANG / TAJUK</td><td>${item.bidang} - <strong>${item.tajuk}</strong> ${item.tajuk_jawi ? `(${item.tajuk_jawi})` : ''}</td></tr>
          <tr><td style="font-weight: bold;">STANDARD KANDUNGAN</td><td>${item.standard_kandungan}</td></tr>
          <tr><td style="font-weight: bold;">STANDARD PEMBELAJARAN</td><td>${item.standard_pembelajaran}</td></tr>
          <tr><td style="font-weight: bold;">OBJEKTIF PEMBELAJARAN</td><td><ul>${item.objektif_pembelajaran.map(o => `<li>${o}</li>`).join('')}</ul></td></tr>
          <tr><td style="font-weight: bold;">KRITERIA KEJAYAAN</td><td><ul>${item.kriteria_kejayaan.map(k => `<li>${k}</li>`).join('')}</ul></td></tr>
        </table>
        <table class="card-table">
          <tr><th colspan="2">ALUR LANGKAH AKTIVITI PdP VISUAL</th></tr>
          <tr><td style="width: 25%; font-weight: bold;" class="step-title">SET INDUKSI (${bd.set_induksi} MIN)</td><td>${item.aktiviti_pdp.set_induksi}</td></tr>
          <tr><td style="font-weight: bold;" class="step-title">LANGKAH 1 (${bd.langkah_1} MIN)</td><td>${item.aktiviti_pdp.langkah_1}</td></tr>
          <tr><td style="font-weight: bold;" class="step-title">LANGKAH 2 (${bd.langkah_2} MIN)</td><td>${item.aktiviti_pdp.langkah_2}</td></tr>
          <tr><td style="font-weight: bold;" class="step-title">LANGKAH 3 (${bd.langkah_3} MIN)</td><td>${item.aktiviti_pdp.langkah_3}</td></tr>
          <tr><td style="font-weight: bold;" class="step-title">PENUTUP (${bd.penutup} MIN)</td><td>${item.aktiviti_pdp.penutup}</td></tr>
        </table>
        <table class="card-table">
          <tr><th colspan="2">ELEMEN SOKONGAN & REFLEKSI GURU</th></tr>
          <tr><td style="width: 25%; font-weight: bold;">BBM & PAK21</td><td>BBM: ${item.bbm.join(', ')} <br/> PAK21: ${item.pak21.join(', ')}</td></tr>
          <tr><td style="font-weight: bold;">KBAT / EMK / PBD</td><td>KBAT: ${item.kbat.join(', ')} <br/> EMK: ${item.emk.join(', ')} <br/> PBD: ${item.pentaksiran.join(', ')}</td></tr>
          <tr><td style="font-weight: bold;">REFLEKSI GURU</td><td>${item.refleksi}</td></tr>
        </table>
      `;
    } else if (templateId === "compact_minimal") {
      styles = `
        body { font-family: Arial, sans-serif; font-size: 9.5pt; line-height: 1.3; color: #000; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; }
        th, td { border: 1px solid #333; padding: 4px 6px; text-align: left; }
        .header { font-weight: bold; text-align: center; font-size: 12pt; border-bottom: 2px solid #000; padding-bottom: 5px; margin-bottom: 10px; }
        .compact-label { font-weight: bold; background-color: #f0f0f0; width: 22%; }
      `;
      bodyContent = `
        <div class="header">RPH PENDIDIKAN ISLAM (MINIMALIS KOMPAK)</div>
        <div style="margin-bottom: 8px;"><strong>GURU:</strong> ${profile.nama_guru} | <strong>SEKOLAH:</strong> ${profile.nama_sekolah} | <strong>TINGKATAN:</strong> T${item.tingkatan} (${item.kelas}) | <strong>TARIKH:</strong> ${item.tarikh} (${item.hari}, ${item.masa})</div>
        <table>
          <tr><td class="compact-label">TAJUK</td><td><strong>${item.tajuk}</strong> ${item.tajuk_jawi ? `(${item.tajuk_jawi})` : ''} [${item.bidang}]</td></tr>
          <tr><td class="compact-label">SK & SP</td><td><strong>SK:</strong> ${item.standard_kandungan}<br/><strong>SP:</strong> ${item.standard_pembelajaran}</td></tr>
          <tr><td class="compact-label">OBJEKTIF</td><td>${item.objektif_pembelajaran.join('; ')}</td></tr>
          <tr><td class="compact-label">AKTIVITI PdP</td><td>
            1. <strong>Set Induksi:</strong> ${item.aktiviti_pdp.set_induksi}<br/>
            2. <strong>Langkah 1:</strong> ${item.aktiviti_pdp.langkah_1}<br/>
            3. <strong>Langkah 2:</strong> ${item.aktiviti_pdp.langkah_2}<br/>
            4. <strong>Langkah 3:</strong> ${item.aktiviti_pdp.langkah_3}<br/>
            5. <strong>Penutup:</strong> ${item.aktiviti_pdp.penutup}
          </td></tr>
          <tr><td class="compact-label">ELEMEN & REFLEKSI</td><td>
            <strong>BBM:</strong> ${item.bbm.join(', ')} | <strong>PAK21:</strong> ${item.pak21.join(', ')} | <strong>KBAT:</strong> ${item.kbat.join(', ')}<br/>
            <strong>REFLEKSI:</strong> ${item.refleksi}
          </td></tr>
        </table>
      `;
    } else {
      // Premium Islamik
      styles = `
        body { font-family: 'Georgia', 'Times New Roman', serif; line-height: 1.6; color: #064e3b; }
        .wrapper { border: 3px double #064e3b; padding: 15px; background-color: #fcfdfd; }
        .bismillah { text-align: center; font-size: 16pt; font-family: 'Traditional Arabic', serif; margin-bottom: 10px; color: #064e3b; }
        .header-banner { background-color: #064e3b; color: #fef08a; text-align: center; padding: 12px; font-size: 14pt; font-weight: bold; border-radius: 6px; margin-bottom: 15px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #064e3b; padding: 8px; text-align: left; font-size: 10.5pt; }
        .title-row { background-color: #ecfdf5; font-weight: bold; color: #064e3b; }
        .jawi-title { font-size: 18pt; font-family: 'Traditional Arabic', serif; text-align: right; }
      `;
      bodyContent = `
        <div class="wrapper">
          <div class="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
          <div class="header-banner">RANCANGAN PENGAJARAN HARIAN (RPH) PENDIDIKAN ISLAM KSSM</div>
          <p style="text-align: center; margin-bottom: 15px; font-weight: bold;">
            Ustaz / Ustazah: ${profile.nama_guru} &nbsp;|&nbsp; ${profile.nama_sekolah} (${profile.kod_sekolah})<br/>
            Tingkatan ${item.tingkatan} (${item.kelas}) &nbsp;|&nbsp; Tarikh: ${item.tarikh} (${item.hari}) &nbsp;|&nbsp; Masa: ${item.masa}
          </p>
          <table>
            <tr class="title-row"><td colspan="2" style="font-size: 12pt;">BIDANG: ${item.bidang} &nbsp;✦&nbsp; TAJUK: ${item.tajuk}</td></tr>
            ${item.tajuk_jawi ? `<tr><td colspan="2" class="jawi-title">${item.tajuk_jawi}</td></tr>` : ''}
            <tr><td style="width: 25%; font-weight: bold;">STANDARD KANDUNGAN</td><td>${item.standard_kandungan}</td></tr>
            <tr><td style="font-weight: bold;">STANDARD PEMBELAJARAN</td><td>${item.standard_pembelajaran}</td></tr>
            <tr><td style="font-weight: bold;">OBJEKTIF PEMBELAJARAN</td><td><ul>${item.objektif_pembelajaran.map(o => `<li>${o}</li>`).join('')}</ul></td></tr>
            <tr><td style="font-weight: bold;">KRITERIA KEJAYAAN</td><td><ul>${item.kriteria_kejayaan.map(k => `<li>${k}</li>`).join('')}</ul></td></tr>
            <tr class="title-row"><td colspan="2" style="text-align: center;">TATACARA & ALUR PENGAJARAN (PdP)</td></tr>
            <tr><td style="font-weight: bold;">SET INDUKSI (${bd.set_induksi} MIN)</td><td>${item.aktiviti_pdp.set_induksi}</td></tr>
            <tr><td style="font-weight: bold;">LANGKAH 1 (${bd.langkah_1} MIN)</td><td>${item.aktiviti_pdp.langkah_1}</td></tr>
            <tr><td style="font-weight: bold;">LANGKAH 2 (${bd.langkah_2} MIN)</td><td>${item.aktiviti_pdp.langkah_2}</td></tr>
            <tr><td style="font-weight: bold;">LANGKAH 3 (${bd.langkah_3} MIN)</td><td>${item.aktiviti_pdp.langkah_3}</td></tr>
            <tr><td style="font-weight: bold;">PENUTUP (${bd.penutup} MIN)</td><td>${item.aktiviti_pdp.penutup}</td></tr>
            <tr class="title-row"><td colspan="2" style="text-align: center;">PENILAIAN, ELEMEN KSSM & REFLEKSI GURU</td></tr>
            <tr><td style="font-weight: bold;">BBM / KAEDAH</td><td>${item.bbm.join(', ')} | Kaedah: ${item.kaedah_pdp.join(', ')}</td></tr>
            <tr><td style="font-weight: bold;">PAK21 / KBAT / EMK</td><td>PAK21: ${item.pak21.join(', ')} | KBAT: ${item.kbat.join(', ')} | EMK: ${item.emk.join(', ')}</td></tr>
            <tr><td style="font-weight: bold;">PENTAKSIRAN / NILAI</td><td>PBD: ${item.pentaksiran.join(', ')} | Nilai: ${item.nilai_murni.join(', ')}</td></tr>
            <tr><td style="font-weight: bold;">REFLEKSI GURU</td><td>${item.refleksi}</td></tr>
          </table>
        </div>
      `;
    }

    const fullHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset="utf-8"><title>RPH ${item.tajuk}</title><style>${styles}</style></head>
    <body>${bodyContent}</body></html>`;

    const blob = new Blob([fullHtml], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `RPH_${templateId}_T${item.tingkatan}_${item.minggu.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Trigger Browser Print Dialog
  const triggerPrint = () => {
    window.print();
  };

  // Convert HTML element to clean PDF document
  const exportToPDF = async (item: RPHType) => {
    setIsGeneratingPdf(true);
    document.body.classList.add("generating-pdf");

    await new Promise((resolve) => setTimeout(resolve, 100));

    const pdfWrapper = document.createElement("div");
    pdfWrapper.style.position = "fixed";
    pdfWrapper.style.top = "0";
    pdfWrapper.style.left = "0";
    pdfWrapper.style.width = "100vw";
    pdfWrapper.style.height = "100vh";
    pdfWrapper.style.zIndex = "999999";
    pdfWrapper.style.backgroundColor = "#ffffff";
    pdfWrapper.style.overflow = "auto";
    pdfWrapper.style.display = "flex";
    pdfWrapper.style.justifyContent = "center";
    pdfWrapper.style.alignItems = "flex-start";
    pdfWrapper.style.padding = "20px 0";

    const pdfContainer = createCleanPdfElement(item, selectedTemplate);
    pdfWrapper.appendChild(pdfContainer);
    document.body.appendChild(pdfWrapper);

    try {
      const opt = {
        margin: [10, 10, 10, 10], // mm
        filename: `RPH_${selectedTemplate}_T${item.tingkatan}_${item.minggu.replace(/\s+/g, "_")}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          logging: false,
          backgroundColor: "#ffffff",
          letterRendering: true,
          scrollX: 0,
          scrollY: 0,
          windowWidth: 1000,
          onclone: (clonedDoc: Document) => {
            const styleTags = clonedDoc.querySelectorAll("style");
            styleTags.forEach((s) => {
              if (s.textContent && (s.textContent.includes("oklch") || s.textContent.includes("@import"))) {
                s.textContent = "";
              }
            });
          }
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      };

      // @ts-ignore
      await html2pdf().set(opt).from(pdfContainer).save();
    } catch (err) {
      console.error("Gagal menjana PDF:", err);
      alert("Gagal memuat turun PDF secara automatik. Sila guna butang 'Cetak / Save PDF' untuk menyimpan sebagai PDF secara manual.");
    } finally {
      if (pdfWrapper.parentNode) {
        pdfWrapper.parentNode.removeChild(pdfWrapper);
      }
      document.body.classList.remove("generating-pdf");
      setIsGeneratingPdf(false);
    }
  };

  const selectedBd = selectedRph ? getTimeBreakdown(selectedRph.masa) : { set_induksi: 5, langkah_1: 15, langkah_2: 20, langkah_3: 15, penutup: 5, totalMinutes: 60 };
  const editBd = editData ? getTimeBreakdown(editData.masa) : selectedBd;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SIDEBAR LIST OF RPH */}
        <div className="lg:col-span-5 bg-white rounded-[24px] border-2 border-slate-900 p-5 h-[calc(100vh-220px)] flex flex-col overflow-hidden shadow-neo-sm-black">
          
          {/* SEARCH & FILTERS */}
          <div className="space-y-4 pb-4 border-b-2 border-slate-900">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-slate-900 text-xs flex items-center gap-2 uppercase tracking-widest">
                <FileText className="h-5 w-5 text-emerald-800" />
                Senarai RPH Saya ({filteredRphs.length})
              </h3>
              <button
                onClick={() => setShowTemplateModal(true)}
                className="px-2.5 py-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-slate-900 rounded-lg text-[10px] font-black uppercase flex items-center gap-1 transition-all"
                title="Pilih Template RPH"
              >
                <Palette className="h-3.5 w-3.5 text-emerald-800" />
                Template
              </button>
            </div>
            
            {/* Search Box */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-900" />
              <input
                type="text"
                placeholder="Cari minggu, tajuk, kelas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-900 text-slate-900 text-xs font-bold bg-slate-50 focus:bg-white focus:outline-none focus:ring-0"
              />
            </div>

            {/* Filter Chips */}
            <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none">
              {["all", 1, 2, 3, 4, 5].map((formVal) => (
                <button
                  key={formVal}
                  onClick={() => setSelectedForm(formVal as any)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-black border-2 transition-all shrink-0 uppercase tracking-wider ${
                    selectedForm === formVal
                      ? "bg-[#10B981] text-white border-slate-900 shadow-neo-sm-black"
                      : "bg-white text-slate-700 border-slate-300 hover:border-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {formVal === "all" ? "Semua T." : `Ting. ${formVal}`}
                </button>
              ))}
            </div>

            {/* Active Template Banner Button */}
            <button
              onClick={() => setShowTemplateModal(true)}
              className="w-full p-2.5 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-slate-900 hover:border-emerald-800 rounded-xl text-left flex items-center justify-between gap-2 shadow-neo-sm-black hover:translate-y-[-1px] transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <LayoutGrid className="h-4 w-4 text-emerald-800 shrink-0" />
                <div className="truncate">
                  <span className="text-[9px] font-black text-emerald-800 uppercase tracking-widest block leading-none">Template Aktif</span>
                  <span className="text-xs font-black text-slate-900 truncate block mt-0.5">{activeTemplateInfo.name}</span>
                </div>
              </div>
              <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-700 text-white px-2 py-0.5 rounded-md shrink-0">
                Tukar
              </span>
            </button>
          </div>

          {/* RPH LIST CARDS */}
          <div className="flex-1 overflow-y-auto pt-4 space-y-3.5 scrollbar-thin scrollbar-thumb-slate-200">
            {filteredRphs.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="h-10 w-10 text-slate-400 mx-auto mb-3" />
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Tiada RPH dijumpai</h4>
                <p className="text-[10px] text-slate-500 mt-1 font-bold">Gunakan enjin penjana untuk mula mencipta RPH setahun anda.</p>
              </div>
            ) : (
              filteredRphs.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedRph(item)}
                  className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                    selectedRph?.id === item.id
                      ? "border-slate-900 bg-emerald-50 shadow-neo-sm-black"
                      : "border-slate-200 hover:border-slate-900 bg-white hover:translate-y-[-2px] hover:shadow-neo-sm-black"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-black text-slate-900 uppercase tracking-wider">{item.minggu}</span>
                    <span className="text-[9px] bg-slate-100 text-slate-900 font-black border border-slate-950 px-2 py-0.5 rounded-full uppercase tracking-widest">
                      Ting. {item.tingkatan}
                    </span>
                  </div>
                  
                  <h4 className="font-black text-xs text-slate-900 mt-2 line-clamp-1">{item.tajuk}</h4>
                  
                  <div className="flex items-center justify-between mt-3 text-[10px] text-slate-900 border-t-2 border-dashed border-slate-200 pt-2 font-bold">
                    <span className="font-black text-emerald-950 bg-emerald-100 border border-slate-950 px-2 py-0.5 rounded">
                      {item.kelas}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-950" />
                      {item.hari} ({item.masa.split("-")[0]})
                    </span>
                  </div>

                  {/* Actions shortcut row */}
                  <div className="flex justify-end gap-2 mt-2.5 border-t border-slate-100 pt-2">
                    <button
                      onClick={(e) => handleDuplicate(item, e)}
                      className="p-1 text-slate-600 hover:text-emerald-950 hover:bg-emerald-100 border border-transparent hover:border-slate-900 rounded-lg"
                      title="Salin RPH"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(item.id, e)}
                      className="p-1 text-slate-600 hover:text-rose-950 hover:bg-rose-100 border border-transparent hover:border-slate-900 rounded-lg"
                      title="Padam RPH"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* DETAILED RPH SPECIFICATION DISPLAY */}
        <div className="lg:col-span-7 bg-white rounded-[24px] border-2 border-slate-900 h-[calc(100vh-220px)] flex flex-col overflow-hidden shadow-neo">
          
          {selectedRph ? (
            <>
              {/* TOP ACTION STRIP */}
              <div className="p-4 border-b-2 border-slate-900 bg-slate-50 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center space-x-1.5 text-xs font-black text-slate-900 uppercase tracking-widest">
                  <span className="text-emerald-950 bg-emerald-100 border border-slate-950 px-2.5 py-0.5 rounded-lg">{selectedRph.minggu}</span>
                  <span>•</span>
                  <span>{selectedRph.kelas}</span>
                </div>

                <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                  <button
                    onClick={() => setShowTemplateModal(true)}
                    className="px-3 py-2 border-2 border-slate-900 bg-emerald-100 hover:bg-emerald-200 text-slate-900 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-neo-sm-black hover:translate-y-[-1px] transition-all cursor-pointer"
                    title="Pilih Template RPH"
                  >
                    <Palette className="h-4 w-4 text-emerald-800" />
                    Template: <span className="font-extrabold text-emerald-950">{activeTemplateInfo.badge}</span>
                  </button>

                  <button
                    onClick={() => startEdit(selectedRph)}
                    className="p-2 border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 rounded-xl hover:translate-y-[-1px] shadow-neo-sm-black transition-all"
                    title="Edit RPH"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => exportToWord(selectedRph)}
                    className="px-3 py-2 border-2 border-slate-900 bg-white hover:bg-slate-50 text-emerald-900 font-black text-xs uppercase tracking-wider rounded-xl hover:translate-y-[-1px] shadow-neo-sm-black transition-all flex items-center gap-1.5 cursor-pointer"
                    title="Export MS Word (.doc)"
                  >
                    <Download className="h-4 w-4 text-emerald-800" />
                    Word
                  </button>
                  <button
                    onClick={() => exportToPDF(selectedRph)}
                    disabled={isGeneratingPdf}
                    className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-slate-950 border-2 border-slate-900 font-black text-xs uppercase tracking-widest rounded-xl flex items-center gap-1.5 shadow-neo hover:translate-y-[-1px] disabled:translate-y-0 transition-all cursor-pointer"
                    title="Muat Turun PDF"
                  >
                    <FileDown className={`h-4 w-4 ${isGeneratingPdf ? "animate-pulse" : ""}`} />
                    {isGeneratingPdf ? "PDF..." : "PDF"}
                  </button>
                  <button
                    onClick={() => saveToGoogleDrive(selectedRph)}
                    disabled={isDriveSaving}
                    className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white border-2 border-slate-900 rounded-xl shadow-neo hover:translate-y-[-1px] transition-all cursor-pointer"
                    title="Simpan Terus ke Google Drive"
                  >
                    {isDriveSaving ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Cloud className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    onClick={triggerPrint}
                    className="px-3.5 py-2 bg-[#10B981] hover:bg-[#059669] text-white border-2 border-slate-900 font-black text-xs uppercase tracking-widest rounded-xl flex items-center gap-1.5 shadow-neo hover:translate-y-[-1px] transition-all cursor-pointer"
                  >
                    <Printer className="h-4 w-4" /> Cetak
                  </button>
                </div>
              </div>

              {/* RPH SHEET SCROLLER (Rendered according to active selectedTemplate) */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 scrollbar-thin scrollbar-thumb-slate-200 bg-slate-50/50" id="printable-rph-area">
                
                {/* 1. TEMPLATE 1: STANDARD KPM (Jadual Rasmi) */}
                {selectedTemplate === "kpm_standard" && (
                  <div className="space-y-6 bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-neo-sm-black">
                    {/* Official KPM Header */}
                    <div className="border-b-4 border-slate-900 pb-5 flex justify-between items-start gap-4">
                      <div className="space-y-1.5">
                        <span className="px-2.5 py-0.5 bg-slate-900 text-white font-black text-[9px] uppercase tracking-widest rounded">
                          FORMAT STANDARD KPM
                        </span>
                        <h1 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Rancangan Pengajaran Harian (RPH)</h1>
                        <p className="text-[11px] font-black text-emerald-800 uppercase tracking-widest">{profile.mata_pelajaran}</p>
                        <p className="text-xs text-slate-600 font-bold">{profile.nama_sekolah} ({profile.kod_sekolah})</p>
                      </div>
                      {profile.logo_sekolah && (
                        <img
                          src={profile.logo_sekolah}
                          alt="Logo"
                          className="h-16 w-16 object-contain border-2 border-slate-900 p-1 rounded-xl bg-white shadow-neo-sm-black"
                        />
                      )}
                    </div>

                    {/* Lesson Metrics Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-2xl border-2 border-slate-900 text-xs font-bold text-slate-900">
                      <div>
                        <span className="text-slate-500 font-black uppercase text-[9px] block tracking-wider mb-0.5">Guru</span>
                        <span className="font-extrabold text-slate-900">{profile.nama_guru}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-black uppercase text-[9px] block tracking-wider mb-0.5">Akademik / Ting.</span>
                        <span className="font-extrabold text-slate-900">{profile.tahun_akademik} | Ting. {selectedRph.tingkatan}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-black uppercase text-[9px] block tracking-wider mb-0.5">Tarikh &amp; Hari</span>
                        <span className="font-extrabold text-slate-900">{selectedRph.tarikh} ({selectedRph.hari})</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-black uppercase text-[9px] block tracking-wider mb-0.5">Kelas &amp; Masa</span>
                        <span className="font-extrabold text-slate-900">{selectedRph.kelas} | {selectedRph.masa}</span>
                      </div>
                    </div>

                    {/* Official Table Grid */}
                    <div className="border-2 border-slate-900 rounded-[20px] overflow-hidden divide-y-2 divide-slate-900 text-xs shadow-neo-sm-black">
                      <div className="grid grid-cols-1 md:grid-cols-12 p-4 gap-2">
                        <div className="md:col-span-3 font-black text-slate-900 uppercase text-[10px] tracking-widest border-b md:border-b-0 md:pb-0 pb-1 border-slate-200">Bidang &amp; Tajuk</div>
                        <div className="md:col-span-9">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-black text-slate-900 text-sm">{selectedRph.tajuk}</span>
                            {selectedRph.tajuk_jawi && (
                              <span className="font-arabic text-xl text-slate-900 bg-amber-50 border-2 border-slate-900 px-3 py-0.5 rounded-xl font-bold inline-block shadow-neo-sm" dir="rtl">
                                {selectedRph.tajuk_jawi}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-emerald-800 font-extrabold uppercase mt-2">Mata Pelajaran: {selectedRph.bidang}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 p-4 gap-2">
                        <div className="md:col-span-3 font-black text-slate-900 uppercase text-[10px] tracking-widest border-b md:border-b-0 md:pb-0 pb-1 border-slate-200">Standard Kandungan</div>
                        <div className="md:col-span-9 text-slate-900 font-bold leading-relaxed">{selectedRph.standard_kandungan}</div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 p-4 gap-2">
                        <div className="md:col-span-3 font-black text-slate-900 uppercase text-[10px] tracking-widest border-b md:border-b-0 md:pb-0 pb-1 border-slate-200">Standard Pembelajaran</div>
                        <div className="md:col-span-9 text-slate-800 font-bold leading-relaxed">{selectedRph.standard_pembelajaran}</div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 p-4 gap-2">
                        <div className="md:col-span-3 font-black text-slate-900 uppercase text-[10px] tracking-widest border-b md:border-b-0 md:pb-0 pb-1 border-slate-200">Objektif Pembelajaran</div>
                        <div className="md:col-span-9">
                          <p className="font-black text-slate-500 uppercase tracking-wider text-[10px] mb-2">Pada akhir pembelajaran, murid dapat:</p>
                          <ul className="list-decimal pl-4 space-y-1.5 text-slate-900 font-bold">
                            {selectedRph.objektif_pembelajaran.map((obj, i) => (
                              <li key={i}>{obj}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 p-4 gap-2">
                        <div className="md:col-span-3 font-black text-slate-900 uppercase text-[10px] tracking-widest border-b md:border-b-0 md:pb-0 pb-1 border-slate-200">Kriteria Kejayaan</div>
                        <div className="md:col-span-9">
                          <ul className="space-y-1.5 text-slate-800 font-bold">
                            {selectedRph.kriteria_kejayaan.map((crit, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-emerald-800 font-black shrink-0">•</span>
                                <span>{crit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50/50">
                        <div className="font-black text-slate-900 uppercase text-[10px] tracking-widest mb-4 pb-1 border-b border-slate-200">Aktiviti Pengajaran &amp; Pemudahcaraan (PdP)</div>
                        <div className="space-y-4 pl-2">
                          <div className="border-l-4 border-slate-900 pl-4">
                            <div className="font-black text-emerald-800 text-[10px] uppercase tracking-wider">Set Induksi ({selectedBd.set_induksi} Minit)</div>
                            <p className="text-slate-900 mt-1 font-bold leading-relaxed">{selectedRph.aktiviti_pdp.set_induksi}</p>
                          </div>
                          <div className="border-l-4 border-slate-900 pl-4">
                            <div className="font-black text-emerald-800 text-[10px] uppercase tracking-wider">Langkah 1 ({selectedBd.langkah_1} Minit)</div>
                            <p className="text-slate-900 mt-1 font-bold leading-relaxed">{selectedRph.aktiviti_pdp.langkah_1}</p>
                          </div>
                          <div className="border-l-4 border-slate-900 pl-4">
                            <div className="font-black text-emerald-800 text-[10px] uppercase tracking-wider">Langkah 2 ({selectedBd.langkah_2} Minit)</div>
                            <p className="text-slate-900 mt-1 font-bold leading-relaxed">{selectedRph.aktiviti_pdp.langkah_2}</p>
                          </div>
                          <div className="border-l-4 border-slate-900 pl-4">
                            <div className="font-black text-emerald-800 text-[10px] uppercase tracking-wider">Langkah 3 ({selectedBd.langkah_3} Minit)</div>
                            <p className="text-slate-900 mt-1 font-bold leading-relaxed">{selectedRph.aktiviti_pdp.langkah_3}</p>
                          </div>
                          <div className="border-l-4 border-slate-900 pl-4">
                            <div className="font-black text-emerald-800 text-[10px] uppercase tracking-wider">Penutup ({selectedBd.penutup} Minit)</div>
                            <p className="text-slate-900 mt-1 font-bold leading-relaxed">{selectedRph.aktiviti_pdp.penutup}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 divide-y-2 md:divide-y-0 md:divide-x-2 divide-slate-900">
                        <div className="p-4 space-y-3">
                          <div>
                            <span className="font-black text-[9px] uppercase text-slate-500 block tracking-wider mb-0.5">BBM &amp; Kaedah</span>
                            <span className="text-slate-900 font-black">{selectedRph.bbm.join(", ")} | Kaedah: {selectedRph.kaedah_pdp.join(", ")}</span>
                          </div>
                          <div>
                            <span className="font-black text-[9px] uppercase text-slate-500 block tracking-wider mb-0.5">PAK21</span>
                            <span className="text-slate-900 font-black">{selectedRph.pak21.join(", ")}</span>
                          </div>
                        </div>
                        <div className="p-4 space-y-3">
                          <div>
                            <span className="font-black text-[9px] uppercase text-slate-500 block tracking-wider mb-0.5">KBAT &amp; EMK</span>
                            <span className="text-slate-900 font-black">KBAT: {selectedRph.kbat.join(", ")} | EMK: {selectedRph.emk.join(", ")}</span>
                          </div>
                          <div>
                            <span className="font-black text-[9px] uppercase text-slate-500 block tracking-wider mb-0.5">Pentaksiran &amp; Nilai</span>
                            <span className="text-slate-900 font-black">PBD: {selectedRph.pentaksiran.join(", ")} | Nilai: {selectedRph.nilai_murni.join(", ")}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 p-4 gap-2 bg-emerald-50/30">
                        <div className="md:col-span-3 font-black text-slate-900 uppercase text-[10px] tracking-widest border-b md:border-b-0 md:pb-0 pb-1 border-slate-200">Refleksi Guru</div>
                        <div className="md:col-span-9 text-slate-900 font-black border-2 border-dashed border-emerald-500 bg-emerald-50 p-4 rounded-2xl italic leading-relaxed shadow-neo-sm-black">
                          {selectedRph.refleksi}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. TEMPLATE 2: MODEN KAD (Gaya Kontemporari) */}
                {selectedTemplate === "modern_card" && (
                  <div className="space-y-6 bg-white p-6 rounded-3xl border-2 border-slate-900 shadow-neo">
                    {/* Modern Top Hero */}
                    <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-emerald-950 text-white p-6 rounded-2xl border-2 border-slate-900 shadow-neo-sm-black flex justify-between items-center gap-4">
                      <div>
                        <span className="px-3 py-1 bg-emerald-400 text-slate-950 font-black text-[9px] uppercase tracking-widest rounded-full">
                          MODEN KAD KONTEMPORARI
                        </span>
                        <h1 className="text-2xl font-black uppercase tracking-tighter mt-2">{selectedRph.tajuk}</h1>
                        <p className="text-xs text-emerald-200 font-bold mt-1">
                          {profile.nama_guru} | {profile.nama_sekolah} ({profile.kod_sekolah})
                        </p>
                      </div>
                      {selectedRph.tajuk_jawi && (
                        <div className="font-arabic text-2xl text-amber-300 bg-black/30 border border-emerald-400/40 px-4 py-2 rounded-2xl text-right font-bold shrink-0" dir="rtl">
                          {selectedRph.tajuk_jawi}
                        </div>
                      )}
                    </div>

                    {/* Lesson Metrics Bento Card */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="bg-emerald-50 border-2 border-slate-900 p-3 rounded-2xl">
                        <span className="text-[9px] font-black uppercase text-emerald-800 tracking-wider block">Minggu &amp; Tingkatan</span>
                        <span className="text-xs font-black text-slate-900">{selectedRph.minggu} | Ting. {selectedRph.tingkatan}</span>
                      </div>
                      <div className="bg-emerald-50 border-2 border-slate-900 p-3 rounded-2xl">
                        <span className="text-[9px] font-black uppercase text-emerald-800 tracking-wider block">Kelas</span>
                        <span className="text-xs font-black text-slate-900">{selectedRph.kelas}</span>
                      </div>
                      <div className="bg-emerald-50 border-2 border-slate-900 p-3 rounded-2xl">
                        <span className="text-[9px] font-black uppercase text-emerald-800 tracking-wider block">Hari &amp; Masa</span>
                        <span className="text-xs font-black text-slate-900">{selectedRph.hari} ({selectedRph.masa})</span>
                      </div>
                      <div className="bg-emerald-50 border-2 border-slate-900 p-3 rounded-2xl">
                        <span className="text-[9px] font-black uppercase text-emerald-800 tracking-wider block">Bidang</span>
                        <span className="text-xs font-black text-slate-900">{selectedRph.bidang}</span>
                      </div>
                    </div>

                    {/* Standard Content Card */}
                    <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 space-y-4 shadow-neo-sm-black">
                      <h3 className="font-black text-xs text-slate-900 uppercase tracking-wider pb-2 border-b-2 border-slate-900 flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-emerald-700" /> Standard Kurikulum &amp; Objektif
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold text-slate-800">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <span className="text-[9px] uppercase font-black text-emerald-800 tracking-wider block mb-1">Standard Kandungan</span>
                          {selectedRph.standard_kandungan}
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <span className="text-[9px] uppercase font-black text-emerald-800 tracking-wider block mb-1">Standard Pembelajaran</span>
                          {selectedRph.standard_pembelajaran}
                        </div>
                      </div>

                      <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 text-xs">
                        <span className="font-black text-[10px] uppercase text-emerald-900 tracking-wider block mb-2">Objektif Pembelajaran:</span>
                        <ul className="space-y-1.5 pl-4 list-disc text-slate-900 font-bold">
                          {selectedRph.objektif_pembelajaran.map((obj, idx) => (
                            <li key={idx}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Visual Activity Cards Timeline */}
                    <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 space-y-4 shadow-neo-sm-black">
                      <h3 className="font-black text-xs text-slate-900 uppercase tracking-wider pb-2 border-b-2 border-slate-900 flex items-center gap-2">
                        <Layers className="h-4 w-4 text-emerald-700" /> Langkah Aktiviti Pengajaran (PdP)
                      </h3>

                      <div className="space-y-3">
                        {[
                          { title: `Set Induksi (${selectedBd.set_induksi} Minit)`, text: selectedRph.aktiviti_pdp.set_induksi, step: "1" },
                          { title: `Langkah 1 (${selectedBd.langkah_1} Minit)`, text: selectedRph.aktiviti_pdp.langkah_1, step: "2" },
                          { title: `Langkah 2 (${selectedBd.langkah_2} Minit)`, text: selectedRph.aktiviti_pdp.langkah_2, step: "3" },
                          { title: `Langkah 3 (${selectedBd.langkah_3} Minit)`, text: selectedRph.aktiviti_pdp.langkah_3, step: "4" },
                          { title: `Penutup (${selectedBd.penutup} Minit)`, text: selectedRph.aktiviti_pdp.penutup, step: "5" }
                        ].map((act, i) => (
                          <div key={i} className="flex gap-3 items-start bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                            <span className="w-6 h-6 bg-emerald-800 text-white rounded-full font-black text-xs flex items-center justify-center shrink-0">
                              {act.step}
                            </span>
                            <div>
                              <span className="font-black text-[10px] text-emerald-900 uppercase tracking-wider block">{act.title}</span>
                              <p className="text-xs text-slate-900 font-bold mt-1 leading-relaxed">{act.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Badges & Refleksi */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white border-2 border-slate-900 rounded-2xl p-4 space-y-2 text-xs font-bold">
                        <span className="font-black text-[9px] uppercase text-slate-500 tracking-wider block">Elemen Pengupayaan</span>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {selectedRph.bbm.map((b, idx) => (
                            <span key={idx} className="bg-emerald-100 text-emerald-950 border border-slate-900 text-[10px] font-black px-2 py-0.5 rounded-lg">BBM: {b}</span>
                          ))}
                          {selectedRph.pak21.map((p, idx) => (
                            <span key={idx} className="bg-blue-100 text-blue-950 border border-slate-900 text-[10px] font-black px-2 py-0.5 rounded-lg">PAK21: {p}</span>
                          ))}
                          {selectedRph.kbat.map((k, idx) => (
                            <span key={idx} className="bg-amber-100 text-amber-950 border border-slate-900 text-[10px] font-black px-2 py-0.5 rounded-lg">KBAT: {k}</span>
                          ))}
                        </div>
                      </div>

                      <div className="bg-emerald-50 border-2 border-slate-900 rounded-2xl p-4 text-xs font-bold">
                        <span className="font-black text-[9px] uppercase text-emerald-900 tracking-wider block mb-1">Refleksi Guru</span>
                        <p className="italic text-slate-900 leading-relaxed">{selectedRph.refleksi}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. TEMPLATE 3: MINIMALIS KOMPAK (1 Muka Surat) */}
                {selectedTemplate === "compact_minimal" && (
                  <div className="space-y-4 bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-neo-sm-black text-xs font-bold text-slate-900">
                    {/* Compact Top Strip */}
                    <div className="border-b-2 border-slate-900 pb-3 flex justify-between items-center">
                      <div>
                        <span className="px-2 py-0.5 bg-slate-200 text-slate-900 text-[9px] font-black uppercase rounded">KOMPAK A4</span>
                        <h2 className="text-sm font-black uppercase tracking-tight mt-1">{selectedRph.tajuk}</h2>
                        <p className="text-[10px] text-slate-600">{profile.nama_guru} | {profile.nama_sekolah} | T{selectedRph.tingkatan} ({selectedRph.kelas}) | {selectedRph.tarikh}</p>
                      </div>
                      {selectedRph.tajuk_jawi && (
                        <div className="font-arabic text-lg font-bold" dir="rtl">{selectedRph.tajuk_jawi}</div>
                      )}
                    </div>

                    {/* 2-Column Side-by-Side Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left: SK SP Objektif */}
                      <div className="space-y-3 border-r-0 md:border-r border-slate-200 pr-0 md:pr-4">
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-300">
                          <span className="font-black text-[9px] text-slate-500 uppercase block">Bidang &amp; SK</span>
                          <div>{selectedRph.bidang} - {selectedRph.standard_kandungan}</div>
                        </div>

                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-300">
                          <span className="font-black text-[9px] text-slate-500 uppercase block">Standard Pembelajaran</span>
                          <div>{selectedRph.standard_pembelajaran}</div>
                        </div>

                        <div className="bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-200">
                          <span className="font-black text-[9px] text-emerald-900 uppercase block mb-1">Objektif Pembelajaran</span>
                          <ul className="list-disc pl-4 space-y-1">
                            {selectedRph.objektif_pembelajaran.map((o, idx) => (
                              <li key={idx}>{o}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right: Aktiviti PdP */}
                      <div className="space-y-2">
                        <span className="font-black text-[9px] text-slate-500 uppercase block">Alur Langkah PdP</span>
                        <div className="space-y-1.5 text-[11px] leading-tight">
                          <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                            <span className="font-black text-emerald-800">Set Induksi: </span>{selectedRph.aktiviti_pdp.set_induksi}
                          </div>
                          <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                            <span className="font-black text-emerald-800">Langkah 1: </span>{selectedRph.aktiviti_pdp.langkah_1}
                          </div>
                          <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                            <span className="font-black text-emerald-800">Langkah 2: </span>{selectedRph.aktiviti_pdp.langkah_2}
                          </div>
                          <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                            <span className="font-black text-emerald-800">Langkah 3: </span>{selectedRph.aktiviti_pdp.langkah_3}
                          </div>
                          <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                            <span className="font-black text-emerald-800">Penutup: </span>{selectedRph.aktiviti_pdp.penutup}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Strip */}
                    <div className="pt-2 border-t border-slate-300 text-[10px] grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div>
                        <span className="font-black uppercase text-slate-500">Elemen: </span>
                        <span>BBM: {selectedRph.bbm.join(", ")} | PAK21: {selectedRph.pak21.join(", ")}</span>
                      </div>
                      <div>
                        <span className="font-black uppercase text-emerald-800">Refleksi: </span>
                        <span className="italic">{selectedRph.refleksi}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. TEMPLATE 4: PREMIUM ISLAMIK (Bingkai & Jawi) */}
                {selectedTemplate === "islamic_premium" && (
                  <div className="bg-[#fdfbf7] p-6 rounded-[28px] border-4 border-double border-emerald-950 shadow-neo space-y-6">
                    {/* Islamic Calligraphic Header */}
                    <div className="text-center space-y-2 border-b-2 border-emerald-950/30 pb-4">
                      <div className="font-arabic text-xl font-bold text-emerald-950" dir="rtl">
                        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                      </div>
                      <h1 className="text-xl font-black text-emerald-950 uppercase tracking-tight">Rancangan Pengajaran Harian (RPH) Pendidikan Islam</h1>
                      <div className="text-xs font-black text-amber-900 uppercase tracking-widest">
                        {profile.nama_sekolah} ({profile.kod_sekolah}) &bull; Sesi {profile.tahun_akademik}
                      </div>
                    </div>

                    {/* Jawi Banner Box */}
                    <div className="bg-emerald-950 text-amber-200 p-5 rounded-2xl border-2 border-amber-500/50 shadow-neo-sm-black text-center space-y-2">
                      <span className="text-[9px] font-black uppercase text-amber-300 tracking-widest block">TAJUK PENGAJARAN UTAMA</span>
                      <h2 className="text-xl font-black text-white uppercase">{selectedRph.tajuk}</h2>
                      {selectedRph.tajuk_jawi && (
                        <div className="font-arabic text-2xl text-amber-300 font-bold mt-1" dir="rtl">{selectedRph.tajuk_jawi}</div>
                      )}
                    </div>

                    {/* Metadata Strip */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-bold bg-amber-100/50 p-3.5 rounded-2xl border border-amber-300/80 text-emerald-950">
                      <div><span className="text-[9px] font-black uppercase text-amber-900 block">Ustaz / Ustazah</span>{profile.nama_guru}</div>
                      <div><span className="text-[9px] font-black uppercase text-amber-900 block">Tingkatan / Kelas</span>Ting. {selectedRph.tingkatan} ({selectedRph.kelas})</div>
                      <div><span className="text-[9px] font-black uppercase text-amber-900 block">Tarikh / Hari</span>{selectedRph.tarikh} ({selectedRph.hari})</div>
                      <div><span className="text-[9px] font-black uppercase text-amber-900 block">Bidang / Masa</span>{selectedRph.bidang} ({selectedRph.masa})</div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-4 text-xs font-bold text-slate-900">
                      <div className="bg-white p-4 rounded-2xl border-2 border-emerald-950 space-y-2 shadow-neo-sm-black">
                        <div className="font-black text-emerald-950 uppercase text-[10px] tracking-wider pb-1 border-b border-emerald-200">Standard Kandungan &amp; Pembelajaran</div>
                        <p><strong>SK:</strong> {selectedRph.standard_kandungan}</p>
                        <p><strong>SP:</strong> {selectedRph.standard_pembelajaran}</p>
                      </div>

                      <div className="bg-white p-4 rounded-2xl border-2 border-emerald-950 space-y-2 shadow-neo-sm-black">
                        <div className="font-black text-emerald-950 uppercase text-[10px] tracking-wider pb-1 border-b border-emerald-200">Objektif Pembelajaran &amp; Kriteria Kejayaan</div>
                        <ul className="list-disc pl-4 space-y-1">
                          {selectedRph.objektif_pembelajaran.map((o, idx) => (
                            <li key={idx}>{o}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white p-4 rounded-2xl border-2 border-emerald-950 space-y-3 shadow-neo-sm-black">
                        <div className="font-black text-emerald-950 uppercase text-[10px] tracking-wider pb-1 border-b border-emerald-200">Tatacara &amp; Alur Pengajaran (PdP)</div>
                        <div className="space-y-2 pl-2">
                          <div className="border-l-4 border-emerald-800 pl-3">
                            <span className="font-black text-emerald-950 text-[10px] uppercase block">Set Induksi ({selectedBd.set_induksi} Minit)</span>
                            <p className="mt-0.5">{selectedRph.aktiviti_pdp.set_induksi}</p>
                          </div>
                          <div className="border-l-4 border-emerald-800 pl-3">
                            <span className="font-black text-emerald-950 text-[10px] uppercase block">Langkah 1 ({selectedBd.langkah_1} Minit)</span>
                            <p className="mt-0.5">{selectedRph.aktiviti_pdp.langkah_1}</p>
                          </div>
                          <div className="border-l-4 border-emerald-800 pl-3">
                            <span className="font-black text-emerald-950 text-[10px] uppercase block">Langkah 2 ({selectedBd.langkah_2} Minit)</span>
                            <p className="mt-0.5">{selectedRph.aktiviti_pdp.langkah_2}</p>
                          </div>
                          <div className="border-l-4 border-emerald-800 pl-3">
                            <span className="font-black text-emerald-950 text-[10px] uppercase block">Langkah 3 ({selectedBd.langkah_3} Minit)</span>
                            <p className="mt-0.5">{selectedRph.aktiviti_pdp.langkah_3}</p>
                          </div>
                          <div className="border-l-4 border-emerald-800 pl-3">
                            <span className="font-black text-emerald-950 text-[10px] uppercase block">Penutup ({selectedBd.penutup} Minit)</span>
                            <p className="mt-0.5">{selectedRph.aktiviti_pdp.penutup}</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-amber-100/60 p-4 rounded-2xl border-2 border-emerald-950 italic text-emerald-950 font-black">
                        <span className="font-black text-[10px] uppercase text-emerald-900 tracking-wider block not-italic mb-1">Refleksi Guru:</span>
                        {selectedRph.refleksi}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
              <Eye className="h-14 w-14 text-slate-300 mb-4" />
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Tiada RPH Terpilih</h4>
              <p className="text-xs max-w-xs mt-2 font-bold leading-relaxed text-slate-500">Sila klik mana-mana RPH pada panel sebelah kiri untuk memulakan semakan pengajaran harian anda.</p>
            </div>
          )}
        </div>

      </div>

      {/* RPH TEMPLATE SELECTION MODAL */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[32px] border-4 border-slate-900 shadow-neo w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden my-auto">
            
            {/* Modal Header */}
            <div className="p-6 border-b-2 border-slate-900 flex items-center justify-between bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-100">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-800 text-white border-2 border-slate-900 rounded-2xl shadow-neo-sm-black">
                  <Palette className="h-6 w-6 text-amber-300" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-sm md:text-base uppercase tracking-tight">Pilih Template RPH Sebelum Muat Turun</h3>
                  <p className="text-xs text-slate-600 font-bold mt-0.5">Sila pilih format susun atur &amp; gaya visual RPH pilihan anda untuk muat turun Word (.doc) atau PDF.</p>
                </div>
              </div>
              <button
                onClick={() => setShowTemplateModal(false)}
                className="p-2 text-slate-900 hover:bg-slate-200 border-2 border-slate-900 rounded-xl transition-all cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Body - Template Cards Grid */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {rphTemplates.map((template) => {
                  const isSelected = selectedTemplate === template.id;
                  return (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`p-5 rounded-2xl border-2 text-left cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? "border-slate-900 bg-emerald-50/80 shadow-neo ring-2 ring-emerald-500"
                          : "border-slate-300 hover:border-slate-900 bg-white hover:bg-slate-50 hover:translate-y-[-2px] hover:shadow-neo-sm-black"
                      }`}
                    >
                      <div>
                        {/* Card Header & Badge */}
                        <div className="flex justify-between items-start mb-3">
                          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border border-slate-900 tracking-wider ${
                            isSelected ? "bg-emerald-800 text-white" : "bg-slate-100 text-slate-800"
                          }`}>
                            {template.badge}
                          </span>
                          <div className={`w-6 h-6 rounded-full border-2 border-slate-900 flex items-center justify-center ${
                            isSelected ? "bg-[#10B981] text-white" : "bg-white"
                          }`}>
                            {isSelected && <Check className="h-4 w-4 stroke-[3]" />}
                          </div>
                        </div>

                        {/* Template Name & Description */}
                        <h4 className="font-black text-sm text-slate-900">{template.name}</h4>
                        <p className="text-xs text-slate-600 font-bold mt-1.5 leading-relaxed">{template.description}</p>

                        {/* Key features bullet points */}
                        <div className="mt-4 pt-3 border-t border-slate-200 space-y-1.5">
                          {template.features.map((feat, idx) => (
                            <div key={idx} className="flex items-center gap-1.5 text-[11px] font-black text-slate-800">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recommended badge */}
                      <div className="mt-4 pt-3 border-t-2 border-dashed border-slate-200 flex items-center justify-between text-[10px] font-black text-emerald-950">
                        <span className="text-slate-500 uppercase tracking-wider text-[9px]">Sesuai Untuk:</span>
                        <span className="bg-amber-100 border border-slate-900 px-2 py-0.5 rounded text-[9px] uppercase font-bold text-slate-900">
                          {template.recommendedFor}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Modal Footer Quick Actions */}
            <div className="p-5 border-t-2 border-slate-900 bg-slate-50 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Template Dipilih:</span>
                <span className="px-3 py-1 bg-emerald-800 text-white font-black text-xs uppercase tracking-widest rounded-lg border border-slate-900">
                  {activeTemplateInfo.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedRph && (
                  <>
                    <button
                      onClick={() => {
                        exportToWord(selectedRph, selectedTemplate);
                        setShowTemplateModal(false);
                      }}
                      className="px-4 py-2.5 bg-white hover:bg-slate-100 text-emerald-950 border-2 border-slate-900 font-black text-xs uppercase tracking-widest rounded-xl shadow-neo-sm-black hover:translate-y-[-1px] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="h-4 w-4 text-emerald-800" /> Muat Turun Word (.doc)
                    </button>
                    <button
                      onClick={() => {
                        exportToPDF(selectedRph);
                        setShowTemplateModal(false);
                      }}
                      className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 border-2 border-slate-900 font-black text-xs uppercase tracking-widest rounded-xl shadow-neo hover:translate-y-[-1px] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileDown className="h-4 w-4 text-slate-950" /> Muat Turun PDF
                    </button>
                  </>
                )}
                <button
                  onClick={() => setShowTemplateModal(false)}
                  className="px-5 py-2.5 bg-[#10B981] hover:bg-[#059669] text-white border-2 border-slate-900 font-black text-xs uppercase tracking-widest rounded-xl shadow-neo-sm-black hover:translate-y-[-1px] transition-all cursor-pointer"
                >
                  Guna Template Ini
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* COMPREHENSIVE FULL EDIT RPH DIALOG BOX */}
      {isEditing && editData && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] border-4 border-slate-900 shadow-neo w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-5 border-b-2 border-slate-900 flex items-center justify-between bg-emerald-50">
              <h3 className="font-black text-slate-900 text-xs uppercase tracking-widest">Sunting RPH: {editData.tajuk}</h3>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1.5 text-slate-900 hover:bg-slate-200 border-2 border-slate-900 rounded-xl transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scroll Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
              
              {/* Header Fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Nama Kelas</label>
                  <input
                    type="text"
                    value={editData.kelas}
                    onChange={(e) => setEditData({ ...editData, kelas: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Hari Mengajar</label>
                  <input
                    type="text"
                    value={editData.hari}
                    onChange={(e) => setEditData({ ...editData, hari: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Masa Mengajar</label>
                  <input
                    type="text"
                    value={editData.masa}
                    onChange={(e) => setEditData({ ...editData, masa: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0"
                  />
                </div>
              </div>

              {/* Tajuk & SK & SP */}
              <div className="grid grid-cols-1 gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Tajuk Pengajaran (Rumi)</label>
                    <input
                      type="text"
                      value={editData.tajuk}
                      onChange={(e) => setEditData({ ...editData, tajuk: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-black bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Tajuk Pengajaran (Jawi)</label>
                    <input
                      type="text"
                      value={editData.tajuk_jawi || ""}
                      onChange={(e) => setEditData({ ...editData, tajuk_jawi: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0 text-right font-arabic"
                      dir="rtl"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Standard Kandungan (SK)</label>
                  <input
                    type="text"
                    value={editData.standard_kandungan}
                    onChange={(e) => setEditData({ ...editData, standard_kandungan: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Standard Pembelajaran (SP)</label>
                  <textarea
                    value={editData.standard_pembelajaran}
                    onChange={(e) => setEditData({ ...editData, standard_pembelajaran: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0"
                  />
                </div>
              </div>

              {/* Aktiviti PdP */}
              <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border-2 border-slate-900 shadow-neo-sm-black">
                <h4 className="font-black text-slate-900 uppercase tracking-widest text-[11px] pb-1.5 border-b border-slate-200 flex justify-between items-center">
                  <span>Langkah Aktiviti Pengajaran</span>
                  <span className="text-[10px] text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                    Masa automatik: {editBd.totalMinutes} Minit
                  </span>
                </h4>
                
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-emerald-900 uppercase tracking-wider block">
                      Set Induksi ({editBd.set_induksi} Minit)
                    </span>
                    <input
                      type="text"
                      value={editData.aktiviti_pdp.set_induksi}
                      onChange={(e) => setEditData({
                        ...editData,
                        aktiviti_pdp: { ...editData.aktiviti_pdp, set_induksi: e.target.value }
                      })}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-white text-slate-950 focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-emerald-900 uppercase tracking-wider block">
                      Langkah 1 ({editBd.langkah_1} Minit)
                    </span>
                    <textarea
                      value={editData.aktiviti_pdp.langkah_1}
                      onChange={(e) => setEditData({
                        ...editData,
                        aktiviti_pdp: { ...editData.aktiviti_pdp, langkah_1: e.target.value }
                      })}
                      rows={2}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-white text-slate-950 focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-emerald-900 uppercase tracking-wider block">
                      Langkah 2 ({editBd.langkah_2} Minit)
                    </span>
                    <textarea
                      value={editData.aktiviti_pdp.langkah_2}
                      onChange={(e) => setEditData({
                        ...editData,
                        aktiviti_pdp: { ...editData.aktiviti_pdp, langkah_2: e.target.value }
                      })}
                      rows={2}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-white text-slate-950 focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-emerald-900 uppercase tracking-wider block">
                      Langkah 3 ({editBd.langkah_3} Minit)
                    </span>
                    <textarea
                      value={editData.aktiviti_pdp.langkah_3}
                      onChange={(e) => setEditData({
                        ...editData,
                        aktiviti_pdp: { ...editData.aktiviti_pdp, langkah_3: e.target.value }
                      })}
                      rows={2}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-white text-slate-950 focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-black text-[10px] text-emerald-900 uppercase tracking-wider block">
                      Penutup ({editBd.penutup} Minit)
                    </span>
                    <input
                      type="text"
                      value={editData.aktiviti_pdp.penutup}
                      onChange={(e) => setEditData({
                        ...editData,
                        aktiviti_pdp: { ...editData.aktiviti_pdp, penutup: e.target.value }
                      })}
                      className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-white text-slate-950 focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>
              </div>

              {/* Refleksi */}
              <div className="space-y-1.5">
                <label className="font-black text-slate-900 uppercase tracking-wider text-[10px]">Refleksi Guru</label>
                <textarea
                  value={editData.refleksi}
                  onChange={(e) => setEditData({ ...editData, refleksi: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 font-bold bg-slate-50 focus:bg-white text-slate-950 focus:outline-none focus:ring-0"
                />
              </div>

            </div>

            {/* Modal Actions */}
            <div className="p-4 border-t-2 border-slate-900 bg-slate-50 flex items-center justify-end space-x-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-5 py-2.5 bg-white text-slate-900 font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 hover:bg-slate-100 transition-all"
              >
                Batal
              </button>
              <button
                onClick={saveEdit}
                className="px-6 py-2.5 bg-[#10B981] text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm-black hover:bg-[#059669] transition-all"
              >
                Simpan Perubahan
              </button>
            </div>

          </div>
        </div>
      )}

      {/* GOOGLE DRIVE AUTHORIZATION MODAL */}
      {showDriveAuthModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] border-4 border-slate-900 shadow-neo w-full max-w-md p-6 text-slate-900 space-y-5">
            <div className="p-3 bg-blue-100 text-blue-900 border-2 border-slate-900 rounded-2xl w-fit shadow-neo-sm-black">
              <Cloud className="h-6 w-6" />
            </div>

            <div>
              <h3 className="font-black text-base uppercase tracking-tight">Sambungkan Google Drive</h3>
              <p className="text-xs text-slate-600 font-bold mt-1 leading-relaxed">
                Untuk menyimpan fail PDF RPH terus ke akaun Google Drive anda, sila log masuk dan berikan kebenaran muat naik.
              </p>
            </div>

            {driveError && (
              <div className="p-3 bg-rose-100 border-2 border-slate-900 rounded-xl text-xs font-bold text-rose-950 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-700 shrink-0 mt-0.5" />
                <span>{driveError}</span>
              </div>
            )}

            <div className="pt-2 flex justify-end space-x-2">
              <button
                onClick={() => setShowDriveAuthModal(false)}
                className="px-4 py-2 bg-white text-slate-900 border-2 border-slate-900 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-slate-100 transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleConnectDrive}
                disabled={driveAuthLoading}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white border-2 border-slate-900 font-black text-xs uppercase tracking-wider rounded-xl shadow-neo-sm-black flex items-center gap-2 transition-all cursor-pointer"
              >
                {driveAuthLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                {driveAuthLoading ? "Menghubungkan..." : "Sambung Google Drive"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
