// ============= GANTI FUNGSI INI DI js/components.js =============
function renderWelcome(config) {
  return `
    <div class="min-h-screen w-full flex flex-col">
      <!-- HERO -->
      <header class="relative bg-navy text-cream overflow-hidden">
        <div class="hero-ornament absolute inset-0 opacity-30"></div>
        <div class="relative max-w-6xl mx-auto px-6 py-12 md:py-20">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-12 h-12 bg-ochre flex items-center justify-center brutal-shadow-sm">
              <i data-lucide="calculator" class="w-6 h-6 text-navy"></i>
            </div>
            <span class="font-display font-bold text-xl">AdjustPro</span>
          </div>

          <div class="grid md:grid-cols-5 gap-8 items-center">
            <div class="md:col-span-3 slide-in">
              <div class="inline-block bg-ochre text-navy px-4 py-1.5 text-sm font-bold mb-6 brutal-shadow-sm">
                📚 ${config.platform_subtitle || defaultConfig.platform_subtitle}
              </div>
              <h1 class="font-display font-black text-5xl md:text-7xl leading-[0.95] mb-6">
                ${config.platform_title || defaultConfig.platform_title}
              </h1>
              <p class="text-xl md:text-2xl font-light text-cream/90 mb-2 font-display italic">
                "${config.tagline || defaultConfig.tagline}"
              </p>
              <div class="flex flex-wrap gap-3 mt-8">
                <div class="flex items-center gap-2 bg-navy-dark px-4 py-2 text-sm">
                  <i data-lucide="book-open" class="w-4 h-4 text-ochre"></i>
                  <span>3 Modul Interaktif</span>
                </div>
                <div class="flex items-center gap-2 bg-navy-dark px-4 py-2 text-sm">
                  <i data-lucide="file-check" class="w-4 h-4 text-ochre"></i>
                  <span>Studi Kasus</span>
                </div>
                <div class="flex items-center gap-2 bg-navy-dark px-4 py-2 text-sm">
                  <i data-lucide="award" class="w-4 h-4 text-ochre"></i>
                  <span>Assessment</span>
                </div>
              </div>
            </div>

            <!-- KARTU JURNAL YANG MIRING DIKEMBALIKAN DI SINI -->
            <div class="md:col-span-2 flex justify-center">
              <div class="relative">
                <div class="bg-cream text-navy p-8 brutal-shadow-ochre transform rotate-3">
                  <div class="font-display font-bold text-xs tracking-widest text-brick mb-2">JURNAL PENYESUAIAN</div>
                  <div class="border-t-2 border-b-2 border-navy py-3 my-3">
                    <div class="grid grid-cols-2 text-xs font-bold mb-2">
                      <span>AKUN</span><span class="text-right">NOMINAL</span>
                    </div>
                    <div class="grid grid-cols-2 text-sm">
                      <span>Beban Perlengkapan</span><span class="text-right">1.700.000</span>
                    </div>
                    <div class="grid grid-cols-2 text-sm text-ochre">
                      <span class="pl-4">Perlengkapan</span><span class="text-right">1.700.000</span>
                    </div>
                  </div>
                  <div class="text-xs text-center font-bold tracking-wider">✓ BALANCED</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      <!-- MODE SELECTION -->
      <section class="flex-1 max-w-6xl mx-auto px-6 py-16 w-full">
        <div class="text-center mb-12">
          <div class="inline-block bg-navy text-cream px-4 py-1 text-xs font-bold tracking-widest mb-4">— PILIH MODE —</div>
          <h2 class="font-display font-bold text-4xl md:text-5xl text-navy">Mulai Perjalanan Belajar</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-6 md:gap-8">
          <!-- STUDENT MODE -->
          <button data-action="go-student" class="group text-left bg-cream-dark border-4 border-navy p-8 brutal-shadow hover:transform hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_var(--navy)] transition-all">
            <div class="flex items-start justify-between mb-6">
              <div class="w-16 h-16 bg-sage flex items-center justify-center">
                <i data-lucide="graduation-cap" class="w-8 h-8 text-cream"></i>
              </div>
              <div class="pulse-dot w-3 h-3 bg-sage rounded-full"></div>
            </div>
            <h3 class="font-display font-black text-3xl mb-2 text-navy">Mode Siswa</h3>
            <p class="text-navy/80 mb-6">Akses modul pembelajaran, studi kasus, proyek akhir, dan asesmen.</p>
            <div class="flex items-center gap-2 font-bold text-navy group-hover:text-brick transition-colors">
              MASUK SEBAGAI SISWA
              <i data-lucide="arrow-right" class="w-5 h-5"></i>
            </div>
          </button>

          <!-- TEACHER MODE -->
          <button data-action="go-teacher" class="group text-left bg-navy border-4 border-navy p-8 brutal-shadow hover:transform hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_var(--ochre)] transition-all">
            <div class="flex items-start justify-between mb-6">
              <div class="w-16 h-16 bg-ochre flex items-center justify-center">
                <i data-lucide="lock" class="w-8 h-8 text-navy"></i>
              </div>
              <div class="text-cream/60 text-xs font-bold">🔒 TERKUNCI</div>
            </div>
            <h3 class="font-display font-black text-3xl mb-2 text-cream">Mode Guru</h3>
            <p class="text-cream/80 mb-6">Memerlukan kode akses. Hanya guru yang memiliki kode dapat masuk.</p>
            <div class="flex items-center gap-2 font-bold text-ochre group-hover:text-cream transition-colors">
              MASUK SEBAGAI GURU
              <i data-lucide="arrow-right" class="w-5 h-5"></i>
            </div>
          </button>
        </div>

        <div class="mt-16 grid md:grid-cols-3 gap-4 text-center">
          <div class="p-6 border-2 border-navy/20">
            <i data-lucide="lightbulb" class="w-8 h-8 mx-auto text-ochre mb-3"></i>
            <div class="font-display font-bold text-navy">Pembelajaran Interaktif</div>
          </div>
          <div class="p-6 border-2 border-navy/20">
            <i data-lucide="file-spreadsheet" class="w-8 h-8 mx-auto text-sage mb-3"></i>
            <div class="font-display font-bold text-navy">Jurnal Digital</div>
          </div>
          <div class="p-6 border-2 border-navy/20">
            <i data-lucide="printer" class="w-8 h-8 mx-auto text-brick mb-3"></i>
            <div class="font-display font-bold text-navy">Cetak Hasil Kerja</div>
          </div>
        </div>
      </section>

      <footer class="bg-navy text-cream/70 text-center py-6 text-sm">
        © AdjustPro Learning • Platform Pembelajaran Jurnal Penyesuaian
      </footer>
    </div>
  `;
}


