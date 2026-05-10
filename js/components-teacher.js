// File: js/components-teacher.js

// File: js/components-teacher.js

function renderTeacherHome() {
  // Ambil data dari 'Database Lokal' yang sudah disimpan oleh siswa
  const db = JSON.parse(localStorage.getItem('adjustProDB')) || {};
  const students = Object.entries(db); // Mengubah data jadi array untuk ditampilkan

  let tableBody = '';

  // Jika belum ada siswa yang mengerjakan
  if (students.length === 0) {
    // [PERBAIKAN] Kembalikan pesan kosong di sini
    tableBody = `
      <tr>
        <td colspan="5" class="p-10 text-center font-bold text-navy/60 text-lg">
          Belum ada data siswa yang masuk. <br> Siswa harus login dan mengerjakan di Mode Siswa terlebih dahulu.
        </td>
      </tr>`;
  } else {
    // Jika ada data, buatkan baris tabel untuk masing-masing siswa
    tableBody = students.map(([id, data]) => {
      const s = data.profile;
      const p = data.progress;
      
      const caseDone = p.caseStudyDone ? '<span class="text-sage font-black">✅ Selesai</span>' : '<span class="text-brick">⏳ Belum</span>';
      const projectDone = p.projectDone ? '<span class="text-sage font-black">✅ Selesai</span>' : '<span class="text-brick">⏳ Belum</span>';
      const assessDone = p.assessmentDone ? '<span class="text-sage font-black">✅ Selesai</span>' : '<span class="text-brick">⏳ Belum</span>';

      return `
        <tr class="border-b-2 border-navy bg-cream hover:bg-sage/20 transition-colors">
          <td class="p-4 border-r-2 border-navy">
            <div class="font-black text-xl text-navy">${s.student_name}</div>
            <div class="text-sm font-bold opacity-70">${id}</div>
          </td>
          <td class="p-4 font-bold text-sm border-r-2 border-navy leading-loose">
            <div>Studi Kasus: ${caseDone}</div>
            <div>Proyek Akhir: ${projectDone}</div>
            <div>Ujian Assessment: ${assessDone}</div>
          </td>
          <td class="p-4 border-r-2 border-navy text-center">
            <input type="number" id="score-${id}" class="w-full p-3 border-2 border-navy bg-white font-black text-center text-xl focus:ring-2 focus:ring-ochre outline-none" placeholder="0-100" value="${data.teacherScore || ''}">
          </td>
          <td class="p-4 border-r-2 border-navy">
            <textarea id="feedback-${id}" class="w-full p-3 border-2 border-navy bg-white text-sm font-medium focus:ring-2 focus:ring-ochre outline-none" placeholder="Berikan catatan evaluasi di sini...">${data.teacherFeedback || ''}</textarea>
          </td>
          
          <!-- [PERBAIKAN] Tombol Hapus ditambahkan di sini, berdampingan dengan tombol Simpan -->
        <td class="p-4 text-center align-middle">
        <div class="flex flex-col gap-2">
            <button data-action="print-score" data-id="${id}" class="bg-navy text-cream px-6 py-2 font-bold brutal-btn text-sm hover:bg-ochre hover:text-navy transition-all w-full flex items-center justify-center gap-2">
            <i data-lucide="printer" class="w-4 h-4"></i> Cetak PDF
            </button>
            <button data-action="delete-student" data-id="${id}" class="bg-brick text-cream px-6 py-2 font-bold brutal-btn text-sm hover:bg-navy transition-all w-full flex items-center justify-center gap-1">
            <i data-lucide="trash-2" class="w-4 h-4"></i> Hapus
            </button>
        </div>
        </td>

        </tr>
      `;
    }).join('');
  }

  // Cetak tampilan utama Dasbor Guru
  return `
    <div class="min-h-screen bg-cream-dark w-full pb-12">
      <!-- Navigasi Guru -->
      <nav class="bg-navy text-cream p-4 flex justify-between items-center px-8 shadow-md">
        <div>
          <h1 class="font-display font-black text-2xl tracking-wide">AdjustPro Learning</h1>
          <p class="text-sm font-bold text-ochre">Mode Guru - Panel Monitoring</p>
        </div>
        <button data-action="logout-teacher" class="hover:text-ochre transition-colors cursor-pointer flex items-center gap-2 font-bold">
          <i data-lucide="log-out" class="w-5 h-5"></i> Keluar Dasbor
        </button>
      </nav>
      
      <main class="max-w-7xl mx-auto px-6 py-10">
        <div class="mb-8 flex justify-between items-end">
          <div>
            <div class="text-brick text-sm font-bold tracking-widest uppercase mb-1">MONITORING</div>
            <h2 class="font-display font-black text-5xl text-navy mb-2">Evaluasi Siswa</h2>
            <p class="text-navy/80 text-lg font-medium">Pantau progres pengerjaan, berikan nilai akhir, dan evaluasi langsung.</p><p> *Untuk melihat evaluasi atau feedback setiap siswa dapat meng-klik Cetak PDF*</p>
          </div>
          <button data-action="refresh-teacher" class="bg-sage border-2 border-navy px-6 py-3 font-bold text-cream brutal-btn flex gap-2 items-center">
            <i data-lucide="refresh-cw" class="w-5 h-5"></i> Refresh Data
          </button>
        </div>

        <div class="bg-white border-4 border-navy brutal-shadow overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr class="bg-ochre text-navy font-black uppercase text-sm border-b-4 border-navy tracking-widest">
                <th class="p-4 border-r-2 border-navy">Identitas Siswa</th>
                <th class="p-4 border-r-2 border-navy w-48">Status Progres</th>
                <th class="p-4 border-r-2 border-navy w-32">Nilai Akhir</th>
                <th class="p-4 border-r-2 border-navy">Evaluasi / Feedback</th>
                <th class="p-4 w-40 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${tableBody}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  `;
}
