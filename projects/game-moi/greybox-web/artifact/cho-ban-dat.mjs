// Chờ bản kế tiếp đáng đưa lên Artifact: cây nguồn yên 8 giây, cả bộ test đạt trên bản chụp.
//   cd projects/game-moi && node greybox-web/artifact/cho-ban-dat.mjs <thư mục tạm> [phút chờ trước]
// Bản đạt nằm ở <thư mục tạm>/chup-dat. Chỉ đọc repo.
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const goc = process.cwd(), S = process.argv[2], ra = path.join(S, 'chup-dat'), t0 = Date.now(), HAN = 45 * 60e3;
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));
const moiNhat = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((m, e) => Math.max(m, e.isDirectory() ? moiNhat(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).mtimeMs), 0);
const nguon = ['greybox-web/src', 'greybox-web/test', 'greybox-web/index.html', 'ban-giao/greybox-web'];
const moi = () => Math.max(...nguon.map((n) => { const p = path.join(goc, n); return fs.statSync(p).isDirectory() ? moiNhat(p) : fs.statSync(p).mtimeMs; }));
let daThu = 0, cuoi = 'chưa chạy được lần nào';
await ngu(Number(process.argv[3] ?? 0) * 60e3);
while (Date.now() - t0 < HAN) {
  const m = moi(), calm = JSON.parse(fs.readFileSync('ban-giao/greybox-web/greybox-map.json', 'utf8')).MapBounds.OpenRim.CalmWidth;
  if (m !== daThu && Date.now() - m > 8e3) {
    daThu = m; fs.rmSync(ra, { recursive: true, force: true }); fs.mkdirSync(path.join(ra, 'ban-giao'), { recursive: true });
    for (const n of ['greybox-web', 'tools', 'config', 'strings', 'gdd/he-thong', 'ban-giao/greybox-web']) fs.cpSync(path.join(goc, n), path.join(ra, n), { recursive: true });
    fs.mkdirSync(path.join(ra, 'ban-giao/art'), { recursive: true });
    for (const f of ['map-dang-a-ten.json', 'vu-khi-bac-1.md']) fs.copyFileSync(path.join(goc, 'ban-giao/art', f), path.join(ra, 'ban-giao/art', f)); // chữ trên bản đồ, số đo đầu nòng cho test
    if (moi() === m) {
      const r = spawnSync(process.execPath, ['greybox-web/test/chay.mjs'], { cwd: ra, encoding: 'utf8', env: process.env });
      cuoi = r.stdout.trim().split('\n').at(-1);
      if (r.status !== 0) console.log('chưa đạt', new Date().toLocaleTimeString('vi'), r.stdout.split('\n').filter((d) => /RỚT|CHỜ/.test(d)).slice(0, 6).join(' | '));
      if (r.status === 0) { console.log('ĐẠT', new Date().toLocaleTimeString('vi'), 'CalmWidth', calm, cuoi); process.exit(0); }
    }
  }
  await ngu(5000);
}
console.log('HẾT GIỜ', cuoi); process.exit(1);