// ============= GANTI FUNGSI INI JUGA DI js/components.js =============
function renderStudentLogin(config) {
  return `
    <div class="min-h-screen w-full flex items-center justify-center p-6">
      <div class="w-full max-w-md">
        <button data-action="back-welcome" class="flex items-center gap-2 text-navy font-bold mb-6 hover:text-brick">
          <i data-lucide="arrow-left" class="w-5 h-5"></i> Kembali
        </button>
        <div class="bg-cream-dark border-4 border-navy p-8 brutal-shadow">
          
          <!-- IKON DAN JUDUL DIKEMBALIKAN -->
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-sage flex items-center justify-center">
              <i data-lucide="user" class="w-6 h-6 text-cream"></i>
            </div>
            <div>
              <div class="text-xs font-bold tracking-widest text-sage">MODE SISWA</div>
              <h2 class="font-display font-black text-2xl text-navy">Identitas Siswa</h2>
            </div>
          </div>

          <form id="student-form" class="space-y-4">
            <div>
              <label for="s-name" class="block text-sm font-bold text-navy mb-1">Nama Lengkap</label>
              <input id="s-name" type="text" required class="w-full px-4 py-3 bg-cream border-2 border-navy focus:border-ochre focus:outline-none font-semibold">
            </div>
            
            <!-- INPUT KELAS DAN NO ABSEN DIKEMBALIKAN -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="s-class" class="block text-sm font-bold text-navy mb-1">Kelas</label>
                <input id="s-class" type="text" required placeholder="X AKL 1" class="w-full px-4 py-3 bg-cream border-2 border-navy focus:border-ochre focus:outline-none font-semibold">
              </div>
              <div>
                <label for="s-no" class="block text-sm font-bold text-navy mb-1">No Absen</label>
                <input id="s-no" type="text" required class="w-full px-4 py-3 bg-cream border-2 border-navy focus:border-ochre focus:outline-none font-semibold">
              </div>
            </div>

            <button type="submit" class="brutal-btn w-full bg-ochre text-navy font-bold py-4 text-lg mt-4">
              MULAI BELAJAR →
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
}
function renderTeacherLogin(config) {
  return `
    <div class="min-h-screen w-full flex items-center justify-center p-6">
      <div class="w-full max-w-md">
        <button data-action="back-welcome" class="flex items-center gap-2 text-navy font-bold mb-6 hover:text-brick">
          <i data-lucide="arrow-left" class="w-5 h-5"></i> Kembali
        </button>
        
        <div class="bg-navy border-4 border-navy p-8 brutal-shadow-ochre">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 bg-ochre flex items-center justify-center">
              <i data-lucide="lock" class="w-6 h-6 text-navy"></i>
            </div>
            <div>
              <div class="text-ochre text-xs font-bold tracking-widest mb-1 uppercase">MODE GURU</div>
              <h2 class="font-display font-white text-2xl text-cream leading-none">Kode Akses Diperlukan</h2>
            </div>
          </div>
          
          <p class="text-cream/70 text-sm mb-6 leading-relaxed">
            Masukkan kode rahasia untuk mengakses mode guru. Kode hanya diketahui oleh guru pengampu.
          </p>

          <form id="teacher-form" class="space-y-4">
            <div>
              <label class="block text-sm font-bold text-cream mb-2">Kode Akses</label>
              <input id="t-pass" type="password" required class="w-full px-4 py-3 bg-cream border-2 border-transparent focus:border-ochre focus:outline-none font-bold text-navy">
            </div>
            <button type="submit" class="brutal-btn w-full bg-ochre text-navy font-bold py-4 text-lg mt-2 transition-all">
              BUKA MODE GURU 🔓
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
}

