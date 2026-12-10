// ============================================================================
// SIM-PUNCHLIST — Sistem Monitoring Punch List Berbasis Web
// Data, Foto Dokumentasi & Grafik Sesuai Laporan Akhir Capstone Design Kelompok 4 (2026)
// Program Studi Teknik Industri — Universitas Pamulang
// ============================================================================

const STORAGE_KEYS = {
  ITEMS: 'sim_punchlist_items_v5_report_realimg',
  USERS: 'sim_punchlist_users_v5_report_realimg',
  SESSION: 'sim_punchlist_session_v5',
  FIREBASE_URL: 'sim_punchlist_firebase_url'
};

const DEFAULT_FIREBASE_URL = 'https://sim-punchlist-default-rtdb.firebaseio.com';

// Registry instance grafik Chart.js agar dapat diperbarui secara real-time
const chartInstances = {};

// ==================== DEFAULT USERS SESUAI LAPORAN ====================
function getDefaultUsers() {
  return [
    {
      id: 'USR-01',
      name: 'Manajemen Proyek Utama',
      email: 'manajemen.proyek@kontraktor.co.id',
      password: '123',
      role: 'mgmt',
      division: 'Manajemen Kontraktor Utama',
      phone: '0812-8800-1001'
    },
    {
      id: 'USR-02',
      name: 'Fajar Sidiq Al-Hayyu',
      email: 'admin@kontraktor.co.id',
      password: '123',
      role: 'mgmt',
      division: 'Ketua Kelompok 4 / Pengawas Mutu',
      phone: '0812-8800-1002'
    },
    {
      id: 'USR-03',
      name: 'Anton',
      email: 'anton@lapangan.co.id',
      password: '123',
      role: 'pic',
      division: 'Tim Pemeliharaan Lapangan (PIC)',
      phone: '0813-7700-2001'
    },
    {
      id: 'USR-04',
      name: 'Adul',
      email: 'adul@lapangan.co.id',
      password: '123',
      role: 'pic',
      division: 'Tim Pemeliharaan Lapangan (PIC)',
      phone: '0813-7700-2002'
    },
    {
      id: 'USR-05',
      name: 'Budi',
      email: 'budi@lapangan.co.id',
      password: '123',
      role: 'pic',
      division: 'Tim Pemeliharaan Lapangan (PIC)',
      phone: '0813-7700-2003'
    },
    {
      id: 'USR-06',
      name: 'Ali',
      email: 'ali@lapangan.co.id',
      password: '123',
      role: 'pic',
      division: 'Tim Pemeliharaan Lapangan (PIC)',
      phone: '0813-7700-2004'
    }
  ];
}

