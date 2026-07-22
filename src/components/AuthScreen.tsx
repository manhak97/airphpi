import React, { useState } from "react";
// @ts-ignore
import airphLogo from "../assets/images/airph_logo_1784081242651.jpg";
import { 
  auth, 
  googleLoginProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  setGoogleAccessToken,
  GoogleAuthProvider,
  isCustom
} from "../firebase";
import { motion } from "motion/react";
import { 
  Mail, 
  Lock, 
  Sparkles, 
  AlertCircle, 
  ArrowRight, 
  Chrome, 
  HelpCircle,
  CheckCircle2,
  Database,
  Cloud,
  Check,
  User,
  Info
} from "lucide-react";

export default function AuthScreen({ 
  onGuestLogin
}: { 
  onGuestLogin: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [authType, setAuthType] = useState<"firebase" | "guest">("firebase");

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (authType === "firebase") {
        if (mode === "login") {
          await signInWithEmailAndPassword(auth, email, password);
          if (rememberMe) {
            localStorage.setItem("ai_rph_remember_user", "true");
          }
        } else if (mode === "register") {
          if (password.length < 6) {
            throw new Error("Kata laluan mestilah sekurang-kurangnya 6 aksara.");
          }
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          if (fullName.trim() && userCredential.user) {
            try {
              await updateProfile(userCredential.user, {
                displayName: fullName.trim()
              });
            } catch (pErr) {
              console.warn("Gagal mengemaskini nama profil:", pErr);
            }
          }
          setMessage("Akaun berjaya didaftarkan! Melog masuk ke sistem...");
        } else {
          // Forgot password
          if (!email) {
            throw new Error("Sila masukkan alamat emel anda.");
          }
          await sendPasswordResetEmail(auth, email);
          setMessage("Pautan penetapan semula kata laluan telah dihantar ke emel anda.");
        }
      }
    } catch (err: any) {
      console.error("Auth error:", err);
      let errorMsg = err.message || "Berlaku ralat ketika log masuk.";
      
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        errorMsg = "Emel atau kata laluan salah. Sila semak semula atau gunakan Mod Tetamu di tab sebelah.";
      } else if (err.code === "auth/email-already-in-use") {
        errorMsg = "Emel ini telah digunakan oleh akaun lain. Sila log masuk atau guna emel lain.";
      } else if (err.code === "auth/invalid-email") {
        errorMsg = "Format emel tidak sah.";
      } else if (err.code === "auth/weak-password") {
        errorMsg = "Kata laluan terlalu lemah (minima 6 aksara).";
      } else if (err.code === "auth/network-request-failed") {
        errorMsg = "Tiada sambungan internet atau rangkaian Firebase gagal dihubungi. Sila periksa rangkaian anda.";
      } else if (err.code === "auth/quota-exceeded") {
        errorMsg = "Had kuota Firebase projek telah melebihi had (Quota exceeded). Sila cuba lagi seketika atau gunakan Firebase sendiri.";
      } else if (err.code === "auth/unauthorized-domain" || err.message?.toLowerCase().includes("unauthorized domain") || err.message?.toLowerCase().includes("unauthorized-domain")) {
        errorMsg = `Ralat Domain (auth/unauthorized-domain): Domain '${window.location.hostname}' belum didaftarkan di Firebase Console. Sila tambah domain '${window.location.hostname}' ke dalam senarai 'Authorized domains' di Settings -> Authorized Domains pada Firebase Console anda. Atau selesaikan dengan menyambungkan projek Firebase tersendiri di menu Tetapan Kawalan.`;
      } else if (err.code === "auth/operation-not-allowed") {
        errorMsg = "Pembekal log masuk emel/password atau Google belum diaktifkan di Firebase Console anda. Sila dayakan di Firebase Console -> Authentication -> Sign-in method, atau beralih ke Mod Tetamu.";
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleLoginProvider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        setGoogleAccessToken(credential.accessToken);
      }
    } catch (err: any) {
      console.error("Google Sign-in error:", err);
      if (err.code === "auth/popup-blocked") {
        setError("Popup disekat oleh pelayar anda. Sila benarkan popup atau gunakan log masuk emel.");
      } else if (err.code === "auth/popup-closed-by-user") {
        setError("Log masuk dibatalkan oleh pengguna.");
      } else if (err.code === "auth/unauthorized-domain" || err.message?.toLowerCase().includes("unauthorized domain") || err.message?.toLowerCase().includes("unauthorized-domain")) {
        setError(`Ralat Domain (auth/unauthorized-domain): Domain '${window.location.hostname}' belum didaftarkan di Firebase Console. Sila hubungkan projek Firebase peribadi anda di menu Tetapan Kawalan untuk menyelesaikan ralat ini sepenuhnya.`);
      } else if (err.code === "auth/operation-not-allowed") {
        setError("Pembekal Google Sign-In belum diaktifkan di Firebase Console anda. Sila dayakan di Firebase Console -> Authentication -> Sign-in method.");
      } else {
        setError("Gagal log masuk dengan Google. Anda digalakkan melog masuk menggunakan emel atau membuka aplikasi dalam tab baharu (butang di atas kanan) untuk membolehkan pop-up berfungsi.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header Info */}
      <div className="mx-auto max-w-md w-full text-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-center items-center gap-3 mb-2"
        >
          <img
            src={airphLogo}
            alt="aiRPH Logo"
            className="h-20 w-20 rounded-2xl shadow-neo border-2 border-slate-900 object-cover"
            referrerPolicy="no-referrer"
          />
          <span className="font-sans font-black text-slate-900 text-3xl tracking-tight uppercase">
            ai<span className="text-[#10B981]">RPH</span>
          </span>
        </motion.div>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider max-w-xs mx-auto">
          Pendidikan Islam KSSM
        </p>
      </div>

      {/* Main Auth Card */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white py-8 px-4 shadow-neo rounded-[36px] border-2 border-slate-900 sm:px-10 relative overflow-hidden"
        >
          {/* Top Decorative Line */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#064E3B]" />

          {/* Tab Selector: Akaun Guru vs Guest Mode */}
          <div className="grid grid-cols-2 bg-slate-100 p-1.5 rounded-[20px] mb-6 border border-slate-200">
            <button
              type="button"
              onClick={() => {
                setAuthType("firebase");
                setError("");
                setMessage("");
              }}
              className={`text-center py-2.5 text-xs font-black rounded-xl transition-all flex flex-col items-center justify-center gap-1 ${
                authType === "firebase" 
                  ? "bg-white text-emerald-900 shadow-sm border border-slate-200" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <div className="flex items-center gap-1">
                <Cloud className="h-3.5 w-3.5 text-emerald-600" />
                <span>AKAUN GURU</span>
              </div>
              <span className="text-[9px] font-semibold opacity-60">Google & Emel Cloud</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthType("guest");
                setError("");
                setMessage("");
              }}
              className={`text-center py-2.5 text-xs font-black rounded-xl transition-all flex flex-col items-center justify-center gap-1 ${
                authType === "guest" 
                  ? "bg-white text-emerald-900 shadow-sm border border-slate-200" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <div className="flex items-center gap-1">
                <Database className="h-3.5 w-3.5" />
                <span>MOD TETAMU</span>
              </div>
              <span className="text-[9px] font-semibold opacity-60">Tanpa Daftar & Akaun</span>
            </button>
          </div>

          <div className="mb-6 text-center">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              {authType === "guest" ? "Free Trial (Had RPH)" : (
                <>
                  {mode === "login" && "Log Masuk Akaun Guru"}
                  {mode === "register" && "Daftar Akaun Guru Baru"}
                  {mode === "forgot" && "Set Semula Kata Laluan"}
                </>
              )}
            </h2>
            <p className="text-[11px] text-slate-500 font-semibold mt-1">
              {authType === "guest" 
                ? "Bebas digunakan serta-merta tanpa pendaftaran." 
                : "Log masuk dengan Google atau daftar emel untuk penyegerakan Cloud."}
            </p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-4 bg-rose-50 rounded-2xl border-2 border-rose-200 flex items-start gap-2.5 text-rose-800 text-xs font-bold leading-normal"
            >
              <AlertCircle className="h-4.5 w-4.5 shrink-0 text-rose-600 mt-0.5" />
              <div>{error}</div>
            </motion.div>
          )}

          {message && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-200 flex items-start gap-2.5 text-emerald-800 text-xs font-bold"
            >
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600 mt-0.5" />
              <div>{message}</div>
            </motion.div>
          )}

          {/* GUEST MODE VIEW */}
          {authType === "guest" && (
            <div className="space-y-6">
              <div className="bg-[#064E3B]/5 border border-[#064E3B]/10 rounded-2xl p-4 space-y-3 text-xs text-emerald-950 font-bold">
                <span className="text-[10px] uppercase tracking-wider text-emerald-800 font-black block">Faedah Mod Tetamu:</span>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <Check className="h-4 w-4 text-emerald-650 shrink-0 mt-0.5" />
                    <span>Mencipta dan mengurus sehingga 3 RPH pintar Pendidikan Islam.</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <Check className="h-4 w-4 text-emerald-650 shrink-0 mt-0.5" />
                    <span>Menyimpan maklumat Profil Guru dan Kelas secara selamat di peranti.</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <Check className="h-4 w-4 text-emerald-650 shrink-0 mt-0.5" />
                    <span>Jadual Mengajar automatik berasaskan hari & tingkatan.</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <Check className="h-4 w-4 text-emerald-650 shrink-0 mt-0.5" />
                    <span>Tiada pendaftaran diperlukan! Masuk serta-merta 1-klik.</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={onGuestLogin}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 bg-[#10B981] hover:bg-[#059669] text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm-black hover:translate-y-[-2px] transition-all cursor-pointer"
              >
                <Sparkles className="h-4 w-4 animate-pulse text-yellow-300" />
                Mula Menggunakan Mod Tetamu
              </button>
            </div>
          )}

          {/* AKAUN GURU FIREBASE VIEW */}
          {authType === "firebase" && (
            <div className="space-y-5">
              {/* Help tip for Google IAM / Testing mode and Email option */}
              <div className="p-3.5 bg-emerald-50/90 border border-emerald-200 rounded-2xl text-[11px] text-emerald-950 font-medium leading-relaxed shadow-xs">
                <div className="flex items-center gap-1.5 font-black text-emerald-900 mb-1">
                  <Info className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Sistem Akses Akaun (Serta-merta):</span>
                </div>
                <p className="text-[11px] text-slate-800 font-bold mb-1.5">
                  1. Mod Pendaftaran Emel & Kata Laluan (Disyorkan):
                </p>
                <p className="text-[10px] text-slate-600 mb-2 leading-normal font-medium pl-3">
                  Sesiapa sahaja boleh mendaftar akaun secara percuma menggunakan sebarang emel dan kata laluan tanpa sebarang sekatan kebenaran.
                </p>
                <p className="text-[11px] text-slate-800 font-bold mb-1.5">
                  2. Jika Log Masuk Google Memaparkan Sekatan Akses GCP (&quot;Need additional access&quot;):
                </p>
                <p className="text-[10px] text-slate-600 leading-normal font-medium pl-3">
                  Sekatan ini berlaku kerana projek Google Cloud berada dalam mod ujian. Sila gunakan <strong>Daftar Akaun Emel</strong> di bawah atau tekan <strong>Mod Tetamu</strong> untuk akses terus serta-merta tanpa sebarang masalah.
                </p>
              </div>

              {/* Prominent Google Sign-In Button */}
              <div>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full flex justify-center items-center gap-3 py-3 px-4 bg-white border-2 border-slate-900 rounded-xl font-black text-xs uppercase tracking-wider shadow-neo-sm-black hover:bg-slate-50 hover:translate-y-[-2px] transition-all cursor-pointer text-slate-800 disabled:opacity-50"
                >
                  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Log Masuk Dengan Google</span>
                </button>
              </div>

              {/* Separation Divider */}
              <div className="relative my-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase">
                  <span className="bg-white px-3 text-slate-400 font-bold tracking-widest">
                    ATAU DAFTAR / LOG MASUK EMEL
                  </span>
                </div>
              </div>

              {/* Mode Selector Sub-Tabs for Email */}
              <div className="flex border-b border-slate-200 justify-center gap-6 text-xs font-black">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError("");
                    setMessage("");
                  }}
                  className={`pb-2 border-b-2 transition-all ${
                    mode === "login"
                      ? "border-[#064E3B] text-[#064E3B]"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Log Masuk Email
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setError("");
                    setMessage("");
                  }}
                  className={`pb-2 border-b-2 transition-all ${
                    mode === "register"
                      ? "border-[#064E3B] text-[#064E3B]"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Daftar Akaun Baru
                </button>
              </div>

              <form className="space-y-4" onSubmit={handleEmailAuth}>
                {mode === "register" && (
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">
                      Nama Penuh Guru / Gelaran
                    </label>
                    <div className="relative rounded-xl shadow-xs">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <User className="h-4 w-4" />
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Ustaz Ahmad / Ustazah Fatimah"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2.5 text-xs bg-slate-50 focus:bg-white border border-slate-200 focus:border-emerald-500 rounded-xl focus:outline-hidden transition-all text-slate-800 placeholder-slate-400 font-sans"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">
                    Alamat Emel
                  </label>
                  <div className="relative rounded-xl shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <input
                      type="email"
                      required
                      placeholder="nama@sekolah.edu.my"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2.5 text-xs bg-slate-50 focus:bg-white border border-slate-200 focus:border-emerald-500 rounded-xl focus:outline-hidden transition-all text-slate-800 placeholder-slate-400 font-mono"
                    />
                  </div>
                </div>

                {mode !== "forgot" && (
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">
                        Kata Laluan
                      </label>
                      {mode === "login" && (
                        <button
                          type="button"
                          onClick={() => {
                            setMode("forgot");
                            setError("");
                            setMessage("");
                          }}
                          className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
                        >
                          Lupa kata laluan?
                        </button>
                      )}
                    </div>
                    <div className="relative rounded-xl shadow-xs">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Lock className="h-4 w-4" />
                      </div>
                      <input
                        type="password"
                        required
                        placeholder="Minima 6 aksara"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full pl-10 pr-3 py-2.5 text-xs bg-slate-50 focus:bg-white border border-slate-200 focus:border-emerald-500 rounded-xl focus:outline-hidden transition-all text-slate-800 placeholder-slate-400 font-mono"
                      />
                    </div>
                  </div>
                )}

                {mode === "login" && (
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="remember_me"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 text-emerald-600 border-slate-350 rounded-sm focus:ring-emerald-500 cursor-pointer"
                    />
                    <label htmlFor="remember_me" className="text-[11px] font-bold text-slate-500 cursor-pointer select-none">
                      Ingat Saya / Kekalkan Sesi Log Masuk
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center gap-2 py-3 px-4 bg-[#064E3B] hover:bg-emerald-900 text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm-black hover:translate-y-[-2px] transition-all cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      {mode === "login" && "Log Masuk Emel"}
                      {mode === "register" && "Daftar Akaun Baru"}
                      {mode === "forgot" && "Hantar Pautan Set Semula"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>

                {/* Custom Config Message Hint */}
                {!isCustom && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-[10px] text-amber-900 flex items-start gap-1.5 font-semibold leading-normal">
                    <Info className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
                    <p>
                      <strong>Nota Sesi:</strong> Log masuk Google & Emel aktif sepenuhnya. Jika anda memerlukan sambungan Firebase tersendiri, anda boleh memasukkannya di menu Tetapan.
                    </p>
                  </div>
                )}
              </form>
            </div>
          )}

          {/* Tab switches for Cloud */}
          {authType === "firebase" && mode === "forgot" && (
            <div className="mt-6 text-center text-[11px] font-bold">
              <button
                onClick={() => {
                  setMode("login");
                  setError("");
                  setMessage("");
                }}
                className="font-black text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Kembali ke halaman Log Masuk
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer copyright */}
      <div className="mx-auto max-w-md w-full text-center text-slate-400 text-[10px] font-bold mt-8">
        &copy; {new Date().getFullYear()} AI-RPH Pendidik. Hak Cipta Terpelihara.<br />
        Pendidikan Islam KSSM Kebangsaan.
      </div>

    </div>
  );
}

