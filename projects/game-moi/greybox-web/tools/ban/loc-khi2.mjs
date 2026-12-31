// loc-khi2.mjs <gói> <ảnh ra> <edge.mjs>: cảng và máy lọc khí Air Filter trên gói sẽ đăng
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const goi = resolve(process.argv[2]); const ra = resolve(process.argv[3]); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[4])).href);
const KIEU = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': KIEU[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
let rot = 0; const ghi = (dat, ten, them = '') => { if (!dat) rot++; console.log(dat ? 'ĐẠT' : 'RỚT', ten, them); };
for (const [w, h, dt] of [[750, 260, true], [1920, 1080, false]]) {
  const e = await moEdge(1920, 1080); const het = setTimeout(() => { console.log('HẾT GIỜ'); e.dong(); process.exit(2); }, 130000); const ten = `${w}x${h}`;
  try {
    await e.lenh('Page.enable'); await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dt ? 2 : 1, mobile: dt }); if (dt) await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(e)=>{if(e.message)__loi.push(e.message)});addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason)));const c=console.error;console.error=(...a)=>{__loi.push(a.join(' ').slice(0,200));c(...a)}" });
    await e.toi(`http://127.0.0.1:${may.address().port}/`); for (let i = 0; i < 150 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200); await e.ngu(1200);
    writeFileSync(join(ra, `${ten}-home.png`), await e.chup());
    const kho = await e.chay("(()=>{const r=greybox.ctx.render?.canvas?.getBoundingClientRect?.()??[...document.querySelectorAll('canvas')].map(c=>c.getBoundingClientRect()).sort((a,b)=>b.width*b.height-a.width*a.height)[0];return [Math.round(r.width),Math.round(r.height)]})()");
    ghi(Math.abs(kho[0] - w) <= 2 && Math.abs(kho[1] - h) <= 2, ten, `khung vẽ ${kho}`);
    await e.chay("(async()=>{const G=await import('/src/game/index.mjs');const c=greybox.ctx;G.choiMoi(c,{seed:7});c.game.flags.canh=[];c.events.emit('game:changed');return 1})()"); await e.ngu(3000);
    writeFileSync(join(ra, `${ten}-tram.png`), await e.chup());
    const bam = async (chu) => { const c = await e.chay(`(()=>{const b=[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length&&!b.disabled).find((b)=>b.textContent.includes('${chu}'));if(!b)return null;for(const k of ['pointerdown','pointerup'])b.dispatchEvent(new PointerEvent(k,{bubbles:true,pointerId:1}));b.click();return b.textContent.trim()})()`); await e.ngu(700); return c; };
    const anh = async (n) => writeFileSync(join(ra, `${ten}-${n}.png`), await e.chup());
    const dat = (js) => e.chay(`(()=>{const c=greybox.ctx,g=c.game;${js};g.flags.canh=[];c.events.emit('game:changed',{});return g.phase})()`);
    // kho đủ cho bảy món, vào Chuẩn bị bán bằng nút thật
    await dat("Object.assign(g.rooms,{KH04:true,KH05:true,KH06:true,KH07:true});Object.assign(g.milestones,{'C1.2':1,'C1.4':2,'C1.5':2,'C1.8':1,'C1.6':3,'C1.7':4,'C1.10':3});g.day=5;g.phase='evening';g.flags.daHoc={};Object.assign(g.storage.items,{'RES-101':12,'RES-102':9,'RES-103':5,'RES-104':2,'RES-105':6});let i=0;for(const [l,s] of [['DL-G01',2],['DL-G01',2],['DL-G01',2],['DL-G01',2],['DL-G01',2],['DL-G01',2],['DL-G01',0],['DL-G02',3],['DL-G04',1],['DL-G05',2]])g.storage.specimens.push({uid:'t'+i++,speciesId:l,live:s>0,star:s,kg:1.2})"); await e.ngu(2500);
    await e.chay("(async()=>{const t=await import('/src/tram/index.mjs');const c=greybox.ctx;Object.assign(c.tram,t.tuTranh(...t.PHONG.KH07.e));return 1})()"); await e.ngu(1500);
    await e.chay("(()=>{for(const k of ['keydown','keyup'])dispatchEvent(new KeyboardEvent(k,{code:'KeyE',key:'e',bubbles:true}));return 1})()"); await e.ngu(1200); console.log(ten,'nút:',await e.chay("[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length).map((b)=>b.textContent.trim().slice(0,30)).slice(0,14).join(' / ')")); await bam('Giờ giao thương'); await e.ngu(1200); await anh('chuan-bi'); const cb=await e.chay('document.body.innerText'); ghi(/Bộ vá vỏ/.test(cb)&&/Lõi lọc khí/.test(cb), ten, 'màn Chuẩn bị bán có món mới'); ghi(!/Hàng (phế|cáp|quặng|băng)/.test(cb), ten, 'không còn tên món cũ');
    const chup7 = async (ds, n) => { await e.chay("(async()=>{const c=greybox.ctx,g=c.game;c.trade=null;Object.assign(g,{where:'station',phase:'evening',pendingKeep:null,lastResult:null});g.flags.canh=[];g.day++;Object.assign(g.storage.items,{'RES-101':40,'RES-102':40,'RES-103':40,'RES-104':9,'RES-105':20});c.events.emit('game:changed',{});return 1})()");
      const r = await e.chay(`(async()=>{const G=await import('/src/game/index.mjs');const r=G.moPhien(greybox.ctx,${JSON.stringify(ds)});return JSON.stringify([r.ok,r.lyDo])})()`); await e.ngu(500); await e.chay("(()=>{const t=greybox.ctx.trade;t.time=20;return 1})()"); console.log(ten, n, r);
      for (let i = 0; i < 30 && !(await e.chay("greybox.ctx.trade.docks.filter((d)=>d.ship).length>=2")); i++) await e.ngu(600); await e.ngu(4200); await anh(n); console.log(ten, await e.chay("JSON.stringify(greybox.ctx.trade.docks.map((d)=>d.ship&&{...d.ship,service:undefined}))")); };
    await chup7([{ key: 'CGO-161:2', qty: 4 }], 'hong-1');
    // giao đúng món cho dock đầu có đơn
    const d0 = await e.chay("(async()=>{const t=greybox.ctx.trade,o=t.orders[0];t.hand=o.key;Object.assign(t.player,{x:t.layout.docks[o.dock].x,z:t.layout.docks[o.dock].z,vx:0,vz:0});return o.dock})()"); await e.ngu(200);
    await e.chay("(()=>{dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',key:'e',bubbles:true}));setTimeout(()=>dispatchEvent(new KeyboardEvent('keyup',{code:'KeyE',key:'e',bubbles:true})),90);return 1})()"); await e.ngu(450); await anh('lanh-1'); await e.ngu(600); await anh('lanh-2'); ghi((await e.chay('greybox.ctx.trade.stats.done')) === 1, ten, 'giao một món, dock ' + d0);
    const loi = await e.chay('__loi'); ghi(!loi.length, ten, `lỗi trang ${JSON.stringify(loi).slice(0, 300)}`);
  } catch (l) { ghi(false, ten, l.message); } finally { clearTimeout(het); await e.dong(); }
}
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
