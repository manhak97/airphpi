import React, { useEffect, useState } from "react";
// @ts-ignore
import airphLogo from "./assets/images/airph_logo_1784081242651.jpg";
import { TeacherProfileType, ScheduleSlot, RPTEntryType, RPHType } from "./types";

// Import Firebase and AuthScreen
import { 
  auth, 
  db, 
  onAuthStateChanged, 
  signOut, 
  doc, 
  getDoc, 
  setDoc, 
  collection,
  getDocs,
  deleteDoc,
  FirebaseUser,
  handleFirestoreError,
  OperationType
} from "./firebase";
import AuthScreen from "./components/AuthScreen";
import { dskpDatabase } from "./data/dskp";
import { rptTingkatan1Database } from "./data/rptTingkatan1";
import { rptTingkatan2Database } from "./data/rptTingkatan2";
import { rptTingkatan3Database } from "./data/rptTingkatan3";
import { rptTingkatan4Database } from "./data/rptTingkatan4";
import { rptTingkatan5Database } from "./data/rptTingkatan5";
import { populateRptMissingFields } from "./utils/rptFallback";

// Import subcomponents
import TeacherProfile from "./components/TeacherProfile";
import ScheduleManager from "./components/ScheduleManager";
import RptAnalyzer from "./components/RptAnalyzer";
import RphGenerator from "./components/RphGenerator";
import RphViewer from "./components/RphViewer";
import DskpDatabase from "./components/DskpDatabase";

export function generateDefaultRptsForForm(form: number): RPTEntryType[] {
  if (form === 1) {
    return populateRptMissingFields(JSON.parse(JSON.stringify(rptTingkatan1Database)));
  }
  if (form === 2) {
    return populateRptMissingFields(JSON.parse(JSON.stringify(rptTingkatan2Database)));
  }
  if (form === 3) {
    return populateRptMissingFields(JSON.parse(JSON.stringify(rptTingkatan3Database)));
  }
  if (form === 4) {
    return populateRptMissingFields(JSON.parse(JSON.stringify(rptTingkatan4Database)));
  }
  if (form === 5) {
    return populateRptMissingFields(JSON.parse(JSON.stringify(rptTingkatan5Database)));
  }
  const dskpEntries = dskpDatabase.filter((d) => d.tingkatan === form);
  const rawRpts = dskpEntries.map((d, index) => {
    let jawi = "";
    if (d.bidang === "Al-Quran") jawi = "القرآن دان الحديث";
    else if (d.bidang === "Hadis") jawi = "حديث نبوي شريف";
    else if (d.bidang === "Akidah") jawi = "العقيدة الإسلامية";
    else if (d.bidang === "Fiqah") jawi = "الفقه الإسلامي";
    else if (d.bidang === "Sirah") jawi = "السيرة النبوية المطهرة";
    else if (d.bidang === "Akhlak Islamiah") jawi = "الأخلاق الإسلامية";

    // School starts approx early March 2026
    const start = new Date(2026, 2, 9); // Mar 9, 2026
    const daysToAdd = index * 7;
    const weekStart = new Date(start.getTime() + daysToAdd * 24 * 60 * 60 * 1000);
    const weekEnd = new Date(weekStart.getTime() + 4 * 24 * 60 * 60 * 1000); // Friday
    const fmt = (date: Date) => `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getFullYear()}`;
    const tarikh = `${fmt(weekStart)} - ${fmt(weekEnd)}`;

    return {
      id: `rpt-default-${form}-${index}-${d.id}`,
      minggu: `Minggu ${index + 1}`,
      tarikh: tarikh,
      tingkatan: form,
      bidang: d.bidang,
      tajuk_jawi: jawi,
      tajuk_rumi: d.tajuk,
      standard_kandungan: d.standard_kandungan,
      standard_pembelajaran: d.standard_pembelajaran.join("; "),
      confirmed: true,
    };
  });
  return populateRptMissingFields(rawRpts);
}

