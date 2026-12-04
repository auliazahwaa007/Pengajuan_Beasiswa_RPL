// Logika halaman Formulir Pengajuan Beasiswa (formulir.html)

import {
  getMahasiswaMe,
  getProgramDetail,
  getProgramPersyaratan,
  submitPengajuan,
} from './api.js';
import {
  clearAlert,
  escapeHtml,
  formatFileSize,
  formatIpk,
  getQueryParam,
  hydrateTopbarUser,
  ICONS,
  initAppShell,
  isProgramClosed,
  renderAlert,
} from './ui.js';

initAppShell('program');

const backToDetailLink = document.getElementById('back-to-detail-link');
const subtitleEl = document.getElementById('form-program-subtitle');
const serverAlertEl = document.getElementById('form-server-alert');
const loadingEl = document.getElementById('form-loading');
const formEl = document.getElementById('pengajuan-form');

const fieldNim = document.getElementById('field-nim');
const fieldNama = document.getElementById('field-nama');
const fieldEmail = document.getElementById('field-email');
const fieldProdi = document.getElementById('field-prodi');
const fieldSemester = document.getElementById('field-semester');
const fieldIpk = document.getElementById('field-ipk');

const hintSemesterEl = document.getElementById('hint-semester');
const hintIpkEl = document.getElementById('hint-ipk');

const errorEls = {
  nim: document.getElementById('error-nim'),
  nama: document.getElementById('error-nama'),
  email: document.getElementById('error-email'),
  programStudi: document.getElementById('error-prodi'),
  semester: document.getElementById('error-semester'),
  ipk: document.getElementById('error-ipk'),
};

const inputEls = {
  nim: fieldNim,
  nama: fieldNama,
  email: fieldEmail,
  programStudi: fieldProdi,
  semester: fieldSemester,
  ipk: fieldIpk,
};

const uploadListEl = document.getElementById('upload-list');
const confirmTitleEl = document.getElementById('confirm-summary-title');
const confirmSubEl = document.getElementById('confirm-summary-sub');
const submitBtn = document.getElementById('submit-pengajuan-btn');

const step1El = document.getElementById('step-1');
const step1CircleEl = document.getElementById('step-1-circle');
const step1TopEl = document.getElementById('step-1-top');
const step2El = document.getElementById('step-2');
const step2CircleEl = document.getElementById('step-2-circle');
const step2TopEl = document.getElementById('step-2-top');
const step3El = document.getElementById('step-3');
const step3TopEl = document.getElementById('step-3-top');

let currentProgram = null;
let currentMahasiswa = null;
let requirements = [];
const selectedFiles = {};
const fileErrors = {};
const touchedDataFields = {};
let isSubmitting = false;

/* ==========================================================================
   VALIDASI DATA DIRI MAHASISWA
   ========================================================================== */

function validateStudentField(key) {
  const value = String(inputEls[key]?.value || '').trim();

  if (key === 'nim') {
    if (!value) return 'NIM wajib diisi.';
    if (/[^0-9]/.test(value)) return 'NIM hanya boleh berisi angka.';
    if (value.length < 12) return 'NIM harus berisi minimal 12 angka.';
    return null;
  }

  if (key === 'nama') {
    if (!value) return 'Nama lengkap wajib diisi.';
    if (value.length < 3) return 'Nama lengkap minimal 3 karakter.';
    return null;
  }

  if (key === 'email') {
    if (!value) return 'Email kampus wajib diisi.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Format email kampus tidak valid.';
    }
    return null;
  }

  if (key === 'programStudi') {
    if (!value) return 'Program studi wajib diisi.';
    return null;
  }

  if (key === 'semester') {
    if (!value) return 'Semester wajib diisi.';
    if (!/^\d+$/.test(value)) return 'Semester harus berupa angka.';
    const semNum = Number(value);
    if (semNum < 1 || semNum > 14) {
      return 'Semester harus bernilai antara 1 sampai 14.';
    }
    if (
      currentProgram &&
      currentProgram.semesterMin != null &&
      currentProgram.semesterMax != null &&
      (semNum < Number(currentProgram.semesterMin) || semNum > Number(currentProgram.semesterMax))
    ) {
      return `Semester untuk program ini minimal ${currentProgram.semesterMin} dan maksimal ${currentProgram.semesterMax}.`;
    }
    return null;
  }

  if (key === 'ipk') {
    if (!value) return 'IPK terakhir wajib diisi.';
    const normalized = value.replace(',', '.');
    if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
      return 'IPK harus berupa angka desimal yang valid (contoh: 3,50).';
    }
    const ipkNum = Number(normalized);
    if (Number.isNaN(ipkNum) || ipkNum < 0 || ipkNum > 4) {
      return 'IPK harus bernilai antara 0,00 sampai 4,00.';
    }
    if (currentProgram && currentProgram.ipkMin != null && ipkNum < Number(currentProgram.ipkMin)) {
      return `IPK minimal untuk program ini adalah ${formatIpk(currentProgram.ipkMin)}.`;
    }
    return null;
  }

  return null;
}

