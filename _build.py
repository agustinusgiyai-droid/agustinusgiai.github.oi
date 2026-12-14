# Generator halaman statis. Jalankan: python3 _build.py  (hasilnya berkas .html di folder ini)
SITE = "https://agustinusgiai.github.io"
PAGES = [  # file, menu, judul, warna, ikon
 ("index.html","Beranda","Beranda","biru","rumah"),
 ("profil.html","Profil","Profil","biru","orang"),
 ("penelitian.html","Penelitian","Bidang Penelitian","hijau","daun"),
 ("mengajar.html","Mengajar","Mata Kuliah","kuning","buku"),
 ("publikasi.html","Publikasi","Publikasi","coklat","kertas"),
 ("kegiatan.html","Kegiatan","Pelatihan & Kegiatan","hijau","tifa"),
 ("kontak.html","Kontak","Kontak","biru","surat"),
]
IC = {
 "rumah":'<path d="M4 22Q4 8 24 5Q44 8 44 22Z"/><path d="M9 22h30v20H9z"/><path d="M20 42v-10h8v10"/>',
 "orang":'<circle cx="24" cy="16" r="8"/><path d="M8 42c0-10 7-16 16-16s16 6 16 16"/>',
 "daun":'<path d="M10 38C10 18 22 8 40 8c0 20-10 32-30 30z"/><path d="M10 38L30 18"/>',
 "buku":'<path d="M6 10h14a4 4 0 0 1 4 4v26a4 4 0 0 0-4-4H6zM42 10H28a4 4 0 0 0-4 4v26a4 4 0 0 1 4-4h14z"/>',
 "kertas":'<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8M18 22h14M18 30h14M18 38h8"/>',
 "tifa":'<path d="M17 6h14l-2 12q4 10 3 20l-1 6H17l-1-6q-1-10 3-20z"/><path d="M18 22q6 3 12 0M18 32q6 3 12 0"/>',
 "surat":'<rect x="5" y="10" width="38" height="28" rx="3"/><path d="M6 12l18 14 18-14"/>',
 "pcm":'<rect x="10" y="8" width="28" height="32" rx="4"/><path d="M10 26q7-6 14 0t14 0"/>',
 "panah":'<path d="M8 24h30M28 14l10 10-10 10"/>',
}
def ic(n, cls="ic"): return f'<svg class="{cls}" viewBox="0 0 48 48" aria-hidden="true">{IC[n]}</svg>'

HONAI = '''<g id="honai"><ellipse cx="0" cy="4" rx="64" ry="9" fill="#000" opacity=".22"/><rect x="-48" y="-56" width="96" height="60" rx="6" fill="#7a4522"/><path d="M-48-56h96v60h-20V-56z" fill="#5a3117" opacity=".7"/><g stroke="#3f2311" stroke-width="2" opacity=".55"><path d="M-36-54v56M-24-54v56M-12-54v56M0-54v56M12-54v56M24-54v56M36-54v56"/></g><rect x="-11" y="-30" width="22" height="34" rx="2" fill="#2a160a"/><path d="M-66-50Q-68-118 0-128Q68-118 66-50Q0-36-66-50Z" fill="#d6a63a"/><path d="M0-128Q68-118 66-50Q34-42 0-44Q30-90 0-128Z" fill="#a87a22"/><g fill="none" stroke="#7d5a14" stroke-width="2" opacity=".6"><path d="M-60-66Q0-54 60-66M-56-84Q0-72 56-84M-46-102Q0-92 46-102M-28-118Q0-110 28-118"/></g><path d="M-2-128l2-12 2 12z" fill="#7d5a14"/></g>'''
SPR = '<path id="spr" d="M0 0a3 3 0 0 1 6 0a6 6 0 0 1-12 0a9 9 0 0 1 18 0a12 12 0 0 1-24 0a15 15 0 0 1 30 0" fill="none" stroke-linecap="round"/>'
SCENE = f'''<svg viewBox="0 0 600 460" role="img" aria-label="Ilustrasi Honai di Pegunungan Tengah Papua saat matahari terbit" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b4f8a"/><stop offset=".6" stop-color="#4fa3e0"/><stop offset="1" stop-color="#ffd76a"/></linearGradient>
<radialGradient id="sn"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f5b800"/><stop offset="1" stop-color="#f5b800" stop-opacity="0"/></radialGradient>{HONAI}{SPR}
<g id="burung"><path d="M0 0q-14-12-30-4q14 0 22 8q-18 4-26 18q16-10 34-12q4 10 0 24q10-12 8-26q14-4 22-14q-14 4-30 6z" fill="#f5b800"/><circle cx="2" cy="2" r="4" fill="#2a160a"/><path d="M6 2l8 3-8 1z" fill="#2a160a"/></g></defs>
<rect width="600" height="460" fill="url(#lg)"/>
<circle cx="430" cy="210" r="120" fill="url(#sn)" class="matahari"/><circle cx="430" cy="210" r="46" fill="#f5b800"/>
<use href="#spr" x="424" y="210" stroke="#fff3b0" stroke-width="3"/>
<path d="M0 270L80 190 150 238 240 150 330 230 410 182 500 246 600 176V330H0z" fill="#1f5e2b"/>
<path d="M0 300L110 236 200 286 300 222 420 290 520 240 600 270V340H0z" fill="#2f7d3b"/>
<path d="M0 330Q150 310 300 322T600 318V370H0z" fill="#1d6fb3"/>
<g stroke="#bfe0ff" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M60 340h40M160 350h60M330 338h50M460 352h70"/></g>
<path d="M0 360Q120 348 260 360T600 356V460H0z" fill="#6b3d1e"/><path d="M0 384Q160 372 320 386T600 380V460H0z" fill="#4e2b13"/>
<use href="#honai" transform="translate(150 392) scale(.95)"/><use href="#honai" transform="translate(300 404) scale(1.12)"/><use href="#honai" transform="translate(452 394) scale(.85)"/>
<g fill="#2f7d3b"><path d="M40 392q8-40 16 0zM56 396q10-56 20 0zM540 390q8-44 16 0zM560 396q9-34 18 0z"/></g>
<g stroke="#f5b800" stroke-width="2.5"><use href="#spr" x="60" y="440"/><use href="#spr" x="250" y="444"/><use href="#spr" x="520" y="440"/></g>
<use href="#burung" transform="translate(150 110) scale(1.1)" class="terbang"/>
<path d="M260 80q12-9 24 0q-12-3-24 0zM300 60q9-7 18 0q-9-2-18 0z" fill="#fff" opacity=".6"/></svg>'''

FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Lexend:wght@500;700;800;900&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">'

def head(file, title, desc):
    url = SITE + "/" + ("" if file == "index.html" else file)
    return f'''<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="author" content="Agustinus Giai">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:url" content="{url}">
<link rel="canonical" href="{url}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
{FONTS}
<link rel="stylesheet" href="css/style.css">
</head>'''

def header(active):
    AC = ' aria-current="page"'
    li = "".join(f'<li><a class="w-{w}{" aktif" if f==active else ""}" href="{f}"{AC if f==active else ""}>{ic(i,"mi")}<span>{m}</span></a></li>' for f,m,_,w,i in PAGES)
    return f'''<a class="skip" href="#isi">Lewati ke konten</a>
<header class="top">
  <div class="top-orn" aria-hidden="true"></div>
  <nav class="nav" aria-label="Menu utama">
    <a class="brand" href="index.html"><img src="favicon.svg" alt="" width="40" height="40"><span><b>Agustinus Giai</b><small>Dosen Teknik Mesin</small></span></a>
    <button class="burger" id="burger" aria-expanded="false" aria-controls="menu" aria-label="Buka menu"><span></span><span></span><span></span></button>
    <ul class="menu" id="menu">{li}</ul>
  </nav>
</header>'''

def footer(extra=""):
    li = "".join(f'<li><a href="{f}">{m}</a></li>' for f,m,_,_,_ in PAGES)
    return f'''<div class="orn sentani-band" aria-hidden="true"></div>
<footer class="kaki">
  <div class="wrap kaki-in">
    <div class="kaki-id"><img src="favicon.svg" alt="" width="48" height="48"><div><b>Dipl.-Ing. (FH), Ir. Agustinus Giai, M.Eng., CSE</b><p>Fakultas Teknik, Universitas Cenderawasih<br>Jayapura, Papua, Indonesia</p></div></div>
    <div><h2>Jelajahi</h2><ul class="peta-situs">{li}</ul></div>
    <div><h2>Profil akademik</h2><ul class="peta-situs">
      <li><a href="https://scholar.google.com/citations?user=9sgfOGQAAAAJ" target="_blank" rel="noopener">Google Scholar</a></li>
      <li><a href="https://orcid.org/0009-0008-4838-7204" target="_blank" rel="noopener">ORCID</a></li>
      <li><a href="#" data-isi="sinta">SINTA</a></li><li><a href="#" data-isi="scopus">Scopus</a></li></ul></div>
  </div>
  <div class="wrap kaki-bawah"><p>© <span id="thn">2026</span> Agustinus Giai · Ornamen digambar khusus, terinspirasi seni Sentani, ukiran pesisir selatan, dan anyaman noken.</p><a href="#top-page">Ke atas ↑</a></div>
</footer>
<script src="js/data.js"></script>
{extra}<script src="js/main.js"></script>
</body>
</html>'''

def pagehero(file, kicker, title, lead, warna, icon):
    _, menu, _, _, _ = next(p for p in PAGES if p[0] == file)
    return f'''<section class="ph ph-{warna}">
  <div class="ph-motif" aria-hidden="true"></div>
  <div class="wrap ph-in">
    <nav class="jejak" aria-label="Jejak navigasi"><ol><li><a href="index.html">Beranda</a></li><li aria-current="page">{menu}</li></ol></nav>
    <div class="ph-row">
      <div>
        <p class="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p class="ph-lead">{lead}</p>
      </div>
      <div class="ph-ic">{ic(icon,"big")}</div>
    </div>
  </div>
</section>
<div class="orn zigzag" aria-hidden="true"></div>'''

