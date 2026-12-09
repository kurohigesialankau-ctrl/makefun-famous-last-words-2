// Famous Last Words Before Prod Breaks: satu baris tentang kata-kata terakhir
// sebelum production rusak.
// PENALARAN (revisi kedua): "staying up all night" masih terlalu umum —
// kelelahan generik, bukan momen deploy yang spesifik. Ganti punchline
// menjadi "me, up all night, watching logs": sekarang rollback plan-nya
// bukan sekadar orang begadang, melainkan orang yang menatap log sampai
// pagi — adegan deploy jam 2 pagi yang segar dan benar. Koma setelah "me"
// memberi jeda komedi sebelum snap-nya jatuh. Panjang jadi 137 karakter,
// tetap satu kalimat dan tetap dalam gate 1-140.
import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT =
  'Shipping it now, the migration is backwards compatible, I checked it twice, and the rollback plan is me, up all night, watching logs.';

if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${TEXT.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, TEXT, 'utf8');
console.log(TEXT);
