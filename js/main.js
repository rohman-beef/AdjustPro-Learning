// Data SDK Handler
const dataHandler = {
  onDataChanged(data) {
    state.records = data;
  }
};

// Fungsi Render Utama
// js/main.js

// ============= GANTI SELURUH FUNGSI render() DI js/main.js =============

// js/main.js

function render() {
  const app = document.getElementById('app');
  const config = getConfig();

  let content = '';
  if (state.screen === 'welcome') content = renderWelcome(config);
  else if (state.screen === 'studentLogin') content = renderStudentLogin(config);
  else if (state.screen === 'teacherLogin') content = renderTeacherLogin(config);
  else if (state.screen === 'studentHome') content = renderStudentHome(config);
  else if (state.screen === 'teacherHome') content = renderTeacherHome(); // Perbaikan di sini
  else if (state.screen === 'module') content = renderModule(config);
  else if (state.screen === 'caseStudy') content = renderCaseStudy(config);
  else if (state.screen === 'finalProject') content = renderFinalProject(config);
  else if (state.screen === 'assessment') content = renderAssessment(config);
  else {
    content = `<div class="p-10 text-center font-bold text-brick">Screen tidak ditemukan: ${state.screen}</div>`;
  }

  app.innerHTML = content;
  
  attachEvents();
  setupJournalInteractions(); 
  attachJournalEvents(); 

  if (window.lucide) lucide.createIcons();
}

function getConfig() {
  return (window.elementSdk && window.elementSdk.config) || defaultConfig;
}

function attachEvents() {
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.replaceWith(btn.cloneNode(true));
  });

  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const action = btn.getAttribute('data-action');
      let shouldRender = true; 
      
