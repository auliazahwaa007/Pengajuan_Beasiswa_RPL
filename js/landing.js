// Logika halaman Landing (index.html)

import { getLatestSubmission } from './api.js';
import {
  escapeHtml,
  formatIpk,
  formatSubmissionId,
  getStatusBadgeHtml,
} from './ui.js';

const navLinks = document.querySelectorAll('[data-nav-link]');

function updateActiveNav(targetHash) {
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === targetHash);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      updateActiveNav(href);
    }
  });
});

// Perbarui indikator aktif saat menggulir ke bagian alur atau bantuan
const sectionIds = ['#beranda', '#alur-pengajuan', '#ketepatan'];
window.addEventListener(
  'scroll',
  () => {
    const scrollPos = window.scrollY + 140;
    let current = '#beranda';
    for (const id of sectionIds) {
      const el = document.querySelector(id);
      if (el && el.offsetTop <= scrollPos) {
        current = id;
      }
    }
    updateActiveNav(current);
  },
  { passive: true }
);

// Tampilkan kartu Ringkasan Pengajuan hanya jika pengguna sudah mengirim pengajuan pada sesi ini
function renderHeroPreviewIfSubmitted() {
  const latest = getLatestSubmission();
  const heroGridEl = document.getElementById('hero-grid');
  const cardEl = document.getElementById('hero-preview-card');
  if (!latest || !heroGridEl || !cardEl) return;

  const idEl = document.getElementById('preview-card-id');
  const statusEl = document.getElementById('preview-card-status');
  const programNameEl = document.getElementById('preview-program-name');
  const ipkEl = document.getElementById('preview-program-ipk');
  const subEl = document.getElementById('preview-program-sub');
  const progressTextEl = document.getElementById('preview-progress-text');
  const filesGridEl = document.getElementById('preview-files-grid');

  if (idEl) idEl.textContent = formatSubmissionId(latest.idPengajuan, latest.tglPengajuan);
  if (statusEl) statusEl.innerHTML = getStatusBadgeHtml(latest.status || 'Diajukan');
  if (programNameEl) programNameEl.textContent = latest.namaProgram || '-';

  const mhs = latest.mahasiswa || {};
  if (ipkEl) ipkEl.textContent = mhs.ipk != null ? `IPK ${formatIpk(mhs.ipk)}` : '';
  if (subEl) {
    const nama = mhs.nama || '-';
    const prodi = mhs.programStudi || '-';
    subEl.textContent = `${nama} \u2022 ${prodi}`;
  }

  const uploadedWajib = latest.uploadedWajib ?? 4;
  const totalWajib = latest.totalWajib ?? 4;
  if (progressTextEl) {
    progressTextEl.textContent = `${uploadedWajib} / ${totalWajib} Terunggah`;
  }

  if (filesGridEl) {
    const files = Array.isArray(latest.berkas) ? latest.berkas.slice(0, 2) : [];
    filesGridEl.innerHTML = files
      .map(
        (fileName) => `
          <div class="preview-file-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span>${escapeHtml(fileName)}</span>
          </div>
        `
      )
      .join('');
  }

  heroGridEl.classList.remove('no-preview');
  cardEl.classList.remove('hidden');
}

renderHeroPreviewIfSubmitted();
