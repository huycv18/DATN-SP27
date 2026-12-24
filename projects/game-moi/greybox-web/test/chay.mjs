#!/usr/bin/env node
// Bộ chạy test: mỗi test/*.test.mjs một tiến trình, chạy song song.
//   cd "$(git rev-parse --show-toplevel)/projects/game-moi/greybox-web"
//   ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" test/chay.mjs
// Cờ: --loc <chữ trong tên file>  --han <giây mỗi file, 30>  --tong <giây cả bộ, 60>  --tu-thu (tự kiểm bộ chạy)
// Thoát 0: đậu hết. 1: có file RỚT hoặc TREO. 2: không rớt nhưng còn phép CHỜ.
import { spawn, spawnSync } from 'node:child_process';
import { readdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir, availableParallelism } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const thuMucTest = fileURLToPath(new URL('./', import.meta.url));

function gietCay(con) {
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(con.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' });
  else con.kill('SIGKILL');
}

function chayFile(duong, hanMs) {
  return new Promise((xong) => {
    const t0 = performance.now();
    let ra = '';
    let treo = false;
    let xongRoi = false;
    let hanPipe;
    const con = spawn(process.execPath, [duong], { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    const nhan = (s) => { ra = (ra + s).slice(-40000); };
    for (const ong of [con.stdout, con.stderr]) { ong.setEncoding('utf8'); ong.on('data', nhan); }
    const dongHo = setTimeout(() => { treo = true; gietCay(con); }, hanMs);
    const ket = (ma) => {
      if (xongRoi) return;
      xongRoi = true;
      clearTimeout(dongHo);
      clearTimeout(hanPipe);
      con.stdout.destroy();
      con.stderr.destroy();
      xong({ ra, ma, treo, giay: (performance.now() - t0) / 1000 });
    };
    con.on('error', (e) => { nhan(String(e)); ket(1); });
    con.on('close', ket);
    // Tiến trình cháu còn giữ ống thì 'close' không tới: chờ thêm 0,5 giây rồi bỏ.
    con.on('exit', (ma) => { hanPipe = setTimeout(() => ket(ma), 500); });
  });
}

function cham({ ra, ma, treo }) {
  const dong = ra.split('\n');
  const tong = dong.filter((d) => d.startsWith('##KHUNG ')).pop();
  const dem = tong ? JSON.parse(tong.slice(8)) : { dat: 0, rot: 0, cho: 0 };
  const chu = dong.filter((d) => !d.startsWith('##KHUNG ')).join('\n').trimEnd();
  let tt = 'ĐẠT';
  let lyDo = '';
  if (treo) { tt = 'TREO'; lyDo = 'quá hạn, đã cắt'; }
  else if (dem.rot > 0) tt = 'RỚT';
  else if (!tong) { tt = 'RỚT'; lyDo = 'không có phép kiểm (không dùng khung.mjs, hoặc chết trước khi tổng kết)'; }
  else if (dem.dat + dem.cho === 0) { tt = 'RỚT'; lyDo = 'không có phép kiểm nào'; }
  else if (ma !== 0 && ma !== 2) { tt = 'RỚT'; lyDo = `tiến trình thoát mã ${ma}`; }
  else if (dem.cho > 0) tt = 'CHỜ';
  return { tt, lyDo, dem, chu };
}

async function chayBo({ thuMuc, loc = '', han = 30, tong = 60, songSong = availableParallelism() }) {
  const files = readdirSync(thuMuc).filter((f) => f.endsWith('.test.mjs') && f.includes(loc)).sort();
  const cuoi = performance.now() + tong * 1000;
  const kq = new Array(files.length);
  let tiep = 0;
  const tho = async () => {
    while (tiep < files.length) {
      const i = tiep++;
      const conMs = cuoi - performance.now();
      if (conMs <= 0) { kq[i] = { file: files[i], tt: 'TREO', lyDo: 'hết giờ cả bộ, chưa chạy', dem: { dat: 0, rot: 0, cho: 0 }, chu: '', giay: 0 }; continue; }
      const r = await chayFile(join(thuMuc, files[i]), Math.min(han * 1000, conMs));
      kq[i] = { file: files[i], giay: r.giay, ...cham(r) };
    }
  };
  await Promise.all(Array.from({ length: Math.min(songSong, files.length) }, tho));
  const ma = !files.length || kq.some((k) => k.tt === 'RỚT' || k.tt === 'TREO') ? 1 : kq.some((k) => k.tt === 'CHỜ') ? 2 : 0;
  return { kq, ma };
}

function inKetQua({ kq, ma }, giay) {
  const s = { dat: 0, rot: 0, cho: 0 };
  for (const k of kq) {
    for (const n of Object.keys(s)) s[n] += k.dem[n];
    console.log(`${k.tt.padEnd(5)} ${k.file}  (${k.dem.dat} đạt, ${k.dem.rot} rớt, ${k.dem.cho} chờ, ${k.giay.toFixed(1)} giây)${k.lyDo ? `  ${k.lyDo}` : ''}`);
    const hien = k.tt === 'CHỜ' ? k.chu.split('\n').filter((d) => d.startsWith('CHỜ')).join('\n') : k.tt === 'ĐẠT' ? '' : k.chu;
    if (hien) console.log(hien.split('\n').map((d) => `      ${d}`).join('\n'));
  }
  if (!kq.length) console.log('RỚT   không tìm thấy file *.test.mjs nào');
  console.log(`\n${kq.length} file, ${s.dat} phép đạt, ${s.rot} rớt, ${s.cho} chờ, ${giay.toFixed(1)} giây. ${ma === 0 ? 'ĐẠT.' : ma === 2 ? 'CHƯA ĐỦ: còn phép CHỜ.' : 'RỚT.'}`);
}

// Tự kiểm bộ chạy bằng các file cố ý đậu, rớt, treo trong thư mục tạm.
async function tuThu() {
  const khung = new URL('./khung.mjs', import.meta.url).href;
  const d = mkdtempSync(join(tmpdir(), 'chay-'));
  const dau = `import { test, cho, assert } from ${JSON.stringify(khung)};\n`;
  const ca = {
    'dau.test.mjs': ['ĐẠT', `${dau}test('a', () => assert.equal(1, 1)); test('b', async () => {});`],
    'rot.test.mjs': ['RỚT', `${dau}test('a', () => assert.equal(1, 1)); test('sai', () => assert.equal(1, 2));`],
    'nem-ngoai.test.mjs': ['RỚT', `${dau}test('a', () => {}); throw new Error('lỗi ngoài test');`],
    'rong.test.mjs': ['RỚT', dau],
    'khong-khung.test.mjs': ['RỚT', `console.log('chạy rồi');`],
    'thoat-som.test.mjs': ['RỚT', `${dau}test('a', () => {}); process.exit(0);`],
    'cho.test.mjs': ['CHỜ', `${dau}test('a', () => {}); cho('b', 'chờ module');`],
    'promise-treo.test.mjs': ['RỚT', `${dau}test('a', () => new Promise(() => {}));`],
    'ngu-1.test.mjs': ['ĐẠT', `${dau}test('ngủ', () => new Promise((r) => setTimeout(r, 2000)));`],
    'ngu-2.test.mjs': ['ĐẠT', `${dau}test('ngủ', () => new Promise((r) => setTimeout(r, 2000)));`],
    'treo-hen-gio.test.mjs': ['TREO', `${dau}test('a', () => new Promise(() => setInterval(() => {}, 100)));`],
    'treo-vong-lap.test.mjs': ['TREO', `${dau}test('a', () => { for (;;); });`],
    'treo-co-chau.test.mjs': ['TREO', `import { spawn } from 'node:child_process';\n${dau}spawn(process.execPath, ['-e', 'setInterval(()=>{},100)'], { stdio: 'inherit' }); test('a', () => {}); setInterval(() => {}, 100);`],
  };
  try {
    for (const [f, [, ma]] of Object.entries(ca)) writeFileSync(join(d, f), ma);
    const t0 = performance.now();
    const { kq, ma } = await chayBo({ thuMuc: d, han: 4, tong: 30, songSong: 16 });
    const giay = (performance.now() - t0) / 1000;
    let sai = 0;
    const kiem = (dung, ten) => { if (!dung) sai++; console.log(`${dung ? 'ĐẠT' : 'RỚT'}   ${ten}`); };
    for (const k of kq) kiem(k.tt === ca[k.file][0], `${k.file}: mong ${ca[k.file][0]}, được ${k.tt}`);
    kiem(ma === 1, `mã thoát cả bộ là 1 (được ${ma})`);
    kiem(giay < 7, `13 file, 2 file ngủ 2 giây và 3 file treo hạn 4 giây xong dưới 7 giây (${giay.toFixed(1)})`);
    const hetGio = await chayBo({ thuMuc: d, loc: 'ngu', han: 4, tong: 1, songSong: 1 });
    kiem(hetGio.kq.every((k) => k.tt === 'TREO') && hetGio.ma === 1, 'quá hạn cả bộ thì file đang chạy bị cắt, file chưa chạy tính TREO');
    const khongCo = await chayBo({ thuMuc: d, loc: 'khong-ton-tai' });
    kiem(khongCo.ma === 1, 'không có file nào thì rớt');
    console.log(sai ? `\n${sai} phép RỚT.` : '\nBộ chạy đúng ở ca đậu, rớt, treo.');
    return sai ? 1 : 0;
  } finally {
    rmSync(d, { recursive: true, force: true });
  }
}

const co = (ten, macDinh) => { const i = process.argv.indexOf(ten); return i < 0 ? macDinh : process.argv[i + 1]; };
if (process.argv.includes('--tu-thu')) {
  process.exitCode = await tuThu();
} else {
  const t0 = performance.now();
  const kq = await chayBo({ thuMuc: thuMucTest, loc: co('--loc', ''), han: Number(co('--han', 30)), tong: Number(co('--tong', 60)), songSong: Number(co('--song', availableParallelism())) });
  inKetQua(kq, (performance.now() - t0) / 1000);
  process.exitCode = kq.ma;
}