def nextprev(file):
    i = [p[0] for p in PAGES].index(file)
    prev = PAGES[i-1] if i > 1 else None
    nxt = PAGES[i+1] if i+1 < len(PAGES) else None
    a = f'<a class="np-prev" href="{prev[0]}"><small>Sebelumnya</small>{prev[1]}</a>' if prev else '<span></span>'
    b = f'<a class="np-next w-{nxt[3]}" href="{nxt[0]}"><small>Selanjutnya</small>{nxt[1]} →</a>' if nxt else '<a class="np-next w-biru" href="index.html"><small>Kembali</small>Beranda →</a>'
    return f'<nav class="wrap np" aria-label="Halaman lain">{a}{b}</nav>'

def page(file, title, desc, body, bodycls="", extra=""):
    open(file, "w").write(f'''{head(file, title, desc)}
<body class="{bodycls}" id="top-page">
{header(file)}
<main id="isi">
{body}
</main>
{footer(extra)}''')

# ===================== BERANDA =====================
tiles = "".join(f'''<a class="tile t-{w}" href="{f}">{ic(i,"tic")}<b>{t}</b><span>{d}</span><em>{ic("panah","ar")}</em></a>''' for f,t,w,i,d in [
 ("profil.html","Profil","biru","orang","Pendidikan di Jerman, jabatan, dan penghargaan"),
 ("penelitian.html","Penelitian","hijau","daun","PCM, Honai, termodinamika, CFD, biomassa"),
 ("mengajar.html","Mata Kuliah","kuning","buku","RPS, slide, dan buku latihan soal"),
 ("publikasi.html","Publikasi","coklat","kertas","Artikel jurnal, buku, dan karya akhir"),
 ("kegiatan.html","Kegiatan","hijau","tifa","Pelatihan, pengabdian, dan peran kelembagaan"),
 ("kontak.html","Kontak","biru","surat","Konsultasi tugas akhir dan kerja sama")])

page("index.html","Agustinus Giai — Dosen Teknik Mesin, Universitas Cenderawasih",
 "Website resmi Dipl.-Ing. (FH), Ir. Agustinus Giai, M.Eng., CSE — dosen Teknik Mesin UNCEN: termodinamika, perpindahan panas, PCM dan energi untuk Tanah Papua.",
f'''<section class="hero">
  <div class="hero-motif" aria-hidden="true"></div>
  <div class="wrap hero-in">
    <div class="hero-txt">
      <p class="kicker">Dosen Teknik Mesin · Jayapura, Tanah Papua</p>
      <h1>Agustinus <span>Giai</span></h1>
      <p class="gelar">Dipl.-Ing. (FH), Ir., M.Eng., CSE</p>
      <p class="lead">Mengajar dan meneliti termodinamika, perpindahan panas, dan penyimpanan energi termal, dari ruang kuliah Universitas Cenderawasih hingga Honai di Pegunungan Tengah.</p>
      <div class="cta"><a class="btn kuning" href="#buku">Beli buku saya</a><a class="btn hijau" href="mengajar.html">Materi kuliah</a><a class="btn garis" href="publikasi.html">Publikasi</a></div>
    </div>
    <figure class="scene">{SCENE}
      <a class="potret" href="profil.html" aria-label="Profil Agustinus Giai"><img src="images/profil-bulat.jpg" alt="Foto Agustinus Giai" width="260" height="260"></a>
      <span class="lencana l1">HSZG Jerman</span><span class="lencana l3">UNCEN · UKFTP</span>
    </figure>
  </div>
</section>
<div class="orn spiral" aria-hidden="true"></div>

<section class="band noken">
  <div class="wrap">
    <h2 class="judul">Jelajahi website</h2>
    <p class="sub">Pilih salah satu cabang halaman. Setiap halaman punya warnanya sendiri.</p>
    <div class="tiles">{tiles}</div>
  </div>
</section>

<section class="band toko" id="buku">
  <div class="toko-motif" aria-hidden="true"></div>
  <div class="wrap toko-in">
    <div class="baris-judul">
      <div><p class="kicker k-coklat">Toko buku</p><h2 class="judul">Buku karya saya</h2>
      <p class="sub">Buku ajar termodinamika, pembakaran, dan mekanika teknik berbahasa Indonesia untuk mahasiswa teknik. Pesan langsung lewat WhatsApp, saya akan membalas dengan harga dan cara pengiriman.</p></div>
    </div>
    <div class="rak" id="rak-buku"></div>
    <p class="wa-info">Pemesanan: <a id="wa-nomor" href="#" target="_blank" rel="noopener">+62 812 9667 1081</a> (WhatsApp)</p>
  </div>
</section>
<section class="band angka-band">
  <div class="wrap angka" id="angka">
    <div class="a-biru"><b data-hitung="publikasi">12</b><span>publikasi</span></div>
    <div class="a-hijau"><b data-hitung="riset">6</b><span>bidang penelitian</span></div>
    <div class="a-kuning"><b data-hitung="mk">9</b><span>mata kuliah</span></div>
    <div class="a-coklat"><b>3</b><span>kampus: UNCEN, UKFTP, HSZG</span></div>
  </div>
</section>

<section class="band sorot">
  <div class="wrap sorot-in">
    <div class="perisai" aria-hidden="true"></div>
    <div>
      <p class="kicker k-hijau">Penelitian unggulan</p>
      <h2 class="judul">Honai berbasis <span class="hl">Phase Change Material</span></h2>
      <p>Honai menahan dingin malam Pegunungan Tengah dengan jerami, kayu, dan api tungku. Penelitian disertasi saya mengkaji bagaimana <b>material berubah fase (PCM)</b> di dinding Honai dapat menyimpan panas siang hari dan melepaskannya di malam hari, sehingga rumah tetap hangat dengan lebih sedikit kayu bakar.</p>
      <ul class="poin"><li>Pengujian konveksi alami tak tunak pada dinding Honai suku Mee</li><li>Rencana model lapangan di Kabupaten Deiyai</li><li>Bimbingan bersama Hochschule Zittau/Görlitz, Jerman</li></ul>
      <a class="btn hijau" href="penelitian.html">Semua bidang penelitian</a>
    </div>
  </div>
</section>

<div class="orn zigzag" aria-hidden="true"></div>
<section class="band pasir">
  <div class="wrap">
    <div class="baris-judul"><h2 class="judul">Publikasi terbaru</h2><a class="lihat" href="publikasi.html">Semua publikasi →</a></div>
    <ol class="pubs" id="pubs-terbaru"></ol>
  </div>
</section>
<a class="wa-apung" id="wa-apung" href="#" target="_blank" rel="noopener" aria-label="Pesan buku lewat WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3z" fill="#fff"/><path d="M16 5.4a10.6 10.6 0 0 0-9 16.2l.3.4-1.1 4 4.1-1.1.4.2A10.6 10.6 0 1 0 16 5.4z" fill="#25d366"/><path d="M12.2 10.3c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.9c.2.2 2.6 4.1 6.4 5.6 3.1 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5l-2.4-1.2c-.3-.1-.6-.2-.8.2l-1.1 1.4c-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7l-1.3-2.9z" fill="#fff"/></svg><span>Pesan buku</span></a>''', "hal-beranda")

