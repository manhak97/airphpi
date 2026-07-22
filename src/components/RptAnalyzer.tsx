import React, { useState, useEffect } from "react";
import { RPTEntryType } from "../types";
import { 
  Database, 
  CheckCircle, 
  Edit2, 
  Check, 
  Trash2, 
  RefreshCw, 
  Search, 
  BookOpen, 
  CheckSquare, 
  Square,
  Sparkles,
  HelpCircle
} from "lucide-react";
import { dskpDatabase } from "../data/dskp";
import { rptTingkatan1Database } from "../data/rptTingkatan1";
import { rptTingkatan2Database } from "../data/rptTingkatan2";
import { rptTingkatan3Database } from "../data/rptTingkatan3";
import { rptTingkatan4Database } from "../data/rptTingkatan4";
import { rptTingkatan5Database } from "../data/rptTingkatan5";
import { populateRptMissingFields } from "../utils/rptFallback";

interface Props {
  rptEntries: RPTEntryType[];
  onSaveRptEntries: (entries: RPTEntryType[]) => void;
  selectedForm: number;
  onFormChange: (form: number) => void;
}

export default function RptAnalyzer({ rptEntries, onSaveRptEntries, selectedForm, onFormChange }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Edit states
  const [editBidang, setEditBidang] = useState<any>("Al-Quran");
  const [editTajukJawi, setEditTajukJawi] = useState("");
  const [editTajukRumi, setEditTajukRumi] = useState("");
  const [editSK, setEditSK] = useState("");
  const [editSP, setEditSP] = useState("");
  const [editAktiviti, setEditAktiviti] = useState("");
  const [editAmali, setEditAmali] = useState("");
  const [editEMK, setEditEMK] = useState("");

  const currentFormEntries = rptEntries.filter((item) => item.tingkatan === selectedForm);

  // Auto-initialize if empty
  useEffect(() => {
    if (currentFormEntries.length === 0) {
      let defaultRPT: RPTEntryType[] = [];
      if (selectedForm === 1) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan1Database));
      } else if (selectedForm === 2) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan2Database));
      } else if (selectedForm === 3) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan3Database));
      } else if (selectedForm === 4) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan4Database));
      } else if (selectedForm === 5) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan5Database));
      }

      onSaveRptEntries([
        ...rptEntries.filter((item) => item.tingkatan !== selectedForm),
        ...populateRptMissingFields(defaultRPT)
      ]);
    }
  }, [selectedForm, rptEntries, onSaveRptEntries, currentFormEntries.length]);

  const handleResetToDefault = () => {
    if (window.confirm(`Adakah anda pasti untuk menetapkan semula (reset) Pangkalan RPT Tingkatan ${selectedForm} kepada kurikulum asal KPM? Semua perubahan tersuai anda pada tingkatan ini akan dipadamkan.`)) {
      let defaultRPT: RPTEntryType[] = [];
      if (selectedForm === 1) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan1Database));
      } else if (selectedForm === 2) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan2Database));
      } else if (selectedForm === 3) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan3Database));
      } else if (selectedForm === 4) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan4Database));
      } else if (selectedForm === 5) {
        defaultRPT = JSON.parse(JSON.stringify(rptTingkatan5Database));
      }

      onSaveRptEntries([
        ...rptEntries.filter((item) => item.tingkatan !== selectedForm),
        ...populateRptMissingFields(defaultRPT)
      ]);
    }
  };

  const handleStartEdit = (item: RPTEntryType) => {
    setEditingId(item.id);
    setEditBidang(item.bidang);
    setEditTajukJawi(item.tajuk_jawi);
    setEditTajukRumi(item.tajuk_rumi);
    setEditSK(item.standard_kandungan);
    setEditSP(item.standard_pembelajaran);
    setEditAktiviti(item.cadangan_aktiviti || "");
    setEditAmali(item.amali || "");
    setEditEMK(item.emk_perpaduan || "");
  };

  const handleSaveEdit = (id: string) => {
    onSaveRptEntries(
      rptEntries.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            bidang: editBidang,
            tajuk_jawi: editTajukJawi,
            tajuk_rumi: editTajukRumi,
            standard_kandungan: editSK,
            standard_pembelajaran: editSP,
            cadangan_aktiviti: editAktiviti,
            amali: editAmali,
            emk_perpaduan: editEMK,
            confirmed: true,
          };
        }
        return item;
      })
    );
    setEditingId(null);
  };

  const handleConfirmRow = (id: string) => {
    onSaveRptEntries(
      rptEntries.map((item) => {
        if (item.id === id) {
          return { ...item, confirmed: !item.confirmed };
        }
        return item;
      })
    );
  };

  const handleDeleteRow = (id: string) => {
    if (window.confirm("Adakah anda pasti untuk memadam minggu ini dari rancangan tahunan?")) {
      onSaveRptEntries(rptEntries.filter((item) => item.id !== id));
    }
  };

  // Filter based on search query
  const filteredEntries = currentFormEntries.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.minggu.toLowerCase().includes(q) ||
      item.bidang.toLowerCase().includes(q) ||
      item.tajuk_rumi.toLowerCase().includes(q) ||
      (item.tajuk_jawi && item.tajuk_jawi.includes(q)) ||
      item.standard_kandungan.toLowerCase().includes(q) ||
      item.standard_pembelajaran.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* HEADER CARD */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 md:p-8 shadow-neo relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-950 font-black text-[9px] uppercase tracking-wider rounded-md border border-emerald-300">
                KPM KSSM Pendidikan Islam
              </span>
              <span className="px-2.5 py-1 bg-slate-100 text-slate-800 font-black text-[9px] uppercase tracking-wider rounded-md border border-slate-300">
                Sesi Akademik 2026/2027
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tighter">Pangkalan Data RPT Automatik</h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
              Sukatan pengajaran lengkap setahun secara mingguan yang telah diprogramkan. Anda boleh menyunting tajuk atau menyusun tarikh secara terus.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black text-slate-900 uppercase tracking-wider">Tingkatan:</span>
              <select
                value={selectedForm}
                onChange={(e) => onFormChange(Number(e.target.value))}
                className="px-4 py-2 bg-white border-2 border-slate-900 rounded-xl font-black text-xs text-slate-900 focus:outline-none focus:border-emerald-600 shadow-neo-sm-black uppercase"
              >
                <option value={1}>Tingkatan 1</option>
                <option value={2}>Tingkatan 2</option>
                <option value={3}>Tingkatan 3</option>
                <option value={4}>Tingkatan 4</option>
                <option value={5}>Tingkatan 5</option>
              </select>
            </div>

            <button
              onClick={handleResetToDefault}
              className="px-4 py-2 bg-white hover:bg-slate-50 border-2 border-slate-900 rounded-xl font-black text-xs text-slate-900 flex items-center gap-2 shadow-neo-sm-black transition-all hover:translate-y-[-1px]"
              title="Set semula RPT tingkatan ini kepada versi kurikulum asal KPM"
            >
              <RefreshCw className="h-3.5 w-3.5 text-emerald-600" />
              Set Semula Kurikulum
            </button>
          </div>
        </div>
      </div>

      {/* DATABASE SEARCH AND LIST */}
      <div className="bg-white rounded-[24px] border-2 border-slate-900 overflow-hidden shadow-neo">
        <div className="p-6 border-b-2 border-slate-900 bg-[#F8FAFC] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-emerald-700 shrink-0" />
            <div>
              <h3 className="font-black text-slate-900 uppercase tracking-tight text-sm">
                Rancangan Pengajaran Tahunan (Tingkatan {selectedForm})
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Menunjukkan {filteredEntries.length} daripada {currentFormEntries.length} minggu kurikulum
              </p>
            </div>
          </div>
          
          {/* Search Box */}
          <div className="relative max-w-sm w-full md:w-72">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Cari minggu, bidang atau tajuk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border-2 border-slate-900 rounded-xl font-bold text-xs text-slate-900 focus:outline-none focus:border-emerald-600 placeholder:text-slate-400"
            />
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center border border-slate-300 mx-auto text-slate-400">
              <Search className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-black text-slate-900 uppercase tracking-tight text-sm">Tiada Minggu RPT Ditemui</h4>
              <p className="text-xs text-slate-400 font-semibold mt-1">Sila pastikan kata kunci carian anda betul atau tekan butang "Set Semula Kurikulum".</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#064E3B] text-white border-b-2 border-slate-900 text-[10px] font-black uppercase tracking-wider">
                  <th className="px-6 py-4 w-32">Minggu/Tarikh</th>
                  <th className="px-4 py-4 w-36">Bidang</th>
                  <th className="px-4 py-4 w-44 text-right">Tajuk (Jawi)</th>
                  <th className="px-4 py-4 w-48">Tajuk (Rumi)</th>
                  <th className="px-6 py-4">Standard Kandungan &amp; Standard Pembelajaran</th>
                  <th className="px-4 py-4 w-60">Cadangan Aktiviti</th>
                  <th className="px-4 py-4 w-44">Amali</th>
                  <th className="px-4 py-4 w-52">EMK &amp; Elemen Perpaduan</th>
                  <th className="px-6 py-4 text-center w-36">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-slate-150 text-xs">
                {filteredEntries.map((item) => {
                  const isEditing = editingId === item.id;
                  
                  return (
                    <tr
                      key={item.id}
                      className={`transition-colors ${
                        item.confirmed ? "bg-emerald-50/20" : "hover:bg-slate-50/50"
                      }`}
                    >
                      {/* Minggu & Tarikh */}
                      <td className="px-6 py-4 font-black text-slate-900 uppercase tracking-tight">
                        <div>{item.minggu}</div>
                        <div className="text-[10px] text-slate-400 mt-1 font-bold">{item.tarikh}</div>
                      </td>

                      {/* Bidang */}
                      <td className="px-4 py-4">
                        {isEditing ? (
                          <select
                            value={editBidang}
                            onChange={(e: any) => setEditBidang(e.target.value)}
                            className="px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-bold w-full"
                          >
                            <option value="Al-Quran">Al-Quran</option>
                            <option value="Hadis">Hadis</option>
                            <option value="Akidah">Akidah</option>
                            <option value="Fiqah">Fiqah</option>
                            <option value="Sirah">Sirah</option>
                            <option value="Akhlak Islamiah">Akhlak Islamiah</option>
                          </select>
                        ) : (
                          <span
                            className={`px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-wider border-2 border-slate-900 inline-block shadow-neo-sm-black ${
                              item.bidang === "Al-Quran"
                                ? "bg-blue-100 text-blue-900"
                                : item.bidang === "Hadis"
                                ? "bg-indigo-100 text-indigo-900"
                                : item.bidang === "Akidah"
                                ? "bg-purple-100 text-purple-900"
                                : item.bidang === "Fiqah"
                                ? "bg-amber-100 text-amber-900"
                                : item.bidang === "Sirah"
                                ? "bg-teal-100 text-teal-900"
                                : "bg-emerald-100 text-emerald-900"
                            }`}
                          >
                            {item.bidang}
                          </span>
                        )}
                      </td>

                      {/* Tajuk Jawi */}
                      <td className="px-4 py-4 text-right text-lg text-slate-900">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editTajukJawi}
                            onChange={(e) => setEditTajukJawi(e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs text-right font-semibold font-arabic"
                            dir="rtl"
                          />
                        ) : (
                          <span className="font-bold text-slate-900 leading-relaxed font-arabic">{item.tajuk_jawi || "-"}</span>
                        )}
                      </td>

                      {/* Tajuk Rumi */}
                      <td className="px-4 py-4">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editTajukRumi}
                            onChange={(e) => setEditTajukRumi(e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-black text-slate-900 uppercase tracking-tight"
                          />
                        ) : (
                          <span className="font-black text-slate-900 uppercase tracking-tight text-xs">{item.tajuk_rumi}</span>
                        )}
                      </td>

                      {/* SK & SP */}
                      <td className="px-6 py-4 space-y-1.5">
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={editSK}
                              onChange={(e) => setEditSK(e.target.value)}
                              placeholder="Standard Kandungan"
                              className="w-full px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-semibold"
                            />
                            <textarea
                              value={editSP}
                              onChange={(e) => setEditSP(e.target.value)}
                              placeholder="Standard Pembelajaran"
                              rows={2}
                              className="w-full px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-semibold"
                            />
                          </div>
                        ) : (
                          <div>
                            <div className="font-black text-slate-900 uppercase text-xs tracking-tight">{item.standard_kandungan}</div>
                            <div className="text-[11px] text-slate-500 mt-1.5 max-w-xl font-medium leading-relaxed" title={item.standard_pembelajaran}>
                              {item.standard_pembelajaran}
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Cadangan Aktiviti */}
                      <td className="px-4 py-4 space-y-1.5">
                        {isEditing ? (
                          <textarea
                            value={editAktiviti}
                            onChange={(e) => setEditAktiviti(e.target.value)}
                            placeholder="Cadangan Aktiviti"
                            rows={3}
                            className="w-full px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-semibold"
                          />
                        ) : (
                          <div className="text-[11px] text-slate-500 font-medium leading-relaxed whitespace-pre-line">
                            {item.cadangan_aktiviti || "-"}
                          </div>
                        )}
                      </td>

                      {/* Amali */}
                      <td className="px-4 py-4 space-y-1.5">
                        {isEditing ? (
                          <textarea
                            value={editAmali}
                            onChange={(e) => setEditAmali(e.target.value)}
                            placeholder="Amali"
                            rows={2}
                            className="w-full px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-semibold"
                          />
                        ) : (
                          <div className="text-[11px] text-slate-500 font-medium leading-relaxed whitespace-pre-line">
                            {item.amali || "-"}
                          </div>
                        )}
                      </td>

                      {/* EMK & Elemen Perpaduan */}
                      <td className="px-4 py-4 space-y-1.5">
                        {isEditing ? (
                          <textarea
                            value={editEMK}
                            onChange={(e) => setEditEMK(e.target.value)}
                            placeholder="EMK & Elemen Perpaduan"
                            rows={2}
                            className="w-full px-2.5 py-1.5 bg-white border-2 border-slate-900 rounded-xl text-xs font-semibold"
                          />
                        ) : (
                          <div className="text-[11px] text-slate-500 font-medium leading-relaxed whitespace-pre-line">
                            {item.emk_perpaduan || "-"}
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-1.5">
                          {isEditing ? (
                            <button
                              onClick={() => handleSaveEdit(item.id)}
                              className="p-2 bg-[#10B981] hover:bg-[#059669] text-white rounded-xl border-2 border-slate-900 shadow-neo-sm-black transition-all"
                              title="Simpan"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                          ) : (
                            <>
                              <button
                                onClick={() => handleConfirmRow(item.id)}
                                className={`p-2 border-2 rounded-xl transition-all shadow-neo-sm-black ${
                                  item.confirmed
                                    ? "bg-emerald-100 border-slate-900 text-emerald-950 hover:bg-emerald-200"
                                    : "bg-white border-slate-300 text-slate-400 hover:border-slate-900 hover:text-slate-900"
                                }`}
                                title={item.confirmed ? "Nyah-sahkan" : "Sahkan [Betul]"}
                              >
                                {item.confirmed ? <CheckSquare className="h-4 w-4 text-emerald-700" /> : <Square className="h-4 w-4" />}
                              </button>
                              <button
                                onClick={() => handleStartEdit(item)}
                                className="p-2 border-2 border-slate-300 bg-white text-slate-500 hover:border-slate-900 hover:text-slate-900 rounded-xl transition-all shadow-neo-sm-black"
                                title="Edit"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => handleDeleteRow(item.id)}
                            className="p-2 border-2 border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:border-slate-900 rounded-xl transition-all shadow-neo-sm-black"
                            title="Padam"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
