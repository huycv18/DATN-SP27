// Gom bản mới nhất của các file mở được bằng PhotoCraft, VectorCraft, FigCraft vào thư mục này.
// Chỉ chép, không dời, không xóa. Bản đã sửa tay trong thư mục này thì không bao giờ bị ghi đè.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(HERE);
const APPS = ['PhotoCraft', 'VectorCraft', 'FigCraft'];
const LOG = join(HERE, '.da-chep.json');
const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');
const list = JSON.parse(readFileSync(join(HERE, 'danh-sach.json'), 'utf8'));
const copied = existsSync(LOG) ? JSON.parse(readFileSync(LOG, 'utf8')) : {};
const rows = [];
let bad = 0;

for (const { app, ten, nguon, la, tinhTrang } of list) {
  const file = `${app}/${ten}${extname(nguon)}`;
  const src = join(ROOT, nguon);
  const dst = join(HERE, file);
  let result;
  if (!APPS.includes(app)) { result = 'SAI TÊN PHẦN MỀM'; bad++; }
  else if (!existsSync(src)) { result = 'THIẾU FILE GỐC'; bad++; }
  else {
    const want = hash(src);
    const have = existsSync(dst) ? hash(dst) : null;
    if (have === want) { result = 'đã khớp'; copied[file] = want; }
    else if (have && have !== copied[file]) { result = 'ĐÃ SỬA TAY, GIỮ NGUYÊN'; bad++; }
    else {
      mkdirSync(dirname(dst), { recursive: true });
      copyFileSync(src, dst);
      if (hash(dst) !== want) { result = 'CHÉP LỖI'; bad++; }
      else { result = have ? 'cập nhật' : 'chép mới'; copied[file] = want; }
    }
  }
  rows.push({ app, file, nguon, la, tinhTrang });
  console.log(`${result.padEnd(24)} ${file}`);
}

const known = new Set(rows.map((r) => r.file));
for (const app of APPS) {
  if (!existsSync(join(HERE, app))) continue;
  for (const f of readdirSync(join(HERE, app))) if (!known.has(`${app}/${f}`)) console.log(`${'ngoài danh sách'.padEnd(24)} ${app}/${f}`);
}
writeFileSync(LOG, JSON.stringify(copied, null, 1));

const table = APPS.map((app) => {
  const own = rows.filter((r) => r.app === app);
  if (!own.length) return '';
  const lines = own.map((r) => `| [${r.file.split('/')[1]}](${r.file}) | ${r.la} | ${r.tinhTrang} | \`${r.nguon}\` |`);
  return `### ${app}\n\n| File | Là gì | Tình trạng | File gốc |\n|---|---|---|---|\n${lines.join('\n')}\n`;
}).filter(Boolean).join('\n');
const readme = join(HERE, 'README.md');
const text = readFileSync(readme, 'utf8');
const [a, b] = ['<!-- bang -->', '<!-- het bang -->'];
if (!text.includes(a) || !text.includes(b)) throw new Error('README.md thiếu dấu bảng');
writeFileSync(readme, `${text.split(a)[0]}${a}\n\n${table}\n${b}${text.split(b)[1]}`);
console.log(`\n${rows.length} dòng, ${bad} chỗ cần xem. Bảng ghi ở ${relative(ROOT, readme)}`);
process.exitCode = bad ? 1 : 0;