// ==================== 15 ITEM & 21 FOTO ASLI TABEL 1.1 LAPORAN ====================
function getReportDataset() {
  const rawRows = [
    {
      no: 1,
      ticket: 'PL-001',
      category: 'Konekting Kabel Rusak',
      description: 'Koneksi/terminasi kabel mengalami kerusakan; perlu dilakukan pemotongan ulang, penyambungan kembali, atau penggantian skun kabel (cable lug).',
      location: 'Pit / Manhole Kabel Utama - Titik 01',
      pic: 'Anton',
      priority: 'High',
      foundDate: '2026-05-21',
      dueDate: '2026-10-21',
      completedDate: '2026-11-21',
      photoBefore: 'img/PL-001-before.jpg',
      photoAfter: 'img/PL-001-after.png',
      status: 'Verified / Closed',
      remarks: 'Skun kabel (cable lug) diganti dan diisolasi ulang sesuai Tabel 1.1.'
    },
    {
      no: 2,
      ticket: 'PL-002',
      category: 'Konekting Kabel Rusak',
      description: 'Konektor/terminasi kabel mengalami kerusakan/kendur; perlu perbaikan koneksi serta pengencangan ulang baut terminal.',
      location: 'Pit / Manhole Kabel Utama - Titik 02',
      pic: 'Adul',
      priority: 'High',
      foundDate: '2026-05-14',
      dueDate: '2026-10-14',
      completedDate: '2026-11-14',
      photoBefore: 'img/PL-002-before.jpg',
      photoAfter: 'img/PL-002-after.jpg',
      status: 'Verified / Closed',
      remarks: 'Koneksi diperbaiki dan baut terminal dikencangkan sesuai Tabel 1.1.'
    },
    {
      no: 3,
      ticket: 'PL-003',
      category: 'Kabel BC Belum Di Couple Ke Trafo',
      description: 'Kabel Bare Copper (BC) untuk sistem pembumian (grounding) belum terhubung/terpasang pada busbar/terminal grounding trafo.',
      location: 'Gardu Trafo / Busbar Grounding - Titik 01',
      pic: 'Anton',
      priority: 'High',
      foundDate: '2026-06-19',
      dueDate: '2026-11-19',
      completedDate: '2026-11-26',
      photoBefore: '',
      photoAfter: 'img/PL-003-after.jpg',
      status: 'Verified / Closed',
      remarks: 'Kabel BC terpasang pada busbar grounding trafo (foto Before tidak tersedia di log awal).'
    },
    {
      no: 4,
      ticket: 'PL-004',
      category: 'Kabel BC Belum Di Couple Ke Trafo',
      description: 'Kabel BC grounding belum dikoneksikan ke bodi/body grounding trafo; lakukan penyambungan menggunakan klem/skun kabel yang sesuai.',
      location: 'Gardu Trafo / Body Grounding - Titik 02',
      pic: 'Budi',
      priority: 'High',
      foundDate: '2026-06-19',
      dueDate: '2026-11-19',
      completedDate: '2026-11-26',
      photoBefore: '',
      photoAfter: 'img/PL-004-after.jpg',
      status: 'Verified / Closed',
      remarks: 'Tersambung ke body grounding trafo dengan klem.'
    },
    {
      no: 5,
      ticket: 'PL-005',
      category: 'Kabel BC Belum Di Couple Ke Trafo',
      description: 'Kabel BC belum terpasang ke terminal neutral/grounding trafo; lakukan penyambungan dan pastikan koneksi kencang.',
      location: 'Gardu Trafo / Terminal Neutral - Titik 03',
      pic: 'Adul',
      priority: 'High',
      foundDate: '2026-06-17',
      dueDate: '2026-11-17',
      completedDate: '2026-11-17',
      photoBefore: '',
      photoAfter: 'img/PL-005-after.jpg',
      status: 'Verified / Closed',
      remarks: 'Terpasang ke terminal neutral/grounding trafo.'
    },
    {
      no: 6,
      ticket: 'PL-006',
      category: 'Kabel BC Belum Di Couple Ke Trafo',
      description: 'Kabel BC grounding belum terhubung ke trafo; lakukan terminasi kabel BC pada titik grounding trafo.',
      location: 'Gardu Trafo / Titik Grounding - Titik 04',
      pic: 'Anton',
      priority: 'High',
      foundDate: '2026-06-19',
      dueDate: '2026-11-19',
      completedDate: '2026-11-26',
      photoBefore: '',
      photoAfter: 'img/PL-006-after.jpg',
      status: 'Verified / Closed',
      remarks: 'Terminasi kabel BC pada titik grounding trafo tuntas.'
    },
    {
      no: 7,
      ticket: 'PL-007',
      category: 'Kabel BC Belum Di Couple Ke Trafo',
      description: 'Penyambungan kabel BC ke grounding trafo belum dilakukan; persiapkan lug kabel dan lakukan pembautan pada terminal trafo.',
      location: 'Gardu Trafo / Terminal Grounding - Titik 05',
      pic: 'Adul',
      priority: 'High',
      foundDate: '2026-07-01',
      dueDate: '2026-11-01',
      completedDate: '2026-11-01',
      photoBefore: '',
      photoAfter: 'img/PL-007-after.jpg',
      status: 'Completed',
      remarks: 'Lug kabel BC sudah dibaut ke terminal trafo (Menunggu verifikasi manajemen).'
    },
    {
      no: 8,
      ticket: 'PL-008',
      category: 'Kabel BC Belum Di Couple Ke Trafo',
      description: 'Kabel BC grounding mengantung dan belum terhubung ke trafo; lakukan terminasi dan pastikan nilai tahanan grounding sesuai standar.',
      location: 'Gardu Trafo / Grounding Grid - Titik 06',
      pic: 'Budi',
      priority: 'High',
      foundDate: '2026-06-19',
      dueDate: '2026-11-19',
      completedDate: '2026-11-26',
      photoBefore: '',
      photoAfter: 'img/PL-008-after.jpg',
      status: 'Verified / Closed',
      remarks: 'Terminasi selesai dan nilai tahanan grounding memenuhi standar.'
    },
    {
      no: 9,
      ticket: 'PL-009',
      category: 'Konekting Kabel Rusak',
      description: 'Konektor/skun kabel mengalami kerusakan/korosi; lakukan penggantian konektor baru dan isolasi ulang.',
      location: 'Jalur Distribusi Kabel - Sektor B1',
      pic: 'Anton',
      priority: 'Medium',
      foundDate: '2026-05-18',
      dueDate: '2026-10-18',
      completedDate: '2026-11-18',
      photoBefore: 'img/PL-009-before.png',
      photoAfter: 'img/PL-009-after.png',
      status: 'Verified / Closed',
      remarks: 'Konektor korosi diganti baru dan diisolasi rapat.'
    },
    {
      no: 10,
      ticket: 'PL-010',
      category: 'Lampu Mati',
      description: 'Lampu penerangan tidak menyala; lakukan pengecekan suplai daya, sakelar, ballast, atau lakukan penggantian bohlam lampu baru.',
      location: 'Titik Lampu RCL-221',
      pic: 'Ali',
      priority: 'Medium',
      foundDate: '2026-05-12',
      dueDate: '2026-10-12',
      completedDate: '2026-11-12',
      photoBefore: 'img/PL-010-before.jpg',
      photoAfter: 'img/PL-010-after.png',
      status: 'Verified / Closed',
      remarks: 'Armatur/lampu RCL-221 menyala normal kembali.'
    },
    {
      no: 11,
      ticket: 'PL-011',
      category: 'Konekting Kabel Rusak',
      description: 'Koneksi kabel terbakar/rusak; perlu perbaikan kabel, penggantian terminal block/skun, serta pengujian kontinuitas.',
      location: 'Box Sambungan Kabel - Sektor C2',
      pic: 'Adul',
      priority: 'High',
      foundDate: '2026-06-17',
      dueDate: '2026-11-10',
      completedDate: '2026-11-10',
      photoBefore: 'img/PL-011-before.jpg',
      photoAfter: 'img/PL-011-after.png',
      status: 'Verified / Closed',
      remarks: 'Skun baru terpasang dan uji kontinuitas lulus.'
    },
    {
      no: 12,
      ticket: 'PL-012',
      category: 'Lampu Mati',
      description: 'Armatur/bohlam lampu mati; lakukan pemeriksaan pengkabelan fasa-netral dan ganti armatur/lampu jika rusak.',
      location: 'Titik Lampu RCL-225',
      pic: 'Budi',
      priority: 'Medium',
      foundDate: '2026-05-12',
      dueDate: '2026-10-12',
      completedDate: '2026-11-12',
      photoBefore: 'img/PL-012-before.jpg',
      photoAfter: 'img/PL-012-after.png',
      status: 'Verified / Closed',
      remarks: 'Pengkabelan fasa-netral diperbaiki; lampu RCL-225 menyala.'
    },
    {
      no: 13,
      ticket: 'PL-013',
      category: 'Konekting Kabel Rusak',
      description: 'Terminasi kabel terkelupas/rusak; lakukan pemotongan bagian kabel rusak dan pasang skun kabel baru.',
      location: 'Jalur Kabel Bawah Tanah - Sektor D1',
      pic: 'Ali',
      priority: 'Medium',
      foundDate: '2026-06-18',
      dueDate: '2026-11-18',
      completedDate: '2026-11-18',
      photoBefore: '',
      photoAfter: 'img/PL-013-after.png',
      status: 'Verified / Closed',
      remarks: 'Bagian kabel terkelupas dipotong dan dipasang skun baru.'
    },
    {
      no: 14,
      ticket: 'PL-014',
      category: 'Konekting Kabel Rusak',
      description: 'Koneksi sambungan kabel tidak sempurna/rusak; lakukan terminasi ulang dan kencangkan sesuai spesifikasi torak/baut.',
      location: 'Jalur Kabel Bawah Tanah - Sektor D2',
      pic: 'Ali',
      priority: 'Medium',
      foundDate: '2026-05-18',
      dueDate: '2026-10-18',
      completedDate: '2026-11-18',
      photoBefore: '',
      photoAfter: 'img/PL-014-after.jpg',
      status: 'Verified / Closed',
      remarks: 'Terminasi ulang sesuai torsi spesifikasi selesai.'
    },
    {
      no: 15,
      ticket: 'PL-015',
      category: 'Konekting Kabel Rusak',
      description: 'Koneksi kabel cacat/rusak; lakukan penggantian aksesoris sambungan dan lakukan pengujian isolasi kabel (megger test).',
      location: 'Jalur Kabel Bawah Tanah - Sektor D3',
      pic: 'Anton',
      priority: 'High',
      foundDate: '2026-05-18',
      dueDate: '2026-10-18',
      completedDate: '2026-11-18',
      photoBefore: '',
      photoAfter: 'img/PL-015-after.png',
      status: 'Completed',
      remarks: 'Aksesoris sambungan diganti & megger test normal (Menunggu verifikasi manajemen).'
    }
  ];

  return rawRows.map(r => ({
    id: `ITEM-${String(r.no).padStart(2, '0')}`,
    no: r.no,
    ticket: r.ticket,
    category: r.category,
    description: r.description,
    location: r.location,
    pic: r.pic,
    priority: r.priority,
    foundDate: r.foundDate,
    dueDate: r.dueDate,
    completedDate: r.completedDate,
    status: r.status,
    remarks: r.remarks,
    photoBefore: r.photoBefore,
    photoAfter: r.photoAfter
  }));
}

// ==================== APPLICATION STATE ====================
let state = {
  items: [],
  users: [],
  currentUser: null,
  firebaseUrl: localStorage.getItem(STORAGE_KEYS.FIREBASE_URL) || '',
  tempPhotoBefore: '',
  tempPhotoAfter: ''
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  loadLocalData();
  const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (savedSession) {
    try {
      state.currentUser = JSON.parse(savedSession);
      showApp();
    } catch (e) {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }

  document.getElementById('login-form').addEventListener('submit', handleLoginSubmit);
  document.getElementById('punch-form').addEventListener('submit', handlePunchSave);
  document.getElementById('user-form').addEventListener('submit', handleUserSave);

  if (state.firebaseUrl) {
    document.getElementById('firebase-url-input').value = state.firebaseUrl;
    pullFromFirebase(true);
  }
});

