// Quay màn trình chiếu thành video dự phòng 80 giây, 1920 x 1080, không tiếng (Edge ẩn).
//   cd projects/game-moi && node tools/quay-trinh-chieu.mjs <thư mục ra>
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const GAME = process.cwd();
const { handle } = await import(pathToFileURL(join(GAME, 'greybox-web/phuc-vu.mjs')).href);
const ra = process.argv[2];
mkdirSync(ra, { recursive: true });
const trong = `const bao = (t, b) => fetch('/__ket/' + t, { method: 'POST', body: b }); const cho = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  while (!globalThis.greybox?.trinhChieu) await cho(200);
  const { ctx, images, trinhChieu: tc } = greybox; tc.dung(); await images.sau; await cho(1500);
  const cv = document.querySelector('canvas'); for (let s = 0; s < 80; s += 1.5) { tc.khung(s, 0.05); await cho(0); } tc.khung(79.9, 0.02); await cho(300);
  const kieu = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8'].find((k) => MediaRecorder.isTypeSupported(k)); const may = new MediaRecorder(cv.captureStream(30), { mimeType: kieu, videoBitsPerSecond: 8e6 }); const manh = []; may.ondataavailable = (e) => { if (e.data.size) manh.push(e.data); };
  may.start(1000); const dau = performance.now(); let cu = dau; let n = 0; let cham = 0;
  while (performance.now() - dau < 80000) { await cho(12); const luc = performance.now(); const dt = (luc - cu) / 1000; cu = luc; if (dt > 0.05) cham++; tc.khung((luc - dau) / 1000, Math.min(0.1, dt)); n++; }
  await new Promise((r) => { may.onstop = r; may.stop(); });
  await bao('video', new Blob(manh)); await bao('xong', JSON.stringify({ kieu, khung: n, cham }));
})().catch((e) => bao('xong', JSON.stringify({ loi: String(e?.stack ?? e) })));`;
let xong; const doi = new Promise((r) => { xong = r; });
const may = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/__ket/')) {
    const m = []; for await (const c of req) m.push(c); const ten = decodeURIComponent(req.url.slice(7)); const b = Buffer.concat(m);
    if (ten === 'xong') xong(JSON.parse(b.toString('utf8'))); else if (/^[\w-]+$/.test(ten)) writeFileSync(join(ra, `${ten}.${ten === 'video' ? 'webm' : 'png'}`), b);
    res.end();
  } else if (req.url === '/greybox-web/?trinh-chieu=1') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(readFileSync(join(GAME, 'greybox-web/index.html'), 'utf8').replace('<head>', '<head><script>requestAnimationFrame = (f) => setTimeout(() => f(performance.now()), 16);</script>').replace('</body>', `<script type="module">${trong}</script></body>`)); } else await handle(req, res);
});
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const hoSo = mkdtempSync(join(realpathSync.native(tmpdir()), 'edge-')); const EDGE = `${process.env['ProgramFiles(x86)']}/Microsoft/Edge/Application/msedge.exe`;
const edge = spawn(EDGE, ['--headless=new', '--no-first-run', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--mute-audio', '--window-size=1920,1080', '--force-device-scale-factor=1', `--user-data-dir=${hoSo}`, `http://127.0.0.1:${may.address().port}/greybox-web/?trinh-chieu=1`], { stdio: 'ignore', windowsHide: true });
const k = await Promise.race([doi, new Promise((r) => { setTimeout(r, 150000, { loi: 'quá 150 giây' }).unref(); })]);
spawnSync('taskkill', ['/T', '/F', '/PID', String(edge.pid)], { windowsHide: true, stdio: 'ignore' }); may.closeAllConnections(); may.close();
try { rmSync(hoSo, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Edge chưa nhả file */ }
console.log(JSON.stringify(k, null, 0).slice(-2400));
