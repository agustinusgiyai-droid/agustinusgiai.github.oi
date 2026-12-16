# Website Agustinus Giai — versi 4

Website statis HTML + CSS + JavaScript untuk GitHub Pages, tanpa Jekyll.

## Peta situs (cabang halaman)
```
index.html        Beranda — pintu masuk, tautan ke semua cabang
├── profil.html      Profil (biru)
├── penelitian.html  Penelitian (hijau)
├── mengajar.html    Mata kuliah (kuning)
├── publikasi.html   Publikasi (coklat)
├── kegiatan.html    Pelatihan & kegiatan (hijau)
└── kontak.html      Kontak (biru)
404.html          halaman alamat salah
```
Setiap halaman cabang punya jejak navigasi (Beranda › Halaman) dan tombol Sebelumnya/Selanjutnya.

## Folder
- `css/style.css` — warna, huruf, tata letak
- `js/data.js` — **ISI WEBSITE**: publikasi, mata kuliah, penelitian, kegiatan, email, SINTA, Scopus
- `js/main.js` — logika tampilan (tidak perlu diubah)
- `assets/ornamen/` — ornamen Papua (digambar sendiri):
  - `spiral.svg` spiral ganda + gigi segitiga (lukisan kulit kayu Sentani & ukiran)
  - `zigzag.svg` pita segitiga berselang
  - `noken.svg` jaring anyaman noken
  - `sentani.svg` ikan & kadal bergaya lukisan kulit kayu Sentani
  - `perisai.svg` panel bergaya perisai ukir pesisir selatan Papua
- `images/profil.jpg` — foto Bapak (unggah sendiri)
- `files/` — PDF (CV, RPS, modul)
- `_build.py` — pembuat halaman HTML (opsional; hanya dipakai bila ingin mengubah kerangka semua halaman sekaligus)

## Memasang di GitHub Pages
1. Repositori **public** `agustinusgiai.github.io`.
2. **Add file → Upload files**, seret **seluruh isi** folder (termasuk `css`, `js`, `assets`, `images`, `files`) → **Commit changes**.
3. Bila `.nojekyll` tidak ikut: **Add file → Create new file**, nama `.nojekyll`, kosong.
4. **Settings → Pages → Deploy from a branch → main / (root) → Save.** Tunggu 1–3 menit.

## Memakai branch Git (opsional, untuk mencoba perubahan dengan aman)
- Buat branch `uji` dari `main` (tombol branch di kiri atas repositori → ketik `uji` → Create branch).
- Edit di branch `uji`; website daring tetap memakai `main`.
- Bila sudah yakin: **Pull requests → New → base: main, compare: uji → Merge**.

## Memperbarui isi
Ubah `js/data.js` di GitHub (ikon pensil) → Commit. Kosongkan `""` untuk menyembunyikan tombol SINTA/Scopus/email.

## Baru di versi 3
### Toko buku (Beranda)
- Empat buku tampil di Beranda, masing-masing dengan tombol **Pesan via WhatsApp** ke +62 812 9667 1081 (pesan otomatis berisi judul buku), plus tombol hijau melayang "Pesan buku".
- Harga: Perpindahan Panas Rp 150.000, Teori Energi Rp 180.000, Proses Termodinamika Rp 180.000, Manajemen Termal Rp 200.000. Harga ikut tercantum di pesan WhatsApp.
- Ubah judul, deskripsi, harga, atau nomor di `js/data.js` (bagian `BUKU` dan `PROFIL.whatsapp`).
- Sampul asli keempat buku ada di `images/buku/`. Untuk mengganti, unggah gambar baru dengan nama yang sama. Bila kolom `sampul` dikosongkan, website menggambar sampul berwarna otomatis.

