const objectives = [
  "Murid mampu memahami konsep jurnal penyesuaian pada perusahaan jasa",
  "Murid mampu mencatat jurnal penyesuaian pada perusahaan jasa",
  "Murid dapat membedakan antara kolom Debit dan Kredit serta dapat menentukan akun apa saja yang digunakan saat menjurnal",
  "Murid mampu mencatat transaksi Jurnal Penyesuaian dengan benar menggunakan aplikasi digital",
  "Murid dapat menghitung Jurnal Penyesuaian dengan akurat",
  "Murid mampu menganalisis untuk pengambilan keputusan"
];

const modules = {
  1: {
    id: 1,
    title: "Konsep Dasar Jurnal Penyesuaian",
    subtitle: "Pengertian, Fungsi, dan Format",
    color: "ochre",
    icon: "book-open",
    description: "Memahami konsep awal, fungsi, dan pentingnya jurnal penyesuaian dalam siklus akuntansi perusahaan jasa.",
    objectives: objectives,
    material: {
      sections: [
        { heading: "Pengertian Jurnal Penyesuaian", content: "Jurnal penyesuaian (adjusting journal entry) adalah jurnal yang dibuat pada akhir periode akuntansi untuk menyesuaikan saldo akun-akun tertentu agar mencerminkan keadaan yang sebenarnya sebelum laporan keuangan disusun. Tujuannya adalah agar pendapatan dan beban dilaporkan pada periode yang tepat sesuai prinsip akrual (accrual basis)." },
        { heading: "Fungsi Jurnal Penyesuaian", content: "1. Memisahkan pendapatan dan beban sesuai periode yang benar.\n2. Menyajikan saldo riil akun harta, utang, dan modal.\n3. Mencerminkan pendapatan dan beban yang benar-benar terjadi dalam periode berjalan.\n4. Memastikan laporan keuangan akurat dan sesuai prinsip akuntansi." },
        { heading: "Mengapa Jurnal Penyesuaian Penting?", content: "Tanpa jurnal penyesuaian, laporan keuangan akan menyesatkan. Misalnya, perlengkapan yang telah terpakai belum dicatat sebagai beban, atau gaji yang belum dibayar belum diakui sebagai kewajiban. Jurnal penyesuaian menjadi jembatan antara pencatatan harian dan penyajian laporan keuangan yang wajar." },
        { 
  heading: "4. Contoh Format Tabel Jurnal Penyesuaian", 
  content: `
  <div> <p class="text-sm text-navy/240"> "Format standar dari kolom: Tanggal, Nama Akun (Keterangan), Ref, Debit, dan Kredit.\n Setiap penyesuaian minimal melibatkan satu akun yang di- debit dan satu akun yang di-kredit dengan jumlah yang sama.</p> </div>
    <div class="overflow-x-auto my-4">
      <table class="black-full border-collapse border-2 border-navy text-sm">
        <thead>
          <tr class="bg-navy text-cream">
            <th class="border border-cream/20 p-2 text-center">Tanggal</th>
            <th class="border border-cream/20 p-2 text-center">Keterangan / Akun</th>
            <th class="border border-cream/20 p-2 text-center">Ref</th>
            <th class="border border-cream/20 p-2 text-center">Debit (Rp)</th>
            <th class="border border-cream/20 p-2 text-center">Kredit (Rp)</th>
          </tr>
        </thead>
        <tbody class="bg-cream text-navy">
          <tr>
            <td class="border border-navy/20 p-2 text-center">2023 <br> Des 31</td>
            <td class="border border-navy/20 p-2 font-bold">Beban Perlengkapan</td>
            <td class="border border-navy/20 p-2 text-center">501</td>
            <td class="border border-navy/20 p-2 text-right">500.000</td>
            <td class="border border-navy/20 p-2 text-right">-</td>
          </tr>
          <tr>
            <td class="border border-navy/20 p-2 text-center"></td>
            <td class="border border-navy/20 p-2 font-bold">Perlengkapan</td>
            <td class="border border-navy/20 p-2 text-center">102</td>
            <td class="border border-navy/20 p-2 text-right">-</td>
            <td class="border border-navy/20 p-2 text-right">500.000</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-2 text-xs italic text-navy/70">* Data di atas adalah contoh pengisian jurnal penyesuaian untuk pemakaian perlengkapan.</p>
    </div>
  `
},
        { heading: "Akun yang Perlu Disesuaikan", content: "1. Perlengkapan\n2. Beban dibayar di muka\n3. Beban yang masih harus dibayar\n4. Pendapatan diterima di muka\n5. Pendapatan yang masih harus diterima\n6. Piutang tak tertagih\n7. Penyusutan aset tetap\n8. Rekonsiliasi bank" }
      ]
    },
    practice: [
      "Identifikasi akun-akun yang memerlukan penyesuaian di akhir periode.",
      "Hitung nilai penyesuaian berdasarkan data yang tersedia.",
      "Buka kolom jurnal penyesuaian pada modul ini.",
      "Masukkan tanggal, nama akun debit, dan nama akun kredit.",
      "Isi nominal di kolom yang sesuai (Debit atau Kredit).",
      "Periksa kembali keseimbangan Debit = Kredit.",
      "Cetak hasil pekerjaan untuk dokumentasi."
    ],
    tips: [
      "Selalu ingat prinsip: Debit = Kredit. Jumlah sisi debit harus sama dengan kredit.",
      "Baca soal dengan cermat, cari kata kunci seperti 'telah terpakai', 'belum dibayar', 'sudah diterima di muka'.",
      "Buat kebiasaan memeriksa kembali hasil jurnal sebelum submit.",
      "Gunakan rumus sederhana: Nilai Penyesuaian = Nilai Awal - Nilai Akhir (untuk perlengkapan)."
    ],
    exercises: [
      { question: "Salon Cantika Lestari memiliki saldo Perlengkapan Salon Rp 4.500.000 per 1 Januari 2024. Pemeriksaan fisik per 31 Desember menunjukkan sisa Rp 1.200.000. Buatlah jurnal penyesuaian!", answer: { debit: { account: "Beban Perlengkapan", amount: 3300000 }, credit: { account: "Perlengkapan", amount: 3300000 } }, explanation: "Perlengkapan terpakai = 4.500.000 - 1.200.000 = Rp 3.300.000." },
      { question: "Perlengkapan Bengkel saldo awal Rp 5.000.000, sisa fisik per 31 Des Rp 1.500.000. Buatlah jurnal penyesuaiannya!", answer: { debit: { account: "Beban Perlengkapan", amount: 3500000 }, credit: { account: "Perlengkapan", amount: 3500000 } }, explanation: "Beban = 5.000.000 - 1.500.000 = Rp 3.500.000." },
      { question: "Supplies Kantor menunjukkan saldo Rp 8.000.000, sisa fisik Rp 2.500.000. Hitung beban supplies yang perlu dicatat!", answer: { debit: { account: "Beban Supplies", amount: 5500000 }, credit: { account: "Supplies", amount: 5500000 } }, explanation: "Beban = 8.000.000 - 2.500.000 = Rp 5.500.000." }
    ]
  },
  2: {
    id: 2,
    title: "Akun-Akun yang Perlu Disesuaikan",
    subtitle: "8 Jenis Penyesuaian Lengkap",
    color: "sage",
    icon: "list-checks",
    description: "Mempelajari semua akun yang perlu disesuaikan beserta cara pencatatan dan perhitungannya.",
    objectives: objectives,
    material: {
      sections: [
        { heading: "1. Perlengkapan (Supplies)", content: "Rumus: Beban Perlengkapan = Saldo Awal - Saldo Akhir (fisik)\nJurnal: Debit Beban Perlengkapan | Kredit Supplies" },
        { heading: "2. Beban Dibayar di Muka (Prepaid Expense)", content: "Beban yang sudah dibayar tetapi manfaatnya belum digunakan sepenuhnya." },
        { heading: "3. Beban yang Masih Harus Dibayar (Accrued Expense)", content: "Beban yang sudah terjadi tetapi belum dibayar (utang beban)." },
        { heading: "4. Pendapatan Diterima di Muka (Deferred Revenue)", content: "Uang sudah diterima tetapi jasanya belum/baru sebagian diberikan." },
        { heading: "5. Pendapatan yang Masih Harus Diterima (Accrued Revenue)", content: "Pendapatan sudah terjadi tetapi belum diterima (piutang pendapatan)." },
        { heading: "6. Piutang Tak Tertagih (Allowance for Doubtful Accounts)", content: "Estimasi piutang yang kemungkinan tidak dapat ditagih." },
        { heading: "7. Penyusutan Aset Tetap (Depreciation)", content: "Alokasi biaya perolehan aset selama masa manfaatnya." },
        { heading: "8. Rekonsiliasi Bank (Bank Reconciliation)", content: "Penyesuaian antara saldo kas menurut perusahaan dengan rekening koran bank." }
      ]
    },
    practice: [
      "Baca transaksi dan identifikasi jenis penyesuaian yang berlaku.",
      "Tentukan rumus perhitungan yang sesuai.",
      "Hitung nilai penyesuaian dengan teliti.",
      "Isi tabel jurnal penyesuaian."
    ],
    tips: [
      "Hafalkan jenis jurnal penyesuaian satu per satu.",
      "Untuk penyusutan, selalu gunakan tarif pajak kelompok aset.",
      "Latihan rutin membuat insting jurnal semakin tajam."
    ],
    exercises: [
      { question: "PT Maju Jaya memiliki Kendaraan dengan harga perolehan Rp 120.000.000 (Kelompok II, tarif 12,5% garis lurus). Buatlah jurnal penyesuaian penyusutan untuk periode 1 tahun!", answer: { debit: { account: "Beban Penyusutan", amount: 15000000 }, credit: { account: "Akumulasi Penyusutan", amount: 15000000 } }, explanation: "Penyusutan = 12,5% × 120.000.000 = Rp 15.000.000." },
      { question: "Piutang Usaha Rp 35.000.000, estimasi piutang tak tertagih 2,5%. Buatlah jurnal penyesuaian!", answer: { debit: { account: "Beban Kerugian Piutang", amount: 875000 }, credit: { account: "Cadangan Kerugian Piutang", amount: 875000 } }, explanation: "Cadangan = 2,5% × 35.000.000 = Rp 875.000." }
    ]
  },
  3: {
    id: 3,
    title: "Metode Pencatatan: Laba Rugi & Neraca",
    subtitle: "Dua Pendekatan Jurnal Penyesuaian",
    color: "brick",
    icon: "git-compare",
    description: "Memahami dua metode pencatatan jurnal penyesuaian: pendekatan Laba Rugi dan pendekatan Neraca.",
    objectives: objectives,
// Ganti bagian materi Modul 3 di js/data.js dengan ini:
material: {
  sections: [
    { 
      heading: "Dua Pendekatan Pencatatan", 
      content: "Dalam mencatat beban dibayar di muka dan pendapatan diterima di muka, terdapat DUA pendekatan:\n\n• PENDEKATAN LABA RUGI (Beban/Pendapatan): saat transaksi awal langsung dicatat sebagai Beban atau Pendapatan.\n• PENDEKATAN NERACA (Harta/Utang): saat transaksi awal dicatat sebagai Harta (Dibayar di Muka) atau Utang (Diterima di Muka).\n\nPenting: Total nilai penyesuaian dan akun yang digunakan BERBEDA tergantung pendekatan yang dipilih!" 
    },
    { 
      heading: "Contoh: Beban Dibayar di Muka", 
      content: "Kasus: 1 Sep dibayar asuransi Rp 12.000.000 untuk 1 tahun. Per 31 Des, yang sudah terpakai = 4 bulan = Rp 4.000.000.\n\nPENDEKATAN LABA RUGI (dicatat awal sebagai Beban Asuransi 12.000.000):\nPenyesuaian: nilai YANG BELUM TERPAKAI dipindahkan ke harta.\nJurnal: Debit Asuransi Dibayar di Muka Rp 8.000.000 | Kredit Beban Asuransi Rp 8.000.000\n\nPENDEKATAN NERACA (dicatat awal sebagai Asuransi Dibayar di Muka 12.000.000):\nPenyesuaian: nilai YANG SUDAH TERPAKAI dipindahkan ke beban.\nJurnal: Debit Beban Asuransi Rp 4.000.000 | Kredit Asuransi Dibayar di Muka Rp 4.000.000" 
    },
    { 
      heading: "Contoh: Pendapatan Diterima di Muka", 
      content: "Kasus: 1 Okt diterima sewa Rp 6.000.000 untuk 6 bulan. Per 31 Des, sudah dijalani 3 bulan = Rp 3.000.000.\n\nPENDEKATAN LABA RUGI (dicatat awal sebagai Pendapatan Sewa 6.000.000):\nPenyesuaian: nilai YANG BELUM DIAKUI dipindahkan ke utang.\nJurnal: Debit Pendapatan Sewa Rp 3.000.000 | Kredit Sewa Diterima di Muka Rp 3.000.000\n\nPENDEKATAN NERACA (dicatat awal sebagai Sewa Diterima di Muka 6.000.000):\nPenyesuaian: nilai YANG SUDAH DIAKUI dipindahkan ke pendapatan.\nJurnal: Debit Sewa Diterima di Muka Rp 3.000.000 | Kredit Pendapatan Sewa Rp 3.000.000" 
    },
    { 
      heading: "Kesimpulan Perbedaan", 
      content: "⚠️ PENTING:\n• Total nominal jurnal penyesuaian BERBEDA antara kedua metode.\n• Akun yang digunakan juga BERBEDA.\n• Pilih metode yang konsisten sepanjang periode akuntansi.\n• Pada kolom jurnal di bawah, Anda dapat memilih metode dan melihat total otomatis menyesuaikan." 
    }
  ]
},
    practice: [
      "Identifikasi pendekatan yang digunakan dari transaksi awal.",
      "Pilih metode di kolom jurnal (Laba Rugi atau Neraca).",
      "Masukkan jurnal penyesuaian sesuai metode."
    ],
    tips: [
      "Metode Laba Rugi → penyesuaian mencatat sisa yang BELUM terpakai.",
      "Metode Neraca → penyesuaian mencatat yang SUDAH terpakai."
    ],
    exercises: [
      { question: "Pada 1 Oktober 2024, CV Bengkel Sejahtera menerima jasa di muka Rp 4.800.000 untuk 8 bulan kontrak (Pendekatan Neraca). Buatlah jurnal penyesuaian per 31 Desember 2024!", answer: { debit: { account: "Pendapatan Jasa Diterima di Muka", amount: 1800000 }, credit: { account: "Pendapatan Jasa", amount: 1800000 } }, explanation: "Diakui = 3/8 × 4.800.000 = Rp 1.800.000." }
    ]
  }
};

