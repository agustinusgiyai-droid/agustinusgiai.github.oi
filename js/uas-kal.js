/* UAS Kalkulus I: 20 pilihan ganda + 3 essay hitungan, 120 menit.
   Keamanan: kunci jawaban TIDAK ada di browser. Soal dikirim server setelah NIM + kode pribadi cocok,
   waktu mulai dicatat server, pilihan ganda dinilai server, essay dinilai dosen. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const HURUF = "ABCDE";
  const C = window.UAS_KAL_CONFIG || {};
  const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ambil = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };

  /* Palet simbol: "|" = posisi kursor setelah disisipkan */
  const PALET = [
    ["Pangkat", ["²", "³", "⁴", "ⁿ", "⁻¹", "^(|)", "x₁", "x₂"]],
    ["Operasi", ["+", "−", "±", "×", "÷", "·", "( | )/( )", "√(|)", "∛(|)", "|x|"]],
    ["Relasi", ["=", "≠", "≈", "<", ">", "≤", "≥", "→", "⇒", "∴"]],
    ["Kalkulus", ["lim x→|", "∞", "f′(x)", "f″(x)", "dy/dx", "∫", "∫ dari | sampai  ", "dx", "[ | ] dari  sampai ", "Δ"]],
    ["Konstanta & fungsi", ["π", "e", "θ", "°", "sin ", "cos ", "tan ", "ln(|)", "e^(|)"]],
    ["Lain-lain", ["( )", "[ ]", "{ }", ";", "≡"]]
  ];
  const tombolPalet = PALET.map(([n, isi]) => `<div class="palet-g"><span>${n}</span>${isi.map(s =>
    `<button type="button" data-ins="${esc(s)}" title="Sisipkan ${esc(s.replace("|", ""))}">${esc(s.replace("|", "").replace(/\s+$/, "") || s)}</button>`).join("")}</div>`).join("");

  let PGS = [], ES = [], ID = null, S = null, H = null, idx = 0, detik = null, batas = 0, kunciSimpan = "", tunda = null;
  const N = () => PGS.length + ES.length;
  const api = async body => {
    const r = await fetch(C.endpoint, { method: "POST", body: JSON.stringify(body), redirect: "follow" });
    if (!r.ok) throw new Error("http");
    return r.json();
  };
  const PESAN = {
    cocok: "NIM dan kode masuk tidak cocok. Pakai kode pribadi yang tertulis di samping nama Anda (contoh: UAS003-K7QM).",
    blokir: "Terlalu banyak percobaan kode yang salah. Tunggu 3 menit lalu coba lagi, atau hubungi dosen.",
    tutup: "UAS belum dibuka atau sudah ditutup. Silakan menunggu instruksi dosen.",
    sesi: "Sesi ujian tidak ditemukan. Masuk ulang dengan NIM dan kode yang sama.",
    jaringan: "Tidak dapat terhubung ke server UAS. Periksa koneksi internet, lalu coba lagi.",
    lain: "Server sedang sibuk. Tunggu beberapa detik, lalu coba lagi."
  };
  const pesanGalat = r => PESAN[r && r.galat] || PESAN.lain;
  const tampil = id => ["masuk", "ujian", "hasil"].forEach(x => { $(x).hidden = x !== id; });
  const terisi = i => i < PGS.length ? S.jawaban[i] != null : !!(S.essay[i - PGS.length] || "").trim();

  /* ---------- MASUK ---------- */
  if (!C.endpoint) { $("f-masuk").hidden = true; $("tutup").hidden = false; }
  $("f-masuk").addEventListener("submit", async e => {
    e.preventDefault();
    const nama = $("nama").value.trim().replace(/\s+/g, " ");
    const nim = $("nim").value.replace(/\D/g, "");
    const kode = $("kode").value.trim().toUpperCase().replace(/\s+/g, "");
    const pesan = $("pesan-masuk"), btn = $("btn-mulai");
    pesan.textContent = "";
    if (nama.length < 3) { pesan.textContent = "Tulis nama lengkap Anda, sesuai daftar hadir."; $("nama").focus(); return; }
    if (nim.length < 8) { pesan.textContent = "NIM tidak valid. Periksa kembali angka NIM Anda."; $("nim").focus(); return; }
    btn.disabled = true; btn.textContent = "Memeriksa…";
    let r;
    try { r = await api({ aksi: "mulai", nama, nim, kode }); } catch (err) { r = { ok: false, galat: "jaringan" }; }
    btn.disabled = false; btn.textContent = "Mulai UAS";
    if (!r.ok) { pesan.textContent = pesanGalat(r); return; }
    if (r.selesai) { H = r; return tampilkanHasil(); }
    PGS = r.pg; ES = r.essay;
    ID = { nim: r.nim, kode, nama: r.nama, kelas: r.kelas, paket: r.paket, percobaan: r.percobaan };
    kunciSimpan = `uasKal:${r.nim}:${r.percobaan}`;
    S = ambil(kunciSimpan) || { jawaban: {}, essay: ["", "", ""], selesai: false, cara: "" };
    simpan(kunciSimpan, S);
    batas = Date.now() + r.sisaDetik * 1000;
    if (S.selesai) return kumpulkan();
    if (r.sisaDetik <= 0) return selesaikan("waktu habis");
    mulaiUjian();
  });

  /* ---------- UJIAN ---------- */
  const mulaiUjian = () => {
    tampil("ujian");
    $("u-nama").textContent = ID.nama; $("u-nim").textContent = ID.nim; $("u-kode").textContent = `Kelas ${ID.kelas} · ${ID.paket}`;
    $("nav-soal").innerHTML = [...PGS.map((_, i) => `<button type="button" data-i="${i}" aria-label="Soal pilihan ganda ${i + 1}">${i + 1}</button>`),
      ...ES.map((_, j) => `<button type="button" class="es" data-i="${PGS.length + j}" aria-label="Essay ${j + 1}">E${j + 1}</button>`)].join("");
    idx = 0; render(); jalankanWaktu();
    window.addEventListener("beforeunload", jaga);
  };
  const jaga = e => { if (S && !S.selesai) { e.preventDefault(); e.returnValue = ""; } };
  const render = () => {
    const k = $("kartu-soal");
    if (idx < PGS.length) {
      const s = PGS[idx], pilih = S.jawaban[idx];
      k.className = "kartu-soal s-latex";
      k.innerHTML = `
        <div class="ks-kepala"><span class="ks-no">Soal ${idx + 1}<small>/${PGS.length}</small></span>
          <span class="ks-bagian">Pilihan ganda · 2,5 poin</span><span class="ks-topik">${esc(s.t)}</span></div>
        <p class="ks-tanya mt">${s.h}</p>
        <div class="opsi" role="radiogroup" aria-label="Pilihan jawaban">
          ${s.o.map((teks, j) => `<button type="button" role="radio" aria-checked="${pilih === j}" class="op${pilih === j ? " dipilih" : ""}" data-j="${j}">
            <span class="op-h">${HURUF[j]}</span><span class="op-t mt">${teks}</span></button>`).join("")}
        </div>`;
    } else {
      const j = idx - PGS.length, s = ES[j];
      k.className = "kartu-soal s-esai";
      k.innerHTML = `
        <div class="ks-kepala"><span class="ks-no">Essay ${j + 1}<small>/${ES.length}</small></span>
          <span class="ks-bagian">Essay hitungan</span><span class="ks-topik">${esc(s.t)}</span><span class="ks-skor">${s.s} poin</span></div>
        <p class="ks-narasi mt">${s.h}</p>
        <div class="palet" aria-label="Palet simbol matematika">${tombolPalet}</div>
        <label class="sr-only" for="esai">Jawaban essay ${j + 1}</label>
        <textarea id="esai" class="esai" spellcheck="false" placeholder="Tuliskan langkah-langkah penyelesaian. Contoh:&#10;f′(x) = 3x² − 12x + 9&#10;f′(x) = 0 ⇒ x = 1 atau x = 3"></textarea>
        <div class="esai-info"><span id="esai-simpan">Tersimpan otomatis</span><span id="esai-n"></span></div>
        <p class="esai-tip">Klik tombol simbol untuk menyisipkannya di posisi kursor. Tulis setiap langkah di baris baru; jawaban akhir dan satuan wajib ditulis.</p>`;
      const ta = $("esai");
      ta.value = S.essay[j] || "";
      $("esai-n").textContent = `${ta.value.length} / 8000 karakter`;
      ta.maxLength = 8000;
    }
    $("prev").disabled = idx === 0;
    $("next").textContent = idx === N() - 1 ? "Tinjau & kumpulkan" : "Berikutnya →";
    [...$("nav-soal").children].forEach((b, i) => { b.classList.toggle("terisi", terisi(i)); b.classList.toggle("kini", i === idx); });
    const n = [...Array(N()).keys()].filter(terisi).length;
    $("progres").style.width = (n / N() * 100) + "%"; $("progres-t").textContent = `${n} dari ${N()} terisi`;
  };
  const simpanEssay = () => {
    const ta = $("esai"); if (!ta) return;
    S.essay[idx - PGS.length] = ta.value; simpan(kunciSimpan, S);
    $("esai-n").textContent = `${ta.value.length} / 8000 karakter`;
    const b = $("nav-soal").children[idx]; if (b) b.classList.toggle("terisi", terisi(idx));
    const n = [...Array(N()).keys()].filter(terisi).length;
    $("progres").style.width = (n / N() * 100) + "%"; $("progres-t").textContent = `${n} dari ${N()} terisi`;
  };
  const sisipkan = teks => {
    const ta = $("esai"); if (!ta || S.selesai) return;
    const p = teks.indexOf("|"), bersih = teks.replace("|", "");
    const a = ta.selectionStart, b = ta.selectionEnd;
    ta.setRangeText(bersih, a, b, "end");
    if (p >= 0) ta.selectionStart = ta.selectionEnd = a + p;
    ta.focus(); simpanEssay();
  };
  const pilihJawaban = j => { if (S.selesai || idx >= PGS.length) return; S.jawaban[idx] = j; simpan(kunciSimpan, S); render(); };
  $("kartu-soal").addEventListener("click", e => {
    const b = e.target.closest(".op"); if (b) return pilihJawaban(+b.dataset.j);
    const p = e.target.closest("[data-ins]"); if (p) sisipkan(p.dataset.ins);
  });
  $("kartu-soal").addEventListener("mousedown", e => { if (e.target.closest("[data-ins]")) e.preventDefault(); }); // kursor tidak lepas dari kotak jawaban
  $("kartu-soal").addEventListener("input", e => { if (e.target.id === "esai") { clearTimeout(tunda); $("esai-simpan").textContent = "Menyimpan…"; tunda = setTimeout(() => { simpanEssay(); $("esai-simpan").textContent = "Tersimpan otomatis"; }, 400); } });
  const pindah = i => { simpanEssay(); idx = i; render(); keAtas(); };
  $("nav-soal").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pindah(+b.dataset.i); });
  const keAtas = () => {
    const pita = document.querySelector(".pita-ujian").getBoundingClientRect().bottom;
    const t = $("kartu-soal").getBoundingClientRect().top;
    if (t < pita) window.scrollTo({ top: window.scrollY + t - pita - 12 });
  };
  $("prev").addEventListener("click", () => { if (idx > 0) pindah(idx - 1); });
  $("next").addEventListener("click", () => { if (idx < N() - 1) pindah(idx + 1); else konfirmasi(); });
  $("btn-kumpul").addEventListener("click", konfirmasi);
  document.addEventListener("keydown", e => {
    if ($("ujian").hidden || $("dlg-kumpul").open || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight" && idx < N() - 1) pindah(idx + 1);
    if (e.key === "ArrowLeft" && idx > 0) pindah(idx - 1);
    const h = HURUF.indexOf(e.key.toUpperCase()); if (h >= 0) pilihJawaban(h);
  });
  function konfirmasi() {
    simpanEssay();
    const kosongPG = PGS.length - Object.keys(S.jawaban).length;
    const kosongE = ES.filter((_, j) => !(S.essay[j] || "").trim()).length;
    const bagian = [kosongPG ? `${kosongPG} soal pilihan ganda` : "", kosongE ? `${kosongE} essay` : ""].filter(Boolean).join(" dan ");
    $("dk-teks").textContent = bagian ? `Masih ada ${bagian} yang belum dijawab.` : "Semua soal sudah dijawab.";
    $("dlg-kumpul").showModal();
  }
  $("dk-ya").addEventListener("click", () => { $("dlg-kumpul").close(); selesaikan("manual"); });
  $("dk-batal").addEventListener("click", () => $("dlg-kumpul").close());

  const jalankanWaktu = () => {
    clearInterval(detik);
    const tick = () => {
      const sisa = Math.max(0, batas - Date.now());
      const j = Math.floor(sisa / 3600000), m = Math.floor(sisa % 3600000 / 60000), d = Math.floor(sisa % 60000 / 1000);
      $("waktu").textContent = `${j}:${String(m).padStart(2, "0")}:${String(d).padStart(2, "0")}`;
      $("pil-waktu").classList.toggle("kritis", sisa < 10 * 60000);
      if (sisa <= 0) { clearInterval(detik); selesaikan("waktu habis"); }
    };
    tick(); detik = setInterval(tick, 1000);
  };

  /* ---------- PENGUMPULAN ---------- */
  function selesaikan(cara) {
    if (S.selesai) return;
    simpanEssay(); clearInterval(detik);
    S.selesai = true; S.cara = cara; simpan(kunciSimpan, S);
    window.removeEventListener("beforeunload", jaga);
    kumpulkan();
  }
  async function kumpulkan() {
    tampil("hasil");
    $("h-nama").textContent = ID.nama; $("h-nim").textContent = ID.nim; $("h-kode").textContent = `Kelas ${ID.kelas} · ${ID.paket}`;
    $("h-nilai").textContent = "…"; $("cincin").style.setProperty("--p", 0);
    $("h-pg").textContent = "–"; $("h-waktu").textContent = "–"; $("h-predikat").textContent = ""; $("bar-pg").style.width = "0%";
    const st = $("status-kirim");
    st.className = "status s-proses"; st.textContent = "Mengirim jawaban ke server dosen…";
    $("btn-kirim").hidden = true;
    const jawaban = PGS.map((_, i) => S.jawaban[i] == null ? -1 : S.jawaban[i]);
    let r;
    try { r = await api({ aksi: "kumpul", nim: ID.nim, kode: ID.kode, percobaan: ID.percobaan, jawaban, essay: S.essay, cara: S.cara }); }
    catch (e) { r = { ok: false, galat: "jaringan" }; }
    if (r.ok) { H = r; S.tercatat = true; simpan(kunciSimpan, S); return tampilkanHasil(); }
    st.className = "status s-gagal";
    st.textContent = "Jawaban belum tercatat. " + pesanGalat(r) + " Jawaban Anda tetap tersimpan di perangkat ini; tekan Kirim ulang.";
    $("btn-kirim").hidden = false;
  }
  $("btn-kirim").addEventListener("click", kumpulkan);

  function tampilkanHasil() {
    tampil("hasil");
    $("h-nama").textContent = H.nama; $("h-nim").textContent = H.nim; $("h-kode").textContent = `Kelas ${H.kelas} · ${H.paket}`;
    const nilai = String(H.nilaiPG).replace(".", ",");
    $("h-nilai").textContent = nilai;
    $("cincin").style.setProperty("--p", H.nilaiPG * 2);
    $("h-pg").textContent = `${H.benarPG} / 20 benar`; $("bar-pg").style.width = (H.benarPG / 20 * 100) + "%";
    $("h-waktu").textContent = H.waktu;
    $("h-predikat").textContent = "Nilai essay (maksimal 50) menyusul setelah diperiksa dosen.";
    $("status-kirim").className = "status s-ok"; $("status-kirim").textContent = "Jawaban pilihan ganda dan essay sudah tercatat di server dosen.";
    $("btn-kirim").hidden = true;
    window.scrollTo({ top: 0 });
  }
}
