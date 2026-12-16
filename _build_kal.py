# Membuat uas-kalkulus.html dari templat uas-pk.html (jalankan setelah _build.py)
s = open("uas-pk.html").read()
R = [
 ("<title>UAS Pemrograman Komputer — Agustinus Giai</title>", "<title>UAS Kalkulus I — Agustinus Giai</title>"),
 ("UAS Pemrograman Komputer — Agustinus Giai", "UAS Kalkulus I — Agustinus Giai"),
 ("Ujian Akhir Semester daring Pemrograman Komputer (LaTeX &amp; Python).", "Ujian Akhir Semester daring Kalkulus I."),
 ("Ujian Akhir Semester daring Pemrograman Komputer (LaTeX & Python).", "Ujian Akhir Semester daring Kalkulus I."),
 ("uas-pk.html", "uas-kalkulus.html"),
 ('<li aria-current="page">UAS Pemrograman Komputer</li>', '<li aria-current="page">UAS Kalkulus I</li>'),
 ("<p class=\"kicker\">Ujian Akhir Semester · MSN244119-B</p>", "<p class=\"kicker\">Ujian Akhir Semester · MSN244105 · Kelas A, B, C</p>"),
 ("<h1>UAS Pemrograman Komputer</h1>", "<h1>UAS Kalkulus I</h1>"),
 ("<p class=\"ph-lead\">LaTeX &amp; Python · 50 soal pilihan ganda · 60 menit</p>", "<p class=\"ph-lead\">20 pilihan ganda + 3 essay hitungan · 120 menit</p>"),
 ('<b id="waktu">60:00</b>', '<b id="waktu">2:00:00</b>'),
 ('<div class="leg"><span class="l-a">LaTeX</span><span class="l-b">Python</span><span class="l-c">Terjawab</span></div>',
  '<div class="leg"><span class="l-a">Pilihan ganda</span><span class="l-e">Essay</span><span class="l-c">Terisi</span></div>'),
 ('<h2 class="judul">Nilai Anda</h2>', '<h2 class="judul">Nilai pilihan ganda</h2>'),
 ('<span>dari 100</span>', '<span>dari 50</span>'),
 ('''<div class="h-bagian">
        <div><span>Bagian A · LaTeX</span><div class="hb-bar"><i id="bar-l" class="b-l"></i></div><b id="h-latex"></b></div>
        <div><span>Bagian B · Python</span><div class="hb-bar"><i id="bar-p" class="b-p"></i></div><b id="h-python"></b></div>
      </div>''', '''<div class="h-bagian">
        <div><span>Pilihan ganda (50%)</span><div class="hb-bar"><i id="bar-pg" class="b-l"></i></div><b id="h-pg"></b></div>
        <div><span>Essay (50%)</span><div class="hb-bar"><i class="b-p" style="width:0"></i></div><b>dinilai dosen</b></div>
      </div>'''),
 ('<script src="js/uas-config.js"></script>\n<script src="js/uas.js"></script>', '<script src="js/uas-kal-config.js"></script>\n<script src="js/uas-kal.js"></script>'),
]
for a, b in R:
    if a not in s and "Ujian Akhir Semester daring" in a: continue
    assert a in s, a[:70]
    s = s.replace(a, b)
a = s.index('<ol class="langkah">'); b = s.index('</ol>', a) + 5
s = s[:a] + '''<ol class="langkah">
        <li><b>23 soal</b>: 20 pilihan ganda (A–E, masing-masing 2,5 poin) dan 3 essay hitungan (15, 15, dan 20 poin). Nilai akhir = pilihan ganda 50% + essay 50%.</li>
        <li>Waktu <b>120 menit</b> berjalan sejak Anda menekan <i>Mulai UAS</i> dan tidak bisa dihentikan. Saat waktu habis, jawaban terkumpul otomatis.</li>
        <li>Gunakan kode masuk pribadi yang tertulis di samping nama Anda (contoh: UAS003-K7QM). 5 kali salah kode membuat NIM terkunci 3 menit.</li>
        <li>Pada essay, tulis langkah-langkah penyelesaian. Gunakan <b>palet simbol</b> (², √, π, ∫, lim, →, ≤, dan lain-lain) di atas kotak jawaban.</li>
        <li>Jawaban tersimpan otomatis di perangkat. Bila halaman tertutup, masuk lagi dengan NIM dan kode yang sama; waktu tetap berjalan menurut jam server.</li>
        <li>Nilai pilihan ganda langsung tampil setelah mengumpulkan; nilai essay menyusul. Satu NIM hanya dapat mengerjakan satu kali.</li>
      </ol>''' + s[b:]
s = s.replace('<p class="kecil-teks">Pintasan papan ketik: tombol A–E untuk memilih, ← → untuk berpindah soal.</p>',
              '<p class="kecil-teks">Pintasan papan ketik (di luar kotak essay): tombol A–E untuk memilih, ← → untuk berpindah soal.</p>')
assert "uas-config.js" not in s and "LaTeX" not in s, "sisa"
open("uas-kalkulus.html", "w").write(s)
print("ok")