// ============= GANTI VARIABEL INI DI js/data.js =============

const caseStudies = [
  {
    id: 1,
    title: "Salon Cantika Lestari",
    context: "Salon Cantika Lestari adalah perusahaan jasa kecantikan. Pada 31 Desember 2024, akuntan menemukan beberapa data berikut yang perlu disesuaikan:",
    items: [
      "Perlengkapan salon per 1 Januari Rp 4.500.000. Sisa fisik 31 Des Rp 1.200.000.",
      "Sewa tempat dibayar 1 April 2024 Rp 24.000.000 untuk 1 tahun (dicatat sebagai Beban Sewa).",
      "Gaji 3 karyawan belum dibayar, @Rp 800.000 untuk 5 hari kerja.",
      "Peralatan salon harga perolehan Rp 30.000.000 (Kelompok I, tarif 25%)."
    ]
  },
  {
    id: 2, // INI DATA YANG HILANG SEBELUMNYA
    title: "Bengkel Motor Raya Plus",
    context: "Bengkel Motor Raya Plus adalah perusahaan jasa perbaikan kendaraan. Per 31 Desember 2024, berdasarkan bukti-bukti transaksi yang ditemukan, diperlukan penyesuaian berikut:",
    items: [
      "📄 Bukti Kuitansi Sewa: Sewa bengkel dibayar 1 September 2024 sebesar Rp 36.000.000 untuk 12 bulan (dicatat: Beban Sewa). Nomor Kuitansi: KWI-001/IX/2024.",
      "📋 Invoice Perlengkapan: Saldo akun Supplies per 1 Januari Rp 8.000.000. Pemeriksaan fisik per 31 Des menunjukkan sisa Rp 2.500.000. (Bukti: Dokumen Inventaris Fisik No. INV-FIS-001)",
      "💰 Bukti Cicilan Asuransi: Asuransi kendaraan dibayar muka 1 Oktober 2024 sebesar Rp 24.000.000 untuk 2 tahun (dicatat: Asuransi Dibayar di Muka). Nomor Polis: POL-2024-KEN-001.",
      "📱 Nota Gaji: Gaji karyawan per 26-31 Des belum dibayar. 5 orang mekanik @Rp 1.200.000 + 2 orang admin @Rp 900.000 untuk 6 hari kerja.",
      "🛠️ Invoice Layanan Jasa: Jasa perbaikan mesin sebesar Rp 5.000.000 telah dikerjakan namun belum ditagih kepada pelanggan. (Bukti: Invoice Pekerjaan No. INV-JAS-0156)",
      "📞 Invoice Piutang Tak Tertagih: Piutang usaha total Rp 42.000.000. Dari pengalaman, estimasi piutang yang tidak dapat ditagih adalah 3% dari total piutang. (Bukti: Laporan Aging Piutang LHP-001)",
      "🚗 Dokumen Penyusutan: Kendaraan operasional harga perolehan Rp 120.000.000 (Kelompok II, tarif 12,5% GL). (Bukti: Dokumen Registrasi Kendaraan & Sertifikat BPKB)",
      "🏢 Dokumen Bangunan: Bangunan bengkel harga perolehan Rp 300.000.000 (Bangunan Permanen, tarif 5%). (Bukti: Sertifikat Kepemilikan & Dokumen Perolehan)",
      "🏦 Rekening Koran Bank: Jasa giro bulan Des Rp 250.000, biaya administrasi Rp 50.000. (Bukti: Rekening Koran Bank BRI No. 5551234567)"
    ]
  }
];

