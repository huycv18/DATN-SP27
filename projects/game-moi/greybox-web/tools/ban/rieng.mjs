// rieng.mjs <thư mục web> <ảnh ra> <edge.mjs>: gói choi/ mở được khi nằm trong thư mục con như GitHub Pages
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const goi = resolve(process.argv[2]); const ra = resolve(process.argv[3]); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[4])).href);
const KIEU = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p.endsWith('/') ? p + 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': KIEU[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
let rot = 0; const ghi = (dat, ten, them = '') => { if (!dat) rot++; console.log(dat ? 'ĐẠT' : 'RỚT', ten, them); };
for (const [w, h, dt] of [[750, 260, true], [844, 390, true]]) {
  const e = await moEdge(1920, 1080); const het = setTimeout(() => { console.log('HẾT GIỜ'); e.dong(); process.exit(2); }, 75000); const ten = `${w}x${h}`;
  try {
    await e.lenh('Page.enable'); await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dt ? 2 : 1, mobile: dt }); if (dt) await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(e)=>{if(e.message)__loi.push(e.message)});addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason)));const c=console.error;console.error=(...a)=>{__loi.push(a.join(' ').slice(0,200));c(...a)}" });
    await e.toi(`http://127.0.0.1:${may.address().port}/DATN-SP27/choi/`); for (let i = 0; i < 150 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200); await e.ngu(1200);
    writeFileSync(join(ra, `${ten}-home.png`), await e.chup());
    const kho = await e.chay("(()=>{const r=greybox.ctx.render?.canvas?.getBoundingClientRect?.()??[...document.querySelectorAll('canvas')].map(c=>c.getBoundingClientRect()).sort((a,b)=>b.width*b.height-a.width*a.height)[0];return [Math.round(r.width),Math.round(r.height)]})()");
    ghi(Math.abs(kho[0] - w) <= 2 && Math.abs(kho[1] - h) <= 2, ten, `khung vẽ ${kho}`);
    await e.chay("(async()=>{const G=await import('/DATN-SP27/choi/src/game/index.mjs');const c=greybox.ctx;G.choiMoi(c,{seed:7});c.game.flags.canh=[];c.events.emit('game:changed');return 1})()"); await e.ngu(3000);
    writeFileSync(join(ra, `${ten}-tram.png`), await e.chup());
    await e.chay("(async()=>{const t=await import('/DATN-SP27/choi/src/tram/index.mjs');const c=greybox.ctx;Object.assign(c.tram,t.tuTranh(t.PHONG.KH07.e[0]-150,t.PHONG.KH07.e[1]));return 1})()"); await e.ngu(2500); writeFileSync(join(ra, `${ten}-dong.png`), await e.chup());
    const kq = await e.chay("(async()=>{const G=await import('/DATN-SP27/choi/src/game/index.mjs');return G.xuatPhat(greybox.ctx)})()"); await e.ngu(4000);
    ghi(kq?.ok !== false && (await e.chay('greybox.ctx.game.where')) === 'trip', ten, 'ra bến'); writeFileSync(join(ra, `${ten}-bay.png`), await e.chup());
    await e.chay("(()=>{dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true}));return 1})()"); await e.ngu(700);
    const bam = (chu) => e.chay(`(()=>{const b=[...document.querySelectorAll('button')].find((b)=>b.offsetParent&&b.textContent.includes('${chu}'));b?.click();return !!b})()`);
    const mo = await bam('Cài đặt'); await e.ngu(800); const chu = await e.chay('document.body.innerText');
    ghi(mo && /Tỉ lệ khung hình/.test(chu) && /Chế độ màn hình/.test(chu), ten, 'Cài đặt có hai mục mới'); writeFileSync(join(ra, `${ten}-cai-dat.png`), await e.chup());
    const loi = await e.chay('__loi'); ghi(!loi.length, ten, `lỗi trang ${JSON.stringify(loi).slice(0, 300)}`);
  } catch (l) { ghi(false, ten, l.message); } finally { clearTimeout(het); await e.dong(); }
}
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
