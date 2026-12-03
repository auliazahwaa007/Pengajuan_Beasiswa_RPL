// Logika halaman Daftar Program Beasiswa (program.html)

import { getMahasiswaMe, getPrograms } from './api.js';
import {
  clearAlert,
  escapeHtml,
  formatShortDate,
  getProgramBadgeHtml,
  hydrateTopbarUser,
  initAppShell,
  isProgramClosed,
  renderAlert,
} from './ui.js';

initAppShell('program');

const searchInput = document.getElementById('program-search-input');
const filterButtons = document.querySelectorAll('[data-filter]');
const gridEl = document.getElementById('program-grid');
const alertEl = document.getElementById('program-alert');
const countSemuaEl = document.getElementById('count-semua');
const countDibukaEl = document.getElementById('count-dibuka');
const countDitutupEl = document.getElementById('count-ditutup');

let allPrograms = [];
let activeFilter = 'Semua';
let searchQuery = '';

function getEffectiveStatus(program) {
  return isProgramClosed(program) ? 'Ditutup' : 'Dibuka';
}

function updateCounts(programs) {
  const total = programs.length;
  const openCount = programs.filter((p) => getEffectiveStatus(p) === 'Dibuka').length;
  const closedCount = total - openCount;

  if (countSemuaEl) countSemuaEl.textContent = String(total);
  if (countDibukaEl) countDibukaEl.textContent = String(openCount);
  if (countDitutupEl) countDitutupEl.textContent = String(closedCount);
}

function renderPrograms() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = allPrograms.filter((program) => {
    const status = getEffectiveStatus(program);
    const matchesFilter = activeFilter === 'Semua' || status === activeFilter;
    const matchesSearch =
      !normalizedQuery ||
      program.namaProgram.toLowerCase().includes(normalizedQuery) ||
      program.penyedia.toLowerCase().includes(normalizedQuery);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    gridEl.innerHTML = `
      <div class="empty-state-card" style="grid-column: 1 / -1;">
        <h3>Program tidak ditemukan</h3>
        <p>Tidak ada program beasiswa yang sesuai dengan pencarian atau filter yang dipilih.</p>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = filtered
    .map((program) => {
      const effectiveStatus = getEffectiveStatus(program);
      const isClosed = effectiveStatus === 'Ditutup';
      const periodText = `Periode: ${formatShortDate(program.periodeBuka)} \u2013 ${formatShortDate(program.periodeTutup)}`;

      const actionHtml = isClosed
        ? `<button type="button" class="btn btn-primary btn-full" disabled title="Program ini sudah ditutup">Lihat Persyaratan</button>`
        : `<a href="detail.html?id=${encodeURIComponent(program.idProgram)}" class="btn btn-primary btn-full">Lihat Persyaratan</a>`;

      return `
        <article class="program-card">
          <div class="program-card-top">
            <span class="program-provider">${escapeHtml(program.penyedia)}</span>
            ${getProgramBadgeHtml(effectiveStatus)}
          </div>
          <h2 class="program-title">${escapeHtml(program.namaProgram)}</h2>
          <div class="program-period tabular-nums">${escapeHtml(periodText)}</div>
          <p class="program-desc">${escapeHtml(program.deskripsi)}</p>
          ${actionHtml}
        </article>
      `;
    })
    .join('');
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.getAttribute('data-filter') || 'Semua';
    filterButtons.forEach((item) => {
      item.classList.toggle('active', item === btn);
    });
    renderPrograms();
  });
});

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    searchQuery = event.target.value || '';
    renderPrograms();
  });
}

async function init() {
  clearAlert(alertEl);
  try {
    const [mahasiswa, programs] = await Promise.all([
      getMahasiswaMe(),
      getPrograms(),
    ]);
    hydrateTopbarUser(mahasiswa);
    allPrograms = Array.isArray(programs) ? programs : [];
    updateCounts(allPrograms);
    renderPrograms();
  } catch (err) {
    renderAlert(alertEl, err.message || 'Gagal memuat daftar program beasiswa.', 'error');
    gridEl.innerHTML = '';
  }
}

init();