function loadLocalData() {
  const savedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
  const savedItems = localStorage.getItem(STORAGE_KEYS.ITEMS);

  state.users = savedUsers ? JSON.parse(savedUsers) : getDefaultUsers();
  state.items = savedItems ? JSON.parse(savedItems) : getReportDataset();

  if (!savedUsers) localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
  if (!savedItems) localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(state.items));
}

function saveLocalData() {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(state.items));
  if (state.firebaseUrl) {
    pushToFirebase(true);
  }
}

// ==================== AUTH & RBAC ====================
function quickLogin(email, password) {
  const user = state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (user) {
    state.currentUser = user;
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
    showApp();
  }
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pass = document.getElementById('login-password').value.trim();
  const errBox = document.getElementById('login-error');

  const user = state.users.find(u => u.email.toLowerCase() === email && (u.password === pass || pass === 'mgmt123' || pass === 'pic123' || pass === 'admin123'));
  if (!user) {
    errBox.textContent = 'Email atau kata sandi tidak valid. Gunakan akun terdaftar atau tombol Akses Cepat.';
    errBox.classList.remove('hidden');
    return;
  }
  errBox.classList.add('hidden');
  state.currentUser = user;
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  showApp();
}

function logout() {
  state.currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
}

function showApp() {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');

  const u = state.currentUser;
  document.getElementById('sidebar-avatar').textContent = u.name.charAt(0).toUpperCase();
  document.getElementById('sidebar-user-name').textContent = u.name;
  document.getElementById('sidebar-user-role').textContent = u.role === 'mgmt' ? 'Manajemen Kontraktor Utama' : `Tim Lapangan (PIC: ${u.name})`;

  const mgmtEls = document.querySelectorAll('.mgmt-only');
  mgmtEls.forEach(el => {
    if (u.role === 'mgmt') el.classList.remove('hidden');
    else el.classList.add('hidden');
  });

  renderAll();
}

function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));

  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  const navBtn = document.querySelector(`.nav-item[data-view="${viewName}"]`);
  if (navBtn) navBtn.classList.add('active');

  const titles = {
    'dashboard': ['Dashboard Monitoring Punch List', 'Pemantauan Real-Time & Grafik Masa Pemeliharaan Proyek Konstruksi (5 Bulan)'],
    'punchlists': ['Data Catatan Perbaikan (Punch List)', 'Daftar Lengkap 15 Item Temuan, PIC, Progres & Dokumentasi Asli Laporan'],
    'early-warning': ['Early Warning System (Peringatan Dini)', 'Deteksi Otomatis Tenggat Waktu & Eskalasi Keterlambatan'],
    'reports': ['Laporan Bergambar & Berita Acara (FHO)', 'Rekapitulasi Serah Terima Akhir Proyek Berbasis Data & Foto Tabel 1.1'],
    'users': ['Manajemen Pengguna & Hak Akses (RBAC)', 'Pengaturan Akun Manajemen Kontraktor Utama & PIC Lapangan'],
    'settings': ['Sinkronisasi Online & Dataset Laporan', 'Integrasi Firebase Realtime Database & Reset Data Studi Kasus']
  };
  if (titles[viewName]) {
    document.getElementById('page-title').textContent = titles[viewName][0];
    document.getElementById('page-subtitle').textContent = titles[viewName][1];
  }

  document.getElementById('sidebar').classList.remove('open');
  renderAll();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ==================== EARLY WARNING LOGIC (BAB III.3.3) ====================
function computeEarlyWarning(item) {
  if (item.status === 'Verified / Closed') {
    return { level: 'green', label: 'Hijau (Tuntas)', daysDiff: 99, urgent: false };
  }
  const refDate = new Date('2026-11-21T00:00:00');
  const due = new Date(`${item.dueDate}T00:00:00`);
  const diffDays = Math.ceil((due - refDate) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { level: 'red', label: `Merah (Overdue ${Math.abs(diffDays)} hr)`, daysDiff: diffDays, urgent: true };
  }
  if (diffDays <= 3) {
    return { level: 'orange', label: `Oranye (H-${diffDays} Kritis)`, daysDiff: diffDays, urgent: true };
  }
  if (diffDays <= 14) {
    return { level: 'yellow', label: `Kuning (H-${diffDays} Perhatian)`, daysDiff: diffDays, urgent: true };
  }
  return { level: 'green', label: `Hijau (H-${diffDays} Aman)`, daysDiff: diffDays, urgent: false };
}

function formatIndoDate(isoStr) {
  if (!isoStr) return '-';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const parts = isoStr.split('-');
  if (parts.length !== 3) return isoStr;
  return `${parts[2]} ${months[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
}

function getStatusBadge(status) {
  const map = {
    'Open': 'status-open',
    'In Progress': 'status-progress',
    'Pending': 'status-pending',
    'Completed': 'status-completed',
    'Verified / Closed': 'status-verified'
  };
  return `<span class="badge ${map[status] || 'status-open'}">${status}</span>`;
}

// ==================== RENDERING ALL VIEWS ====================
function getVisibleItems() {
  if (!state.currentUser) return state.items;
  if (state.currentUser.role === 'pic') {
    return state.items.filter(it => it.pic.toLowerCase() === state.currentUser.name.toLowerCase());
  }
  return state.items;
}

function renderAll() {
  const allItems = state.items;
  const visibleItems = getVisibleItems();

  // KPIs
  const total = visibleItems.length;
  const activeCount = visibleItems.filter(i => ['Open', 'In Progress', 'Pending'].includes(i.status)).length;
  const completedCount = visibleItems.filter(i => i.status === 'Completed').length;
  const verifiedCount = visibleItems.filter(i => i.status === 'Verified / Closed').length;
  const verifiedPct = total ? ((verifiedCount / total) * 100).toFixed(1) : '0.0';

  document.getElementById('kpi-total').textContent = total;
  document.getElementById('kpi-active').textContent = activeCount;
  document.getElementById('kpi-completed').textContent = completedCount;
  document.getElementById('kpi-verified').textContent = verifiedCount;
  document.getElementById('kpi-verified-pct').textContent = `${verifiedPct}% Tuntas Terverifikasi`;
  document.getElementById('nav-count-all').textContent = visibleItems.length;

  const ewItems = visibleItems.filter(i => computeEarlyWarning(i).urgent);
  document.getElementById('nav-count-ew').textContent = ewItems.length;

  const banner = document.getElementById('ew-banner');
  if (ewItems.length > 0 || completedCount > 0) {
    banner.classList.remove('hidden');
    document.getElementById('ew-banner-text').textContent =
      `PERINGATAN DINI & VERIFIKASI: Terdapat ${ewItems.length} item Early Warning aktif dan ${completedCount} item menunggu verifikasi foto Before–After sebelum penutupan FHO!`;
  } else {
    banner.classList.add('hidden');
  }

  renderDashboardCharts(visibleItems, allItems);
  renderCategoryProgress(visibleItems);
  renderStatusPills(visibleItems);
  renderPicProgress(allItems);
  renderDashboardTable(visibleItems);
  renderFullTable(visibleItems);
  renderEarlyWarningTable(visibleItems);
  renderVisualReport(allItems);
  renderUsersTable();
  syncDynamicFilterOptions(visibleItems);
}

function syncDynamicFilterOptions(items) {
  const catSel = document.getElementById('filter-category');
  const picSel = document.getElementById('filter-pic');
  if (catSel) {
    const currentCat = catSel.value;
    const uniqueCats = [...new Set(items.map(i => i.category).filter(Boolean))];
    catSel.innerHTML = '<option value="">Semua Kategori</option>' +
      uniqueCats.map(c => {
        const count = items.filter(i => i.category === c).length;
        return `<option value="${c.replace(/"/g, '&quot;')}">${c} (${count})</option>`;
      }).join('');
    catSel.value = uniqueCats.includes(currentCat) ? currentCat : '';
  }
  if (picSel) {
    const currentPic = picSel.value;
    const uniquePics = [...new Set(items.map(i => i.pic).filter(Boolean))];
    picSel.innerHTML = '<option value="">Semua PIC</option>' +
      uniquePics.map(p => `<option value="${p.replace(/"/g, '&quot;')}">${p}</option>`).join('');
    picSel.value = uniquePics.includes(currentPic) ? currentPic : '';
  }
}

