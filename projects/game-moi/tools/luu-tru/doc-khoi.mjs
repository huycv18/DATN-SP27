// Lưu trữ đợt 14: phần đọc khối số từ GDD cũ, chỉ ba sim trong thư mục này dùng. Khối nguồn đã bị gỡ khỏi GDD.
import { readFileSync } from 'node:fs';
import { soVn } from '../lib.mjs';

// Đọc bảng giữa <!--B:TÊN--> và <!--/B:TÊN--> thành mảng object theo header.
export function docKhoi(file, ten) {
  const txt = readFileSync(file, 'utf8');
  const m = txt.match(new RegExp(`<!--B:${ten}-->([\\s\\S]*?)<!--/B:${ten}-->`));
  if (!m) throw new Error(`Không thấy khối ${ten} trong ${file}`);
  const hang = m[1].split(/\r?\n/).filter((l) => /^\|/.test(l) && !/^\|[\s:|-]+\|$/.test(l.trim()));
  const tach = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const head = tach(hang[0]);
  return hang.slice(1).map((l) => Object.fromEntries(tach(l).map((c, i) => [head[i], c])));
}

// Hệ số a của k(N) = 1 + a (N - 1) theo dải, đọc bảng "| Dải | a | k(2) ..." ở map.md mục 3.8 (gd-world giữ). Một nguồn cho sim chuyến và sim combat.
export function docHeSoDai(file) {
  const txt = readFileSync(file, 'utf8');
  const muc = txt.split(/^### /m).find((x) => x.startsWith('3.8'));
  const out = {};
  for (const m of (muc || '').matchAll(/^\| (Vành đai ngoài|Vành đai trong|Vùng trung tâm) \| ([\d,]+) \| [\d,]+ \|/gm)) out[m[1]] = soVn(m[2]);
  if (Object.keys(out).length !== 3) throw new Error(`Không đọc được bảng a theo dải ở ${file} mục 3.8`);
  return out;
}

// Nhóm hàng cảng: bảng "| ID nhóm | Nhóm hàng | ID kiện (gd-items) | ... | Mở |" ở tram-va-cang.md (gd-quan giữ).
// Trả { HC01: { ids: ['CGO-101', ...], tu: chương mở của nhóm }, ... }.
export function docNhomHang(file) {
  const out = {};
  for (const l of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = l.match(/^\| (HC\d{2}) \|/);
    if (!m || out[m[1]]) continue;
    const c = l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
    const ids = [...new Set((c[2].match(/CGO-\d{3}/g) || []))];
    const tu = Number((c[c.length - 1].match(/Chương (\d)/) || [])[1] || 1);
    out[m[1]] = { ids, tu };
  }
  if (!Object.keys(out).length) throw new Error(`Không đọc được bảng nhóm hàng ở ${file}`);
  return out;
}

// Cỡ kiện: khối <!--B:CGOSIZE--> của vat-pham.md, dạng "CGO-102..106, 109". Trả { 'CGO-102': 'Nhỏ', ... }.
export function docCoKien(file) {
  const out = {};
  for (const r of docKhoi(file, 'CGOSIZE')) {
    for (const phan of r['Kiện'].replace(/CGO-/g, '').split(',')) {
      const [a, b] = phan.trim().split('..').map(Number);
      for (let n = a; n <= (b || a); n++) out[`CGO-${n}`] = r['Cỡ'];
    }
  }
  return out;
}