# ===================== PROFIL =====================
page("profil.html","Profil — Agustinus Giai","Pendidikan, pengalaman, dan penghargaan Agustinus Giai, dosen Teknik Mesin UNCEN.",
pagehero("profil.html","Tentang saya","Profil","Insinyur lulusan Jerman yang kembali mengajar dan meneliti untuk Tanah Papua.","biru","orang") + '''
<section class="band noken">
  <div class="wrap profil">
    <figure class="foto"><div class="bingkai"><img src="images/profil.jpg" alt="Foto Agustinus Giai" width="400" height="480" onerror="this.onerror=null;this.src='images/profil-placeholder.svg'"></div>
      <figcaption>Dipl.-Ing. (FH), Ir. Agustinus Giai, M.Eng., CSE</figcaption></figure>
    <div>
      <h2 class="judul">Dari Zittau ke Jayapura</h2>
      <p>Saya dosen Teknik Mesin di <b>Universitas Cenderawasih (UNCEN)</b> dan <b>Universitas Katolik Fajar Timur Papua (UKFTP)</b>. Pendidikan teknik saya tempuh di <b>Hochschule Zittau/Görlitz (HSZG), Jerman</b>, dan kini saya menyiapkan program doktor di bidang Maschinenbau / Gebäude- und Energietechnik.</p>
      <p>Pekerjaan saya memadukan rekayasa termal dengan kebutuhan nyata Tanah Papua: bagaimana termodinamika, perpindahan panas, dan energi terbarukan menjawab persoalan rumah, dapur, dan energi masyarakat asli Papua dengan memanfaatkan sumber daya lokal.</p>
      <div class="id-links" id="id-links">
        <a class="w-biru" href="https://scholar.google.com/citations?user=9sgfOGQAAAAJ" target="_blank" rel="noopener">Google Scholar</a>
        <a class="w-hijau" href="https://orcid.org/0009-0008-4838-7204" target="_blank" rel="noopener">ORCID</a>
        <a class="w-coklat" href="#" data-isi="sinta">SINTA</a>
        <a class="w-coklat" href="#" data-isi="scopus">Scopus</a>
        <a class="w-kuning" href="files/cv-agustinus-giai.pdf">Unduh CV (PDF)</a>
      </div>
    </div>
  </div>
</section>
<section class="band">
  <div class="wrap dua">
    <div>
      <h2 class="judul">Pendidikan</h2>
      <ol class="garis-waktu gw-biru">
        <li><span class="waktu">Sedang berjalan</span><b>Program doktor (Promotionsvorhaben)</b><span class="tempat">HSZG, Jerman — integrasi PCM pada Honai suku Mee</span></li>
        <li><span class="waktu">2021</span><b>M.Eng.</b><span class="tempat">Hochschule Zittau/Görlitz — konveksi bebas pada penyimpan panas laten tipe berkas pipa</span></li>
        <li><span class="waktu">2018</span><b>Dipl.-Ing. (FH)</b><span class="tempat">Hochschule Zittau/Görlitz — emisi boiler pelet pada operasi tak tunak</span></li>
        <li><span class="waktu">Gelar profesi</span><b>Ir. dan CSE</b><span class="tempat">Insinyur profesional dan sertifikasi profesi</span></li>
      </ol>
    </div>
    <div>
      <h2 class="judul">Pengalaman akademik</h2>
      <ul class="peran">
        <li class="p-biru"><b>Dosen Teknik Mesin</b><span>Fakultas Teknik, Universitas Cenderawasih</span></li>
        <li class="p-hijau"><b>Dosen Literasi Digital</b><span>Universitas Katolik Fajar Timur Papua, sejak September 2026</span></li>
        <li class="p-coklat"><b>Dosen dan Ketua Program Studi Teknik Sistem Energi</b><span>Universitas Internasional Papua (sebelumnya)</span></li>
      </ul>
      <h2 class="judul kecil">Keahlian</h2>
      <div class="chips">
        <span class="c-biru">CFD / FEA</span><span class="c-hijau">OpenFOAM</span><span class="c-kuning">ANSYS</span><span class="c-coklat">EBSILON® Professional</span>
        <span class="c-biru">DIN EN 12831</span><span class="c-hijau">DIN EN 378</span><span class="c-kuning">PCM / LHTES</span><span class="c-coklat">Pembakaran biomassa</span>
        <span class="c-biru">Python</span><span class="c-hijau">LaTeX</span><span class="c-kuning">Arduino–MATLAB</span>
      </div>
      <h2 class="judul kecil">Bahasa</h2>
      <div class="chips"><span class="c-biru">Indonesia</span><span class="c-kuning">Jerman</span><span class="c-hijau">Inggris</span></div>
    </div>
  </div>
</section>
<section class="band kuning-band">
  <div class="wrap penghargaan">
    <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#6b3d1e"/><path d="M40 28h40v18a20 20 0 0 1-40 0zM40 34H28a12 12 0 0 0 14 18M80 34h12a12 12 0 0 1-14 18M60 66v14M44 92h32M50 80h20v12H50z" fill="none" stroke="#f5b800" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></svg>
    <div><p class="kicker k-coklat">Penghargaan</p><h2 class="judul">Dosen Kontrak Terbaik</h2><p>Fakultas Teknik, Universitas Cenderawasih, 2023</p></div>
  </div>
</section>
''' + nextprev("profil.html"), "hal-biru")

