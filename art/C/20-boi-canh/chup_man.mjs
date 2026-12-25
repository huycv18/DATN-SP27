// Chụp màn giao diện thật của game (cả chữ và nút), thế giới mới trong hồ sơ Edge trống. Bấm lần lượt các nút theo chữ rồi chụp.
//   cd projects/game-moi && node ../../art/C/20-boi-canh/chup_man.mjs <ảnh ra.png> "Bắt đầu" "Bắt đầu" "Bỏ qua" ["js=<lệnh chạy trong trang>"]   [va=noi_tinh_day.mjs]
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const GAME = process.cwd(); const { handle } = await import(pathToFileURL(join(GAME, 'greybox-web/phuc-vu.mjs')).href); const [ra, ...ds] = process.argv.slice(2); const tepVa = ds.find((c) => c.startsWith('va='))?.slice(3); const bam = ds.filter((c) => !c.startsWith('va=')); const va = tepVa && await import(pathToFileURL(join(GAME, '../../art/C/20-boi-canh', tepVa)).href); const ngu = (ms) => new Promise((r) => { setTimeout(r, ms); });
const may = createServer((q, s) => {
  if (!va || q.url.split('?')[0] !== va.TEP) return handle(q, s);
  const goc = readFileSync(join(GAME, va.TEP.slice(1)), 'utf8').replace(/\r\n/g, '\n'); s.setHeader('Content-Type', 'text/javascript; charset=utf-8');
  return s.end(va.VA.reduce((t, [a, b]) => { if (t.split(a).length !== 2) throw new Error(`mã đã đổi, không thấy: ${a.slice(0, 50)}`); return t.replace(a, () => b); }, goc));
}); await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const hoSo = mkdtempSync(join(realpathSync.native(tmpdir()), 'edge-')); const edge = spawn(`${process.env['ProgramFiles(x86)']}/Microsoft/Edge/Application/msedge.exe`, ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--mute-audio', '--window-size=1920,1080', '--force-device-scale-factor=1', `--user-data-dir=${hoSo}`, 'about:blank'], { stdio: 'ignore', windowsHide: true });
try {
  let cong; for (let i = 0; i < 60 && !cong; i++) { await ngu(250); try { cong = readFileSync(join(hoSo, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* chưa mở xong */ } }
  const trang = (await (await fetch(`http://127.0.0.1:${cong}/json`)).json()).find((t) => t.type === 'page'); const ws = new WebSocket(trang.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
  let n = 0; const doi = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); doi.get(m.id)?.(m.result); }; const goi = (method, params = {}) => new Promise((r) => { doi.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await goi('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false }); await goi('Page.navigate', { url: `http://127.0.0.1:${may.address().port}/greybox-web/` });
  const js = async (expression) => (await goi('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }))?.result?.value; for (let i = 0; i < 120 && !(await js('!!globalThis.greybox?.images?.size')); i++) await ngu(250); await ngu(1500);
  for (const chu of bam) { let ok = false; if (chu.startsWith('js=')) { console.log('js', await js(chu.slice(3))); await ngu(900); continue; } for (let i = 0; i < 24 && !ok; i++) { ok = await js(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.offsetParent && !x.disabled && ${new RegExp(chu)}.test(x.textContent)); b?.click(); return !!b; })()`); if (!ok) await ngu(250); } console.log(chu, ok ? 'đã bấm' : 'KHÔNG THẤY'); await ngu(900); }
  await ngu(600); writeFileSync(ra, Buffer.from((await goi('Page.captureScreenshot', { format: 'png' })).data, 'base64')); console.log(await js("[...document.querySelectorAll('button')].filter((q) => q.offsetParent).map((q) => q.textContent.trim().slice(0, 20)).join(' | ')")); ws.close();
} finally { spawnSync('taskkill', ['/T', '/F', '/PID', String(edge.pid)], { windowsHide: true, stdio: 'ignore' }); may.closeAllConnections(); may.close(); try { rmSync(hoSo, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Edge chưa nhả file */ } }