// Import icons
import {
  LayoutDashboard,
  User,
  Calendar,
  Upload,
  FileCheck,
  Sparkles,
  BookOpen,
  GraduationCap,
  Clock,
  ChevronRight,
  Database,
  HelpCircle,
  AlertCircle,
  LogOut,
  Sun,
  Moon,
  Settings,
  Cloud
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedForm, setSelectedForm] = useState<number>(4);

  // Theme configuration (Terang / Gelap)
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("ai_rph_theme");
    return (saved === "dark" || saved === "light") ? saved : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("ai_rph_theme", theme);
  }, [theme]);

  // App core state
  const [profile, setProfile] = useState<TeacherProfileType>({
    nama_guru: "",
    nama_sekolah: "",
    kod_sekolah: "",
    mata_pelajaran: "Pendidikan Islam",
    tahun_akademik: "2026/2027",
    logo_sekolah: "",
  });

  const [schedules, setSchedules] = useState<ScheduleSlot[]>([]);

  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [rptEntries, setRptEntries] = useState<RPTEntryType[]>([]);
  const [rphs, setRphs] = useState<RPHType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Guest limit & migration state
  const [showGuestLimitModal, setShowGuestLimitModal] = useState(false);
  const [showMigrationModal, setShowMigrationModal] = useState(false);

  // Check for Guest Data Migration when logged in
  useEffect(() => {
    if (currentUser && currentUser.uid !== "guest") {
      const hasGuestData = localStorage.getItem("ai_rph_state_guest");
      const alreadyMigrated = localStorage.getItem("ai_rph_guest_migrated");
      if (hasGuestData && !alreadyMigrated) {
        try {
          const parsed = JSON.parse(hasGuestData);
          if ((parsed.rphs && parsed.rphs.length > 0) || (parsed.profile && parsed.profile.nama_guru)) {
            setShowMigrationModal(true);
          }
        } catch (e) {
          // ignore parsing error
        }
      }
    }
  }, [currentUser]);

  // Listen to Auth State and Fetch state from Firestore based on restructured schema
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        setIsLoading(true);
        try {
          // Pull from the exact requested Firestore structures
          const userDocRef = doc(db, "users", user.uid);
          const settingsDocRef = doc(db, "settings", user.uid);
          const rphColRef = collection(db, "rph", user.uid, "documents");

          let userSnap, settingsSnap, rphSnap;
          try {
            userSnap = await getDoc(userDocRef);
          } catch (err) {
            console.error("Firestore users loading error:", err);
            handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
            return;
          }

          try {
            settingsSnap = await getDoc(settingsDocRef);
          } catch (err) {
            console.error("Firestore settings loading error:", err);
            handleFirestoreError(err, OperationType.GET, `settings/${user.uid}`);
            return;
          }

          try {
            rphSnap = await getDocs(rphColRef);
          } catch (err) {
            console.error("Firestore rph documents loading error:", err);
            handleFirestoreError(err, OperationType.GET, `rph/${user.uid}/documents`);
            return;
          }
          
          // 1. Load users profile, schedules, rptEntries
          if (userSnap && userSnap.exists()) {
            const data = userSnap.data();
            
            // Map users schema: { name, email, school, subject }
            if (data.name !== undefined || data.school !== undefined) {
              setProfile({
                nama_guru: data.name || "",
                nama_sekolah: data.school || "",
                kod_sekolah: data.kod_sekolah || "",
                mata_pelajaran: data.subject || "Pendidikan Islam",
                tahun_akademik: data.tahun_akademik || "2026/2027",
                logo_sekolah: data.logo_sekolah || ""
              });
            } else if (data.profile) {
              setProfile(data.profile);
            }

            if (data.schedules) setSchedules(data.schedules);
            if (data.rptEntries && data.rptEntries.length > 0) {
              let updatedEntries = [...data.rptEntries];
              let needsUpdate = false;
              
              const formsToMigrate = [
                { form: 1, prefix: "rpt-f1-", db: rptTingkatan1Database },
                { form: 2, prefix: "rpt-f2-", db: rptTingkatan2Database },
                { form: 3, prefix: "rpt-f3-", db: rptTingkatan3Database },
                { form: 4, prefix: "rpt-f4-", db: rptTingkatan4Database },
                { form: 5, prefix: "rpt-f5-", db: rptTingkatan5Database }
              ];
              
              for (const item of formsToMigrate) {
                const hasNew = updatedEntries.some((entry: any) => entry.tingkatan === item.form && entry.id.startsWith(item.prefix));
                if (!hasNew) {
                  updatedEntries = [
                    ...updatedEntries.filter((entry: any) => entry.tingkatan !== item.form),
                    ...JSON.parse(JSON.stringify(item.db))
                  ];
                  needsUpdate = true;
                }
              }
              
              const populated = populateRptMissingFields(updatedEntries);
              setRptEntries(populated);
              if (needsUpdate) {
                await setDoc(userDocRef, { rptEntries: populated }, { merge: true });
              }
            } else {
              const defaultRpts = [1, 2, 3, 4, 5].flatMap(form => generateDefaultRptsForForm(form));
              setRptEntries(populateRptMissingFields(defaultRpts));
              await setDoc(userDocRef, { rptEntries: defaultRpts }, { merge: true });
            }
          } else {
            // First time login - set default profiles
            const initialProfile = {
              nama_guru: user.displayName || "",
              nama_sekolah: "",
              kod_sekolah: "",
              mata_pelajaran: "Pendidikan Islam",
              tahun_akademik: "2026/2027",
              logo_sekolah: "",
            };
            setProfile(initialProfile);
            setSchedules([]);
            
            const defaultRpts = [1, 2, 3, 4, 5].flatMap(form => generateDefaultRptsForForm(form));
            setRptEntries(defaultRpts);

            // Seed Firestore
            await setDoc(userDocRef, {
              name: user.displayName || "",
              email: user.email || "",
              school: "",
              subject: "Pendidikan Islam",
              kod_sekolah: "",
              tahun_akademik: "2026/2027",
              logo_sekolah: "",
              rptEntries: defaultRpts,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            });
          }

          // 2. Load settings { theme, language }
          if (settingsSnap && settingsSnap.exists()) {
            const sData = settingsSnap.data();
            if (sData.theme) setTheme(sData.theme);
          }

          // 3. Load RPH documents from /rph/{uid}/documents
          if (rphSnap && !rphSnap.empty) {
            const loadedRphs: RPHType[] = [];
            rphSnap.forEach((doc) => {
              const d = doc.data();
              loadedRphs.push({
                id: doc.id,
                rptId: d.rptId || "",
                minggu: d.minggu || "",
                tarikh: d.tarikh || "",
                hari: d.hari || "",
                masa: d.masa || "",
                tingkatan: d.tingkatan || 4,
                kelas: d.kelas || "",
                bidang: d.bidang || "",
                tajuk: d.title || d.tajuk || "",
                tajuk_jawi: d.tajuk_jawi || "",
                standard_kandungan: d.standard_kandungan || "",
                standard_pembelajaran: d.standard_pembelajaran || "",
                objektif_pembelajaran: d.objektif || d.objektif_pembelajaran || [],
                kriteria_kejayaan: d.kriteria_kejayaan || [],
                pengetahuan_sedia_ada: d.pengetahuan_sedia_ada || "",
                aktiviti_pdp: d.aktiviti || d.aktiviti_pdp || {
                  set_induksi: "",
                  langkah_1: "",
                  langkah_2: "",
                  langkah_3: "",
                  penutup: ""
                },
                bbm: d.bbm || [],
                kaedah_pdp: d.kaedah_pdp || [],
                pak21: d.pak21 || [],
                kbat: d.kbat || [],
                emk: d.emk || [],
                pentaksiran: d.pentaksiran || [],
                nilai_murni: d.nilai_murni || [],
                refleksi: d.refleksi || ""
              });
            });
            setRphs(loadedRphs);
          } else {
            setRphs([]);
          }

        } catch (err) {
          console.warn("Gagal mendapatkan data dari Firestore, memuat cache tempatan", err);
          const cache = localStorage.getItem(`ai_rph_state_${user.uid}`);
          if (cache) {
            const parsed = JSON.parse(cache);
            if (parsed.profile) setProfile(parsed.profile);
            if (parsed.schedules) setSchedules(parsed.schedules);
            if (parsed.rptEntries) {
              const hasNewT1 = parsed.rptEntries.some((entry: any) => entry.tingkatan === 1 && entry.id.startsWith("rpt-f1-"));
              if (!hasNewT1) {
                const migrated = [
                  ...parsed.rptEntries.filter((entry: any) => entry.tingkatan !== 1),
                  ...JSON.parse(JSON.stringify(rptTingkatan1Database))
                ];
                setRptEntries(populateRptMissingFields(migrated));
              } else {
                setRptEntries(populateRptMissingFields(parsed.rptEntries));
              }
            }
            if (parsed.rphs) setRphs(parsed.rphs);
          }
        } finally {
          setIsLoading(false);
        }
      } else {
        // Not logged in (keep guest if already set)
        setCurrentUser(prev => prev?.uid === "guest" ? prev : null);
        setIsLoading(false);
      }
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGuestLogin = () => {
    const guestUser = {
      uid: "guest",
      email: "guest@airph.my",
      displayName: "Guru Tetamu"
    };
    setCurrentUser(guestUser);
    setIsLoading(true);
    
    const cache = localStorage.getItem(`ai_rph_state_guest`);
    if (cache) {
      const parsed = JSON.parse(cache);
      if (parsed.profile) setProfile(parsed.profile);
      if (parsed.schedules) setSchedules(parsed.schedules);
      if (parsed.rptEntries && parsed.rptEntries.length > 0) {
        const hasNewT1 = parsed.rptEntries.some((entry: any) => entry.tingkatan === 1 && entry.id.startsWith("rpt-f1-"));
        if (!hasNewT1) {
          const migrated = [
            ...parsed.rptEntries.filter((entry: any) => entry.tingkatan !== 1),
            ...JSON.parse(JSON.stringify(rptTingkatan1Database))
          ];
          setRptEntries(populateRptMissingFields(migrated));
        } else {
          setRptEntries(populateRptMissingFields(parsed.rptEntries));
        }
      } else {
        const defaultRpts = [1, 2, 3, 4, 5].flatMap(form => generateDefaultRptsForForm(form));
        setRptEntries(populateRptMissingFields(defaultRpts));
      }
      if (parsed.rphs) setRphs(parsed.rphs);
    } else {
      const initialProfile = {
        nama_guru: "Guru Tetamu",
        nama_sekolah: "Sekolah Kebangsaan Contoh",
        kod_sekolah: "WBA0001",
        mata_pelajaran: "Pendidikan Islam",
        tahun_akademik: "2026/2027",
        logo_sekolah: "",
      };
      setProfile(initialProfile);
      setSchedules([]);
      const defaultRpts = [1, 2, 3, 4, 5].flatMap(form => generateDefaultRptsForForm(form));
      setRptEntries(defaultRpts);
      setRphs([]);
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    if (currentUser?.uid === "guest") {
      setCurrentUser(null);
    } else {
      await signOut(auth);
    }
  };

  const handleMigrateGuestData = async () => {
    if (!currentUser || currentUser.uid === "guest") return;
    const guestDataRaw = localStorage.getItem("ai_rph_state_guest");
    if (guestDataRaw) {
      try {
        const guestData = JSON.parse(guestDataRaw);
        
        // 1. Merge into state
        if (guestData.profile) setProfile(guestData.profile);
        if (guestData.schedules) setSchedules(guestData.schedules);
        if (guestData.rptEntries) setRptEntries(guestData.rptEntries);
        if (guestData.rphs) setRphs(guestData.rphs);

        // 2. Synchronize to Cloud Firestore
        await saveToDb({
          profile: guestData.profile || profile,
          schedules: guestData.schedules || schedules,
          rptEntries: guestData.rptEntries || rptEntries,
          rphs: guestData.rphs || rphs
        });

        // 3. Clear guest state and flag as migrated
        localStorage.removeItem("ai_rph_state_guest");
        localStorage.setItem("ai_rph_guest_migrated", "true");
        alert("Tahniah! Semua data tempatan (Mod Tetamu) anda berjaya dipindahkan ke Cloud Backup.");
      } catch (err) {
        console.error("Gagal memindahkan data tetamu:", err);
      }
    }
    setShowMigrationModal(false);
  };

  const handleSkipMigration = () => {
    localStorage.setItem("ai_rph_guest_migrated", "skip");
    setShowMigrationModal(false);
  };

  // Save updates to both Firestore and localstorage cache
  const saveProfile = async (newProfile: TeacherProfileType) => {
    setProfile(newProfile);
    saveToDb({ profile: newProfile });
  };

  const saveSchedules = async (newSchedules: ScheduleSlot[]) => {
    setSchedules(newSchedules);
    saveToDb({ schedules: newSchedules });
  };

  const saveRptEntries = async (newRptEntries: RPTEntryType[]) => {
    setRptEntries(newRptEntries);
    saveToDb({ rptEntries: newRptEntries });
  };

  const saveRphs = async (newRphs: RPHType[]) => {
    // Check Guest Mode 3 RPH limit
    if (currentUser?.uid === "guest" && newRphs.length > 3) {
      setShowGuestLimitModal(true);
      const capped = newRphs.slice(0, 3);
      setRphs(capped);
      saveToDb({ rphs: capped });
      return;
    }
    setRphs(newRphs);
    saveToDb({ rphs: newRphs });
  };

  const saveToDb = async (partialState: any) => {
    if (!currentUser) return;

    const uid = currentUser.uid;
    const currentState = { profile, schedules, rptEntries, rphs, ...partialState };
    
    // 1. Mirror inside client storage first
    localStorage.setItem(`ai_rph_state_${uid}`, JSON.stringify(currentState));

    // 2. Skip Firestore write if using Guest Mode
    if (uid === "guest") return;

    // 3. Call Firestore to save globally into structured paths:
    //    /users/{uid} for profile, schedules, rptEntries
    //    /settings/{uid} for settings (theme, etc)
    //    /rph/{uid}/documents/{rphId} for documents
    try {
      if (partialState.profile) {
        const p = partialState.profile;
        await setDoc(doc(db, "users", uid), {
          name: p.nama_guru || "",
          email: currentUser.email || "",
          school: p.nama_sekolah || "",
          subject: p.mata_pelajaran || "Pendidikan Islam",
          kod_sekolah: p.kod_sekolah || "",
          tahun_akademik: p.tahun_akademik || "2026/2027",
          logo_sekolah: p.logo_sekolah || "",
          updatedAt: new Date().toISOString()
        }, { merge: true });
      }

      if (partialState.schedules !== undefined || partialState.rptEntries !== undefined) {
        const dataToMerge: any = {};
        if (partialState.schedules !== undefined) dataToMerge.schedules = partialState.schedules;
        if (partialState.rptEntries !== undefined) dataToMerge.rptEntries = partialState.rptEntries;
        await setDoc(doc(db, "users", uid), dataToMerge, { merge: true });
      }

      // Settings doc
      await setDoc(doc(db, "settings", uid), {
        theme,
        language: "ms",
        defaultForm: selectedForm,
        rphTemplate: "default",
        updatedAt: new Date().toISOString()
      }, { merge: true });

      // Incremental RPH doc sync: /rph/{uid}/documents
      if (partialState.rphs) {
        const newRphs: RPHType[] = partialState.rphs;
        // Check deleted
        const deleted = rphs.filter(p => !newRphs.some(n => n.id === p.id));
        for (const item of deleted) {
          try {
            await deleteDoc(doc(db, "rph", uid, "documents", item.id));
          } catch (e) {
            console.error("Gagal padam dokumen RPH di Cloud:", item.id, e);
          }
        }
        // Save/Update new/changed docs
        for (const item of newRphs) {
          try {
            await setDoc(doc(db, "rph", uid, "documents", item.id), {
              title: item.tajuk || "",
              tingkatan: item.tingkatan || 4,
              tarikh: item.tarikh || "",
              masa: item.masa || "",
              objektif: item.objektif_pembelajaran || [],
              aktiviti: item.aktiviti_pdp || {},
              refleksi: item.refleksi || "",
              createdAt: item.tarikh || new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              // keep other metadata fields to prevent app breakout
              rptId: item.rptId || "",
              minggu: item.minggu || "",
              hari: item.hari || "",
              kelas: item.kelas || "",
              bidang: item.bidang || "",
              tajuk_jawi: item.tajuk_jawi || "",
              standard_kandungan: item.standard_kandungan || "",
              standard_pembelajaran: item.standard_pembelajaran || "",
              kriteria_kejayaan: item.kriteria_kejayaan || [],
              pengetahuan_sedia_ada: item.pengetahuan_sedia_ada || "",
              bbm: item.bbm || [],
              kaedah_pdp: item.kaedah_pdp || [],
              pak21: item.pak21 || [],
              kbat: item.kbat || [],
              emk: item.emk || [],
              pentaksiran: item.pentaksiran || [],
              nilai_murni: item.nilai_murni || []
            }, { merge: true });
          } catch (e) {
            console.error("Gagal simpan dokumen RPH ke Cloud:", item.id, e);
          }
        }
      }
    } catch (err) {
      console.error("Gagal menyegerakkan data ke Firestore:", err);
    }
  };

  if (isAuthLoading || (currentUser && isLoading)) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="animate-spin h-10 w-10 border-4 border-emerald-600 border-t-transparent rounded-full mb-3" />
        <h3 className="font-bold text-slate-800 text-sm">Sistem AI RPH Sedang Dimuat...</h3>
        <p className="text-xs text-slate-400 mt-1">Sila tunggu sebentar sementara kami menghubungkan akaun anda...</p>
      </div>
    );
  }

  if (!currentUser) {
    return <AuthScreen onGuestLogin={handleGuestLogin} />;
  }

  // Visual teaching stats
  const totalHours = schedules.reduce((acc, s) => acc + s.jam_seminggu, 0);
  const classCount = new Set(schedules.map(s => s.kelas)).size;
  const activeRptCount = rptEntries.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 antialiased font-sans">
      
      {/* MOBILE HEADER BAR */}
      <div className="md:hidden w-full bg-[#064E3B] text-white py-3 px-4 flex items-center justify-between fixed top-0 left-0 right-0 z-50 shadow-md">
        <div className="flex items-center space-x-2">
          <img
            src={airphLogo}
            alt="aiRPH Logo"
            className="h-8 w-8 rounded-lg object-cover border border-emerald-400"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="text-xs font-black tracking-tight leading-none">AI RPH</h1>
            <p className="text-[8px] text-emerald-400 font-bold uppercase tracking-wider">Pendidikan Islam KSSM</p>
          </div>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-1.5 bg-emerald-800 rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* MOBILE DRAWER OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR (Desktop permanent, Mobile slide-out drawer) */}
      <aside className={`w-72 bg-[#064E3B] text-white flex flex-col shrink-0 z-50 fixed md:static inset-y-0 left-0 transform ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0 transition-transform duration-200 ease-in-out print:hidden`}>
        
        {/* Sidebar Header */}
        <div className="p-6 pb-4 relative flex items-center gap-3">
          <img
            src={airphLogo}
            alt="aiRPH Logo"
            className="h-12 w-12 rounded-xl object-cover border-2 border-emerald-400 shadow-neo-sm-black"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="text-[10px] uppercase tracking-widest opacity-60 mb-0.5 font-bold">Sistem Pengurusan</div>
            <h1 className="text-2xl font-black leading-none mb-0.5 tracking-tighter">AI RPH</h1>
            <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter leading-none">Pendidikan Islam KSSM</div>
          </div>
          
          {/* Close drawer button for mobile */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="absolute top-6 right-4 md:hidden p-1 bg-emerald-800 hover:bg-emerald-700 rounded-lg"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {[
            { id: "dashboard", label: "DASHBOARD", icon: LayoutDashboard },
            { id: "profile", label: "PROFIL GURU", icon: User },
            { id: "schedule", label: "JADUAL MENGAJAR", icon: Calendar },
            { id: "upload", label: "DATABASE RPT", icon: BookOpen },
            { id: "generator", label: "AI GENERATOR", icon: Sparkles },
            { id: "rphs", label: "RPH SAYA", icon: FileCheck },
            { id: "dskp", label: "RUJUKAN DSKP", icon: Database },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (item.id === "upload" && activeTab === "analysis");
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-150 text-left ${
                  isActive
                    ? "bg-white text-emerald-950 shadow-neo-sm-black border-2 border-slate-900 translate-y-[-2px]"
                    : "text-emerald-100/70 hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-emerald-800" : "text-emerald-400/80"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer / User Badge */}
        <div className="p-4 m-4 bg-emerald-800/40 rounded-[24px] border-2 border-white/10 flex flex-col gap-3">
          {/* Mode Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/65 rounded-xl border border-white/10 text-white select-none">
            <div className={`w-2.5 h-2.5 rounded-full ${currentUser?.uid === "guest" ? "bg-amber-400 animate-pulse" : "bg-emerald-400 animate-none"}`} />
            <span className="text-[9px] font-black uppercase tracking-widest leading-none">
              {currentUser?.uid === "guest" ? "Mod Tetamu" : "Akaun Guru (Cloud)"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {profile.logo_sekolah ? (
              <img
                src={profile.logo_sekolah}
                alt="Logo Sekolah"
                className="w-10 h-10 rounded-xl bg-white border-2 border-white/20 p-0.5 object-contain"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-white/20 flex items-center justify-center font-black text-xs">
                {profile.nama_guru ? profile.nama_guru.slice(0, 2).toUpperCase() : "UA"}
              </div>
            )}
            <div className="overflow-hidden">
              <div className="text-[11px] font-black tracking-tight leading-tight truncate uppercase">{profile.nama_guru}</div>
              <div className="text-[9px] opacity-60 uppercase truncate font-bold">{profile.nama_sekolah || "Belum Ditetapkan"}</div>
            </div>
          </div>

          {/* Segmented Theme Switcher */}
          <div className="flex items-center justify-between p-1 bg-emerald-950/40 rounded-xl border border-white/5">
            <span className="text-[9px] font-black tracking-wider uppercase pl-2 text-emerald-300">Mod</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase flex items-center gap-1 transition-all cursor-pointer ${
                  theme === "light"
                    ? "bg-white text-emerald-950 shadow-xs"
                    : "text-emerald-200/60 hover:text-white"
                }`}
              >
                <Sun className="h-3 w-3" />
                Terang
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase flex items-center gap-1 transition-all cursor-pointer ${
                  theme === "dark"
                    ? "bg-white text-emerald-950 shadow-xs"
                    : "text-emerald-200/60 hover:text-white"
                }`}
              >
                <Moon className="h-3 w-3" />
                Gelap
              </button>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-2 bg-red-800/40 hover:bg-red-700/60 active:bg-red-800/80 text-[10px] font-bold uppercase rounded-xl flex items-center justify-center gap-2 border border-white/10 hover:border-red-500/20 text-red-200 transition-all cursor-pointer"
          >
            <LogOut className="h-3 w-3" />
            Log Keluar Akaun
          </button>
        </div>
      </aside>

      {/* MAIN MAIN AREA */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto pt-14 md:pt-0">
        
        {/* Desktop Header */}
        <header className="h-20 bg-white border-b-2 border-slate-900 flex items-center justify-between px-6 md:px-10 shrink-0 print:hidden shadow-sm">
          <div>
            <h2 className="text-xl md:text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">
              {activeTab === "dashboard" && "Dashboard Utama"}
              {activeTab === "profile" && "Profil Guru & Sekolah"}
              {activeTab === "schedule" && "Jadual Pembelajaran"}
              {activeTab === "upload" && "Pangkalan RPT Pendidikan Islam"}
              {activeTab === "generator" && "Penjana RPH Pintar"}
              {activeTab === "rphs" && "RPH Saya"}
              {activeTab === "dskp" && "Rujukan DSKP KSSM"}
            </h2>
            <p className="text-[10px] md:text-xs text-slate-400 font-bold tracking-wider uppercase mt-1">
              SESI AKADEMIK {profile.tahun_akademik || "2026/2027"}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab("generator")}
              className="px-4 md:px-6 py-2 md:py-2.5 bg-[#10B981] hover:bg-[#059669] text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm-black hover:translate-y-[-2px] transition-all"
            >
              Jana RPH
            </button>
          </div>
        </header>

        {/* SCROLLABLE BODY CONTENT */}
        <div className="p-6 md:p-10 flex-1">
          
          {/* 1. DASHBOARD COMPONENT */}
          {activeTab === "dashboard" && (
            <div className="max-w-7xl mx-auto space-y-8">
              
              {/* WELCOME BANNER */}
              <div className="bg-white border-2 border-slate-900 text-slate-900 rounded-[32px] p-8 md:p-10 relative overflow-hidden shadow-neo flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="relative z-10 max-w-2xl space-y-4">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-850 border border-emerald-300 rounded-md font-black text-[10px] tracking-widest uppercase inline-block">
                    Kandungan Bersepadu KSSM
                  </span>
                  <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter">
                    {profile.nama_guru ? `Assalamualaikum, ${profile.nama_guru}` : "Assalamualaikum, Ustaz / Ustazah"}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed font-semibold">
                    Selamat datang ke sistem RPH pintar Pendidikan Islam. Enjin AI kami sedia membantu anda mengekstrak dokumen RPT tulisan Jawi, menterjemah secara dwibahasa, dan menjana Rancangan Pengajaran Harian (RPH) bertaraf profesional KPM secara automatik.
                  </p>
                  <div className="pt-3">
                    <button
                      onClick={() => setActiveTab("upload")}
                      className="px-6 py-3 bg-slate-900 text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm hover:translate-y-[-2px] transition-all flex items-center gap-2"
                    >
                      Mula Muat Naik RPT <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="shrink-0 relative z-10">
                  <img
                    src={airphLogo}
                    alt="aiRPH App Logo"
                    className="w-36 h-36 md:w-44 md:h-44 rounded-3xl border-4 border-slate-900 shadow-neo-sm-black object-cover transform md:rotate-3 hover:rotate-0 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* STATS BENTO GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-neo-sm-black flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 text-blue-800 border-2 border-slate-900 rounded-xl">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wider">Jumlah Kelas</span>
                    <span className="text-xl font-black text-slate-900">{classCount} KELAS</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-neo-sm-black flex items-center space-x-4">
                  <div className="p-3 bg-amber-100 text-amber-800 border-2 border-slate-900 rounded-xl">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wider">Jam Mengajar</span>
                    <span className="text-xl font-black text-slate-900">{totalHours} JAM/MINGGU</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-neo-sm-black flex items-center space-x-4">
                  <div className="p-3 bg-purple-100 text-purple-800 border-2 border-slate-900 rounded-xl">
                    <Upload className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wider">Minggu RPT</span>
                    <span className="text-xl font-black text-slate-900">{activeRptCount} MINGGU</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border-2 border-slate-900 shadow-neo-sm-black flex items-center space-x-4">
                  <div className="p-3 bg-emerald-100 text-emerald-800 border-2 border-slate-900 rounded-xl">
                    <FileCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase block tracking-wider">RPH Dijana</span>
                    <span className="text-xl font-black text-slate-900">{rphs.length} RANCANGAN</span>
                  </div>
                </div>

              </div>

              {/* FLOW GUIDE AND NEXT STEPS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                <div className="lg:col-span-8 bg-white rounded-[24px] border-2 border-slate-900 shadow-neo-sm-black p-8 space-y-6">
                  <h3 className="font-black text-slate-900 text-lg uppercase tracking-tight">Panduan Penyediaan RPH Setahun</h3>
                  
                  <div className="space-y-5 text-xs font-semibold">
                    
                    {/* Step 1 */}
                    <div className="flex items-start gap-4">
                      <span className="w-8 h-8 bg-emerald-100 text-emerald-950 font-black flex items-center justify-center rounded-xl text-sm shrink-0 border-2 border-slate-900 shadow-neo-sm-black">1</span>
                      <div>
                        <h4 className="text-slate-900 font-black uppercase text-xs tracking-wider">Sediakan Profil Guru &amp; Sekolah</h4>
                        <p className="text-slate-500 text-[11px] font-semibold mt-1">Lengkapkan maklumat nama, kod sekolah, dan logo untuk dimuat naik secara automatik ke fail RPH.</p>
                        <button onClick={() => setActiveTab("profile")} className="text-emerald-700 font-black hover:underline mt-2 flex items-center gap-0.5 uppercase tracking-wider text-[10px]">
                          Kemaskini Profil <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex items-start gap-4">
                      <span className="w-8 h-8 bg-blue-100 text-blue-950 font-black flex items-center justify-center rounded-xl text-sm shrink-0 border-2 border-slate-900 shadow-neo-sm-black">2</span>
                      <div>
                        <h4 className="text-slate-900 font-black uppercase text-xs tracking-wider">Daftarkan Jadual Mengajar Mingguan</h4>
                        <p className="text-slate-500 text-[11px] font-semibold mt-1">Sistem akan menyusun RPH harian mengikut slot hari dan masa mengajar yang ditetapkan.</p>
                        <button onClick={() => setActiveTab("schedule")} className="text-emerald-700 font-black hover:underline mt-2 flex items-center gap-0.5 uppercase tracking-wider text-[10px]">
                          Sediakan Jadual <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex items-start gap-4">
                      <span className="w-8 h-8 bg-amber-100 text-amber-950 font-black flex items-center justify-center rounded-xl text-sm shrink-0 border-2 border-slate-900 shadow-neo-sm-black">3</span>
                      <div>
                        <h4 className="text-slate-900 font-black uppercase text-xs tracking-wider">Muat Naik RPT Jawi &amp; Lakukan OCR</h4>
                        <p className="text-slate-500 text-[11px] font-semibold mt-1">Biarkan AI menterjemah lajur kandungan dari Jawi kepada Rumi dan menstrukturkannya mengikut minggu.</p>
                        <button onClick={() => setActiveTab("upload")} className="text-emerald-700 font-black hover:underline mt-2 flex items-center gap-0.5 uppercase tracking-wider text-[10px]">
                          Muat Naik Fail <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Step 4 */}
                    <div className="flex items-start gap-4">
                      <span className="w-8 h-8 bg-purple-100 text-purple-950 font-black flex items-center justify-center rounded-xl text-sm shrink-0 border-2 border-slate-900 shadow-neo-sm-black">4</span>
                      <div>
                        <h4 className="text-slate-900 font-black uppercase text-xs tracking-wider">Jana RPH Setahun Secara Pukal</h4>
                        <p className="text-slate-500 text-[11px] font-semibold mt-1">Enjin pintar Gemini memproses tajuk dan SP mengikut DSKP rasmi KPM untuk menunaikan hasil RPH lengkap.</p>
                        <button onClick={() => setActiveTab("generator")} className="text-emerald-700 font-black hover:underline mt-2 flex items-center gap-0.5 uppercase tracking-wider text-[10px]">
                          Pergi ke AI Generator <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* SIDE AD CARD */}
                <div className="lg:col-span-4 bg-[#064E3B] text-white rounded-[32px] p-8 flex flex-col justify-between border-2 border-slate-900 shadow-neo">
                  <div className="space-y-4">
                    <Sparkles className="h-8 w-8 text-emerald-400" />
                    <h3 className="text-xl font-black uppercase tracking-tighter">Enjin AI Gemini Diaktifkan</h3>
                    <p className="text-emerald-200 text-xs leading-relaxed font-semibold">
                      Sistem disokong oleh pangkalan pengetahuan Gemini yang memahami pedagogi sekolah kebangsaan, teknik PAK21, konstruk KBAT, dan standard kurikulum kebangsaan.
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-white/10 mt-8 flex justify-between items-center text-[10px] font-bold text-emerald-300">
                    <span className="uppercase tracking-wider">Mod: Gemini 3.5 Flash</span>
                    <span className="px-2 py-0.5 bg-emerald-800 border border-white/10 rounded uppercase tracking-wider text-[8px]">Aktif</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* 2. PROFIL GURU COMPONENT (Modul 1) */}
          {activeTab === "profile" && (
            <TeacherProfile profile={profile} onSave={saveProfile} />
          )}

          {/* 3. JADUAL MENGAJAR COMPONENT (Modul 2) */}
          {activeTab === "schedule" && (
            <ScheduleManager schedules={schedules} onSaveSchedules={saveSchedules} />
          )}

          {/* 4. UPLOAD RPT COMPONENT (Modul 3 & 4) */}
          {activeTab === "upload" && (
            <RptAnalyzer
              rptEntries={rptEntries}
              onSaveRptEntries={saveRptEntries}
              selectedForm={selectedForm}
              onFormChange={setSelectedForm}
            />
          )}

          {/* 5. AI RPH GENERATOR COMPONENT (Modul 6 & 7) */}
          {activeTab === "generator" && (
            <RphGenerator
              profile={profile}
              schedules={schedules}
              rptEntries={rptEntries}
              rphs={rphs}
              onSaveRphs={saveRphs}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          )}

          {/* 6. RPH SAYA COMPONENT (Modul 8 & 9) */}
          {activeTab === "rphs" && (
            <RphViewer
              profile={profile}
              rphs={rphs}
              onSaveRphs={saveRphs}
            />
          )}

          {/* 7. DSKP REFERENCE COMPONENT (Modul 5) */}
          {activeTab === "dskp" && (
            <DskpDatabase />
          )}



        </div>

        {/* FOOTER */}
        <footer className="bg-white border-t-2 border-slate-900 py-6 text-center text-[10px] text-slate-500 print:hidden mt-auto shadow-inner">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="font-bold">&copy; 2026 AI RPH Pendidikan Islam KSSM. Hak Cipta Terpelihara.</span>
            <span className="font-black text-emerald-950 uppercase tracking-widest bg-emerald-100 border-2 border-slate-900 px-3 py-1 rounded-lg shadow-neo-sm-black">
              Reka Bentuk Berpusatkan Guru Kebangsaan
            </span>
          </div>
        </footer>

      </main>

      {/* GUEST LIMIT ALREADY REACHED MODAL DIALOG */}
      {showGuestLimitModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[36px] border-2 border-slate-900 p-8 max-w-md w-full shadow-neo text-slate-900 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-amber-500" />
            <div className="text-center space-y-4">
              <div className="p-3 bg-amber-100 text-amber-800 border-2 border-slate-900 rounded-2xl shadow-neo-sm-black w-14 h-14 flex items-center justify-center mx-auto">
                <Sparkles className="h-6 w-6 animate-pulse" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Had Percubaan Percuma Tercapai</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Anda telah menjana had maksimum 3 RPH pintar Pendidikan Islam di bawah Mod Tetamu.
              </p>
              
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-2 text-xs font-semibold">
                <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Log masuk Akaun Guru untuk dapatkan:</p>
                <ul className="space-y-1.5 text-slate-600">
                  <li className="flex items-center gap-2">✓ <span className="text-emerald-700 font-bold">Unlimited RPH</span> (Tiada had)</li>
                  <li className="flex items-center gap-2">✓ <span className="text-emerald-700 font-bold">Cloud Backup</span> (Penyimpanan Awan)</li>
                  <li className="flex items-center gap-2">✓ <span className="text-emerald-700 font-bold">Sync semua peranti</span> (Laptop, Telefon, dll)</li>
                  <li className="flex items-center gap-2">✓ <span className="text-emerald-700 font-bold">Export PDF &amp; Cetak Pintar</span></li>
                  <li className="flex items-center gap-2">✓ <span className="text-emerald-700 font-bold">Kemaskini Automatik Kurikulum</span></li>
                </ul>
              </div>

              <div className="pt-4 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setShowGuestLimitModal(false);
                    handleLogout();
                  }}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm-black hover:translate-y-[-2px] transition-all cursor-pointer"
                >
                  Log Masuk / Daftar Sekarang
                </button>
                <button
                  onClick={() => setShowGuestLimitModal(false)}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                >
                  Tutup &amp; Lihat RPH Sedia Ada
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GUEST DATA MIGRATION MODAL DIALOG */}
      {showMigrationModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[36px] border-2 border-slate-900 p-8 max-w-md w-full shadow-neo text-slate-900 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-[#10B981]" />
            <div className="text-center space-y-4">
              <div className="p-3 bg-emerald-100 text-emerald-800 border-2 border-slate-900 rounded-2xl shadow-neo-sm-black w-14 h-14 flex items-center justify-center mx-auto">
                <Cloud className="h-6 w-6 text-emerald-650" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Migrasi Data Tempatan</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Kami mengesan anda mempunyai data pengajaran yang disimpan di bawah <strong>Mod Tetamu</strong> pada peranti ini.
              </p>
              
              <p className="text-xs text-slate-700 bg-emerald-50 p-3 rounded-xl border border-emerald-200 font-medium">
                Adakah anda mahu memindahkan (import) semua RPH, jadual, dan profil tersebut ke dalam Akaun Cloud baru anda?
              </p>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={handleSkipMigration}
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                >
                  Langkau (Skip)
                </button>
                <button
                  onClick={handleMigrateGuestData}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-[#059669] text-white font-black text-xs uppercase tracking-widest rounded-xl border-2 border-slate-900 shadow-neo-sm-black hover:translate-y-[-2px] transition-all cursor-pointer"
                >
                  Import ke Cloud
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
