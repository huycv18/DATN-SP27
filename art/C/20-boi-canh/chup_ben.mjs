// đứng ở projects/game-moi: node ../../art/C/20-boi-canh/chup_ben.mjs <ra.png> [cu]. Mở Edge ẩn, xem máy có ai đang đo nhịp khung không rồi hãy chạy.   chụp bến lúc xuất phát ở 962 x 325, chèn mảnh nối vào bảng hình trên đường truyền. 'cu' là chụp bản đang có
import { createServer } from 'node:http'; import { readFileSync, writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import { resolve, join } from 'node:path';
const { moEdge } = await import(pathToFileURL(resolve('tools/am-thanh/edge.mjs')).href); const [, , ra, cu] = process.argv;
const { handle } = await import(pathToFileURL(resolve('greybox-web/phuc-vu.mjs')).href);
const G = 'greybox-web/'; const bang = JSON.parse(readFileSync(`${G}anh/bang-anh.json`, 'utf8')); const moi = JSON.parse(readFileSync(`${G}anh/canh/BEN-EMBER-rong/bang.json`, 'utf8'));
if (!cu) { const L = bang.use['canh:wake']; for (const [k, v] of Object.entries(moi.images)) { bang.images[k] = v; const i = v.sau ? L.indexOf(v.sau) + 1 : L.findIndex((t) => t.startsWith('BEN-EMBER|')); if (v.sau && !i) throw new Error(`không thấy ${v.sau}`); L.splice(i, 0, k); } }
const may = createServer((q, s) => {
  const p = q.url.split('?')[0]; const gui = (t, b) => { s.writeHead(200, { 'content-type': t, 'cache-control': 'no-store' }); s.end(b); };
  if (p.endsWith('/anh/bang-anh.json')) return gui('application/json; charset=utf-8', JSON.stringify(bang));
  if (!cu && p.endsWith('/src/core/camera.mjs')) { const t = readFileSync(`${G}src/core/camera.mjs`, 'utf8'); if (!t.includes('x: -4533')) throw new Error('camera.mjs đã đổi'); return gui('text/javascript', t.replace('x: -4533', 'x: -4833')); }
  return handle(q, s);
});
await new Promise((r) => may.listen(0, '127.0.0.1', r)); const e = await moEdge(962, 325); const het = setTimeout(async () => { console.log('HẾT GIỜ'); await e.dong(); process.exit(2); }, 150000);
try {
  await e.lenh('Page.enable'); await e.lenh('Emulation.setFocusEmulationEnabled', { enabled: true }); await e.lenh('Emulation.setDeviceMetricsOverride', { width: 962, height: 325, deviceScaleFactor: 2, mobile: true, screenOrientation: { type: 'landscapePrimary', angle: 90 } }); await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/?choi=1`); for (let i = 0; i < 400 && !(await e.chay("!!window.greybox?.ctx && !document.getElementById('tai')")); i++) await e.ngu(200);
  console.log(await e.chay("(async () => { const G = await import('/greybox-web/src/game/index.mjs'); const c = greybox.ctx; if (!c.game) G.choiMoi(c, { seed: 7 }); c.game.flags.canh = []; return JSON.stringify(G.xuatPhat(c) ?? null); })()"));
  await e.ngu(16000);
  console.log(await e.chay("(() => { const c = greybox.ctx, P = c.camera.proj(); return JSON.stringify({ noi: c.game.where, p: [c.player.x, c.player.z], camX: P.X(c.camera.x, c.camera.z), camY: P.Y(c.camera.x, c.camera.z), size: c.camera.size, W: greybox.ctx.render.canvas.width, H: greybox.ctx.render.canvas.height, anh: greybox.images?.all?.('canh:wake')?.filter((x) => x.name.includes('BEN-EMBER|san|2')).length }); })()"));
  writeFileSync(ra, await e.chup());
} catch (l) { console.log('LỖI', l.message); } finally { clearTimeout(het); await e.dong(); may.closeAllConnections(); may.close(); }
process.exit(0);