function setFieldError(key, message) {
  const input = inputEls[key];
  const errEl = errorEls[key];
  if (!input || !errEl) return;

  if (message) {
    input.classList.add('has-error');
    input.setAttribute('aria-invalid', 'true');
    errEl.innerHTML = `${ICONS.alertCircle}<span>${escapeHtml(message)}</span>`;
    errEl.classList.remove('hidden');
  } else {
    input.classList.remove('has-error');
    input.removeAttribute('aria-invalid');
    errEl.innerHTML = '';
    errEl.classList.add('hidden');
  }
}

function isAllStudentDataValid() {
  return Object.keys(inputEls).every((key) => validateStudentField(key) === null);
}

function validateAllStudentDataAndRender() {
  let firstInvalidKey = null;

  for (const key of Object.keys(inputEls)) {
    touchedDataFields[key] = true;
    const msg = validateStudentField(key);
    setFieldError(key, msg);
    if (msg && firstInvalidKey === null) {
      firstInvalidKey = key;
    }
  }

  if (firstInvalidKey !== null) {
    const targetInput = inputEls[firstInvalidKey];
    if (targetInput) {
      targetInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetInput.focus({ preventScroll: true });
    }
    return false;
  }

  return true;
}

function getStudentFormPayload() {
  return {
    nim: fieldNim.value.trim(),
    nama: fieldNama.value.trim(),
    email: fieldEmail.value.trim(),
    programStudi: fieldProdi.value.trim(),
    semester: Number(fieldSemester.value.trim()),
    ipk: Number(fieldIpk.value.trim().replace(',', '.')),
  };
}

function bindStudentFieldEvents() {
  for (const key of Object.keys(inputEls)) {
    const input = inputEls[key];
    if (!input) continue;

    input.addEventListener('input', () => {
      const val = input.value;
      const hasInvalidNumericChar =
        (key === 'nim' && /[^0-9]/.test(val)) ||
        (key === 'semester' && /[^0-9]/.test(val)) ||
        (key === 'ipk' && /[^0-9.,]/.test(val));

      if (hasInvalidNumericChar) {
        touchedDataFields[key] = true;
      }

      if (touchedDataFields[key] || input.classList.contains('has-error')) {
        setFieldError(key, validateStudentField(key));
      }
      updateStepperAndConfirmation();
    });

    input.addEventListener('blur', () => {
      touchedDataFields[key] = true;
      setFieldError(key, validateStudentField(key));
      updateStepperAndConfirmation();
    });
  }
}

/* ==========================================================================
   VALIDASI & UNGGAH BERKAS PERSYARATAN
   ========================================================================== */

function getAllowedExtensions(formatIzin) {
  return String(formatIzin || '')
    .split(',')
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean)
    .flatMap((ext) => (ext === 'JPG' ? ['JPG', 'JPEG'] : [ext]));
}

function getAcceptAttribute(formatIzin) {
  return getAllowedExtensions(formatIzin)
    .map((ext) => `.${ext.toLowerCase()}`)
    .join(',');
}

function formatFormatDisplay(formatIzin) {
  return String(formatIzin || '')
    .split(',')
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean)
    .join(' / ');
}

