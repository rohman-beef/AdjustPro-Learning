const defaultConfig = {
  platform_title: "AdjustPro Learning",
  platform_subtitle: "Kelas X Akuntansi dan Keuangan Lembaga",
  tagline: "Belajar akuntansi praktis dan logis dengan AdjustPro Learning",
  teacher_password: "GURU2026"
};

let state = {
  screen: 'welcome', // welcome, studentLogin, studentHome, module, caseStudy, finalProject, assessment
  student: null,
  currentModule: null,
  currentTab: 'objective', // objective, material, practice, tips, journal
  method: 'laba-rugi', // laba-rugi, neraca
  records: [],
  completedModules: new Set(), 
  completedCaseStudy: false,
  completedFinalProject: false,
  completedAssessment: false
};

// State tambahan karena direferensikan di modul Anda tapi belum dideklarasikan
let currentExerciseIndex = 0;

// Tambahkan di js/state.js jika belum ada
state.groupMembers = [
  { name: state.student ? state.student.student_name : '', role: '👤 Koordinator' }
];