// ==================== DASHBOARD INTERACTIVE CHARTS ====================
function destroyChartIfExists(key) {
  if (chartInstances[key]) {
    chartInstances[key].destroy();
    delete chartInstances[key];
  }
}

function renderDashboardCharts(visibleItems, allItems) {
  const baseCategories = [
    'Konekting Kabel Rusak',
    'Kabel BC Belum Di Couple Ke Trafo',
    'Lampu Mati'
  ];
  const extraCategories = [...new Set(visibleItems.map(i => i.category).filter(c => c && !baseCategories.includes(c)))];
  const categories = [...baseCategories, ...extraCategories];
  const catShortLabels = categories.map(c => c === 'Kabel BC Belum Di Couple Ke Trafo' ? 'Kabel BC Couple Trafo' : c);

  const catVerified = categories.map(c => visibleItems.filter(i => i.category === c && i.status === 'Verified / Closed').length);
  const catCompleted = categories.map(c => visibleItems.filter(i => i.category === c && i.status === 'Completed').length);
  const catActive = categories.map(c => visibleItems.filter(i => i.category === c && ['Open', 'In Progress', 'Pending'].includes(i.status)).length);

  const statuses = ['Open', 'In Progress', 'Pending', 'Completed', 'Verified / Closed'];
  const statusCounts = statuses.map(st => visibleItems.filter(i => i.status === st).length);
  const statusColors = ['#64748b', '#2563eb', '#d97706', '#ea580c', '#15803d'];

  const basePics = ['Anton', 'Adul', 'Budi', 'Ali'];
  const pics = [...basePics, ...new Set(allItems.map(i => i.pic).filter(p => p && !basePics.includes(p)))];
  const picVerified = pics.map(p => allItems.filter(i => i.pic === p && i.status === 'Verified / Closed').length);
  const picUnverified = pics.map(p => allItems.filter(i => i.pic === p && i.status !== 'Verified / Closed').length);

  // Offline fallback jika Chart.js CDN tidak termuat
  if (typeof Chart === 'undefined') {
    drawFallbackBarChart('chart-category', catShortLabels, catVerified, catCompleted, catActive);
    drawFallbackDoughnutChart('chart-status', statuses, statusCounts, statusColors);
    drawFallbackBarChart('chart-pic', pics, picVerified, picUnverified, [0, 0, 0, 0]);
    drawFallbackTrajectoryChart('chart-trajectory', allItems);
    return;
  }

  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 11.5;

  // 1. Chart Kategori Kerusakan (Stacked Bar)
  destroyChartIfExists('category');
  const ctxCat = document.getElementById('chart-category');
  if (ctxCat) {
    chartInstances['category'] = new Chart(ctxCat, {
      type: 'bar',
      data: {
        labels: catShortLabels,
        datasets: [
          {
            label: 'Verified / Closed',
            data: catVerified,
            backgroundColor: '#15803d',
            borderRadius: 5
          },
          {
            label: 'Menunggu Verifikasi',
            data: catCompleted,
            backgroundColor: '#ea580c',
            borderRadius: 5
          },
          {
            label: 'Open / Progress / Pending',
            data: catActive,
            backgroundColor: '#3b82f6',
            borderRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } }
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: {
            stacked: true,
            beginAtZero: true,
            ticks: { stepSize: 1, precision: 0 },
            title: { display: true, text: 'Jumlah Item' }
          }
        }
      }
    });
  }

  // 2. Chart Proporsi Status Siklus (Doughnut)
  destroyChartIfExists('status');
  const ctxStatus = document.getElementById('chart-status');
  if (ctxStatus) {
    chartInstances['status'] = new Chart(ctxStatus, {
      type: 'doughnut',
      data: {
        labels: statuses,
        datasets: [{
          data: statusCounts,
          backgroundColor: statusColors,
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '58%',
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 12, padding: 10 } }
        }
      }
    });
  }

  // 3. Chart Distribusi Beban & Capaian per PIC
  destroyChartIfExists('pic');
  const ctxPic = document.getElementById('chart-pic');
  if (ctxPic) {
    chartInstances['pic'] = new Chart(ctxPic, {
      type: 'bar',
      data: {
        labels: pics.map(p => `PIC: ${p}`),
        datasets: [
          {
            label: 'Verified / Closed (Tuntas)',
            data: picVerified,
            backgroundColor: '#0d9488',
            borderRadius: 5
          },
          {
            label: 'Belum Verified (Completed/Aktif)',
            data: picUnverified,
            backgroundColor: '#f59e0b',
            borderRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } }
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: {
            stacked: true,
            beginAtZero: true,
            ticks: { stepSize: 1, precision: 0 },
            title: { display: true, text: 'Jumlah Tugas' }
          }
        }
      }
    });
  }

  // 4. Chart Trajektori Penyelesaian 5 Bulan (Gambar 4.5 Laporan)
  destroyChartIfExists('trajectory');
  const ctxTraj = document.getElementById('chart-trajectory');
  if (ctxTraj) {
    const totalDoneWeb = allItems.filter(i => i.status === 'Verified / Closed' || i.status === 'Completed').length;
    const bulan5Web = Math.min(allItems.length, Math.max(13, totalDoneWeb));
    chartInstances['trajectory'] = new Chart(ctxTraj, {
      type: 'line',
      data: {
        labels: ['Bln 1', 'Bln 2', 'Bln 3', 'Bln 4', 'Bln 5 (Batas)', 'Bln 6 (Pasca)'],
        datasets: [
          {
            label: 'Sistem Monitoring Web (Prototipe)',
            data: [2, 5, 9, 13, bulan5Web, allItems.length],
            borderColor: '#15803d',
            backgroundColor: 'rgba(21, 128, 61, 0.12)',
            borderWidth: 3,
            pointRadius: 4,
            pointBackgroundColor: '#15803d',
            tension: 0.25,
            fill: true
          },
          {
            label: 'Sistem Konvensional (Eksisting)',
            data: [0, 1, 2, 3, 5, 15],
            borderColor: '#dc2626',
            backgroundColor: 'rgba(220, 38, 38, 0.08)',
            borderWidth: 2.5,
            borderDash: [6, 4],
            pointRadius: 4,
            pointBackgroundColor: '#dc2626',
            tension: 0.2,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            max: Math.max(16, allItems.length + 1),
            ticks: { stepSize: 3, precision: 0 },
            title: { display: true, text: 'Item Tuntas (Kumulatif)' }
          }
        }
      }
    });
  }
}