// ============= GANTI FUNGSI INI DI js/components.js =============
function renderStudentHome(config) {
  // Mencegah error jika state.student kosong saat refresh
  const s = state.student || { student_name: "Siswa", student_class: "Kelas", student_number: "00" };
  
  return `
    <div class="min-h-screen w-full">
      <!-- TOP BAR -->
      <nav class="bg-navy text-cream sticky top-0 z-40">
        <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-ochre flex items-center justify-center">
              <i data-lucide="calculator" class="w-5 h-5 text-navy"></i>
            </div>
            <div>
              <div class="font-display font-bold">${config.platform_title || defaultConfig.platform_title}</div>
              <div class="text-xs text-cream/60">${config.platform_subtitle || defaultConfig.platform_subtitle}</div>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="text-right hidden sm:block">
              <div class="font-bold text-sm">${s.student_name}</div>
              <div class="text-xs text-cream/60">${s.student_class} • No. ${s.student_number}</div>
            </div>
            <div class="w-10 h-10 bg-sage flex items-center justify-center font-bold">
              ${s.student_name.charAt(0).toUpperCase()}
            </div>
            <button data-action="logout" class="text-cream/60 hover:text-cream" title="Keluar">
              <i data-lucide="log-out" class="w-5 h-5"></i>
            </button>
          </div>
        </div>
      </nav>

      <main class="max-w-6xl mx-auto px-6 py-10">
        <!-- GREETING -->
        <div class="mb-12">
          <div class="text-sm font-bold tracking-widest text-brick mb-2">HALO, SISWA!</div>
          <h1 class="font-display font-black text-4xl md:text-5xl text-navy mb-3">
            Selamat datang, <span class="text-ochre">${s.student_name.split(' ')[0]}</span> 👋
          </h1>
          <p class="text-lg text-navy/70">Pilih aktivitas di bawah ini untuk memulai pembelajaran Jurnal Penyesuaian.</p>
        </div>

        <!-- SECTION 01: MODULES -->
        <section class="mb-16">
          <div class="flex items-end justify-between mb-6 border-b-4 border-navy pb-3">
            <div>
              <div class="text-xs font-bold tracking-widest text-brick">SECTION 01</div>
              <h2 class="font-display font-black text-3xl text-navy">Modul Pembelajaran</h2>
            </div>
            <div class="text-sm text-navy/60 hidden md:block">${Object.keys(modules).length} modul tersedia</div>
          </div>

          <div class="space-y-4">
            ${Object.values(modules).map((m, i) => {
              const colorBg = m.color === 'ochre' ? 'bg-ochre' : m.color === 'sage' ? 'bg-sage' : 'bg-brick';
              const numBg = m.color === 'ochre' ? 'text-ochre' : m.color === 'sage' ? 'text-sage' : 'text-brick';
              const isCompleted = state.completedModules.has(m.id);
              const canAccess = m.id === 1 || state.completedModules.has(m.id - 1);
              
              return `
                <div class="module-card bg-cream-dark border-4 border-navy p-6 md:p-8 brutal-shadow-sm hover:brutal-shadow transition-all ${!canAccess ? 'opacity-60 pointer-events-none' : ''}">
                  <div class="grid md:grid-cols-12 gap-6 items-center">
                    <div class="md:col-span-1 flex md:block items-center gap-4">
                      <div class="font-display font-black text-6xl md:text-7xl leading-none ${numBg}">0${m.id}</div>
                      ${isCompleted ? `<div class="text-sm font-bold text-sage">✓ SELESAI</div>` : ''}
                    </div>
                    <div class="md:col-span-8">
                      <div class="flex items-center gap-2 mb-2">
                        <span class="${colorBg} text-cream text-xs font-bold px-2 py-1">MODUL ${m.id}</span>
                        <span class="text-xs text-navy/60 uppercase tracking-wider">${m.subtitle}</span>
                        ${!canAccess ? `<span class="text-xs font-bold text-brick">🔒 TERKUNCI</span>` : ''}
                      </div>
                      <h3 class="font-display font-bold text-2xl text-navy mb-2">${m.title}</h3>
                      <p class="text-navy/70 text-sm">${m.description}</p>
                      ${!canAccess ? `<p class="text-brick text-xs font-bold mt-2">Selesaikan Modul ${m.id - 1} terlebih dahulu</p>` : ''}
                    </div>
                    <div class="md:col-span-3 flex justify-start md:justify-end">
                      <button data-action="open-module" data-id="${m.id}" class="brutal-btn ${colorBg} text-cream font-bold px-6 py-3 flex items-center gap-2 ${!canAccess ? 'opacity-50 cursor-not-allowed' : ''}" ${!canAccess ? 'disabled' : ''}>
                        ${isCompleted ? '✓ Lihat Ulang' : 'Mulai Belajar'}
                        <i data-lucide="arrow-right" class="w-4 h-4 module-arrow"></i>
                      </button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- SECTION 02: ADVANCED ACTIVITIES -->
        <section class="mb-16">
          <div class="flex items-end justify-between mb-6 border-b-4 border-navy pb-3">
            <div>
              <div class="text-xs font-bold tracking-widest text-brick">SECTION 02</div>
              <h2 class="font-display font-black text-3xl text-navy">Aktivitas Lanjutan</h2>
            </div>
          </div>

          <div class="grid md:grid-cols-3 gap-6">
            <!-- STUDI KASUS -->
            <button data-action="open-case" class="group text-left bg-navy border-4 border-navy p-6 brutal-shadow-sm hover:brutal-shadow transition-all">
              <div class="w-12 h-12 bg-ochre flex items-center justify-center mb-4">
                <i data-lucide="briefcase" class="w-6 h-6 text-navy"></i>
              </div>
              <h3 class="font-display font-bold text-xl text-cream mb-2">Studi Kasus</h3>
              <p class="text-cream/80 text-sm mb-4">Analisis data penyesuaian dan buat jurnal lengkap untuk Salon Cantika Lestari.</p>
              <span class="text-cream font-bold text-sm flex items-center gap-1">Mulai <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
            </button>

            <!-- PROYEK AKHIR -->
            <button data-action="open-project" class="group text-left bg-brick border-4 border-navy p-6 brutal-shadow-sm hover:brutal-shadow transition-all ${!state.completedCaseStudy ? 'opacity-60 pointer-events-none' : ''}" ${!state.completedCaseStudy ? 'disabled' : ''}>
              <div class="w-12 h-12 bg-cream flex items-center justify-center mb-4">
                <i data-lucide="flag" class="w-6 h-6 text-brick"></i>
              </div>
              <h3 class="font-display font-bold text-xl text-cream mb-2">Proyek Akhir</h3>
              <p class="text-cream/80 text-sm mb-4">Buat laporan jurnal penyesuaian lengkap dengan 9 penyesuaian.</p>
              ${!state.completedCaseStudy ? `<span class="text-cream/50 font-bold text-sm flex items-center gap-1">🔒 Setelah Studi Kasus</span>` : `<span class="text-cream font-bold text-sm flex items-center gap-1">Mulai <i data-lucide="arrow-right" class="w-4 h-4"></i></span>`}
            </button>

            <!-- ASSESSMENT -->
            <button data-action="open-assessment" class="group text-left bg-sage border-4 border-navy p-6 brutal-shadow-sm hover:brutal-shadow transition-all ${!state.completedFinalProject ? 'opacity-60 pointer-events-none' : ''}" ${!state.completedFinalProject ? 'disabled' : ''}>
              <div class="w-12 h-12 bg-cream flex items-center justify-center mb-4">
                <i data-lucide="clipboard-check" class="w-6 h-6 text-sage"></i>
              </div>
              <h3 class="font-display font-bold text-xl text-cream mb-2">Assessment</h3>
              <p class="text-cream/80 text-sm mb-4">Uji pemahamanmu dengan 10 soal pilihan ganda dan 5 soal benar/salah.</p>
              ${!state.completedFinalProject ? `<span class="text-cream/50 font-bold text-sm flex items-center gap-1">🔒 Setelah Proyek</span>` : `<span class="text-cream font-bold text-sm flex items-center gap-1">Kerjakan <i data-lucide="arrow-right" class="w-4 h-4"></i></span>`}
            </button>
          </div>
        </section>
      </main>

      <footer class="bg-navy text-cream/70 text-center py-6 text-sm">
        © AdjustPro Learning • ${s.student_name}
      </footer>
    </div>
  `;
}

// INI ADALAH FUNGSI YANG TERPOTONG DI KODE ANDA SEBELUMNYA. SAYA SUDAH MENUTUP TAGNYA.
// ============= GANTI FUNGSI renderModule DAN TAMBAHKAN FUNGSI TAB DI BAWAHNYA =============

function renderModule(config) {
  const m = modules[state.currentModule];
  if (!m) return '';
  const tab = state.currentTab || 'objective'; // Default ke tab objective
  const isM3 = m.id === 3;

  const colorBg = m.color === 'ochre' ? 'bg-ochre' : m.color === 'sage' ? 'bg-sage' : 'bg-brick';
  const colorText = m.color === 'ochre' ? 'text-ochre' : m.color === 'sage' ? 'text-sage' : 'text-brick';

  const tabs = [
    { id: 'objective', label: 'Tujuan', icon: 'target' },
    { id: 'material', label: 'Materi', icon: 'book' },
    { id: 'practice', label: 'Langkah Praktik', icon: 'list-ordered' },
    { id: 'tips', label: 'Tips & Trik', icon: 'lightbulb' },
    { id: 'journal', label: 'Jurnal & Latihan', icon: 'file-spreadsheet', disabled: false }
  ];

  return `
    <div class="min-h-screen w-full">
      <nav class="bg-navy text-cream sticky top-0 z-40 no-print">
        <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button data-action="back-home" class="flex items-center gap-2 font-bold hover:text-ochre">
            <i data-lucide="arrow-left" class="w-5 h-5"></i>
            <span class="hidden sm:inline">Kembali</span>
          </button>
          <div class="text-center">
            <div class="text-xs text-cream/60">MODUL ${m.id}</div>
            <div class="font-display font-bold text-sm">${m.title}</div>
          </div>
          <div class="w-10"></div>
        </div>
      </nav>

      <main class="max-w-6xl mx-auto px-6 py-8">
        <!-- MODULE HEADER -->
        <div class="mb-8 no-print">
          <div class="flex items-start gap-6">
            <div class="w-20 h-20 ${colorBg} flex items-center justify-center flex-shrink-0 brutal-shadow-sm">
              <i data-lucide="${m.icon}" class="w-10 h-10 text-cream"></i>
            </div>
            <div class="flex-1">
              <div class="text-xs font-bold tracking-widest ${colorText} mb-1">MODUL ${m.id} • ${m.subtitle}</div>
              <h1 class="font-display font-black text-3xl md:text-4xl text-navy">${m.title}</h1>
              <p class="text-navy/70 mt-2">${m.description}</p>
            </div>
          </div>
        </div>

        <!-- TABS NAVIGATION -->
        <div class="border-b-4 border-navy mb-8 overflow-x-auto no-print">
          <div class="flex gap-1 min-w-max">
            ${tabs.map(t => `
              <button data-action="set-tab" data-tab="${t.id}" class="px-5 py-3 font-bold text-sm border-2 border-b-0 border-navy flex items-center gap-2 cursor-pointer transition-all ${tab === t.id ? 'tab-active' : 'bg-cream-dark text-navy hover:bg-cream'}">
                <i data-lucide="${t.icon}" class="w-4 h-4"></i>
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- TAB CONTENT -->
        <div class="fade-in">
          ${tab === 'objective' ? renderObjectiveTab(m) : ''}
          ${tab === 'material' ? renderMaterialTab(m) : ''}
          ${tab === 'practice' ? renderPracticeTab(m) : ''}
          ${tab === 'tips' ? renderTipsTab(m) : ''}
          ${tab === 'journal' ? renderJournalTab(m, isM3) : ''}
        </div>

        <!-- TOMBOL SELESAI (Hanya muncul di tab Jurnal) -->
        ${tab === 'journal' ? `
          <div class="mt-20 pt-8 flex gap-3 justify-center no-print">
            <button data-action="complete-module" class="brutal-btn bg-sage text-cream font-bold px-8 py-4 text-lg flex items-center gap-2 hover:bg-sage/90 active:bg-sage/80">
              <i data-lucide="check-circle" class="w-5 h-5"></i> Tandai Selesai & Lanjut
            </button>
          </div>
        ` : ''}
      </main>
    </div>
  `;
}

// ============= FUNGSI-FUNGSI ISI TAB =============

function renderObjectiveTab(m) {
  return `
    <div class="bg-cream-dark border-4 border-navy p-8 brutal-shadow-sm">
      <div class="flex items-center gap-3 mb-6">
        <i data-lucide="target" class="w-7 h-7 text-brick"></i>
        <h2 class="font-display font-black text-2xl text-navy">Tujuan Pembelajaran</h2>
      </div>
      <p class="text-navy/70 mb-6">Setelah mempelajari modul ini, diharapkan:</p>
      <ol class="space-y-4">
        ${m.objectives.map((o, i) => `
          <li class="flex gap-4 items-start">
            <div class="w-8 h-8 bg-navy text-cream font-bold flex items-center justify-center flex-shrink-0 brutal-shadow-sm">${i + 1}</div>
            <p class="text-navy pt-1">${o}</p>
          </li>
        `).join('')}
      </ol>
    </div>
  `;
}

function renderMaterialTab(m) {
  return `
    <div class="space-y-6">
      ${m.material.sections.map((s, i) => `
        <div class="bg-cream-dark border-4 border-navy p-8 brutal-shadow-sm">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-8 h-8 bg-ochre text-navy font-bold flex items-center justify-center text-sm">${String(i + 1).padStart(2, '0')}</div>
            <h3 class="font-display font-bold text-xl text-navy">${s.heading}</h3>
          </div>
          <div class="text-navy/90 leading-relaxed whitespace-pre-line">${s.content}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderPracticeTab(m) {
  return `
    <div class="bg-cream-dark border-4 border-navy p-8 brutal-shadow-sm">
      <div class="flex items-center gap-3 mb-6">
        <i data-lucide="list-ordered" class="w-7 h-7 text-sage"></i>
        <h2 class="font-display font-black text-2xl text-navy">Langkah-Langkah Praktik</h2>
      </div>
      <p class="text-navy/70 mb-6">Ikuti langkah berikut untuk mengerjakan jurnal penyesuaian menggunakan aplikasi ini:</p>
      <ol class="space-y-3">
        ${m.practice.map((p, i) => `
          <li class="flex gap-4 items-start p-4 bg-cream border-2 border-navy/20">
            <div class="w-10 h-10 bg-sage text-cream font-display font-bold flex items-center justify-center flex-shrink-0">${i + 1}</div>
            <p class="text-navy pt-2">${p}</p>
          </li>
        `).join('')}
      </ol>
    </div>
  `;
}

function renderTipsTab(m) {
  return `
    <div class="bg-cream-dark border-4 border-navy p-8 brutal-shadow-sm">
      <div class="flex items-center gap-3 mb-6">
        <i data-lucide="lightbulb" class="w-7 h-7 text-ochre"></i>
        <h2 class="font-display font-black text-2xl text-navy">Tips & Trik</h2>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        ${m.tips.map((t, i) => `
          <div class="bg-cream border-2 border-navy p-5 relative">
            <div class="absolute -top-3 -left-3 w-8 h-8 bg-ochre text-navy font-bold flex items-center justify-center brutal-shadow-sm">💡</div>
            <p class="text-navy text-sm leading-relaxed pl-2">${t}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ============= GANTI SELURUH FUNGSI INI DI js/components.js =============
function renderJournalTab(m, isM3) {
  // Ambil state currentExerciseIndex, jika undefined set ke 0
  const qIndex = typeof currentExerciseIndex !== 'undefined' ? currentExerciseIndex : 0;
  
  return `
    <div class="space-y-6">
      <!-- EXERCISE BOX -->
      <div class="bg-navy text-cream p-8 border-4 border-navy brutal-shadow-sm no-print">
        <div class="flex items-center gap-3 mb-4">
          <i data-lucide="clipboard-list" class="w-7 h-7 text-ochre"></i>
          <h2 class="font-display font-black text-2xl">Latihan Soal</h2>
        </div>
        <div class="mb-4">
          <p class="text-cream/80 text-sm mb-3">Pilih salah satu soal latihan (${m.exercises.length} soal tersedia):</p>
          <div class="grid grid-cols-2 md:grid-cols-${Math.min(m.exercises.length, 4)} gap-2">
            ${m.exercises.map((ex, idx) => `
              <button data-action="select-exercise" data-idx="${idx}" class="p-3 text-center font-bold border-2 transition-all ${qIndex === idx ? 'bg-ochre text-navy border-ochre' : 'border-cream hover:bg-cream/10'}">
                Soal ${idx + 1}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="bg-navy-dark p-4 border-l-4 border-ochre mt-4">
          <p class="leading-relaxed text-cream mb-4">${m.exercises[qIndex].question}</p>
          <div class="mt-4 flex gap-2">
            ${qIndex > 0 ? `<button data-action="prev-exercise" class="text-ochre text-sm font-bold flex items-center gap-1">← Soal Sebelumnya</button>` : ''}
            ${qIndex < m.exercises.length - 1 ? `<button data-action="next-exercise" class="text-ochre text-sm font-bold flex items-center gap-1">Soal Berikutnya →</button>` : ''}
          </div>
        </div>
        <p class="text-cream/70 text-sm mt-4">✏️ Kerjakan di kolom jurnal di bawah, kemudian klik "Cek Jawaban".</p>
      </div>

      ${isM3 ? `
        <!-- METODE PENCATATAN (Khusus Modul 3) -->
        <div class="bg-cream-dark border-4 border-navy p-6 no-print">
          <div class="flex items-center gap-3 mb-4">
            <i data-lucide="git-compare" class="w-6 h-6 text-brick"></i>
            <h3 class="font-display font-bold text-lg text-navy">Pilih Metode Pencatatan</h3>
          </div>
          <div class="grid md:grid-cols-2 gap-3">
            <button data-action="set-method" data-method="laba-rugi" class="p-4 border-2 ${state.method === 'laba-rugi' ? 'bg-brick text-cream border-navy' : 'bg-cream text-navy border-navy/30 hover:border-navy'} text-left font-bold">
              <div class="text-xs mb-1 opacity-70">PENDEKATAN</div>
              <div class="font-display text-lg">Laba Rugi</div>
              <div class="text-xs mt-1 font-normal opacity-80">Awal dicatat sebagai Beban/Pendapatan</div>
            </button>
            <button data-action="set-method" data-method="neraca" class="p-4 border-2 ${state.method === 'neraca' ? 'bg-brick text-cream border-navy' : 'bg-cream text-navy border-navy/30 hover:border-navy'} text-left font-bold">
              <div class="text-xs mb-1 opacity-70">PENDEKATAN</div>
              <div class="font-display text-lg">Neraca</div>
              <div class="text-xs mt-1 font-normal opacity-80">Awal dicatat sebagai Harta/Utang</div>
            </button>
          </div>
        </div>
      ` : ''}

      <!-- JOURNAL TABLE AREA -->
      <div class="bg-cream-dark border-4 border-navy p-6 print-area">
        <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h3 class="font-display font-black text-2xl text-navy">Jurnal Penyesuaian</h3>
            <div class="text-xs text-navy/70 mt-1">
              Nama: ${state.student ? state.student.student_name : 'Siswa'} | Kelas: ${state.student ? state.student.student_class : 'X'} | No: ${state.student ? state.student.student_number : '00'}
              ${isM3 ? ` | Metode: ${state.method === 'laba-rugi' ? 'Laba Rugi' : 'Neraca'}` : ''}
            </div>
          </div>
          <div class="flex gap-2 no-print">
            <button data-action="add-row" class="brutal-btn bg-sage text-cream font-bold px-4 py-2 text-sm flex items-center gap-2">
              <i data-lucide="plus" class="w-4 h-4"></i> Tambah Baris
            </button>
            <button data-action="check-answer" class="brutal-btn bg-ochre text-navy font-bold px-4 py-2 text-sm flex items-center gap-2">
              <i data-lucide="check-circle" class="w-4 h-4"></i> Cek Jawaban
            </button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="journal-table">
            <thead>
              <tr>
                <th class="w-28">TANGGAL</th>
                <th class="text-left">NAMA AKUN / KETERANGAN</th>
                <th class="w-16">REF</th>
                <th class="w-40">DEBIT (RP)</th>
                <th class="w-40">KREDIT (RP)</th>
                <th class="w-12 no-print"></th>
              </tr>
            </thead>
            <tbody id="journal-body">
              <!-- Baris Input Default -->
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
            </tbody>
            <tfoot>
              <!-- Footer Total -->
              <tr class="bg-ochre">
                <td colspan="3" class="text-right font-display font-black text-navy px-4 py-3 uppercase text-sm">TOTAL</td>
                <td class="px-3 py-3 font-bold text-navy text-right" id="total-debit">Rp 0</td>
                <td class="px-3 py-3 font-bold text-navy text-right" id="total-kredit">Rp 0</td>
                <td class="bg-ochre no-print"></td>
              </tr>
              <!-- Footer Status Keseimbangan -->
              <tr class="bg-navy text-cream">
                <td colspan="3" class="text-right font-display font-bold px-4 py-2 uppercase text-xs">STATUS KESEIMBANGAN</td>
                <td colspan="2" class="text-center font-bold px-3 py-2 tracking-widest" id="balance-status">—</td>
                <td class="bg-navy no-print"></td>
              </tr>
            </tfoot>
          </table>
        </div>

        <!-- KOTAK VALIDASI HASIL CEK JAWABAN -->
        <div id="validation-box" class="mt-6 hidden"></div>

        <!-- TOMBOL AKSI BAWAH TABEL -->
        <div class="mt-4 flex gap-2 no-print">
          <button onclick="window.print()" class="brutal-btn bg-navy text-cream font-bold px-4 py-2 text-sm flex items-center gap-2">
            <i data-lucide="printer" class="w-4 h-4"></i> Cetak Hasil
          </button>
          <button data-action="reset-journal" class="brutal-btn bg-cream text-navy border-2 border-navy font-bold px-4 py-2 text-sm flex items-center gap-2">
            <i data-lucide="refresh-cw" class="w-4 h-4"></i> Reset
          </button>
        </div>
      </div>
    </div>
  `;
}

// ============= TAMBAHKAN FUNGSI INI DI PALING BAWAH js/components.js =============

function renderCaseStudy(config) {
  // Gunakan Kasus 1 sebagai default jika belum ada yang dipilih
  const currentCaseId = state.currentCase || 1;
  const caseData = caseStudies.find(c => c.id === currentCaseId);

  return `
    <div class="min-h-screen w-full">
      <nav class="bg-navy text-cream sticky top-0 z-40 no-print">
        <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button data-action="back-home" class="flex items-center gap-2 font-bold hover:text-ochre">
            <i data-lucide="arrow-left" class="w-5 h-5"></i>
            <span class="hidden sm:inline">Kembali</span>
          </button>
        </div>
      </nav>

      <main class="max-w-6xl mx-auto px-6 py-8">
        <!-- HEADER -->
        <div class="mb-6">
          <div class="text-brick text-sm font-bold tracking-widest mb-1 uppercase">STUDI KASUS</div>
          <h1 class="font-display font-black text-4xl md:text-5xl text-navy mb-4">${caseData.title}</h1>
          <p class="text-navy/80 text-lg leading-relaxed">${caseData.context}</p>
        </div>

        <!-- PILIHAN KASUS -->
        <div class="border-4 border-navy bg-cream p-6 mb-6 brutal-shadow-sm no-print">
          <div class="text-xs font-bold tracking-widest text-navy mb-4">— PILIH STUDI KASUS —</div>
          <div class="flex flex-col md:flex-row gap-0 border-2 border-navy">
            <button data-action="switch-case" data-case="1" class="flex-1 p-4 font-bold transition-all ${currentCaseId === 1 ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-navy/10'}">
              Kasus 1: Salon
            </button>
            <button data-action="switch-case" data-case="2" class="flex-1 p-4 font-bold transition-all ${currentCaseId === 2 ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-navy/10'} border-t-2 md:border-t-0 md:border-l-2 border-navy">
              Kasus 2: Bengkel
            </button>
          </div>
        </div>

        <!-- BUKTI TRANSAKSI (Khusus Kasus 2) -->
        ${currentCaseId === 2 ? `
          <div class="border-4 border-ochre bg-cream p-6 mb-6 no-print">
            <div class="flex items-center gap-2 text-ochre font-bold mb-4 uppercase text-sm tracking-widest">
              <i data-lucide="file-text" class="w-5 h-5"></i> Bukti Transaksi Tersedia
            </div>
            <p class="text-navy/80 text-sm mb-4">Klik tombol di bawah untuk membuka arsip kumpulan seluruh bukti transaksi yang diperlukan:</p>
            <button data-action="toggle-docs" class="bg-ochre text-navy font-black px-6 py-4 flex items-center gap-3 brutal-btn hover:bg-navy hover:text-cream transition-colors">
              <i data-lucide="folder-open" class="w-6 h-6"></i> BUKA ARSIP BUKTI TRANSAKSI (9 DOKUMEN)
            </button>
          </div>
        ` : ''}

        <!-- DATA PENYESUAIAN -->
        <div class="bg-navy text-cream p-6 md:p-8 border-4 border-navy mb-6 brutal-shadow-sm">
          <div class="flex items-center gap-2 text-ochre font-bold mb-4 uppercase text-sm tracking-widest">
            <i data-lucide="clipboard-list" class="w-5 h-5"></i> Data Penyesuaian:
          </div>
          <ol class="space-y-3 pl-4">
            ${caseData.items.map((item, i) => `
              <li class="text-cream/90 leading-relaxed flex items-start gap-3">
                <span class="text-ochre font-bold">${i + 1}.</span> <span>${item}</span>
              </li>
            `).join('')}
          </ol>
        </div>

        <!-- TABEL JURNAL STUDI KASUS -->
        <div class="bg-cream-dark border-4 border-navy p-6 print-area">
          <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
            <h3 class="font-display font-black text-2xl text-navy">Jurnal Penyesuaian - ${caseData.title}</h3>
            <div class="flex gap-2 no-print">
              <button data-action="add-row" class="brutal-btn bg-sage text-cream font-bold px-4 py-2 text-sm flex items-center gap-2">
                <i data-lucide="plus" class="w-4 h-4"></i> Baris
              </button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="journal-table">
              <thead>
                <tr>
                  <th class="w-28">TANGGAL</th>
                  <th class="text-left">NAMA AKUN / KETERANGAN</th>
                  <th class="w-16">REF</th>
                  <th class="w-40">DEBIT (RP)</th>
                  <th class="w-40">KREDIT (RP)</th>
                  <th class="w-12 no-print"></th>
                </tr>
              </thead>
              <tbody id="journal-body">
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
              </tbody>
              <tfoot>
                <tr class="bg-ochre">
                  <td colspan="3" class="text-right font-display font-black text-navy px-4 py-3 uppercase text-sm">TOTAL</td>
                  <td class="px-3 py-3 font-bold text-navy text-right" id="total-debit">Rp 0</td>
                  <td class="px-3 py-3 font-bold text-navy text-right" id="total-kredit">Rp 0</td>
                  <td class="bg-ochre no-print"></td>
                </tr>
                <tr class="bg-navy text-cream">
                  <td colspan="3" class="text-right font-display font-bold px-4 py-2 uppercase text-xs">STATUS</td>
                  <td colspan="2" class="text-center font-bold px-3 py-2 tracking-widest" id="balance-status">—</td>
                  <td class="bg-navy no-print"></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="mt-6 flex flex-wrap gap-2 no-print">
            <button onclick="window.print()" class="brutal-btn bg-navy text-cream font-bold px-6 py-3 text-sm flex items-center gap-2">
              <i data-lucide="printer" class="w-4 h-4"></i> Cetak
            </button>
            <button data-action="complete-casestudy" class="brutal-btn bg-brick text-cream font-bold px-6 py-3 text-sm flex items-center gap-2 ml-auto">
              <i data-lucide="check-circle" class="w-4 h-4"></i> Selesai → Lanjut Proyek
            </button>
          </div>
        </div>
      </main>
      <!-- MODAL BUKTI TRANSAKSI (Hanya muncul jika tombol diklik) -->
      ${state.showDocsModal ? `
        <div class="fixed inset-0 bg-navy/90 z-50 flex items-center justify-center p-4 md:p-8 overflow-hidden fade-in no-print">
            <div class="bg-cream border-4 border-navy w-full max-w-4xl h-full flex flex-col brutal-shadow">
                
                <!-- Header Modal -->
                <div class="flex justify-between items-center bg-navy text-cream p-4 shrink-0">
                    <h3 class="font-display font-bold text-xl flex items-center gap-2">
                        <i data-lucide="folder-open" class="w-6 h-6 text-ochre"></i> Arsip Bukti Transaksi - Bengkel Motor Raya Plus
                    </h3>
                    <button data-action="toggle-docs" class="hover:text-brick transition-colors bg-cream/10 p-1 rounded">
                        <i data-lucide="x" class="w-6 h-6"></i>
                    </button>
                </div>
                
<!-- Area Scroll Dokumen -->
                <div class="p-6 overflow-y-auto space-y-8 flex-1 bg-cream-dark scroll-smooth-custom">
                    <div class="bg-sage/20 border-l-4 border-sage p-4 text-navy font-bold text-sm">
                        💡 Petunjuk: Gulir (scroll) layar ini ke bawah untuk melihat ke-9 dokumen. Anda bisa membiarkan jendela ini terbuka sambil mencatat di jurnal.
                    </div>
                    
                    ${[
                        { title: "Kuitansi Sewa Bengkel", file: "dokumen-1.png" },
                        { title: "Invoice Perlengkapan (Supplies)", file: "dokumen-2.png" },
                        { title: "Polis Asuransi Kendaraan", file: "dokumen-3.png" },
                        { title: "Nota Perhitungan Gaji", file: "dokumen-4.png" },
                        { title: "Invoice Layanan Jasa", file: "dokumen-5.png" },
                        { title: "Laporan Aging Piutang", file: "dokumen-6.png" },
                        { title: "Slip Jasa Diterima di Muka", file: "dokumen-7.png" },
                        { title: "Daftar Aset Tetap", file: "dokumen-8.png" },
                        { title: "Rekening Koran Bank", file: "dokumen-9.png" }
                    ].map((doc, idx) => `
                        <div class="bg-cream border-4 border-navy brutal-shadow-sm">
                            <div class="bg-navy text-cream text-xs font-bold px-4 py-3 uppercase tracking-widest flex items-center gap-2 border-b-4 border-navy">
                                <span class="bg-ochre text-navy px-2 py-1 rounded-sm font-black">DOKUMEN ${idx + 1}</span> ${doc.title}
                            </div>
                            
                            <!-- TEMPAT GAMBAR DOKUMEN -->
                            <div class="bg-white p-6 flex flex-col items-center justify-center min-h-[100px]">
                                <!-- Tag img ini yang akan memanggil gambar secara otomatis -->
                                <img src="img/${doc.file}" alt="${doc.title}" class="max-w-full h-auto border-2 border-navy shadow-md">
                            </div>
                        </div>
                    `).join('')}
                    
                </div>
                
                <!-- Footer Modal -->
                <div class="bg-cream border-t-4 border-navy p-4 shrink-0 flex justify-end">
                    <button data-action="toggle-docs" class="bg-brick text-cream px-8 py-3 font-bold brutal-btn flex items-center gap-2">
                        <i data-lucide="check-circle" class="w-5 h-5"></i> Tutup Arsip
                    </button>
                </div>
            </div>
        </div>
      ` : ''}
    </div>
  `;
}

// Tambahkan di js/components.js
function renderFinalProject(config) {
  const s = state.student || { student_name: "Siswa" };
  
  // STEP 1: JIKA KELOMPOK BELUM DIBENTUK (Tampilan Form)
  if (!state.groupFormed) {
    return `
      <div class="min-h-screen w-full">
        <nav class="bg-navy text-cream p-4 no-print flex justify-between items-center px-8">
          <button data-action="back-home" class="flex items-center gap-2 font-bold hover:text-ochre transition-colors">
            <i data-lucide="arrow-left" class="w-5 h-5"></i> Kembali
          </button>
        </nav>
        <main class="max-w-6xl mx-auto px-6 py-8">
          <div class="mb-8">
            <div class="text-brick text-sm font-bold tracking-widest uppercase mb-1">PROYEK AKHIR BERKELOMPOK</div>
            <h1 class="font-display font-black text-5xl text-navy mb-2">${finalProjectData.title}</h1>
            <p class="text-navy/80 text-lg">${finalProjectData.context}</p>
          </div>

          <div class="bg-sage border-4 border-navy p-8 brutal-shadow">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-navy flex items-center justify-center">
                <i data-lucide="users" class="w-8 h-8 text-cream"></i>
              </div>
              <h2 class="font-display font-black text-3xl text-navy">Langkah 1: Bentuk Kelompok</h2>
            </div>
            
            <p class="text-navy font-medium mb-6">Kelompok terdiri dari 3-4 siswa dengan pembagian peran yang jelas. Silakan isi data kelompok di bawah.</p>
            
            <div class="space-y-6">
              <div>
                <label class="block font-bold text-navy mb-2 uppercase text-sm">Nama Kelompok</label>
                <input type="text" id="group-name-input" class="w-full p-4 border-2 border-navy bg-cream focus:outline-none focus:ring-2 focus:ring-ochre" placeholder="Contoh: Kelompok A, Tim Bengkel Jaya, dll" value="${state.groupName || ''}">
              </div>
              
              <div>
                <label class="block font-bold text-navy mb-2 uppercase text-sm">Anggota Kelompok (Tambahkan 2-3 orang lagi)</label>
                <div id="member-list-container" class="space-y-3">
                  ${state.groupMembers.map((member, index) => `
                    <div class="flex gap-2 items-center">
                      <input type="text" class="flex-1 p-3 border-2 border-navy bg-cream font-bold member-name-input" 
                             data-index="${index}" value="${member.name}" placeholder="Nama Anggota ${index + 1}">
                      <select class="p-3 border-2 border-navy bg-cream font-bold text-navy member-role-input" data-index="${index}">
                        <option ${member.role.includes('Koordinator') ? 'selected' : ''}>👤 Koordinator</option>
                        <option ${member.role.includes('Analis') ? 'selected' : ''}>🧑‍💻 Analis Data</option>
                        <option ${member.role.includes('Jurnal') ? 'selected' : ''}>📝 Jurnal Keeper</option>
                        <option ${member.role.includes('Presenter') ? 'selected' : ''}>🎤 Presenter</option>
                      </select>
                      ${index > 0 ? `
                        <button data-action="remove-member" data-index="${index}" class="p-3 bg-cream border-2 border-navy text-brick hover:bg-brick hover:text-cream transition-all">
                          <i data-lucide="trash-2" class="w-5 h-5"></i>
                        </button>
                      ` : '<div class="w-11"></div>'}
                    </div>
                  `).join('')}
                </div>
              </div>
              
              <button data-action="add-member" class="bg-cream border-2 border-navy px-4 py-2 font-bold text-sm hover:bg-navy hover:text-cream transition-all">+ Tambah Anggota (Max 4)</button>
              
              <button data-action="form-group" class="w-full mt-6 bg-cream border-4 border-navy p-4 font-display font-bold text-2xl flex items-center justify-center gap-3 brutal-btn hover:bg-ochre transition-all">
                <i data-lucide="check-square" class="w-6 h-6"></i> Bentuk Kelompok & Mulai Proyek
              </button>
            </div>
          </div>
        </main>
      </div>
    `;
  }

  // STEP 2: TAMPILAN SETELAH KELOMPOK DIBENTUK (Ringkasan, Data, dan Tabel Jurnal)
  return `
    <div class="min-h-screen w-full">
      <nav class="bg-navy text-cream p-4 no-print flex justify-between items-center px-8">
        <button data-action="back-home" class="flex items-center gap-2 font-bold hover:text-ochre">
          <i data-lucide="arrow-left" class="w-5 h-5"></i> Kembali
        </button>
        <div class="font-display font-bold">Proyek Akhir (${state.groupName})</div>
      </nav>

      <main class="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <div class="mb-4">
          <h1 class="font-display font-black text-5xl text-navy mb-2">${finalProjectData.title}</h1>
          <p class="text-navy/80 text-lg">${finalProjectData.context}</p>
        </div>

        <!-- 1. RINGKASAN KELOMPOK AKTIF -->
        <div class="bg-sage border-4 border-navy p-8 brutal-shadow relative">
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 bg-ochre flex items-center justify-center border-4 border-navy">
                <i data-lucide="trophy" class="w-10 h-10 text-navy"></i>
              </div>
              <div>
                <div class="text-xs font-black uppercase tracking-widest text-navy/70">KELOMPOK AKTIF</div>
                <h2 class="font-display font-black text-4xl text-navy uppercase">${state.groupName}</h2>
              </div>
            </div>
            <button data-action="edit-group" class="bg-cream border-2 border-navy px-6 py-2 font-bold hover:bg-navy hover:text-cream transition-all">Ubah</button>
          </div>

          <div class="border-2 border-cream p-6 space-y-4">
            <div class="text-xs font-black uppercase tracking-widest text-cream mb-2">ANGGOTA & PERAN</div>
            ${state.groupMembers.map((m, i) => `
              <div class="flex justify-between items-center border-b border-cream/20 pb-2">
                <div>
                  <div class="font-black text-xl text-navy">${m.name}</div>
                  <div class="text-sm font-bold text-navy/70 uppercase">${m.role}</div>
                </div>
                ${i === 0 ? '<span class="bg-navy text-cream px-3 py-1 text-xs font-black tracking-widest">ANDA</span>' : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 2. DATA LENGKAP ANALISIS -->
        <div class="bg-brick border-4 border-navy p-8 brutal-shadow">
           <div class="flex items-center gap-3 text-cream font-black mb-6 uppercase tracking-widest text-xl">
              <i data-lucide="folder-open" class="w-8 h-8"></i> DATA LENGKAP UNTUK DIANALISIS (9 PENYESUAIAN):
           </div>
           <div class="space-y-3">
              ${finalProjectData.requirements.map(req => `
                <div class="bg-navy/10 p-3 border-l-4 border-cream text-cream font-bold leading-relaxed">
                  ${req}
                </div>
              `).join('')}
           </div>
        </div>

        <!-- 3. JURNAL PENYESUAIAN LENGKAP -->
        <div class="bg-cream-dark border-4 border-navy p-8 brutal-shadow">
          <div class="flex justify-between items-center mb-6">
            <div>
              <h3 class="font-display font-black text-4xl text-navy">Jurnal Penyesuaian Lengkap</h3>
              <p class="text-sm text-navy/60 font-bold uppercase mt-1">Kelompok: ${state.groupName} | ${s.student_name} | No: ${s.student_number}</p>
            </div>
            <button data-action="add-row" class="bg-sage text-cream px-8 py-3 border-4 border-navy font-black text-xl brutal-btn">+ Baris</button>
          </div>
          
          <table class="journal-table w-full mb-8">
            <thead>
              <tr class="bg-navy text-cream uppercase text-xs">
                <th class="p-3 border-2 border-navy">TANGGAL</th>
                <th class="p-3 border-2 border-navy text-left">NAMA AKUN / KETERANGAN</th>
                <th class="p-3 border-2 border-navy">REF</th>
                <th class="p-3 border-2 border-navy text-right">DEBIT (RP)</th>
                <th class="p-3 border-2 border-navy text-right">KREDIT (RP)</th>
                <th class="w-12 no-print border-2 border-navy"></th>
              </tr>
            </thead>
            <tbody id="journal-body">
              <tr>
                <td><input type="text" class="journal-input" placeholder="DD/MM"></td>
                <td><input type="text" class="journal-input" placeholder="Nama akun"></td>
                <td><input type="text" class="journal-input"></td>
                <td><input type="number" class="journal-input text-right" placeholder="0"></td>
                <td><input type="number" class="journal-input text-right" placeholder="0"></td>
                <td class="text-center no-print"><button class="delete-row-btn text-brick"><i data-lucide="trash-2" class="w-5 h-5"></i></button></td>
              </tr>
            </tbody>
            <tfoot>
              <tr class="bg-ochre font-black text-navy text-xl">
                <td colspan="3" class="text-right p-4">TOTAL</td>
                <td id="total-debit" class="text-right p-4 tracking-tighter">Rp 0</td>
                <td id="total-kredit" class="text-right p-4 tracking-tighter">Rp 0</td>
                <td class="bg-ochre no-print"></td>
              </tr>
              <tr class="bg-navy text-cream font-black">
                <td colspan="3" class="text-right p-3 text-xs tracking-widest uppercase">STATUS</td>
                <td colspan="2" id="balance-status" class="text-center p-3 text-2xl tracking-widest italic">—</td>
                <td class="bg-navy no-print"></td>
              </tr>
            </tfoot>
          </table>

          <div class="flex flex-wrap gap-4 no-print">
            <button onclick="window.print()" class="bg-navy text-cream px-8 py-4 font-black flex items-center gap-3 brutal-btn"><i data-lucide="printer"></i> Cetak Laporan</button>
            <button data-action="complete-project" class="bg-brick text-cream px-8 py-4 font-black border-4 border-navy flex items-center gap-3 ml-auto brutal-btn shadow-xl">
              <i data-lucide="check-circle" class="w-6 h-6"></i> Selesai → Assessment
            </button>
          </div>
        </div>
      </main>
    </div>
  `;
}

// ============= TAMBAHKAN DI PALING BAWAH js/components.js =============

function renderAssessment(config) {
  if (!state.assessmentAnswers) state.assessmentAnswers = {};

  let scoreContent = '';
  // Jika sudah dikumpulkan, tampilkan nilai
  if (state.assessmentSubmitted) {
let correctCount = 0;
assessmentQuestions.forEach(q => {
    if (state.assessmentAnswers && state.assessmentAnswers[q.id] === q.answer) {
        correctCount++;
    }
});

const score = Math.round((correctCount / assessmentQuestions.length) * 100);
    scoreContent = `
      <div class="bg-sage border-4 border-navy p-8 mb-10 brutal-shadow text-center">
        <h2 class="font-display font-black text-4xl text-navy mb-2">Nilai Akhir Anda</h2>
        <div class="text-7xl font-black text-cream drop-shadow-md mb-4">${score}</div>
        <p class="text-navy font-bold text-xl">Benar ${correctCount} dari ${assessmentQuestions.length} soal.</p>
        <button data-action="back-home" class="mt-6 bg-navy text-cream px-8 py-3 font-bold brutal-btn">Kembali ke Beranda</button>
      </div>
    `;
  }

// Lokasi: Di dalam function renderAssessment dalam js/components.js
const questionsHtml = assessmentQuestions.map((q, idx) => {
    // 1. Logika untuk tipe soal Benar/Salah
    if (q.type === 'true-false') {
      const currentAns = state.assessmentAnswers && state.assessmentAnswers[q.id];
      return `
        <div class="mb-10 bg-white border-4 border-navy p-6 brutal-shadow-sm fade-in">
          <div class="flex gap-4 mb-4">
            <div class="w-10 h-10 bg-sage text-cream flex-shrink-0 flex items-center justify-center font-black">${idx + 1}</div>
            <p class="font-bold text-xl text-navy leading-tight">${q.question}</p>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <button data-action="select-answer" data-q-id="${q.id}" data-opt-idx="true" 
              class="p-4 border-2 border-navy font-black transition-all ${currentAns === true ? 'bg-sage text-cream' : 'bg-cream hover:bg-sage/20'}">
              BENAR
            </button>
            <button data-action="select-answer" data-q-id="${q.id}" data-opt-idx="false" 
              class="p-4 border-2 border-navy font-black transition-all ${currentAns === false ? 'bg-brick text-cream' : 'bg-cream hover:bg-brick/20'}">
              SALAH
            </button>
          </div>
        </div>
      `;
    }

    // 2. Logika untuk tipe soal Pilihan Ganda biasa
    const optionsHtml = (q.options || []).map((opt, oIdx) => {
      const isSelected = state.assessmentAnswers && state.assessmentAnswers[q.id] === oIdx;
      return `
        <button data-action="select-answer" data-q-id="${q.id}" data-opt-idx="${oIdx}"
          class="w-full text-left p-4 mb-2 border-2 border-navy font-bold transition-all flex items-center gap-3
          ${isSelected ? 'bg-ochre text-navy' : 'bg-cream hover:bg-ochre/20'}">
          <div class="w-6 h-6 border-2 border-navy flex items-center justify-center text-xs">${String.fromCharCode(65 + oIdx)}</div>
          ${opt}
        </button>
      `;
    }).join('');

    return `
      <div class="mb-10 bg-white border-4 border-navy p-6 brutal-shadow-sm">
        <div class="flex gap-4 mb-4">
          <div class="w-10 h-10 bg-navy text-cream flex-shrink-0 flex items-center justify-center font-black">${idx + 1}</div>
          <p class="font-bold text-xl text-navy leading-tight">${q.question}</p>
        </div>
        <div class="grid grid-cols-1 gap-2">${optionsHtml}</div>
      </div>
    `;
  }).join('');
  return `
    <div class="min-h-screen w-full">
      <nav class="bg-navy text-cream p-4 flex justify-between items-center px-8 sticky top-0 z-10 no-print">
        <button data-action="back-home" class="flex items-center gap-2 font-bold hover:text-ochre transition-colors">
          <i data-lucide="arrow-left" class="w-5 h-5"></i> Kembali
        </button>
        <div class="font-display font-bold">Assessment</div>
      </nav>
      
      <main class="max-w-4xl mx-auto px-6 py-12">
        ${scoreContent}
        
        <div class="text-center mb-10 ${state.assessmentSubmitted ? 'hidden' : ''}">
          <div class="text-brick text-sm font-bold tracking-widest uppercase mb-2">ASSESSMENT</div>
          <h1 class="font-display font-black text-5xl text-navy mb-4">Uji Pemahamanmu</h1>
          <p class="text-navy/80 text-lg">10 soal pilihan ganda dan 5 soal benar/salah tentang Jurnal Penyesuaian. Pilih jawaban paling tepat.</p>
        </div>

        <div class="${state.assessmentSubmitted ? 'opacity-60 pointer-events-none' : ''}">
            ${questionsHtml}
        </div>

        ${!state.assessmentSubmitted ? `
          <div class="mt-10 flex justify-end">
            <button data-action="submit-assessment" class="bg-brick text-cream border-4 border-navy px-10 py-4 font-black text-xl brutal-btn hover:bg-navy transition-all shadow-xl">
              Kumpulkan Jawaban
            </button>
          </div>
        ` : ''}
      </main>
    </div>
  `;
}