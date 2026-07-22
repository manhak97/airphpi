import { RPTEntryType } from "../types";

export function getFallbackRptFields(bidang: string, tajuk: string, standard_kandungan?: string): {
  cadangan_aktiviti: string;
  amali: string;
  emk_perpaduan: string;
} {
  const tUpper = tajuk.toUpperCase();
  const skUpper = (standard_kandungan || "").toUpperCase();

  // 1. Al-Quran / Tajwid
  if (bidang === "Al-Quran") {
    if (tUpper.includes("MUKMIN YANG BERTAKWA") || tUpper.includes("AYAT 1-5 SURAH AL-BAQARAH") || tUpper.includes("1-5 SURAH AL-BAQARAH")) {
      return {
        cadangan_aktiviti: "1. Membaca ayat 1-5 Surah Al-Baqarah secara talaqqi & musyafahah.\n2. Membetulkan sebutan makhraj huruf yang kurang fasih.\n3. Menyatakan intisari ayat secara berkumpulan.",
        amali: "Membaca ayat dengan betul, lancar dan bertajwid.",
        emk_perpaduan: "EMK: Nilai murni (Taat). Elemen Perpaduan: Menerima kepelbagaian - Sanggup bekerjasama."
      };
    }
    if (tUpper.includes("HAFAZAN AYAT 1-5") || tUpper.includes("MUKMIN YANG BERTAKWA (HAFAZAN)")) {
      return {
        cadangan_aktiviti: "1. Menghafal ayat 1-5 Surah Al-Baqarah berulang kali secara berpasangan.\n2. Saling memperdengarkan hafazan sesama rakan.\n3. Sesi tasmik bersama guru.",
        amali: "Menghafaz ayat dengan lancar dan mengamalkannya dalam solat.",
        emk_perpaduan: "EMK: Nilai murni (Ikhlas). Elemen Perpaduan: Menerima kepelbagaian."
      };
    }
    if (tUpper.includes("MEMOHON KEBAHAGIAAN HAKIKI") || tUpper.includes("AYAT 201 SURAH AL-BAQARAH") || tUpper.includes("201 SURAH AL-BAQARAH")) {
      return {
        cadangan_aktiviti: "1. Membaca ayat 201 Surah Al-Baqarah secara beramai-ramai dengan bimbingan guru.\n2. Mengadakan perbincangan maksud doa kebahagiaan dunia akhirat.\n3. Aktiviti menghafaz ayat secara bergilir-gilir.",
        amali: "Mengamalkan doa kebahagiaan dunia akhirat dalam kehidupan.",
        emk_perpaduan: "EMK: Nilai murni (Kesyukuran). Elemen Perpaduan: Menerima kepelbagaian."
      };
    }
    if (tUpper.includes("SEGALA PUJI BAGI ALLAH") || tUpper.includes("AYAT 1-7 SURAH AL-FATIHAH") || tUpper.includes("SURAH AL-FATIHAH")) {
      return {
        cadangan_aktiviti: "1. Talaqqi musyafahah Surah Al-Fatihah ayat 1-7.\n2. Membincangkan terjemahan dan intisari surah.\n3. Aktiviti berpasangan menyemak bacaan sesama rakan.",
        amali: "Membaca dan menghafal Surah Al-Fatihah dengan rukun qauli yang sempurna.",
        emk_perpaduan: "EMK: Nilai murni (Kepatuhan). Elemen Perpaduan: Menerima pandangan rakan."
      };
    }
    if (tUpper.includes("TAJWID") || tUpper.includes("MUKHRAJ HURUF") || tUpper.includes("ISTI'AZAH") || tUpper.includes("MAKHRAJ")) {
      return {
        cadangan_aktiviti: "1. Latihan menyebut makhraj huruf hijaiyah dengan tepat.\n2. Penerangan hukum membaca istia'zah dan basmalah.\n3. Latihan mengenal pasti Al-Syamsiah dan Al-Qamariah dalam teks Al-Quran.",
        amali: "Menyebut makhraj huruf dengan betul dan mengamalkan bacaan tajwid secara praktikal.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Sanggup bekerjasama."
      };
    }
    if (tUpper.includes("MAHA SUCI ALLAH") || tUpper.includes("AYAT 255-257") || tUpper.includes("AYAT KURSI")) {
      return {
        cadangan_aktiviti: "1. Membaca ayat Kursi secara beramai-ramai.\n2. Sesi sumbangsaran keagungan Allah SWT berdasarkan ayat.\n3. Aktiviti tasmik hafazan ayat Kursi secara berpasangan.",
        amali: "Membaca dan menghafal ayat Kursi serta mengamalkannya sebagai wirid harian.",
        emk_perpaduan: "EMK: Nilai murni (Keyakinan). Elemen Perpaduan: Mengamalkan toleransi."
      };
    }
    // Default Al-Quran
    return {
      cadangan_aktiviti: "1. Talaqqi dan musyafahah ayat bersama guru.\n2. Membaca potongan ayat berulang kali dengan bimbingan rakan sebaya.\n3. Sesi soal jawab maksud kalimah dan intisari ayat.",
      amali: "Membaca dan menghafaz ayat dengan makhraj yang betul.",
      emk_perpaduan: "EMK: Nilai murni (Taat). Elemen Perpaduan: Sanggup bekerjasama."
    };
  }

  // 2. Hadis
  if (bidang === "Hadis") {
    if (tUpper.includes("SUMBER HUKUM")) {
      return {
        cadangan_aktiviti: "1. Bersoal jawab tentang maksud hadis, sanad, dan matan.\n2. Membincangkan peranan hadis sebagai sumber hukum kedua.\n3. Pembentangan kumpulan tentang pengelasan hadis (perkataan, perbuatan, pengakuan).",
        amali: "-Soal jawab pengetahuan sedia ada mengenai hadis.\n-Aktiviti berkumpulan peranan hadis & pengelasan hadis.\n-Melukis peta pemikiran i-Think.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Menerima pandangan dan pendapat orang lain."
      };
    }
    if (tUpper.includes("PERBANDINGAN") || tUpper.includes("HADIS NABAWY") || tUpper.includes("HADIS QUDSI")) {
      return {
        cadangan_aktiviti: "1. Perbincangan kumpulan tentang perbezaan antara Al-Quran dan hadis.\n2. Membandingkan hadis nabawi dan hadis qudsi.\n3. Melakukan lakonan amalan sunnah seharian (cara makan/minum/berpakaian).",
        amali: "-Membaca hadis secara lisan.\n-Mengamalkan sunnah harian secara istiqamah.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Saling bekerjasama dan bertolak ansur."
      };
    }
    // Default Hadis
    return {
      cadangan_aktiviti: "1. Membaca hadis berserta terjemahan.\n2. Perbincangan kumpulan tentang pengajaran hadis.\n3. Pembentangan menggunakan peta pemikiran i-Think.",
      amali: "Mengamalkan tuntutan hadis dalam kehidupan harian.",
      emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Menerima kepelbagaian."
    };
  }

  // 3. Akidah
  if (bidang === "Akidah") {
    if (tUpper.includes("FITRAH") || tUpper.includes("ISLAM AGAMA FITRAH")) {
      return {
        cadangan_aktiviti: "1. Perbincangan maksud Islam sebagai agama fitrah.\n2. Mengemukakan dalil aqli dan naqli kesesuaian Islam dengan fitrah manusia.\n3. Sesi maklum balas menggunakan papan putih digital.",
        amali: "Menunjukkan keyakinan terhadap kebenaran akidah Islam.",
        emk_perpaduan: "EMK: Sains dan teknologi. Elemen Perpaduan: Hormat-menghormati keyakinan sesama manusia."
      };
    }
    if (tUpper.includes("AKIDAH ISLAM") || tUpper.includes("SUMBER AKIDAH")) {
      return {
        cadangan_aktiviti: "1. Bersoal jawab maksud akidah dan sumber-sumber akidah Islam.\n2. Membina peta buih membandingkan akidah yang benar dan akidah yang salah.\n3. Rumusan guru tentang benteng akidah.",
        amali: "Menunjukkan komitmen memelihara akidah yang sahih.",
        emk_perpaduan: "EMK: Nilai murni (Kejujuran). Elemen Perpaduan: Menerima kepelbagaian latar belakang."
      };
    }
    if (tUpper.includes("ASMA") || tUpper.includes("AL-AHAD") || tUpper.includes("AL-KHALIQ") || tUpper.includes("NAMA ALLAH")) {
      return {
        cadangan_aktiviti: "1. Sumbangsaran maksud Nama Allah Al-Ahad dan Al-Khaliq.\n2. Membincangkan dalil naqli dan aqli kewujudan Allah SWT.\n3. Menghasilkan poster digital mengagungkan ciptaan Allah SWT.",
        amali: "Menghayati keagungan Allah SWT melalui zikir harian.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Bertolak ansur."
      };
    }
    // Default Akidah
    return {
      cadangan_aktiviti: "1. Sumbangsaran konsep akidah berlandaskan dalil naqli.\n2. Menghasilkan peta minda ciri akidah yang benar.\n3. Sesi rumusan berkumpulan.",
      amali: "Melafazkan syahadah dan mempamerkan keyakinan diri.",
      emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Hormat-menghormati."
    };
  }

  // 4. Fiqah
  if (bidang === "Fiqah") {
    if (tUpper.includes("KONSEP IBADAH") || tUpper.includes("JENIS HUKUM")) {
      return {
        cadangan_aktiviti: "1. Sumbangsaran perbezaan ibadah khusus dan umum.\n2. Menjelaskan jenis hukum (Wajib, Sunat, Harus, Makruh, Haram) berserta contoh amalan harian.\n3. Sesi soal jawab interaktif.",
        amali: "Melakukan pengelasan amalan harian mengikut jenis hukum.",
        emk_perpaduan: "EMK: Kelestarian global. Elemen Perpaduan: Bertanggungjawab terhadap tindakan."
      };
    }
    if (tUpper.includes("TAHARAH") || tUpper.includes("BERSUCI")) {
      return {
        cadangan_aktiviti: "1. Sumbangsaran maksud, hukum dan dalil naqli bersuci.\n2. Mengenal pasti alat-alat bersuci serta jenis-jenis air melalui bahan maujud.\n3. Simulasi menyucikan air mutanajjis.",
        amali: "Menunjukkan cara bersuci dengan menggunakan alat bersuci yang betul.",
        emk_perpaduan: "EMK: Nilai murni (Kebersihan). Elemen Perpaduan: Menerima kepelbagaian."
      };
    }
    if (tUpper.includes("NAJIS") || tUpper.includes("MENYUCIKAN NAJIS")) {
      return {
        cadangan_aktiviti: "1. Sumbangsaran definisi najis mukhaffafah, mutawassitah dan mughallazah.\n2. Amali simulasi menyucikan setiap jenis najis (termasuk sertu najis mughallazah).\n3. Aktiviti berkumpulan membincangkan kepentingan bersuci.",
        amali: "Mendemonstrasikan cara membasuh najis secara amali dengan betul.",
        emk_perpaduan: "EMK: Nilai murni (Kebersihan fizikal dan mental). Elemen Perpaduan: Bersikap toleransi."
      };
    }
    if (tUpper.includes("WUDUK") || tUpper.includes("BERWUDUK")) {
      return {
        cadangan_aktiviti: "1. Membaca dalil wuduk dan memahami rukun-rukun wuduk.\n2. Tayangan video simulasi wuduk yang sempurna dan perkara membatalkannya.\n3. Sesi amali wuduk secara berpasangan dengan pemantauan guru.",
        amali: "Melakukan amali wuduk dengan sempurna mengikut tertib.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Saling membantu rakan sebati."
      };
    }
    if (tUpper.includes("SOLAT") || tUpper.includes("SOLAT FARDU")) {
      return {
        cadangan_aktiviti: "1. Perbincangan rukun solat, syarat sah dan perkara membatalkan solat.\n2. Amali solat berjemaah di surau sekolah.\n3. Kuiz kefahaman bacaan dalam solat.",
        amali: "Amali solat fardu lima waktu secara sempurna.",
        emk_perpaduan: "EMK: Nilai murni (Disiplin). Elemen Perpaduan: Bekerjasama merapatkan saf."
      };
    }
    // Default Fiqah
    return {
      cadangan_aktiviti: "1. Simulasi atau amali kaedah bersuci/ibadah secara praktikal.\n2. Sumbangsaran hukum dan contoh berkaitan.\n3. Perbincangan hikmah ibadah.",
      amali: "Tunjuk cara amali ibadah dengan sempurna.",
      emk_perpaduan: "EMK: Kelestarian global. Elemen Perpaduan: Bertanggungjawab."
    };
  }

  // 5. Sirah
  if (bidang === "Sirah") {
    if (tUpper.includes("RIWAYAT HIDUP") || tUpper.includes("NABI MUHAMMAD")) {
      return {
        cadangan_aktiviti: "1. Membaca teks riwayat hidup Nabi Muhammad SAW.\n2. Melukis garis masa peristiwa penting sebelum dan selepas kerasulan.\n3. Sesi kuiz Sirah secara interaktif.",
        amali: "Menulis rumusan ringkas Sirah rasul dan membacakan selawat secara beradab.",
        emk_perpaduan: "EMK: Patriotisme. Elemen Perpaduan: Memupuk rasa cinta kepada kepimpinan yang adil."
      };
    }
    if (tUpper.includes("MASYARAKAT JAHILIYAH") || tUpper.includes("SEBELUM KERASULAN")) {
      return {
        cadangan_aktiviti: "1. Sumbangsaran keadaan masyarakat Arab jahiliyah dari aspek akidah, akhlak, dan sosial.\n2. Membincangkan hikmah perutusan Nabi Muhammad SAW dalam membaiki akhlak manusia.",
        amali: "Menulis komitmen diri menjauhi amalan jahiliyah moden.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Menghargai keharmonian masyarakat."
      };
    }
    // Default Sirah
    return {
      cadangan_aktiviti: "1. Menonton tayangan video sirah Rasulullah SAW.\n2. Aktiviti berkumpulan membina garis masa peristiwa penting.\n3. Mengambil iktibar dan ikrar amalan akhlak.",
      amali: "Membaca selawat dan mencontohi adab rasul.",
      emk_perpaduan: "EMK: Patriotisme. Elemen Perpaduan: Sayangkan negara."
    };
  }

  // 6. Akhlak Islamiah
  if (bidang === "Akhlak Islamiah" || bidang === "Akhlak") {
    if (tUpper.includes("MAHMUDAH") || tUpper.includes("MAZMUMAH")) {
      return {
        cadangan_aktiviti: "1. Sumbangsaran definisi akhlak mahmudah & mazmumah serta contoh.\n2. Menghasilkan poster digital bertemakan akhlak mulia.\n3. Diskusi tujuan memelihara akhlak.",
        amali: "Mempraktikkan amalan akhlak mahmudah di sekolah.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Menghargai dan menghormati sesama rakan."
      };
    }
    if (tUpper.includes("AMANAH")) {
      return {
        cadangan_aktiviti: "1. Sumbangsaran maksud amanah dan dalil kepentingannya.\n2. Simulasi situasi amanah dalam kehidupan harian (sebagai murid, anak, pemimpin).\n3. Rumusan implikasi tidak amanah.",
        amali: "Melaksanakan tugas harian kelas dengan penuh tanggungjawab.",
        emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Saling mempercayai dan bekerjasama."
      };
    }
    if (tUpper.includes("ADAB MENUNTUT ILMU") || tUpper.includes("MENUNTUT ILMU")) {
      return {
        cadangan_aktiviti: "1. Bersoal jawab kepentingan menuntut ilmu dan adab-adabnya.\n2. Aktiviti sumbangsaran kelebihan orang yang berilmu.\n3. Sesi ikrar mematuhi adab menuntut ilmu.",
        amali: "Mempamerkan adab menghormati guru dan rakan sekelas.",
        emk_perpaduan: "EMK: Sains & Teknologi. Elemen Perpaduan: Menghargai perkongsian ilmu rakan."
      };
    }
    // Default Akhlak Islamiah
    return {
      cadangan_aktiviti: "1. Main peranan (role-play) mempamerkan adab dan akhlak terpuji.\n2. Sumbangsaran implikasi akhlak buruk dalam masyarakat.\n3. Refleksi kendiri dan amalan harian.",
      amali: "Mempraktikkan adab mulia dalam komunikasi.",
      emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Menghargai sumbangan rakan."
    };
  }

  // General Catch-all Fallback
  return {
    cadangan_aktiviti: "1. Perbincangan konsep utama secara berkumpulan.\n2. Aktiviti pembentangan hasil perbincangan menggunakan kad manila/papan putih.\n3. Rumusan kefahaman sukatan oleh murid.",
    amali: "Mengamalkan nilai-nilai murni hasil daripada proses PdPc.",
    emk_perpaduan: "EMK: Nilai murni. Elemen Perpaduan: Menerima kepelbagaian."
  };
}

export function populateRptMissingFields(entries: RPTEntryType[]): RPTEntryType[] {
  return entries.map(item => {
    if (!item.cadangan_aktiviti || !item.amali || !item.emk_perpaduan) {
      const fallbacks = getFallbackRptFields(item.bidang, item.tajuk_rumi, item.standard_kandungan);
      return {
        ...item,
        cadangan_aktiviti: item.cadangan_aktiviti || fallbacks.cadangan_aktiviti,
        amali: item.amali || fallbacks.amali,
        emk_perpaduan: item.emk_perpaduan || fallbacks.emk_perpaduan
      };
    }
    return item;
  });
}
