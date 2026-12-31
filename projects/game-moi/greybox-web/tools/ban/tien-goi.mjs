// tien-goi.mjs <gói> <ảnh ra> <edge.mjs> <750|1920>: khách trả tiền thì đồng tiền bay về ô Tally
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const goi = resolve(process.argv[2]); const ra = resolve(process.argv[3]); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[4])).href);
const KIEU = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': KIEU[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
let rot = 0; const ghi = (dat, ten, them = '') => { if (!dat) rot++; console.log(dat ? 'ĐẠT' : 'RỚT', ten, them); };
for (const [w, h, dt] of [[750, 260, true], [1920, 1080, false]].filter(([w]) => !process.argv[5] || w === +process.argv[5])) {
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
    await e.chay("(()=>{greybox.ctx.game.tally=1234;greybox.ctx.events.emit('game:changed',{});return 1})()"); await e.ngu(700); await anh('tram');
    await e.chay("(()=>{window.__xu=[];greybox.ctx.events.on('ui:dongTien',({i})=>__xu.push(i));return 1})()");
    await e.chay("(async()=>{const G=await import('/src/game/index.mjs');const r=G.moPhien(greybox.ctx,[{key:'CGO-161:2',qty:4}]);greybox.ctx.trade.time=20;return r.ok||r.lyDo})()");
    for (let i = 0; i < 40 && !(await e.chay("greybox.ctx.trade.orders.length>0&&greybox.ctx.trade.docks[greybox.ctx.trade.orders[0].dock].ship?.state==='waiting'")); i++) await e.ngu(400);
    await e.ngu(800); await anh('truoc');
    await e.chay("(()=>{const t=greybox.ctx.trade,o=t.orders[0];t.hand=o.key;Object.assign(t.player,{x:t.layout.docks[o.dock].x,z:t.layout.docks[o.dock].z,vx:0,vz:0});return 1})()"); await e.ngu(200);
    await e.chay("(()=>{dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',key:'e',bubbles:true}));setTimeout(()=>dispatchEvent(new KeyboardEvent('keyup',{code:'KeyE',key:'e',bubbles:true})),90);return 1})()");
    let k = 0; for (let i = 0; i < 60 && k < 5; i++) { if (await e.chay("document.querySelectorAll('.dong-tien').length>0")) await anh('bay-' + k++); else await e.ngu(40); }
    await e.ngu(1500); const xu = await e.chay('__xu'); ghi(xu.length >= 3, ten, `đồng tiền tới ô: ${xu}`); ghi((await e.chay("document.querySelectorAll('.dong-tien').length")) === 0, ten, 'không sót đồng nào');
    ghi(!/Tally/.test(await e.chay("[...document.querySelectorAll('.ui-cang-tally *')].filter(x=>!x.closest('.ui-tien')&&x.children.length===0).map(x=>x.textContent).join()")), ten, 'ô tiền không còn chữ Tally');
    await e.chay('(()=>{const t=greybox.ctx.trade;t.time=t.duration-0.05;return 1})()'); await e.ngu(2000); await anh('bao-cao');
    await e.chay("(()=>{const b=[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length).find(b=>/Tiếp tục/.test(b.textContent));b?.click();return 1})()"); await e.ngu(800);
    for (const [phong, chu] of [['KH06', 'shop'], ['KH05', 'xuong']]) {
      await e.chay("(()=>{const g=greybox.ctx.game;const f=g.flags;f.canh=[];delete f.fizzo;delete f.dobu;g.tally=1234;greybox.ctx.events.emit('game:changed',{});return 1})()");
      await e.chay(`(async()=>{const t=await import('/src/tram/index.mjs');const c=greybox.ctx;Object.assign(c.tram,t.tuTranh(...t.PHONG.${phong}.e));return 1})()`); await e.ngu(1500);
      await e.chay("(()=>{for(const k of ['keydown','keyup'])dispatchEvent(new KeyboardEvent(k,{code:'KeyE',key:'e',bubbles:true}));return 1})()"); await e.ngu(1200); if (chu === 'xuong') await e.chay("(()=>{[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length).find(b=>/Nâng cấp/.test(b.textContent))?.click();return 1})()"); await e.ngu(500); await anh(chu);
      await e.chay("(()=>{[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length).find(b=>b.matches('.ui-x')||/Đóng/.test(b.textContent))?.click();return 1})()"); await e.ngu(900);
    }
    const loi = await e.chay('__loi'); ghi(!loi.length, ten, `lỗi trang ${JSON.stringify(loi).slice(0, 300)}`);
  } catch (l) { ghi(false, ten, l.message); } finally { clearTimeout(het); await e.dong(); }
}
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
