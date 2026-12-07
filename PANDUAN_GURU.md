# Panduan Guru: Merekod & Melihat Markah Murid

Markah murid disimpan dalam **Google Sheet milik cikgu sendiri**. Tiada pelayan berbayar diperlukan.

```
Murid (makmal maya) ──markah──► Google Apps Script ──► Google Sheet cikgu
Guru  (guru.html)   ◄──PIN────  Google Apps Script ◄── Google Sheet cikgu
```

## Langkah 1: Sediakan Google Sheet (sekali sahaja)

1. Buka https://sheets.new (log masuk akaun Google cikgu). Namakan, contohnya **Markah Makmal Sains Maya**.
2. Menu **Sambungan (Extensions) → Apps Script**.
3. Padam semua kod dalam `Code.gs`, kemudian tampal **seluruh** kandungan fail [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
4. Pada baris `const PIN_GURU = '1234';` tukar `1234` kepada PIN rahsia cikgu.
5. Tekan ikon 💾 **Simpan**.

## Langkah 2: Terbitkan sebagai Web App

1. Tekan **Deploy → New deployment**.
2. Klik ikon ⚙️ di sebelah "Select type" → pilih **Web app**.
3. Tetapkan:
   - **Execute as:** Me (akaun cikgu)
   - **Who has access:** Anyone
4. Tekan **Deploy**. Google akan meminta kebenaran: pilih akaun cikgu → **Advanced → Go to … (unsafe)** → **Allow**. (Amaran ini biasa untuk skrip yang cikgu tulis sendiri.)
5. Salin **Web app URL** (berakhir dengan `/exec`).

## Langkah 3: Masukkan URL ke dalam makmal

Buka fail `config.js` dan tampal URL tadi:

```js
window.MAKMAL_CONFIG = {
  SCORE_URL: 'https://script.google.com/macros/s/XXXXXXXX/exec',
};
```

Commit dan push ke GitHub; Vercel akan mengemas kini laman secara automatik.

## Langkah 4: Guna

- **Murid:** buka laman makmal, isi **nama penuh** dan **kelas**, dan jawab stesen. Markah dihantar selepas setiap stesen selesai.
- **Guru:** buka `https://<laman-anda>.vercel.app/guru.html`, masukkan PIN.
  - Tapis mengikut kelas, cari nama, susun lajur.
  - Lihat purata setiap stesen (topik yang lemah).
  - Muat turun CSV (boleh dibuka dalam Excel) atau cetak.
- Semua rekod mentah (setiap percubaan) juga boleh dilihat terus dalam helaian **Rekod** di Google Sheet.

Untuk melihat rupa papan pemuka tanpa data sebenar, buka `guru.html?demo`.

## Nota penting

- **Jika cikgu mengubah kod Apps Script**, buat **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy** supaya URL yang sama dikemas kini.
- **PIN** hanya melindungi papan pemuka daripada murid biasa; ia bukan keselamatan tahap tinggi. Jangan rekod maklumat sensitif (cth. No. KP) – nama dan kelas sudah memadai.
- Ejaan nama & kelas mesti sama setiap kali (cth. `1 Bestari`) supaya markah murid digabungkan dengan betul.
- Jika internet terputus, markah disimpan sementara dalam peranti murid dan dihantar semula apabila talian pulih.
- Jika `SCORE_URL` dibiarkan kosong, makmal tetap berfungsi seperti biasa tanpa merekod markah.