const assessmentQuestions = [
  {
    id: 1,
    question: "Apa tujuan utama dibuatnya jurnal penyesuaian?",
    options: [
      "Menambah laba perusahaan",
      "Menyesuaikan saldo akun agar mencerminkan keadaan sebenarnya",
      "Mengurangi pajak",
      "Memperbaiki kesalahan pencatatan harian"
    ],
    answer: 1 
  },
  {
    id: 2,
    question: "Perlengkapan awal Rp 3.000.000, sisa Rp 800.000. Jurnal penyesuaiannya adalah...",
    options: [
      "D: Perlengkapan 2.200.000 | K: Beban Perlengkapan 2.200.000",
      "D: Beban Perlengkapan 2.200.000 | K: Perlengkapan 2.200.000",
      "D: Beban Perlengkapan 800.000 | K: Perlengkapan 800.000",
      "D: Perlengkapan 3.000.000 | K: Kas 3.000.000"
    ],
    answer: 1
  },
  {
    id: 3,
    question: "Gaji karyawan yang belum dibayar sebesar Rp 1.500.000 akan dicatat sebagai...",
    options: [
      "D: Kas | K: Beban Gaji",
      "D: Beban Gaji | K: Utang Gaji",
      "D: Utang Gaji | K: Kas",
      "D: Beban Gaji | K: Kas"
    ],
    answer: 1
  },
  {
    id: 4,
    question: "Aset tetap Kelompok II memiliki tarif penyusutan garis lurus sebesar...",
    options: [
      "5%",
      "10%",
      "12,5%",
      "25%"],
    answer: 2
  },
  {
    id: 5,
    question: "Pendapatan diterima di muka sebesar Rp 6.000.000 untuk 6 bulan, telah dijalani 2 bulan. Jurnal penyesuaiannya (pendekatan neraca)...",
    options: [
      "D: Pendapatan 2.000.000 | K: Pendapatan Diterima di Muka 2.000.000",
      "D: Pendapatan Diterima di Muka 2.000.000 | K: Pendapatan 2.000.000",
      "D: Kas 2.000.000 | K: Pendapatan 2.000.000",
      "D: Pendapatan Diterima di Muka 4.000.000 | K: Pendapatan 4.000.000"
    ],
    answer: 1
  },
  {
    id: 6,
    question: "Piutang Rp 50.000.000, estimasi 3% tak tertagih. Beban kerugian piutangnya adalah...",
    options: [
      "Rp 1.500.000",
      "Rp 15.000.000",
      "Rp 500.000",
      "Rp 150.000"],
    answer: 0
  },
  {
    id: 7,
    question: "Dalam rekonsiliasi bank, jasa giro yang belum dicatat perusahaan akan dijurnal...",
    options: [
      "D: Beban Bunga | K: Kas",
      "D: Kas | K: Pendapatan Bunga",
      "D: Pendapatan Bunga | K: Kas",
      "Tidak perlu dijurnal"
    ],
    answer: 1
  },
  {
    id: 8,
    question: "Perbedaan utama pendekatan Laba Rugi dan Neraca pada beban dibayar di muka adalah...",
    options: [
      "Akun yang dipakai saat pembayaran awal",
      "Besar nominal total beban akhir tahun",
      "Jumlah jurnal yang dibuat",
      "Waktu pencatatan"
    ],
    answer: 0
  },
  {
    id: 9,
    question: "Pada tanggal 1 Maret 2025, perusahaan membayar biaya ausransi untuk masa 1 tahun sebesar Rp33.600.000,00.Ayat jurnal penyesuaian pada tanggal 31 Desember 2025 dengan pendekatan neraca adalah.....",
    options: [
      "Preapid expense Rp5.600.000,00(D), Prepaid Insurance Rp5.600.000,00(K)",
      "Insurance expense Rp28.000.000,00 (D), Prepaid Insurance Rp28.000.000,00(K)",
      "Prepaid Insurance Rp5.600.000,00(D), Insurance expense Rp5.600.000,00(K)",
      "Insurance expense Rp33.600.000,00(D), Cash Rp33.600.000,00(K)"],
    answer: 2
  },
  {
    id: 10,
    question: "Teknisi Akuntansi Bengkel Santosa diminta membuat jurnal penyesuaian untuk mengakui beban sewa bulan Mei 2023.bukti transaksi yang digunakan sebagai dasar pencatatan transaksi tersebut adalah....",
    options: [
      "Nota Kontan",
      "Bukti Memorial",
      "Bukti Kas keluar",
      "Bukti Kas Masuk"],
    answer: 1
  },
  // Soal True-False (Benar-Salah)
  {
    id: 11,
    type: "true-false",
    question: "Perhatikan neraca saldo sebelum penyesuian dibawah ini!\n\n Piutang Usaha= Rp8.500.000,00\nCadangan Kerugian Piutang=Rp150.000,00\n\n Jika perusahaan menetapkan kebijakan cadangan kerugian piutang sebesar 2% dari saldo piutang akhir periode, jurnal penyesuaian yang tepat untuk mencatat piutang tak tertagih tersebut jika menggunakan metode tidak langsung adalah sebagai berikut:\n Bad Debt Expense Rp160.000,00 (D)\n Account Receivable Rp160.000,00(K)\n Apakah pernyataan tersebut benar atau salah? .",
    answer: false 
  },
  { 
    id: 12,
    type: "true-false",
    question: "Pada 1 januari 2025, CV Sumber Rezeki memebeli mesin produksi seharga Rp60.000.000,00 dengan nilai residu Rp6.000.000,00 dan umur ekonomis 5 tahun. Perusahaan menggunakan metode garis lurus untuk menghitung penyusutan.bagian keunagan juga menyatakan bahwa jika menggunakan metode saldo menurun,maka beban penyusutan tahun pertama akan lebih besar dibanding metode garis lurus. Sehingga ayat jurnal penyesuaiannya adalah Beban penysusutan mesin (D) Rp10.800.000,00. Apakah pernayataan tersebut benar atau salah?.",
    answer: true 
  },
  { 
    id: 13,
    type: "true-false",
    question: "Jika perusahaan tidak membuat jurnal penyesuaian untuk pendapatan diterima dimuka yang sebagian sudah menjadi hak, maka laba bersih perusahaan akan lebih kecil dari yang seharusnya dan kewajiban akan lebih besar dari yang seharusnya. Tentukan pernyataan tersebut benar atau salah? .",
    answer: true 
  },
  { 
    id: 14,
    type: "true-false",
    question: "Pada tanggal 31 Desember 2025 perusahaan jasa CV Maju Jaya belum menerima pembayaran jasa sebesar Rp2.500.000,00 atas pekerjaan yang sudah selesai dikerjaan. Transaksi tersebut merupakan salah satu pendapatan diterima dimuka yang perlu disesuaikan.",
    answer: false
  },
  { 
    id: 15,
    type: "true-false",
    question: "Pada tanggal 31 Desember 2025, perusahaan jasa CV Maju Lancar memiliki saldo piutang usaha sebesar Rp25.000.000,00. Berdasarkan evaluasi akhir tahun, perusahaan memperkiraan sebesar 4% dari total piutang usaha tidak dapat ditagih. Perusahaan menggunakan metode cadangan (Allowance Method) untuk mencatat piutang tak tertagih. Akuntan perusahaan membuat jurnal penyesuaian sebagai berikut:\n Beban Piutang Tak Tertagih Rp1.000.000,00(D)\n Cadangan Kerugian Piutang Rp1.000.000,00(K)\n\n Namun, staff baru perusahaan berpendapat bahwa jurnal yang benar seharusnya adalah:\n Cadangan kerugian piutang Rp1.000.000,00(D)\n Piutang Usaha Rp1.000.000,00(K)\n Dari kejadian diatas yang dilakukan staff baru tersebut benar atau salah? .",
    answer: false
  }
];

