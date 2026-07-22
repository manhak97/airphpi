import React, { useState } from "react";
import { dskpDatabase, DSKPEntry } from "../data/dskp";
import { Search, BookOpen, Layers, Check, Copy } from "lucide-react";

export default function DskpDatabase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedForm, setSelectedForm] = useState<number | "all">("all");
  const [selectedBidang, setSelectedBidang] = useState<string | "all">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredDskp = dskpDatabase.filter((d) => {
    const matchesSearch =
      d.tajuk.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.standard_kandungan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.standard_pembelajaran.some((sp) => sp.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesForm = selectedForm === "all" || d.tingkatan === selectedForm;
    const matchesBidang = selectedBidang === "all" || d.bidang === selectedBidang;

    return matchesSearch && matchesForm && matchesBidang;
  });

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Search Header */}
      <div className="bg-white rounded-[32px] border-2 border-slate-900 p-6 md:p-8 shadow-neo">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tighter flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-emerald-800" />
              Pangkalan Data DSKP Pendidikan Islam KSSM (Tingkatan 1-5)
            </h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Rujukan rasmi Standard Kandungan (SK) dan Standard Pembelajaran (SP) kurikulum kebangsaan.</p>
          </div>
        </div>

        {/* Filters Panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Keyword Search */}
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-900" />
            <input
              type="text"
              placeholder="Cari bidang, tajuk atau lajur pembelajaran..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-900 text-slate-900 text-xs font-bold bg-slate-50 focus:bg-white focus:outline-none focus:ring-0"
            />
          </div>

          {/* Form Selector */}
          <div className="md:col-span-3">
            <select
              value={selectedForm}
              onChange={(e) => setSelectedForm(e.target.value === "all" ? "all" : Number(e.target.value))}
              className="w-full px-4 py-3 bg-white border-2 border-slate-900 rounded-xl font-black text-xs text-slate-900 focus:outline-none focus:ring-0 shadow-neo-sm-black"
            >
              <option value="all">Semua Tingkatan</option>
              <option value={1}>Tingkatan 1</option>
              <option value={2}>Tingkatan 2</option>
              <option value={3}>Tingkatan 3</option>
              <option value={4}>Tingkatan 4</option>
              <option value={5}>Tingkatan 5</option>
            </select>
          </div>

          {/* Bidang Selector */}
          <div className="md:col-span-3">
            <select
              value={selectedBidang}
              onChange={(e) => setSelectedBidang(e.target.value)}
              className="w-full px-4 py-3 bg-white border-2 border-slate-900 rounded-xl font-black text-xs text-slate-900 focus:outline-none focus:ring-0 shadow-neo-sm-black"
            >
              <option value="all">Semua Bidang</option>
              <option value="Al-Quran">Al-Quran</option>
              <option value="Hadis">Hadis</option>
              <option value="Akidah">Akidah</option>
              <option value="Fiqah">Fiqah</option>
              <option value="Sirah">Sirah</option>
              <option value="Akhlak Islamiah">Akhlak Islamiah</option>
            </select>
          </div>

        </div>
      </div>

      {/* DSKP Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDskp.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-[24px] border-2 border-slate-900 p-12 text-center text-slate-400 shadow-neo">
            <Layers className="h-10 w-10 text-slate-400 mx-auto mb-3" />
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Tiada rekod DSKP dijumpai</h4>
            <p className="text-xs text-slate-500 font-bold mt-1">Cuba laraskan penapis carian atau tukar kata kunci anda.</p>
          </div>
        ) : (
          filteredDskp.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-[24px] border-2 border-slate-900 p-6 shadow-neo hover:translate-y-[-2px] transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Bidang Badge & Form */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-black border uppercase tracking-wider ${
                      entry.bidang === "Al-Quran"
                        ? "bg-blue-100 text-blue-950 border-slate-950"
                        : entry.bidang === "Hadis"
                        ? "bg-indigo-100 text-indigo-950 border-slate-950"
                        : entry.bidang === "Akidah"
                        ? "bg-purple-100 text-purple-950 border-slate-950"
                        : entry.bidang === "Fiqah"
                        ? "bg-amber-100 text-amber-950 border-slate-950"
                        : entry.bidang === "Sirah"
                        ? "bg-teal-100 text-teal-950 border-slate-950"
                        : "bg-emerald-100 text-emerald-950 border-slate-950"
                    }`}
                  >
                    {entry.bidang}
                  </span>
                  
                  <span className="text-[10px] font-black text-emerald-950 bg-emerald-100 border border-slate-950 px-2.5 py-0.5 rounded-lg uppercase">
                    TINGKATAN {entry.tingkatan}
                  </span>
                </div>

                {/* Tajuk */}
                <div>
                  <h3 className="font-black text-sm text-slate-900 uppercase tracking-tight">{entry.tajuk}</h3>
                </div>

                {/* Standard Kandungan block */}
                <div className="p-4 bg-slate-50 border-2 border-slate-900 rounded-xl space-y-1 relative group shadow-neo-sm-black">
                  <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block">Standard Kandungan</span>
                  <p className="text-xs font-bold text-slate-900 leading-relaxed pr-8">{entry.standard_kandungan}</p>
                  
                  <button
                    onClick={() => handleCopyText(entry.standard_kandungan, entry.id + "-sk")}
                    className="absolute right-3 top-3 p-1.5 bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-neo-sm-black"
                    title="Salin Standard Kandungan"
                  >
                    {copiedId === entry.id + "-sk" ? <Check className="h-3.5 w-3.5 text-emerald-800" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {/* Standard Pembelajaran block */}
                <div className="space-y-2">
                  <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest block">Standard Pembelajaran</span>
                  <div className="space-y-2 pl-3.5 border-l-4 border-slate-900">
                    {entry.standard_pembelajaran.map((sp, idx) => (
                      <div key={idx} className="text-[11px] text-slate-800 font-bold leading-relaxed flex items-start gap-1.5 group relative pr-8">
                        <span className="font-black text-emerald-800 shrink-0">•</span>
                        <span>{sp}</span>
                        <button
                          onClick={() => handleCopyText(sp, entry.id + "-sp-" + idx)}
                          className="absolute right-0 top-0 p-1.5 bg-white border border-slate-200 text-slate-900 hover:bg-slate-100 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Salin Pembelajaran"
                        >
                          {copiedId === entry.id + "-sp-" + idx ? <Check className="h-3 w-3 text-emerald-800" /> : <Copy className="h-3 w-3" />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}