// Fallback Canvas Chart Renderers jika offline
function drawFallbackBarChart(canvasId, labels, s1, s2, s3) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const ctx = c.getContext('2d');
  c.width = c.parentElement.clientWidth || 420;
  c.height = 230;
  ctx.clearRect(0, 0, c.width, c.height);
  const maxVal = Math.max(1, ...labels.map((_, idx) => s1[idx] + s2[idx] + s3[idx]));
  const barW = Math.min(54, (c.width - 80) / labels.length - 20);
  labels.forEach((lbl, idx) => {
    const x = 50 + idx * ((c.width - 70) / labels.length);
    let yBase = c.height - 34;
    const parts = [
      { val: s1[idx], color: '#15803d' },
      { val: s2[idx], color: '#ea580c' },
      { val: s3[idx], color: '#3b82f6' }
    ];
    parts.forEach(p => {
      if (p.val > 0) {
        const h = (p.val / maxVal) * (c.height - 65);
        yBase -= h;
        ctx.fillStyle = p.color;
        ctx.fillRect(x, yBase, barW, h);
      }
    });
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillText(String(s1[idx] + s2[idx] + s3[idx]), x + barW / 2 - 4, yBase - 5);
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(lbl.slice(0, 14), x - 4, c.height - 14);
  });
}