function validateFileForRequirement(file, req) {
  const allowedExts = getAllowedExtensions(req.formatIzin);
  const ext = (file.name.split('.').pop() || '').toUpperCase();

  if (!allowedExts.includes(ext)) {
    return 'Format berkas tidak diizinkan';
  }

  const maxBytes = Number(req.maksUkuranMb) * 1024 * 1024;
  if (file.size > maxBytes) {
    return `Ukuran melebihi ${req.maksUkuranMb} MB`;
  }

  return null;
}

function updateStepperAndConfirmation() {
  const dataValid = isAllStudentDataValid();
  const mandatoryReqs = requirements.filter((r) => r.wajib);
  const totalMandatory = mandatoryReqs.length;
  const uploadedMandatory = mandatoryReqs.filter((r) => Boolean(selectedFiles[r.idPersyaratan])).length;
  const allMandatoryDone = totalMandatory > 0 ? uploadedMandatory === totalMandatory : true;

  // Langkah 1: Data Diri
  if (dataValid) {
    step1El.classList.remove('is-active');
    step1El.classList.add('is-done');
    step1CircleEl.innerHTML = ICONS.check;
    step1TopEl.textContent = 'Langkah 1';
  } else {
    step1El.classList.remove('is-done');
    step1El.classList.add('is-active');
    step1CircleEl.textContent = '1';
    step1TopEl.textContent = 'Langkah 1 \u2022 Aktif';
  }

  // Langkah 2 & 3: Unggah Berkas dan Konfirmasi
  if (!dataValid) {
    step2El.classList.remove('is-active', 'is-done');
    step2CircleEl.textContent = '2';
    step2TopEl.textContent = 'Langkah 2';

    step3El.classList.remove('is-active');
    step3TopEl.textContent = 'Langkah 3';
  } else if (allMandatoryDone) {
    step2El.classList.remove('is-active');
    step2El.classList.add('is-done');
    step2CircleEl.innerHTML = ICONS.check;
    step2TopEl.textContent = 'Langkah 2';

    step3El.classList.add('is-active');
    step3TopEl.textContent = 'Langkah 3 \u2022 Aktif';
  } else {
    step2El.classList.add('is-active');
    step2El.classList.remove('is-done');
    step2CircleEl.textContent = '2';
    step2TopEl.textContent = 'Langkah 2 \u2022 Aktif';

    step3El.classList.remove('is-active');
    step3TopEl.textContent = 'Langkah 3';
  }

  const displayName = fieldNama.value.trim() || 'Lengkapi Data Diri';
  if (currentProgram) {
    confirmTitleEl.textContent = `${displayName} \u2022 ${currentProgram.namaProgram}`;
  }

  let hintText = 'Semua berkas dan data diri siap dikirim.';
  if (!dataValid) {
    hintText = 'Periksa kembali data diri mahasiswa sebelum mengirim.';
  } else if (!allMandatoryDone) {
    hintText = 'Lengkapi berkas yang kurang sebelum mengirim.';
  }

  confirmSubEl.textContent =
    `${uploadedMandatory} dari ${totalMandatory} berkas wajib telah terunggah \u2022 ${hintText}`;
}

