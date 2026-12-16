/* =====================================================================
   DATA WEBSITE — cukup edit file ini untuk memperbarui isi website.
   Setiap entri dipisah koma. Teks di antara tanda kutip "..." boleh diubah.
   ===================================================================== */

/* --- Identitas & tautan (kosongkan "" bila belum ada; tombolnya disembunyikan) --- */
var PROFIL = {
  email:    "",              // contoh: "agustinus.giai@uncen.ac.id"
  whatsapp: "6281296671081", // nomor WhatsApp untuk pemesanan buku, tanpa + dan spasi
  sinta:    "",              // contoh: "https://sinta.kemdiktisaintek.go.id/authors/profile/1234567"
  scopus:   ""               // contoh: "https://www.scopus.com/authid/detail.uri?authorId=..."
};

/* --- Buku yang dijual. sampul: isi "images/buku/nama.jpg" bila sudah punya foto sampul asli;
       bila kosong, website menggambar sampul berwarna otomatis. harga: misalnya "Rp 150.000" --- */
var BUKU = [
  { id: "perpindahan-panas", judul: "Termodinamika II", sub: "Perpindahan Panas · Jilid 1", warna: "biru",
    penerbit: "Pustaka Larasan, 2025 · 160 halaman", harga: "Rp 150.000", sampul: "images/buku/perpindahan-panas.jpg",
    isi: "Ringkasan rumus, kumpulan soal, dan jawaban perpindahan panas: konduksi, konveksi, dan radiasi, disusun untuk latihan mahasiswa teknik." },
  { id: "teori-energi", judul: "Termodinamika I", sub: "Teori Energi · Jilid 2", warna: "hijau",
    penerbit: "Untuk persiapan ujian mahasiswa dan umum", harga: "Rp 180.000", sampul: "images/buku/teori-energi.jpg",
    isi: "Ringkasan rumus, kumpulan soal, dan jawaban tentang energi, kerja, kalor, dan hukum pertama termodinamika." },
  { id: "proses-termodinamika", judul: "Termodinamika II", sub: "Proses Termodinamika", warna: "coklat",
    penerbit: "Untuk persiapan ujian mahasiswa dan umum", harga: "Rp 180.000", sampul: "images/buku/proses-termodinamika.jpg",
    isi: "Ringkasan rumus, kumpulan soal, dan jawaban proses termodinamika: siklus daya, diagram T–s, eksergi, dan udara lembap." },
  { id: "manajemen-termal", judul: "Manajemen Termal", sub: "Komponen dan Peralatan", warna: "kuning",
    penerbit: "Untuk persiapan ujian mahasiswa dan praktisi teknik", harga: "Rp 200.000", sampul: "images/buku/manajemen-termal.jpg",
    isi: "Ringkasan rumus dan 143 soal beserta jawaban tentang pengelolaan panas pada komponen dan peralatan teknik, termasuk sirip dan pendinginan." },
  { id: "statika-struktur", judul: "Teknik Mekanik I", sub: "Statika Struktur", warna: "biru",
    penerbit: "Buku ajar & latihan soal · UNCEN & UKFTP, 2026", harga: "Rp 100.000", sampul: "images/buku/statika-struktur.jpg",
    isi: "Teori, rumus, dan 133 soal terselesaikan langkah demi langkah dalam 11 bab mengikuti Richard & Sander, dilengkapi lampiran tabel material dan profil DIN, DIN EN, dan ISO." },
  { id: "pembakaran", judul: "Teknik Termodinamika", sub: "Pembakaran", warna: "coklat",
    penerbit: "Edisi 2026", harga: "Rp 100.000", sampul: "images/buku/pembakaran.jpg",
    isi: "Kumpulan rumus, soal, dan penyelesaian teknik pembakaran dan pembangkit uap: 66 soal dengan penyelesaian lengkap dan lampiran tabel sifat zat." }
];

/* --- Bidang penelitian (ikon: pcm, honai, termo, cfd, api, ukur) --- */
var RISET = [
  { ikon: "pcm",   judul: "Penyimpanan energi termal",
    isi: "Phase Change Material (PCM) dan LHTES; konveksi bebas pada penyimpan panas laten tipe berkas pipa." },
  { ikon: "honai", judul: "Honai berbasis PCM",
    isi: "Topik disertasi: integrasi PCM pada dinding Honai suku Mee, dengan model lapangan di Kabupaten Deiyai." },
  { ikon: "termo", judul: "Termodinamika & refrigerasi",
    isi: "Siklus refrigerasi, pompa panas, alat penukar kalor; perancangan sistem menurut DIN EN 378." },
  { ikon: "cfd",   judul: "Simulasi teknik",
    isi: "CFD/FEA dengan OpenFOAM dan ANSYS; simulasi pembangkit dengan EBSILON® Professional." },
  { ikon: "api",   judul: "Energi biomassa",
    isi: "Emisi boiler pelet, pengeringan biomassa, bioetanol ampas sagu, dan pemanas pelet–surya (DIN EN 12831)." },
  { ikon: "ukur",  judul: "Pengukuran teknik",
    isi: "Validasi pengukuran laju aliran udara pada duct dengan metode jaring dan tekanan diferensial berbasis Arduino–MATLAB." }
];

