export interface DSKPEntry {
  id: string;
  tingkatan: number;
  bidang: 'Al-Quran' | 'Hadis' | 'Akidah' | 'Fiqah' | 'Sirah' | 'Akhlak Islamiah';
  tajuk: string;
  standard_kandungan: string;
  standard_pembelajaran: string[];
}

export const dskpDatabase: DSKPEntry[] = [
  // TINGKATAN 1
  {
    id: "f1-q1",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 1 hingga 5 Surah Al-Baqarah (Bacaan & Hafalan)",
    standard_kandungan: "1.1 Ayat 1 hingga 5 Surah Al-Baqarah (bacaan dan hafalan)",
    standard_pembelajaran: [
      "1.1.1 Membaca ayat 1 hingga 5 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.1.2 Menyatakan intisari ayat.",
      "1.1.3 Menghafal ayat 1 hingga 5 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.1.4 Mengamalkan ayat 1 hingga 5 Surah Al-Baqarah dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q2",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 201 Surah Al-Baqarah (Bacaan & Hafalan)",
    standard_kandungan: "1.2 Ayat 201 Surah Al-Baqarah (bacaan dan hafalan)",
    standard_pembelajaran: [
      "1.2.1 Membaca ayat 201 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.2.2 Menyatakan intisari ayat.",
      "1.2.3 Menghafal ayat 201 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.2.4 Mengamalkan ayat 201 Surah Al-Baqarah dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q3",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 255 hingga 257 Surah Al-Baqarah (Bacaan & Hafalan)",
    standard_kandungan: "1.3 Ayat 255 hingga 257 Surah Al-Baqarah (bacaan dan hafalan)",
    standard_pembelajaran: [
      "1.3.1 Membaca ayat 255 hingga 257 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.3.2 Menyatakan intisari ayat.",
      "1.3.3 Menghafal ayat 255 hingga 257 Surah Al-Baqarah dengan betul and bertajwid.",
      "1.3.4 Mengamalkan ayat 255 hingga 257 Surah Al-Baqarah dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q4",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 284 hingga 286 Surah Al-Baqarah (Bacaan & Hafalan)",
    standard_kandungan: "1.4 Ayat 284 hingga 286 Surah Al-Baqarah (bacaan dan hafalan)",
    standard_pembelajaran: [
      "1.4.1 Membaca ayat 284 hingga 286 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.4.2 Menyatakan intisari ayat.",
      "1.4.3 Menghafal ayat 284 hingga 286 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.4.4 Mengamalkan ayat 284 hingga 286 Surah Al-Baqarah dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q5",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Hukum Tajwid",
    standard_kandungan: "1.5 Hukum Tajwid: Makhraj huruf, hukum istiazah dan basmalah, al-Syamsiah dan al-Qamariah, wajib al-ghunnah, fawatih al-suwar",
    standard_pembelajaran: [
      "1.5.1 Menyebut makhraj huruf hijaiyah dengan betul.",
      "1.5.2 Menyatakan hukum membaca istiazah dan basmalah.",
      "1.5.3 Menerangkan hukum al-Syamsiah dan al-Qamariah.",
      "1.5.4 Menerangkan hukum wajib al-ghunnah dan fawatih al-suwar.",
      "1.5.5 Mengenal pasti dan menyebut cara bacaan hukum tajwid pilihan dalam ayat Al-Quran.",
      "1.5.6 Mengamalkan hukum tajwid di atas dalam bacaan dengan beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q6",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 1 hingga 7 Surah Al-Fatihah (Bacaan, Hafalan & Kefahaman)",
    standard_kandungan: "1.6 Ayat 1 hingga 7 Surah Al-Fatihah (bacaan, hafalan dan kefahaman)",
    standard_pembelajaran: [
      "1.6.1 Membaca ayat 1 hingga 7 Surah Al-Fatihah dengan betul, bertajwid, lancar dan fasih.",
      "1.6.2 Menghafal ayat 1 hingga 7 Surah Al-Fatihah dengan betul, bertajwid, lancar dan fasih.",
      "1.6.3 Menyatakan terjemahan ayat.",
      "1.6.4 Menerangkan perkara berikut: i. Pujian hanya kepada Allah SWT, ii. Beriman kepada hari akhirat, iii. Menyembah dan meminta pertolongan daripada-Nya, iv. Jalan yang diredhai Allah SWT dan pengajaran ayat.",
      "1.6.5 Menghuraikan pengajaran ayat 1 hingga 7 Surah Al-Fatihah dan menghubungkaitkannya dengan kehidupan.",
      "1.6.6 Memulakan sesuatu amalan dengan basmalah.",
      "1.6.7 Mengamalkan ayat 1 hingga 7 Surah Al-Fatihah dalam kehidupan harian dengan beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q7",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 34 hingga 37 Surah Al-Baqarah (Bacaan & Kefahaman)",
    standard_kandungan: "1.7 Ayat 34 hingga 37 Surah Al-Baqarah (bacaan dan kefahaman)",
    standard_pembelajaran: [
      "1.7.1 Membaca ayat 34 hingga 37 Surah Al-Baqarah dengan betul and bertajwid.",
      "1.7.2 Menyatakan terjemahan ayat.",
      "1.7.3 Menjelaskan ketaatan malaikat dan penderhakaan iblis.",
      "1.7.4 Menerangkan perintah dan larangan Allah SWT kepada Nabi Adam AS dan isterinya.",
      "1.7.5 Menghuraikan cara syaitan menyesatkan manusia serta cara menghindari godaan syaitan.",
      "1.7.6 Menghuraikan pengajaran ayat 34 hingga 37 Surah Al-Baqarah dan menghubungkaitkannya dengan kehidupan.",
      "1.7.7 Muhasabah diri mengenai ketaatan dan penderhakaan terhadap Allah SWT.",
      "1.7.8 Mendidik diri menjauhi sifat takbur dengan beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q8",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 155 dan 156 Surah Al-Baqarah (Bacaan & Kefahaman)",
    standard_kandungan: "1.8 Ayat 155 dan 156 Surah Al-Baqarah (bacaan dan kefahaman)",
    standard_pembelajaran: [
      "1.8.1 Membaca ayat 155 dan 156 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.8.2 Menyatakan terjemahan ayat.",
      "1.8.3 Menyatakan contoh musibah berdasarkan ayat 155 dan 156.",
      "1.8.4 Menjelaskan cara menghadapi musibah menurut Islam.",
      "1.8.5 Menerangkan hikmah di sebalik ujian yang diturunkan Allah SWT kepada manusia.",
      "1.8.6 Menghuraikan pengajaran ayat 155 dan 156 Surah Al-Baqarah dan menghubungkaitkannya dengan kehidupan.",
      "1.8.7 Mengamalkan sifat redha dengan segala ketentuan Allah SWT dalam kehidupan harian dengan beradab dan istiqamah."
    ]
  },
  {
    id: "f1-q9",
    tingkatan: 1,
    bidang: "Al-Quran",
    tajuk: "Ayat 168 Surah Al-Baqarah (Bacaan & Kefahaman)",
    standard_kandungan: "1.9 Ayat 168 Surah Al-Baqarah (bacaan dan kefahaman)",
    standard_pembelajaran: [
      "1.9.1 Membaca ayat 168 Surah Al-Baqarah dengan betul dan bertajwid.",
      "1.9.2 Menyatakan terjemahan ayat.",
      "1.9.3 Menjelaskan tuntutan pengambilan makanan yang halal lagi baik (halalan tayyiban).",
      "1.9.4 Menjelaskan maksud makanan halal dan makanan haram.",
      "1.9.5 Menerangkan akibat memakan makanan haram kepada rohani dan jasmani.",
      "1.9.6 Menghuraikan perbezaan ciri makanan halal dan makanan haram.",
      "1.9.7 Menghuraikan pengajaran ayat 168 Surah Al-Baqarah dan menghubungkaitkannya dengan kehidupan.",
      "1.9.8 Memastikan makanan daripada sumber yang halal lagi baik dengan beradab dan istiqamah."
    ]
  },
  {
    id: "f1-h1",
    tingkatan: 1,
    bidang: "Hadis",
    tajuk: "Hadis Sebagai Sumber Hukum",
    standard_kandungan: "2.1 Hadis Sebagai Sumber Hukum",
    standard_pembelajaran: [
      "2.1.1 Menyatakan maksud hadis, sanad dan matan.",
      "2.1.2 Menjelaskan peranan hadis sebagai sumber hukum.",
      "2.1.3 Menjelaskan pengelasan hadis dari aspek perkataan (qauliah), perbuatan (filiah), pengakuan (taqririah) dan sifat (sifatih/syamail).",
      "2.1.4 Menerangkan perbandingan di antara hadis nabawi dengan hadis qudsi.",
      "2.1.5 Menerangkan perbandingan di antara Al-Quran, hadis nabawi dengan hadis qudsi.",
      "2.1.6 Meyakini dan mengamalkan hadis sebagai sumber hukum secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-h2",
    tingkatan: 1,
    bidang: "Hadis",
    tajuk: "Hadis: Maksud Ikhlas",
    standard_kandungan: "2.2 Hadis: Maksud Ikhlas",
    standard_pembelajaran: [
      "2.2.1 Membaca hadis dengan betul.",
      "2.2.2 Menyatakan terjemahan hadis.",
      "2.2.3 Menyatakan maksud ikhlas.",
      "2.2.4 Menjelaskan ciri-ciri orang yang ikhlas.",
      "2.2.5 Menerangkan kepentingan ikhlas dalam amalan.",
      "2.2.6 Menghuraikan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.2.7 Mengamalkan ikhlas dalam amalan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-h3",
    tingkatan: 1,
    bidang: "Hadis",
    tajuk: "Hadis: Jihad dalam Islam",
    standard_kandungan: "2.3 Hadis: Jihad dalam Islam",
    standard_pembelajaran: [
      "2.3.1 Membaca hadis dengan betul.",
      "2.3.2 Menyatakan terjemahan hadis.",
      "2.3.3 Menerangkan amalan yang diperintahkan dalam hadis.",
      "2.3.4 Menyatakan maksud jihad dan hukumnya.",
      "2.3.5 Menjelaskan jenis-jenis jihad dan keutamaannya.",
      "2.3.6 Menerangkan kelebihan jihad.",
      "2.3.7 Menghuraikan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.3.8 Mengamalkan jihad dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-a1",
    tingkatan: 1,
    bidang: "Akidah",
    tajuk: "Islam Agama Fitrah",
    standard_kandungan: "3.1 Islam Agama Fitrah",
    standard_pembelajaran: [
      "3.1.1 Menyatakan Islam sebagai agama fitrah.",
      "3.1.2 Menerangkan hanya Islam agama yang benar dan sesuai dengan fitrah manusia.",
      "3.1.3 Mengemukakan dalil naqli dan aqli bahawa Islam agama fitrah dan diredhai oleh Allah SWT.",
      "3.1.4 Menerangkan ciri-ciri Islam sebagai agama fitrah.",
      "3.1.5 Meyakini dan mengamalkan Islam dalam kehidupan seharian secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-a2",
    tingkatan: 1,
    bidang: "Akidah",
    tajuk: "Akidah Islam",
    standard_kandungan: "3.2 Akidah Islam",
    standard_pembelajaran: [
      "3.2.1 Menyatakan maksud akidah.",
      "3.2.2 Menyatakan sumber akidah Islam.",
      "3.2.3 Membezakan ciri-ciri akidah yang betul dan akidah yang salah.",
      "3.2.4 Menerangkan kepentingan akidah dalam kehidupan muslim.",
      "3.2.5 Menghuraikan hujah bahawa Islam adalah agama yang benar.",
      "3.2.6 Berpegang dengan akidah Islam sebagai mensyukuri nikmat iman dan Islam secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-a3",
    tingkatan: 1,
    bidang: "Akidah",
    tajuk: "Beriman Kepada Allah SWT",
    standard_kandungan: "3.3 Beriman Kepada Allah SWT",
    standard_pembelajaran: [
      "3.3.1 Menyatakan maksud iman.",
      "3.3.2 Menjelaskan rukun iman.",
      "3.3.3 Menyatakan maksud beriman kepada Allah SWT yang Maha Pencipta, Pemilik, Pentadbir alam dan yang berhak disembah.",
      "3.3.4 Mengemukakan dalil naqli dan aqli bahawa Allah SWT Maha Pencipta, Pemilik, Pentadbir alam dan yang berhak disembah.",
      "3.3.5 Menerangkan kesan beriman kepada Allah SWT yang Maha Pencipta, Pemilik, Pentadbir alam dan yang berhak disembah.",
      "3.3.6 Menghuraikan ciri-ciri berikut: i. Kecintaan yang mutlak kepada Allah SWT, ii. Mengesakan Allah SWT dalam berdoa, bertawakal dan berharap kepada-Nya, iii. Mewujudkan perasaan takut kepada Allah SWT, iv. Mengesakan Allah SWT dalam semua jenis ibadah.",
      "3.3.7 Menghayati keimanan kepada Allah dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-a4",
    tingkatan: 1,
    bidang: "Akidah",
    tajuk: "Asma'ul Husna (Al-Khaliq dan Al-Musawwir)",
    standard_kandungan: "3.4 Asma'ul Husna (Al-Khaliq dan Al-Musawwir)",
    standard_pembelajaran: [
      "3.4.1 Menyatakan 99 nama Allah SWT.",
      "3.4.2 Menyatakan maksud nama Allah: i. Al-Khaliq, ii. Al-Musawwir.",
      "3.4.3 Mengemukakan dalil naqli dan aqli nama Allah SWT Al-Khaliq dan Al-Musawwir.",
      "3.4.4 Menerangkan peranan-peranan manusia dalam mengolah dan menerokai ciptaan Allah SWT.",
      "3.4.5 Mengamal dan menghayati zikir Asma'ul Husna serta doa setiap kali melihat ciptaan Allah SWT yang mengagumkan.",
      "3.4.6 Bersyukur dan redha dengan diri yang dikurniakan oleh Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-f1",
    tingkatan: 1,
    bidang: "Fiqah",
    tajuk: "Konsep Ibadah dan Jenis Hukum",
    standard_kandungan: "4.1 Konsep Ibadah dan Jenis Hukum",
    standard_pembelajaran: [
      "4.1.1 Menjelaskan konsep ibadah dari aspek maksud ibadah, ibadah khusus dan ibadah umum.",
      "4.1.2 Menjelaskan maksud hukum-hukum berikut beserta contoh: i. Wajib, ii. Sunat, iii. Harus, iv. Makruh, v. Haram.",
      "4.1.3 Menghuraikan hubung kait hukum di atas dengan amalan harian murid beserta hikmah.",
      "4.1.4 Mengamalkan tuntutan hukum-hukum Islam secara istiqamah."
    ]
  },
  {
    id: "f1-f2",
    tingkatan: 1,
    bidang: "Fiqah",
    tajuk: "Konsep Bersuci (Thaharah)",
    standard_kandungan: "4.2 Konsep Bersuci (Thaharah)",
    standard_pembelajaran: [
      "4.2.1 Menyatakan maksud, hukum dan dalil naqli bersuci (thaharah).",
      "4.2.2 Menyatakan alat-alat bersuci.",
      "4.2.3 Menerangkan jenis-jenis air beserta contoh.",
      "4.2.4 Menerangkan perbezaan di antara suci dan bersih menurut Islam.",
      "4.2.5 Menerangkan kepentingan bersuci terhadap diri dan persekitaran.",
      "4.2.6 Mengamalkan amalan bersuci dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-f3",
    tingkatan: 1,
    bidang: "Fiqah",
    tajuk: "Jenis Najis dan Cara Menyucikannya",
    standard_kandungan: "4.3 Jenis Najis dan Cara Menyucikannya",
    standard_pembelajaran: [
      "4.3.1 Menyatakan maksud jenis najis mukhaffafah, mutawassithah dan mughallazah beserta cara menyucikannya.",
      "4.3.2 Menunjukkan cara menyucikan setiap jenis najis.",
      "4.3.3 Menerangkan cara menyamak kulit binatang.",
      "4.3.4 Peka terhadap najis dan berusaha membersihkannya dengan istiqamah."
    ]
  },
  {
    id: "f1-f4",
    tingkatan: 1,
    bidang: "Fiqah",
    tajuk: "Istinja'",
    standard_kandungan: "4.4 Istinja'",
    standard_pembelajaran: [
      "4.4.1 Menyatakan maksud, hukum, dalil naqli serta alat-alat istinja'.",
      "4.4.2 Menjelaskan kepentingan beristinja'.",
      "4.4.3 Melakukan tunjuk cara beristinja' dengan alat-alat istinja' secara betul.",
      "4.4.4 Menerangkan adab-adab qadha hajat.",
      "4.4.5 Mengamalkan istinja' yang sempurna secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-f5",
    tingkatan: 1,
    bidang: "Fiqah",
    tajuk: "Wuduk",
    standard_kandungan: "4.5 Wuduk",
    standard_pembelajaran: [
      "4.5.1 Menyatakan maksud, hukum, dalil naqli serta rukun-rukun wuduk.",
      "4.5.2 Menjelaskan kelebihan berwuduk dari sudut sains.",
      "4.5.3 Menyenaraikan perkara-perkara sunat dan makruh ketika berwuduk.",
      "4.5.4 Menyatakan perkara-perkara yang membatalkan wuduk.",
      "4.5.5 Menunjukkan cara-cara wuduk yang sempurna.",
      "4.5.6 Menerangkan hikmah berwuduk.",
      "4.5.7 Melazimi berwuduk dengan sempurna secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-f6",
    tingkatan: 1,
    bidang: "Fiqah",
    tajuk: "Mandi Wajib",
    standard_kandungan: "4.6 Mandi Wajib",
    standard_pembelajaran: [
      "4.6.1 Menyatakan maksud and dalil naqli mandi wajib.",
      "4.6.2 Menjelaskan perkara-perkara yang mewajibkan mandi.",
      "4.6.3 Mengenal pasti perkara yang dilarang semasa berhadas besar.",
      "4.6.4 Menerangkan rukun mandi wajib.",
      "4.6.5 Menunjukkan cara mandi wajib yang betul.",
      "4.6.6 Mengenal pasti perkara-perkara sunat ketika mandi wajib.",
      "4.6.7 Menerangkan hikmah mandi wajib dan mengaitkannya dengan kehidupan.",
      "4.6.8 Menyatakan mandi-mandi sunat.",
      "4.6.9 Menyempurnakan mandi wajib dan melazimi mandi sunat secara istiqamah."
    ]
  },
  {
    id: "f1-f7",
    tingkatan: 1,
    bidang: "Fiqah",
    tajuk: "Solat Fardhu",
    standard_kandungan: "4.7 Solat Fardhu",
    standard_pembelajaran: [
      "4.7.1 Menyatakan maksud solat.",
      "4.7.2 Menjelaskan dalil naqli berkaitan kewajipan solat fardhu.",
      "4.7.3 Menerangkan akibat meninggalkan solat beserta dalil naqli.",
      "4.7.4 Menyatakan syarat-syarat wajib solat.",
      "4.7.5 Menyatakan syarat-syarat sah solat.",
      "4.7.6 Menjelaskan rukun-rukun solat.",
      "4.7.7 Menjelaskan perbezaan sunat ab'adh dengan sunat hai'at.",
      "4.7.8 Menyatakan perkara-perkara yang membatalkan solat.",
      "4.7.9 Menerangkan hikmah solat dalam kehidupan mukmin.",
      "4.7.10 Menjelaskan kelebihan solat dari sudut sains.",
      "4.7.11 Melaksanakan amali solat fardhu.",
      "4.7.12 Menjelaskan maksud khusyuk dalam solat dan kepentingannya.",
      "4.7.13 Menjelaskan peranan hati, akal dan anggota untuk khusyuk dalam solat.",
      "4.7.14 Menerangkan perkara-perkara yang menghalang khusyuk solat.",
      "4.7.15 Istiqamah dalam menunaikan solat dengan sempurna dan khusyuk."
    ]
  },
  {
    id: "f1-s1",
    tingkatan: 1,
    bidang: "Sirah",
    tajuk: "Riwayat Hidup Nabi Muhammad SAW",
    standard_kandungan: "5.1 Riwayat Hidup Nabi Muhammad SAW",
    standard_pembelajaran: [
      "5.1.1 Menyatakan riwayat hidup Nabi Muhammad SAW.",
      "5.1.2 Menjelaskan peristiwa penting dalam kehidupan Nabi Muhammad SAW: i. Sebelum kerasulan, ii. Selepas kerasulan.",
      "5.1.3 Menerangkan akhlak Nabi Muhammad SAW.",
      "5.1.4 Menghuraikan iktibar daripada riwayat hidup, peristiwa penting dan akhlak Nabi Muhammad SAW.",
      "5.1.5 Mencontohi akhlak Nabi Muhammad SAW dalam kehidupan.",
      "5.1.6 Berselawat ke atas Nabi Muhammad SAW secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-s2",
    tingkatan: 1,
    bidang: "Sirah",
    tajuk: "Masyarakat Arab Sebelum Kerasulan Nabi Muhammad SAW",
    standard_kandungan: "5.2 Masyarakat Arab Sebelum Kerasulan Nabi Muhammad SAW",
    standard_pembelajaran: [
      "5.2.1 Menyatakan maksud jahiliyah.",
      "5.2.2 Menjelaskan keadaan masyarakat Arab sebelum kerasulan Nabi Muhammad SAW dari segi: i. akidah, ii. akhlak.",
      "5.2.3 Menerangkan sebab Rasulullah SAW diutuskan kepada masyarakat jahiliyah.",
      "5.2.4 Menghuraikan nilai-nilai negatif masyarakat Arab sebelum kerasulan Nabi Muhammad SAW dan mengambil pengajaran daripadanya.",
      "5.2.5 Membina jati diri muslim.",
      "5.2.6 Menjaga batas pergaulan dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-s3",
    tingkatan: 1,
    bidang: "Sirah",
    tajuk: "Keunggulan Perjuangan Tokoh-Tokoh Khulafa' Al-Rasyidin",
    standard_kandungan: "5.3 Keunggulan Perjuangan Tokoh-Tokoh Khulafa' Al-Rasyidin",
    standard_pembelajaran: [
      "5.3.1 Menyatakan riwayat hidup Khulafa' Al-Rasyidin: i. Saidina Abu Bakar al-Siddiq, ii. Saidina Umar al-Khattab, iii. Saidina Uthman bin Affan, iv. Saidina Ali bin Abi Talib.",
      "5.3.2 Menerangkan sifat-sifat utama setiap Khulafa' Al-Rasyidin.",
      "5.3.3 Menerangkan sumbangan Khulafa' Al-Rasyidin dalam menegakkan dakwah Islamiah.",
      "5.3.4 Menghuraikan pengajaran daripada perjuangan Khulafa' Al-Rasyidin.",
      "5.3.5 Melaksanakan tugasan dan tanggungjawab yang diberikan sebaik mungkin secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-ak1",
    tingkatan: 1,
    bidang: "Akhlak Islamiah",
    tajuk: "Konsep Akhlak Islamiah",
    standard_kandungan: "6.1 Konsep Akhlak Islamiah",
    standard_pembelajaran: [
      "6.1.1 Menyatakan maksud akhlak.",
      "6.1.2 Menjelaskan maksud akhlak mahmudah dan contoh serta mengamalkannya.",
      "6.1.3 Menyatakan dalil naqli berkaitan kelebihan berakhlak mulia.",
      "6.1.4 Menjelaskan maksud akhlak mazmumah dan contoh serta menjauhinya.",
      "6.1.5 Menerangkan tujuan memelihara akhlak.",
      "6.1.6 Menghuraikan implikasi tidak memelihara akhlak dalam kehidupan.",
      "6.1.7 Mengamalkan akhlak mahmudah dalam kehidupan dan menjauhi akhlak mazmumah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-ak2",
    tingkatan: 1,
    bidang: "Akhlak Islamiah",
    tajuk: "Amanah",
    standard_kandungan: "6.2 Amanah",
    standard_pembelajaran: [
      "6.2.1 Menyatakan maksud amanah.",
      "6.2.2 Menyatakan dalil naqli tuntutan bersikap amanah.",
      "6.2.3 Menjelaskan kepentingan bersikap amanah.",
      "6.2.4 Menerangkan cara mengamalkan sifat amanah terhadap: i. diri, ii. keluarga, iii. masyarakat.",
      "6.2.5 Menghuraikan implikasi tidak amanah terhadap: i. diri, ii. keluarga, iii. masyarakat.",
      "6.2.6 Mengamalkan amanah dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f1-ak3",
    tingkatan: 1,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Menuntut Ilmu",
    standard_kandungan: "6.3 Adab Menuntut Ilmu",
    standard_pembelajaran: [
      "6.3.1 Menyatakan kewajipan menuntut ilmu serta dalil.",
      "6.3.2 Menjelaskan adab-adab menuntut ilmu.",
      "6.3.3 Menerangkan kepentingan beradab ketika menuntut ilmu.",
      "6.3.4 Menerangkan akibat tidak beradab ketika menuntut ilmu.",
      "6.3.5 Menghuraikan kelebihan orang yang berilmu dan menuntut ilmu.",
      "6.3.6 Mengamalkan adab menuntut ilmu secara beradab dan istiqamah.",
      "6.3.7 Mencintai ilmu dengan menghadiri majlis ilmu dan membaca buku."
    ]
  },
  {
    id: "f1-ak4",
    tingkatan: 1,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Menjaga Maruah Diri",
    standard_kandungan: "6.4 Adab Menjaga Maruah Diri",
    standard_pembelajaran: [
      "6.4.1 Menyatakan maksud menjaga maruah diri.",
      "6.4.2 Menyatakan dalil naqli kewajipan menjaga maruah diri.",
      "6.4.3 Menjelaskan kewajipan menjaga maruah diri.",
      "6.4.4 Menerangkan cara-cara menjaga maruah diri dari aspek: i. pakaian, ii. percakapan, iii. tingkah laku.",
      "6.4.5 Menerangkan akibat tidak menjaga maruah diri.",
      "6.4.6 Menghuraikan hikmah menjaga maruah diri.",
      "6.4.7 Menjaga maruah diri dalam semua keadaan secara beradab dan istiqamah."
    ]
  },

  // TINGKATAN 2
  {
    id: "f2-q1",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Surah Ali-Imran (Ayat 8): Memohon Ketetapan Iman",
    standard_kandungan: "1.10 Membaca dan menghafaz Surah Ali-Imran ayat 8.",
    standard_pembelajaran: [
      "1.10.1 Membaca ayat 8 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.10.2 Menyatakan maksud ayat.",
      "1.10.3 Menghafaz ayat 8 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.10.4 Mengamalkan bacaan ayat 8 Surah Ali-Imran dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-q2",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Surah Ali-Imran (Ayat 18): Keesaan Allah SWT",
    standard_kandungan: "1.11 Membaca dan menghafaz Surah Ali-Imran ayat 18.",
    standard_pembelajaran: [
      "1.11.1 Membaca ayat 18 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.11.2 Menyatakan maksud ayat.",
      "1.11.3 Menghafaz ayat 18 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.11.4 Mengamalkan bacaan ayat 18 Surah Ali-Imran dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-q3",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Surah Ali-Imran (Ayat 26-27): Kekuasaan Allah SWT",
    standard_kandungan: "1.12 Membaca dan menghafaz Surah Ali-Imran ayat 26-27.",
    standard_pembelajaran: [
      "1.12.1 Membaca ayat 26 dan 27 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.12.2 Menyatakan maksud ayat.",
      "1.12.3 Menghafaz ayat 26 dan 27 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.12.4 Mengamalkan bacaan ayat 26 dan 27 Surah Ali-Imran dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-q4",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Hukum Tajwid: Nun Sakinah, Tanwin dan Mim Sakinah",
    standard_kandungan: "1.13 Menilai hukum tajwid (Hukum Nun Sakinah & Tanwin, Hukum Mim Sakinah) dlm pembacaan Al-Quran.",
    standard_pembelajaran: [
      "1.13.1 Menjelaskan maksud dan cara bacaan hukum tajwid berikut berserta contoh: i. Hukum Nun Sakinah dan Tanwin (Izhar Halqi, Idgham Maal Ghunnah, Idgham Bila Ghunnah, Iqlab, Ikhfa' Haqiqi), ii. Hukum Mim Sakinah (Izhar Syafawi, Ikhfa' Syafawi, Idgham Syafawi/Mithlain).",
      "1.13.2 Mengenal pasti dan membaca ayat Al-Quran yang mengandungi hukum tajwid di atas.",
      "1.13.3 Mengamalkan hukum tajwid di atas dalam bacaan Al-Quran secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-q5",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Surah Ali-Imran (Ayat 103): Perpaduan Asas Kesejahteraan",
    standard_kandungan: "1.14 Membaca ayat 103 Surah Ali-Imran (Kefahaman): Perpaduan Asas Kesejahteraan.",
    standard_pembelajaran: [
      "1.14.1 Membaca ayat 103 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.14.2 Menyatakan terjemahan ayat.",
      "1.14.3 Menerangkan sebab turun ayat.",
      "1.14.4 Menjelaskan maksud 'berpegang dengan tali Allah'.",
      "1.14.5 Menerangkan cara mengukuhkan persaudaraan dalam Islam.",
      "1.14.6 Menerangkan hikmah persaudaraan dalam Islam.",
      "1.14.7 Merumuskan pengajaran ayat 103 Surah Ali-Imran dan menghubungkaitkannya dengan kehidupan.",
      "1.14.8 Memupuk semangat persaudaraan sesama manusia secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-q6",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Surah Ali-Imran (Ayat 133-136): Ciri-Ciri Orang Bertaqwa",
    standard_kandungan: "1.15 Membaca ayat 133-136 Surah Ali-Imran (Kefahaman): Ciri-Ciri Orang Bertaqwa.",
    standard_pembelajaran: [
      "1.15.1 Membaca ayat 133-136 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.15.2 Menyatakan terjemahan ayat.",
      "1.15.3 Menjelaskan tuntutan bersegera memohon keampunan Allah SWT.",
      "1.15.4 Menjelaskan ciri-ciri orang bertakwa berdasarkan ayat.",
      "1.15.5 Menjelaskan syarat bertaubat yang diterima oleh Allah SWT.",
      "1.15.6 Merumuskan pengajaran ayat 133-136 Surah Ali-Imran dan menghubungkaitkannya dengan kehidupan.",
      "1.15.7 Mengamalkan sikap bersegera memohon keampunan Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-q7",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Surah Ali-Imran (Ayat 159): Dakwah Rasulullah SAW",
    standard_kandungan: "1.16 Membaca ayat 159 Surah Ali-Imran (Kefahaman): Dakwah Rasulullah SAW.",
    standard_pembelajaran: [
      "1.16.1 Membaca ayat 159 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.16.2 Menyatakan terjemahan ayat.",
      "1.16.3 Menerangkan tuntutan ayat: bersikap lemah lembut, pemaaf, memohon ampun untuk orang lain, bermesyuarat, serta berazam dan bertawakal.",
      "1.16.4 Merumuskan pengajaran ayat 159 Surah Ali-Imran dan menghubungkaitkannya dengan kehidupan.",
      "1.16.5 Mengamalkan sifat lemah lembut, bermesyuarat dan bertawakal secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-q8",
    tingkatan: 2,
    bidang: "Al-Quran",
    tajuk: "Surah An-Nisa' (Ayat 29): Mencari Harta Yang Halal",
    standard_kandungan: "1.17 Membaca ayat 29 Surah An-Nisa' (Kefahaman): Mencari Harta Yang Halal.",
    standard_pembelajaran: [
      "1.17.1 Membaca ayat 29 Surah An-Nisa' dengan betul, lancar serta bertajwid.",
      "1.17.2 Menyatakan terjemahan ayat.",
      "1.17.3 Menerangkan kepentingan memelihara dan menghargai harta serta nyawa.",
      "1.17.4 Menjelaskan larangan mengambil dan menggunakan harta secara batil.",
      "1.17.5 Menjelaskan larangan membinasakan diri sendiri dan orang lain.",
      "1.17.6 Merumuskan pengajaran ayat 29 Surah An-Nisa' dan menghubungkaitkannya dengan kehidupan.",
      "1.17.7 Menghargai nikmat harta dan nyawa kurniaan Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-h1",
    tingkatan: 2,
    bidang: "Hadis",
    tajuk: "Mencegah Kemungkaran Tanggungjawab Bersama",
    standard_kandungan: "2.4 Mencegah Kemungkaran Tanggungjawab Bersama.",
    standard_pembelajaran: [
      "2.4.1 Membaca hadis dengan betul.",
      "2.4.2 Menyatakan terjemahan hadis.",
      "2.4.3 Menjelaskan maksud kemungkaran.",
      "2.4.4 Menjelaskan hukum mencegah kemungkaran.",
      "2.4.5 Menjelaskan cara mencegah kemungkaran dengan tangan, lidah dan hati secara berhikmah.",
      "2.4.6 Menerangkan hikmah mencegah kemungkaran.",
      "2.4.7 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.4.8 Berhikmah dalam mencegah kemungkaran secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-h2",
    tingkatan: 2,
    bidang: "Hadis",
    tajuk: "Mencari Rezeki yang Halal",
    standard_kandungan: "2.5 Memahami tuntutan mencari rezeki halal berdasarkan hadis.",
    standard_pembelajaran: [
      "2.5.1 Membaca hadis dengan betul.",
      "2.5.2 Menyatakan terjemahan hadis.",
      "2.5.3 Menjelaskan maksud halal, haram dan syubhah beserta contoh.",
      "2.5.4 Menerangkan hikmah menjauhi perkara haram dan syubhah.",
      "2.5.5 Menerangkan peranan hati dalam kehidupan manusia.",
      "2.5.6 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.5.7 Mengelakkan perkara haram dan syubhah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-a1",
    tingkatan: 2,
    bidang: "Akidah",
    tajuk: "Kekuasaan Allah SWT: Al-Qadir dan Al-Muqtadir",
    standard_kandungan: "3.5 Nama Allah SWT Al-Qadir dan Al-Muqtadir.",
    standard_pembelajaran: [
      "3.5.1 Menyatakan maksud Al-Qadir dan Al-Muqtadir.",
      "3.5.2 Menyatakan dalil naqli nama Allah SWT Al-Qadir dan Al-Muqtadir.",
      "3.5.3 Merumuskan bukti Al-Qadir dan Al-Muqtadir serta menghubungkaitkannya dengan kehidupan.",
      "3.5.4 Menanamkan sifat takut terhadap pembalasan dan kekuasaan Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-a2",
    tingkatan: 2,
    bidang: "Akidah",
    tajuk: "Beriman kepada Malaikat",
    standard_kandungan: "3.6 Beriman kepada Malaikat.",
    standard_pembelajaran: [
      "3.6.1 Menyatakan maksud beriman kepada Malaikat.",
      "3.6.2 Menyatakan dalil naqli kewajipan beriman kepada Malaikat.",
      "3.6.3 Menyatakan nama 10 malaikat utama beserta tugasnya.",
      "3.6.4 Menjelaskan perbezaan antara malaikat dengan manusia.",
      "3.6.5 Menerangkan hikmah beriman kepada Malaikat.",
      "3.6.6 Merumuskan kesan beriman kepada Malaikat dalam tindakan seharian.",
      "3.6.7 Melakukan kebaikan dan menjauhi kemungkaran secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f1",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Solat Berjemaah Wadah Kesatuan",
    standard_kandungan: "4.8 Solat Berjemaah Wadah Kesatuan.",
    standard_pembelajaran: [
      "4.8.1 Menyatakan maksud, hukum dan dalil solat berjemaah.",
      "4.8.2 Menjelaskan syarat menjadi imam dan makmum.",
      "4.8.3 Menjelaskan kedudukan imam dan makmum ketika solat berjemaah.",
      "4.8.4 Menjelaskan syarat sah solat berjemaah.",
      "4.8.5 Menjelaskan perbezaan antara makmum muafik dengan makmum masbuk.",
      "4.8.6 Menjelaskan kaifiat solat bagi makmum masbuk.",
      "4.8.7 Menerangkan hikmah solat berjemaah.",
      "4.8.8 Melaksanakan amali solat berjemaah.",
      "4.8.9 Menunaikan solat secara berjemaah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f2",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Solat Jumaat Kewajipan Setiap Muslim",
    standard_kandungan: "4.9 Solat Jumaat Kewajipan Setiap Muslim.",
    standard_pembelajaran: [
      "4.9.1 Menyatakan maksud, hukum and dalil solat Jumaat.",
      "4.9.2 Menyatakan syarat wajib dan syarat sah solat Jumaat.",
      "4.9.3 Menjelaskan maksud mustautin, mukim dan musafir beserta hukum menunaikan solat Jumaat.",
      "4.9.4 Menerangkan maksud, hukum, rukun dan syarat sah khutbah Jumaat.",
      "4.9.5 Menerangkan adab mendengar khutbah Jumaat.",
      "4.9.6 Menerangkan amalan sunat hari Jumaat.",
      "4.9.7 Merumuskan hikmah solat Jumaat.",
      "4.9.8 Melaksanakan amali solat Jumaat.",
      "4.9.9 Menunaikan solat Jumaat secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f3",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Tayammum Kemudahan daripada Allah",
    standard_kandungan: "4.10 Tayammum Kemudahan daripada Allah.",
    standard_pembelajaran: [
      "4.10.1 Menyatakan maksud, hukum dan dalil tayammum.",
      "4.10.2 Menjelaskan sebab yang mengharuskan tayammum.",
      "4.10.3 Menjelaskan syarat, rukun, perkara sunat dan perkara yang membatalkan tayammum.",
      "4.10.4 Menunjukkan cara bertayammum yang betul.",
      "4.10.5 Menerangkan hikmah disyariatkan tayammum.",
      "4.10.6 Melaksanakan amali tayammum.",
      "4.10.7 Sentiasa bersiap sedia menghadapi sebarang kesulitan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f4",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Menyapu Balutan Kelonggaran Bersuci",
    standard_kandungan: "4.11 Menyapu Balutan Kelonggaran Bersuci.",
    standard_pembelajaran: [
      "4.11.1 Menyatakan maksud menyapu balutan.",
      "4.11.2 Menjelaskan hukum dan dalil menyapu balutan.",
      "4.11.3 Menjelaskan cara berwuduk, bertayammum dan mandi wajib bagi orang yang berbalut anggotanya.",
      "4.11.4 Menunjukkan cara menyapu balutan.",
      "4.11.5 Menerangkan hikmah disyariatkan menyapu balutan.",
      "4.11.6 Melaksanakan amali menyapu balutan.",
      "4.11.7 Bersyukur atas kemudahan yang diberikan oleh Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f5",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Solat Jamak dan Qasar Musafir Pemudah Cara",
    standard_kandungan: "4.12 Solat Jamak dan Qasar Musafir Pemudah Cara.",
    standard_pembelajaran: [
      "4.12.1 Menyatakan maksud solat jamak dan qasar.",
      "4.12.2 Menjelaskan hukum, dalil dan syarat perjalanan yang diharuskan jamak dan qasar.",
      "4.12.3 Menjelaskan pembahagian solat jamak (Jamak Taqdim, Jamak Takhir).",
      "4.12.4 Menjelaskan syarat sah solat jamak dan qasar.",
      "4.12.5 Menerangkan kaifiat solat jamak dan qasar.",
      "4.12.6 Merumuskan hikmah solat jamak dan qasar.",
      "4.12.7 Melaksanakan amali solat jamak dan qasar.",
      "4.12.8 Menggunakan kemudahan (rukhsah) Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f6",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Solat Ketika Sakit Bukti Kasih Sayang Allah",
    standard_kandungan: "4.13 Solat Ketika Sakit Bukti Kasih Sayang Allah.",
    standard_pembelajaran: [
      "4.13.1 Menyatakan hukum solat ketika sakit.",
      "4.13.2 Menjelaskan kaifiat solat ketika sakit (berdiri, duduk, mengiring, menelentang, isyarat mata, isyarat hati).",
      "4.13.3 Menerangkan hikmah solat ketika sakit.",
      "4.13.4 Melaksanakan amali solat ketika sakit.",
      "4.13.5 Melaksanakan solat fardhu dalam setiap keadaan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f7",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Puasa Ramadhan Madrasah Tarbiyah",
    standard_kandungan: "4.14 Puasa Ramadhan Madrasah Tarbiyah.",
    standard_pembelajaran: [
      "4.14.1 Menyatakan maksud, hukum and dalil puasa Ramadhan.",
      "4.14.2 Menyatakan syarat wajib, syarat sah, rukun dan perkara yang membatalkan puasa.",
      "4.14.3 Menjelaskan perkara sunat dan makruh ketika berpuasa.",
      "4.14.4 Menjelaskan jenis-jenis puasa.",
      "4.14.5 Menjelaskan golongan yang diharuskan berbuka puasa.",
      "4.14.6 Menjelaskan golongan yang wajib qadha', membayar fidyah dan kaffarah puasa.",
      "4.14.7 Menjelaskan keistimewaan bulan Ramadhan.",
      "4.14.8 Merumuskan hikmah berpuasa dari sudut syarak dan sains.",
      "4.14.9 Melaksanakan ibadah puasa dengan sempurna secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-f8",
    tingkatan: 2,
    bidang: "Fiqah",
    tajuk: "Solat Sunat Tarawih dan Solat Sunat Witir",
    standard_kandungan: "4.15 Solat Sunat Tarawih dan Solat Sunat Witir.",
    standard_pembelajaran: [
      "4.15.1 Menyatakan maksud, hukum dan dalil solat sunat tarawih dan witir.",
      "4.15.2 Menjelaskan kaifiat solat sunat tarawih dan witir.",
      "4.15.3 Merumuskan hikmah menunaikan solat sunat tarawih dan witir.",
      "4.15.4 Melaksanakan amali solat sunat tarawih dan witir.",
      "4.15.5 Melazimi solat sunat tarawih dan witir pada bulan Ramadhan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-s1",
    tingkatan: 2,
    bidang: "Sirah",
    tajuk: "Dakwah Rasulullah SAW di Mekah",
    standard_kandungan: "5.4 Dakwah Rasulullah SAW di Mekah.",
    standard_pembelajaran: [
      "5.4.1 Menjelaskan sejarah dakwah Rasulullah SAW di Mekah secara ringkas.",
      "5.4.2 Menjelaskan cara dakwah Rasulullah SAW secara rahsia dan terang-terangan.",
      "5.4.3 Menjelaskan faktor kejayaan dakwah Rasulullah SAW di Mekah.",
      "5.4.4 Menjelaskan bentuk penentangan yang dihadapi oleh Rasulullah SAW ketika berdakwah.",
      "5.4.5 Merumuskan iktibar daripada dakwah Rasulullah SAW di Mekah.",
      "5.4.6 Mencontohi ketabahan Rasulullah SAW dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-s2",
    tingkatan: 2,
    bidang: "Sirah",
    tajuk: "Hijrah Rasulullah SAW ke Madinah",
    standard_kandungan: "5.5 Hijrah Rasulullah SAW ke Madinah.",
    standard_pembelajaran: [
      "5.5.1 Menyatakan maksud, dalil dan faktor yang mendorong Hijrah Rasulullah SAW ke Madinah.",
      "5.5.2 Menjelaskan kronologi peristiwa Hijrah Rasulullah SAW ke Madinah.",
      "5.5.3 Menjelaskan kesan daripada peristiwa Hijrah Rasulullah SAW ke Madinah.",
      "5.5.4 Merumuskan iktibar daripada peristiwa Hijrah Rasulullah SAW ke Madinah.",
      "5.5.5 Melakukan perubahan ke arah kebaikan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-s3",
    tingkatan: 2,
    bidang: "Sirah",
    tajuk: "Kepimpinan Rasulullah SAW di Madinah",
    standard_kandungan: "5.6 Kepimpinan Rasulullah SAW di Madinah.",
    standard_pembelajaran: [
      "5.6.1 Menjelaskan kepimpinan Rasulullah SAW di Madinah dari aspek (ibadah, kemasyarakatan, politik, ketenteraan).",
      "5.6.2 Merumuskan iktibar daripada kepimpinan Rasulullah SAW di Madinah.",
      "5.6.3 Mencontohi kepimpinan Rasulullah SAW dalam kehidupan harian secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-s4",
    tingkatan: 2,
    bidang: "Sirah",
    tajuk: "Keunggulan Perjuangan Tokoh Wanita Islam",
    standard_kandungan: "5.7 Keunggulan Perjuangan Tokoh Wanita Islam.",
    standard_pembelajaran: [
      "5.7.1 Menyatakan riwayat hidup tokoh wanita Islam secara ringkas (Saidatuna Khadijah, Saidatuna Aisyah, Saidatuna Fatimah, Saidatuna Sumayyah).",
      "5.7.2 Menerangkan sumbangan tokoh wanita Islam tersebut dalam menegakkan dakwah Islamiah.",
      "5.7.3 Merumuskan iktibar daripada perjuangan tokoh wanita Islam tersebut.",
      "5.7.4 Mencontohi akhlak tokoh wanita Islam tersebut secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-ak1",
    tingkatan: 2,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Malu Perisai Iman",
    standard_kandungan: "6.5 Sifat Malu Perisai Iman.",
    standard_pembelajaran: [
      "6.5.1 Menyatakan maksud and dalil naqli sifat malu.",
      "6.5.2 Menjelaskan pembahagian sifat malu (malu yang dituntut dan malu yang dilarang).",
      "6.5.3 Menjelaskan hubung kait sifat malu dengan keimanan.",
      "6.5.4 Merumuskan hikmah bersifat malu dalam kehidupan.",
      "6.5.5 Mengamalkan sifat malu secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-ak2",
    tingkatan: 2,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Mahabbah (Kasih Sayang)",
    standard_kandungan: "6.6 Sifat Mahabbah (Kasih Sayang).",
    standard_pembelajaran: [
      "6.6.1 Menyatakan maksud and dalil naqli sifat mahabbah.",
      "6.6.2 Menjelaskan pembahagian mahabbah (kasih sayang) kepada Allah SWT, Rasulullah SAW, sesama manusia dan makhluk lain.",
      "6.6.3 Menerangkan cara menyuburkan sifat mahabbah dalam kehidupan.",
      "6.6.4 Merumuskan hikmah bersifat mahabbah dalam kehidupan harian.",
      "6.6.5 Menyebarkan kasih sayang sesama makhluk secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-ak3",
    tingkatan: 2,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Kepada Ibu Bapa dan Keluarga",
    standard_kandungan: "6.7 Adab Kepada Ibu Bapa dan Keluarga.",
    standard_pembelajaran: [
      "6.7.1 Menyatakan dalil naqli kewajipan beradab kepada ibu bapa dan keluarga.",
      "6.7.2 Menjelaskan adab terhadap ibu bapa dan keluarga dari aspek percakapan dan tingkah laku.",
      "6.7.3 Menerangkan punca dan akibat penderhakaan terhadap ibu bapa.",
      "6.7.4 Merumuskan hikmah beradab kepada ibu bapa dan keluarga.",
      "6.7.5 Mengasihi dan menghormati ibu bapa serta keluarga secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-ak4",
    tingkatan: 2,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Berjiran",
    standard_kandungan: "6.8 Adab Berjiran.",
    standard_pembelajaran: [
      "6.8.1 Menyatakan maksud jiran dan dalil naqli tuntutan beradab dengan jiran.",
      "6.8.2 Menjelaskan adab-adab dengan jiran (hak dan tanggungjawab terhadap jiran).",
      "6.8.3 Menerangkan hikmah mengamalkan adab berjiran.",
      "6.8.4 Menerangkan implikasi tidak beradab dengan jiran.",
      "6.8.5 Menghormati jiran tetangga dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f2-ak5",
    tingkatan: 2,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab di Masjid",
    standard_kandungan: "6.9 Adab di Masjid.",
    standard_pembelajaran: [
      "6.9.1 Menyatakan maksud masjid dan dalil naqli tuntutan mengimarahkannya.",
      "6.9.2 Menjelaskan adab di masjid (adab masuk, berada di dalam, dan keluar dari masjid).",
      "6.9.3 Menerangkan cara mengimarahkan masjid.",
      "6.9.4 Merumuskan hikmah menjaga adab di masjid.",
      "6.9.5 Memelihara adab di masjid dalam sebarang keadaan secara beradab dan istiqamah."
    ]
  },

  // TINGKATAN 3
  {
    id: "f3-q1",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Surah Al-A'raf (Ayat 23): Memohon Keampunan",
    standard_kandungan: "1.18 Membaca dan menghafaz Surah Al-A'raf ayat 23.",
    standard_pembelajaran: [
      "1.18.1 Membaca ayat 23 Surah Al-A'raf dengan betul, lancar serta bertajwid.",
      "1.18.2 Menyatakan intisari ayat.",
      "1.18.3 Menghafaz ayat 23 Surah Al-A'raf dengan betul, lancar serta bertajwid.",
      "1.18.4 Mengamalkan bacaan ayat 23 Surah Al-A'raf dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-q2",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Surah Al-Kahfi (Ayat 1-10): Perlindungan drpd Fitnah Dajjal",
    standard_kandungan: "1.19 Membaca dan menghafaz Surah Al-Kahfi ayat 1-10.",
    standard_pembelajaran: [
      "1.19.1 Membaca ayat 1-10 Surah Al-Kahfi dengan betul, lancar serta bertajwid.",
      "1.19.2 Menyatakan intisari ayat.",
      "1.19.3 Menghafaz ayat 1-10 Surah Al-Kahfi dengan betul, lancar serta bertajwid.",
      "1.19.4 Mengamalkan bacaan ayat 1-10 Surah Al-Kahfi dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-q3",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Hukum Tajwid: Hukum Mad Asli dan Mad Far'i",
    standard_kandungan: "1.20 Menilai hukum mad yang dipelajari dan mengamalkannya dlm pembacaan Al-Quran.",
    standard_pembelajaran: [
      "1.20.1 Menjelaskan maksud dan cara bacaan hukum tajwid berikut berserta contoh: i. Mad asli, ii. Mad aridh lissukun, iii. Mad wajib muttasil, iv. Mad jaiz munfasil, v. Mad lin, vi. Mad iwad, vii. Mad badal.",
      "1.20.2 Menentukan dan membaca ayat Al-Quran yang mengandungi hukum tajwid di atas.",
      "1.20.3 Mengamalkan hukum tajwid diletakkan di atas dalam bacaan Al-Quran secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-q4",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Surah Al-A'raf (Ayat 179): Mengoptimumkan Pancaindera",
    standard_kandungan: "1.21 Membaca ayat 179 Surah Al-A'raf (Kefahaman): Mengoptimumkan Pancaindera.",
    standard_pembelajaran: [
      "1.21.1 Membaca ayat 179 Surah Al-A'raf dengan betul, lancar serta bertajwid.",
      "1.21.2 Menyatakan terjemahan ayat.",
      "1.21.3 Menerangkan takrif penghuni neraka, serta cara memanfaatkan hati, mata dan telinga untuk mencari kebenaran.",
      "1.21.4 Merumuskan pengajaran ayat 179 Surah Al-A'raf dan menghubungkaitkannya dengan kehidupan.",
      "1.21.5 Memanfaatkan nikmat pancaindera dengan baik secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-q5",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Surah Al-A'raf (Ayat 205-206): Adab Berdoa dan Peranan Zikir",
    standard_kandungan: "1.22 Membaca ayat 205-206 Surah Al-A'raf (Kefahaman): Adab Berdoa dan Peranan Zikir.",
    standard_pembelajaran: [
      "1.22.1 Membaca ayat 205-206 Surah Al-A'raf dengan betul, lancar serta bertajwid.",
      "1.22.2 Menyatakan terjemahan ayat.",
      "1.22.3 Menjelaskan perintah Allah SWT dalam ayat.",
      "1.22.4 Menjelaskan maksud zikir.",
      "1.22.5 Menjelaskan adab berzikir dan peranan zikir.",
      "1.22.6 Menerangkan ketaatan malaikat dalam berzikir kepada Allah SWT.",
      "1.22.7 Merumuskan pengajaran ayat 205-206 Surah Al-A'raf dan menghubungkaitkannya dengan kehidupan.",
      "1.22.8 Melazimi zikir dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-q6",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Surah At-Taubah (Ayat 100): Pengiktirafan Allah kpd Sahabat",
    standard_kandungan: "1.23 Membaca ayat 100 Surah At-Taubah (Kefahaman): Pengiktirafan Allah kpd Sahabat.",
    standard_pembelajaran: [
      "1.23.1 Membaca ayat 100 Surah At-Taubah dengan betul, lancar serta bertajwid.",
      "1.23.2 Menyatakan terjemahan ayat.",
      "1.23.3 Menerangkan takrif sahabat dan pengiktirafan Allah SWT terhadap para sahabat nabi.",
      "1.23.4 Merumuskan pengajaran ayat 100 Surah At-Taubah dan menghubungkaitkannya dengan kehidupan.",
      "1.23.5 Mencontohi sifat dan amalan para sahabat serta mengamalkannya secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-q7",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Surah An-Nur (Ayat 30-31): Adab Memelihara Pandangan",
    standard_kandungan: "1.24 Membaca ayat 30-31 Surah An-Nur (Kefahaman): Adab Memelihara Pandangan.",
    standard_pembelajaran: [
      "1.24.1 Membaca ayat 30-31 Surah An-Nur dengan betul, lancar serta bertajwid.",
      "1.24.2 Menyatakan terjemahan ayat.",
      "1.24.3 Menghuraikan perintah Allah SWT dalam ayat: i. Menundukkan pandangan daripada melihat perkara yang haram, ii. Memelihara kehormatan diri daripada hubungan yang menyalahi syarak, iii. Menutup aurat dan had batasan aurat, iv. Bertaubat.",
      "1.24.4 Merumuskan pengajaran ayat 30-31 Surah An-Nur dan menghubungkaitkannya dengan kehidupan.",
      "1.24.5 Menjaga batas pergaulan dan memelihara kehormatan diri secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-q8",
    tingkatan: 3,
    bidang: "Al-Quran",
    tajuk: "Surah Ghafir (Ayat 67): Kekuasaan Allah dlm Kejadian Manusia",
    standard_kandungan: "1.25 Membaca ayat 67 Surah Ghafir (Kefahaman): Kekuasaan Allah dlm Kejadian Manusia.",
    standard_pembelajaran: [
      "1.25.1 Membaca ayat 67 Surah Ghafir dengan betul, lancar serta bertajwid.",
      "1.25.2 Menyatakan terjemahan ayat.",
      "1.25.3 Menerangkan fasa proses kejadian manusia dan fasa kehidupan manusia serta menghubungkaitkannya dengan kekuasaan Allah.",
      "1.25.4 Merumuskan pengajaran ayat 67 Surah Ghafir dan menghubungkaitkannya dengan kehidupan.",
      "1.25.5 Memperbanyakkan amalan saleh secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-h1",
    tingkatan: 3,
    bidang: "Hadis",
    tajuk: "Sedekah Kunci Kebaikan",
    standard_kandungan: "2.6 Sedekah Kunci Kebaikan.",
    standard_pembelajaran: [
      "2.6.1 Membaca hadis dengan betul.",
      "2.6.2 Menyatakan terjemahan hadis.",
      "2.6.3 Menyatakan maksud sedekah.",
      "2.6.4 Menjelaskan amalan sedekah yang dinyatakan dalam hadis.",
      "2.6.5 Menerangkan kelebihan beramal dengan amalan sedekah yang dinyatakan dalam hadis.",
      "2.6.6 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.6.7 Proaktif memberi khidmat kepada orang lain secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-h2",
    tingkatan: 3,
    bidang: "Hadis",
    tajuk: "Hindari Sifat Negatif",
    standard_kandungan: "2.7 Hindari Sifat Negatif.",
    standard_pembelajaran: [
      "2.7.1 Membaca hadis dengan betul.",
      "2.7.2 Menyatakan terjemahan hadis.",
      "2.7.3 Menerangkan sifat negatif yang dinyatakan dalam hadis (lemah, malas, penakut, nyanyuk, tamak, bakhil).",
      "2.7.4 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.7.5 Menjauhi sifat negatif yang dinyatakan dalam hadis dan mengamalkan hadis sebagai doa secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-a1",
    tingkatan: 3,
    bidang: "Akidah",
    tajuk: "Nama Allah SWT: Al-Ghaniy dan Ar-Razzaq",
    standard_kandungan: "3.5 Nama Allah SWT Al-Ghaniy dan Ar-Razzaq.",
    standard_pembelajaran: [
      "3.5.1 Menyatakan maksud Al-Ghaniy dan Ar-Razzaq.",
      "3.5.2 Menyatakan dalil naqli nama Allah SWT Al-Ghaniy dan Ar-Razzaq.",
      "3.5.3 Merumuskan bukti Al-Ghaniy dan Ar-Razzaq serta menghubungkaitkannya dengan kehidupan.",
      "3.5.4 Melazimi amalan bersedekah dan berinfaq harta secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-a2",
    tingkatan: 3,
    bidang: "Akidah",
    tajuk: "Beriman kepada Rasul",
    standard_kandungan: "3.6 Beriman kepada Rasul.",
    standard_pembelajaran: [
      "3.6.1 Menyatakan maksud beriman kepada Rasul.",
      "3.6.2 Menyatakan dalil naqli kewajipan beriman kepada Rasul.",
      "3.6.3 Menyatakan pengertian nabi dan rasul.",
      "3.6.4 Menyatakan sifat wajib, mustahil dan harus bagi rasul.",
      "3.6.5 Menjelaskan sejarah ringkas 25 rasul.",
      "3.6.6 Menjelaskan hikmah rasul dipilih dalam kalangan manusia.",
      "3.6.7 Menjelaskan maksud ismatul rasul.",
      "3.6.8 Menjelaskan maksud mukjizat beserta jenisnya.",
      "3.6.9 Menjelaskan maksud rasul ulul azmi.",
      "3.6.10 Menjelaskan contoh kecekalan rasul ulul azmi.",
      "3.6.11 Menerangkan tugas-tugas rasul.",
      "3.6.12 Merumuskan kesan beriman kepada rasul dan menghubungkaitkannya dengan kehidupan.",
      "3.6.13 Menghayati dan mengamalkan sunnah rasulullah SAW dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-a3",
    tingkatan: 3,
    bidang: "Akidah",
    tajuk: "Beriman kepada Hari Akhirat",
    standard_kandungan: "3.7 Beriman kepada Hari Akhirat.",
    standard_pembelajaran: [
      "3.7.1 Menyatakan maksud beriman kepada Hari Akhirat.",
      "3.7.2 Menyatakan dalil naqli kewajipan beriman kepada Hari Akhirat.",
      "3.7.3 Menyatakan nama-nama lain bagi Hari Akhirat.",
      "3.7.4 Menerangkan perkara berikut secara ringkas: pahala dan dosa, kematian, alam barzakh, tanda kecil dan tanda besar kiamat, kemusnahan alam, kebangkitan, mahsyar, hisab, mizan, titian sirat, syurga dan neraka.",
      "3.7.5 Merumuskan kesan beriman kepada Hari Akhirat dan menghubungkaitkannya dengan kehidupan.",
      "3.7.6 Melazimi amalan saleh secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-a4",
    tingkatan: 3,
    bidang: "Akidah",
    tajuk: "Beriman kepada Qada' dan Qadar",
    standard_kandungan: "3.8 Beriman kepada Qada' dan Qadar.",
    standard_pembelajaran: [
      "3.8.1 Menyatakan pengertian Qada' dan Qadar.",
      "3.8.2 Menyatakan maksud beriman kepada Qada' dan Qadar.",
      "3.8.3 Menyatakan dalil naqli kewajipan beriman kepada Qada' dan Qadar.",
      "3.8.4 Menerangkan jenis-jenis Qada' berserta contoh.",
      "3.8.5 Menerangkan konsep usaha dan tawakal.",
      "3.8.6 Merumuskan kesan beriman kepada Qada' dan Qadar serta menghubungkaitkannya dengan kehidupan.",
      "3.8.7 Redha terhadap ketentuan Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-f1",
    tingkatan: 3,
    bidang: "Fiqah",
    tajuk: "Konsep Fardhu Ain dan Fardhu Kifayah",
    standard_kandungan: "4.14 Konsep Fardhu Ain dan Fardhu Kifayah.",
    standard_pembelajaran: [
      "4.14.1 Menyatakan maksud fardhu ain dan fardhu kifayah berserta contoh.",
      "4.14.2 Merumuskan kesan penghayatan fardhu ain dan fardhu kifayah terhadap diri, masyarakat dan negara.",
      "4.14.3 Menyempurnakan fardhu ain dan fardhu kifayah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-f2",
    tingkatan: 3,
    bidang: "Fiqah",
    tajuk: "Pengurusan Jenazah Satu Kewajipan",
    standard_kandungan: "4.15 Pengurusan Jenazah Satu Kewajipan.",
    standard_pembelajaran: [
      "4.15.1 Menyatakan maksud, hukum dan dalil pengurusan jenazah.",
      "4.15.2 Menyatakan tindakan ketika menghadapi orang yang sedang nazak.",
      "4.15.3 Menjelaskan tindakan awal terhadap jenazah ketika berlaku kematian.",
      "4.15.4 Menerangkan kewajipan terhadap jenazah: memandikan, mengafankan, menysolatkan dan mengebumikan.",
      "4.15.5 Menerangkan adab menziarahi jenazah.",
      "4.15.6 Melaksanakan amali pengurusan jenazah.",
      "4.15.7 Melaksanakan solat jenazah dan menziarahi jenazah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-f3",
    tingkatan: 3,
    bidang: "Fiqah",
    tajuk: "Zakat Penyuci Harta",
    standard_kandungan: "4.16 Zakat Penyuci Harta.",
    standard_pembelajaran: [
      "4.16.1 Menyatakan maksud, hukum dan dalil zakat.",
      "4.16.2 Menjelaskan syarat wajib mengeluarkan zakat.",
      "4.16.3 Menerangkan jenis zakat.",
      "4.16.4 Menerangkan asnaf yang layak menerima zakat.",
      "4.16.5 Merumuskan hikmah pensyariatan zakat.",
      "4.16.6 Melaksanakan amalan bersedekah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-f4",
    tingkatan: 3,
    bidang: "Fiqah",
    tajuk: "Solat Sunat Dua Hari Raya",
    standard_kandungan: "4.17 Solat Sunat Dua Hari Raya.",
    standard_pembelajaran: [
      "4.17.1 Menyatakan maksud Aidilfitri dan Aidiladha.",
      "4.17.2 Menjelaskan amalan yang disunatkan semasa menyambut hari raya.",
      "4.17.3 Menerangkan kaifiat solat sunat hari raya dan khutbah hari raya.",
      "4.17.4 Merumuskan hikmah pensyariatan hari raya.",
      "4.17.5 Melaksanakan amali solat hari raya.",
      "4.17.6 Menyempurnanan amalan sunat menyambut hari raya secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-f5",
    tingkatan: 3,
    bidang: "Fiqah",
    tajuk: "Solat Sunat Qiamullail",
    standard_kandungan: "4.18 Solat Sunat Qiamullail.",
    standard_pembelajaran: [
      "4.18.1 Menyatakan maksud, hukum and dalil Qiamullail.",
      "4.18.2 Menerangkan amalan semasa Qiamullail.",
      "4.18.3 Merumuskan kelebihan orang yang mengamalkan Qiamullail.",
      "4.18.4 Melaksanakan amali Qiamullail.",
      "4.18.5 Melazimi Qiamullail secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-f6",
    tingkatan: 3,
    bidang: "Fiqah",
    tajuk: "Solat Sunat Tahiyyatul Masjid dan Solat Sunat Hajat",
    standard_kandungan: "4.19 Solat Sunat Tahiyyatul Masjid dan Solat Sunat Hajat.",
    standard_pembelajaran: [
      "4.19.1 Menyatakan maksud, hukum dan dalil solat sunat Tahiyyatul Masjid dan solat sunat Hajat.",
      "4.19.2 Menyatakan kaifiat solat sunat Tahiyyatul Masjid dan solat sunat Hajat.",
      "4.19.3 Menerangkan hikmah menunaikan solat sunat Tahiyyatul Masjid dan solat sunat Hajat.",
      "4.19.4 Melaksanakan amali solat sunat Tahiyyatul Masjid dan solat sunat Hajat.",
      "4.19.5 Melazimi solat sunat Tahiyyatul Masjid dan Hajat secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-s1",
    tingkatan: 3,
    bidang: "Sirah",
    tajuk: "Pembukaan Kota Mekah (Fathu Makkah)",
    standard_kandungan: "5.8 Pembukaan Kota Mekah (Fathu Makkah).",
    standard_pembelajaran: [
      "5.8.1 Menjelaskan Perjanjian Hudaibiyah dari aspek kronologi peristiwa, isi kandungan dan hikmah.",
      "5.8.2 Menjelaskan kronologi peristiwa Pembukaan Kota Mekah.",
      "5.8.3 Menjelaskan langkah-langkah yang diambil Rasulullah SAW selepas Pembukaan Kota Mekah.",
      "5.8.4 Menerangkan faktor kejayaan Pembukaan Kota Mekah.",
      "5.8.5 Merumuskan iktibar daripada Pembukaan Kota Mekah dan menghubungkaitkannya dengan kehidupan.",
      "5.8.6 Bijaksana dalam tindakan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-s2",
    tingkatan: 3,
    bidang: "Sirah",
    tajuk: "Keunggulan Perjuangan Tokoh Sahabat",
    standard_kandungan: "5.9 Keunggulan Perjuangan Tokoh Sahabat.",
    standard_pembelajaran: [
      "5.9.1 Menyatakan riwayat hidup tokoh sahabat secara ringkas: Bilal bin Rabah, Muadz bin Jabal, Abd Rahman bin Auf, Khalid bin Al-Walid.",
      "5.9.2 Merumuskan iktibar daripada perjuangan tokoh sahabat dan menghubungkaitkannya dengan kehidupan.",
      "5.9.3 Sanggup berkorban melaksanakan perintah Allah SWT, ibu bapa dan guru secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-ak1",
    tingkatan: 3,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Pemaaf",
    standard_kandungan: "6.10 Sifat Pemaaf.",
    standard_pembelajaran: [
      "6.10.1 Menyatakan pengertian sifat pemaaf.",
      "6.10.2 Menyatakan dalil naqli berkenaan dengan sifat pemaaf.",
      "6.10.3 Menyatakan contoh sifat pemaaf yang diamalkan oleh Rasulullah SAW.",
      "6.10.4 Menerangkan adab dan cara memohon kemaafan dan memberi kemaafan.",
      "6.10.5 Merumuskan hikmah bersifat pemaaf.",
      "6.10.6 Mengamalkan sifat pemaaf secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-ak2",
    tingkatan: 3,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Qanaah",
    standard_kandungan: "6.11 Sifat Qanaah.",
    standard_pembelajaran: [
      "6.11.1 Menyatakan pengertian sifat qanaah.",
      "6.11.2 Menyatakan dalil naqli berkenaan sifat qanaah.",
      "6.11.3 Menyatakan contoh sifat qanaah yang diamalkan oleh Rasulullah SAW.",
      "6.11.4 Menjelaskan ciri-ciri sifat qanaah.",
      "6.11.5 Menerangkan kesilapan kefahaman tentang sifat qanaah.",
      "6.11.6 Merumuskan hikmah bersifat qanaah.",
      "6.11.7 Mengamalkan sifat qanaah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-ak3",
    tingkatan: 3,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Bersyukur",
    standard_kandungan: "6.12 Sifat Bersyukur.",
    standard_pembelajaran: [
      "6.12.1 Menyatakan pengertian bersyukur.",
      "6.12.2 Menyatakan dalil naqli berkenaan dengan bersyukur.",
      "6.12.3 Menyatakan contoh sifat bersyukur yang diamalkan oleh Rasulullah SAW.",
      "6.12.4 Menjelaskan cara bersyukur berserta contoh.",
      "6.12.5 Menerangkan ciri orang bersyukur.",
      "6.12.6 Merumuskan hikmah bersyukur.",
      "6.12.7 Mengamalkan sifat bersyukur secara beradab dan istiqamah."
    ]
  },
  {
    id: "f3-ak4",
    tingkatan: 3,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Berkomunikasi",
    standard_kandungan: "6.13 Adab Berkomunikasi.",
    standard_pembelajaran: [
      "6.13.1 Menyatakan maksud komunikasi.",
      "6.13.2 Menerangkan adab berkomunikasi: tidak melalaikan ibadah, bahasa yang sesuai, kesesuaian masa, kesahihan maklumat, serta tidak menyebarkan fitnah.",
      "6.13.3 Merumuskan hikmah beradab ketika berkomunikasi.",
      "6.13.4 Bertanggungjawab semasa berkomunikasi secara beradab and istiqamah."
    ]
  },
  {
    id: "f3-ak5",
    tingkatan: 3,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Bermusafir",
    standard_kandungan: "6.14 Adab Bermusafir.",
    standard_pembelajaran: [
      "6.14.1 Menyatakan maksud bermusafir.",
      "6.14.2 Menyatakan dalil naqli galakan bermusafir.",
      "6.14.3 Menjelaskan hukum bermusafir.",
      "6.14.4 Menerangkan adab-adab bermusafir.",
      "6.14.5 Merumuskan hikmah mengamalkan adab bermusafir.",
      "6.14.6 Sentiasa berdoa dan bertawakal ketika musafir secara beradab dan istiqamah."
    ]
  },

  // TINGKATAN 4
  {
    id: "f4-q1",
    tingkatan: 4,
    bidang: "Al-Quran",
    tajuk: "Surah Al-An'am (Ayat 162-163): Kehidupan Berpaksi Tauhid",
    standard_kandungan: "1.26 Membaca, menghafal dan memahami Surah Al-An'am ayat 162-163.",
    standard_pembelajaran: [
      "1.26.1 Membaca ayat 162-163 Surah Al-An'am dengan betul, lancar serta bertajwid.",
      "1.26.2 Menyatakan intisari ayat.",
      "1.26.3 Menghafal ayat 162-163 Surah Al-An'am dengan betul, lancar serta bertajwid.",
      "1.26.4 Mengamalkan bacaan ayat 162-163 Surah Al-An'am dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-q2",
    tingkatan: 4,
    bidang: "Al-Quran",
    tajuk: "Surah Al-Kahfi (Ayat 101-110): Keindahan Islam",
    standard_kandungan: "1.27 Membaca, menghafal dan memahami Surah Al-Kahfi ayat 101-110.",
    standard_pembelajaran: [
      "1.27.1 Membaca ayat 101-110 Surah Al-Kahfi dengan betul, lancar serta bertajwid.",
      "1.27.2 Menyatakan intisari ayat.",
      "1.27.3 Menghafal ayat 101-110 Surah Al-Kahfi dengan betul, lancar serta bertajwid.",
      "1.27.4 Mengamalkan bacaan ayat 101-110 Surah Al-Kahfi dalam solat dan zikir secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-q3",
    tingkatan: 4,
    bidang: "Al-Quran",
    tajuk: "Hukum Tajwid: Hukum Mad Silah, Mad Lazim dan Qalqalah",
    standard_kandungan: "1.28 Menilai hukum tajwid yang dipelajari dan mengamalkannya.",
    standard_pembelajaran: [
      "1.28.1 Menjelaskan maksud dan cara bacaan hukum tajwid berikut berserta contoh: i. Hukum Mad (Mad Silah, Mad Lazim), ii. Hukum Qalqalah.",
      "1.28.2 Menentukan dan membaca ayat Al-Quran yang mengandungi hukum tajwid di atas.",
      "1.28.3 Mengamalkan hukum tajwid diletakkan di atas dalam bacaan Al-Quran secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-q4",
    tingkatan: 4,
    bidang: "Al-Quran",
    tajuk: "Surah Al-Baqarah (Ayat 188): Larangan Rasuah",
    standard_kandungan: "1.29 Membaca ayat 188 Surah Al-Baqarah (Kefahaman): Larangan Rasuah.",
    standard_pembelajaran: [
      "1.29.1 Membaca ayat 188 Surah Al-Baqarah dengan betul, lancar serta bertajwid.",
      "1.29.2 Menyatakan maksud ayat.",
      "1.29.3 Menjelaskan larangan Allah SWT dalam ayat.",
      "1.29.4 Menyatakan pengertian rasuah.",
      "1.29.5 Menjelaskan bentuk perbuatan rasuah.",
      "1.29.6 Menerangkan akibat perbuatan rasuah.",
      "1.29.7 Merumuskan pengajaran ayat 188 Surah Al-Baqarah dan menghubungkaitkannya dengan kehidupan.",
      "1.29.8 Jujur dan amanah dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-q5",
    tingkatan: 4,
    bidang: "Al-Quran",
    tajuk: "Surah Ali-Imran (Ayat 137-139): Memahami Sunnatullah",
    standard_kandungan: "1.30 Membaca ayat 137-139 Surah Ali-Imran (Kefahaman): Memahami Sunnatullah.",
    standard_pembelajaran: [
      "1.30.1 Membaca ayat 137-139 Surah Ali-Imran dengan betul, lancar serta bertajwid.",
      "1.30.2 Menyatakan maksud ayat.",
      "1.30.3 Menjelaskan sebab turun ayat 139 Surah Ali-Imran.",
      "1.30.4 Menjelaskan konsep Sunnatullah.",
      "1.30.5 Menerangkan kepentingan mengkaji dan meneliti sejarah umat terdahulu serta mengambil iktibar daripadanya.",
      "1.30.6 Menerangkan kesan pada diri seorang mukmin apabila memahami konsep Sunnatullah.",
      "1.30.7 Merumuskan pengajaran ayat 137-139 Surah Ali-Imran dan menghubungkaitkannya dengan kehidupan.",
      "1.30.8 Mengamalkan jati diri mukmin dalam kehidupan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-q6",
    tingkatan: 4,
    bidang: "Al-Quran",
    tajuk: "Surah Al-An'am (Ayat 70): Menjaga Kesucian Agama",
    standard_kandungan: "1.31 Membaca ayat 70 Surah Al-An'am (Kefahaman): Menjaga Kesucian Agama.",
    standard_pembelajaran: [
      "1.31.1 Membaca ayat 70 Surah Al-An'am dengan betul, lancar serta bertajwid.",
      "1.31.2 Menyatakan maksud ayat.",
      "1.31.3 Menjelaskan bentuk perbuatan mempersendakan Islam.",
      "1.31.4 Menjelaskan cara menjaga kesucian Islam.",
      "1.31.5 Menerangkan kesan mempersendakan Islam.",
      "1.31.6 Merumuskan pengajaran ayat 70 Surah Al-An'am dan menghubungkaitkannya dengan kehidupan.",
      "1.31.7 Menjaga kesucian Islam secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-q7",
    tingkatan: 4,
    bidang: "Al-Quran",
    tajuk: "Surah Fussilat (Ayat 33): Pendakwah Berintegriti",
    standard_kandungan: "1.32 Membaca ayat 33 Surah Fussilat (Kefahaman): Pendakwah Berintegriti.",
    standard_pembelajaran: [
      "1.32.1 Membaca ayat 33 Surah Fussilat dengan betul, lancar serta bertajwid.",
      "1.32.2 Menyatakan maksud ayat.",
      "1.32.3 Menyatakan maksud dakwah.",
      "1.32.4 Menerangkan tuntutan ayat: berdakwah, beramal saleh, dan menjadikan Islam sebagai cara hidup.",
      "1.32.5 Merumuskan pengajaran ayat 33 Surah Fussilat dan menghubungkaitkannya dengan kehidupan.",
      "1.32.6 Berdakwah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-h1",
    tingkatan: 4,
    bidang: "Hadis",
    tajuk: "Hindari Dosa-Dosa Besar (Tujuh Mubiqat)",
    standard_kandungan: "2.8 Memahami hadis menjauhi tujuh perkara yang merosakkan diri.",
    standard_pembelajaran: [
      "2.8.1 Membaca hadis dengan betul.",
      "2.8.2 Menyatakan maksud hadis.",
      "2.8.3 Menerangkan tujuh dosa besar yang terkandung dalam hadis: syirik, sihir, membunuh, makan riba, makan harta anak yatim, lari dari medan perang, dan menuduh wanita mukminah berzina.",
      "2.8.4 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.8.5 Meninggalkan dosa besar secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-h2",
    tingkatan: 4,
    bidang: "Hadis",
    tajuk: "Berdikari Mencari Nafkah",
    standard_kandungan: "2.9 Berdikari Mencari Nafkah.",
    standard_pembelajaran: [
      "2.9.1 Membaca hadis dengan betul.",
      "2.9.2 Menyatakan maksud hadis.",
      "2.9.3 Menjelaskan konsep berdikari.",
      "2.9.4 Menerangkan kelebihan berdikari dalam kehidupan.",
      "2.9.5 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.9.6 Berusaha bersungguh-sungguh untuk mencapai kejayaan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-a1",
    tingkatan: 4,
    bidang: "Akidah",
    tajuk: "Kekuasaan Allah SWT: Al-Muntaqim dan Al-Jabbar",
    standard_kandungan: "3.9 Nama Allah SWT Al-Muntaqim dan Al-Jabbar.",
    standard_pembelajaran: [
      "3.9.1 Menyatakan maksud Al-Muntaqim dan Al-Jabbar.",
      "3.9.2 Menyatakan dalil naqli nama Allah SWT Al-Muntaqim dan Al-Jabbar.",
      "3.9.3 Merumuskan kefahaman mengenai nama Allah SWT Al-Muntaqim dan Al-Jabbar serta hubungkaitkannya dengan kehidupan.",
      "3.9.4 Menanamkan perasaan takut terhadap pembalasan dan kekuasaan Allah SWT secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-a2",
    tingkatan: 4,
    bidang: "Akidah",
    tajuk: "Perkara yang Membatalkan Iman",
    standard_kandungan: "3.10 Perkara yang Membatalkan Iman.",
    standard_pembelajaran: [
      "3.10.1 Menerangkan perkara membatalkan iman dari aspek: iktikad, perkataan dan perbuatan.",
      "3.10.2 Menerangkan kesan melakukan perkara yang membatalkan iman.",
      "3.10.3 Menerangkan syarat terbatalnya iman.",
      "3.10.4 Merumuskan cara menjauhi perkara yang membatalkan iman.",
      "3.10.5 Menjauhi perkara yang membatalkan iman secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-a3",
    tingkatan: 4,
    bidang: "Akidah",
    tajuk: "Hindari Ajaran Sesat",
    standard_kandungan: "3.11 Hindari Ajaran Sesat.",
    standard_pembelajaran: [
      "3.11.1 Menyatakan maksud ajaran sesat.",
      "3.11.2 Menjelaskan ciri dan contoh ajaran sesat.",
      "3.11.3 Menerangkan kesan melakukan ajaran sesat.",
      "3.11.4 Merumuskan cara menjauhi ajaran sesat.",
      "3.11.5 Menjauhi ajaran sesat secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-f1",
    tingkatan: 4,
    bidang: "Fiqah",
    tajuk: "Ibadah Haji dan Umrah",
    standard_kandungan: "4.20 Merumuskan konsep Haji dan Umrah serta melaksanakannya.",
    standard_pembelajaran: [
      "4.20.1 Menyatakan maksud, hukum dan dalil haji dan umrah.",
      "4.20.2 Menjelaskan syarat wajib, rukun, perkara wajib dan amalan sunat haji dan umrah.",
      "4.20.3 Menjelaskan perbezaan haji dan umrah.",
      "4.20.4 Menjelaskan jenis haji.",
      "4.20.5 Menerangkan kaifiat pelaksanaan haji tamattuk.",
      "4.20.6 Merumuskan hikmah haji dan umrah.",
      "4.20.7 Melaksanakan amali haji dan umrah.",
      "4.20.8 Menabung duit sebagai persediaan menunaikan haji dan umrah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-f2",
    tingkatan: 4,
    bidang: "Fiqah",
    tajuk: "Sembelihan Pemutus Nyawa",
    standard_kandungan: "4.21 Sembelihan Pemutus Nyawa.",
    standard_pembelajaran: [
      "4.21.1 Menyatakan maksud, hukum dan dalil sembelihan.",
      "4.21.2 Menjelaskan rukun, syarat sah, perkara sunat dan perkara makruh sembelihan.",
      "4.21.3 Merumuskan hikmah sembelihan dari sudut syarak dan sains.",
      "4.21.4 Melaksanakan amali sembelihan.",
      "4.21.5 Bersifat ihsan terhadap haiwan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-f3",
    tingkatan: 4,
    bidang: "Fiqah",
    tajuk: "Korban dan Akikah Tanda Syukur",
    standard_kandungan: "4.22 Korban dan Akikah Tanda Syukur.",
    standard_pembelajaran: [
      "4.22.1 Menyatakan maksud, hukum, dalil serta haiwan yang disyariatkan korban dan akikah.",
      "4.22.2 Menjelaskan syarat sah, perkara sunat, tempoh pelaksanaan korban dan akikah.",
      "4.22.3 Menjelaskan pembahagian daging korban dan akikah.",
      "4.22.4 Merumuskan hikmah korban dan akikah.",
      "4.22.5 Berazam untuk melaksanakan korban dan akikah."
    ]
  },
  {
    id: "f4-f4",
    tingkatan: 4,
    bidang: "Fiqah",
    tajuk: "Muamalat Islam Pengikat Keadilan",
    standard_kandungan: "4.23 Muamalat Islam Pengikat Keadilan.",
    standard_pembelajaran: [
      "4.23.1 Menyatakan maksud dan dalil mengenai muamalat dalam Islam.",
      "4.23.2 Menjelaskan matlamat pensyariatan muamalat dalam Islam.",
      "4.23.3 Menerangkan kepentingan memahami dan mengamalkan muamalat Islam: dalil naqli, keprihatinan nabi dan sahabat, serta perbezaan muamalat Islam dan konvensional.",
      "4.23.4 Menerangkan unsur yang diharamkan dalam muamalat Islam (riba, gharar, judi, dharar).",
      "4.23.5 Menjelaskan pengertian, rukun dan syarat akad dalam muamalat Islam.",
      "4.23.6 Menerangkan pengertian dan contoh jenis akad: Pertukaran (jual beli, sewaan), Kebajikan (hibah, qardh, wakaf, wadiah), Perkongsian (musyarakah, mudharabah), Jaminan (wakalah, kafalah, rahn).",
      "4.23.7 Melaksanakan muamalat Islam secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-f5",
    tingkatan: 4,
    bidang: "Fiqah",
    tajuk: "Solat Sunat Dhuha dan Solat Sunat Gerhana",
    standard_kandungan: "4.24 Solat Sunat Dhuha dan Solat Sunat Gerhana.",
    standard_pembelajaran: [
      "4.24.1 Menyatakan maksud, hukum dan dalil solat sunat dhuha.",
      "4.24.2 Menyatakan maksud, hukum and dalil solat sunat gerhana.",
      "4.24.3 Melaksanakan amali solat sunat dhuha dan solat sunat gerhana.",
      "4.24.4 Merumuskan hikmah menunaikan solat sunat dhuha dan solat sunat gerhana.",
      "4.24.5 Menunaikan solat sunat dhuha dan solat sunat gerhana secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-s1",
    tingkatan: 4,
    bidang: "Sirah",
    tajuk: "Kerajaan Khulafa' Al-Rasyidin",
    standard_kandungan: "5.10 Kerajaan Khulafa' Al-Rasyidin.",
    standard_pembelajaran: [
      "5.10.1 Menyatakan era pemerintahan kerajaan Islam secara ringkas.",
      "5.10.2 Menjelaskan ciri kepimpinan Khulafa' Al-Rasyidin.",
      "5.10.3 Menjelaskan pencapaian pemerintahan Khulafa' Al-Rasyidin.",
      "5.10.4 Merumuskan iktibar daripada pemerintahan Khulafa' Al-Rasyidin dan menghubungkaitkannya dengan kehidupan.",
      "5.10.5 Berintegriti dalam kepimpinan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-s2",
    tingkatan: 4,
    bidang: "Sirah",
    tajuk: "Kerajaan Umaiyah Kegemilangan Islam",
    standard_kandungan: "5.11 Kerajaan Umaiyah Kegemilangan Islam.",
    standard_pembelajaran: [
      "5.11.1 Menjelaskan sejarah kerajaan Umaiyah secara ringkas.",
      "5.11.2 Menjelaskan khalifah yang terkenal pada zaman kerajaan Umaiyah.",
      "5.11.3 Menerangkan faktor kegemilangan dan kemerosotan kerajaan Umaiyah.",
      "5.11.4 Merumuskan iktibar daripada pemerintahan kerajaan Umaiyah dan menghubungkaitkannya dengan kehidupan.",
      "5.11.5 Bijaksana dalam tindakan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-s3",
    tingkatan: 4,
    bidang: "Sirah",
    tajuk: "Kerajaan Abbasiyah Obor Ilmu",
    standard_kandungan: "5.12 Kerajaan Abbasiyah Obor Ilmu.",
    standard_pembelajaran: [
      "5.12.1 Menjelaskan sejarah kerajaan Abbasiyah secara ringkas.",
      "5.12.2 Menjelaskan khalifah yang terkenal pada zaman kerajaan Abbasiyah.",
      "5.12.3 Menerangkan faktor kegemilangan dan kemerosotan kerajaan Abbasiyah.",
      "5.12.4 Merumuskan iktibar daripada pemerintahan kerajaan Abbasiyah dan menghubungkaitkannya dengan kehidupan.",
      "5.12.5 Membina keterampilan diri secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-s4",
    tingkatan: 4,
    bidang: "Sirah",
    tajuk: "Keunggulan Tokoh Mazhab",
    standard_kandungan: "5.13 Keunggulan Tokoh Mazhab.",
    standard_pembelajaran: [
      "5.13.1 Menyatakan riwayat hidup tokoh secara ringkas: Imam Abu Hanifah, Imam Malik, Imam Syafi'i, Imam Ahmad bin Hanbal.",
      "5.13.2 Menerangkan sumbangan tokoh tersebut dalam tamadun Islam.",
      "5.13.3 Merumuskan iktibar daripada keunggulan tokoh tersebut dan menghubungkaitkannya dengan kehidupan.",
      "5.13.4 Berjihad menguasai ilmu secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-ak1",
    tingkatan: 4,
    bidang: "Akhlak Islamiah",
    tajuk: "Tuntutan Bersikap Benar",
    standard_kandungan: "6.15 Tuntutan Bersikap Benar.",
    standard_pembelajaran: [
      "6.15.1 Menyatakan pengertian dan dalil naqli bersikap benar.",
      "6.15.2 Menerangkan tuntutan bersikap benar dalam setiap keadaan (perkataan, niat, janji, tugasan).",
      "6.15.3 Menjelaskan contoh bersikap benar yang diamalkan oleh Rasulullah SAW.",
      "6.15.4 Merumuskan hikmah bersikap benar dalam setiap keadaan.",
      "6.15.5 Bersikap benar dalam setiap keadaan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-ak2",
    tingkatan: 4,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Khauf dan Raja'",
    standard_kandungan: "6.16 Sifat Khauf dan Raja'.",
    standard_pembelajaran: [
      "6.16.1 Menyatakan maksud khauf dan raja'.",
      "6.16.2 Menyatakan dalil naqli yang menyuburkan khauf dan raja'.",
      "6.16.3 Menjelaskan contoh khauf dan raja' yang diamalkan oleh Rasulullah SAW.",
      "6.16.4 Menerangkan keperluan mengimbangi khauf dan raja' dalam kehidupan.",
      "6.16.5 Merumuskan hikmah mengamalkan khauf dan raja' dalam kehidupan.",
      "6.16.6 Mengamalkan khauf dan raja' secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-ak3",
    tingkatan: 4,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Menziarahi Orang Sakit dan Kurang Upaya",
    standard_kandungan: "6.17 Adab Menziarahi Orang Sakit dan Kurang Upaya.",
    standard_pembelajaran: [
      "6.17.1 Menyatakan dalil naqli tuntutan beradab terhadap orang sakit dan orang kurang upaya.",
      "6.17.2 Menerangkan adab terhadap orang sakit dan orang kurang upaya.",
      "6.17.3 Merumuskan hikmah beradab terhadap orang sakit dan orang kurang upaya.",
      "6.17.4 Menyantuni orang sakit dan orang kurang upaya secara beradab dan istiqamah."
    ]
  },
  {
    id: "f4-ak4",
    tingkatan: 4,
    bidang: "Akhlak Islamiah",
    tajuk: "Wasatiyyah Jalan Kecemerlangan",
    standard_kandungan: "6.18 Wasatiyyah Jalan Kecemerlangan.",
    standard_pembelajaran: [
      "6.18.1 Menyatakan maksud dan dalil wasatiyyah.",
      "6.18.2 Menerangkan dangan prinsip wasatiyyah berserta contoh: kesederhanaan, keseimbangan, keadilan, kecemerlangan.",
      "6.18.3 Merumuskan hikmah melaksanakan empat prinsip wasatiyyah dan menghubungkaitkannya dengan kehidupan.",
      "6.18.4 Mengamalkan kesederhanaan dalam kehidupan secara beradab dan istiqamah."
    ]
  },

  // TINGKATAN 5
  {
    id: "f5-q1",
    tingkatan: 5,
    bidang: "Al-Quran",
    tajuk: "Surah At-Taubah (Ayat 128-129): Keagungan Peribadi Rasulullah SAW",
    standard_kandungan: "1.33 Membaca dan menghafal Surah At-Taubah ayat 128-129.",
    standard_pembelajaran: [
      "1.33.1 Membaca ayat 128-129 Surah At-Taubah dengan betul, lancar, bertajwid dan fasih.",
      "1.33.2 Menyatakan intisari ayat.",
      "1.33.3 Menghafal ayat 128-129 Surah At-Taubah dengan betul, lancar, bertajwid dan fasih.",
      "1.33.4 Mengamalkan bacaan ayat 128-129 Surah At-Taubah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-q2",
    tingkatan: 5,
    bidang: "Al-Quran",
    tajuk: "Surah Al-Hashr (Ayat 21-24): Keagungan Allah SWT",
    standard_kandungan: "1.34 Membaca dan menghafal Surah Al-Hashr ayat 21-24.",
    standard_pembelajaran: [
      "1.34.1 Membaca ayat 21-24 Surah Al-Hashr dengan betul, lancar, bertajwid dan fasih.",
      "1.34.2 Menyatakan intisari ayat.",
      "1.34.3 Menghafal ayat 21-24 Surah Al-Hashr dengan betul, lancar, bertajwid dan fasih.",
      "1.34.4 Mengamalkan bacaan ayat 21-24 Surah Al-Hashr secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-q3",
    tingkatan: 5,
    bidang: "Al-Quran",
    tajuk: "Hukum Tajwid: Ra' Tafkhim, Ra' Tarqiq, Waqaf dan Ibtida'",
    standard_kandungan: "1.35 Menilai hukum tajwid yang dipelajari and mengamalkannya.",
    standard_pembelajaran: [
      "1.35.1 Menjelaskan maksud dan cara bacaan hukum tajwid berserta contoh: i. Bacaan Ra' (Tafkhim, Tarqiq), ii. Wakaf (Tanda Waqaf), iii. Ibtida'.",
      "1.35.2 Menentukan dan membaca ayat Al-Quran yang mengandungi hukum tajwid di atas.",
      "1.35.3 Mengamalkan hukum tajwid diletakkan di atas dalam bacaan Al-Quran secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-q4",
    tingkatan: 5,
    bidang: "Al-Quran",
    tajuk: "Surah Al-Mu'minun (Ayat 1-11): Ciri-Ciri Mukmin Berjaya",
    standard_kandungan: "1.36 Membaca ayat 1-11 Surah Al-Mu'minun (Kefahaman): Ciri-Ciri Mukmin Berjaya.",
    standard_pembelajaran: [
      "1.36.1 Membaca ayat 1-11 Surah Al-Mu'minun dengan betul, lancar, bertajwid dan fasih.",
      "1.36.2 Menghafal ayat 1-11 Surah Al-Mu'minun dengan betul, lancar, bertajwid dan fasih.",
      "1.36.3 Menyatakan terjemahan ayat.",
      "1.36.4 Menghuraikan ciri-ciri mukmin yang berjaya yang terdapat dalam ayat.",
      "1.36.5 Menjelaskan salah laku seksual dan akibatnya (zina, hubungan seks luar tabii, sumbang mahram).",
      "1.36.6 Merumuskan pengajaran ayat 1-11 Surah Al-Mu'minun dan menghubungkaitkannya dengan kehidupan.",
      "1.36.7 Beramal dengan ciri-ciri mukmin yang berjaya secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-q5",
    tingkatan: 5,
    bidang: "Al-Quran",
    tajuk: "Surah At-Taubah (Ayat 19-20): Feqh Al-Aulawiyyat",
    standard_kandungan: "1.37 Membaca ayat 19-20 Surah At-Taubah (Kefahaman): Feqh Al-Aulawiyyat.",
    standard_pembelajaran: [
      "1.37.1 Membaca ayat 19-20 Surah At-Taubah dengan betul, lancar, bertajwid dan fasih.",
      "1.37.2 Menyatakan terjemahan ayat.",
      "1.37.3 Menjelaskan sebab turun ayat 19 Surah At-Taubah.",
      "1.37.4 Menyatakan maksud Feqh Al-Aulawiyyat.",
      "1.37.5 Menjelaskan kefahaman dan pelaksanaan Feqh Al-Aulawiyyat dlm bidang: ilmu dan pemikiran, amalan, serta perkara yang diperintahkan.",
      "1.37.6 Menerangkan kepentingan Feqh Al-Aulawiyyat terhadap individu dan masyarakat.",
      "1.37.7 Merumuskan pengajaran ayat 19-20 Surah At-Taubah dan menghubungkaitkannya dengan kehidupan.",
      "1.37.8 Bijak menilai dan bertindak secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-q6",
    tingkatan: 5,
    bidang: "Al-Quran",
    tajuk: "Surah Al-Hujurat (Ayat 13): Kepelbagaian Bangsa dan Kaum",
    standard_kandungan: "1.38 Membaca ayat 13 Surah Al-Hujurat (Kefahaman): Kepelbagaian Bangsa dan Kaum.",
    standard_pembelajaran: [
      "1.38.1 Membaca ayat 13 Surah Al-Hujurat dengan betul, lancar, bertajwid dan fasih.",
      "1.38.2 Menyatakan terjemahan ayat.",
      "1.38.3 Menjelaskan sebab turun ayat 13 Surah Al-Hujurat.",
      "1.38.4 Menerangkan kandungan ayat: tuntutan saling mengenali dlm kalangan pelbagai bangsa/kaum, serta keutamaan takwa.",
      "1.38.5 Merumuskan pengajaran ayat 13 Surah Al-Hujurat dan menghubungkaitkannya dengan kehidupan.",
      "1.38.6 Berusaha menjadi insan bertakwa secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-h1",
    tingkatan: 5,
    bidang: "Hadis",
    tajuk: "Setiap Kamu Adalah Pemimpin",
    standard_kandungan: "2.10 Setiap Kamu Adalah Pemimpin.",
    standard_pembelajaran: [
      "2.10.1 Membaca hadis dengan betul.",
      "2.10.2 Menyatakan terjemahan hadis.",
      "2.10.3 Menerangkan tanggungjawab golongan berikut: Pemimpin, suami, isteri, pekerja, anak.",
      "2.10.4 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.10.5 Bertanggungjawab dalam kepimpinan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-h2",
    tingkatan: 5,
    bidang: "Hadis",
    tajuk: "Tujuh Golongan di Bawah Naungan Allah SWT",
    standard_kandungan: "2.11 Tujuh Golongan di Bawah Naungan Allah SWT.",
    standard_pembelajaran: [
      "2.11.1 Membaca hadis dengan betul.",
      "2.11.2 Menyatakan terjemahan hadis.",
      "2.11.3 Menerangkan tujuh golongan yang mendapat naungan Allah SWT.",
      "2.11.4 Merumuskan pengajaran hadis dan menghubungkaitkannya dengan kehidupan.",
      "2.11.5 Melakukan amalan saleh secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-a1",
    tingkatan: 5,
    bidang: "Akidah",
    tajuk: "Nama Allah SWT: Ar-Raqib dan Al-Syahid",
    standard_kandungan: "3.12 Nama Allah SWT Ar-Raqib dan Al-Syahid.",
    standard_pembelajaran: [
      "3.12.1 Menyatakan maksud Ar-Raqib dan Al-Syahid.",
      "3.12.2 Menyatakan dalil naqli nama Allah SWT Ar-Raqib dan Al-Syahid.",
      "3.12.3 Merumuskan bukti Ar-Raqib dan Al-Syahid serta menghubungkaitkannya dengan kehidupan.",
      "3.12.4 Menanamkan sifat waspada dalam setiap tindakan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-a2",
    tingkatan: 5,
    bidang: "Akidah",
    tajuk: "Akidah Ahlussunnah Wal Jamaah",
    standard_kandungan: "3.13 Akidah Ahlussunnah Wal Jamaah.",
    standard_pembelajaran: [
      "3.13.1 Menjelaskan maksud Ahlussunnah Wal Jamaah.",
      "3.13.2 Menjelaskan prinsip-prinsip akidah Ahlussunnah Wal Jamaah.",
      "3.13.3 Menjelaskan sejarah ringkas dan prinsip utama yang bertentangan dengan akidah Ahlussunnah Wal Jamaah (Syi'ah, Khawarij, Muktazilah).",
      "3.13.4 Menghuraikan pandangan Ahlussunnah Wal Jamaah dan aliran yang bertentangan dengannya terhadap isu: Al-Quran bukan makhluk, melihat Allah SWT, pelaku dosa besar, iman bertambah/berkurang, serta Qada' dan Qadar.",
      "3.13.5 Menghuraikan kepentingan berpegang dengan akidah Ahlussunnah Wal Jamaah.",
      "3.13.6 Menjauhi perkara yang bertentangan dengan akidah Ahlussunnah Wal Jamaah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-f1",
    tingkatan: 5,
    bidang: "Fiqah",
    tajuk: "Solat Sunat Istikhara dan Solat Sunat Tasbih",
    standard_kandungan: "4.25 Solat Sunat Istikhara dan Solat Sunat Tasbih.",
    standard_pembelajaran: [
      "4.25.1 Menyatakan maksud, hukum dan dalil solat sunat istikhara.",
      "4.25.2 Menyatakan maksud, hukum dan dalil solat sunat tasbih.",
      "4.25.3 Menjelaskan kaifiat solat sunat istikhara dan solat sunat tasbih.",
      "4.25.4 Melaksanakan amali solat sunat istikhara dan solat sunat tasbih.",
      "4.25.5 Merumuskan hikmah menunaikan solat sunat istikhara dan solat sunat tasbih.",
      "4.25.6 Menunaikan solat sunat istikhara dan solat sunat tasbih secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-f2",
    tingkatan: 5,
    bidang: "Fiqah",
    tajuk: "Perkahwinan dalam Islam",
    standard_kandungan: "4.26 Perkahwinan dalam Islam.",
    standard_pembelajaran: [
      "4.26.1 Menyatakan maksud, hukum, dalil serta matlamat perkahwinan.",
      "4.26.2 Menjelaskan syarat wajib dan rukun nikah.",
      "4.26.3 Menjelaskan hukum perkahwinan.",
      "4.26.4 Menrangkan hikmah perkahwinan.",
      "4.26.5 Menjelaskan golongan wanita yang haram dikahwini.",
      "4.26.6 Menrangkan lima rukun nikah dari aspek maksud dan syaratnya.",
      "4.26.7 Menjelaskan perkara berkaitan perkahwinan: pemilihan calon, merisik/meminang, mahar, walimatul urus.",
      "4.26.8 Menerangkan kemahiran keibubapaan: tanggungjawab suami, tanggungjawab isteri, tanggungjawab bersama dlm aspek akidah, ibadah dan akhlak.",
      "4.26.9 Berazam untuk mengikut sunnah rasulullah SAW dlm hidup berkeluarga secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-f3",
    tingkatan: 5,
    bidang: "Fiqah",
    tajuk: "Isu-Isu dalam Perkahwinan",
    standard_kandungan: "4.27 Isu-Isu dalam Perkahwinan.",
    standard_pembelajaran: [
      "4.27.1 Menerangkan isu yang berkaitan dengan perkahwinan (talak, fasakh, khuluk, ruju', iddah, nusyuz, li'an, poligami, hadhanah, anak angkat).",
      "4.27.2 Merumuskan implikasi perkahwinan yang tidak mengikut syariat Islam dan undang-undang.",
      "4.27.3 Berazam membina keluarga bahagia secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-f4",
    tingkatan: 5,
    bidang: "Fiqah",
    tajuk: "Pengurusan Harta Selepas Kematian: Wasiat dan Faraid",
    standard_kandungan: "4.28 Pengurusan Harta Selepas Kematian: Wasiat dan Faraid.",
    standard_pembelajaran: [
      "4.28.1 Menyatakan maksud, hukum dan dalil wasiat dan faraid.",
      "4.28.2 Menjelaskan galakan dan cara berwasiat.",
      "4.28.3 Menjelaskan rukun dan syarat wasiat dan faraid.",
      "4.28.4 Menerangkan jenis dan pembahagian waris serta harta pusaka.",
      "4.28.5 Merumuskan hikmah pensyariatan wasiat dan faraid.",
      "4.28.6 Mengurus harta mengikut syariat secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-f5",
    tingkatan: 5,
    bidang: "Fiqah",
    tajuk: "Jenayah dalam Islam",
    standard_kandungan: "4.29 Jenayah dalam Islam.",
    standard_pembelajaran: [
      "4.29.1 Menyatakan maksud, hukum dan dalil jenayah dalam Islam.",
      "4.29.2 Menghuraikan kesalahan jenayah berdasarkan pembahagian hudud, qisas dan takzir.",
      "4.29.3 Merumuskan hikmah hukuman jenayah dalam Islam.",
      "4.29.4 Menjauhi jenayah secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-s1",
    tingkatan: 5,
    bidang: "Sirah",
    tajuk: "Keunggulan Kerajaan Uthmaniyah",
    standard_kandungan: "5.14 Keunggulan Kerajaan Uthmaniyah.",
    standard_pembelajaran: [
      "5.14.1 Menjelaskan sejarah kerajaan Uthmaniyah secara ringkas.",
      "5.14.2 Menjelaskan khalifah yang terkenal pada zaman kerajaan Uthmaniyah.",
      "5.14.3 Menrangkan faktor kegemilangan dan kemerosotan kerajaan Uthmaniyah.",
      "5.14.4 Merumuskan iktibar daripada pemerintahan kerajaan Uthmaniyah dan menghubungkaitkannya dengan kehidupan.",
      "5.14.5 Berintegriti dalam kepimpinan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-s2",
    tingkatan: 5,
    bidang: "Sirah",
    tajuk: "Keunggulan Tokoh Islam Zaman Moden",
    standard_kandungan: "5.15 Keunggulan Tokoh Islam Zaman Moden.",
    standard_pembelajaran: [
      "5.15.1 Menyatakan riwayat hidup tokoh secara ringkas: Salahuddin Al-Ayyubi, Hassan Al-Banna, Profesor Dr. Ahmad Ibrahim.",
      "5.15.2 Menrangkan sumbangan tokoh tersebut dalam tamadun Islam.",
      "5.15.3 Merumuskan iktibar daripada keunggulan tokoh tersebut dan menghubungkaitkannya dengan kehidupan.",
      "5.15.4 Berusaha mengislah diri secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-ak1",
    tingkatan: 5,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Tawaduk Hiasan Diri",
    standard_kandungan: "6.19 Sifat Tawaduk Hiasan Diri.",
    standard_pembelajaran: [
      "6.19.1 Menyatakan pengertian dan dalil naqli sifat tawaduk.",
      "6.19.2 Menjelaskan contoh sifat tawaduk yang diamalkan oleh Rasulullah SAW.",
      "6.19.3 Merumuskan hikmah tawaduk.",
      "6.19.4 Mengamalkan tawaduk dalam setiap keadaan secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-ak2",
    tingkatan: 5,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Istiqamah Menjana Keberkatan",
    standard_kandungan: "6.20 Sifat Istiqamah Menjana Keberkatan.",
    standard_pembelajaran: [
      "6.20.1 Menyatakan pengertian dan dalil naqli sifat istiqamah.",
      "6.20.2 Menjelaskan cara memiliki sifat istiqamah.",
      "6.20.3 Menjelaskan contoh sifat istiqamah yang diamalkan oleh Rasulullah SAW.",
      "6.20.4 Merumuskan hikmah mengamalkan istiqamah dalam kehidupan.",
      "6.20.5 Melaksanakan kebaikan dan meninggalkan kemungkaran secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-ak3",
    tingkatan: 5,
    bidang: "Akhlak Islamiah",
    tajuk: "Adab Menjaga Alam Sekitar",
    standard_kandungan: "6.21 Adab Menjaga Alam Sekitar.",
    standard_pembelajaran: [
      "6.21.1 Menyatakan dalil naqli tuntutan adab menjaga alam sekitar.",
      "6.21.2 Menrangkan adab menjaga alam sekitar.",
      "6.21.3 Merumuskan hikmah menjaga alam sekitar.",
      "6.21.4 Memelihara dan memulihara alam sekitar secara beradab dan istiqamah."
    ]
  },
  {
    id: "f5-ak4",
    tingkatan: 5,
    bidang: "Akhlak Islamiah",
    tajuk: "Sifat Mazmumah Merosak Diri",
    standard_kandungan: "6.22 Sifat Mazmumah Merosak Diri.",
    standard_pembelajaran: [
      "6.22.1 Menyatakan maksud, dalil dan contoh sifat mazmumah (ria', ujub, hasad).",
      "6.22.2 Menjelaskan cara meninggalkan sifat mazmumah yang dipelajari.",
      "6.22.3 Merumuskan hikmah meninggalkan sifat mazmumah yang dipelajari.",
      "6.22.4 Meninggalkan sifat mazmumah secara beradab dan istiqamah."
    ]
  }
];