function renderUploadZones() {
  uploadListEl.innerHTML = requirements
    .map((req) => {
      const id = req.idPersyaratan;
      const file = selectedFiles[id];
      const errMsg = fileErrors[id];
      const sifatLabel = req.wajib ? 'Wajib' : 'Opsional';
      const formatDisplay = formatFormatDisplay(req.formatIzin);
      const acceptAttr = getAcceptAttribute(req.formatIzin);

      const errorHtml = errMsg
        ? `<div class="upload-inline-error" role="alert">${ICONS.alertCircle}<span>${escapeHtml(errMsg)}</span></div>`
        : '';

      if (file) {
        return `
          <div class="upload-zone-wrap" data-req-wrap="${id}">
            <div class="uploaded-file-card">
              <div class="uploaded-file-top">
                <div>
                  <div class="uploaded-doc-name">${escapeHtml(req.namaBerkas)}</div>
                  <div class="uploaded-file-meta tabular-nums">${escapeHtml(file.name)} &bull; ${escapeHtml(formatFileSize(file.size))}</div>
                </div>
                <button
                  type="button"
                  class="btn-remove-file"
                  data-remove-id="${id}"
                  aria-label="Hapus berkas ${escapeHtml(req.namaBerkas)}"
                >
                  ${ICONS.trash2}
                  <span>Hapus</span>
                </button>
              </div>
              <div class="upload-progress-track" aria-hidden="true">
                <div class="upload-progress-fill"></div>
              </div>
            </div>
            ${errorHtml}
          </div>
        `;
      }

      return `
        <div class="upload-zone-wrap" data-req-wrap="${id}">
          <div class="upload-dropzone ${errMsg ? 'has-error' : ''}" data-dropzone-id="${id}">
            <input
              type="file"
              id="input-berkas-${id}"
              class="upload-file-input"
              accept="${escapeHtml(acceptAttr)}"
              data-file-id="${id}"
              aria-label="Unggah ${escapeHtml(req.namaBerkas)} (${sifatLabel})"
            />
            <div class="upload-dropzone-icon">${ICONS.uploadCloud}</div>
            <div class="upload-dropzone-title">${escapeHtml(req.namaBerkas)} (${sifatLabel})</div>
            <div class="upload-dropzone-hint">
              Seret dan lepas file ${escapeHtml(formatDisplay)} di sini, atau klik untuk memilih (Maks. ${escapeHtml(req.maksUkuranMb)} MB)
            </div>
          </div>
          ${errorHtml}
        </div>
      `;
    })
    .join('');

  bindUploadZoneEvents();
  updateStepperAndConfirmation();
}

function handleChosenFile(reqId, file) {
  const req = requirements.find((r) => r.idPersyaratan === reqId);
  if (!req || !file) return;

  const validationError = validateFileForRequirement(file, req);
  if (validationError) {
    delete selectedFiles[reqId];
    fileErrors[reqId] = validationError;
  } else {
    selectedFiles[reqId] = file;
    delete fileErrors[reqId];
  }

  renderUploadZones();
}

function bindUploadZoneEvents() {
  uploadListEl.querySelectorAll('[data-file-id]').forEach((input) => {
    input.addEventListener('change', (event) => {
      const id = Number(input.getAttribute('data-file-id'));
      const file = event.target.files && event.target.files[0];
      if (file) handleChosenFile(id, file);
    });
  });

  uploadListEl.querySelectorAll('[data-dropzone-id]').forEach((zone) => {
    const id = Number(zone.getAttribute('data-dropzone-id'));

    zone.addEventListener('dragover', (event) => {
      event.preventDefault();
      zone.classList.add('is-dragover');
    });

    zone.addEventListener('dragleave', () => {
      zone.classList.remove('is-dragover');
    });

    zone.addEventListener('drop', (event) => {
      event.preventDefault();
      zone.classList.remove('is-dragover');
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) handleChosenFile(id, file);
    });
  });

  uploadListEl.querySelectorAll('[data-remove-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-remove-id'));
      delete selectedFiles[id];
      delete fileErrors[id];
      renderUploadZones();
    });
  });
}