/* --- Mata kuliah. "id" dipakai untuk menghubungkan dokumen terkunci (js/dokumen.js).
       Jangan ubah id setelah dokumen diisi lewat alat/kunci-dokumen.html --- */
var MATAKULIAH = [
  { id: "kalkulus-1", kode: "MSN244105", nama: "Kalkulus I", kampus: "UNCEN", prodi: "Teknik Mesin S1",
    isi: "Fungsi, limit, turunan, integral dan penerapannya. Buku latihan soal 16 pertemuan.",
    ujian: { label: "UAS daring · 20 PG + 3 essay · 120 menit", url: "uas-kalkulus.html" } },
  { id: "kalkulus-2", kode: "", nama: "Kalkulus II", kampus: "UNCEN", prodi: "Teknik Mesin S1",
    isi: "Teknik integrasi, deret, dan kalkulus multivariabel. Buku latihan soal 16 pertemuan." },
  { id: "matematika-teknik-2b", kode: "", nama: "Matematika Teknik II B", kampus: "UNCEN", prodi: "Teknik Mesin S1 · 3 sks",
    isi: "Persamaan diferensial, transformasi Laplace, dan metode matematika teknik." },
  { id: "statistika", kode: "", nama: "Statistika", kampus: "UNCEN", prodi: "Teknik Mesin D3 · 3 sks",
    isi: "Probabilitas, distribusi, dan statistika inferensial untuk data teknik." },
  { id: "bahasa-pemrograman", kode: "", nama: "Bahasa Pemrograman (Python)", kampus: "UNCEN", prodi: "Teknik Mesin S1 · 3 sks",
    isi: "Dasar Python untuk komputasi teknik, pengolahan data dan visualisasi." },
  { id: "pemrograman-komputer", kode: "MSN244119", nama: "Pemrograman Komputer (LaTeX & Python)", kampus: "UNCEN", prodi: "Teknik Mesin S1",
    isi: "Penulisan ilmiah dengan LaTeX/Overleaf dan komputasi teknik dengan Python.",
    ujian: { label: "UAS daring · 50 soal · 60 menit", url: "uas-pk.html" } },
  { id: "rancangan-produk", kode: "", nama: "Rancangan Produk & Fabrikasi", kampus: "UNCEN", prodi: "Teknik Mesin S1",
    isi: "Proses perancangan produk teknik hingga perencanaan fabrikasi." },
  { id: "termo-pp-tel242", kode: "TEL242", nama: "Termodinamika–Perpindahan Panas", kampus: "UNCEN", prodi: "Teknik Elektro S1 · 2 sks",
    isi: "Hukum termodinamika, siklus daya, konduksi, konveksi, radiasi. Buku latihan soal dan slide per bab." },
  { id: "penguatan-matematika", kode: "", nama: "Pelatihan Matematika Tambahan", kampus: "UNCEN", prodi: "Penguatan matematika dasar",
    isi: "Penguatan aljabar, fungsi, dan matematika dasar sebagai bekal kuliah Kalkulus." },
  { id: "literasi-digital", kode: "", nama: "Literasi Digital", kampus: "UKFTP", prodi: "S1 · sejak September 2026",
    isi: "Kecakapan, etika dan keamanan digital. Dilengkapi RPS OBE, modul, dan 16 presentasi." }
];

/* --- Publikasi. jenis: "jurnal", "buku", atau "tesis".
       url: alamat halaman artikel di website jurnal. Bila kosong, tombol mengarah ke pencarian Google Scholar.
       pesan: id buku di BUKU (untuk tombol "Pesan buku") --- */