// Tambahkan di js/data.js
const finalProjectData = {
  title: "CV Bengkel Sejahtera",
  context: "Susunlah jurnal penyesuaian lengkap untuk perusahaan jasa CV Bengkel Sejahtera per 31 Desember 2024 secara berkelompok.",
  requirements: [
    "1. PERLENGKAPAN: Saldo 1 Jan Rp 5.000.000, sisa fisik 31 Des Rp 1.500.000 → Beban: Rp 3.500.000",
    "2. ASURANSI DIBAYAR DI MUKA: Bayar 1 Sep Rp 24.000.000 untuk 12 bulan (dicatat: Asuransi Dibayar di Muka) → Beban 4 bulan: Rp 8.000.000",
    "3. GAJI BELUM DIBAYAR: 5 mekanik @Rp 1.200.000 + 2 admin @Rp 900.000 untuk 6 hari kerja → Total: Rp 7.800.000",
    "4. JASA BELUM DITAGIH: Pekerjaan selesai Rp 5.000.000 belum ditagih → Piutang: Rp 5.000.000",
    "5. JASA DITERIMA DI MUKA: 1 Okt terima Rp 6.000.000 untuk 6 bulan (dicatat: Pendapatan Jasa) → Sudah diakui 3 bulan: Rp 3.000.000",
    "6. PIUTANG TAK TERTAGIH: Total piutang Rp 42.000.000, estimasi 3% tak tertagih → Cadangan: Rp 1.260.000",
    "7. PENYUSUTAN PERALATAN: Perolehan Rp 80.000.000 (Kelompok I, 25% GL) → Beban penyusutan: Rp 20.000.000",
    "8. PENYUSUTAN BANGUNAN: Perolehan Rp 200.000.000 (Permanen, 5% GL) → Beban penyusutan: Rp 10.000.000",
    "9. REKONSILIASI BANK: Jasa giro Rp 250.000 + Biaya admin Rp 50.000 belum dicatat → Jasa +Rp 250.000, Biaya -Rp 50.000"
  ]
};