function validateAllFilesBeforeSubmit() {
  let firstMissingId = null;

  for (const req of requirements) {
    const file = selectedFiles[req.idPersyaratan];
    if (!file) {
      if (req.wajib) {
        fileErrors[req.idPersyaratan] = `Berkas wajib "${req.namaBerkas}" belum diunggah.`;
        if (firstMissingId === null) firstMissingId = req.idPersyaratan;
      }
      continue;
    }

    const err = validateFileForRequirement(file, req);
    if (err) {
      fileErrors[req.idPersyaratan] = err;
      if (firstMissingId === null) firstMissingId = req.idPersyaratan;
    } else {
      delete fileErrors[req.idPersyaratan];
    }
  }

  if (firstMissingId !== null) {
    renderUploadZones();
    const targetWrap = uploadListEl.querySelector(`[data-req-wrap="${firstMissingId}"]`);
    if (targetWrap) {
      targetWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return false;
  }

  return true;
}

function setSubmittingState(loading) {
  isSubmitting = loading;
  submitBtn.disabled = loading;

  if (loading) {
    submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>Mengirim Pengajuan...</span>`;
  } else {
    submitBtn.innerHTML = `<span>Kirim Pengajuan</span>${ICONS.send}`;
  }
}

formEl.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (isSubmitting || !currentProgram) return;

  clearAlert(serverAlertEl);

  // 1. Validasi Data Diri Mahasiswa (NIM min 12 angka, Semester angka & sesuai syarat, IPK min sesuai program)
  const isDataValid = validateAllStudentDataAndRender();
  if (!isDataValid) {
    updateStepperAndConfirmation();
    return;
  }

  // 2. Validasi seluruh berkas persyaratan
  const areFilesValid = validateAllFilesBeforeSubmit();
  if (!areFilesValid) return;

  setSubmittingState(true);

  try {
    const result = await submitPengajuan(
      currentProgram.idProgram,
      selectedFiles,
      getStudentFormPayload()
    );
    window.location.href = `bukti.html?id=${encodeURIComponent(result.idPengajuan)}`;
  } catch (err) {
    // Tampilkan error dari server (400 / 403 / 409 / 422) pada alert atas formulir
    renderAlert(serverAlertEl, err.message || 'Gagal mengirim pengajuan.', 'error');

    if (Array.isArray(err.errors)) {
      for (const item of err.errors) {
        const fileMatch = String(item.field || '').match(/^berkas_(\d+)$/);
        if (fileMatch) {
          fileErrors[Number(fileMatch[1])] = item.message;
        } else if (inputEls[item.field]) {
          setFieldError(item.field, item.message);
        }
      }
      renderUploadZones();
    }

    serverAlertEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setSubmittingState(false);
  }
});

async function init() {
  const programId = getQueryParam('id') || '1';
  if (backToDetailLink) {
    backToDetailLink.href = `detail.html?id=${encodeURIComponent(programId)}`;
  }

  clearAlert(serverAlertEl);

  try {
    const [mahasiswa, program, reqList] = await Promise.all([
      getMahasiswaMe(),
      getProgramDetail(programId),
      getProgramPersyaratan(programId),
    ]);

    currentMahasiswa = mahasiswa;
    currentProgram = program;
    requirements = Array.isArray(reqList) ? reqList : [];

    hydrateTopbarUser(mahasiswa);
    subtitleEl.textContent = `Program: ${program.namaProgram}`;
    document.title = `Formulir Pengajuan — ${program.namaProgram}`;

    // Tampilkan petunjuk syarat program pada Semester dan IPK
    if (hintSemesterEl && program.semesterMin != null && program.semesterMax != null) {
      hintSemesterEl.textContent = `Angka (Smt ${program.semesterMin}\u2013${program.semesterMax})`;
    }
    if (hintIpkEl && program.ipkMin != null) {
      hintIpkEl.textContent = `Min. IPK ${formatIpk(program.ipkMin)}`;
    }

    // Mulai seluruh kolom input Data Diri Mahasiswa dalam keadaan kosong agar diisi oleh pengguna
    fieldNim.value = '';
    fieldNama.value = '';
    fieldEmail.value = '';
    fieldProdi.value = '';
    fieldSemester.value = '';
    fieldIpk.value = '';

    bindStudentFieldEvents();
    renderUploadZones();

    // Tampilkan peringatan jika program sudah ditutup atau sudah diajukan
    if (isProgramClosed(program)) {
      renderAlert(serverAlertEl, 'Program ini sudah ditutup dan tidak menerima pengajuan baru.', 'error');
      submitBtn.disabled = true;
    } else if (program.sudahMengajukan) {
      renderAlert(serverAlertEl, 'Kamu sudah mengajukan program ini sebelumnya.', 'warning');
    }

    loadingEl.classList.add('hidden');
    formEl.classList.remove('hidden');
  } catch (err) {
    loadingEl.classList.add('hidden');
    renderAlert(serverAlertEl, err.message || 'Gagal memuat formulir pengajuan.', 'error');
  }
}

init();
