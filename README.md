# Scholaris — Portal Pengajuan Beasiswa Politeknik Negeri Malang

Front-end web untuk **Scholaris**, aplikasi pengajuan beasiswa digital mahasiswa Politeknik Negeri Malang. Dibangun menggunakan **HTML, CSS, dan Vanilla JavaScript (ES Modules)** tanpa framework maupun proses *build*, sehingga dapat langsung disajikan sebagai file statis (misalnya pada direktori `src/main/resources/static` di Java Spring Boot).

## Struktur File

```text
├── index.html          # Halaman landing
├── program.html        # Daftar program beasiswa (pencarian & filter)
├── detail.html         # Detail program, tabel persyaratan, & hitung mundur
├── formulir.html       # Formulir pengajuan & unggah berkas dinamis
├── bukti.html          # Bukti pengajuan digital
├── css/
│   └── style.css       # Stylesheet utama dengan CSS Variables
└── js/
    ├── api.js          # Lapisan komunikasi REST API & data mock (USE_MOCK)
    ├── ui.js           # Helper UI bersama (sidebar, format tanggal/ID, badge, alert)
    ├── landing.js      # Logika halaman index.html
    ├── program.js      # Logika halaman program.html
    ├── detail.js       # Logika halaman detail.html
    ├── formulir.js     # Logika halaman formulir.html
    └── bukti.js        # Logika halaman bukti.html
```

## Cara Menjalankan

### 1. Mode Statis / Lokal
Karena menggunakan ES Modules (`<script type="module">`), jalankan melalui web server lokal apa pun (bukan `file://` agar tidak terblokir CORS modul di browser):

```bash
# Contoh menggunakan Python
python3 -m http.server 8080

# Atau menggunakan Node.js
npx serve .
```

Lalu buka `http://localhost:8080/index.html`.

### 2. Integrasi dengan Java Spring Boot
1. Salin seluruh file HTML, folder `css/`, dan folder `js/` ke `src/main/resources/static/` pada proyek Spring Boot.
2. Buka `js/api.js` dan ubah konstanta berikut menjadi `false`:
   ```js
   export const USE_MOCK = false;
   ```
3. Pastikan backend menyediakan endpoint REST di bawah prefix `/api/v1`.

## Kontrak REST API (`/api/v1`)

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| `GET` | `/api/v1/mahasiswa/me` | Mengambil data mahasiswa aktif (`nim`, `nama`, `email`, `programStudi`, `semester`, `ipk`) |
| `GET` | `/api/v1/program` | Mengambil daftar seluruh program beasiswa |
| `GET` | `/api/v1/program/{id}` | Mengambil detail program beserta `kuota`, `ipkMin`, `semesterMin`, `semesterMax`, `sudahMengajukan` |
| `GET` | `/api/v1/program/{id}/persyaratan` | Mengambil daftar berkas persyaratan program |
| `POST` | `/api/v1/pengajuan` | Mengirim pengajuan (`multipart/form-data`: `idProgram` dan `berkas_{idPersyaratan}`) |
| `GET` | `/api/v1/pengajuan/{id}` | Mengambil ringkasan bukti pengajuan |

## Skenario Uji pada Mode Mock (`USE_MOCK = true`)

- **Pengajuan Normal**: Buka `Beasiswa Unggulan Polinema` (`detail.html?id=1`), lanjutkan ke formulir, unggah keempat berkas wajib, lalu kirim untuk melihat `bukti.html`.
- **Sudah Mengajukan (BR-02 / HTTP 409)**: Buka `Beasiswa Djarum Plus` (`detail.html?id=4`) untuk melihat peringatan *"Kamu sudah mengajukan program ini"* dengan tombol ajukan nonaktif.
- **Program Ditutup (BR-03 / HTTP 403)**: Buka `detail.html?id=5` atau `detail.html?id=6` untuk melihat peringatan *"Program ini sudah ditutup"* dengan tombol ajukan nonaktif.
- **Validasi Berkas (HTTP 400)**: Unggah berkas dengan ekstensi selain yang diizinkan atau melebihi batas ukuran pada `formulir.html`, atau klik **Kirim Pengajuan** saat ada berkas wajib yang belum diunggah.
