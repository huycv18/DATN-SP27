// k157.mjs <gói> <ảnh ra> <edge.mjs> <750|1920> <menu|giong>
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const [goi, ra] = process.argv.slice(2, 4).map((p) => resolve(p)); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[4])).href); const W = +process.argv[5], viec = process.argv[6];
const K = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff' }; const xin = [];
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); xin.push(p); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': K[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); }); const H = W === 750 ? 260 : 1080, dt = W === 750, co = `${W}x${H}`;
let rot = 0; const ghi = (d, t, x = '') => { if (!d) rot++; console.log(d ? 'ĐẠT' : 'RỚT', co, t, x); };
const e = await moEdge(1920, 1080); const het = setTimeout(() => { console.log('HẾT GIỜ', co); e.dong(); process.exit(2); }, 100000);
try {
  await e.lenh('Page.enable'); await e.lenh('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: dt ? 3 : 1, mobile: dt }); if (dt) await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: `window.__loi=[];addEventListener('error',(e)=>{if(e.message)__loi.push(e.message)});addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason)));window.close=()=>{window.__dong=(window.__dong||0)+1};
    window.__noi=[];window.__co=new Map();window.__nhan=new WeakMap();
    { const d0=BaseAudioContext.prototype.decodeAudioData;BaseAudioContext.prototype.decodeAudioData=function(b,...r){const n=b.byteLength;const p=d0.call(this,b,...r);return p.then((x)=>{__nhan.set(x,n);return x})};
      const s0=AudioScheduledSourceNode.prototype;const st=AudioBufferSourceNode.prototype.start,sp=s0.stop;
      AudioBufferSourceNode.prototype.start=function(...a){const ma=__co.get(__nhan.get(this.buffer));if(ma){const o={ma,tu:performance.now()};this.__o=o;__noi.push(o);this.addEventListener('ended',()=>{o.den??=performance.now()})}return st.apply(this,a)};
      s0.stop=function(...a){if(this.__o)this.__o.den??=performance.now();return sp.apply(this,a)}; }` });
  const url = `http://127.0.0.1:${may.address().port}/`;
  const mo = async () => { await e.toi(url); for (let i = 0; i < 150 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200); await e.ngu(1300); };
  const anh = async (n) => writeFileSync(join(ra, `${co}-${n}.png`), await e.chup());
  const G = (js) => e.chay(`(async()=>{const G=await import('/src/game/index.mjs'),c=greybox.ctx,g=c.game;${js}})()`);
  const bam = async (re, cho = 600) => { const r = await e.chay(`(()=>{const b=[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length&&!b.disabled).filter((b)=>${re}.test(b.textContent)).at(-1);if(!b)return null;for(const k of ['pointerdown','pointerup'])b.dispatchEvent(new PointerEvent(k,{bubbles:true,pointerId:1}));b.click();return b.textContent.trim()})()`); await e.ngu(cho); return r; };
  await mo();
  await G("G.choiMoi(c,{seed:7,kho:G.khoTrinhDuyet(localStorage)});const v=c.game;Object.assign(v.rooms,{KH04:true,KH05:true,KH06:true,KH07:true});Object.assign(v.milestones,{'C1.2':1,'C1.4':2,'C1.5':2,'C1.8':1,'C1.6':3,'C1.7':4,'C1.10':3});v.day=5;v.phase='evening';v.tally=123;Object.assign(v.storage.items,{'CGO-101':9,'RES-101':40,'RES-104':3,'RES-106':6});v.flags.canh=[];G.ghiLuu(c);return 1"); await e.ngu(1800);
  xin.length = 0; await mo();
  if (viec === 'menu') {
    await anh('menu-1');
    const m = await e.chay("(()=>{const b=[...document.querySelectorAll('.nut-menu')].map((x)=>x.getBoundingClientRect());return {n:b.length,day:Math.max(...b.map((r)=>r.bottom)),de:b.some((r,i)=>i&&r.top<b[i-1].bottom-1),h:innerHeight,ten:[...document.querySelectorAll('.nut-menu')].map((x)=>x.textContent)}})()");
    ghi(m.n === 5 && m.day <= m.h && !m.de, 'năm mục, không tràn đáy', JSON.stringify(m));
    ghi(xin.some((p) => p.endsWith('/menu-dong.webp')) && xin.includes('/anh/menu/menu-nen.webp') && (!dt || xin.includes('/anh/nho/goi.json')), 'đúng bộ hình', xin.filter((p) => /menu/.test(p)).join(' '));
    const bam32 = "(()=>{const c=document.querySelector('canvas.dong');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0,n=0;for(let i=3;i<d.length;i+=40){h=(h*31+d[i-1]*3+d[i])|0;if(d[i])n++}return [h,n]})()";
    const a = await e.chay(bam32); await e.ngu(900); const b = await e.chay(bam32); ghi(a[1] > 0 && a[0] !== b[0], 'nền có chuyển động', `${a} -> ${b}`); await anh('menu-2');
    const f = await e.chay("new Promise((r)=>{let n=0,t0=performance.now(),x=0,c=t0;const v=(t)=>{x=Math.max(x,t-c);c=t;if(++n<90)requestAnimationFrame(v);else r({fps:Math.round(90000/(performance.now()-t0)),khungLau:Math.round(x)})};requestAnimationFrame(v)})"); console.log(co, 'nhịp menu', JSON.stringify(f));
    const luu = await e.chay("localStorage.getItem('novent.choi')");
    await bam('/^Thế giới mới/', 900); const the = async () => e.chay("[...document.querySelectorAll('.the-nguoi')].map((b)=>{const r=b.getBoundingClientRect(),i=b.querySelector('img');return [Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom),!!i?.naturalWidth,b.textContent]})");
    const t4 = await the(); ghi(t4.length === 4 && t4.every((t) => t[0] >= 0 && t[1] >= 0 && t[2] <= W && t[3] <= H && t[4]), 'bốn poster đủ hình, trong màn', JSON.stringify(t4)); await anh('chon-0');
    for (let i = 1; i < 4; i++) { await e.chay(`(()=>{document.querySelectorAll('.the-nguoi')[${i}].click();return 1})()`); await e.ngu(500); await anh(`chon-${i}`); }
    await e.chay("(()=>{document.querySelectorAll('.the-nguoi')[0].click();return 1})()"); await e.ngu(200); await e.chay("(()=>{[...document.querySelectorAll('.ui-x')].find((x)=>x.getClientRects().length)?.click();return 1})()"); await e.ngu(700); ghi((await e.chay("document.querySelectorAll('.nut-menu').length")) === 5, 'từ Thế giới mới về lại menu');
    ghi(!!(await bam('/^Thoát/')), 'bấm Thoát'); ghi((await e.chay("parseFloat(getComputedStyle(document.querySelector('.ui-hop p')).fontSize)*document.querySelector('.ui-hop').getBoundingClientRect().width/document.querySelector('.ui-hop').offsetWidth")) > 12.9, 'chữ hộp Thoát đủ to'); await anh('thoat-hoi'); await bam('/^(Enter)?\\s*Thoát$/'); await e.ngu(500); await anh('thoat-xong');
    ghi((await e.chay('window.__dong')) === 1, 'gọi đóng tab một lần'); await bam('/Quay lại menu/'); await anh('thoat-ve');
    ghi((await e.chay("localStorage.getItem('novent.choi')")) === luu && !!luu, 'save còn nguyên sau khi Thoát'); ghi(!!(await bam('/Chơi tiếp/', 2500)) && (await e.chay('greybox.ctx.game.tally')) === 123, 'Chơi tiếp vào đúng ván');
  } else {
    await e.chay("(async()=>{const g=await (await fetch('am-thanh/bo-giong.json')).json();for(const a of g.am){const s=a.file[0].am.split(',').at(-1);const n=atob(s).length;__co.set(n,__co.has(n)?__co.get(n)+'|'+a.ten:a.ten)}return __co.size})()");
    await e.bam(5, 5); await e.ngu(800); await bam('/Chơi tiếp/', 2500); await e.bam(5, 5); await e.ngu(2500);
    const phien = async () => { await G("g.phase='evening';g.flags.canh=[];g.storage.items['CGO-101']=9;const r=G.moPhien(c,[{key:'CGO-101',qty:4}]);return r.ok||r.lyDo"); await e.ngu(700); };
    const ket = async () => { await e.chay('(()=>{const t=greybox.ctx.trade;t.time=t.duration-0.05;return 1})()'); await e.ngu(1500); await bam('/Tiếp tục/', 100); };
    const tiep = () => e.chay("(()=>{const b=[...document.querySelectorAll('.ui-thoai button')].find((x)=>/Tiếp|Xong/.test(x.textContent));if(b)b.click();else document.querySelector('.ui-thoai')?.click();return 1})()");
    const chong = async (tu) => e.chay(`(()=>{const d=__noi.slice(${tu}),g=performance.now();let x=0;for(const a of d)x=Math.max(x,d.filter((b)=>b.tu<=a.tu&&(b.den??g)>a.tu+20).length);return x})()`);
    const canh = async (ten, cho) => {
      const tu = await e.chay('__noi.length'); const sai = []; let n = 0;
      for (; n < 16 && (await e.chay("!!document.querySelector('.ui-thoai')")); n++) { await e.ngu(cho); const [hien, noi] = await e.chay("(()=>[document.querySelector('.ui-thoai')?.dataset.giong,__noi.at(-1)?.ma])()"); if (cho > 300 && !(noi ?? '').split('|').includes(hien)) sai.push(`${hien}:${noi}`); await tiep(); await e.ngu(60); }
      ghi(n > 3 && !sai.length, `${ten}: ${n} câu, giọng đúng câu`, sai.join(' ')); ghi((await chong(tu)) <= 1, `${ten}: không chồng giọng`, `phát ${await e.chay(`__noi.length-${tu}`)} lần`); await e.ngu(400); ghi((await e.chay('__noi.filter((o)=>!o.den).length')) === 0, `${ten}: hết cảnh là im`);
    };
    await phien(); await ket(); await e.ngu(500); await canh('Elonko chậm', 700);
    await G("g.flags.fizzo={...g.flags.fizzo,buoc:'xong',gapNgay:4,toi:4};g.day=6;delete g.flags.dobu;return 1"); await phien(); await ket(); await e.ngu(300); await canh('Trumbo bấm nhanh', 90);
    await G("g.flags.fizzo={buoc:'xong',toi:1,gapNgay:1,soGhe:0};g.flags.dobu={buoc:'xong',toi:1,gapNgay:1,soGhe:1,ghePhien:-9};g.flags.fizzo.ghePhien=-8;g.day=9;return 1"); await phien();
    for (let i = 0; i < 40 && !(await e.chay('greybox.ctx.trade.docks.filter((d)=>d.ship?.state==="waiting").length>=1')); i++) await e.ngu(400);
    // giá dịch vụ trên thẻ tàu: gắn một dịch vụ vá vỏ cho tàu đang đậu, người đứng cạnh
    const dv = await e.chay("(async()=>{const D=await import('/src/trade/dich-vu.mjs');const t=greybox.ctx.trade,i=t.docks.findIndex((d)=>d.ship?.state==='waiting'),s=t.docks[i].ship;s.service={...D.taoViec({int:()=>0,range:(a)=>a},'hull'),when:'pre',state:'offered',wait:0,patience:30};Object.assign(t.player,{x:t.layout.docks[i].x,z:t.layout.docks[i].z,vx:0,vz:0});return i})()").catch((l) => l.message); await e.ngu(700); await anh('dich-vu'); console.log(co, 'dịch vụ ở dock', dv);
    await e.chay('(()=>{const t=greybox.ctx.trade;t.time=Math.max(t.time,t.duration*0.6);return 1})()'); await e.ngu(1500);
    ghi(await e.chay("greybox.ctx.trade.prompt?.type==='accept'&&!greybox.ctx.trade.gheVip"), 'đang đứng nhận việc thì khách chưa ghé');
    await e.chay('(()=>{const t=greybox.ctx.trade,p=t.layout.stash;Object.assign(t.player,{x:p.x+1,z:p.z+1,vx:0,vz:0});return 1})()'); for (let i = 0; i < 150 && !(await e.chay('!!greybox.ctx.trade.gheVip')); i++) await e.ngu(200);
    await e.ngu(1200); await anh('ghe-dobu'); const [mg, mn] = await e.chay('[greybox.ctx.trade.gheVip?.ma,__noi.filter((o)=>!o.den).map((o)=>o.ma).join()]'); ghi(!!mg && mn.split(/[|,]/).includes(mg), 'Trumbo ghé: giọng đúng câu', `${mg} / ${mn}`);
    const dai = await e.chay('greybox.ctx.trade.gheVip?.den-greybox.ctx.trade.time'); let c = 0; for (; c < 60 && (await e.chay('!!greybox.ctx.trade.gheVip')); c++) await e.ngu(200); const sot = await e.chay('__noi.filter((o)=>!o.den).map((o)=>o.ma).join()'); ghi(!sot.split(/[|,]/).includes(mg), 'giọng dứt trước khi bong bóng tắt', `đang nói ${sot || 'không'}, còn ${dai?.toFixed(1)} giây lúc chụp`);
  }
  const loi = await e.chay('__loi'); ghi(!loi.length, 'lỗi trang', JSON.stringify(loi).slice(0, 300));
} catch (l) { ghi(false, 'dừng giữa chừng', l.message); } finally { clearTimeout(het); await e.dong(); }
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