# ===================== PENELITIAN =====================
page("penelitian.html","Penelitian — Agustinus Giai","Bidang penelitian: PCM, Honai, termodinamika, simulasi CFD, energi biomassa, pengukuran teknik.",
pagehero("penelitian.html","Riset untuk Papua","Bidang Penelitian","Enam arah penelitian yang saling terhubung, dengan Papua sebagai titik tolak.","hijau","daun") + '''
<section class="band noken">
  <div class="wrap">
    <div class="kartu-grid" id="riset"></div>
  </div>
</section>
<section class="band hijau-band">
  <div class="wrap sorot-in">
    <div class="perisai" aria-hidden="true"></div>
    <div>
      <p class="kicker">Penelitian berjalan</p>
      <h2 class="judul">Validasi dua metode pengukuran laju aliran udara</h2>
      <p>Ketua peneliti PNBP Fakultas Teknik UNCEN 2026: membandingkan metode jaring dan metode tekanan diferensial pada duct lingkaran, dengan sensor yang dikalibrasi melalui Arduino–MATLAB, serta rencana pembanding simulasi CFD.</p>
      <p>Penelitian lain yang sedang dirintis: karakterisasi garam tradisional Wandai (Intan Jaya) sebagai PCM, simulasi dinding Honai dengan PCM, dan potensi energi terbarukan di Kabupaten Deiyai dan Nabire.</p>
    </div>
  </div>
</section>
''' + nextprev("penelitian.html"), "hal-hijau")

