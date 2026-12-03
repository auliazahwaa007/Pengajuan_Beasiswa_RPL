// Utilitas UI bersama untuk seluruh halaman Scholaris

const BULAN_PENDEK = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

const BULAN_PANJANG = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

/**
 * Kumpulan ikon SVG Lucide inline agar tampil konsisten tanpa ketergantungan jaringan
 */
export const ICONS = {
  graduationCap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
  home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  award: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>',
  fileText: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
  logOut: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  uploadCloud: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>',
  trash2: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>',
  alertCircle: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  send: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>',
  arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
};

/**
 * Mengamankan teks dinamis sebelum dimasukkan ke innerHTML
 */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Memformat tanggal ke format singkat Indonesia, misalnya "1 Des 2026"
 */
export function formatShortDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '-';
  const parts = getWibParts(date);
  return `${parts.day} ${BULAN_PENDEK[parts.monthIndex]} ${parts.year}`;
}

/**
 * Memformat tanggal lengkap dengan jam WIB, misalnya "2 Desember 2026, 21:55 WIB"
 */
export function formatDateTimeWib(isoString, { shortMonth = false } = {}) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '-';
  const parts = getWibParts(date);
  const monthName = shortMonth ? BULAN_PENDEK[parts.monthIndex] : BULAN_PANJANG[parts.monthIndex];
  const hh = String(parts.hour).padStart(2, '0');
  const mm = String(parts.minute).padStart(2, '0');
  return `${parts.day} ${monthName} ${parts.year}, ${hh}:${mm} WIB`;
}

function getWibParts(date) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const map = {};
  for (const part of formatter.formatToParts(date)) {
    map[part.type] = part.value;
  }
  return {
    day: Number(map.day),
    monthIndex: Number(map.month) - 1,
    year: Number(map.year),
    hour: Number(map.hour === '24' ? 0 : map.hour),
    minute: Number(map.minute),
  };
}

/**
 * Memformat ID pengajuan menjadi "SCH-{year}-{id padded 5 digit}"
 */
export function formatSubmissionId(idPengajuan, tglPengajuan) {
  if (typeof idPengajuan === 'string' && idPengajuan.startsWith('SCH-')) {
    return idPengajuan;
  }
  const date = tglPengajuan ? new Date(tglPengajuan) : new Date();
  const year = Number.isNaN(date.getTime()) ? new Date().getFullYear() : getWibParts(date).year;
  const numeric = String(idPengajuan ?? '0').replace(/\D/g, '') || '0';
  return `SCH-${year}-${numeric.padStart(5, '0')}`;
}

/**
 * Memformat angka IPK dengan koma Indonesia, misalnya 3.84 -> "3,84"
 */
export function formatIpk(ipk) {
  const num = Number(ipk);
  if (Number.isNaN(num)) return '-';
  return num.toFixed(2).replace('.', ',');
}

/**
 * Memformat ukuran berkas dari byte ke KB atau MB
 */
export function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2).replace('.', ',')} MB`;
}

/**
 * Menentukan apakah program beasiswa sudah ditutup berdasarkan status atau tanggal tutup
 */
export function isProgramClosed(program) {
  if (!program) return true;
  if (program.statusProgram === 'Ditutup') return true;
  if (program.periodeTutup) {
    return Date.now() > new Date(program.periodeTutup).getTime();
  }
  return false;
}

/**
 * Menghasilkan HTML badge status program ("Dibuka" / "Ditutup")
 */
export function getProgramBadgeHtml(statusProgram) {
  const isOpen = statusProgram === 'Dibuka';
  const cls = isOpen ? 'badge badge-dibuka' : 'badge badge-ditutup';
  const label = isOpen ? 'Dibuka' : 'Ditutup';
  return `<span class="${cls}">${label}</span>`;
}

/**
 * Menghasilkan HTML badge status pengajuan
 */
export function getStatusBadgeHtml(status) {
  const normalized = String(status || 'Diajukan');
  let cls = 'badge-diajukan';
  if (normalized === 'Perlu Perbaikan') cls = 'badge-perbaikan';
  else if (normalized === 'Terverifikasi') cls = 'badge-terverifikasi';
  else if (normalized === 'Ditolak') cls = 'badge-ditolak';
  return `<span class="badge ${cls}">${escapeHtml(normalized)}</span>`;
}

/**
 * Mengambil parameter query dari URL
 */
export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/**
 * Menampilkan alert ke elemen target
 */
export function renderAlert(container, message, type = 'error') {
  if (!container) return;
  container.className = `alert alert-${type}`;
  container.setAttribute('role', 'alert');
  container.innerHTML = `${ICONS.alertCircle}<span>${escapeHtml(message)}</span>`;
  container.classList.remove('hidden');
}

export function clearAlert(container) {
  if (!container) return;
  container.classList.add('hidden');
  container.innerHTML = '';
}

/**
 * Merender sidebar aplikasi dan memasang toggle menu mobile
 */
export function initAppShell(activeNav = 'program') {
  const sidebarEl = document.getElementById('app-sidebar');
  if (sidebarEl) {
    const isProgramActive = activeNav === 'program';
    const isPengajuanVisualActive = activeNav === 'pengajuan';

    sidebarEl.innerHTML = `
      <div class="sidebar-header">
        <a href="index.html" class="brand-mark">
          <span class="brand-icon">${ICONS.graduationCap}</span>
          <span>Scholaris</span>
        </a>
        <button type="button" class="sidebar-close-btn" id="sidebar-close-btn" aria-label="Tutup menu navigasi">
          ${ICONS.x}
        </button>
      </div>
      <nav class="sidebar-nav" aria-label="Menu Utama">
        <a href="index.html" class="sidebar-link">
          ${ICONS.home}
          <span>Beranda</span>
        </a>
        <a href="program.html" class="sidebar-link ${isProgramActive ? 'active' : ''}" ${isProgramActive ? 'aria-current="page"' : ''}>
          ${ICONS.award}
          <span>Program Beasiswa</span>
        </a>
        <button
          type="button"
          class="sidebar-link is-disabled ${isPengajuanVisualActive ? 'active' : ''}"
          title="Segera hadir"
          aria-disabled="true"
        >
          ${ICONS.fileText}
          <span>Pengajuan Saya</span>
        </button>
      </nav>
      <div class="sidebar-footer">
        <a href="index.html" class="sidebar-link">
          ${ICONS.logOut}
          <span>Keluar</span>
        </a>
      </div>
    `;
  }

  // Backdrop & mobile toggle
  const backdrop = document.getElementById('sidebar-backdrop');
  const openBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('sidebar-close-btn');

  function openDrawer() {
    if (sidebarEl) sidebarEl.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (sidebarEl) sidebarEl.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
}

/**
 * Mengisi teks nama & NIM mahasiswa di topbar (tanpa foto/avatar)
 */
export function hydrateTopbarUser(mahasiswa) {
  const nameEl = document.getElementById('topbar-user-name');
  const nimEl = document.getElementById('topbar-user-nim');
  if (nameEl && mahasiswa?.nama) {
    nameEl.textContent = mahasiswa.nama;
  }
  if (nimEl && mahasiswa?.nim) {
    nimEl.textContent = `NIM ${mahasiswa.nim}`;
  }
}
