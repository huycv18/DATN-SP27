// tai164.mjs <gói> <ảnh ra> <edge>: màn tải ở sáu cỡ, đổi cỡ lúc đang tải, màu lúc chưa có hình
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const goi = resolve(process.argv[2]), ra = resolve(process.argv[3]); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[4])).href);
const K = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff' }; let giuTranh = true;
const may = createServer(async (q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; }
  if (/splash\/tai|logo/.test(p)) { while (giuTranh) await new Promise((r) => setTimeout(r, 30)); } else if (/main\.mjs|bang-anh/.test(p)) await new Promise((r) => setTimeout(r, 60000)); // giữ màn tải đứng yên để chụp
  s.writeHead(200, { 'content-type': K[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); }); const e = await moEdge(1920, 1080);
const co = async (w, h, dt = false) => { await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dt ? 3 : 1, mobile: dt }); await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: dt, maxTouchPoints: 5 }); };
const do_ = () => e.chay(`JSON.stringify([...document.querySelectorAll('#tai .tranh,#tai .logo,#tai .thanh,#tai .meo,#tai .so')].map((x)=>{const r=x.getBoundingClientRect();return [x.className,...[r.left,r.top,r.right,r.bottom].map(Math.round),x.currentSrc?.split('/').pop().slice(0,14)??'']}))`);
const mo = async () => { await e.lenh('Page.navigate', { url: `http://127.0.0.1:${may.address().port}/` }); for (let i = 0; i < 60 && !(await e.chay("!!document.querySelector('#tai .thanh')").catch(() => 0)); i++) await e.ngu(50); await e.ngu(300); };
try { await e.lenh('Page.enable');
  await co(1920, 1080); await mo(); writeFileSync(join(ra, '0-chua-hinh.png'), await e.chup()); giuTranh = false; await e.ngu(900);
  for (const [w, h] of [[1366, 768], [1915, 911], [2560, 1080], [1920, 1200]]) { await co(w, h); await e.ngu(350); writeFileSync(join(ra, `${w}x${h}.png`), await e.chup()); console.log(w, h, await do_()); } // đổi cỡ ngay lúc đang tải, không mở lại trang
  await co(750, 260, true); await mo(); await e.ngu(900); writeFileSync(join(ra, '750x260.png'), await e.chup()); console.log(750, 260, await do_());
} finally { await e.dong(); may.closeAllConnections(); may.close(); process.exit(0); }
