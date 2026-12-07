/**
 * Makmal Sains Maya – penerima markah murid (Google Apps Script)
 * ---------------------------------------------------------------
 * 1. Buka Google Sheet baharu → Sambungan (Extensions) → Apps Script.
 * 2. Padam kod sedia ada, tampal SEMUA kod ini, tukar PIN_GURU di bawah.
 * 3. Deploy → New deployment → jenis "Web app"
 *      Execute as: Me   |   Who has access: Anyone
 * 4. Salin URL Web app (berakhir dengan /exec) ke dalam fail config.js.
 * Lihat PANDUAN_GURU.md untuk langkah penuh.
 */

const PIN_GURU = '1234';   // ← TUKAR kepada PIN rahsia anda
const NAMA_HELAIAN = 'Rekod';
const TAJUK = ['Masa', 'Nama', 'Kelas', 'Stesen', 'Nama Stesen', 'Betul', 'Jumlah', 'Peratus', 'ID Peranti'];

function helaian_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMA_HELAIAN);
  if (!sh) {
    sh = ss.insertSheet(NAMA_HELAIAN);
    sh.appendRow(TAJUK);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, TAJUK.length).setFontWeight('bold').setBackground('#dbeafe');
  }
  return sh;
}

// Elak teks murid ditafsir sebagai formula dalam Sheet
function bersih_(s, max) {
  return String(s == null ? '' : s).slice(0, max || 60).replace(/^[=+\-@]/, "'");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Makmal menghantar markah ke sini selepas setiap stesen selesai. */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'Data tidak sah' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    helaian_().appendRow([
      new Date(),
      bersih_(d.nama),
      bersih_(d.kelas, 30).toUpperCase(),
      Number(d.stesen) || 0,
      bersih_(d.namaStesen),
      Number(d.betul) || 0,
      Number(d.jumlah) || 0,
      Number(d.peratus) || 0,
      bersih_(d.peranti, 40),
    ]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

/** Papan pemuka guru (guru.html) membaca rekod dari sini – perlukan PIN. */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.ping) return json_({ ok: true, ping: true });
  if (String(p.pin || '') !== PIN_GURU) return json_({ ok: false, error: 'PIN salah' });
  const v = helaian_().getDataRange().getValues();
  v.shift();
  return json_({
    ok: true,
    rows: v.map(r => ({
      masa: r[0], nama: r[1], kelas: r[2], stesen: r[3], namaStesen: r[4],
      betul: r[5], jumlah: r[6], peratus: r[7], peranti: r[8],
    })),
  });
}