if (action === 'select-answer') {
  const qId = parseInt(btn.getAttribute('data-q-id'));
  let optIdx = btn.getAttribute('data-opt-idx');
  
  // Deteksi jika yang diklik adalah soal True-False
  if (optIdx === "true") optIdx = true;
  else if (optIdx === "false") optIdx = false;
  else optIdx = parseInt(optIdx); // Jika pilihan ganda biasa

  if (!state.assessmentAnswers) state.assessmentAnswers = {};
  state.assessmentAnswers[qId] = optIdx;
  render();
}
      if (action === 'go-student') {
        state.screen = 'studentLogin';
      } else if (action === 'go-teacher') {
        state.screen = 'teacherLogin';
      } else if(action === 'logout-teacher') {
        state.screen = 'welcome';
        toast("Keluar dari Mode Guru.", "success");
      } 
        else if (action === 'refresh-teacher') {
        // Ini akan memicu render() ulang tanpa memuat ulang browser
        state.screen = 'teacherHome'; 
        render();
        toast("Data diperbarui", "success");
      } else if (action === 'logout') {
        // [PERBAIKAN] Reset seluruh progres agar tidak bocor ke siswa berikutnya
        state.student = null; 
        state.completedCaseStudy = false;
        state.completedFinalProject = false;
        state.assessmentSubmitted = false;
        state.completedModules = new Set();
        state.groupFormed = false;

        state.screen = 'welcome'; 
        localStorage.removeItem('activeSession'); // Fitur Anti-Refresh
        toast("Anda telah berhasil keluar.", "success");
      } else if (action === 'back-home') {
        state.screen = 'studentHome';
      } else if (action === 'back-welcome') {
        state.screen = 'welcome';
      } else if (action === 'open-module') {
        state.currentModule = btn.getAttribute('data-id');
        state.screen = 'module';
        state.currentTab = 'objective';
        currentExerciseIndex = 0;
      } else if (action === 'set-tab') {
        state.currentTab = btn.getAttribute('data-tab'); 

        } else if (action === 'select-exercise') {
        currentExerciseIndex = parseInt(btn.getAttribute('data-idx'));
        // Sembunyikan kotak pesan benar/salah saat pindah soal
        const validationBox = document.getElementById('validation-box');
        if(validationBox) validationBox.classList.add('hidden');

      } else if (action === 'prev-exercise') {
        if (currentExerciseIndex > 0) currentExerciseIndex--;
        const validationBox = document.getElementById('validation-box');
        if(validationBox) validationBox.classList.add('hidden');

      } else if (action === 'next-exercise') {
        const m = modules[state.currentModule];
        if (currentExerciseIndex < m.exercises.length - 1) currentExerciseIndex++;
        const validationBox = document.getElementById('validation-box');
        if(validationBox) validationBox.classList.add('hidden');

      } else if (action === 'check-answer') {
        handleCheckAnswer();
        shouldRender = false; // Agar layar tidak berkedip, biarkan fungsi handleCheckAnswer yang bekerja

      } else if (action === 'set-method') {
        state.method = btn.getAttribute('data-method'); // Ganti Laba Rugi / Neraca

      } else if (action === 'switch-case') {
        state.currentCase = parseInt(btn.getAttribute('data-case'));

      } else if (action === 'toggle-docs') {
        state.showDocsModal = !state.showDocsModal;}
        else if (action === 'complete-module') {
        state.completedModules.add(parseInt(state.currentModule));
        state.screen = 'studentHome';
        toast("Modul Selesai!", "success");
      } else if (action === 'open-case') {
        state.screen = 'caseStudy';
      } else if (action === 'complete-casestudy') {
        state.completedCaseStudy = true;
        saveStudentProgress();
        state.screen = 'studentHome';
      } else if (action === 'open-project') {
        state.screen = 'finalProject';
        } else if (action === 'add-member' || action === 'remove-member') {
        // Ambil data yang sedang diketik agar tidak hilang saat layar di-render ulang
        const nameInputs = document.querySelectorAll('.member-name-input');
        const roleInputs = document.querySelectorAll('.member-role-input');
        
        state.groupMembers = Array.from(nameInputs).map((input, idx) => ({
            name: input.value,
            role: roleInputs[idx].value
        }));

        if (action === 'add-member') {
            if (state.groupMembers.length < 4) { // Batas maksimal 4 orang
                state.groupMembers.push({ name: '', role: '🧑‍💻 Analis Data' });
            } else {
                toast("Maksimal 4 anggota kelompok!", "error");
            }
        } else {
            const index = parseInt(btn.getAttribute('data-index'));
            state.groupMembers.splice(index, 1); // Hapus anggota
        }
        
      } else if (action === 'form-group') {
        const groupNameInput = document.getElementById('group-name-input');
        const nameInputs = document.querySelectorAll('.member-name-input');
        const roleInputs = document.querySelectorAll('.member-role-input');

        // Validasi: Nama kelompok tidak boleh kosong
        if (!groupNameInput || !groupNameInput.value.trim()) {
            toast("Nama kelompok wajib diisi!", "error");
            shouldRender = false;
            return; 
        }

        // Simpan data kelompok ke state
        state.groupName = groupNameInput.value.trim();
        state.groupMembers = Array.from(nameInputs).map((input, idx) => ({
            name: input.value || `Anggota ${idx + 1}`,
            role: roleInputs[idx].value
        }));
        
        // Triger perubahan tampilan ke Step 2 (Gambar Kedua)
        state.groupFormed = true; 
        saveStudentProgress();
        toast("Kelompok berhasil dibentuk!", "success");

      } else if (action === 'edit-group') {
        // Kembali ke Step 1 jika ingin mengubah kelompok
        state.groupFormed = false; 
      // ==========================================

      } else if (action === 'complete-project') {
        state.completedFinalProject = true;
        saveStudentProgress();
        state.screen = 'studentHome';
      } else if (action === 'open-assessment') {
        state.screen = 'assessment';
      } else if (action === 'submit-assessment') {
        state.assessmentSubmitted = true;
        saveStudentProgress();
        toast("Assessment Terkirim!", "success");
     // js/main.js
// ... (di dalam attachEvents)
} else if (action === 'print-score') {
  const studentId = btn.getAttribute('data-id');
  const scoreInput = document.getElementById(`score-${studentId}`);
  const feedbackInput = document.getElementById(`feedback-${studentId}`);
  
  const scoreVal = scoreInput ? scoreInput.value : "";
  const feedbackVal = feedbackInput ? feedbackInput.value : "";
  
  let db = JSON.parse(localStorage.getItem('adjustProDB')) || {};
  
  if(db[studentId]) {
    // Simpan data secara lokal di browser Guru
    db[studentId].teacherScore = scoreVal;
    db[studentId].teacherFeedback = feedbackVal;
    localStorage.setItem('adjustProDB', JSON.stringify(db));

    const s = db[studentId].profile;
    const p = db[studentId].progress;

    // Buka jendela baru untuk file PDF
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Laporan_${s.student_name}</title>
          <style>
            body { font-family: sans-serif; padding: 30px; line-height: 1.6; }
            .header { text-align: center; border-bottom: 2px solid #333; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #333; padding: 10px; text-align: left; }
            th { background: #f4f4f4; width: 30%; }
            .nilai { font-size: 24px; font-weight: bold; color: #1B3A4B; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>LAPORAN EVALUASI SISWA</h2>
            <p>AdjustPro Learning - Jurnal Penyesuaian</p>
          </div>
          <table>
            <tr><th>Nama</th><td>${s.student_name}</td></tr>
            <tr><th>Kelas/No</th><td>${s.student_class} / ${s.student_number}</td></tr>
            <tr><th>Studi Kasus</th><td>${p.caseStudyDone ? 'Selesai' : 'Belum'}</td></tr>
            <tr><th>Proyek Akhir</th><td>${p.projectDone ? 'Selesai' : 'Belum'}</td></tr>
            <tr><th>Assessment</th><td>${p.assessmentDone ? 'Selesai' : 'Belum'}</td></tr>
            <tr><th>Nilai Akhir</th><td class="nilai">${scoreVal}</td></tr>
            <tr><th>Catatan</th><td>${feedbackVal || '-'}</td></tr>
          </table>
          <script>window.onload = function() { window.print(); }</script>
        </body>
      </html>
    `);
    printWindow.document.close();
    toast("Menyiapkan PDF untuk diunduh...", "success");
    shouldRender = false;
  }
// ...

        } else if (action === 'delete-student') {
        const studentId = btn.getAttribute('data-id');
        
        // Munculkan pop-up konfirmasi agar guru tidak tidak sengaja menekan tombol hapus
        if (confirm(`Yakin ingin menghapus data siswa dengan ID: ${studentId}?`)) {
          let db = JSON.parse(localStorage.getItem('adjustProDB')) || {};
          
          if (db[studentId]) {
            delete db[studentId]; // Perintah untuk menghapus data dari objek
            localStorage.setItem('adjustProDB', JSON.stringify(db)); // Simpan data baru yang sudah bersih
            
            toast(`Data ${studentId} berhasil dihapus.`, "success");
            // Layar akan otomatis di-render ulang karena shouldRender = true secara default
          }
        } else {
          // Jika guru klik "Batal" di pop-up, batalkan proses render ulang
          shouldRender = false; 
        }
      }

      if (shouldRender) render(); 
    });
  });

const studentForm = document.getElementById('student-form');
  if(studentForm) {
    studentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const s_name = document.getElementById('s-name').value;
      const s_class = document.getElementById('s-class').value;
      const s_no = document.getElementById('s-no').value;
      
      const studentId = `${s_class}-${s_no}`; // Buat ID unik untuk pengecekan
      state.student = { student_name: s_name, student_class: s_class, student_number: s_no };
      localStorage.setItem('activeSession', studentId); 
      
      // [PERBAIKAN] Cek apakah siswa ini sudah pernah mengerjakan di database lokal?
      let db = JSON.parse(localStorage.getItem('adjustProDB')) || {};
      
      if (db[studentId]) {
        // Jika siswa lama (lanjut mengerjakan), muat progres terakhirnya
        state.completedCaseStudy = db[studentId].progress.caseStudyDone || false;
        state.completedFinalProject = db[studentId].progress.projectDone || false;
        state.assessmentSubmitted = db[studentId].progress.assessmentDone || false;
      } else {
        // Jika benar-benar siswa baru, PASTIKAN semua tugas berstatus belum selesai (false)
        state.completedCaseStudy = false;
        state.completedFinalProject = false;
        state.assessmentSubmitted = false;
        state.completedModules = new Set();
        state.groupFormed = false;
      }

      state.screen = 'studentHome';
      saveStudentProgress(); // Simpan status yang sudah benar ini
      render();
    });
  }

  const teacherForm = document.getElementById('teacher-form');
  if(teacherForm) {
    teacherForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (document.getElementById('t-pass').value === (getConfig().teacher_password || "GURU2026")) {
        state.screen = 'teacherHome';
        render();
      } else {
        toast("Kode Salah!", "error");
      }
    });
  }
}

function saveStudentProgress() {
  if (!state.student) return;
  const studentId = localStorage.getItem('activeSession');
  let db = JSON.parse(localStorage.getItem('adjustProDB')) || {};
  
  // 1. Simpan semua data (termasuk nilai lama jika ada) ke penyimpanan lokal browser
  db[studentId] = {
    profile: state.student,
    progress: {
      caseStudyDone: state.completedCaseStudy,
      projectDone: state.completedFinalProject,
      assessmentDone: state.assessmentSubmitted
    },
    teacherScore: db[studentId] ? db[studentId].teacherScore : "",
    teacherFeedback: db[studentId] ? db[studentId].teacherFeedback : ""
  };
  localStorage.setItem('adjustProDB', JSON.stringify(db));

  // 2. Kirim ke Google Sheets HANYA data dari ID sampai Assessment
  const GAS_URL = "";
  fetch(GAS_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify({
      id: studentId,
      nama: state.student.student_name,
      kelas: state.student.student_class,
      kasus: state.completedCaseStudy,
      proyek: state.completedFinalProject,
      assessment: state.assessmentSubmitted
      // Data 'nilai' dan 'feedback' sudah resmi dibuang dari sini!
    })
  });
}
// Fungsi Kalkulasi Otomatis di Jurnal
function setupJournalInteractions() {
  const journalBody = document.getElementById('journal-body');
  if(!journalBody) return;

  // Dengarkan setiap kali ada angka yang diketik di tabel
  journalBody.addEventListener('input', (e) => {
    if (e.target.type === 'number') {
      updateTotals();
    }
  });
}

// js/main.js

function attachJournalEvents() {
  const journalBody = document.getElementById('journal-body');
  if (!journalBody) return;

  // Hapus Baris (Event Delegation)
  journalBody.addEventListener('click', (e) => {
    // Cari tombol dengan class 'delete-row-btn' atau ikon di dalamnya
    const deleteBtn = e.target.closest('.delete-row-btn');
    if (deleteBtn) {
      const row = deleteBtn.closest('tr');
      if (row) {
        row.remove();
        updateTotals(); // Hitung ulang total setelah baris dihapus
      }
    }
  });

  // Tombol Tambah Baris
  const addRowBtn = document.querySelector('[data-action="add-row"]');
  if (addRowBtn) {
    // Hindari duplikasi event listener
    addRowBtn.replaceWith(addRowBtn.cloneNode(true));
    document.querySelector('[data-action="add-row"]').addEventListener('click', (e) => {
      e.preventDefault();
      
      const newRowDebit = document.createElement('tr');
      newRowDebit.innerHTML = `
        <td><input type="text" class="journal-input" placeholder="DD/MM"></td>
        <td><input type="text" class="journal-input" placeholder="Nama akun debit"></td>
        <td><input type="text" class="journal-input"></td>
        <td><input type="number" class="journal-input text-right" placeholder="0"></td>
        <td><input type="number" class="journal-input text-right" placeholder="0"></td>
        <td class="text-center no-print"><button class="text-brick hover:text-brick/70 delete-row-btn"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td>
      `;

      const newRowKredit = document.createElement('tr');
      newRowKredit.innerHTML = `
        <td><input type="text" class="journal-input" placeholder="DD/MM"></td>
        <td><input type="text" class="journal-input pl-6" placeholder="Nama akun kredit"></td>
        <td><input type="text" class="journal-input"></td>
        <td><input type="number" class="journal-input text-right" placeholder="0"></td>
        <td><input type="number" class="journal-input text-right" placeholder="0"></td>
        <td class="text-center no-print"><button class="text-brick hover:text-brick/70 delete-row-btn"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td>
      `;

      journalBody.appendChild(newRowDebit);
      journalBody.appendChild(newRowKredit);
      
      if (window.lucide) lucide.createIcons(); // Render ulang ikon tempat sampah
    });
  }

  // Tombol Reset
  const resetBtn = document.querySelector('[data-action="reset-journal"]');
  if (resetBtn) {
    resetBtn.replaceWith(resetBtn.cloneNode(true));
    document.querySelector('[data-action="reset-journal"]').addEventListener('click', (e) => {
      e.preventDefault();
      
      // Kembalikan ke 2 baris awal yang kosong
      journalBody.innerHTML = `
        <tr>
          <td><input type="text" class="journal-input" placeholder="DD/MM"></td>
          <td><input type="text" class="journal-input" placeholder="Nama akun debit"></td>
          <td><input type="text" class="journal-input"></td>
          <td><input type="number" class="journal-input text-right" placeholder="0"></td>
          <td><input type="number" class="journal-input text-right" placeholder="0"></td>
          <td class="text-center no-print"><button class="text-brick hover:text-brick/70 delete-row-btn"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td>
        </tr>
        <tr>
          <td><input type="text" class="journal-input" placeholder="DD/MM"></td>
          <td><input type="text" class="journal-input pl-6" placeholder="Nama akun kredit"></td>
          <td><input type="text" class="journal-input"></td>
          <td><input type="number" class="journal-input text-right" placeholder="0"></td>
          <td><input type="number" class="journal-input text-right" placeholder="0"></td>
          <td class="text-center no-print"><button class="text-brick hover:text-brick/70 delete-row-btn"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td>
        </tr>
      `;
      
      // Sembunyikan kotak validasi
      const validationBox = document.getElementById('validation-box');
      if(validationBox) validationBox.classList.add('hidden');
      
      updateTotals(); // Reset total ke 0
      if (window.lucide) lucide.createIcons();
    });
  }

  // Tombol Simpan ke Sheet (Simulasi dengan Toast)
  const saveBtn = document.querySelector('[data-action="save-sheet"]');
  if(saveBtn) {
     saveBtn.replaceWith(saveBtn.cloneNode(true));
     document.querySelector('[data-action="save-sheet"]').addEventListener('click', (e) => {
        e.preventDefault();
        toast("✓ Tersimpan ke Sheet!", "success");
     });
  }
}

function updateTotals() {
  let totalDebit = 0;
  let totalKredit = 0;
  
  const rows = document.querySelectorAll('#journal-body tr');
  rows.forEach(row => {
    const numInputs = row.querySelectorAll('input[type="number"]');
    if (numInputs.length >= 2) {
      totalDebit += parseNumber(numInputs[0].value);
      totalKredit += parseNumber(numInputs[1].value);
    }
  });

  // Tulis ke HTML
  document.getElementById('total-debit').textContent = formatRupiah(totalDebit);
  document.getElementById('total-kredit').textContent = formatRupiah(totalKredit);

  const statusEl = document.getElementById('balance-status');
  if (totalDebit === 0 && totalKredit === 0) {
    statusEl.textContent = '—';
    statusEl.className = 'text-center font-bold px-3 py-2 tracking-widest';
  } else if (totalDebit === totalKredit) {
    statusEl.innerHTML = '✓ SEIMBANG (Debit = Kredit)';
    statusEl.className = 'text-center font-bold px-3 py-2 tracking-widest text-sage';
  } else {
    statusEl.innerHTML = '✗ TIDAK SEIMBANG';
    statusEl.className = 'text-center font-bold px-3 py-2 tracking-widest text-brick';
  }
}

// Fungsi Memeriksa Jawaban dan Menampilkan Kotak Pesan
function handleCheckAnswer() {
  const m = modules[state.currentModule];
  const currentEx = m.exercises[currentExerciseIndex];
  const expectedAns = currentEx.answer;

  let userDebitAcc = "";
  let userKreditAcc = "";
  let userDebitNominal = 0;
  let userKreditNominal = 0;

  const rows = document.querySelectorAll('#journal-body tr');
  rows.forEach(row => {
    const textInputs = row.querySelectorAll('input[type="text"]');
    const numInputs = row.querySelectorAll('input[type="number"]');
    if(textInputs.length >= 3 && numInputs.length >= 2) {
      const accName = textInputs[1].value.trim();
      const deb = parseNumber(numInputs[0].value);
      const kre = parseNumber(numInputs[1].value);

      if (deb > 0) { userDebitAcc = accName; userDebitNominal = deb; }
      if (kre > 0) { userKreditAcc = accName; userKreditNominal = kre; }
    }
  });

  let errors = [];
  
  if (userDebitNominal !== expectedAns.debit.amount || userKreditNominal !== expectedAns.credit.amount) {
    errors.push(`Nominal belum tepat. Seharusnya Debit ${formatRupiah(expectedAns.debit.amount)} dan Kredit ${formatRupiah(expectedAns.credit.amount)}.`);
  }
  if (userDebitAcc.toLowerCase() !== expectedAns.debit.account.toLowerCase()) {
    errors.push(`Akun debit belum tepat. Seharusnya: <b>${expectedAns.debit.account}</b>.`);
  }
  if (userKreditAcc.toLowerCase() !== expectedAns.credit.account.toLowerCase()) {
    errors.push(`Akun kredit belum tepat. Seharusnya: <b>${expectedAns.credit.account}</b>.`);
  }

  const validationBox = document.getElementById('validation-box');
  validationBox.classList.remove('hidden');

  if (errors.length === 0 && userDebitNominal > 0) {
    // JIKA JAWABAN BENAR
    validationBox.innerHTML = `
      <div class="bg-sage/20 border-2 border-sage p-6 fade-in">
        <div class="flex items-center gap-2 text-sage font-display font-bold text-xl mb-3">
          <i data-lucide="check-circle" class="w-6 h-6"></i> Tepat Sekali!
        </div>
        <p class="text-navy mb-4">Jurnal penyesuaian yang Anda buat sudah benar dan seimbang.</p>
        <div class="bg-cream border border-sage/30 p-4 text-sm text-navy">
          <div class="font-bold flex items-center gap-2 mb-1"><i data-lucide="book-open" class="w-4 h-4 text-sage"></i> Penjelasan:</div>
          ${currentEx.explanation}
        </div>
      </div>
    `;
  } else {
    // JIKA JAWABAN SALAH
    validationBox.innerHTML = `
      <div class="bg-brick/10 border-2 border-brick/30 p-6 fade-in">
        <div class="flex items-center gap-2 text-brick font-display font-bold text-xl mb-3">
          <i data-lucide="alert-circle" class="w-6 h-6"></i> Belum Tepat, Coba Lagi
        </div>
        <div class="space-y-2 mb-4 text-navy">
          ${errors.map(err => `<div class="flex items-start gap-2"><i data-lucide="x" class="w-5 h-5 text-brick shrink-0"></i> <span>${err}</span></div>`).join('')}
        </div>
        <div class="bg-cream border border-navy/10 p-4 text-sm text-navy mt-4">
          <div class="font-bold flex items-center gap-2 mb-1 text-navy/70"><i data-lucide="book-open" class="w-4 h-4"></i> Penjelasan:</div>
          ${currentEx.explanation}
        </div>
      </div>
    `;
  }
  lucide.createIcons(); // Render ulang ikon di dalam pesan
}

async function initApp() {
  const activeSession = localStorage.getItem('activeSession');
  if (activeSession) {
    let db = JSON.parse(localStorage.getItem('adjustProDB')) || {};
    if (db[activeSession]) {
      state.student = db[activeSession].profile;
      state.completedCaseStudy = db[activeSession].progress.caseStudyDone;
      state.completedFinalProject = db[activeSession].progress.projectDone;
      state.assessmentSubmitted = db[activeSession].progress.assessmentDone;
      state.screen = 'studentHome';
    }
  }
  render();
}

document.addEventListener('DOMContentLoaded', initApp);
// === FUNGSI SIMULASI DATABASE ===
function saveStudentProgress() {
  if (!state.student) return;
  
  // 1. Ambil database dari browser (jika belum ada, buat objek kosong)
  let db = JSON.parse(localStorage.getItem('adjustProDB')) || {};
  
  // 2. Buat ID Unik (Contoh: "X AKL-01")
  const studentId = `${state.student.student_class}-${state.student.student_number}`;
  
  // 3. Simpan atau perbarui data siswa saat ini
  db[studentId] = {
    profile: state.student,
    progress: {
      caseStudyDone: state.completedCaseStudy,
      projectDone: state.completedFinalProject,
      assessmentDone: state.assessmentSubmitted
    },
    projectData: state.groupFormed ? {
      groupName: state.groupName,
      members: state.groupMembers
    } : null,
    // Ambil nilai guru yang sudah ada agar tidak tertimpa saat siswa login lagi
    teacherScore: db[studentId] ? db[studentId].teacherScore : null,
    teacherFeedback: db[studentId] ? db[studentId].teacherFeedback : ""
  };
  
  // 4. Kembalikan ke penyimpanan browser
  localStorage.setItem('adjustProDB', JSON.stringify(db));

  const GAS_URL = "";

  const payload = {
    id: studentId,
    nama: state.student.student_name,
    kelas: state.student.student_class,
    kasus: state.completedCaseStudy,
    proyek: state.completedFinalProject,
    assessment: state.assessmentSubmitted
  };

  fetch(GAS_URL, {
    method: 'POST',
    mode: 'no-cors', // Penting agar tidak kena block browser saat POST
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload)
  }).then(() => {
    console.log("Data tersinkronisasi ke Google Sheets!");
  }).catch(err => {
    console.error("Gagal sinkron ke Sheets:", err);
  });
}