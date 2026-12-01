// Kiểm và đếm danh sách sự kiện VFX trong danh-sach-vfx.md.
// Chạy: node art/C/10-vfx/dem-vfx.mjs   (từ gốc repo)
// 1. Mỗi dòng bảng mục 2: cột "GDD ghi" phải có nguyên văn ở đúng file:dòng nguồn.
// 2. Mọi dòng tab Assets có chữ VFX hoặc hiệu ứng phải được ít nhất một dòng trỏ tới.
// 3. Đếm theo nhóm và phạm vi, ghi bảng vào giữa hai dấu dem-vfx trong file.
// Lỗi thì in danh sách và thoát mã 1, không ghi file.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const goc = new URL('../../../', import.meta.url);
const FILE = new URL('art/C/10-vfx/danh-sach-vfx.md', goc);
const thuMuc = {
  'Assets.tsv': 'projects/game-moi/gdd/sheet/',
  '00-khung-game.md': 'projects/game-moi/gdd/',
};
const duongDan = (f) => new URL((thuMuc[f] ?? 'projects/game-moi/gdd/he-thong/') + f, goc);
const cache = {};
const dongCua = (f) => (cache[f] ??= readFileSync(duongDan(f), 'utf8').split(/\r?\n/));
const o = (l) => l.split('|').slice(1, -1).map((s) => s.trim());

const md = readFileSync(FILE, 'utf8');
const hang = md.split(/\r?\n/).filter((l) => /^\| \d+ \|/.test(l)).map(o);
const NHOM = ['Combat', 'Di chuyển', 'Nhặt và khai thác', 'Môi trường và hazard', 'Trạm và cảng', 'UI'];
const loi = [];

hang.forEach(([so, ten, nhom, pham, trich, nguon, stt], i) => {
  if (Number(so) !== i + 1) loi.push(`#${so}: số thứ tự lệch, mong ${i + 1}`);
  if (!NHOM.includes(nhom)) loi.push(`#${so}: nhóm lạ "${nhom}"`);
  if (!['MVP', 'Sau MVP'].includes(pham)) loi.push(`#${so}: phạm vi lạ "${pham}"`);
  const m = nguon.match(/^([\w.-]+):(\d+)$/);
  if (!m) return loi.push(`#${so}: nguồn sai dạng "${nguon}"`);
  const dong = dongCua(m[1])[Number(m[2]) - 1] ?? '';
  if (!dong.includes(trich)) loi.push(`#${so} ${ten}: không thấy "${trich}" ở ${nguon}`);
});

// Mọi dòng VFX của tab Assets phải có mặt
const assets = dongCua('Assets.tsv').slice(1).map((l) => l.split('\t'));
const daTro = new Set(hang.map((c) => c[6]).filter(Boolean));
for (const [stt, ten] of assets) {
  if (/VFX|[Hh]iệu ứng/.test(ten ?? '') && !daTro.has(stt)) loi.push(`Assets STT ${stt} chưa có dòng: ${ten.slice(0, 60)}`);
}
for (const s of daTro) if (!assets.some(([stt]) => stt === s)) loi.push(`Assets STT ${s} không tồn tại`);

if (loi.length) {
  console.error(loi.join('\n'));
  process.exit(1);
}

// Đếm
const dem = (nhom, pham) => hang.filter((c) => (!nhom || c[2] === nhom) && (!pham || c[3] === pham)).length;
const bang = [
  '| Nhóm | MVP | Sau MVP | Tổng |',
  '|---|---|---|---|',
  ...NHOM.map((n) => `| ${n} | ${dem(n, 'MVP')} | ${dem(n, 'Sau MVP')} | ${dem(n)} |`),
  `| **Tổng** | **${dem(null, 'MVP')}** | **${dem(null, 'Sau MVP')}** | **${hang.length}** |`,
  '',
  `Tab Assets: ${assets.filter(([, t]) => /VFX|[Hh]iệu ứng/.test(t ?? '')).length} trên ${assets.filter(([, t]) => /VFX|[Hh]iệu ứng/.test(t ?? '')).length} dòng có chữ VFX hoặc hiệu ứng đã có mặt, bảng trỏ tới ${daTro.size} STT. Trích dẫn khớp GDD: ${hang.length} trên ${hang.length} dòng.`,
];
assert.equal(NHOM.reduce((s, n) => s + dem(n), 0), hang.length, 'tổng theo nhóm phải bằng số dòng');

const moi = md.replace(/(<!-- dem-vfx:bat-dau -->)[\s\S]*?(<!-- dem-vfx:het -->)/, `$1\n${bang.join('\n')}\n$2`);
writeFileSync(FILE, moi);
console.log(bang.join('\n'));
