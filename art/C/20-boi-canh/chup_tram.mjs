// Chụp trong trạm Ember bằng game thật, thế giới mới tinh (Edge ẩn, hồ sơ trống nên không đụng bản lưu nào).
//   cd projects/game-moi && node ../../art/C/20-boi-canh/chup_tram.mjs <thư mục ra> HUB:-3.3,0.2 KH05:-1,9 [moc=C1.4,C1.6] [sua]
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const GAME = process.cwd();
const { handle } = await import(pathToFileURL(join(GAME, 'greybox-web/phuc-vu.mjs')).href);
const [ra, ...cho] = process.argv.slice(2);
const moc = (cho.find((c) => c.startsWith('moc=')) ?? 'moc=').slice(4).split(',').filter(Boolean);
const sua = cho.includes('sua'); // sua: coi như mọi phòng đã sửa
const diem = cho.filter((c) => !c.startsWith('moc=') && c !== 'sua' && c !== 'tatsang' && !c.startsWith('sang=') && !c.startsWith('quay=')).map((c) => { const [ten, p] = c.split(':'); const [x, z] = p.split(',').map(Number); return { ten, x, z }; });
const tepSang = (cho.find((c) => c.startsWith('sang=')) ?? '').slice(5); // sang=<file.json>: { SceneLight, LightSource } dùng thử thay hai bảng config, chỉ trong lần chụp này. tatsang: tắt lớp ánh sáng
const giayQuay = Number((cho.find((c) => c.startsWith('quay=')) ?? '').slice(5)); // quay=10: quay mười giây mp4 ở mỗi điểm
const bangSang = tepSang ? readFileSync(tepSang, 'utf8') : 'null';
mkdirSync(ra, { recursive: true });
const trong = `const bao = (t, b) => fetch('/__ket/' + t, { method: 'POST', body: b }); const cho = (ms) => new Promise((r) => setTimeout(r, ms));
const quay = async (cv, ten, giay, ve) => { const r = new MediaRecorder(cv.captureStream(30), { mimeType: 'video/mp4;codecs=avc1', videoBitsPerSecond: 9e6 }); const m = []; r.ondataavailable = (e) => m.push(e.data); const xong = new Promise((x) => { r.onstop = x; }); r.start(); const t0 = performance.now(); while (performance.now() - t0 < giay * 1000) { ve?.((performance.now() - t0) / 1000); await new Promise((x) => setTimeout(x, 25)); } r.stop(); await xong; await bao(ten + '_mp4', new Blob(m)); };
(async () => {
  while (!globalThis.greybox?.images?.size) await cho(200);
  await cho(2500);
  const nut = (chu) => [...document.querySelectorAll('button')].find((b) => b.offsetParent && chu.test(b.textContent));
  nut(/Thế giới mới/)?.click(); await cho(1200);
  const c = greybox.ctx; let nhat = [];
  for (let i = 0; i < 40; i++) {
    const b = nut(/^\\s*(?:Esc|Enter|E)?\\s*(Tiếp|Bỏ qua|Bắt đầu|Tạo|Vào|Xong|Đóng|Ra ngoài|Đi|Được|Đồng ý|Dậy|Mở mắt)/);
    nhat.push([c.game?.where, !!c.tram, b?.textContent?.trim().slice(0, 30), [...document.querySelectorAll('button')].filter((q) => q.offsetParent).map((q) => q.textContent.trim().slice(0, 18)).slice(0, 6)]);
    if (b) b.click(); else for (const code of ['Space', 'Enter']) for (const t of ['keydown', 'keyup']) (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent(t, { code, key: code === 'Space' ? ' ' : code, bubbles: true }));
    await cho(350);
    if (c.tram && !b && i > 14) break;
  }
  for (const m of ${JSON.stringify(moc)}) c.game.milestones[m] = true;
  if (${sua}) { for (const m of ['KH04', 'KH05', 'KH06', 'KH07', 'ENG1']) c.game.rooms[m] = true; for (const m of ['C1.4', 'C1.6']) c.game.milestones[m] = true; }
  const t = c.tram; const thu = ${bangSang}; if (thu) Object.assign(c.c1, thu); if (${cho.includes('tatsang')}) c.render.anhSang = false; const khung = {};
  for (const d of ${JSON.stringify(diem)}) {
    if (!t) break;
    Object.assign(t, { x: d.x, z: d.z, duong: [], dich: null }); await cho(2600);
    khung[d.ten] = [c.camera.x, c.camera.z, c.camera.scale()]; const cv = document.querySelector('canvas'); await bao(d.ten, await new Promise((r) => cv.toBlob(r, 'image/png'))); if (${giayQuay > 0}) await quay(cv, d.ten, ${giayQuay || 0});
  }
  await bao('xong', JSON.stringify({ khung, nhat: nhat.slice(0, 12), cuoi: nhat.at(-1), phong: t?.phong, x: t?.x, z: t?.z, anh: greybox.images.size }));
})().catch((e) => bao('xong', JSON.stringify({ loi: String(e?.stack ?? e) })));`;
let xong; const doi = new Promise((r) => { xong = r; });
const may = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/__ket/')) {
    const m = []; for await (const c of req) m.push(c); const ten = decodeURIComponent(req.url.slice(7)); const b = Buffer.concat(m);
    if (ten === 'xong') xong(JSON.parse(b.toString('utf8'))); else if (/^[\w-]+$/.test(ten)) writeFileSync(join(ra, ten.endsWith('_mp4') ? `${ten.slice(0, -4)}.mp4` : `${ten}.png`), b);
    res.end();
  } else if (req.url === '/greybox-web/?moi') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(readFileSync(join(GAME, 'greybox-web/index.html'), 'utf8').replace('<head>', '<head><script>for (const e of ["blur", "visibilitychange"]) addEventListener(e, (v) => v.stopImmediatePropagation(), true); requestAnimationFrame = (f) => setTimeout(() => f(performance.now()), 16);</script>').replace('</body>', `<script type="module">${trong}</script></body>`)); } else await handle(req, res);
});
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const hoSo = mkdtempSync(join(realpathSync.native(tmpdir()), 'edge-')); const EDGE = `${process.env['ProgramFiles(x86)']}/Microsoft/Edge/Application/msedge.exe`;
const edge = spawn(EDGE, ['--headless=new', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--no-first-run', '--mute-audio', '--window-size=1920,1080', '--force-device-scale-factor=1', `--user-data-dir=${hoSo}`, `http://127.0.0.1:${may.address().port}/greybox-web/?moi`], { stdio: 'ignore', windowsHide: true });
const k = await Promise.race([doi, new Promise((r) => { setTimeout(r, 85000, { loi: 'quá 85 giây' }).unref(); })]);
spawnSync('taskkill', ['/T', '/F', '/PID', String(edge.pid)], { windowsHide: true, stdio: 'ignore' }); may.closeAllConnections(); may.close();
try { rmSync(hoSo, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Edge chưa nhả file */ }
console.log(JSON.stringify(k, null, 0).slice(0, 2600));
