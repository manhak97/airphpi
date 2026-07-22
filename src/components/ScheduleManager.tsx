import React, { useState } from "react";
import { ScheduleSlot } from "../types";
import { Calendar, Plus, Trash2, Clock, BookOpen, AlertCircle } from "lucide-react";

interface Props {
  schedules: ScheduleSlot[];
  onSaveSchedules: (schedules: ScheduleSlot[]) => void;
}

const HARI_OPTIONS = [
  "Ahad",
  "Isnin",
  "Selasa",
  "Rabu",
  "Khamis",
  "Jumaat",
  "Sabtu"
];

const TINGKATAN_OPTIONS = [1, 2, 3, 4, 5];

export default function ScheduleManager({ schedules, onSaveSchedules }: Props) {
  const [tingkatan, setTingkatan] = useState<number>(4);
  const [kelas, setKelas] = useState("");
  const [hari, setHari] = useState("Ahad");
  const [masaMula, setMasaMula] = useState("08:00");
  const [masaTamat, setMasaTamat] = useState("09:30");
  const [jamSeminggu, setJamSeminggu] = useState<number>(1.5);
  const [errorMsg, setErrorMsg] = useState("");

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kelas.trim()) {
      setErrorMsg("Sila isi nama kelas (contoh: Juara).");
      return;
    }
    setErrorMsg("");

    const newSlot: ScheduleSlot = {
      id: `sch-${Date.now()}`,
      tingkatan,
      kelas: `${tingkatan} ${kelas.trim()}`,
      hari,
      masa_mula: masaMula,
      masa_tamat: masaTamat,
      jam_seminggu: Number(jamSeminggu) || 1.5
    };

    onSaveSchedules([...schedules, newSlot]);
    setKelas("");
  };

  const handleDeleteSlot = (id: string) => {
    onSaveSchedules(schedules.filter((s) => s.id !== id));
  };

  // Group by Hari
  const sortedHari = [...HARI_OPTIONS];
  const schedulesByDay = sortedHari.reduce((acc, h) => {
    const slots = schedules.filter((s) => s.hari === h);
    if (slots.length > 0) {
      acc[h] = slots.sort((a, b) => a.masa_mula.localeCompare(b.masa_mula));
    }
    return acc;
  }, {} as Record<string, ScheduleSlot[]>);

  // Total teaching hours
  const totalWaktu = schedules.reduce((acc, s) => acc + s.jam_seminggu, 0);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ADD NEW SCHEDULE SLOT FORM */}
        <div className="lg:col-span-1 bg-white rounded-[24px] border-2 border-slate-900 p-6 shadow-neo h-fit">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b-2 border-slate-900">
            <Plus className="h-5 w-5 text-slate-900 shrink-0" />
            <h3 className="font-black text-slate-900 uppercase tracking-tighter text-sm">Tambah Jadual Mengajar</h3>
          </div>

          <form onSubmit={handleAddSlot} className="space-y-4">
            
            {/* Tingkatan */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 block">Tingkatan</label>
              <div className="grid grid-cols-5 gap-1.5">
                {TINGKATAN_OPTIONS.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setTingkatan(num)}
                    className={`py-2 rounded-xl text-center text-xs font-black border-2 transition-all ${
                      tingkatan === num
                        ? "bg-[#10B981] text-white border-slate-900 shadow-neo-sm-black"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    T{num}
                  </button>
                ))}
              </div>
            </div>

            {/* Nama Kelas */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 block">Nama Kelas</label>
              <div className="flex items-center space-x-2">
                <span className="text-slate-500 font-black text-xs uppercase tracking-wider bg-slate-100 px-2 py-2 border-2 border-slate-900 rounded-xl">
                  Ting. {tingkatan}
                </span>
                <input
                  type="text"
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                  placeholder="e.g. Juara"
                  className="flex-1 px-3 py-2.5 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 text-slate-900 text-xs font-bold"
                />
              </div>
            </div>

            {/* Hari */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 block">Hari Mengajar</label>
              <select
                value={hari}
                onChange={(e) => setHari(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 text-slate-900 text-xs font-bold bg-white"
              >
                {HARI_OPTIONS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>

            {/* Masa */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-900 block">Masa Mula</label>
                <input
                  type="time"
                  value={masaMula}
                  onChange={(e) => setMasaMula(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 text-slate-900 text-xs font-bold bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-900 block">Masa Tamat</label>
                <input
                  type="time"
                  value={masaTamat}
                  onChange={(e) => setMasaTamat(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 text-slate-900 text-xs font-bold bg-white"
                />
              </div>
            </div>

            {/* Jumlah Waktu */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 block">Jumlah Waktu (Jam Seminggu)</label>
              <input
                type="number"
                min="0.5"
                max="10"
                step="0.5"
                value={jamSeminggu}
                onChange={(e) => setJamSeminggu(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 text-slate-900 text-xs font-bold"
              />
              <span className="text-[10px] text-slate-500 font-semibold block leading-normal">
                💡 Boleh dilaraskan dengan gandaan 0.5 jam (cth: 1.5 untuk kelas sejam setengah).
              </span>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 text-rose-800 border-2 border-rose-300 rounded-xl text-xs flex items-center gap-1.5 font-bold">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#10B981] hover:bg-[#059669] text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm hover:translate-y-[-2px] transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="h-4 w-4" /> Tambah Slot Jadual
            </button>
          </form>
        </div>

        {/* TIMETABLE VIEW */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[24px] border-2 border-slate-900 p-6 md:p-8 shadow-neo">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-slate-900">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-slate-900" />
                <h3 className="font-black text-slate-900 uppercase tracking-tighter text-base">Jadual Pembelajaran Seminggu</h3>
              </div>
              <div className="px-4 py-1.5 bg-[#F8FAFC] border-2 border-slate-900 rounded-xl text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-neo-sm-black shrink-0">
                <Clock className="h-4 w-4" />
                JUMLAH: {totalWaktu} JAM SEMINGGU
              </div>
            </div>

            {schedules.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-14 h-14 bg-slate-50 border-2 border-dashed border-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-6 w-6 text-slate-400" />
                </div>
                <h4 className="text-sm font-black text-slate-700 uppercase tracking-wider">Tiada Jadual Pembelajaran</h4>
                <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto font-semibold">Sila isi borang di sebelah kiri untuk menambah jadual mengajar mingguan anda.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {Object.keys(schedulesByDay).map((day) => (
                  <div key={day} className="border-2 border-slate-900 rounded-2xl overflow-hidden shadow-neo-sm-black bg-white">
                    <div className="bg-[#064E3B] text-white px-5 py-3 border-b-2 border-slate-900 flex justify-between items-center">
                      <span className="font-black text-xs uppercase tracking-widest">{day}</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-950 font-black px-2.5 py-0.5 rounded border border-slate-950 uppercase">
                        {schedulesByDay[day].length} SLOT
                      </span>
                    </div>
                    <div className="divide-y-2 divide-slate-150">
                      {schedulesByDay[day].map((slot) => (
                        <div key={slot.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-emerald-100 border-2 border-slate-900 text-emerald-950 rounded-xl flex items-center justify-center text-xs font-black shadow-neo-sm-black">
                              T{slot.tingkatan}
                            </div>
                            <div>
                              <div className="text-xs font-black text-slate-950 uppercase tracking-tight">{slot.kelas}</div>
                              <div className="text-[10px] text-slate-500 flex items-center gap-1.5 mt-1 font-semibold">
                                <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                <span className="bg-slate-100 text-slate-800 border border-slate-200 px-1.5 py-0.5 rounded font-bold">
                                  {slot.masa_mula} - {slot.masa_tamat}
                                </span>
                                <span className="text-slate-400">({slot.jam_seminggu} Jam)</span>
                              </div>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => handleDeleteSlot(slot.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 rounded-xl transition-all"
                            title="Padam Slot"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