// ============= TAMBAHKAN DI PALING BAWAH js/data.js =============

const assessmentData = [
  {
    id: 1,
    question: "Apa tujuan utama dibuatnya jurnal penyesuaian?",
    options: [
      "Menambah laba perusahaan",
      "Menyesuaikan saldo akun agar mencerminkan keadaan sebenarnya",
      "Mengurangi pajak",
      "Memperbaiki kesalahan pencatatan harian"
    ],
    answer: 1 
  },
  {
    id: 2,
    question: "Perlengkapan awal Rp 3.000.000, sisa Rp 800.000. Jurnal penyesuaiannya adalah...",
    options: [
      "D: Perlengkapan 2.200.000 | K: Beban Perlengkapan 2.200.000",
      "D: Beban Perlengkapan 2.200.000 | K: Perlengkapan 2.200.000",
      "D: Beban Perlengkapan 800.000 | K: Perlengkapan 800.000",
      "D: Perlengkapan 3.000.000 | K: Kas 3.000.000"
    ],
    answer: 1
  },
  {
    id: 3,
    question: "Gaji karyawan yang belum dibayar sebesar Rp 1.500.000 akan dicatat sebagai...",
    options: [
      "D: Kas | K: Beban Gaji",
      "D: Beban Gaji | K: Utang Gaji",
      "D: Utang Gaji | K: Kas",
      "D: Beban Gaji | K: Kas"
    ],
    answer: 1
  },
  {
    id: 4,
    question: "Aset tetap Kelompok II memiliki tarif penyusutan garis lurus sebesar...",
    options: ["5%", "10%", "12,5%", "25%"],
    answer: 2
  },
  {
    id: 5,
    question: "Pendapatan diterima di muka sebesar Rp 6.000.000 untuk 6 bulan, telah dijalani 2 bulan. Jurnal penyesuaiannya (pendekatan neraca)...",
    options: [
      "D: Pendapatan 2.000.000 | K: Pendapatan Diterima di Muka 2.000.000",
      "D: Pendapatan Diterima di Muka 2.000.000 | K: Pendapatan 2.000.000",
      "D: Kas 2.000.000 | K: Pendapatan 2.000.000",
      "D: Pendapatan Diterima di Muka 4.000.000 | K: Pendapatan 4.000.000"
    ],
    answer: 1
  },
  {
    id: 6,
    question: "Piutang Rp 50.000.000, estimasi 3% tak tertagih. Beban kerugian piutangnya adalah...",
    options: ["Rp 1.500.000", "Rp 15.000.000", "Rp 500.000", "Rp 150.000"],
    answer: 0
  },
  {
    id: 7,
    question: "Dalam rekonsiliasi bank, jasa giro yang belum dicatat perusahaan akan dijurnal...",
    options: [
      "D: Beban Bunga | K: Kas",
      "D: Kas | K: Pendapatan Bunga",
      "D: Pendapatan Bunga | K: Kas",
      "Tidak perlu dijurnal"
    ],
    answer: 1
  },
  {
    id: 8,
    question: "Perbedaan utama pendekatan Laba Rugi dan Neraca pada beban dibayar di muka adalah...",
    options: [
      "Akun yang dipakai saat pembayaran awal",
      "Besar nominal total beban akhir tahun",
      "Jumlah jurnal yang dibuat",
      "Waktu pencatatan"
    ],
    answer: 0
  },
  {
    id: 9,
    question: "Akun yang didebit saat melakukan penyesuaian untuk beban gaji yang belum dibayar adalah...",
    options: ["Kas", "Utang Gaji", "Beban Gaji", "Modal"],
    answer: 2
  },
  {
    id: 10,
    question: "Penyusutan aset tetap dicatat untuk memenuhi prinsip akuntansi yaitu...",
    options: ["Prinsip Biaya", "Prinsip Matching (Pertemuan)", "Prinsip Konsistensi", "Prinsip Realisasi"],
    answer: 1
  },
  // Soal True-False (Benar-Salah)
  { id: 11, type: "true-false", question: "Jurnal penyesuaian hanya dibuat jika ada kesalahan pencatatan transaksi.", answer: false },
  { id: 12, type: "true-false", question: "Akumulasi penyusutan adalah akun kontra yang mengurangi nilai aset tetap.", answer: true },
  { id: 13, type: "true-false", question: "Pendapatan diterima di muka termasuk dalam kategori akun pendapatan di Neraca.", answer: false },
  { id: 14, type: "true-false", question: "Beban perlengkapan dihitung dari saldo awal ditambah pembelian dikurangi sisa fisik.", answer: true },
  { id: 15, type: "true-false", question: "Jurnal penyesuaian selalu melibatkan satu akun neraca dan satu akun laba rugi.", answer: true }
];