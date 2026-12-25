// Chụp Cảng giờ giao thương bằng game thật, tàu đặt tay vào dock. Dựng từ chup_tram.mjs.
//   cd projects/game-moi && node ../../art/C/20-boi-canh/chup_cang.mjs <thư mục ra> C1:-1.6,0 [tau=TA01,TA02,TA01] [yaw=0]
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { va } from './noi_cang.mjs';
const GAME = process.cwd();
const { handle } = await import(pathToFileURL(join(GAME, 'greybox-web/phuc-vu.mjs')).href);
const [ra, ...cho] = process.argv.slice(2);
const moc = (cho.find((c) => c.startsWith('moc=')) ?? 'moc=').slice(4).split(',').filter(Boolean);
const tau = (cho.find((c) => c.startsWith('tau=')) ?? 'tau=TA01,TA02,TA01').slice(4).split(','); // loại tàu ở ba dock, để trống là dock trống
const noi = cho.includes('noi'); // noi: nối thử cảnh KH07-giao-thuong bằng noi_cang.mjs
const yaw = (cho.find((c) => c.startsWith('yaw=')) ?? '').slice(4); // yaw=0: thử góc nhìn khác cho cảnh Cảng
const sua = cho.includes('sua'); // sua: coi như mọi phòng đã sửa
const diem = cho.filter((c) => !c.startsWith('moc=') && c !== 'sua' && c !== 'tatsang' && !c.startsWith('tau=') && !c.startsWith('yaw=') && c !== 'noi' && !c.startsWith('sang=') && c !== 'sach' && !c.startsWith('khung=')).map((c) => { const [ten, p] = c.split(':'); const [x, z] = p.split(',').map(Number); return { ten, x, z }; });
const tepSang = (cho.find((c) => c.startsWith('sang=')) ?? '').slice(5); // sang=<file.json>: { SceneLight, LightSource } dùng thử thay hai bảng config, chỉ trong lần chụp này. tatsang: tắt lớp ánh sáng
const sach = cho.includes('sach'); // sach: bỏ thẻ, nhãn và bảng số, để cắt tranh. Người đứng ngoài khung thì đặt điểm ở xa
const khung = (cho.find((c) => c.startsWith('khung=')) ?? 'khung=0,0,6.5').slice(6).split(','); // khung=x,z,cỡ: tâm và cỡ khung hình khi có sach
const bangSang = tepSang ? readFileSync(tepSang, 'utf8') : 'null';
mkdirSync(ra, { recursive: true });
const trong = `const bao = (t, b) => fetch('/__ket/' + t, { method: 'POST', body: b }); const cho = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  while (!globalThis.greybox?.images?.size) await cho(200);
  await cho(2500);
  const nut = (chu) => [...document.querySelectorAll('button')].find((b) => b.offsetParent && chu.test(b.textContent));
  nut(/Thế giới mới/)?.click(); await cho(1200);
  const c = greybox.ctx; let nhat = []; const thu = ${bangSang}; if (thu) Object.assign(c.c1, thu);
  for (let i = 0; i < 40; i++) {
    const b = nut(/^\\s*(?:Esc|Enter|E)?\\s*(Tiếp|Bỏ qua|Bắt đầu|Tạo|Vào|Xong|Đóng|Ra ngoài|Đi|Được|Đồng ý|Dậy|Mở mắt)/);
    nhat.push([c.game?.where, !!c.tram, b?.textContent?.trim().slice(0, 30), [...document.querySelectorAll('button')].filter((q) => q.offsetParent).map((q) => q.textContent.trim().slice(0, 18)).slice(0, 6)]);
    if (b) b.click(); else for (const code of ['Space', 'Enter']) for (const t of ['keydown', 'keyup']) (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent(t, { code, key: code === 'Space' ? ' ' : code, bubbles: true }));
    await cho(350);
    if (c.tram && !b && i > 14) break;
  }
  for (const m of ${JSON.stringify(moc)}) c.game.milestones[m] = true;
  if (${sua}) { for (const m of ['KH04', 'KH05', 'KH06', 'KH07', 'ENG1']) c.game.rooms[m] = true; for (const m of ['C1.4', 'C1.6']) c.game.milestones[m] = true; }
  const T = ${JSON.stringify(tau)}; const M = [{ key: 'CGO-101|2', qty: 6 }, { key: 'CGO-102|2', qty: 4 }];
  for (const m of ['KH04', 'KH05', 'KH06', 'KH07', 'ENG1']) c.game.rooms[m] = true; for (const m of ['C1.4', 'C1.6']) c.game.milestones[m] = true; c.game.milestones['C1.7'] = 3; c.game.milestones['C1.8'] = 3; c.game.phase = 'evening';
  c.game.where = 'port'; c.events.emit('trade:start', { menu: M, stage: 2 }); await cho(400);
  const t = c.trade; if (!t) { await bao('xong', JSON.stringify({ loi: 'không mở được phiên' })); return; }
  for (const o of ${JSON.stringify(diem)}) {
    const dat = () => { t.state = 'open'; t.time = 60; Object.assign(t.player, { x: o.x, z: o.z, vx: 0, vz: 0 }); T.forEach((loai, k) => { if (loai && !t.docks[k].ship) t.docks[k].ship = globalThis.__tau(k, loai); if (t.docks[k].ship) Object.assign(t.docks[k].ship, { state: 'waiting', timer: 0 }); }); };
    globalThis.__tau = (k, loai) => ({ id: 900 + k, type: loai, state: 'waiting', timer: 0, orderId: 900 + k, service: null, dock: k }); t.orders.push(...T.map((loai, k) => loai && ({ id: 900 + k, shipId: 900 + k, dock: k, key: ['CGO-101', 'CGO-102', 'CGO-103'][k], patience: [40, 22, 7][k], patienceMax: 45 })).filter(Boolean)); t.counter[0] = 'CGO-101'; t.counter[2] = 'CGO-102'; t.hand = 'CGO-103'; t.waste = 45; t.heat = 60; dat(); for (let k = 0; k < 6; k++) { dat(); await cho(150); }
    if (${sach}) c.render.overlays.splice(0); const cv = document.querySelector('canvas'); await bao(o.ten, await new Promise((r) => cv.toBlob(r, 'image/png')));
  }
  await bao('xong', JSON.stringify({ where: c.game.where, tau: t.docks.map((d) => d.ship?.type), loi: globalThis.__loi ?? null }));
})().catch((e) => bao('xong', JSON.stringify({ loi: String(e?.stack ?? e) })));`;
let xong; const doi = new Promise((r) => { xong = r; });
const may = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/__ket/')) {
    const m = []; for await (const c of req) m.push(c); const ten = decodeURIComponent(req.url.slice(7)); const b = Buffer.concat(m);
    if (ten === 'xong') xong(JSON.parse(b.toString('utf8'))); else if (/^[\w-]+$/.test(ten)) writeFileSync(join(ra, `${ten}.png`), b);
    res.end();
  } else if (noi && req.url.split('?')[0] === '/greybox-web/src/render/cang.mjs') { res.setHeader('Content-Type', 'text/javascript; charset=utf-8'); res.end(va(readFileSync(join(GAME, 'greybox-web/src/render/cang.mjs'), 'utf8').replace(/\r\n/g, '\n')));
  } else if (sach && req.url.split('?')[0] === '/greybox-web/src/render/cang.mjs') { const m = readFileSync(join(GAME, 'greybox-web/src/render/cang.mjs'), 'utf8'); if (!m.includes('if (!ctx.debug?.paused) veChuCang')) throw new Error('cang.mjs đã đổi'); res.setHeader('Content-Type', 'text/javascript; charset=utf-8'); res.end(m.replace('if (!ctx.debug?.paused) veChuCang', 'if (false) veChuCang').replace('const vach = () => {', 'const vach = () => { return;').replace('x: cam.x, z: cam.z, size: PORT_SIZE', `x: ${khung[0]}, z: ${khung[1]}, size: ${khung[2]}`));
  } else if (yaw && req.url.split('?')[0] === '/greybox-web/src/render/cang.mjs') { const m = readFileSync(join(GAME, 'greybox-web/src/render/cang.mjs'), 'utf8'); if (!m.includes('yawDeg: cam.yawDeg')) throw new Error('cang.mjs đã đổi'); res.setHeader('Content-Type', 'text/javascript; charset=utf-8'); res.end(m.replace('yawDeg: cam.yawDeg', `yawDeg: ${yaw}`));
  } else if (req.url === '/greybox-web/?moi') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(readFileSync(join(GAME, 'greybox-web/index.html'), 'utf8').replace('<head>', '<head><script>for (const e of ["blur", "visibilitychange"]) addEventListener(e, (v) => v.stopImmediatePropagation(), true); requestAnimationFrame = (f) => setTimeout(() => f(performance.now()), 16);</script>').replace('</body>', `<script type="module">${trong}</script></body>`)); } else await handle(req, res);
});
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const hoSo = mkdtempSync(join(realpathSync.native(tmpdir()), 'edge-')); const EDGE = `${process.env['ProgramFiles(x86)']}/Microsoft/Edge/Application/msedge.exe`;
const edge = spawn(EDGE, ['--headless=new', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--no-first-run', '--mute-audio', '--window-size=1920,1080', '--force-device-scale-factor=1', `--user-data-dir=${hoSo}`, `http://127.0.0.1:${may.address().port}/greybox-web/?moi`], { stdio: 'ignore', windowsHide: true });
const k = await Promise.race([doi, new Promise((r) => { setTimeout(r, 85000, { loi: 'quá 85 giây' }).unref(); })]);
spawnSync('taskkill', ['/T', '/F', '/PID', String(edge.pid)], { windowsHide: true, stdio: 'ignore' }); may.closeAllConnections(); may.close();
try { rmSync(hoSo, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Edge chưa nhả file */ }
console.log(JSON.stringify(k, null, 0).slice(0, 2600));