### Dokumen kuliah berkode (halaman Mata Kuliah)
- Setiap dokumen (RPS, Materi kuliah, Buku latihan) punya tombol bergembok. Mahasiswa mengklik dokumen yang diperlukan, memasukkan kode akses, lalu tombol **Unduh PDF** muncul **hanya untuk dokumen itu**. Untuk dokumen lain, kode diminta lagi; kode tidak diingat browser.
- Setiap tautan Google Drive dienkripsi **sendiri-sendiri** di `js/dokumen.js` (AES-256-GCM, kunci dari kode akses dengan PBKDF2). Tanpa kode, tautannya tidak terbaca di kode sumber.
- Menambah atau mengganti dokumen:
  1. Di Google Drive, bagikan PDF: **Siapa saja yang memiliki link → Pelihat**, lalu salin link.
  2. Buka `https://agustinusgiai.github.io/alat/kunci-dokumen.html`, masukkan kode, isi tautan per mata kuliah, klik **Kunci dokumen**.
  3. Salin hasilnya ke `js/dokumen.js` di GitHub → Commit.
- Mengganti kode akses: lakukan langkah yang sama dan isi kode baru pada kolom kode.
- Penting: ini perlindungan ringan. Siapa pun yang tahu kode atau menerima tautan Drive dari teman tetap dapat membuka file. Untuk dokumen yang benar-benar rahasia, batasi akses di Google Drive ke akun tertentu.

### Tautan artikel jurnal (halaman Publikasi)
- Judul dan tombol **Baca artikel di website jurnal** membuka halaman artikel di website jurnalnya.
- Kesembilan artikel jurnal sudah tertaut ke halaman aslinya. Artikel baru tanpa `url:` otomatis diarahkan ke pencarian Google Scholar.

### Foto
- `images/profil.jpg` (halaman Profil) dan `images/profil-bulat.jpg` (lingkaran di Beranda) sudah diolah dengan pewarnaan sinematik. Untuk mengganti, unggah foto baru dengan nama yang sama.

## UAS daring — Pemrograman Komputer (LaTeX & Python)
- Halaman: `uas-pk.html` (tombol "Ujian Akhir Semester" pada kartu mata kuliah di halaman Mengajar).
- 50 soal (25 LaTeX + 25 Python), pilihan A–E, 60 menit, 10 paket urutan soal & pilihan berbeda (kode UAS001–UAS010).
- Mahasiswa wajib mengisi Nama Lengkap, NIM, dan kode masuk. NIM + kode diperiksa terhadap daftar peserta (disimpan sebagai sidik SHA-256, bukan teks).
- Soal dan kunci jawaban TIDAK disimpan di website. Keduanya ada di server Google Apps Script milik dosen (berkas Kode_Apps_Script_UAS.gs, rahasia). Browser hanya menerima teks soal setelah NIM dan kode masuk pribadi cocok; nilai dihitung di server.
- Isi alamat Web App di `js/uas-config.js` (`endpoint`). Langkah lengkap ada di lembar "Petunjuk" berkas Excel rekap.
- Membuka/menutup UAS, durasi, dan izin mengerjakan ulang diatur di lembar Pengaturan dan Izin Ulang pada Google Sheet dosen.
- Jangan pernah mengunggah berkas berisi soal, kunci, atau kode masuk ke repositori ini.
- Batas pengamanan: ujian berjalan di browser mahasiswa. Mahasiswa yang mahir dapat membuka kunci jawaban lewat alat pengembang setelah masuk dengan kodenya. Untuk ujian bernilai besar, awasi di kelas.

## UAS Kalkulus I
- Halaman: `uas-kalkulus.html` (tombol "Ujian Akhir Semester" pada kartu Kalkulus I di halaman Mengajar).
- 20 pilihan ganda + 3 essay hitungan, 120 menit; essay dilengkapi palet simbol matematika.
- Soal dan kunci TIDAK ada di website; keduanya di server Google Apps Script terpisah (Kode_Apps_Script_UAS_Kalkulus_I.gs, rahasia).
- Isi alamat Web App di `js/uas-kal-config.js` (`endpoint`).
