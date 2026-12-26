#!/usr/bin/env node
// So bản game tự chơi (greybox-web/src/am-thanh/nhac-may.mjs) với WAV bản A do nhac.py dựng: dựng cùng đoạn trong Edge rồi so độ to và phổ.
//   ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" tools/am-thanh/so-nhac.mjs <thư mục ra>
//   python -X utf8 tools/am-thanh/so_nhac.py <thư mục ra>
import { createServer } from 'node:http';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { moEdge } from './edge.mjs';
import { handle } from '../../greybox-web/phuc-vu.mjs';

const ra = process.argv[2];
mkdirSync(ra, { recursive: true });
const may = createServer((q, s) => {
  if (q.method !== 'POST') return handle(q, s);
  const phan = [];
  q.on('data', (d) => phan.push(d));
  q.on('end', () => { writeFileSync(join(ra, `${new URL(q.url, 'http://x').pathname.slice(1)}.f32`), Buffer.concat(phan)); s.end(); });
});
await new Promise((r) => may.listen(0, '127.0.0.1', r));
const e = await moEdge();
const het = setTimeout(async () => { console.log('RỚT quá 90 s'); await e.dong(); process.exit(1); }, 90000);
try {
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/index.html?khong`);
  for (const [ten, bai, lop] of [['BGM_Station_Day_A', 'tram', ['phim', 'phimDu', 'bass', 'moc', 'sao', 'xat']], ['BGM_Wake_Near_A', 'ngoai', ['nen', 'chude']], ['BGM_Wake_Near_A_Mid', 'ngoai', ['giua']], ['BGM_Wake_Near_A_Far', 'ngoai', ['xa']]]) {
    console.log(await e.chay(`(async () => {
      const { moBai } = await import('/greybox-web/src/am-thanh/nhac-may.mjs');
      const { default: SO } = await import('/greybox-web/src/am-thanh/nhac-a.mjs');
      const b = SO.${bai}, sr = 48000, n = Math.round(b.dai * sr), dem0 = 8 * sr; // 8 giây mồi cho đuôi vang như file lặp
      const t0 = performance.now();
      const ac = new OfflineAudioContext(2, n + dem0, sr);
      const nhac = moBai(ac, { ...b, lop: Object.fromEntries(${JSON.stringify(lop)}.map((l) => [l, b.lop[l]])) }, ac.destination, { mucDau: 1, tu: b.dai - 8 });
      // Đặt nốt dần như trong game, không dồn cả bài vào một lúc.
      for (let g = 1; g < b.dai + 8; g += 1) ac.suspend(g).then(() => { nhac.lich(g + 1.5); ac.resume(); });
      nhac.lich(1.5);
      const dem = await ac.startRendering();
      const trai = dem.getChannelData(0).subarray(dem0), phai = dem.getChannelData(1).subarray(dem0);
      const gop = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { gop[i * 2] = trai[i]; gop[i * 2 + 1] = phai[i]; }
      await fetch('/${ten}', { method: 'POST', body: gop.buffer });
      return '${ten} dựng ' + ((performance.now() - t0) / 1000).toFixed(1) + ' s cho ' + Math.round(b.dai + 8) + ' s nhạc';
    })()`));
  }
} finally {
  clearTimeout(het);
  await e.dong();
  may.close();
}
