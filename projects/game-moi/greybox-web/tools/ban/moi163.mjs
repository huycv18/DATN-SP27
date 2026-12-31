// moi163.mjs <gói> <ảnh ra> <edge.mjs> <750|1920> <xem|boqua|luu162|caidat|tungcanh|mangcham> [thư mục greybox-web bản 162]
// Đi đường người mới trên GÓI bằng chuột, chạm, phím thật (DevTools Input): thế giới mới, phim, tỉnh dậy, Cửa khí, Sẵn sàng, ra ngoài, về trạm.
// boqua: bấm Bỏ qua ở cảnh 2. luu162: tạo ván bằng bản 162 rồi mở bằng gói này, phim không được chiếu.
// tungcanh: tám ván mới, mỗi ván tới cảnh n rồi Bỏ qua; cuối cùng tải lại và Chơi tiếp, không được thấy phim.
// mangcham: bóp mạng 4 Mbps, trễ 300 ms; mỗi cảnh chỉ hiện khi mọi hình của nó đã về.
// caidat: mở Cài đặt từ Home, trang Âm thanh, soi dòng ghi công nhạc ở cuối trang.
import { createServer } from 'node:http'; import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const [, , G, RA, EDGE, Ws, CHE, CU] = process.argv;
const goi = resolve(G), ra = resolve(RA); mkdirSync(ra, { recursive: true });
const { moEdge } = await import(pathToFileURL(resolve(EDGE)).href);
const W = +Ws, dt = W === 750, H = dt ? 260 : 1080, co = `${W}-${CHE}`;
const K = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2', '.css': 'text/css' };
let goc = CHE === 'luu162' ? resolve(CU) : goi;
const xin = new Set(); // file trang đã xin
const may = createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); xin.add(p.split('/').pop()); const f = join(goc, p === '/' ? 'index.html' : p); if (!existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': K[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); s.end(readFileSync(f)); });
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
let rot = 0; const ghi = (d, t, x = '') => { if (!d) rot++; console.log(d ? 'ĐẠT' : 'RỚT', co, t, x); };
const e = await moEdge(W, H, ['--autoplay-policy=no-user-gesture-required']);
const het = setTimeout(() => { console.log('HẾT GIỜ', co); e.dong(); process.exit(2); }, 450000);
const anh = async (n) => writeFileSync(join(ra, `${co}-${n}.png`), await e.chup());
const js = (x) => e.chay(x);
const cham = async (type, x, y) => e.lenh('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
let can = null; // điện thoại: ngón đang giữ cần
const bamDiem = async (x, y) => { if (!dt) return e.bam(x, y); if (can) { await cham('touchEnd'); can = null; } await cham('touchStart', x, y); await e.ngu(60); await cham('touchEnd'); };
/** Bấm thật vào nút đang hiện có chữ khớp re. Trả về chữ của nút, hay null. */
const bam = async (re, cho = 700) => {
  const r = await js(`(()=>{const b=[...document.querySelectorAll('button')].find((b)=>{const r=b.getBoundingClientRect();return r.width&&!b.disabled&&${re}.test(b.textContent.trim())&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===b});if(!b)return null;const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,chu:b.textContent.trim()}})()`);
  if (!r) return null;
  await bamDiem(r.x, r.y); await e.ngu(cho); return r.chu;
};
const MA = { w: ['KeyW', 87], a: ['KeyA', 65], s: ['KeyS', 83], d: ['KeyD', 68], e: ['KeyE', 69] };
const giu = new Set();
const phim = async (k, xuong) => { if (giu.has(k) === xuong) return; xuong ? giu.add(k) : giu.delete(k); const [code, ma] = MA[k]; await e.lenh('Input.dispatchKeyEvent', { type: xuong ? 'keyDown' : 'keyUp', code, key: k, windowsVirtualKeyCode: ma, ...(xuong ? { text: k } : {}) }); };
const lai = async (dx, dy) => { // hướng trên màn, (0, 0) là buông
  if (!dt) { await phim('d', dx > 0.38); await phim('a', dx < -0.38); await phim('s', dy > 0.38); await phim('w', dy < -0.38); return; }
  if (!dx && !dy) { if (can) { await cham('touchEnd'); can = null; } return; }
  if (!can) { can = [130, 170]; await cham('touchStart', ...can); }
  await cham('touchMove', can[0] + dx * 55, can[1] + dy * 55);
};
const mo = async () => {
  await e.toi(`http://127.0.0.1:${may.address().port}/`);
  for (let i = 0; i < 150 && !(await js("!!window.greybox?.ctx?.c1 && !document.getElementById('tai')").catch(() => 0)); i++) await e.ngu(200);
  await e.ngu(1200);
};
const coPhim = () => js("!!document.querySelector('.ui-phim')");
/** Qua cảnh tỉnh dậy và thoại tới khi đứng trong trạm. */
const vaoTram = async () => {
  for (let i = 0; i < 80; i++) {
    if (await js("!!greybox.ctx.tram && !!document.querySelector('.ui-the-muc-tieu') && !document.querySelector('.ui-tinh-day')")) return true;
    if (!(await bam('/Bỏ qua|Tiếp|Xong/', 500))) { await bamDiem(W / 2, H * 0.8); await e.ngu(500); }
  }
  return false;
};
try {
  await e.lenh('Page.enable');
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: dt ? 3 : 1, mobile: dt });
  if (dt) await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(e)=>{if(e.message)__loi.push(e.message)});addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason)))" });
  if (CHE === 'mangcham') await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__anh=[];window.Image=class extends Image{constructor(...a){super(...a);__anh.push(this)}}" });
  await mo();
  if (CHE === 'tungcanh') {
    const goc0 = `http://127.0.0.1:${may.address().port}`;
    const batDau = async () => {
      await e.toi('about:blank'); await e.lenh('Storage.clearDataForOrigin', { origin: goc0, storageTypes: 'all' }); await mo();
      await bam('/Bắt đầu/', 900); await bam('/^(Enter)?\\s*Bắt đầu$/', 300);
    };
    const canhNay = () => js("+(document.querySelector('.ui-phim')?.dataset.canh??0)");
    for (let n = 1; n <= 8; n++) {
      await batDau();
      for (let i = 0; i < 100 && (await canhNay()) < n; i++) { if ((await canhNay()) >= 1) await bamDiem(W / 2, H / 2); await e.ngu(450); }
      const o = await canhNay(), t1 = Date.now(); let nutBo = null; // màn chờ còn mờ dần thì nút chưa bấm được
      while (!nutBo && Date.now() - t1 < 4000) nutBo = (await bam('/Bỏ qua/', 1500)) ?? (await e.ngu(150), null);
      const tre = Date.now() - t1 - 1500;
      const dong_ = !(await coPhim()), vao = await vaoTram(), loi = await js('__loi');
      ghi(o === n && !!nutBo && dong_ && vao && !loi.length, `Bỏ qua ở cảnh ${n}`, JSON.stringify({ o, nutBo, tre, dong: dong_, vao, loi }).slice(0, 200));
    }
    await e.ngu(2000); await mo();
    ghi(!!(await bam('/Tiếp tục|Chơi tiếp/', 1500)), 'tải lại có nút chơi tiếp');
    let thay_ = false; for (let i = 0; i < 12; i++) { thay_ ||= await coPhim(); await e.ngu(400); }
    ghi(!thay_ && !!(await js('!!greybox.ctx.game')), 'vào ván cũ không thấy phim'); await anh('van-cu');
  } else if (CHE === 'mangcham') {
    const { CANH } = await import(pathToFileURL(join(goi, 'src/render/phim-ve.mjs')).href);
    const dau = (u) => `${u.length}:${u.slice(-60)}`, chuKy = {}; // tên hình phim -> dấu của data URL trong gói
    for (let k = 1; k <= 8; k++) for (const [ten, u] of Object.entries(JSON.parse(readFileSync(join(goi, `anh/phim-${k}.json`), 'utf8')))) chuKy[ten] = dau(u);
    await bam('/Bắt đầu/', 900);
    await e.lenh('Network.enable'); await e.lenh('Network.emulateNetworkConditions', { offline: false, latency: 300, downloadThroughput: 500000, uploadThroughput: 500000 });
    await bam('/^(Enter)?\\s*Bắt đầu$/', 300);
    const t0 = Date.now(), thayCanh = new Set(); let cho1 = false;
    for (let i = 0; i < 60 && !(await coPhim()); i++) await e.ngu(200);
    while (await coPhim() && Date.now() - t0 < 150000) {
      const [n, da] = await js("[+(document.querySelector('.ui-phim')?.dataset.canh??0), __anh.filter((i)=>i.src.startsWith('data:')&&i.complete&&i.naturalWidth).map((i)=>i.src.length+':'+i.src.slice(-60))]");
      if (!n && !cho1) { cho1 = true; await anh('cho-canh-1'); }
      if (n && !thayCanh.has(n)) {
        thayCanh.add(n);
        const co_ = new Set(da), thieu = CANH[n].anh.filter((ten) => !co_.has(chuKy[ten]));
        ghi(!thieu.length, `cảnh ${n} hiện khi hình đã về đủ`, `${CANH[n].anh.length} hình của cảnh, thiếu ${thieu.length} ${thieu.join(' ')}, giây ${((Date.now() - t0) / 1000).toFixed(1)}`);
        await anh(`cham-${n}`);
      }
      await e.ngu(200);
    }
    ghi(thayCanh.size === 8, 'mạng chậm vẫn xem đủ 8 cảnh', `${thayCanh.size} cảnh, ${((Date.now() - t0) / 1000).toFixed(0)} giây`);
    const loi = await js('__loi'); ghi(!loi.length, 'lỗi trang', JSON.stringify(loi).slice(0, 300));
  } else if (CHE === 'caidat') {
    ghi(!!(await bam('/Cài đặt/', 1500)), 'mở Cài đặt'); ghi(!!(await bam('/^Âm thanh/', 1200)), 'trang Âm thanh');
    const co = await js(`(()=>{const x=[...document.querySelectorAll('.ghi-cong, p.giai')].find((x)=>x.textContent.startsWith("'The Great Sea'"));if(!x)return false;x.scrollIntoView({block:'end'});const r=x.getBoundingClientRect();return r.width>0&&r.bottom<=innerHeight+1&&!x.parentElement.lastElementChild.isSameNode(x)?'không ở cuối':true})()`);
    await e.ngu(500); ghi(co === true, 'dòng ghi công ở cuối trang', String(co)); await anh('ghi-cong');
    const loi = await js('__loi'); ghi(!loi.length, 'lỗi trang', JSON.stringify(loi).slice(0, 300));
  } else {
  await bam('/Bắt đầu/', 900); await bam('/^(Enter)?\\s*Bắt đầu$/', 1500);
  if (CHE === 'luu162') {
    ghi(!(await coPhim()), 'bản 162 không có phim');
    ghi(await vaoTram(), 'bản 162: ván mới đã vào trạm');
    await e.ngu(2000);
    const luu = await js('JSON.stringify(Object.keys(localStorage))');
    goc = goi; await mo(); await anh('1-home');
    ghi(!!(await bam('/Tiếp tục|Chơi tiếp/', 1500)), 'gói 163 có nút chơi tiếp bản lưu 162', luu);
    let thay = false;
    for (let i = 0; i < 12; i++) { thay ||= await coPhim(); await e.ngu(400); }
    ghi(!thay, 'mở bản lưu 162 không chiếu phim');
    ghi(await js("!!greybox.ctx.game"), 'vào được ván cũ', await js("greybox.ctx.game.where+' ngày '+greybox.ctx.game.day"));
    await anh('2-van-cu');
  } else {
    let t0 = Date.now(); for (let i = 0; i < 30 && !(await coPhim()); i++) await e.ngu(200);
    ghi(await coPhim(), 'thế giới mới chiếu phim');
    const canh = new Set(), phu = new Set(); let boQua = false;
    t0 = Date.now();
    while (await coPhim() && Date.now() - t0 < 80000) {
      const [n, chu] = await js("[+(document.querySelector('.ui-phim')?.dataset.canh??0), (()=>{const p=document.querySelector('.ui-phim p');return p&&!p.hidden?p.textContent:''})()]");
      if (n && !canh.has(n)) { canh.add(n); await e.ngu(1500); await anh(`phim-${n}`); }
      if (chu) phu.add(chu);
      if (CHE === 'boqua' && n === 2 && !boQua) { boQua = !!(await bam('/Bỏ qua/', 500)); ghi(boQua, 'bấm Bỏ qua ở cảnh 2'); break; }
      await e.ngu(300);
    }
    const giay = ((Date.now() - t0) / 1000).toFixed(0);
    if (CHE === 'xem') ghi(canh.size === 8 && phu.size === 6, 'xem hết phim', `${canh.size} cảnh, ${phu.size} câu phụ đề, ${giay} giây`);
    await e.ngu(600); ghi(!(await coPhim()), 'phim đã đóng');
    const tai = [...xin].filter((n) => /phim.*json|bo-giong/.test(n));
    ghi(tai.includes('phim-am.json') && tai.includes('bo-giong.json') && tai.includes('phim-1.json'), 'gói có hình, tiếng, giọng phim', tai.join(' '));
    await anh('1-tinh-day');
    ghi(await vaoTram(), 'qua tỉnh dậy, đứng trong trạm'); await e.ngu(2500); await anh('2-tram');
    // lái theo vệt sáng như người
    let toi = false;
    for (let i = 0; i < 300 && !toi; i++) {
      const h = await js("(async()=>{const T=await import('./src/tram/index.mjs');const c=greybox.ctx,t=c.tram;if(t?.prompt?.id==='cuakhi')return 'toi';const d=t?.vet?.duong;if(!d)return null;const q=T.tuTranh(...d[Math.min(2,d.length-1)]);const a=c.camera.toScreen(q.x,q.z),b=c.camera.toScreen(t.x,t.z);const x=a.x-b.x,y=a.y-b.y,l=Math.hypot(x,y)||1;return[x/l,y/l]})()");
      if (h === 'toi') toi = true; else if (h) await lai(...h); else await bam('/Tiếp|Xong/', 100);
      await e.ngu(100);
    }
    await lai(0, 0); ghi(toi, 'đi theo vệt sáng tới Cửa khí'); await anh('3-cua-khi-toi');
    await e.ngu(400);
    if (!dt) { await phim('e', true); await e.ngu(90); await phim('e', false); } else await bam('/ra ngoài/i', 100);
    await e.ngu(1000); await anh('4-cua-khi');
    ghi(!!(await bam('/Sẵn sàng/', 1000)), 'bấm Sẵn sàng');
    for (let i = 0; i < 60 && (await js('greybox.ctx.game.where')) !== 'trip'; i++) await e.ngu(300);
    await e.ngu(5000); ghi((await js('greybox.ctx.game.where')) === 'trip', 'ra ngoài'); await anh('5-ngoai');
    // ra khỏi Hành lang (nút về trạm chỉ bật sau khi đã rời một lần) rồi quay đầu về
    const trongHL = () => js("(()=>{const c=greybox.ctx,r=c.map.corridor,p=c.player;return p.x>=r.minX&&p.x<=r.maxX&&p.z>=r.minZ&&p.z<=r.maxZ})()");
    let ra2 = false;
    for (const huong of [[1, 0], [0, -1], [0, 1], [-1, 0], [1, -1], [1, 1]]) {
      await lai(...huong);
      for (let i = 0; i < 20 && !ra2; i++) { await e.ngu(200); ra2 = !(await trongHL()); }
      if (ra2) break;
    }
    await e.ngu(600); await lai(0, 0); await e.ngu(800); ghi(ra2, 'ra khỏi Hành lang'); await anh('5b-xa-tram');
    let ve = null;
    for (let i = 0; i < 200; i++) {
      // lời nhắc "Về trạm" (vẽ trên canvas ở máy bàn) hiện là đủ gần: máy bàn bấm phím E, điện thoại chạm vào nút
      const nhac = await js("(()=>{if(greybox.ctx.player.prompt?.type!=='return')return null;const x=[...document.querySelectorAll('button')].filter((x)=>/Về trạm/.test(x.textContent+(x.ariaLabel??''))&&x.getBoundingClientRect().width).pop();const r=x?.getBoundingClientRect();return r?{x:r.x+r.width/2,y:r.y+r.height/2}:{}})()");
      if (nhac && (!dt || 'x' in nhac)) { await lai(0, 0); if (dt) await bamDiem(nhac.x, nhac.y); else { await e.ngu(400); await phim('e', true); await e.ngu(150); await phim('e', false); } await e.ngu(900); }
      else await lai(...await js("(()=>{const c=greybox.ctx,r=c.map.corridor,p=c.player;const a=c.camera.toScreen((r.minX+r.maxX)/2,(r.minZ+r.maxZ)/2),b=c.camera.toScreen(p.x,p.z);const x=a.x-b.x,y=a.y-b.y,l=Math.hypot(x,y)||1;return[x/l,y/l]})()"));
      await e.ngu(150);
      if ((await js('greybox.ctx.game.where')) !== 'trip') { ve = i; break; }
    }
    await lai(0, 0);
    for (let i = 0; i < 8; i++) { await e.ngu(800); await bam('/Tiếp|Xong|Đóng/', 100); }
    const noi = await js('greybox.ctx.game.where'); ghi(ve !== null && noi !== 'trip', 'về trạm', `vòng ${ve}, where=${noi}`); await anh('6-ve-tram');
  }
  const loi = await js('__loi'); ghi(!loi.length, 'lỗi trang', JSON.stringify(loi).slice(0, 300));
  }
} catch (l) { ghi(false, 'dừng giữa chừng', l.message); } finally { clearTimeout(het); await e.dong(); }
console.log(rot ? `RỚT ${rot}` : 'ĐẠT HẾT'); may.closeAllConnections(); may.close(); process.exit(rot ? 1 : 0);