# ===================== MENGAJAR =====================
page("mengajar.html","Mata Kuliah — Agustinus Giai","Mata kuliah yang diampu di UNCEN dan UKFTP beserta RPS, slide, dan buku latihan soal.",
pagehero("mengajar.html","Ruang kuliah","Mata Kuliah","RPS, materi kuliah, dan buku latihan setiap mata kuliah dalam format PDF, tersimpan di Google Drive.","kuning","buku") + '''
<section class="band noken">
  <div class="wrap">
    <div class="kunci" id="kunci">
      <div class="kunci-ic" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="10" y="22" width="28" height="20" rx="4"/><path d="M16 22v-6a8 8 0 0 1 16 0v6"/><circle cx="24" cy="32" r="3"/></svg></div>
      <div class="kunci-isi">
        <h2 class="judul kecil">Dokumen kuliah untuk mahasiswa</h2>
        <p>RPS, materi kuliah, dan buku latihan setiap mata kuliah tersedia sebagai PDF di Google Drive. Klik tombol dokumen yang Anda perlukan, lalu masukkan kode akses yang diberikan dosen di kelas. Kode diminta <b>untuk setiap dokumen</b>.</p>
      </div>
    </div>
    <div class="alat">
      <div class="filter" role="group" aria-label="Saring kampus">
        <button class="chip aktif" data-k="semua">Semua</button><button class="chip" data-k="UNCEN">UNCEN</button><button class="chip" data-k="UKFTP">UKFTP</button>
      </div>
      <label class="cari"><span class="sr">Cari mata kuliah</span><input id="q-mk" type="search" placeholder="Cari mata kuliah…" autocomplete="off"></label>
    </div>
    <p class="jumlah" id="jumlah-mk" aria-live="polite"></p>
    <ul class="mk" id="mk"></ul>
  </div>
</section>
<section class="band pasir">
  <div class="wrap catatan-mhs">
    <h2 class="judul kecil">Untuk mahasiswa</h2>
    <div class="tiga">
      <div class="c-biru"><b>Konsultasi</b><p>Jadwalkan konsultasi tugas dan tugas akhir melalui email.</p></div>
      <div class="c-hijau"><b>Kode akses</b><p>Kode dibagikan di kelas. Mohon tidak disebarkan ke luar kelas.</p></div>
      <div class="c-coklat"><b>Latihan soal</b><p>Buku latihan tersedia dalam dua edisi: jawaban akhir dan pembahasan langkah.</p></div>
    </div>
  </div>
</section>
<dialog class="dlg" id="dlg" aria-labelledby="dlg-judul">
  <form method="dialog" class="dlg-tutup-f"><button class="dlg-x" aria-label="Tutup">×</button></form>
  <div class="dlg-kepala"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="22" width="28" height="20" rx="4"/><path d="M16 22v-6a8 8 0 0 1 16 0v6"/><circle cx="24" cy="32" r="3"/></svg>
    <div><p class="dlg-mk" id="dlg-mk"></p><h2 id="dlg-judul">Dokumen</h2></div></div>
  <form id="dlg-form" autocomplete="off">
    <label for="dlg-kode">Kode akses</label>
    <input id="dlg-kode" type="password" required>
    <p class="dlg-pesan" id="dlg-pesan" role="status" aria-live="polite"></p>
    <button class="btn kuning" type="submit" id="dlg-btn">Buka dokumen</button>
  </form>
  <div class="dlg-hasil" id="dlg-hasil" hidden>
    <p>Kode benar. Dokumen siap:</p>
    <div class="dlg-aksi"><a class="btn hijau" id="dlg-unduh" target="_blank" rel="noopener">Unduh PDF</a><a class="btn garis-gelap" id="dlg-lihat" target="_blank" rel="noopener">Lihat di Google Drive</a></div>
    <p class="kecil-teks">Untuk dokumen lain, kode akses diminta lagi.</p>
  </div>
</dialog>
''' + nextprev("mengajar.html"), "hal-kuning", '<script src="js/dokumen.js"></script>\n')

# ===================== PUBLIKASI =====================
page("publikasi.html","Publikasi — Agustinus Giai","Daftar artikel jurnal, buku, dan karya akhir Agustinus Giai.",
pagehero("publikasi.html","Karya ilmiah","Publikasi","Artikel jurnal, buku, dan karya akhir. Cari berdasarkan judul, jurnal, penulis, atau tahun.","coklat","kertas") + '''
<section class="band noken">
  <div class="wrap">
    <div class="ringkas" id="ringkas"></div>
    <div class="alat">
      <label class="cari"><span class="sr">Cari publikasi</span><input id="q" type="search" placeholder="Cari judul, jurnal, atau tahun…" autocomplete="off"></label>
      <div class="filter" role="group" aria-label="Jenis publikasi">
        <button class="chip aktif" data-j="semua">Semua</button><button class="chip" data-j="jurnal">Artikel jurnal</button><button class="chip" data-j="buku">Buku</button><button class="chip" data-j="tesis">Karya akhir</button>
      </div>
    </div>
    <p class="jumlah" id="jumlah" aria-live="polite"></p>
    <ol class="pubs" id="pubs"></ol>
    <p class="catatan">Daftar diperbarui dari <a href="https://scholar.google.com/citations?user=9sgfOGQAAAAJ" target="_blank" rel="noopener">Google Scholar</a>.</p>
  </div>
</section>
''' + nextprev("publikasi.html"), "hal-coklat")

# ===================== KEGIATAN =====================
page("kegiatan.html","Kegiatan — Agustinus Giai","Pelatihan, pengabdian kepada masyarakat, dan peran kelembagaan.",
pagehero("kegiatan.html","Pengabdian","Pelatihan & Kegiatan","Berbagi ilmu di luar ruang kuliah: pelatihan, pengabdian, dan pelayanan kelembagaan.","hijau","tifa") + '''
<section class="band noken">
  <div class="wrap dua">
    <div><h2 class="judul">Pelatihan &amp; pengabdian</h2><ol class="garis-waktu gw-hijau" id="kegiatan-list"></ol></div>
    <div>
      <h2 class="judul">Peran kelembagaan</h2>
      <ul class="peran">
        <li class="p-biru"><b>Kepala Departemen Pendidikan, Pelatihan dan Penelitian</b><span>Ikatan Cendekiawan Katolik Papua, sejak 2023</span></li>
        <li class="p-hijau"><b>Anggota Litbang</b><span>LP3K Provinsi Papua, sejak 2024</span></li>
        <li class="p-kuning"><b>Staf Ahli Komisi V</b><span>DPRD Provinsi Papua Tengah</span></li>
        <li class="p-coklat"><b>Tim Teknis Pendirian</b><span>Universitas Negeri Mee Pago</span></li>
        <li class="p-biru"><b>Ketua Peneliti PNBP FT UNCEN 2026</b><span>Validasi dua metode pengukuran laju aliran udara (Arduino–MATLAB)</span></li>
      </ul>
    </div>
  </div>
</section>
''' + nextprev("kegiatan.html"), "hal-hijau")

