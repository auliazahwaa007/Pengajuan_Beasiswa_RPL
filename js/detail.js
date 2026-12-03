// Logika halaman Detail & Persyaratan Beasiswa (detail.html)

import { getMahasiswaMe, getProgramDetail, getProgramPersyaratan } from './api.js';
import {
  clearAlert,
  escapeHtml,
  formatDateTimeWib,
  formatIpk,
  getProgramBadgeHtml,
  getQueryParam,
  hydrateTopbarUser,
  ICONS,
  initAppShell,
  isProgramClosed,
  renderAlert,
} from './ui.js';

initAppShell('program');

const pageAlertEl = document.getElementById('detail-page-alert');
const loadingEl = document.getElementById('detail-loading');
const contentEl = document.getElementById('detail-content');

const bannerMetaEl = document.getElementById('detail-banner-meta');
const bannerBadgeEl = document.getElementById('detail-banner-badge');
const titleEl = document.getElementById('detail-program-title');
const chipsEl = document.getElementById('detail-chips');
const ringkasanEl = document.getElementById('detail-ringkasan');
const persyaratanBodyEl = document.getElementById('persyaratan-tbody');

const cdDaysEl = document.getElementById('cd-days');
const cdHoursEl = document.getElementById('cd-hours');
const cdMinutesEl = document.getElementById('cd-minutes');
const penutupanEl = document.getElementById('detail-penutupan');
const wajibCountEl = document.getElementById('detail-wajib-count');
const ruleAlertEl = document.getElementById('detail-rule-alert');
const ctaSlotEl = document.getElementById('detail-cta-slot');

let countdownTimerId = null;

function startCountdown(periodeTutupIso, closed) {
  const targetMs = new Date(periodeTutupIso).getTime();

  function tick() {
    if (closed || Number.isNaN(targetMs)) {
      cdDaysEl.textContent = '00';
      cdHoursEl.textContent = '00';
      cdMinutesEl.textContent = '00';
      return;
    }

    const diffMs = Math.max(0, targetMs - Date.now());
    const totalMinutes = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const minutes = totalMinutes % 60;

    cdDaysEl.textContent = String(days).padStart(2, '0');
    cdHoursEl.textContent = String(hours).padStart(2, '0');
    cdMinutesEl.textContent = String(minutes).padStart(2, '0');

    if (diffMs <= 0 && countdownTimerId) {
      clearInterval(countdownTimerId);
    }
  }

  tick();
  if (!closed) {
    countdownTimerId = window.setInterval(tick, 1000);
  }
}

function renderDetail(program, persyaratanList) {
  const closed = isProgramClosed(program);
  const effectiveStatus = closed ? 'Ditutup' : 'Dibuka';
  const periodeLabel = program.periodeLabel || 'Periode 2026/2027';

  document.title = `${program.namaProgram} — Scholaris`;

  bannerMetaEl.textContent = `${program.penyedia} \u2022 ${periodeLabel}`;
  bannerBadgeEl.innerHTML = getProgramBadgeHtml(effectiveStatus);
  titleEl.textContent = program.namaProgram;

  const chips = [
    `Semester ${program.semesterMin}\u2013${program.semesterMax}`,
    `Min. IPK ${formatIpk(program.ipkMin)}`,
    program.manfaat || 'Bantuan Pendidikan',
    `Kuota ${program.kuota} Mahasiswa`,
  ];

  chipsEl.innerHTML = chips
    .map((label) => `<span class="detail-chip">${escapeHtml(label)}</span>`)
    .join('');

  ringkasanEl.textContent = program.ringkasan || program.deskripsi || '-';

  persyaratanBodyEl.innerHTML = persyaratanList
    .map((item) => {
      const sifatBadge = item.wajib
        ? '<span class="badge badge-wajib">Wajib</span>'
        : '<span class="badge badge-opsional">Opsional</span>';
      const formattedFormat = String(item.formatIzin || '')
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean)
        .join(' / ');

      return `
        <tr>
          <td class="req-name-cell">${escapeHtml(item.namaBerkas)}</td>
          <td>${sifatBadge}</td>
          <td class="req-format-cell">${escapeHtml(formattedFormat)}</td>
          <td class="tabular-nums">${escapeHtml(item.maksUkuranMb)} MB</td>
        </tr>
      `;
    })
    .join('');

  const wajibTotal = persyaratanList.filter((item) => item.wajib).length;
  penutupanEl.textContent = formatDateTimeWib(program.periodeTutup, { shortMonth: true });
  wajibCountEl.textContent = `${wajibTotal} Dokumen`;

  startCountdown(program.periodeTutup, closed);

  // Aturan bisnis BR-03 (program ditutup) & BR-02 (sudah mengajukan)
  clearAlert(ruleAlertEl);

  if (closed) {
    renderAlert(ruleAlertEl, 'Program ini sudah ditutup', 'error');
    ctaSlotEl.innerHTML = `
      <button type="button" class="btn btn-primary btn-full" disabled>
        <span>Ajukan Sekarang</span>
        ${ICONS.arrowRight}
      </button>
    `;
  } else if (program.sudahMengajukan) {
    renderAlert(ruleAlertEl, 'Kamu sudah mengajukan program ini', 'warning');
    ctaSlotEl.innerHTML = `
      <button type="button" class="btn btn-primary btn-full" disabled>
        <span>Ajukan Sekarang</span>
        ${ICONS.arrowRight}
      </button>
    `;
  } else {
    ctaSlotEl.innerHTML = `
      <a href="formulir.html?id=${encodeURIComponent(program.idProgram)}" class="btn btn-primary btn-full">
        <span>Ajukan Sekarang</span>
        ${ICONS.arrowRight}
      </a>
    `;
  }
}

async function init() {
  const programId = getQueryParam('id') || '1';
  clearAlert(pageAlertEl);

  try {
    const [mahasiswa, program, persyaratan] = await Promise.all([
      getMahasiswaMe(),
      getProgramDetail(programId),
      getProgramPersyaratan(programId),
    ]);

    hydrateTopbarUser(mahasiswa);
    renderDetail(program, Array.isArray(persyaratan) ? persyaratan : []);
    loadingEl.classList.add('hidden');
    contentEl.classList.remove('hidden');
  } catch (err) {
    loadingEl.classList.add('hidden');
    renderAlert(pageAlertEl, err.message || 'Gagal memuat detail program beasiswa.', 'error');
  }
}

window.addEventListener('beforeunload', () => {
  if (countdownTimerId) clearInterval(countdownTimerId);
});

init();
