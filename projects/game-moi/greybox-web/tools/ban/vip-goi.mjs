// vip-goi.mjs <gói mới> <gói cũ> <ảnh ra> <edge.mjs>: save của gói cũ, rồi hai khách VIP gặp, giao đơn, ghé lại trên gói mới
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const [moi, cu, ra] = process.argv.slice(2, 5).map((p) => resolve(p)); mkdirSync(ra, { recursive: true }); const { moEdge } = await import(pathToFileURL(resolve(process.argv[5])).href);
const K = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
let goi; const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = join(goi, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': K[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
let rot = 0; const ghi = (dat, ten, them = '') => { if (!dat) rot++; console.log(dat ? 'ĐẠT' : 'RỚT', ten, them); };
for (const [w, h, dt] of [[750, 260, true], [1920, 1080, false]].filter(([w]) => !process.argv[6] || w === +process.argv[6])) {
  const co = `${w}x${h}`; const e = await moEdge(1920, 1080); const het = setTimeout(() => { console.log('HẾT GIỜ', co); e.dong(); process.exit(2); }, 200000);
  try {
    await e.lenh('Page.enable'); await e.lenh('Network.enable'); await e.lenh('Network.setCacheDisabled', { cacheDisabled: true });
    await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dt ? 2 : 1, mobile: dt }); if (dt) await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(e)=>{if(e.message)__loi.push(e.message)});addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason)))" });
    const mo = async () => { await e.toi(`http://127.0.0.1:${may.address().port}/`); for (let i = 0; i < 150 && !(await e.chay("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200); await e.ngu(1200); };
    const anh = async (n) => writeFileSync(join(ra, `${co}-${n}.png`), await e.chup());
    const G = (js) => e.chay(`(async()=>{const G=await import('/src/game/index.mjs'),c=greybox.ctx,g=c.game;${js}})()`);
    const bam = async (re) => { const r = await e.chay(`(()=>{const b=[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length&&!b.disabled).find((b)=>${re}.test(b.textContent));if(!b)return null;for(const k of ['pointerdown','pointerup'])b.dispatchEvent(new PointerEvent(k,{bubbles:true,pointerId:1}));b.click();return b.textContent.trim()})()`); await e.ngu(600); return r; };
    const doi = async (js, ms = 9000) => { for (let t = 0; t < ms; t += 150) { if (await e.chay(js)) return true; await e.ngu(150); } return false; };
    goi = cu; await mo();
    await G("G.choiMoi(c,{seed:7,kho:G.khoTrinhDuyet(localStorage)});const v=c.game;Object.assign(v.rooms,{KH04:true,KH05:true,KH06:true,KH07:true});Object.assign(v.milestones,{'C1.2':1,'C1.4':2,'C1.5':2,'C1.8':1,'C1.6':3,'C1.7':4,'C1.10':3});v.day=5;v.phase='evening';v.tally=123;v.rp=20;Object.assign(v.storage.items,{'CGO-101':9,'RES-101':12,'RES-104':3,'RES-106':6});let i=0;for(const [l,s] of [['DL-G05',3],['DL-G02',3],['DL-G02',3]])v.storage.specimens.push({uid:'t'+i++,speciesId:l,live:true,star:s,kg:1.2});v.flags.canh=[];G.ghiLuu(c);return 1");
    await e.ngu(1800); goi = moi; await mo();
    const nut = await bam('/Chơi tiếp|Tiếp tục/'); await e.ngu(2000);
    const sau = await e.chay('(()=>{const g=greybox.ctx.game;return g&&JSON.stringify([g.day,g.phase,g.tally,g.rp,g.storage.specimens.length,g.where])})()');
    ghi(sau === JSON.stringify([5, 'evening', 123, 20, 3, 'station']), co, `"${nut}" mở save của gói cũ: ${sau}`); await anh('0-save-cu');
    // một phiên bán thật: mở, cho giờ chạy hết, đọc báo cáo, bấm nút
    const phien = async () => { await G("while(G.canhDau(c)&&!Object.values(g.flags).some((f)=>f?.canh))G.xongCanh(c);g.phase='evening';g.storage.items['CGO-101']=9;return 1"); const r = await G("const r=G.moPhien(c,[{key:'CGO-101',qty:4}]);return r.ok||r.lyDo"); if (r !== true) ghi(false, co, `mở phiên: ${r}`); await e.ngu(500); };
    const ket = async () => { await e.chay('(()=>{const t=greybox.ctx.trade;t.time=t.duration-0.05;return 1})()'); await doi("greybox.ctx.game.where==='station'"); await e.ngu(1200); const b = await bam('/Tiếp tục|Xong|Đóng/'); return b; };
    const canh = async (id) => {
      const thay = await doi(`greybox.ctx.game.flags['${id.split('-')[0]}']?.canh==='${id}'&&!!document.querySelector('.ui-thoai')`); ghi(thay, co, `cảnh ${id} hiện`); if (!thay) { await anh(`RỚT-${id}`); return; }
      await e.ngu(700); let n = 0;
      ghi(await e.chay("(()=>{const t=document.querySelector('.ui-chi-dan');return !t||t.hidden})()"), co, `cảnh ${id} không còn thanh gợi ý`);
      const sang = await e.chay("(()=>{const cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0],d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height>>1).data;let m=0;for(let i=0;i<d.length;i+=4000)m+=d[i]+d[i+1]+d[i+2]>90;return Math.round(m*400000/d.length)})()"); ghi(sang > 25, co, `nền cảnh ${id} không đen: ${sang}% điểm sáng`);
      for (; n < 20 && (await e.chay(`greybox.ctx.game.flags['${id.split('-')[0]}']?.canh==='${id}'`)); n++) {
        const im = await e.chay("getComputedStyle(document.querySelector('.ui-thoai .loi')).visibility==='hidden'");
        if (im) { await e.ngu(700); await anh(`${id}-${n}-bay1`); await e.ngu(1500); await anh(`${id}-${n}-bay2`); await doi("getComputedStyle(document.querySelector('.ui-thoai .loi')).visibility!=='hidden'", 15000); await e.ngu(500); }
        else await e.ngu(450);
        await anh(`${id}-${n}`); await bam('/^(E|)\\s*(Tiếp|Xong)/') ?? await e.chay("(()=>{document.querySelector('.ui-thoai')?.click();return 1})()"); await e.ngu(250);
      }
      console.log(co, id, n, 'câu');
    };
    const ngay = () => G("let n=0;while(n++<6){if(G.canhDau(c)){G.xongCanh(c);continue}g.phase='sleep';const r=G.ngu(c);if(r.ok&&!r.canh)break}return JSON.stringify([g.day,g.phase])");
    const trang = (id) => e.chay(`JSON.stringify([greybox.ctx.game.flags.${id}?.buoc,greybox.ctx.game.tally,greybox.ctx.game.rp])`);
    for (const [id, mon] of [['fizzo', 'QST-FIZZO'], ['dobu', 'QST-DOBU']]) {
      await phien(); await ket(); await canh(`${id}-gap`); ghi(JSON.parse(await trang(id))[0] === 'che', co, `${id} nhận đơn`);
      await ngay(); const r = await G(`const r=G.che(c,'${mon}');return r.ok||r.lyDo`); ghi(r === true, co, `chế ${mon} ${r}`);
      await phien(); await e.chay("greybox.ctx.game.flags.dobu?.canh"); const t0 = await trang(id); await ket(); await canh(`${id}-nhan`); const t1 = await trang(id); ghi(JSON.parse(t1)[0] === 'xong', co, `${id} giao xong ${t0} -> ${t1}`);
      await ngay();
    }
    // Ghé lại giữa giờ bán
    for (let k = 0; k < 2; k++) {
      await G('g.flags.soPhien=(g.flags.soPhien??0)+3;return 1'); await phien(); await doi('greybox.ctx.trade.docks.filter((d)=>d.ship).length>=1', 20000); await e.ngu(1500);
      await e.chay('(()=>{const t=greybox.ctx.trade;t.time=Math.max(t.time,t.duration*0.4-4);return 1})()'); const co1 = await doi('!!greybox.ctx.trade?.gheVip', 40000);
      const loiNoi = await e.chay('JSON.stringify(greybox.ctx.trade?.gheVip)'); ghi(co1, co, `ghé lại ${loiNoi}`); await e.ngu(700); await anh(`ghe-${k}-a`); await e.ngu(2300); await anh(`ghe-${k}-b`);
      ghi(await doi('!greybox.ctx.trade?.gheVip', 9000), co, 'khách đi sau khoảng 6 giây'); await ket(); await ngay();
    }
    const loi = await e.chay('__loi'); ghi(!loi.length, co, `lỗi trang ${JSON.stringify(loi).slice(0, 300)}`);
  } catch (l) { ghi(false, co, l.message); } finally { clearTimeout(het); await e.dong(); }
}
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