# ===================== KONTAK =====================
page("kontak.html","Kontak — Agustinus Giai","Hubungi Agustinus Giai untuk konsultasi tugas akhir, penelitian, dan kerja sama.",
pagehero("kontak.html","Mari berdiskusi","Kontak","Untuk konsultasi tugas akhir, penelitian, pelatihan, dan kerja sama.","biru","surat") + '''
<section class="band noken">
  <div class="wrap kontak">
    <div class="kartu-kontak">
      <h2 class="judul kecil">Email</h2>
      <p class="email"><span id="email-teks">nama@uncen.ac.id</span></p>
      <button class="btn kuning" id="salin" type="button">Salin email</button>
      <h2 class="judul kecil">Alamat</h2>
      <p>Fakultas Teknik, Universitas Cenderawasih<br>Jayapura, Papua, Indonesia</p>
      <h2 class="judul kecil">Profil daring</h2>
      <div class="id-links"><a class="w-biru" href="https://scholar.google.com/citations?user=9sgfOGQAAAAJ" target="_blank" rel="noopener">Google Scholar</a><a class="w-hijau" href="https://orcid.org/0009-0008-4838-7204" target="_blank" rel="noopener">ORCID</a><a class="w-coklat" href="#" data-isi="sinta">SINTA</a></div>
    </div>
    <div class="kartu-kontak tips-kontak">
      <h2 class="judul kecil">Sebelum mengirim email</h2>
      <ol class="langkah">
        <li>Tulis subjek yang jelas, misalnya <i>“Konsultasi TA — Nama — NIM”</i>.</li>
        <li>Sebutkan mata kuliah atau topik penelitian.</li>
        <li>Lampirkan draf dalam PDF bila meminta masukan.</li>
        <li>Usulkan dua atau tiga pilihan waktu konsultasi.</li>
      </ol>
      <svg class="tifa" viewBox="0 0 120 220" aria-hidden="true"><path d="M38 20h44l-6 60q12 40 10 80l-4 44H38l-4-44q-2-40 10-80z" fill="#6b3d1e"/><path d="M38 20h44v10H38z" fill="#f5b800"/><ellipse cx="60" cy="20" rx="22" ry="6" fill="#e9d7b0"/><path d="M44 90q16 10 32 0M42 120q18 10 36 0M42 150q18 10 36 0" fill="none" stroke="#f5b800" stroke-width="3"/><path d="M86 70q22 40 0 110" fill="none" stroke="#2f7d3b" stroke-width="5" stroke-linecap="round"/><path d="M38 204h44v8H38z" fill="#2f7d3b"/></svg>
    </div>
  </div>
</section>
''' + nextprev("kontak.html"), "hal-biru")

# ===================== 404 =====================
open("404.html","w").write(f'''{head("404.html","Halaman tidak ditemukan","Halaman tidak ditemukan.")}
<body id="top-page">
{header("")}
<main id="isi"><section class="ph ph-coklat"><div class="ph-motif" aria-hidden="true"></div><div class="wrap ph-in"><div class="ph-row"><div>
<p class="kicker">Galat 404</p><h1>Jalan ini belum dibuka</h1><p class="ph-lead">Alamat yang Anda buka tidak ada atau sudah dipindahkan. Silakan kembali ke Beranda atau pilih halaman dari menu.</p>
<p><a class="btn kuning" href="index.html">Kembali ke Beranda</a></p></div><div class="ph-ic">{ic("rumah","big")}</div></div></div></section></main>
{footer()}''')


