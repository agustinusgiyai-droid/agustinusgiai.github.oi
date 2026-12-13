/* Halaman UAS: masuk (Nama, NIM, kode) → 50 soal 60 menit → nilai → kirim ke Google Sheet dosen */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const HURUF = "ABCDE";
  const C = window.UAS_CONFIG || {}, D = window.UAS_DATA;
  const b64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ambil = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

  let BANK = null, S = null, idx = 0, detik = null, kunciSimpan = "";

  const sha = async t => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))]
    .map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 32);
  const bukaBank = async kode => {
    const w = D.kode[kode]; if (!w) throw new Error("kode");
    const bahan = await crypto.subtle.importKey("raw", new TextEncoder().encode(kode), "PBKDF2", false, ["deriveKey"]);
    const kk = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(w.salt), iterations: D.iter, hash: "SHA-256" },
      bahan, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const K = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(w.iv) }, kk, b64(w.k));
    const kb = await crypto.subtle.importKey("raw", K, "AES-GCM", false, ["decrypt"]);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(D.iv) }, kb, b64(D.data))));
  };

  const tampil = id => ["masuk", "ujian", "hasil"].forEach(x => { $(x).hidden = x !== id; });

  /* ---------- MASUK ---------- */
  if (!C.dibuka) { $("f-masuk").hidden = true; $("tutup").hidden = false; }
  $("f-masuk").addEventListener("submit", async e => {
    e.preventDefault();
    const nama = $("nama").value.trim().replace(/\s+/g, " ");
    const nim = $("nim").value.replace(/\D/g, "");
    const kode = $("kode").value.trim().toUpperCase();
    const pesan = $("pesan-masuk"), btn = $("btn-mulai");
    pesan.textContent = "";
    if (nama.split(" ").length < 2) { pesan.textContent = "Tulis nama lengkap Anda (minimal dua kata), sesuai daftar hadir."; $("nama").focus(); return; }
    if (nim.length < 8) { pesan.textContent = "NIM tidak valid. Periksa kembali angka NIM Anda."; $("nim").focus(); return; }
    btn.disabled = true; btn.textContent = "Memeriksa…";
    try {
      if (!window.crypto || !crypto.subtle) throw new Error("browser");
      if (!D.izin.includes(await sha(`UAS-PK-2026|${nim}|${kode}`))) throw new Error("izin");
      BANK = await bukaBank(kode);
      kunciSimpan = "uasPK:" + nim;
      S = ambil(kunciSimpan);
      const izinUlang = +((C.ulang || {})[nim] || 0);
      if (S && S.selesai && izinUlang >= (S.percobaan || 1)) S = { percobaan: (S.percobaan || 1) + 1 };
      if (!S || S.kode !== kode) S = { nama, nim, kode, mulai: Date.now(), jawaban: {}, selesai: null, hasil: null, terkirim: false, percobaan: (S && S.percobaan) || 1 };
      S.nama = S.selesai ? S.nama : nama;
      simpan(kunciSimpan, S);
      if (S.selesai) return tampilkanHasil();
      mulaiUjian();
    } catch (err) {
      pesan.textContent = err.message === "browser" ? "Browser ini tidak mendukung UAS daring. Gunakan Chrome atau Firefox terbaru."
        : "NIM dan kode UAS tidak cocok. Pakai kode yang tertulis di samping nama Anda pada daftar peserta.";
    }
    btn.disabled = false; btn.textContent = "Mulai UAS";
  });

  /* ---------- UJIAN ---------- */
  const urut = () => BANK.paket[S.kode];
  const mulaiUjian = () => {
    tampil("ujian");
    $("u-nama").textContent = S.nama; $("u-nim").textContent = S.nim; $("u-kode").textContent = S.kode;
    $("nav-soal").innerHTML = urut().map((_, i) => `<button type="button" data-i="${i}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join("");
    idx = 0; render(); jalankanWaktu();
    window.addEventListener("beforeunload", jaga);
  };
  const jaga = e => { if (S && !S.selesai) { e.preventDefault(); e.returnValue = ""; } };
  const render = () => {
    const [qi, perm] = urut()[idx], s = BANK.soal[qi];
    const pilih = S.jawaban[idx];
    $("kartu-soal").className = "kartu-soal " + (s.b === "LaTeX" ? "s-latex" : "s-python");
    $("kartu-soal").innerHTML = `
      <div class="ks-kepala"><span class="ks-no">Soal ${idx + 1}<small>/50</small></span>
        <span class="ks-bagian">${s.b === "LaTeX" ? "Bagian A · LaTeX" : "Bagian B · Python"}</span><span class="ks-topik">${esc(s.t)}</span></div>
      <p class="ks-narasi">${md(s.n)}</p>
      ${s.k ? `<pre class="ks-kode"><code>${esc(s.k)}</code></pre>` : ""}
      <p class="ks-tanya">${md(s.q)}</p>
      <div class="opsi" role="radiogroup" aria-label="Pilihan jawaban">
        ${perm.map((oi, j) => `<button type="button" role="radio" aria-checked="${pilih === j}" class="op${pilih === j ? " dipilih" : ""}" data-j="${j}">
          <span class="op-h">${HURUF[j]}</span><span class="op-t">${md(s.o[oi])}</span></button>`).join("")}
      </div>`;
    $("prev").disabled = idx === 0;
    $("next").textContent = idx === 49 ? "Tinjau & kumpulkan" : "Berikutnya →";
    [...$("nav-soal").children].forEach((b, i) => {
      b.classList.toggle("terisi", S.jawaban[i] != null); b.classList.toggle("kini", i === idx);
      b.classList.toggle("py", i >= 25);
    });
    const n = Object.keys(S.jawaban).length;
    $("progres").style.width = (n / 50 * 100) + "%"; $("progres-t").textContent = `${n} dari 50 terjawab`;
  };
  $("kartu-soal").addEventListener("click", e => {
    const b = e.target.closest(".op"); if (!b || S.selesai) return;
    S.jawaban[idx] = +b.dataset.j; simpan(kunciSimpan, S); render();
  });
  $("nav-soal").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; idx = +b.dataset.i; render(); keAtas(); });
  const keAtas = () => {
    const pita = document.querySelector(".pita-ujian").getBoundingClientRect().bottom;
    const t = $("kartu-soal").getBoundingClientRect().top;
    if (t < pita) window.scrollTo({ top: window.scrollY + t - pita - 12 });
  };
  $("prev").addEventListener("click", () => { if (idx > 0) { idx--; render(); keAtas(); } });
  $("next").addEventListener("click", () => { if (idx < 49) { idx++; render(); keAtas(); } else konfirmasi(); });
  $("btn-kumpul").addEventListener("click", konfirmasi);
  document.addEventListener("keydown", e => {
    if ($("ujian").hidden || $("dlg-kumpul").open || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight" && idx < 49) { idx++; render(); }
    if (e.key === "ArrowLeft" && idx > 0) { idx--; render(); }
    const h = HURUF.indexOf(e.key.toUpperCase()); if (h >= 0) { S.jawaban[idx] = h; simpan(kunciSimpan, S); render(); }
  });
  function konfirmasi() {
    const kosong = 50 - Object.keys(S.jawaban).length;
    $("dk-teks").textContent = kosong ? `Masih ada ${kosong} soal yang belum dijawab. Soal kosong dinilai salah.` : "Semua soal sudah dijawab.";
    $("dlg-kumpul").showModal();
  }
  $("dk-ya").addEventListener("click", () => { $("dlg-kumpul").close(); selesaikan("manual"); });
  $("dk-batal").addEventListener("click", () => $("dlg-kumpul").close());

  const jalankanWaktu = () => {
    clearInterval(detik);
    const batas = S.mulai + (C.durasiMenit || 60) * 60000;
    const tick = () => {
      const sisa = Math.max(0, batas - Date.now());
      const m = Math.floor(sisa / 60000), d = Math.floor(sisa % 60000 / 1000);
      $("waktu").textContent = `${String(m).padStart(2, "0")}:${String(d).padStart(2, "0")}`;
      $("pil-waktu").classList.toggle("kritis", sisa < 5 * 60000);
      if (sisa <= 0) { clearInterval(detik); selesaikan("waktu habis"); }
    };
    tick(); detik = setInterval(tick, 1000);
  };

  /* ---------- NILAI & PENGIRIMAN ---------- */
  function selesaikan(cara) {
    if (S.selesai) return;
    clearInterval(detik);
    let benarL = 0, benarP = 0, lembar = "";
    urut().forEach(([qi, perm], i) => {
      const j = S.jawaban[i];
      lembar += j == null ? "-" : HURUF[j];
      if (j != null && perm[j] === BANK.kunci[qi]) BANK.soal[qi].b === "LaTeX" ? benarL++ : benarP++;
    });
    S.selesai = Date.now();
    S.hasil = { benarL, benarP, benar: benarL + benarP, nilai: (benarL + benarP) * 2, lembar, cara,
      durasi: Math.round((S.selesai - S.mulai) / 6000) / 10 };
    if ((S.percobaan || 1) > 1) S.hasil.cara += ` (ulang ke-${S.percobaan - 1})`;
    simpan(kunciSimpan, S);
    window.removeEventListener("beforeunload", jaga);
    kirim(); tampilkanHasil();
  }
  const fmt = t => new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "medium" });
  async function kirim() {
    const st = $("status-kirim");
    if (!C.endpoint) { st.className = "status s-lokal"; st.textContent = "Nilai tersimpan di perangkat ini. Tunjukkan layar ini (atau tangkapan layarnya) kepada dosen."; return; }
    st.className = "status s-proses"; st.textContent = "Mengirim nilai ke dosen…";
    const h = S.hasil;
    try {
      await fetch(C.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ nama: S.nama, nim: S.nim, kode: S.kode, benarLatex: h.benarL, benarPython: h.benarP, benar: h.benar,
          nilai: h.nilai, durasi: h.durasi, jawaban: h.lembar, mulai: fmt(S.mulai), selesai: fmt(S.selesai), cara: h.cara }) });
      S.terkirim = true; simpan(kunciSimpan, S);
      st.className = "status s-ok"; st.textContent = "Nilai sudah terkirim ke dosen.";
      $("btn-kirim").hidden = true;
    } catch (e) {
      st.className = "status s-gagal"; st.textContent = "Nilai belum terkirim (koneksi terputus). Periksa internet lalu tekan Kirim ulang.";
      $("btn-kirim").hidden = false;
    }
  }
  $("btn-kirim").addEventListener("click", kirim);
  function tampilkanHasil() {
    tampil("hasil");
    const h = S.hasil;
    $("h-nama").textContent = S.nama; $("h-nim").textContent = S.nim; $("h-kode").textContent = S.kode;
    $("h-nilai").textContent = h.nilai;
    $("cincin").style.setProperty("--p", h.nilai);
    $("h-latex").textContent = `${h.benarL} / 25`; $("h-python").textContent = `${h.benarP} / 25`;
    $("bar-l").style.width = (h.benarL / 25 * 100) + "%"; $("bar-p").style.width = (h.benarP / 25 * 100) + "%";
    $("h-waktu").textContent = `${fmt(S.mulai)} – ${fmt(S.selesai)} (${String(h.durasi).replace(".", ",")} menit)`;
    $("h-predikat").textContent = h.nilai >= 80 ? "Sangat baik!" : h.nilai >= 70 ? "Baik" : h.nilai >= 56 ? "Cukup" : "Perlu belajar lagi";
    if (S.terkirim) { $("status-kirim").className = "status s-ok"; $("status-kirim").textContent = "Nilai sudah terkirim ke dosen."; }
    else if (!$("status-kirim").textContent) kirim();
    window.scrollTo({ top: 0 });
  }
}