var PUBLIKASI = [
  { th: 2026, jenis: "jurnal", judul: "Uncertainty-Quantified Grid-Convergence Analysis of RANS Turbulence Models for 2-D Incompressible Backward-Facing Step Flow in OpenFOAM",
    penulis: "Kaiway, M. R., Giai, A., Siregar, S. P., Tambing, E., & Pius, O.", wadah: "Advance Sustainable Science, Engineering and Technology, 8(1), 0260106",
    url: "https://doi.org/10.26877/asset.v8i1.2390" },
  { th: 2026, jenis: "jurnal", judul: "Design and Energy-Economic Evaluation of a Pellet-Solar Heating System for Single-Family Houses using DIN EN 12831 in Wagete-Papua",
    penulis: "Giai, A., Kaiway, R. M., Joni, J., & Siregar, S.", wadah: "G-Tech: Jurnal Teknologi Terapan, 10(3), 1301–1314",
    url: "https://ejournal.uniramalang.ac.id/g-tech/article/view/10474" },
  { th: 2026, jenis: "jurnal", judul: "Evaluasi Kemampuan Produksi serta Match Factor Alat Gali Muat CAT 390D dan Alat Angkut OHT CAT 775F pada Pengupasan Overburden Tambang Batubara PT. Bara Alam Utama",
    penulis: "Pakombong, V., Mandosir, E. B. S., Kaiway, M. R., & Giai, A.", wadah: "Jurnal Teknik AMATA, 7(1), 29–36",
    url: "https://jurnalpoltekam.or.id/index.php/Amata_amamapare/article/view/491" },
  { th: 2026, jenis: "jurnal", judul: "LaTeX Application Training for Thesis Writing: A Community Service Initiative for Deiyai Dormitory Students in Jayapura, Papua",
    penulis: "Giai, A., Kaiway, M. R., Joni, J., Palamba, P., Selyus, R., & Pakombong, V.", wadah: "ABDI DOSEN: Jurnal Pengabdian Pada Masyarakat, 10(2)",
    url: "https://pkm.uika-bogor.ac.id/index.php/ABDIDOS/article/view/3498" },
  { th: 2025, jenis: "jurnal", judul: "Valorization of Sago Dregs into Clean-Burning Bioethanol for Traditional Papuan Honai Burners",
    penulis: "Numberi, J. J., Ekayuliana, A., Suwandi, A., Palamba, P., Allo, R., Siregar, S. P., dkk.", wadah: "International Journal of Heat and Technology, 43(3), 930",
    url: "https://iieta.org/node/20931" },
  { th: 2025, jenis: "jurnal", judul: "Process Engineering Optimization and Validation of Measurement Parameters at the Biomass Drying Test Stand",
    penulis: "Giai, A., Kaiway, M. R., Joni, J., Agustinus, A., Siregar, S., Rantepulung, S., dkk.", wadah: "G-Tech: Jurnal Teknologi Terapan, 9(2), 901–910",
    url: "https://ejournal.uniramalang.ac.id/g-tech/en/article/view/6818" },
  { th: 2025, jenis: "jurnal", judul: "Simulation Modeling of 140 MW CCGT Quality Indicators Based on DIN-VDI 4661 Standard Using Ebsilon® Professional Software",
    penulis: "Kaiway, M. R., Giai, A., Griapon, N. C., Tosuli, Y. T., Ranteallo, O. T., Siregar, S. P., dkk.", wadah: "G-Tech: Jurnal Teknologi Terapan, 9(2), 871–881",
    url: "https://ejournal.uniramalang.ac.id/g-tech/en/article/view/6614" },
  { th: 2025, jenis: "buku", judul: "Termodinamika II – Perpindahan Panas (Jilid 1)",
    penulis: "Giai, A.", wadah: "Pustaka Larasan, 160 hlm.", url: "", pesan: "perpindahan-panas" },
  { th: 2024, jenis: "jurnal", judul: "Analysis of Natural Convection Heat Transfer in Barapen Cooking in Papua",
    penulis: "Numberi, J. J., Palamba, P., Giai, A., Rumar, K., Ansanay, Y., Ranteallo, O. T., dkk.", wadah: "Jurnal ASIIMETRIK: Jurnal Ilmiah Rekayasa & Inovasi, 6(2), 301–308",
    url: "https://journal.univpancasila.ac.id/index.php/asiimetrik/article/view/6562" },
  { th: 2024, jenis: "jurnal", judul: "Community Assistance in Constructing a Clean Water Installation at the Bonggo Health Center, Armopa Village, Bonggo District, Sarmi Regency",
    penulis: "Joni, J., Siregar, S. P., Ranteallo, O. T., Palamba, P., Tosuli, Y. T., dkk.", wadah: "ABDI DOSEN: Jurnal Pengabdian Pada Masyarakat",
    url: "https://pkm.uika-bogor.ac.id/index.php/ABDIDOS/article/view/2483" },
  { th: 2023, jenis: "buku", judul: "Pengembangan Alat Eksperimen Reynolds untuk Visualisasi Titik Transisi dari Aliran Pipa Laminar ke Turbulen",
    penulis: "Giai, A.", wadah: "UIP Press, 68 hlm.", url: "" },
  { th: 2018, jenis: "tesis", judul: "Messtechnische Untersuchung des Emissionsverhaltens eines handelsüblichen Pelletkessels in instationären Betriebszuständen",
    penulis: "Giai, A.", wadah: "Diplomarbeit, Hochschule Zittau/Görlitz", url: "" }
];

/* --- Pelatihan & pengabdian --- */
var KEGIATAN = [
  { waktu: "2026", judul: "Trainer ToT Perancangan HVAC pada Bangunan", tempat: "Jayapura" },
  { waktu: "2026", judul: "Trainer ToT Perpipaan Bangunan & Kebutuhan Air Bersih", tempat: "Jayapura" },
  { waktu: "2026", judul: "Pelatihan daring Penulisan Artikel Jurnal Ilmiah bagi mahasiswa", tempat: "Daring" },
  { waktu: "2026", judul: "Pelatihan LaTeX untuk penulisan tugas akhir, mahasiswa asrama Deiyai", tempat: "Jayapura" },
  { waktu: "2022", judul: "Pelatihan Matematika GASING bagi guru sekolah dasar", tempat: "Kabupaten Deiyai" },
  { waktu: "2022", judul: "Mendirikan kursus bahasa Jerman, Inggris, Rusia, serta matematika, kimia dan fisika", tempat: "Papua" }
];
