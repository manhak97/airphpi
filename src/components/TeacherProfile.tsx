import React, { useState } from "react";
import { TeacherProfileType } from "../types";
import { User, School, BookOpen, Calendar, Image as ImageIcon, Save, ShieldCheck } from "lucide-react";

interface Props {
  profile: TeacherProfileType;
  onSave: (profile: TeacherProfileType) => void;
}

export default function TeacherProfile({ profile, onSave }: Props) {
  const [formData, setFormData] = useState<TeacherProfileType>({ ...profile });
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setStatusMsg("Profil berjaya dikemaskini!");
    setTimeout(() => setStatusMsg(""), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logo_sekolah: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Form Card */}
      <div className="bg-white rounded-[32px] border-2 border-slate-900 p-6 md:p-10 shadow-neo">
        <div className="flex items-center space-x-4 mb-8 pb-4 border-b-2 border-slate-900">
          <div className="p-3 bg-emerald-100 text-emerald-950 border-2 border-slate-900 rounded-2xl shadow-neo-sm-black">
            <User className="h-6 w-6 text-slate-900" id="profile-icon" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tighter">Profil Guru &amp; Maklumat Sekolah</h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Maklumat ini dimasukkan secara rasmi pada penjanaan fail RPH.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Nama Guru */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <User className="h-4 w-4 text-emerald-850" /> Nama Guru
              </label>
              <input
                type="text"
                value={formData.nama_guru}
                onChange={(e) => setFormData({ ...formData, nama_guru: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 font-bold text-sm text-slate-800 bg-white shadow-sm"
                placeholder="Masukkan nama penuh"
                required
              />
            </div>

            {/* Nama Sekolah */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <School className="h-4 w-4 text-emerald-850" /> Nama Sekolah
              </label>
              <input
                type="text"
                value={formData.nama_sekolah}
                onChange={(e) => setFormData({ ...formData, nama_sekolah: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 font-bold text-sm text-slate-800 bg-white shadow-sm"
                placeholder="Masukkan nama sekolah"
                required
              />
            </div>

            {/* Kod Sekolah */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-850" /> Kod Sekolah
              </label>
              <input
                type="text"
                value={formData.kod_sekolah}
                onChange={(e) => setFormData({ ...formData, kod_sekolah: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 font-bold text-sm text-slate-800 bg-white shadow-sm"
                placeholder="Contoh: AEA1234"
                required
              />
            </div>

            {/* Mata Pelajaran */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-emerald-850" /> Mata Pelajaran
              </label>
              <input
                type="text"
                value={formData.mata_pelajaran}
                disabled
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-900 bg-slate-100/80 text-slate-500 text-sm font-black uppercase tracking-wider cursor-not-allowed"
              />
            </div>

            {/* Tahun Akademik */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-emerald-850" /> Tahun Akademik
              </label>
              <select
                value={formData.tahun_akademik}
                onChange={(e) => setFormData({ ...formData, tahun_akademik: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-900 focus:outline-none focus:border-emerald-600 font-bold text-sm text-slate-800 bg-white shadow-sm"
              >
                <option value="2026/2027">2026/2027</option>
                <option value="2027/2028">2027/2028</option>
                <option value="2028/2029">2028/2029</option>
              </select>
            </div>

            {/* Logo Sekolah */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <ImageIcon className="h-4 w-4 text-emerald-850" /> Logo Sekolah (.png/.jpg)
              </label>
              <div className="flex items-center space-x-4">
                {formData.logo_sekolah && (
                  <img
                    src={formData.logo_sekolah}
                    alt="Logo Sekolah"
                    className="h-14 w-14 object-contain rounded-xl border-2 border-slate-900 p-1 bg-white shadow-neo-sm-black"
                  />
                )}
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                    id="logo-upload-input"
                  />
                  <label
                    htmlFor="logo-upload-input"
                    className="inline-flex items-center px-4 py-2.5 rounded-xl border-2 border-slate-900 hover:bg-slate-50 text-slate-900 text-xs font-black uppercase tracking-widest cursor-pointer transition-colors shadow-neo-sm-black bg-white"
                  >
                    Muat Naik Logo Baru
                  </label>
                  <p className="text-[10px] text-slate-500 font-semibold mt-1">Logo disimpan dan dipaparkan dalam fail RPH rasmi.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex items-center justify-between border-t-2 border-slate-900">
            {statusMsg ? (
              <span className="text-xs text-emerald-600 font-black uppercase tracking-wider animate-pulse">
                {statusMsg}
              </span>
            ) : (
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Sinkronisasi pelayan aktif secara selamat.
              </span>
            )}
            <button
              type="submit"
              className="px-6 py-3 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm hover:translate-y-[-2px] hover:translate-x-[-1px] transition-all"
            >
              <Save className="h-4 w-4 inline-block mr-1" /> Simpan Profil
            </button>
          </div>
        </form>
      </div>

      {/* Profil Preview Card */}
      <div className="bg-[#064E3B] text-white rounded-[32px] p-8 border-2 border-slate-900 shadow-neo relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-12 translate-x-12">
          <BookOpen className="h-64 w-64 text-white" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex items-center space-x-5">
            {formData.logo_sekolah ? (
              <img
                src={formData.logo_sekolah}
                alt="Logo Preview"
                className="h-16 w-16 object-contain bg-white rounded-2xl p-1 shadow-neo-sm-black border-2 border-slate-900"
              />
            ) : (
              <div className="h-16 w-16 bg-emerald-800 border-2 border-slate-900 rounded-2xl flex items-center justify-center text-xl font-bold shadow-neo-sm-black">
                🏫
              </div>
            )}
            <div>
              <div className="text-[9px] bg-emerald-800/80 border border-white/20 text-emerald-300 font-black tracking-widest uppercase mb-1.5 px-2.5 py-1 rounded-md inline-block">
                Guru Pendidikan Islam KSSM
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none">{formData.nama_guru || "Nama Guru Kosong"}</h3>
              <p className="text-xs text-emerald-200 mt-2 font-bold uppercase tracking-wider">{formData.nama_sekolah} ({formData.kod_sekolah})</p>
            </div>
          </div>
          <div className="text-right flex md:flex-col justify-between w-full md:w-auto items-center md:items-end border-t border-emerald-800/50 md:border-t-0 pt-4 md:pt-0">
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Tahun Akademik</span>
            <span className="text-xl font-black text-white">{formData.tahun_akademik}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
