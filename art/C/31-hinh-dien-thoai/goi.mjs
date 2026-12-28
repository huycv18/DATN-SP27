// GD-151: đóng bộ hình nhẹ thành gói theo khuôn Tech Lead chốt: bang-anh.json và goi/<tên gói>.json, mỗi gói { tên hình: data URI }.
//   node art/C/31-hinh-dien-thoai/goi.mjs <thư mục do xuat_nho.py ra> [thư mục anh-nho]    không có thư mục ra thì chỉ cân
// Hình cảnh theo gói của bản PC (gopTrung). Hình rời theo xep-goi.json: mẫu nào khớp trước thì vào gói đó.
// Không gói: splash và logo (index.html gọi thẳng trước khi có mã), giao diện và icon (gom.mjs đã nhúng), vì bốn thứ này dùng chung với bản PC.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gopTrung } from '../../../projects/game-moi/greybox-web/artifact/soat-hinh.mjs';

const TRAN_GOI = 45;
const TRAN_MB = 5;
const XEP = JSON.parse(readFileSync(new URL('./xep-goi.json', import.meta.url), 'utf8'));
const khop = (mau, ten) => (mau.endsWith('*') ? ten.startsWith(mau.slice(0, -1)) : ten === mau);

/** bang: bảng hình của bộ nhẹ, khop đã thay bằng nội dung. doc(tên): Buffer. them: hình không có trong bảng (nhan-vat/).
 *  Trả { bangAnh: chữ JSON, goi: { tên gói: { tên hình: data URI } } }. */
export function dongGoi(bang, doc, them = [], xep = XEP) {
  const { bangAnh, nguon } = gopTrung(bang, doc);
  const goi = {};
  const daKhop = new Set();
  for (const ten of new Set([...[...bangAnh.matchAll(/"([^"\\:]+\.(?:png|webp|jpg))"/g)].map(([, t]) => t), ...them])) {
    const [, canh, hinh] = /^canh\/([\w-]+)\/(.+)$/.exec(ten) ?? [];
    const [noi, mau] = canh ? [canh] : Object.entries(xep).flatMap(([g, ds]) => ds.map((m) => [g, m])).find(([, m]) => khop(m, ten)) ?? [];
    if (!noi) throw new Error(`Hình chưa xếp gói, thêm mẫu vào xep-goi.json: ${ten}`);
    if (mau) daKhop.add(mau);
    const b = doc(nguon.get(ten) ?? ten);
    if (!b) throw new Error(`Bảng có ${ten} nhưng bộ nhẹ thiếu file`);
    (goi[noi] ??= {})[hinh ?? ten] = `data:image/${ten.endsWith('.png') ? 'png' : ten.endsWith('.jpg') ? 'jpeg' : 'webp'};base64,${b.toString('base64')}`;
  }
  const thua = Object.values(xep).flat().filter((m) => !daKhop.has(m));
  if (thua.length) throw new Error(`Mẫu không khớp hình nào: ${thua.join(', ')}`);
  const nang = Object.entries(goi).filter(([, g]) => JSON.stringify(g).length > TRAN_MB * 1e6).map(([k]) => k);
  if (nang.length) throw new Error(`Gói quá ${TRAN_MB} MB, phải tách: ${nang.join(', ')}`);
  if (Object.keys(goi).length > TRAN_GOI) throw new Error(`${Object.keys(goi).length} gói, quá ${TRAN_GOI}`);
  return { bangAnh, goi };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , vao, ra] = process.argv;
  const A = join(vao, 'anh');
  const doc = (ten) => { try { return readFileSync(join(A, ten)); } catch { return null; } };
  const bang = JSON.parse(readFileSync(join(A, 'bang-anh.json'), 'utf8'));
  const KHOP = new URL('../../../projects/game-moi/greybox-web/anh/', import.meta.url);
  for (const e of Object.values(bang.images)) if (typeof e.khop === 'string') e.khop = JSON.parse(readFileSync(new URL(e.khop, KHOP), 'utf8'));
  delete bang.icons;
  delete bang.giaoDien;
  const them = readdirSync(join(A, 'nhan-vat')).filter((t) => /^(viet|niamh|jonas|mei)-/.test(t)).map((t) => `nhan-vat/${t}`);
  const { bangAnh, goi } = dongGoi(bang, doc, them);
  if (ra) {
    mkdirSync(join(ra, 'goi'), { recursive: true });
    writeFileSync(join(ra, 'bang-anh.json'), bangAnh);
    for (const [k, g] of Object.entries(goi)) writeFileSync(join(ra, 'goi', `${k}.json`), JSON.stringify(g));
  }
  const can = Object.entries(goi).map(([k, g]) => [k, Object.keys(g).length, JSON.stringify(g).length / 1e6]).sort((a, b) => b[2] - a[2]);
  for (const [k, n, mb] of can) console.log(k.padEnd(30), String(n).padStart(4), mb.toFixed(2).padStart(7), k in XEP ? 'hình rời' : 'cảnh');
  console.log(`${can.length} gói, ${can.reduce((t, v) => t + v[1], 0)} hình, ${can.reduce((t, v) => t + v[2], 0).toFixed(2)} MB`);
}
