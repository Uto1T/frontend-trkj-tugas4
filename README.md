# Frontend Website TRKJ

Website Program Studi Teknik Rekayasa Komputer (TRKJ) menggunakan React, Vite, dan React Router DOM. Proyek ini mengambil data dari Backend TRKJ dan mengirim data formulir pendaftaran ke API.

## Teknologi
- React
- Vite
- JavaScript
- CSS
- React Router DOM
- Fetch API

## Menjalankan Project

Pastikan backend berjalan pada `http://localhost:3000`, kemudian jalankan frontend:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite.

## Integrasi API

Frontend mengambil data dari endpoint:
- `GET /api/dosen`
- `GET /api/berita`
- `GET /api/karir`
- `GET /api/pedoman`
- `GET /api/yudisium`

Formulir mengirim data ke endpoint:
- `POST /api/pendaftaran/proposal`
- `POST /api/pendaftaran/sidang-akhir`
- `POST /api/pendaftaran/sidang-tutup`

Alamat backend dikonfigurasi di `src/api.js` sebagai `http://localhost:3000`. Jika backend berjalan di perangkat atau alamat berbeda, sesuaikan nilai `API_BASE_URL`.

## Fitur
- Sembilan halaman dengan navigasi dan dropdown.
- Data dosen, berita, karir, pedoman, dan yudisium diambil dari API menggunakan `fetch` dalam `useEffect`.
- Tampilan status `Memuat...` dan pesan error ketika pengambilan data gagal.
- Tiga formulir pendaftaran mengirim JSON ke backend dan menampilkan pesan sukses atau error.
- Pencarian lowongan berdasarkan posisi atau nama perusahaan.
- Komponen Card dan FormPendaftaran digunakan kembali.

## Catatan
Backend menyimpan data pendaftaran di array sementara pada memori server. Data akan hilang ketika server dimulai ulang.

## Halaman Admin (Tugas 4)

Buka `http://localhost:5173/admin` lalu login dengan username `admin` dan password `admin123`.

- Tab Pendaftar: tabel pendaftar proposal, sidang akhir, dan sidang tutup; ubah status atau hapus.
- Tab Berita dan Karir: tambah, edit, dan hapus data.
- Tab Yudisium: ubah tanggal, tempat, dan syarat.

Data disimpan di memori backend dan kembali ke data awal saat backend dimulai ulang.

## Repo Frontend
https://github.com/Uto1T/frontend-trkj-tugas4