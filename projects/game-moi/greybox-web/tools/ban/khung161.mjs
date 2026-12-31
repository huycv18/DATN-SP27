// khung161.mjs <edge> <gói...>: đo khung hình 750x260 dpr 3, CPU chậm 4 lần, xen kẽ các gói, cùng cảnh cùng seed
import { createServer } from 'node:http'; import { readFileSync, existsSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { moEdge } = await import(pathToFileURL(resolve(process.argv[2])).href); const cac = process.argv.slice(3); let goi;
const K = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff' };
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': K[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const DO = (ms) => `new Promise((xong)=>{const d=[];let c=performance.now();const t0=c;const f=(t)=>{d.push(t-c);c=t;if(t-t0<${ms})requestAnimationFrame(f);else{d.shift();d.sort((a,b)=>a-b);const ve=greybox.ctx.render.stats;xong([Math.round(1000*d.length/d.reduce((a,b)=>a+b,0)),+d[d.length>>1].toFixed(1),+d[Math.floor(d.length*.95)].toFixed(1),+d.at(-1).toFixed(1),+ve.drawMs.toFixed(1)])}};requestAnimationFrame(f)})`;
const ra = {};
for (const g of cac) { goi = resolve(g); const e = await moEdge(1920, 1080);
  try { await e.lenh('Page.enable'); await e.lenh('Emulation.setDeviceMetricsOverride', { width: 750, height: 260, deviceScaleFactor: 3, mobile: true }); await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await e.toi(`http://127.0.0.1:${may.address().port}/`); for (let i = 0; i < 100 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200);
    const S = async (js) => e.chay(`(async()=>{const G=await import('/src/game/index.mjs'),c=greybox.ctx;let g=c.game;${js}})()`);
    await S("G.choiMoi(c,{seed:7});g=c.game;for(const k of Object.keys(g.rooms))g.rooms[k]=true;Object.assign(g.milestones,{'C1.2':1,'C1.4':2,'C1.6':3,'C1.8':1,'C1.7':4,'C1.10':3});g.day=5;g.flags.canh=[];g.flags.fizzo={buoc:'xong',toi:1};g.flags.dobu={buoc:'xong',toi:1};c.events.emit('game:changed',{});return 1"); await e.ngu(3500); await e.lenh('Emulation.setCPUThrottlingRate', { rate: 4 }); await e.ngu(800);
    const k = [['tram', await e.chay(DO(3500))]];
    await e.lenh('Emulation.setCPUThrottlingRate', { rate: 1 }); await S("g.phase='evening';g.storage.items['CGO-101']=9;return G.moPhien(c,[{key:'CGO-101',qty:4}]).ok"); await e.ngu(700); await e.chay('(()=>{greybox.ctx.trade.time=20;return 1})()'); await e.ngu(5500); await e.lenh('Emulation.setCPUThrottlingRate', { rate: 4 }); await e.ngu(600); k.push(['cang', await e.chay(DO(3500))]);
    await e.lenh('Emulation.setCPUThrottlingRate', { rate: 1 }); await S("c.trade=null;Object.assign(g,{where:'station',phase:'morning',lastTrade:null});g.flags.canh=[];c.events.emit('game:changed',{});return G.xuatPhat(c).ok"); await e.ngu(4500); await e.lenh('Emulation.setCPUThrottlingRate', { rate: 4 }); await e.ngu(600); k.push(['ben', await e.chay(DO(3500))]);
    await e.chay('(()=>{const p=greybox.ctx.player;p.x+=34;p.z+=26;p.oxygen=150;return 1})()'); await e.ngu(1500); k.push(['bay, Oxy thấp', await e.chay(DO(3500))]);
    for (const [c, v] of k) (ra[c] ??= []).push([g.split(/[\\/]/).at(-1), v]);
  } catch (l) { console.log(g, 'LỖI', l.message.slice(0, 200)); } finally { await e.dong(); } }
console.log('cảnh | gói | fps | giữa ms | p95 ms | lâu nhất ms | vẽ ms'); for (const [c, ds] of Object.entries(ra)) for (const [g, v] of ds) console.log(c, '|', g, '|', v.join(' | '));
may.closeAllConnections(); may.close();
