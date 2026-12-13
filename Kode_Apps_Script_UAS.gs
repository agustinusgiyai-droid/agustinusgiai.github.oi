/* Penyimpan nilai UAS Pemrograman Komputer — tempel di Google Sheet: Ekstensi > Apps Script */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName('Hasil') || ss.insertSheet('Hasil');
    var kepala = ['Waktu kirim', 'Nama', 'NIM', 'Kode', 'Benar LaTeX', 'Benar Python', 'Total benar',
                  'Nilai', 'Durasi (menit)', 'Jawaban (urutan paket)', 'Mulai', 'Selesai', 'Cara selesai', 'Kiriman ke-'];
    if (sh.getLastRow() === 0) sh.appendRow(kepala);
    var d = JSON.parse(e.postData.contents);
    var nimLama = sh.getRange(1, 3, sh.getLastRow(), 1).getValues().map(function (r) { return String(r[0]); });
    var ke = nimLama.filter(function (x) { return x === String(d.nim); }).length + 1;
    sh.appendRow([new Date(), d.nama, "'" + d.nim, d.kode, d.benarLatex, d.benarPython, d.benar,
                  d.nilai, d.durasi, d.jawaban, d.mulai, d.selesai, d.cara, ke]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