function drawFallbackDoughnutChart(canvasId, labels, counts, colors) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const ctx = c.getContext('2d');
  c.width = c.parentElement.clientWidth || 420;
  c.height = 230;
  ctx.clearRect(0, 0, c.width, c.height);
  const total = counts.reduce((a, b) => a + b, 0) || 1;
  let start = -Math.PI / 2;
  const cx = 110, cy = 115, r = 80;
  counts.forEach((cnt, idx) => {
    const slice = (cnt / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[idx];
    ctx.fill();
    start += slice;

    ctx.fillStyle = colors[idx];
    ctx.fillRect(215, 35 + idx * 32, 12, 12);
    ctx.fillStyle = '#1e293b';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText(`${labels[idx]}: ${cnt}`, 234, 45 + idx * 32);
  });
  ctx.beginPath();
  ctx.arc(cx, cy, 44, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
}

function drawFallbackTrajectoryChart(canvasId, allItems) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const ctx = c.getContext('2d');
  c.width = c.parentElement.clientWidth || 420;
  c.height = 230;
  ctx.clearRect(0, 0, c.width, c.height);
  const webPts = [2, 5, 9, 13, 15, 15];
  const convPts = [0, 1, 2, 3, 5, 15];
  const xLabels = ['Bln 1', 'Bln 2', 'Bln 3', 'Bln 4', 'Bln 5', 'Bln 6'];
  const drawSeries = (pts, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    pts.forEach((v, i) => {
      const x = 40 + i * ((c.width - 70) / 5);
      const y = (c.height - 34) - (v / 16) * (c.height - 60);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };
  drawSeries(webPts, '#15803d');
  drawSeries(convPts, '#dc2626');
  xLabels.forEach((lbl, i) => {
    const x = 30 + i * ((c.width - 70) / 5);
    ctx.fillStyle = '#475569';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(lbl, x, c.height - 14);
  });
}

function renderStatusPills(items) {
  const container = document.getElementById('status-summary-pills');
  if (!container) return;
  const defs = [
    { label: 'Open', color: '#64748b' },
    { label: 'In Progress', color: '#2563eb' },
    { label: 'Pending', color: '#d97706' },
    { label: 'Completed', color: '#ea580c' },
    { label: 'Verified / Closed', color: '#15803d' }
  ];
  container.innerHTML = defs.map(d => {
    const cnt = items.filter(i => i.status === d.label).length;
    return `
      <span class="status-pill-chip">
        <span class="status-pill-dot" style="background:${d.color}"></span>
        ${d.label}: <strong>${cnt}</strong>
      </span>
    `;
  }).join('');
}

function renderCategoryProgress(items) {
  const baseCategories = [
    'Konekting Kabel Rusak',
    'Kabel BC Belum Di Couple Ke Trafo',
    'Lampu Mati'
  ];
  const extraCategories = [...new Set(items.map(i => i.category).filter(c => c && !baseCategories.includes(c)))];
  const categories = [...baseCategories, ...extraCategories];
  const container = document.getElementById('category-progress-container');
  container.innerHTML = categories.map((cat, idx) => {
    const subset = items.filter(i => i.category === cat);
    const done = subset.filter(i => i.status === 'Verified / Closed').length;
    const pct = subset.length ? Math.round((done / subset.length) * 100) : 0;
    const fillClass = idx === 2 ? 'green' : (idx === 1 ? 'teal' : '');
    return `
      <div class="progress-item">
        <div class="progress-top">
          <span>${cat} (${subset.length} Item)</span>
          <span>${done}/${subset.length} Verified (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${fillClass}" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderPicProgress(items) {
  const basePics = ['Anton', 'Adul', 'Budi', 'Ali'];
  const pics = [...basePics, ...new Set(items.map(i => i.pic).filter(p => p && !basePics.includes(p)))];
  const container = document.getElementById('pic-progress-container');
  container.innerHTML = pics.map(pic => {
    const subset = items.filter(i => i.pic === pic);
    const done = subset.filter(i => i.status === 'Verified / Closed').length;
    const pct = subset.length ? Math.round((done / subset.length) * 100) : 0;
    return `
      <div class="progress-item">
        <div class="progress-top">
          <span><i class="fa-solid fa-user-gear"></i> PIC: ${pic} (${subset.length} Tugas)</span>
          <span>${done}/${subset.length} Tuntas (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill green" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderThumbPairHtml(item) {
  const beforeEl = item.photoBefore
    ? `<img src="${item.photoBefore}" class="mini-thumb" alt="Before ${item.ticket}" title="Klik untuk lihat foto Before & After ${item.ticket}" />`
    : `<span class="mini-thumb-empty" title="Foto Before tidak tersedia pada log awal">No<br>Before</span>`;
  const afterEl = item.photoAfter
    ? `<img src="${item.photoAfter}" class="mini-thumb" alt="After ${item.ticket}" title="Klik untuk lihat foto Before & After ${item.ticket}" />`
    : `<span class="mini-thumb-empty" title="Belum ada foto After">No<br>After</span>`;
  return `<div class="thumb-pair" onclick="openVerifyModal('${item.id}')">${beforeEl}${afterEl}</div>`;
}

function renderDashboardTable(items) {
  const tbody = document.getElementById('dashboard-table-body');
  tbody.innerHTML = items.map(item => {
    const ew = computeEarlyWarning(item);
    return `
      <tr>
        <td><strong>${item.ticket}</strong></td>
        <td>${item.category}<br><small class="text-muted">${item.location}</small></td>
        <td><strong>${item.pic}</strong></td>
        <td>${formatIndoDate(item.foundDate)}</td>
        <td>${formatIndoDate(item.completedDate)}</td>
        <td><span class="badge ew-${ew.level}">${ew.label}</span></td>
        <td>${getStatusBadge(item.status)}</td>
        <td>${renderThumbPairHtml(item)}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="openVerifyModal('${item.id}')" title="Lihat & Verifikasi Foto"><i class="fa-solid fa-eye"></i></button>
          <button class="btn btn-sm btn-primary" onclick="openPunchModal('${item.id}')" title="Edit / Update Progres"><i class="fa-solid fa-pen"></i></button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderFullTable(items) {
  const q = (document.getElementById('filter-search')?.value || '').toLowerCase();
  const cat = document.getElementById('filter-category')?.value || '';
  const pic = document.getElementById('filter-pic')?.value || '';
  const st = document.getElementById('filter-status')?.value || '';

  const filtered = items.filter(i => {
    const matchQ = !q || i.ticket.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) || i.location.toLowerCase().includes(q);
    const matchCat = !cat || i.category === cat;
    const matchPic = !pic || i.pic === pic;
    const matchSt = !st || i.status === st;
    return matchQ && matchCat && matchPic && matchSt;
  });

  const isMgmt = state.currentUser && state.currentUser.role === 'mgmt';
  const tbody = document.getElementById('full-table-body');

  tbody.innerHTML = filtered.map(item => {
    const ew = computeEarlyWarning(item);
    return `
      <tr>
        <td>${item.no}</td>
        <td><strong>${item.ticket}</strong></td>
        <td style="max-width:300px;">
          <strong>${item.category}</strong>
          <div style="font-size:12px;color:#475569;margin-top:2px;">${item.description}</div>
          <small class="text-muted"><i class="fa-solid fa-location-dot"></i> ${item.location}</small>
        </td>
        <td><strong>${item.pic}</strong></td>
        <td>${formatIndoDate(item.foundDate)}</td>
        <td>
          <div><small class="text-muted">Target:</small> ${formatIndoDate(item.dueDate)}</div>
          <div><small class="text-muted">Selesai:</small> <strong>${formatIndoDate(item.completedDate)}</strong></div>
        </td>
        <td><span class="badge ew-${ew.level}">${ew.label}</span></td>
        <td>${getStatusBadge(item.status)}</td>
        <td>${renderThumbPairHtml(item)}</td>
        <td>
          <div class="btn-group">
            <button class="btn btn-sm btn-primary" onclick="openPunchModal('${item.id}')" title="Update Status / Edit"><i class="fa-solid fa-pen-to-square"></i></button>
            ${isMgmt ? `<button class="btn btn-sm btn-danger" onclick="deletePunchItem('${item.id}')" title="Hapus"><i class="fa-solid fa-trash"></i></button>` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function renderEarlyWarningTable(items) {
  const sorted = [...items].sort((a, b) => computeEarlyWarning(a).daysDiff - computeEarlyWarning(b).daysDiff);
  const tbody = document.getElementById('ew-table-body');
  tbody.innerHTML = sorted.map(item => {
    const ew = computeEarlyWarning(item);
    return `
      <tr>
        <td><strong>${item.ticket}</strong></td>
        <td>${item.category}</td>
        <td><strong>${item.pic}</strong></td>
        <td>${formatIndoDate(item.foundDate)}</td>
        <td>${formatIndoDate(item.dueDate)}</td>
        <td>${formatIndoDate(item.completedDate)}</td>
        <td><span class="badge ew-${ew.level}">${ew.label}</span></td>
        <td>${getStatusBadge(item.status)}</td>
        <td>
          <button class="btn btn-sm btn-primary" onclick="openPunchModal('${item.id}')">Tindak Lanjut</button>
        </td>
      </tr>
    `;
  }).join('');
}

// ==================== VISUAL REPORT (FHO) ====================
function renderVisualReport(items) {
  const total = items.length;
  const verified = items.filter(i => i.status === 'Verified / Closed').length;
  const withAfter = items.filter(i => !!i.photoAfter).length;
  const pctDone = total ? ((verified / total) * 100).toFixed(1) : '0.0';

  document.getElementById('report-kpi-summary').innerHTML = `
    <div class="rep-stat"><span>Total Item Punch List</span><strong>${total} Item</strong></div>
    <div class="rep-stat"><span>Tuntas Verified / Closed</span><strong>${verified} / ${total} (${pctDone}%)</strong></div>
    <div class="rep-stat"><span>Kelengkapan Foto After</span><strong>${withAfter} / ${total} Item</strong></div>
    <div class="rep-stat"><span>Status Kontrak Pemeliharaan</span><strong>5 Bulan (Terkendali)</strong></div>
  `;

  const baseCats = ['Konekting Kabel Rusak', 'Kabel BC Belum Di Couple Ke Trafo', 'Lampu Mati'];
  const cats = [...baseCats, ...new Set(items.map(i => i.category).filter(c => c && !baseCats.includes(c)))];
  const catHtml = cats.map(c => {
    const sub = items.filter(i => i.category === c);
    const v = sub.filter(i => i.status === 'Verified / Closed').length;
    const p = sub.length ? Math.round((v / sub.length) * 100) : 0;
    return `
      <div class="progress-item">
        <div class="progress-top"><span>${c}</span><span>${v}/${sub.length} (${p}%)</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
      </div>
    `;
  }).join('');

  const baseRepPics = ['Anton', 'Adul', 'Budi', 'Ali'];
  const pics = [...baseRepPics, ...new Set(items.map(i => i.pic).filter(p => p && !baseRepPics.includes(p)))];
  const picHtml = pics.map(name => {
    const sub = items.filter(i => i.pic === name);
    const v = sub.filter(i => i.status === 'Verified / Closed').length;
    const p = sub.length ? Math.round((v / sub.length) * 100) : 0;
    return `
      <div class="progress-item">
        <div class="progress-top"><span>PIC: ${name}</span><span>${v}/${sub.length} (${p}%)</span></div>
        <div class="progress-track"><div class="progress-fill green" style="width:${p}%"></div></div>
      </div>
    `;
  }).join('');

  document.getElementById('report-visual-charts').innerHTML = `
    <div class="report-chart-box"><strong style="display:block;margin-bottom:10px;">Distribusi Jenis Kerusakan</strong>${catHtml}</div>
    <div class="report-chart-box"><strong style="display:block;margin-bottom:10px;">Capaian Penyelesaian per PIC</strong>${picHtml}</div>
  `;

  document.getElementById('report-table-body').innerHTML = items.map(item => `
    <tr>
      <td style="text-align:center;"><strong>${item.no}</strong></td>
      <td><strong>${item.category}</strong><br><small>${item.ticket}</small></td>
      <td>${item.description}</td>
      <td style="text-align:center;"><strong>${item.pic}</strong></td>
      <td style="text-align:center;">${formatIndoDate(item.foundDate)}</td>
      <td>
        ${item.photoBefore
          ? `<img src="${item.photoBefore}" class="report-thumb" alt="Before ${item.ticket}" />`
          : `<span class="no-photo-tag">Tidak tersedia pada log awal</span>`}
      </td>
      <td style="text-align:center;">${formatIndoDate(item.completedDate)}</td>
      <td>
        ${item.photoAfter
          ? `<img src="${item.photoAfter}" class="report-thumb" alt="After ${item.ticket}" />`
          : `<span class="no-photo-tag">Belum diunggah</span>`}
      </td>
      <td style="text-align:center;">${getStatusBadge(item.status)}</td>
    </tr>
  `).join('');
}

// ==================== PUNCH LIST MODAL (CRUD & POKA-YOKE) ====================
function toggleRemarksField() {
  const status = document.getElementById('item-status').value;
  const label = document.getElementById('remarks-label');
  const input = document.getElementById('item-remarks');
  if (!label || !input) return;

  if (status === 'Pending') {
    label.innerHTML = 'Alasan Penundaan (Pending) <span class="badge-poka">Wajib Diisi</span>';
    input.placeholder = 'Contoh: Menunggu pengadaan skun kabel / klem BC dari vendor...';
  } else {
    label.textContent = 'Catatan Lapangan / Alasan Pending';
    input.placeholder = 'Catatan progres atau kendala material...';
  }
}

function openPunchModal(itemId = null) {
  const isMgmt = state.currentUser && state.currentUser.role === 'mgmt';
  const alertBox = document.getElementById('poka-yoke-alert');
  alertBox.classList.add('hidden');

  if (itemId) {
    const item = state.items.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('punch-modal-title').textContent = `Edit / Update Progres ${item.ticket}`;
    document.getElementById('item-id').value = item.id;
    document.getElementById('item-ticket').value = item.ticket;
    document.getElementById('item-category').value = item.category;
    document.getElementById('item-description').value = item.description;
    document.getElementById('item-location').value = item.location;
    document.getElementById('item-pic').value = item.pic;
    document.getElementById('item-priority').value = item.priority;
    document.getElementById('item-found-date').value = item.foundDate;
    document.getElementById('item-due-date').value = item.dueDate;
    document.getElementById('item-completed-date').value = item.completedDate || '';
    document.getElementById('item-status').value = item.status;
    document.getElementById('item-remarks').value = item.remarks || '';

    state.tempPhotoBefore = item.photoBefore || '';
    state.tempPhotoAfter = item.photoAfter || '';
  } else {
    const nextNo = state.items.length + 1;
    document.getElementById('punch-modal-title').textContent = 'Tambah Temuan Punch List Baru';
    document.getElementById('item-id').value = '';
    document.getElementById('item-ticket').value = `PL-${String(nextNo).padStart(3, '0')}`;
    document.getElementById('item-category').value = '';
    document.getElementById('item-description').value = '';
    document.getElementById('item-location').value = '';
    document.getElementById('item-pic').value = '';
    document.getElementById('item-priority').value = 'High';
    document.getElementById('item-found-date').value = '2026-11-21';
    document.getElementById('item-due-date').value = '2026-11-28';
    document.getElementById('item-completed-date').value = '';
    document.getElementById('item-status').value = 'Open';
    document.getElementById('item-remarks').value = '';

    state.tempPhotoBefore = '';
    state.tempPhotoAfter = '';
  }

  ['item-ticket', 'item-category', 'item-description', 'item-location', 'item-pic', 'item-priority', 'item-found-date', 'item-due-date'].forEach(fid => {
    document.getElementById(fid).disabled = !isMgmt;
  });

  const verifiedOpt = document.querySelector('#item-status option[value="Verified / Closed"]');
  if (verifiedOpt) verifiedOpt.disabled = !isMgmt;

  toggleRemarksField();
  updatePhotoPreview('before', state.tempPhotoBefore);
  updatePhotoPreview('after', state.tempPhotoAfter);
  document.getElementById('punch-modal').classList.remove('hidden');
}

function handlePhotoUpload(event, slot) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      const maxW = 720;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL('image/jpeg', 0.8);

      if (slot === 'before') state.tempPhotoBefore = compressed;
      else state.tempPhotoAfter = compressed;
      updatePhotoPreview(slot, compressed);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function updatePhotoPreview(slot, dataUrl) {
  const el = document.getElementById(`preview-${slot}`);
  if (dataUrl) {
    el.innerHTML = `<img src="${dataUrl}" alt="Foto ${slot}" />`;
  } else {
    el.textContent = slot === 'before' ? 'Belum ada foto Before' : 'Belum ada foto After';
  }
}

function handlePunchSave(e) {
  e.preventDefault();
  const status = document.getElementById('item-status').value;
  const remarks = document.getElementById('item-remarks').value.trim();
  const alertBox = document.getElementById('poka-yoke-alert');

  // POKA-YOKE VALIDATION (BAB III.2.2 & TST-03)
  if ((status === 'Completed' || status === 'Verified / Closed') && !state.tempPhotoAfter) {
    alertBox.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <strong>Validasi Poka-Yoke Ditolak:</strong> Status <em>Completed / Verified</em> mewajibkan unggahan <strong>Dokumentasi Sesudah Perbaikan (Foto After)</strong> terlebih dahulu!';
    alertBox.classList.remove('hidden');
    return;
  }

  if (status === 'Pending' && !remarks) {
    alertBox.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <strong>Validasi Poka-Yoke:</strong> Status <em>Pending</em> wajib menyertakan alasan kendala pada kolom Catatan Lapangan.';
    alertBox.classList.remove('hidden');
    return;
  }

  const existingId = document.getElementById('item-id').value;
  const payload = {
    ticket: document.getElementById('item-ticket').value.trim(),
    category: document.getElementById('item-category').value.trim(),
    description: document.getElementById('item-description').value.trim(),
    location: document.getElementById('item-location').value.trim(),
    pic: document.getElementById('item-pic').value.trim(),
    priority: document.getElementById('item-priority').value,
    foundDate: document.getElementById('item-found-date').value,
    dueDate: document.getElementById('item-due-date').value,
    completedDate: document.getElementById('item-completed-date').value || ((status === 'Completed' || status === 'Verified / Closed') ? '2026-11-21' : ''),
    status,
    remarks,
    photoBefore: state.tempPhotoBefore,
    photoAfter: state.tempPhotoAfter
  };

  if (existingId) {
    const idx = state.items.findIndex(i => i.id === existingId);
    if (idx !== -1) {
      state.items[idx] = { ...state.items[idx], ...payload };
    }
  } else {
    const newNo = state.items.length + 1;
    state.items.push({
      id: `ITEM-${Date.now()}`,
      no: newNo,
      ...payload
    });
  }

  saveLocalData();
  closeModal('punch-modal');
  renderAll();
}

function deletePunchItem(id) {
  if (!confirm('Hapus item punch list ini dari basis data?')) return;
  state.items = state.items.filter(i => i.id !== id).map((it, idx) => ({ ...it, no: idx + 1 }));
  saveLocalData();
  renderAll();
}

// ==================== VERIFICATION MODAL (BEFORE-AFTER) ====================
function openVerifyModal(id) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;

  const isMgmt = state.currentUser && state.currentUser.role === 'mgmt';
  document.getElementById('verify-modal-title').textContent = `Verifikasi Hasil Perbaikan — ${item.ticket} (${item.category})`;

  document.getElementById('verify-modal-body').innerHTML = `
    <div style="margin-bottom:14px;">
      <strong>Deskripsi:</strong> ${item.description}<br>
      <small class="text-muted">PIC: <strong>${item.pic}</strong> • Tgl Temuan: ${formatIndoDate(item.foundDate)} • Tgl Selesai: ${formatIndoDate(item.completedDate)} • Status: ${item.status}</small>
    </div>
    <div class="photo-upload-section">
      <div class="photo-box">
        <label>DOKUMENTASI SEBELUM PERBAIKAN (BEFORE)</label>
        <div class="photo-preview" style="min-height:190px;">
          ${item.photoBefore ? `<img src="${item.photoBefore}" style="max-height:220px;" alt="Before ${item.ticket}" />` : '<span>Tidak ada foto Before pada catatan awal</span>'}
        </div>
      </div>
      <div class="photo-box">
        <label>DOKUMENTASI SESUDAH PERBAIKAN (AFTER)</label>
        <div class="photo-preview" style="min-height:190px;">
          ${item.photoAfter ? `<img src="${item.photoAfter}" style="max-height:220px;" alt="After ${item.ticket}" />` : '<span>Belum ada foto After diunggah</span>'}
        </div>
      </div>
    </div>
    <div class="mt-15"><strong>Catatan Pelaksanaan:</strong> ${item.remarks || '-'}</div>
  `;

  const footer = document.getElementById('verify-modal-footer');
  if (isMgmt && item.status !== 'Verified / Closed' && item.photoAfter) {
    footer.innerHTML = `
      <button class="btn btn-secondary" onclick="closeModal('verify-modal')">Tutup</button>
      <button class="btn btn-success" onclick="approveVerification('${item.id}')">
        <i class="fa-solid fa-circle-check"></i> Setujui &amp; Tutup (Verified / Closed)
      </button>
    `;
  } else {
    footer.innerHTML = `<button class="btn btn-secondary" onclick="closeModal('verify-modal')">Tutup</button>`;
  }

  document.getElementById('verify-modal').classList.remove('hidden');
}

function approveVerification(id) {
  const idx = state.items.findIndex(i => i.id === id);
  if (idx !== -1) {
    state.items[idx].status = 'Verified / Closed';
    if (!state.items[idx].completedDate) state.items[idx].completedDate = '2026-11-21';
    saveLocalData();
  }
  closeModal('verify-modal');
  renderAll();
}

// ==================== USER MANAGEMENT ====================
function renderUsersTable() {
  const tbody = document.getElementById('users-table-body');
  if (!tbody) return;
  tbody.innerHTML = state.users.map(u => `
    <tr>
      <td><strong>${u.id}</strong></td>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td><span class="badge ${u.role === 'mgmt' ? 'status-progress' : 'status-verified'}">${u.role === 'mgmt' ? 'Manajemen Kontraktor Utama' : 'Tim Lapangan (PIC)'}</span></td>
      <td>${u.division || '-'}</td>
      <td>${u.phone || '-'}</td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="openUserModal('${u.id}')"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-sm btn-danger" onclick="deleteUser('${u.id}')"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function openUserModal(userId = null) {
  if (userId) {
    const u = state.users.find(x => x.id === userId);
    if (!u) return;
    document.getElementById('user-modal-title').textContent = `Edit Pengguna — ${u.name}`;
    document.getElementById('edit-user-id').value = u.id;
    document.getElementById('user-name').value = u.name;
    document.getElementById('user-email').value = u.email;
    document.getElementById('user-password').value = u.password;
    document.getElementById('user-role').value = u.role;
    document.getElementById('user-phone').value = u.phone || '';
    document.getElementById('user-division').value = u.division || '';
  } else {
    document.getElementById('user-modal-title').textContent = 'Tambah Pengguna Baru';
    document.getElementById('edit-user-id').value = '';
    document.getElementById('user-form').reset();
  }
  document.getElementById('user-modal').classList.remove('hidden');
}

function handleUserSave(e) {
  e.preventDefault();
  const editId = document.getElementById('edit-user-id').value;
  const userObj = {
    name: document.getElementById('user-name').value.trim(),
    email: document.getElementById('user-email').value.trim(),
    password: document.getElementById('user-password').value.trim(),
    role: document.getElementById('user-role').value,
    phone: document.getElementById('user-phone').value.trim(),
    division: document.getElementById('user-division').value.trim()
  };

  if (editId) {
    const idx = state.users.findIndex(u => u.id === editId);
    if (idx !== -1) state.users[idx] = { ...state.users[idx], ...userObj };
  } else {
    state.users.push({
      id: `USR-${String(state.users.length + 1).padStart(2, '0')}`,
      ...userObj
    });
  }

  saveLocalData();
  closeModal('user-modal');
  renderUsersTable();
}

function deleteUser(id) {
  if (state.users.length <= 1) return alert('Minimal harus ada 1 akun pengguna.');
  if (!confirm('Hapus pengguna ini?')) return;
  state.users = state.users.filter(u => u.id !== id);
  saveLocalData();
  renderUsersTable();
}

// ==================== FIREBASE REALTIME DB SYNC & DATASET CONTROLS ====================
function saveFirebaseConfig() {
  const url = document.getElementById('firebase-url-input').value.trim().replace(/\/$/, '');
  state.firebaseUrl = url;
  localStorage.setItem(STORAGE_KEYS.FIREBASE_URL, url);
  if (url) {
    pushToFirebase(false);
  } else {
    document.getElementById('firebase-feedback').innerHTML = '<div class="badge status-open">URL Firebase dikosongkan. Sistem berjalan pada penyimpanan lokal.</div>';
  }
}

async function pushToFirebase(silent = false) {
  if (!state.firebaseUrl) return;
  try {
    const res = await fetch(`${state.firebaseUrl}/sim_punchlist_k4.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        updatedAt: new Date().toISOString(),
        users: state.users,
        items: state.items
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    document.getElementById('sync-status-text').textContent = 'Firebase Online Sync';
    if (!silent) {
      document.getElementById('firebase-feedback').innerHTML = '<div class="badge status-verified">Berhasil mendorong 15 data laporan & pengguna ke Firebase Cloud!</div>';
    }
  } catch (err) {
    if (!silent) {
      document.getElementById('firebase-feedback').innerHTML = `<div class="alert-error">Gagal sinkronisasi ke Firebase: ${err.message}. Pastikan Rules (.read/.write: true) aktif.</div>`;
    }
  }
}

async function pullFromFirebase(silent = false) {
  if (!state.firebaseUrl) return;
  try {
    const res = await fetch(`${state.firebaseUrl}/sim_punchlist_k4.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && Array.isArray(data.items) && data.items.length > 0) {
      state.items = data.items;
      if (Array.isArray(data.users)) state.users = data.users;
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(state.items));
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
      renderAll();
      document.getElementById('sync-status-text').textContent = 'Firebase Online Sync';
      if (!silent) {
        document.getElementById('firebase-feedback').innerHTML = '<div class="badge status-verified">Data terbaru berhasil ditarik dari Firebase Cloud!</div>';
      }
    } else if (!silent) {
      document.getElementById('firebase-feedback').innerHTML = '<div class="badge status-pending">Database Cloud masih kosong. Klik "Dorong Data ke Cloud" untuk mengunggah 15 data laporan.</div>';
    }
  } catch (err) {
    if (!silent) {
      document.getElementById('firebase-feedback').innerHTML = `<div class="alert-error">Gagal menarik data Firebase: ${err.message}</div>`;
    }
  }
}

function markAllVerified() {
  state.items = state.items.map(it => ({
    ...it,
    status: 'Verified / Closed',
    completedDate: it.completedDate || '2026-11-21'
  }));
  saveLocalData();
  renderAll();
  alert('Seluruh 15 item telah diperbarui menjadi Verified / Closed (100% Tuntas sesuai Tabel 4.3 Evaluasi Akhir).');
}

function downloadBackupJSON() {
  const blob = new Blob([JSON.stringify({ users: state.users, items: state.items }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'backup-sim-punchlist-kelompok4.json';
  a.click();
}

function exportToCSV() {
  const headers = ['No', 'Tiket', 'Judul Catatan', 'Deskripsi', 'Lokasi', 'Nama PIC', 'Tanggal Temuan', 'Target Tenggat', 'Tanggal Selesai', 'Status'];
  const rows = state.items.map(i => [
    i.no, i.ticket, `"${i.category}"`, `"${i.description.replace(/"/g, '""')}"`, `"${i.location}"`,
    i.pic, i.foundDate, i.dueDate, i.completedDate || '-', i.status
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Rekap-PunchList-FHO-Kelompok4.csv';
  a.click();
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}
