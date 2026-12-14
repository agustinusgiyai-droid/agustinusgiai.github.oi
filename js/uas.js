/* Halaman UAS: masuk (Nama, NIM, kode) → soal dari server → 60 menit → server menilai → nilai tampil.
   Keamanan: kunci jawaban TIDAK ada di browser. Soal hanya dikirim server setelah NIM + kode pribadi cocok,
   waktu mulai dicatat server, dan nilai dihitung server dari jawaban mentah. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const HURUF = "ABCDE";
  const C = window.UAS_CONFIG || {};
  const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ambil = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

  let SOAL = [], ID = null, S = null, H = null, idx = 0, detik = null, batas = 0, kunciSimpan = "";
  const N = () => SOAL.length;

  /* Permintaan sederhana (text/plain, tanpa header khusus) agar diterima Google Apps Script tanpa preflight */
  const api = async body => {
    const r = await fetch(C.endpoint, { method: "POST", body: JSON.stringify(body), redirect: "follow" });
    if (!r.ok) throw new Error("http");
    return r.json();
  };
  const PESAN = {
    cocok: "NIM dan kode masuk tidak cocok. Pakai kode pribadi yang tertulis di samping nama Anda (contoh: UAS003-K7QM).",
    blokir: "Terlalu banyak percobaan kode yang salah. Tunggu 15 menit lalu coba lagi, atau hubungi dosen.",
    tutup: "UAS belum dibuka atau sudah ditutup. Silakan menunggu instruksi dosen.",
    sesi: "Sesi ujian tidak ditemukan. Masuk ulang dengan NIM dan kode yang sama.",
    jaringan: "Tidak dapat terhubung ke server UAS. Periksa koneksi internet, lalu coba lagi.",
    lain: "Server sedang sibuk. Tunggu beberapa detik, lalu coba lagi."
  };
  const pesanGalat = r => PESAN[r && r.galat] || PESAN.lain;

  const tampil = id => ["masuk", "ujian", "hasil"].forEach(x => { $(x).hidden = x !== id; });

  /* ---------- MASUK ---------- */
  if (!C.endpoint) { $("f-masuk").hidden = true; $("tutup").hidden = false; }
  $("f-masuk").addEventListener("submit", async e => {
    e.preventDefault();
    const nama = $("nama").value.trim().replace(/\s+/g, " ");
    const nim = $("nim").value.replace(/\D/g, "");
    const kode = $("kode").value.trim().toUpperCase().replace(/\s+/g, "");
    const pesan = $("pesan-masuk"), btn = $("btn-mulai");
    pesan.textContent = "";
    if (nama.split(" ").length < 2) { pesan.textContent = "Tulis nama lengkap Anda (minimal dua kata), sesuai daftar hadir."; $("nama").focus(); return; }
    if (nim.length < 8) { pesan.textContent = "NIM tidak valid. Periksa kembali angka NIM Anda."; $("nim").focus(); return; }
    btn.disabled = true; btn.textContent = "Memeriksa…";
    let r;
    try { r = await api({ aksi: "mulai", nama, nim, kode }); }
    catch (err) { r = { ok: false, galat: "jaringan" }; }
    btn.disabled = false; btn.textContent = "Mulai UAS";
    if (!r.ok) { pesan.textContent = pesanGalat(r); return; }
    if (r.selesai) { H = r; return tampilkanHasil(); }
    SOAL = r.soal;
    ID = { nim: r.nim, kode, nama: r.nama, paket: r.paket, percobaan: r.percobaan };
    kunciSimpan = `uasPK:${r.nim}:${r.percobaan}`;
    S = ambil(kunciSimpan) || { jawaban: {}, selesai: false, cara: "" };
    simpan(kunciSimpan, S);
    batas = Date.now() + r.sisaDetik * 1000;           // waktu dari server, bukan jam perangkat
    if (S.selesai) return kumpulkan();                  // sudah dikumpulkan tetapi belum tercatat: kirim ulang
    if (r.sisaDetik <= 0) return selesaikan("waktu habis");
    mulaiUjian();
  });

  /* ---------- UJIAN ---------- */
  const mulaiUjian = () => {
    tampil("ujian");
    $("u-nama").textContent = ID.nama; $("u-nim").textContent = ID.nim; $("u-kode").textContent = ID.paket;
    $("nav-soal").innerHTML = SOAL.map((_, i) => `<button type="button" data-i="${i}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join("");
    idx = 0; render(); jalankanWaktu();
    window.addEventListener("beforeunload", jaga);
  };
  const jaga = e => { if (S && !S.selesai) { e.preventDefault(); e.returnValue = ""; } };
  const render = () => {
    const s = SOAL[idx], pilih = S.jawaban[idx];
    $("kartu-soal").className = "kartu-soal " + (s.b === "LaTeX" ? "s-latex" : "s-python");
    $("kartu-soal").innerHTML = `
      <div class="ks-kepala"><span class="ks-no">Soal ${idx + 1}<small>/${N()}</small></span>
        <span class="ks-bagian">${s.b === "LaTeX" ? "Bagian A · LaTeX" : "Bagian B · Python"}</span><span class="ks-topik">${esc(s.t)}</span></div>
      <p class="ks-narasi">${md(s.n)}</p>
      ${s.k ? `<pre class="ks-kode"><code>${esc(s.k)}</code></pre>` : ""}
      <p class="ks-tanya">${md(s.q)}</p>
      <div class="opsi" role="radiogroup" aria-label="Pilihan jawaban">
        ${s.o.map((teks, j) => `<button type="button" role="radio" aria-checked="${pilih === j}" class="op${pilih === j ? " dipilih" : ""}" data-j="${j}">
          <span class="op-h">${HURUF[j]}</span><span class="op-t">${md(teks)}</span></button>`).join("")}
      </div>`;
    $("prev").disabled = idx === 0;
    $("next").textContent = idx === N() - 1 ? "Tinjau & kumpulkan" : "Berikutnya →";
    [...$("nav-soal").children].forEach((b, i) => {
      b.classList.toggle("terisi", S.jawaban[i] != null); b.classList.toggle("kini", i === idx);
      b.classList.toggle("py", SOAL[i].b !== "LaTeX");
    });
    const n = Object.keys(S.jawaban).length;
    $("progres").style.width = (n / N() * 100) + "%"; $("progres-t").textContent = `${n} dari ${N()} terjawab`;
  };
  const pilihJawaban = j => { if (S.selesai) return; S.jawaban[idx] = j; simpan(kunciSimpan, S); render(); };
  $("kartu-soal").addEventListener("click", e => { const b = e.target.closest(".op"); if (b) pilihJawaban(+b.dataset.j); });
  $("nav-soal").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; idx = +b.dataset.i; render(); keAtas(); });
  const keAtas = () => {
    const pita = document.querySelector(".pita-ujian").getBoundingClientRect().bottom;
    const t = $("kartu-soal").getBoundingClientRect().top;
    if (t < pita) window.scrollTo({ top: window.scrollY + t - pita - 12 });
  };
  $("prev").addEventListener("click", () => { if (idx > 0) { idx--; render(); keAtas(); } });
  $("next").addEventListener("click", () => { if (idx < N() - 1) { idx++; render(); keAtas(); } else konfirmasi(); });
  $("btn-kumpul").addEventListener("click", konfirmasi);
  document.addEventListener("keydown", e => {
    if ($("ujian").hidden || $("dlg-kumpul").open || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight" && idx < N() - 1) { idx++; render(); }
    if (e.key === "ArrowLeft" && idx > 0) { idx--; render(); }
    const h = HURUF.indexOf(e.key.toUpperCase()); if (h >= 0) pilihJawaban(h);
  });
  function konfirmasi() {
    const kosong = N() - Object.keys(S.jawaban).length;
    $("dk-teks").textContent = kosong ? `Masih ada ${kosong} soal yang belum dijawab. Soal kosong dinilai salah.` : "Semua soal sudah dijawab.";
    $("dlg-kumpul").showModal();
  }
  $("dk-ya").addEventListener("click", () => { $("dlg-kumpul").close(); selesaikan("manual"); });
  $("dk-batal").addEventListener("click", () => $("dlg-kumpul").close());

  const jalankanWaktu = () => {
    clearInterval(detik);
    const tick = () => {
      const sisa = Math.max(0, batas - Date.now());
      const m = Math.floor(sisa / 60000), d = Math.floor(sisa % 60000 / 1000);
      $("waktu").textContent = `${String(m).padStart(2, "0")}:${String(d).padStart(2, "0")}`;
      $("pil-waktu").classList.toggle("kritis", sisa < 5 * 60000);
      if (sisa <= 0) { clearInterval(detik); selesaikan("waktu habis"); }
    };
    tick(); detik = setInterval(tick, 1000);
  };

  /* ---------- PENGUMPULAN: server yang menilai ---------- */
  function selesaikan(cara) {
    if (S.selesai) return;
    clearInterval(detik);
    S.selesai = true; S.cara = cara; simpan(kunciSimpan, S);
    window.removeEventListener("beforeunload", jaga);
    kumpulkan();
  }
  async function kumpulkan() {
    tampil("hasil");
    $("h-nama").textContent = ID.nama; $("h-nim").textContent = ID.nim; $("h-kode").textContent = ID.paket;
    $("h-nilai").textContent = "…"; $("cincin").style.setProperty("--p", 0);
    $("h-latex").textContent = $("h-python").textContent = "–"; $("h-waktu").textContent = "–"; $("h-predikat").textContent = "";
    $("bar-l").style.width = $("bar-p").style.width = "0%";
    const st = $("status-kirim");
    st.className = "status s-proses"; st.textContent = "Mengirim jawaban ke server dosen untuk dinilai…";
    $("btn-kirim").hidden = true;
    const jawaban = SOAL.map((_, i) => S.jawaban[i] == null ? -1 : S.jawaban[i]);
    let r;
    try { r = await api({ aksi: "kumpul", nim: ID.nim, kode: ID.kode, percobaan: ID.percobaan, jawaban, cara: S.cara }); }
    catch (e) { r = { ok: false, galat: "jaringan" }; }
    if (r.ok) { H = r; S.tercatat = true; simpan(kunciSimpan, S); return tampilkanHasil(); }
    st.className = "status s-gagal";
    st.textContent = "Jawaban belum tercatat. " + pesanGalat(r) + " Jawaban Anda tetap tersimpan di perangkat ini; tekan Kirim ulang.";
    $("btn-kirim").hidden = false;
  }
  $("btn-kirim").addEventListener("click", kumpulkan);

  function tampilkanHasil() {
    tampil("hasil");
    $("h-nama").textContent = H.nama; $("h-nim").textContent = H.nim; $("h-kode").textContent = H.paket;
    $("h-nilai").textContent = H.nilai;
    $("cincin").style.setProperty("--p", H.nilai);
    $("h-latex").textContent = `${H.benarL} / 25`; $("h-python").textContent = `${H.benarP} / 25`;
    $("bar-l").style.width = (H.benarL / 25 * 100) + "%"; $("bar-p").style.width = (H.benarP / 25 * 100) + "%";
    $("h-waktu").textContent = H.waktu;
    $("h-predikat").textContent = H.nilai >= 80 ? "Sangat baik!" : H.nilai >= 70 ? "Baik" : H.nilai >= 56 ? "Cukup" : "Perlu belajar lagi";
    $("status-kirim").className = "status s-ok"; $("status-kirim").textContent = "Nilai sudah tercatat di server dosen.";
    $("btn-kirim").hidden = true;
    window.scrollTo({ top: 0 });
  }
}
