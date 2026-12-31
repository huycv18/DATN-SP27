// dv161.mjs <gói> <ảnh ra> <edge.mjs> <750|1920>: chụp dấu chỉ về theo mức Oxy và theo sáu hướng
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const goi = resolve(process.argv[2]), ra = resolve(process.argv[3]); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[4])).href); const W = +process.argv[5], dt = W === 750, H = dt ? 260 : 1080, co = `${W}x${H}`;
const K = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff' };
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': K[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); }); let rot = 0; const ghi = (d, t, x = '') => { if (!d) rot++; console.log(d ? 'ĐẠT' : 'RỚT', co, t, x); };
const e = await moEdge(1920, 1080); const het = setTimeout(() => { console.log('HẾT GIỜ', co); e.dong(); process.exit(2); }, 105000);
try {
  await e.lenh('Page.enable'); await e.lenh('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: dt ? 3 : 1, mobile: dt }); if (dt) await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(e)=>{if(e.message)__loi.push(e.message)});addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason)))" });
  await e.toi(`http://127.0.0.1:${may.address().port}/`); for (let i = 0; i < 150 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200); await e.ngu(1000);
  const anh = async (n) => writeFileSync(join(ra, `${co}-${n}.png`), await e.chup());
  const G = (js) => e.chay(`(async()=>{const G=await import('/src/game/index.mjs'),c=greybox.ctx,g=c.game;${js}})()`);
  await G("G.choiMoi(c,{seed:7,kho:G.khoTrinhDuyet(localStorage)});const v=c.game;v.rooms.KH04=true;v.milestones['C1.2']=1;v.milestones['C1.8']=1;v.day=2;v.phase='morning';v.flags.canh=[];c.events.emit('game:changed',{});return G.xuatPhat(c).ok"); await e.ngu(4500);
  await e.chay('(()=>{const p=greybox.ctx.player;p.x+=34;p.z+=26;return 1})()'); await e.ngu(1500);
  for (const [phan, ten] of [[0.62, '1-con-62'], [0.48, '2-con-48'], [0.22, '3-con-22'], [0.09, '4-con-9']]) { await e.chay(`(()=>{const p=greybox.ctx.player;p.oxygen=360*${phan};return 1})()`); await e.ngu(900); await anh(ten); }
  for (const g of [0, 60, 120, 180, 240, 300]) { await e.chay(`(()=>{const c=greybox.ctx,s=c.map.spawn,a=${g}*Math.PI/180;Object.assign(c.player,{x:s.x+30*Math.cos(a),z:s.z+30*Math.sin(a),vx:0,vz:0,oxygen:100});return 1})()`); await e.ngu(1100); await anh('goc-' + g);
    console.log(co, g, await e.chay("(async()=>{const N=await import('/src/render/nhan.mjs'),D=await import('/src/render/dau-ve.mjs'),C=await import('/src/core/camera.mjs');const c=greybox.ctx,cv=c.render.canvas,h=N.oHud(cv);const cd=document.querySelector('.ui-chi-dan');const r=cd?.getBoundingClientRect();return JSON.stringify({n:h.length,cd:r&&!cd.hidden?[r.left,r.top,r.right,r.bottom].map(Math.round):null,px:N.pxMay(),W:C.SCREEN_W})})()")); }
  const loi = await e.chay('__loi'); ghi(!loi.length, 'lỗi trang', JSON.stringify(loi).slice(0, 300));
} catch (l) { ghi(false, 'dừng giữa chừng', l.message); } finally { clearTimeout(het); await e.dong(); }
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
