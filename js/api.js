// Lapisan komunikasi API untuk Scholaris
// Ubah USE_MOCK menjadi false saat terhubung langsung dengan backend Java Spring Boot (/api/v1)

export const USE_MOCK = true;

const API_BASE = '/api/v1';
const STORAGE_SUBMISSIONS_KEY = 'scholaris_mock_submissions';
const STORAGE_APPLIED_KEY = 'scholaris_mock_applied_programs';

/**
 * Kelas error terstruktur untuk menampilkan pesan kesalahan dari server secara jelas
 */
export class ApiError extends Error {
  constructor(message, status = 500, errors = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

/* ==========================================================================
   DATA MOCK (digunakan saat USE_MOCK = true)
   ========================================================================== */

const MOCK_MAHASISWA = {
  nim: '254107060066',
  nama: 'Aulia Zahwa',
  email: 'aulia.zahwa@student.polinema.ac.id',
  programStudi: 'Sistem Informasi Bisnis',
  semester: 3,
  ipk: 3.84,
};

const MOCK_PROGRAMS = [
  {
    idProgram: 1,
    namaProgram: 'Beasiswa Unggulan Polinema',
    penyedia: 'Politeknik Negeri Malang',
    periodeLabel: 'Periode Genap 2026/2027',
    deskripsi: 'Bantuan pembebasan UKT penuh dan tunjangan penunjang studi untuk mahasiswa berprestasi.',
    ringkasan:
      'Beasiswa Unggulan Polinema diberikan kepada mahasiswa aktif program Diploma III dan Diploma IV Politeknik Negeri Malang yang memiliki capaian akademik unggul serta aktif berkontribusi dalam kegiatan kemahasiswaan atau riset terapan.',
    periodeBuka: '2026-12-01T00:00:00+07:00',
    periodeTutup: '2027-01-20T23:59:00+07:00',
    statusProgram: 'Dibuka',
    semesterMin: 3,
    semesterMax: 7,
    ipkMin: 3.25,
    manfaat: 'Bebas UKT + Tunjangan',
    kuota: 40,
    sudahMengajukan: false,
  },
  {
    idProgram: 2,
    namaProgram: 'Beasiswa Bank Indonesia',
    penyedia: 'Bank Indonesia',
    periodeLabel: 'Periode Genap 2026/2027',
    deskripsi: 'Dukungan biaya pendidikan dan keanggotaan komunitas Generasi Baru Indonesia (GenBI).',
    ringkasan:
      'Beasiswa Bank Indonesia merupakan dukungan biaya pendidikan dari Bank Indonesia bagi mahasiswa vokasi berprestasi sekaligus membuka kesempatan aktif dalam komunitas Generasi Baru Indonesia (GenBI).',
    periodeBuka: '2026-12-05T00:00:00+07:00',
    periodeTutup: '2027-01-15T23:59:00+07:00',
    statusProgram: 'Dibuka',
    semesterMin: 3,
    semesterMax: 6,
    ipkMin: 3.25,
    manfaat: 'Tunjangan Bulanan',
    kuota: 50,
    sudahMengajukan: false,
  },
  {
    idProgram: 3,
    namaProgram: 'Beasiswa PPA Vokasi',
    penyedia: 'Kemendikbudristek',
    periodeLabel: 'Periode Genap 2026/2027',
    deskripsi: 'Peningkatan Prestasi Akademik bagi mahasiswa aktif D3/D4 dengan IPK minimal 3,00.',
    ringkasan:
      'Program Peningkatan Prestasi Akademik (PPA) Vokasi ditujukan bagi mahasiswa aktif Politeknik Negeri Malang jenjang D3 dan D4 yang mempertahankan prestasi akademik baik.',
    periodeBuka: '2026-12-10T00:00:00+07:00',
    periodeTutup: '2027-01-30T23:59:00+07:00',
    statusProgram: 'Dibuka',
    semesterMin: 2,
    semesterMax: 7,
    ipkMin: 3.0,
    manfaat: 'Bantuan UKT',
    kuota: 80,
    sudahMengajukan: false,
  },
  {
    idProgram: 4,
    namaProgram: 'Beasiswa Djarum Plus',
    penyedia: 'Djarum Foundation',
    periodeLabel: 'Periode Genap 2026/2027',
    deskripsi: 'Dana beasiswa bulanan dan pelatihan kepemimpinan serta soft skills tingkat nasional.',
    ringkasan:
      'Djarum Beasiswa Plus menyediakan dana tunjangan pendidikan setiap bulan serta pembekalan soft skills, kepemimpinan, dan karakter bersama Beswan Djarum dari seluruh Indonesia.',
    periodeBuka: '2026-12-12T00:00:00+07:00',
    periodeTutup: '2027-02-28T23:59:00+07:00',
    statusProgram: 'Dibuka',
    semesterMin: 3,
    semesterMax: 5,
    ipkMin: 3.2,
    manfaat: 'Dana + Pelatihan',
    kuota: 25,
    // Simulasi kasus BR-02 / 409: mahasiswa sudah mengajukan program ini
    sudahMengajukan: true,
  },
  {
    idProgram: 5,
    namaProgram: 'Beasiswa KIP-Kuliah Aspirasi',
    penyedia: 'Puslapdik Kemendikbud',
    periodeLabel: 'Periode Ganjil 2026/2027',
    deskripsi: 'Pendaftaran periode ganjil telah berakhir dan sedang dalam tahap seleksi berkas.',
    ringkasan:
      'Bantuan biaya pendidikan penuh beserta biaya hidup untuk mahasiswa yang memenuhi kriteria akademik dan ekonomi pada periode ganjil.',
    periodeBuka: '2026-10-01T00:00:00+07:00',
    periodeTutup: '2026-11-15T23:59:00+07:00',
    statusProgram: 'Ditutup',
    semesterMin: 1,
    semesterMax: 7,
    ipkMin: 2.75,
    manfaat: 'Bebas UKT + Biaya Hidup',
    kuota: 60,
    sudahMengajukan: false,
  },
  {
    idProgram: 6,
    namaProgram: 'Beasiswa KSE Nasional',
    penyedia: 'Yayasan KSE',
    periodeLabel: 'Periode Ganjil 2026/2027',
    deskripsi: 'Program pembinaan mahasiswa dan bantuan biaya hidup untuk tahun akademik berjalan.',
    ringkasan:
      'Yayasan Karya Salemba Empat (KSE) memberikan dukungan biaya hidup bulanan serta program pembinaan karir dan kepemimpinan bagi mahasiswa aktif.',
    periodeBuka: '2026-09-15T00:00:00+07:00',
    periodeTutup: '2026-10-30T23:59:00+07:00',
    statusProgram: 'Ditutup',
    semesterMin: 2,
    semesterMax: 6,
    ipkMin: 3.0,
    manfaat: 'Biaya Hidup Bulanan',
    kuota: 35,
    sudahMengajukan: false,
  },
];

// 5 persyaratan berkas (4 wajib + 1 opsional) sesuai desain referensi
const MOCK_PERSYARATAN = [
  {
    idPersyaratan: 1,
    namaBerkas: 'Transkrip Nilai Semester Terakhir',
    wajib: true,
    formatIzin: 'PDF',
    maksUkuranMb: 2,
  },
  {
    idPersyaratan: 2,
    namaBerkas: 'Kartu Tanda Mahasiswa (KTM)',
    wajib: true,
    formatIzin: 'PDF,JPG',
    maksUkuranMb: 1,
  },
  {
    idPersyaratan: 3,
    namaBerkas: 'Surat Rekomendasi Ketua Jurusan TI',
    wajib: true,
    formatIzin: 'PDF',
    maksUkuranMb: 2,
  },
  {
    idPersyaratan: 4,
    namaBerkas: 'Pakta Integritas Mahasiswa',
    wajib: true,
    formatIzin: 'PDF',
    maksUkuranMb: 1,
  },
  {
    idPersyaratan: 5,
    namaBerkas: 'Sertifikat Prestasi Akademik / Non-Akademik',
    wajib: false,
    formatIzin: 'PDF,PNG',
    maksUkuranMb: 5,
  },
];

// Penyimpanan sementara sesi untuk mock pengajuan (hanya sessionStorage, tanpa localStorage)
function readSessionJson(key, fallback) {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeSessionJson(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

function getMockAppliedIds() {
  const saved = readSessionJson(STORAGE_APPLIED_KEY, []);
  return new Set(saved.map(Number));
}

function getMockSubmissionsMap() {
  const map = readSessionJson(STORAGE_SUBMISSIONS_KEY, {});
  // Sediakan data contoh SCH-2026-08419 jika bukti.html dibuka langsung untuk pratinjau
  if (!map['8419']) {
    map['8419'] = {
      idPengajuan: 8419,
      tglPengajuan: '2026-12-02T21:55:00+07:00',
      status: 'Diajukan',
      namaProgram: 'Beasiswa Unggulan Polinema',
    };
  }
  return map;
}

/* ==========================================================================
   WRAPPER FETCH TERPUSAT
   ========================================================================== */

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const payload = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    const message =
      (payload && payload.message) ||
      `Terjadi kesalahan pada server (kode ${response.status}).`;
    const errors = (payload && Array.isArray(payload.errors)) ? payload.errors : [];
    throw new ApiError(message, response.status, errors);
  }

  return payload;
}

/* ==========================================================================
   FUNGSI ENDPOINT PUBLIK
   ========================================================================== */

export async function getMahasiswaMe() {
  if (USE_MOCK) {
    return { ...MOCK_MAHASISWA };
  }
  return request('/mahasiswa/me');
}

export async function getPrograms() {
  if (USE_MOCK) {
    const appliedIds = getMockAppliedIds();
    return MOCK_PROGRAMS.map((p) => ({
      idProgram: p.idProgram,
      namaProgram: p.namaProgram,
      penyedia: p.penyedia,
      deskripsi: p.deskripsi,
      periodeBuka: p.periodeBuka,
      periodeTutup: p.periodeTutup,
      statusProgram: p.statusProgram,
      sudahMengajukan: p.sudahMengajukan || appliedIds.has(p.idProgram),
    }));
  }
  return request('/program');
}

export async function getProgramDetail(id) {
  const numId = Number(id);
  if (USE_MOCK) {
    const program = MOCK_PROGRAMS.find((p) => p.idProgram === numId);
    if (!program) {
      throw new ApiError('Program beasiswa tidak ditemukan.', 404);
    }
    const appliedIds = getMockAppliedIds();
    return {
      ...program,
      sudahMengajukan: program.sudahMengajukan || appliedIds.has(program.idProgram),
    };
  }
  return request(`/program/${encodeURIComponent(numId)}`);
}

export async function getProgramPersyaratan(id) {
  const numId = Number(id);
  if (USE_MOCK) {
    const program = MOCK_PROGRAMS.find((p) => p.idProgram === numId);
    if (!program) {
      throw new ApiError('Persyaratan program tidak ditemukan.', 404);
    }
    return MOCK_PERSYARATAN.map((item) => ({ ...item }));
  }
  return request(`/program/${encodeURIComponent(numId)}/persyaratan`);
}

export async function submitPengajuan(idProgram, filesByRequirementId, dataDiri = null) {
  const formData = new FormData();
  formData.append('idProgram', String(idProgram));

  if (dataDiri) {
    if (dataDiri.nim != null) formData.append('nim', String(dataDiri.nim));
    if (dataDiri.nama != null) formData.append('nama', String(dataDiri.nama));
    if (dataDiri.email != null) formData.append('email', String(dataDiri.email));
    if (dataDiri.programStudi != null) formData.append('programStudi', String(dataDiri.programStudi));
    if (dataDiri.semester != null) formData.append('semester', String(dataDiri.semester));
    if (dataDiri.ipk != null) formData.append('ipk', String(dataDiri.ipk));
  }

  for (const [idPersyaratan, file] of Object.entries(filesByRequirementId)) {
    if (file) {
      formData.append(`berkas_${idPersyaratan}`, file);
    }
  }

  if (USE_MOCK) {
    // Simulasi jeda jaringan singkat agar state tombol memuat terlihat realistis
    await new Promise((resolve) => setTimeout(resolve, 450));

    const numId = Number(idProgram);
    const program = MOCK_PROGRAMS.find((p) => p.idProgram === numId);
    if (!program) {
      throw new ApiError('Program beasiswa tidak ditemukan.', 404);
    }

    // Simulasi 403: Program sudah ditutup
    const isClosed =
      program.statusProgram === 'Ditutup' ||
      Date.now() > new Date(program.periodeTutup).getTime();
    if (isClosed) {
      throw new ApiError('Program ini sudah ditutup dan tidak menerima pengajuan baru.', 403);
    }

    // Simulasi 409: Mahasiswa sudah mengajukan program yang sama
    const appliedIds = getMockAppliedIds();
    if (program.sudahMengajukan || appliedIds.has(numId)) {
      throw new ApiError('Kamu sudah mengajukan program ini sebelumnya.', 409);
    }

    // Simulasi 400: Validasi data diri mahasiswa & berkas persyaratan
    const validationErrors = [];

    if (dataDiri) {
      const nimStr = String(dataDiri.nim || '').trim();
      if (!/^\d{12,}$/.test(nimStr)) {
        validationErrors.push({
          field: 'nim',
          message: 'NIM harus berupa angka minimal 12 digit.',
        });
      }

      const semStr = String(dataDiri.semester ?? '').trim();
      if (!/^\d+$/.test(semStr)) {
        validationErrors.push({
          field: 'semester',
          message: 'Semester harus berupa angka.',
        });
      } else {
        const semNum = Number(semStr);
        if (semNum < program.semesterMin || semNum > program.semesterMax) {
          validationErrors.push({
            field: 'semester',
            message: `Semester harus antara ${program.semesterMin} sampai ${program.semesterMax} sesuai syarat program.`,
          });
        }
      }

      const ipkNum = Number(String(dataDiri.ipk ?? '').replace(',', '.'));
      if (Number.isNaN(ipkNum) || ipkNum < 0 || ipkNum > 4) {
        validationErrors.push({
          field: 'ipk',
          message: 'IPK harus berupa angka antara 0,00 sampai 4,00.',
        });
      } else if (ipkNum < program.ipkMin) {
        validationErrors.push({
          field: 'ipk',
          message: `IPK minimal untuk program ini adalah ${program.ipkMin.toFixed(2).replace('.', ',')}.`,
        });
      }
    }

    for (const req of MOCK_PERSYARATAN) {
      const file = filesByRequirementId[req.idPersyaratan];
      if (!file) {
        if (req.wajib) {
          validationErrors.push({
            field: `berkas_${req.idPersyaratan}`,
            message: `Berkas wajib "${req.namaBerkas}" belum diunggah.`,
          });
        }
        continue;
      }

      const ext = (file.name.split('.').pop() || '').toUpperCase();
      const allowed = req.formatIzin
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .flatMap((s) => (s === 'JPG' ? ['JPG', 'JPEG'] : [s]));

      if (!allowed.includes(ext)) {
        validationErrors.push({
          field: `berkas_${req.idPersyaratan}`,
          message: `Format berkas tidak diizinkan untuk "${req.namaBerkas}".`,
        });
      }

      if (file.size > req.maksUkuranMb * 1024 * 1024) {
        validationErrors.push({
          field: `berkas_${req.idPersyaratan}`,
          message: `Ukuran berkas "${req.namaBerkas}" melebihi ${req.maksUkuranMb} MB.`,
        });
      }
    }

    if (validationErrors.length > 0) {
      throw new ApiError(
        validationErrors[0].message,
        400,
        validationErrors
      );
    }

    // Buat pengajuan baru (201) dan simpan di sessionStorage
    const submissions = getMockSubmissionsMap();
    const nextNumericId = 8420 + Object.keys(submissions).length;
    const mandatoryCount = MOCK_PERSYARATAN.filter((r) => r.wajib).length;
    const uploadedMandatoryCount = MOCK_PERSYARATAN.filter(
      (r) => r.wajib && Boolean(filesByRequirementId[r.idPersyaratan])
    ).length;
    const fileNames = Object.values(filesByRequirementId)
      .filter(Boolean)
      .map((file) => file.name);

    const record = {
      idPengajuan: nextNumericId,
      tglPengajuan: new Date().toISOString(),
      status: 'Diajukan',
      namaProgram: program.namaProgram,
      mahasiswa: dataDiri ? { ...dataDiri } : { ...MOCK_MAHASISWA },
      berkas: fileNames,
      uploadedWajib: uploadedMandatoryCount,
      totalWajib: mandatoryCount,
      isUserSubmitted: true,
    };

    submissions[String(nextNumericId)] = record;
    writeSessionJson(STORAGE_SUBMISSIONS_KEY, submissions);

    appliedIds.add(numId);
    writeSessionJson(STORAGE_APPLIED_KEY, Array.from(appliedIds));

    return record;
  }

  return request('/pengajuan', {
    method: 'POST',
    body: formData,
  });
}

export async function getPengajuanById(id) {
  if (USE_MOCK) {
    const submissions = getMockSubmissionsMap();
    const key = String(id || '8419');
    const found = submissions[key];
    if (!found) {
      throw new ApiError('Bukti pengajuan tidak ditemukan.', 404);
    }
    return { ...found };
  }
  return request(`/pengajuan/${encodeURIComponent(id)}`);
}

/**
 * Mengambil pengajuan terbaru yang benar-benar dikirim pengguna pada sesi ini (null jika belum ada)
 */
export function getLatestSubmission() {
  if (!USE_MOCK) return null;
  const saved = readSessionJson(STORAGE_SUBMISSIONS_KEY, {});
  const entries = Object.values(saved).filter((item) => item && item.isUserSubmitted);
  if (entries.length === 0) return null;
  return entries[entries.length - 1];
}
