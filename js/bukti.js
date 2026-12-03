// Logika halaman Bukti Pengajuan Digital (bukti.html)

import { getMahasiswaMe, getPengajuanById } from './api.js';
import {
  clearAlert,
  formatDateTimeWib,
  formatSubmissionId,
  getQueryParam,
  getStatusBadgeHtml,
  hydrateTopbarUser,
  initAppShell,
  renderAlert,
} from './ui.js';

initAppShell('pengajuan');

const alertEl = document.getElementById('receipt-alert');
const cardEl = document.getElementById('receipt-card');
const receiptIdEl = document.getElementById('receipt-id');
const receiptDateEl = document.getElementById('receipt-date');
const receiptProgramEl = document.getElementById('receipt-program');
const receiptStatusEl = document.getElementById('receipt-status');

async function init() {
  const submissionId = getQueryParam('id') || '8419';
  clearAlert(alertEl);

  try {
    const [mahasiswa, pengajuan] = await Promise.all([
      getMahasiswaMe(),
      getPengajuanById(submissionId),
    ]);

    hydrateTopbarUser(mahasiswa);

    receiptIdEl.textContent = formatSubmissionId(pengajuan.idPengajuan, pengajuan.tglPengajuan);
    receiptDateEl.textContent = formatDateTimeWib(pengajuan.tglPengajuan);
    receiptProgramEl.textContent = pengajuan.namaProgram || '-';
    receiptStatusEl.innerHTML = getStatusBadgeHtml(pengajuan.status || 'Diajukan');
  } catch (err) {
    cardEl.classList.add('hidden');
    renderAlert(alertEl, err.message || 'Data bukti pengajuan tidak ditemukan.', 'error');
  }
}

init();
