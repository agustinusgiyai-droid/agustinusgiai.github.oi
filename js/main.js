/* Logika tampilan — dipakai semua halaman. Isi website ada di js/data.js */
{
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = id => document.getElementById(id);
  const WARNA = ["biru", "hijau", "kuning", "coklat"];

  const IKON = {
    pcm: '<rect x="10" y="8" width="28" height="32" rx="4"/><path d="M10 26q7-6 14 0t14 0"/><path d="M17 16l3 3M27 14l3 3"/>',
    honai: '<path d="M6 26Q6 8 24 6Q42 8 42 26Z"/><path d="M10 26h28v14H10z"/><path d="M21 40v-8h6v8"/>',
    termo: '<path d="M20 8a4 4 0 0 1 8 0v20a8 8 0 1 1-8 0z"/><path d="M24 18v14"/><path d="M34 12h6M34 18h6M34 24h6"/>',
    cfd: '<path d="M4 16q10-8 20 0t20 0M4 26q10-8 20 0t20 0M4 36q10-8 20 0t20 0"/>',
    api: '<path d="M24 42c-9 0-14-6-14-13 0-8 8-12 8-20 6 4 6 9 6 12 2-2 4-5 4-8 6 5 10 10 10 16 0 7-5 13-14 13z"/>',
    ukur: '<path d="M8 34a16 16 0 1 1 32 0"/><path d="M24 34l9-11"/><circle cx="24" cy="34" r="3"/><path d="M8 40h32"/>'
  };
  const LABEL = { jurnal: "Artikel jurnal", buku: "Buku", tesis: "Karya akhir" };

  const scholar = j => "https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + j + '"');
  const pubItem = p => {
    const urlArtikel = p.url || (p.jenis === "jurnal" ? scholar(p.judul) : "");
    const judul = urlArtikel ? `<a href="${esc(urlArtikel)}" target="_blank" rel="noopener">${esc(p.judul)}</a>` : esc(p.judul);
    let aksi = "";
    if (p.jenis === "jurnal") aksi = p.url
      ? `<a class="aksi a-baca" href="${esc(p.url)}" target="_blank" rel="noopener">Baca artikel di website jurnal ↗</a>`
      : `<a class="aksi a-cari" href="${esc(scholar(p.judul))}" target="_blank" rel="noopener">Cari artikel di Google Scholar ↗</a>`;
    if (p.pesan) aksi = `<a class="aksi a-pesan" href="index.html#buku">Pesan buku ini</a>`;
    return `
    <li class="pj-${esc(p.jenis)}">
      <span class="tahun">${esc(p.th)}</span>
      <div>
        <h3>${judul}</h3>
        <p class="penulis">${esc(p.penulis)}</p>
        <p class="wadah"><span class="jenis ${esc(p.jenis)}">${esc(LABEL[p.jenis] || p.jenis)}</span> ${esc(p.wadah)}</p>
        ${aksi}
      </div>
    </li>`;
  };
  const urut = () => PUBLIKASI.slice().sort((a, b) => b.th - a.th);

  /* Beranda: publikasi terbaru & angka */
  if ($("pubs-terbaru")) $("pubs-terbaru").innerHTML = urut().slice(0, 3).map(pubItem).join("");
  /* Toko buku */
  const nomorWA = String(PROFIL.whatsapp || "").replace(/\D/g, "");
  const linkWA = teks => "https://wa.me/" + nomorWA + "?text=" + encodeURIComponent(teks);
  const WARNA_BUKU = { biru: ["#0b4f8a", "#072c4d", "#f5b800"], hijau: ["#2f7d3b", "#1f5e2b", "#f5b800"],
    coklat: ["#6b3d1e", "#3f2311", "#f5b800"], kuning: ["#f5b800", "#c48a00", "#3f2311"] };
  const sampul = b => {
    const [w1, w2, ak] = WARNA_BUKU[b.warna] || WARNA_BUKU.biru;
    const teks = b.warna === "kuning" ? "#3f2311" : "#ffffff";
    return `<svg viewBox="0 0 200 290" role="img" aria-label="Sampul buku ${esc(b.judul)} — ${esc(b.sub)}">
      <defs><linearGradient id="g-${esc(b.id)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${w1}"/><stop offset="1" stop-color="${w2}"/></linearGradient></defs>
      <rect width="200" height="290" fill="url(#g-${esc(b.id)})"/>
      <rect width="14" height="290" fill="#000" opacity=".22"/>
      <g fill="${ak}" opacity=".95"><path d="M14 0h186v10H14z"/><path d="M14 10l8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 6 7V10z"/></g>
      <g fill="none" stroke="${ak}" stroke-width="3" stroke-linecap="round" opacity=".9" transform="translate(138 196)">
        <path d="M0 0a3 3 0 0 1 6 0a6 6 0 0 1-12 0a9 9 0 0 1 18 0a12 12 0 0 1-24 0a15 15 0 0 1 30 0a18 18 0 0 1-36 0"/></g>
      <g font-family="Lexend,Arial,sans-serif" fill="${teks}">
        <text x="26" y="58" font-size="11" font-weight="700" opacity=".85">AGUSTINUS GIAI</text>
        <text x="26" y="96" font-size="17" font-weight="900">${esc(b.judul)}</text>
        <text x="26" y="122" font-size="14" font-weight="700" fill="${ak}">${esc(b.sub)}</text>
      </g>
      <g fill="${ak}"><path d="M14 270l8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 8-9 8 9 6-7v10H14z"/><path d="M14 280h186v10H14z"/></g>
    </svg>`;
  };
  if ($("rak-buku")) {
    $("rak-buku").innerHTML = BUKU.map(b => `
      <article class="buku b-${esc(b.warna)}" id="buku-${esc(b.id)}">
        <div class="buku-sampul">${b.sampul ? `<img src="${esc(b.sampul)}" alt="Sampul buku ${esc(b.judul)} ${esc(b.sub)}" loading="lazy">` : sampul(b)}</div>
        <div class="buku-isi">
          <h3>${esc(b.judul)}<span>${esc(b.sub)}</span></h3>
          <p class="buku-terbit">${esc(b.penerbit)}</p>
          <p>${esc(b.isi)}</p>
          <p class="harga">${b.harga ? `<span>Harga</span>${esc(b.harga)}` : "Harga: tanyakan lewat WhatsApp"}</p>
          <a class="btn wa" href="${esc(linkWA(`Halo Pak Agustinus, saya ingin memesan buku "${b.judul} – ${b.sub}"${b.harga ? " (" + b.harga + ")" : ""}. Mohon info cara pembayaran dan pengirimannya. Terima kasih.`))}" target="_blank" rel="noopener">Pesan via WhatsApp</a>
        </div>
      </article>`).join("");
  }
  const waUmum = linkWA("Halo Pak Agustinus, saya ingin memesan buku Bapak. Mohon info judul yang tersedia dan harganya. Terima kasih.");
  ["wa-nomor", "wa-apung"].forEach(id => { if ($(id)) $(id).href = waUmum; });

  const hitung = { publikasi: PUBLIKASI.length, riset: RISET.length, mk: MATAKULIAH.length };
  document.querySelectorAll("[data-hitung]").forEach(el => { el.textContent = hitung[el.dataset.hitung]; });

  /* Penelitian */
  if ($("riset")) $("riset").innerHTML = RISET.map((r, i) => `
    <article class="kartu k-${WARNA[i % 4]}">
      <svg viewBox="0 0 48 48" aria-hidden="true">${IKON[r.ikon] || IKON.pcm}</svg>
      <h3>${esc(r.judul)}</h3><p>${esc(r.isi)}</p>
    </article>`).join("");

  /* Mata kuliah + dokumen terkunci (kode diminta per dokumen) */
  if ($("mk")) {
    let kampus = "semua";
    const JENIS_DOK = [["rps", "RPS"], ["materi", "Materi kuliah"], ["latihan", "Buku latihan"]];
    const E = window.DOKUMEN_TERKUNCI || { dok: {} };
    const unduh = url => {
      const m = String(url).match(/\/file\/d\/([\w-]+)/) || String(url).match(/[?&]id=([\w-]+)/);
      return m ? "https://drive.google.com/uc?export=download&id=" + m[1] : url;
    };
    const dokumenMK = m => {
      const d = E.dok[m.id] || {};
      return `<div class="dok">${JENIS_DOK.map(([k, l]) => {
        const daftar = d[k] || [];
        return `<div class="dok-baris"><b>${l}</b>${daftar.length ? daftar.map((x, i) =>
          `<button type="button" class="dok-btn" data-mk="${esc(m.id)}" data-j="${k}" data-i="${i}"><span class="gembok" aria-hidden="true"></span><span>${esc(x.label)}</span></button>`).join("")
          : '<span class="segera">Segera diunggah</span>'}</div>`;
      }).join("")}</div>`;
    };
    const renderMK = () => {
      const q = $("q-mk").value.trim().toLowerCase();
      const hasil = MATAKULIAH.filter(m => (kampus === "semua" || m.kampus === kampus) &&
        (!q || (m.nama + " " + m.prodi + " " + m.isi + " " + m.kode).toLowerCase().includes(q)));
      $("mk").innerHTML = hasil.length ? hasil.map((m, i) => `
        <li class="mk-${WARNA[i % 4]}">
          <div class="mk-kepala"><span class="kampus ${esc(m.kampus)}">${esc(m.kampus)}</span>${m.kode ? `<span class="kode">${esc(m.kode)}</span>` : ""}</div>
          <h3>${esc(m.nama)}</h3><p class="prodi">${esc(m.prodi)}</p><p>${esc(m.isi)}</p>
          ${m.ujian ? `<a class="btn-uas" href="${esc(m.ujian.url)}"><span class="bu-ic" aria-hidden="true">✎</span><span><b>Ujian Akhir Semester</b><small>${esc(m.ujian.label)}</small></span><span aria-hidden="true">→</span></a>` : ""}
          ${dokumenMK(m)}
        </li>`).join("") : '<li class="kosong">Tidak ada mata kuliah yang cocok.</li>';
      $("jumlah-mk").textContent = hasil.length + " dari " + MATAKULIAH.length + " mata kuliah";
    };
    $("q-mk").addEventListener("input", renderMK);
    document.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("[data-k]").forEach(x => x.classList.toggle("aktif", x === b));
      kampus = b.dataset.k; renderMK();
    }));

    /* Dekripsi satu dokumen: AES-GCM dengan kunci PBKDF2-SHA256 dari kode akses */
    const b64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
    const bukaSatu = async (x, kode) => {
      if (!window.crypto || !crypto.subtle) throw new Error("tidak didukung");
      const bahan = await crypto.subtle.importKey("raw", new TextEncoder().encode(kode), "PBKDF2", false, ["deriveKey"]);
      const kunci = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(x.salt), iterations: E.iter, hash: "SHA-256" },
        bahan, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(x.iv) }, kunci, b64(x.data)));
    };
    const dlg = $("dlg");
    let aktif = null;
    const tutupDialog = () => { if (dlg.open) dlg.close(); };
    $("mk").addEventListener("click", e => {
      const b = e.target.closest(".dok-btn"); if (!b) return;
      const mk = MATAKULIAH.find(m => m.id === b.dataset.mk);
      aktif = ((E.dok[b.dataset.mk] || {})[b.dataset.j] || [])[+b.dataset.i];
      if (!aktif) return;
      $("dlg-mk").textContent = (mk ? mk.nama : "") + " · " + (JENIS_DOK.find(j => j[0] === b.dataset.j) || [, ""])[1];
      $("dlg-judul").textContent = aktif.label;
      $("dlg-kode").value = ""; $("dlg-pesan").textContent = "";
      $("dlg-form").hidden = false; $("dlg-hasil").hidden = true;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      $("dlg-kode").focus();
    });
    $("dlg-form").addEventListener("submit", async e => {
      e.preventDefault();
      const btn = $("dlg-btn"); btn.disabled = true; btn.textContent = "Memeriksa…"; $("dlg-pesan").textContent = "";
      try {
        const url = await bukaSatu(aktif, $("dlg-kode").value.trim());
        const folder = /\/folders\//.test(url);
        $("dlg-unduh").href = folder ? url : unduh(url);
        $("dlg-unduh").textContent = folder ? "Buka folder" : "Unduh PDF";
        $("dlg-lihat").href = url; $("dlg-lihat").hidden = folder;
        $("dlg-form").hidden = true; $("dlg-hasil").hidden = false; $("dlg-unduh").focus();
      } catch (err) {
        $("dlg-pesan").textContent = err.message === "tidak didukung"
          ? "Browser ini tidak mendukung pembukaan dokumen. Coba Chrome atau Firefox terbaru."
          : "Kode akses salah. Periksa huruf besar-kecil dan coba lagi.";
        $("dlg-kode").select();
      }
      $("dlg-kode").value = "";
      btn.disabled = false; btn.textContent = "Buka dokumen";
    });
    ["dlg-unduh", "dlg-lihat"].forEach(id => $(id).addEventListener("click", () => setTimeout(tutupDialog, 300)));
    dlg.addEventListener("close", () => { aktif = null; $("dlg-unduh").removeAttribute("href"); $("dlg-lihat").removeAttribute("href"); });
    dlg.addEventListener("click", e => { if (e.target === dlg) tutupDialog(); });
    renderMK();
  }

  /* Publikasi */
  if ($("pubs")) {
    let jenis = "semua";
    const n = j => PUBLIKASI.filter(p => p.jenis === j).length;
    $("ringkas").innerHTML = `
      <div class="r-coklat"><b>${PUBLIKASI.length}</b>total</div>
      <div class="r-biru"><b>${n("jurnal")}</b>artikel jurnal</div>
      <div class="r-hijau"><b>${n("buku")}</b>buku</div>
      <div class="r-kuning"><b>${n("tesis")}</b>karya akhir</div>`;
    const renderPub = () => {
      const q = $("q").value.trim().toLowerCase();
      const hasil = urut().filter(p => (jenis === "semua" || p.jenis === jenis) &&
        (!q || (p.judul + " " + p.wadah + " " + p.penulis + " " + p.th).toLowerCase().includes(q)));
      $("pubs").innerHTML = hasil.length ? hasil.map(pubItem).join("") : '<li class="kosong">Tidak ada publikasi yang cocok dengan pencarian.</li>';
      $("jumlah").textContent = hasil.length + " dari " + PUBLIKASI.length + " publikasi";
    };
    $("q").addEventListener("input", renderPub);
    document.querySelectorAll("[data-j]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("[data-j]").forEach(x => x.classList.toggle("aktif", x === b));
      jenis = b.dataset.j; renderPub();
    }));
    renderPub();
  }

  /* Kegiatan */
  if ($("kegiatan-list")) $("kegiatan-list").innerHTML = KEGIATAN.map(k => `
    <li><span class="waktu">${esc(k.waktu)}</span><b>${esc(k.judul)}</b><span class="tempat">${esc(k.tempat)}</span></li>`).join("");

  /* Tautan profil & email */
  document.querySelectorAll("[data-isi]").forEach(a => {
    const url = PROFIL[a.dataset.isi];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else (a.closest("li") || a).remove();
  });
  if ($("email-teks") && PROFIL.email) $("email-teks").textContent = PROFIL.email;
  if ($("salin")) $("salin").addEventListener("click", async () => {
    const b = $("salin");
    try { await navigator.clipboard.writeText($("email-teks").textContent); b.textContent = "Tersalin ✓"; }
    catch (e) { b.textContent = "Salin manual"; }
    setTimeout(() => { b.textContent = "Salin email"; }, 2000);
  });

  /* Menu ponsel */
  const burger = $("burger"), menu = $("menu");
  burger.addEventListener("click", () => {
    const buka = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", buka); menu.classList.toggle("buka", buka);
    document.body.classList.toggle("menu-buka", buka);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("buka")) burger.click();
  });

  /* Muncul perlahan saat digulir */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const pengamat = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("tampak"); pengamat.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".tile,.kartu,.pubs li,.peran li,.garis-waktu li,.angka div,.buku").forEach(el => {
      el.classList.add("muncul"); pengamat.observe(el);
    });
  }

  $("thn").textContent = new Date().getFullYear();
}
