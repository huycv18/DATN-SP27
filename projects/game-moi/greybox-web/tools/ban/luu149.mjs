// luu149.mjs <gói mới> <gói cũ> <ảnh ra> <edge.mjs>: bản lưu của gói cũ mở được trên gói mới, đi một chuyến và chơi tiếp
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const [moi, cu, ra] = process.argv.slice(2, 5).map((p) => resolve(p)); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[5])).href);
const KIEU = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
let goi = cu; const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': KIEU[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
let rot = 0; const ghi = (dat, ten, them = '') => { if (!dat) rot++; console.log(dat ? 'ĐẠT' : 'RỚT', ten, them); };
const e = await moEdge(1920, 1080); const het = setTimeout(() => { console.log('HẾT GIỜ'); e.dong(); process.exit(2); }, 110000);
try {
  await e.lenh('Page.enable'); await e.lenh('Network.enable'); await e.lenh('Network.setCacheDisabled', { cacheDisabled: true });
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: 962, height: 325, deviceScaleFactor: 2, mobile: true }); await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(e)=>{if(e.message)__loi.push(e.message)});addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason)))" });
  const mo = async () => { await e.toi(`http://127.0.0.1:${may.address().port}/`); for (let i = 0; i < 150 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200); await e.ngu(1000); };
  const anh = async (n) => writeFileSync(join(ra, `${n}.png`), await e.chup());
  const G = (js) => e.chay(`(async()=>{const G=await import('/src/game/index.mjs'),c=greybox.ctx,g=c.game;${js}})()`);
  const di = async () => { const r = await G("const r=G.xuatPhat(c);return r.ok?'ok':r.lyDo"); await e.ngu(2500); return r; };
  const co = () => e.chay("[...document.querySelectorAll('.dong-ho')].some((h)=>h.getClientRects().length&&h.getBoundingClientRect().width>20)");
  const xong = () => e.chay("JSON.stringify(greybox.ctx.map.nodes.filter((n)=>n.done).map((n)=>n.id).sort())");
  const bai = () => e.chay("JSON.stringify([greybox.ctx.map.seed,greybox.ctx.map.nodes.map((n)=>[n.id,n.x,n.z])])");
  // Bản lưu do gói cũ tự ghi
  await mo();
  await G("G.choiMoi(c,{seed:7,kho:G.khoTrinhDuyet(localStorage)});const v=c.game;Object.assign(v.rooms,{KH04:true,KH05:true});Object.assign(v.milestones,{'C1.2':1,'C1.4':2,'C1.8':1});v.day=2;v.phase='morning';v.tally=123;v.storage.items['RES-101']=9;v.storage.items['CGO-101']=1;v.flags.canh=[];G.ghiLuu(c);return 1");
  await e.ngu(2000); // gói cũ còn tự ghi thêm daHoc, banDo sau hơn một giây
  const luu = await e.chay("localStorage.getItem('novent.choi')"); ghi(!!luu , 'gói cũ ghi bản lưu', `${luu?.length} chữ`);
  goi = moi; await mo(); ghi((await e.chay("localStorage.getItem('novent.choi')")) === luu, 'bản lưu còn nguyên khi mở gói mới'); await anh('5a-home');
  const nut = await e.chay("(()=>{const b=[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length&&!b.disabled).find((b)=>/Chơi tiếp|Tiếp tục/.test(b.textContent));if(!b)return null;for(const k of ['pointerdown','pointerup'])b.dispatchEvent(new PointerEvent(k,{bubbles:true,pointerId:1}));b.click();return b.textContent.trim()})()"); await e.ngu(2500);
  const sau = await e.chay("(()=>{const g=greybox.ctx.game;return g&&JSON.stringify([g.day,g.phase,g.tally,g.storage.items['RES-101'],g.rooms.KH05,g.where])})()"); ghi(sau === JSON.stringify([2, 'morning', 123, 9, true, 'station']), `bấm "${nut}" mở ván của gói cũ`, sau); await anh('5b-choi-tiep');
  // Đồng hồ buổi trong trạm và lúc đổi buổi
  await G("g.flags.canh=[];g.flags.daHoc={};c.events.emit('game:changed',{});return 1"); await e.ngu(800); ghi(await co(), 'đồng hồ hiện trong trạm'); await anh('1a-sang');
  const goc = () => e.chay("(()=>{const m=document.querySelector('.dong-ho');return m?[...m.querySelectorAll('*'),m].map((x)=>getComputedStyle(x).transform+getComputedStyle(x).backgroundPosition).join('|'):''})()");
  const g0 = await goc();
  // Bay: sáng, lấy một nguồn rồi về
  ghi((await di()) === 'ok', 'đi chuyến sáng'); ghi(!(await co()), 'đang bay thì không có đồng hồ');
  await e.chay("(()=>{const p=greybox.ctx.player;p.x+=60;p.z+=20;return 1})()"); await e.ngu(700); await anh('2-so-met'); const chu = await e.chay('document.body.innerText'); ghi(/\d+ m\b/.test(chu), 'có số mét', (chu.match(/\d+ m\b/) || [''])[0]);
  const b1 = await bai(); await anh('3a-map-sang');
  const lay = await e.chay("(()=>{const c=greybox.ctx,n=c.map.nodes.find((n)=>!n.done&&n.id!=='BS-1:LOOT');c.events.emit('node:done',{nodeId:n.id});return n.id})()");
  const x1 = await xong(); await e.chay("greybox.ctx.events.emit('trip:end',{state:'extracted',exitKind:'corridor'}),1"); await e.ngu(1500); await anh('1b-ve-tram'); await e.chay("(()=>{const b=[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length).find((b)=>b.textContent.includes('Tiếp tục'));for(const k of ['pointerdown','pointerup'])b.dispatchEvent(new PointerEvent(k,{bubbles:true,pointerId:1}));b.click();return 1})()"); for (let i=0;i<40&&!(await co());i++) await e.ngu(30); await e.ngu(120); const g1 = await goc(); await anh('1c-dang-quet'); await e.ngu(2200); await anh('1d-chieu'); ghi((await e.chay('greybox.ctx.game.phase')) === 'afternoon' && g0 !== (await goc()), 'đổi buổi thì kim chuyển', `giữa chừng ${g1 !== (await goc()) ? 'đang quét' : 'đã tới nơi'}`);
  ghi((await di()) === 'ok', 'đi chuyến chiều'); await e.chay("(()=>{const p=greybox.ctx.player;p.x+=60;p.z+=20;return 1})()"); await e.ngu(700); await anh('3b-map-chieu'); ghi((await bai()) === b1, 'sáng và chiều cùng một bãi'); ghi((await xong()) === x1 && x1.includes(lay), 'nguồn đã lấy buổi sáng vẫn hết', x1);
  // Thua: lấy thêm một nguồn rồi hết Oxy, chuyến sau về như lúc xuất phát
  const lay2 = await e.chay("(()=>{const c=greybox.ctx,n=c.map.nodes.find((n)=>!n.done&&n.id!=='BS-1:LOOT');c.events.emit('node:done',{nodeId:n.id});return n.id})()"); ghi((await xong()) !== x1, 'lấy thêm nguồn trước khi thua', lay2);
  await e.chay("greybox.ctx.player.oxygen=0,1"); await e.ngu(1500); await anh('4a-thua'); ghi((await e.chay('greybox.ctx.game.where')) === 'station' && (await e.chay('greybox.ctx.game.flags.soHong')) === 1, 'hết Oxy là thua, về trạm');
  await G("g.phase='afternoon';g.pendingKeep=null;g.lastResult=null;g.flags.canh=[];c.events.emit('game:changed',{});return 1"); ghi((await di()) === 'ok', 'đi lại sau khi thua'); await e.chay("(()=>{const p=greybox.ctx.player;p.x+=60;p.z+=20;return 1})()"); await e.ngu(700); await anh('4b-sau-thua'); ghi((await bai()) === b1 && (await xong()) === x1, 'thua thì bãi về như lúc xuất phát', await xong());
  const loi = await e.chay('__loi'); ghi(!loi.length, 'lỗi trang', JSON.stringify(loi).slice(0, 300));
} catch (l) { ghi(false, 'dừng giữa chừng', l.message); } finally { clearTimeout(het); await e.dong(); }
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
