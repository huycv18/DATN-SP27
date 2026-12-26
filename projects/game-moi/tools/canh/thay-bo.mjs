// Thay một lượt cả bộ hình cảnh bằng bản xuất thử (GD-135), gộp lại bảng hình rồi kiểm.
//   node tools/canh/thay-bo.mjs <thư mục bản mới> [thư mục game-moi nhận, mặc định là game này]
// Chỉ đụng các cảnh có trong bản mới. Không đụng canh/mon và cảnh không có trong bản mới (CINDER-NGOAI). Bản cũ cất ở <thư mục bản mới>-cu-<giờ>.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [nguon, dich = fileURLToPath(new URL('../../', import.meta.url))] = process.argv.slice(2).map((v) => resolve(v));
if (!nguon || !existsSync(nguon)) throw new Error('dùng: thay-bo.mjs <thư mục bản mới> [thư mục game-moi nhận]');
const ANH = join(dich, 'greybox-web/anh');
const CANH = join(ANH, 'canh');
const doc = (f) => JSON.parse(readFileSync(f, 'utf8'));
const hinhThieu = (bang, goc) => [...new Set(JSON.stringify(bang).match(/"[^"]+\.(?:webp|png)"/g)?.map((v) => v.slice(1, -1)) ?? [])].filter((f) => !existsSync(join(goc, f)));

// 1. Bản mới phải đủ trước khi đụng gì: mọi cảnh đang có đều có bản mới, trừ cảnh không có file gốc, và không mục nào trỏ file thiếu.
const moi = readdirSync(nguon).filter((t) => t.endsWith('.json')).map((t) => t.slice(0, -5));
const cu = readdirSync(CANH).filter((t) => t.endsWith('.json')).map((t) => t.slice(0, -5));
const sot = cu.filter((m) => !moi.includes(m) && m !== 'CINDER-NGOAI');
const la = moi.filter((m) => !cu.includes(m));
const loi = [...sot.map((m) => `chưa có bản mới của ${m}`), ...la.map((m) => `${m} không có trong game`)];
for (const m of moi) for (const e of Object.values(doc(join(nguon, `${m}.json`)).images)) {
  const f = e.file.startsWith('canh/mon/') ? join(ANH, e.file) : join(nguon, e.file.slice(5)); // hình món dùng chung thì phải có sẵn trong game
  if (!existsSync(f)) loi.push(`${m} thiếu ${e.file}`);
}
if (loi.length) { console.log(`CHƯA THAY GÌ:\n${loi.slice(0, 20).join('\n')}`); process.exit(1); }

// 2. Chép sang chỗ tạm cạnh đích rồi mới đổi tên, để không có lúc nửa mới nửa cũ.
const d = new Date();
const cat = `${nguon}-cu-${[d.getHours(), d.getMinutes(), d.getSeconds()].map((v) => String(v).padStart(2, '0')).join('')}`;
const tam = join(ANH, 'canh-tam');
rmSync(tam, { recursive: true, force: true });
mkdirSync(cat, { recursive: true });
cpSync(join(ANH, 'bang-anh.json'), join(cat, 'bang-anh.json'));
for (const m of moi) { if (existsSync(join(nguon, m))) cpSync(join(nguon, m), join(tam, m), { recursive: true }); cpSync(join(nguon, `${m}.json`), join(tam, `${m}.json`)); }
for (const m of moi) for (const t of [m, `${m}.json`]) {
  if (existsSync(join(CANH, t))) { cpSync(join(CANH, t), join(cat, t), { recursive: true }); rmSync(join(CANH, t), { recursive: true, maxRetries: 5, retryDelay: 200 }); }
  if (existsSync(join(tam, t))) renameSync(join(tam, t), join(CANH, t));
}
rmSync(tam, { recursive: true, force: true });
console.log(`Đã thay ${moi.length} cảnh. Bản cũ ở ${cat}`);

// 3. Gộp bảng hình rồi kiểm.
let hong = 0;
const chay = (ten, ...lenh) => {
  const r = spawnSync(process.execPath, lenh, { cwd: dich, encoding: 'utf8' });
  const ra = `${r.stdout}${r.stderr}`.trim().split('\n');
  if (r.status || ra.some((v) => /^(RỚT|LỖI)/.test(v))) { hong++; console.log(`RỚT ${ten}\n${ra.filter((v) => !/^ĐẠT/.test(v)).slice(0, 12).join('\n')}`); } else console.log(`ĐẠT ${ten}: ${ra.filter((v) => !/^##/.test(v)).at(ten === 'gộp bảng' ? -2 : -1).slice(0, 120)}`);
};
chay('gộp bảng', 'tools/gop-anh.mjs');
chay('bảng khớp khai báo', 'tools/gop-anh.mjs', '--kiem');
for (const t of ['hinh-vat', 'canh', 'anh-sang']) chay(t, `greybox-web/test/${t}.test.mjs`);
const thieu = hinhThieu(doc(join(ANH, 'bang-anh.json')), ANH);
if (thieu.length) { hong++; console.log(`RỚT ${thieu.length} mục trỏ file thiếu: ${thieu.slice(0, 5).join(', ')}`); } else console.log('ĐẠT mọi mục trong bang-anh.json đều có file');
if (hong) console.log(`Trả lại bản cũ: chép mọi thứ trong ${cat} đè lên ${CANH}, riêng bang-anh.json vào ${ANH}`);
else console.log('Commit cùng một lượt: greybox-web/anh/canh, greybox-web/anh/bang-anh.json, tools/canh/den-giu-co.json. Thiếu file cuối thì đóng gói báo lỗi.');
process.exit(hong ? 1 : 0);