# ===================== UAS PEMROGRAMAN KOMPUTER =====================
UAS_SCR = '<script src="js/uas-config.js"></script>\n<script src="js/uas.js"></script>\n'
IKON_UAS = ic("kertas","big")
KEPALA_UAS = head("uas-pk.html","UAS Pemrograman Komputer — Agustinus Giai","Ujian Akhir Semester daring Pemrograman Komputer (LaTeX & Python).")
KEPALA_MENU = header("mengajar.html")
open("uas-pk.html","w").write(f"""{KEPALA_UAS}
<body class="hal-uas" id="top-page">
{KEPALA_MENU}
<main id="isi">
<section class="ph ph-uas">
  <div class="ph-motif" aria-hidden="true"></div>
  <div class="wrap ph-in">
    <nav class="jejak" aria-label="Jejak navigasi"><ol><li><a href="index.html">Beranda</a></li><li><a href="mengajar.html">Mata Kuliah</a></li><li aria-current="page">UAS Pemrograman Komputer</li></ol></nav>
    <div class="ph-row"><div>
      <p class="kicker">Ujian Akhir Semester · MSN244119-B</p>
      <h1>UAS Pemrograman Komputer</h1>
      <p class="ph-lead">LaTeX &amp; Python · 50 soal pilihan ganda · 60 menit</p>
    </div><div class="ph-ic">{IKON_UAS}</div></div>
  </div>
</section>
<div class="orn zigzag" aria-hidden="true"></div>

<section class="band noken" id="masuk">
  <div class="wrap masuk">
    <form class="kartu-masuk" id="f-masuk" autocomplete="off">
      <h2 class="judul kecil">Masuk ke UAS</h2>
      <label for="nama">Nama Lengkap</label>
      <input id="nama" required placeholder="Sesuai daftar hadir" autocomplete="name">
      <label for="nim">NIM</label>
      <input id="nim" required inputmode="numeric" placeholder="Contoh: 2026061034002">
      <label for="kode">Kode masuk pribadi</label>
      <input id="kode" required placeholder="Contoh: UAS003-K7QM" autocapitalize="characters" spellcheck="false">
      <p class="pesan-masuk" id="pesan-masuk" role="status" aria-live="polite"></p>
      <button class="btn kuning besar" type="submit" id="btn-mulai">Mulai UAS</button>
    </form>
    <div class="kartu-masuk" id="tutup" hidden><h2 class="judul kecil">UAS belum dibuka</h2><p>Server UAS belum disiapkan. Silakan menunggu instruksi dosen.</p></div>
    <div class="aturan">
      <h2 class="judul kecil">Tata tertib</h2>
      <ol class="langkah">
        <li><b>50 soal</b>: Bagian A LaTeX (1–25) dan Bagian B Python (26–50), masing-masing 5 pilihan A–E.</li>
        <li>Waktu <b>60 menit</b> berjalan sejak Anda menekan <i>Mulai UAS</i> dan tidak bisa dihentikan. Saat waktu habis, jawaban terkumpul otomatis.</li>
        <li>Gunakan kode masuk pribadi yang tertulis di samping nama Anda (contoh: UAS003-K7QM). Kode hanya berlaku untuk NIM Anda; 5 kali salah kode membuat NIM terkunci 15 menit.</li>
        <li>Jawaban tersimpan otomatis di perangkat. Bila halaman tertutup, masuk lagi dengan NIM dan kode yang sama; waktu tetap berjalan menurut jam server.</li>
        <li>Setiap jawaban benar bernilai 2. Jawaban dinilai oleh server dosen, lalu nilai langsung tampil. Satu NIM hanya dapat mengerjakan satu kali.</li>
        <li>Kerjakan sendiri. Jangan membagikan kode masuk Anda.</li>
      </ol>
      <p class="kecil-teks">Pintasan papan ketik: tombol A–E untuk memilih, ← → untuk berpindah soal.</p>
    </div>
  </div>
</section>

<section class="band ujian" id="ujian" hidden>
  <div class="pita-ujian">
    <div class="wrap pita-in">
      <div class="pu-id"><b id="u-nama"></b><span>NIM <span id="u-nim"></span> · <span id="u-kode"></span></span></div>
      <div class="pu-prog"><div class="pu-bar"><i id="progres"></i></div><span id="progres-t"></span></div>
      <div class="pil-waktu" id="pil-waktu"><span>Sisa waktu</span><b id="waktu">60:00</b></div>
      <button class="btn kuning" type="button" id="btn-kumpul">Kumpulkan</button>
    </div>
  </div>
  <div class="wrap ujian-in">
    <aside class="panel-nav"><h2>Nomor soal</h2><div class="leg"><span class="l-a">LaTeX</span><span class="l-b">Python</span><span class="l-c">Terjawab</span></div><div class="nav-soal" id="nav-soal"></div></aside>
    <div>
      <article class="kartu-soal" id="kartu-soal" aria-live="polite"></article>
      <div class="nav-bawah"><button class="btn garis-gelap" type="button" id="prev">← Sebelumnya</button><button class="btn hijau" type="button" id="next">Berikutnya →</button></div>
    </div>
  </div>
</section>

<section class="band noken" id="hasil" hidden>
  <div class="wrap hasil">
    <div class="kartu-hasil">
      <p class="kicker k-hijau">UAS selesai</p>
      <h2 class="judul">Nilai Anda</h2>
      <div class="cincin" id="cincin"><b id="h-nilai">0</b><span>dari 100</span></div>
      <p class="predikat" id="h-predikat"></p>
      <dl class="h-id"><div><dt>Nama</dt><dd id="h-nama"></dd></div><div><dt>NIM</dt><dd id="h-nim"></dd></div><div><dt>Kode</dt><dd id="h-kode"></dd></div><div><dt>Waktu</dt><dd id="h-waktu"></dd></div></dl>
      <div class="h-bagian">
        <div><span>Bagian A · LaTeX</span><div class="hb-bar"><i id="bar-l" class="b-l"></i></div><b id="h-latex"></b></div>
        <div><span>Bagian B · Python</span><div class="hb-bar"><i id="bar-p" class="b-p"></i></div><b id="h-python"></b></div>
      </div>
      <p class="status" id="status-kirim" role="status"></p>
      <button class="btn kuning" type="button" id="btn-kirim" hidden>Kirim ulang</button>
    </div>
  </div>
</section>

<dialog class="dlg" id="dlg-kumpul" aria-labelledby="dk-judul">
  <div class="dlg-isi"><h2 id="dk-judul">Kumpulkan jawaban?</h2><p id="dk-teks"></p><p>Setelah dikumpulkan, jawaban tidak bisa diubah.</p>
  <div class="dlg-aksi"><button class="btn hijau" type="button" id="dk-ya">Ya, kumpulkan</button><button class="btn garis-gelap" type="button" id="dk-batal">Periksa lagi</button></div></div>
</dialog>
</main>
{footer(UAS_SCR)}""")

# sitemap
open("sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f'  <url><loc>{SITE}/{"" if f=="index.html" else f}</loc><lastmod>2026-12-03</lastmod></url>\n' for f,*_ in PAGES) + '</urlset>\n')
print("selesai")
