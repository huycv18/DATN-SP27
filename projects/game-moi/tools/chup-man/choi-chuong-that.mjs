// Chơi trọn chương 1 từ ván mới trên trang thật. Màn và phòng bấm chuột, phím thật. Đoạn bay dài và giờ bán chạy nhanh
// bằng greybox.world.step với bot của bộ test. Chuyến bay đầu và trận Scrapmaw chạy tốc độ thật.
// node projects/game-moi/tools/chup-man/choi-chuong-that.mjs <thư mục ra> <đoạn 1..4> [bản lưu đoạn trước]   (chạy từ gốc bản sạch, git archive)
// Bốn đoạn chạy riêng: 1 ván mới tới sửa Xưởng, 2 cứu Linh tới đơn hướng dẫn của Tikko, 3 bán hàng, nâng cấp, mua Van, 4 Scrapmaw tới hết chương.
// Đoạn sau mở bằng luu-doan-N.json đoạn trước để lại.
// Đoạn 0 (<thư mục ra> 0 [962x325]): đo ngày 1 từ tỉnh dậy tới đi ngủ như người đọc thật, giờ bán chạy tốc độ thật, quay cả trang ra ngay1-<cỡ>.webm.
// Lời đọc 3,5 từ mỗi giây cộng 1 giây, không nhanh hơn giọng. Mỗi lần bấm nhìn 1 giây. shortcut: tay không lạc, không dò đường, nên là mức nhanh nhất.
import { writeFileSync, readFileSync, mkdirSync, appendFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GB, TRANG, moTrang } from './trang.mjs';
import { BAT_LOI, CO_EDGE, dieuKhien } from './lai.mjs';

const RA = resolve(process.argv[2] ?? 'chuong-1');
const SO = Number(process.argv[3] ?? 1);
const NGAY1 = SO === 0;
const [RONG, CAO] = ((NGAY1 && process.argv[4]) || '1920x1080').split('x').map(Number);
const TU = !NGAY1 && process.argv[4] ? resolve(process.argv[4]) : null;
const NHOM = {
  0: ['Ván mới', 'Sửa Khoang neo', 'Phiên bán đầu', 'Đi ngủ'],
  1: ['Ván mới', 'Sửa Khoang neo', 'Phiên bán đầu', 'Cứu Ingrid', 'Sửa Xưởng'],
  2: ['Chế Bộ kích nguồn', 'Cứu Linh', 'Sửa Liên lạc', 'Sửa Cảng'],
  3: ['Mua Thermal Cutter', 'Nâng cấp dùng Nước tinh khiết', 'Đủ tiền Van', 'Mua Van tiết lưu'],
  4: ['Hạ Scrapmaw', 'Hết chương'],
}[SO];
if (!NHOM || (SO > 1) !== !!TU) { console.log('dùng: <thư mục ra> <đoạn 0..4> [bản lưu đoạn trước, từ đoạn 2 | cỡ màn, đoạn 0]'); process.exit(1); }
mkdirSync(RA, { recursive: true });
// Đoạn 0 quay cả tab nên khung trang phải đúng cỡ cần đo: cửa sổ rộng hơn khung 26 x 140 px (gồm 47 px thanh "đang chia sẻ tab"), không giả lập cỡ.
const t = await moTrang({ hanGio: NGAY1 ? 1500 : 900, them: NGAY1 ? [...CO_EDGE, `--window-size=${RONG + 26},${CAO + 140}`, '--auto-accept-this-tab-capture', '--autoplay-policy=no-user-gesture-required'] : CO_EDGE });
const { e, h, doi, duHinh, goc } = t;
const { nhan, bamChuot, go, di, phim, oxy, chup, gan, bayToi, danhTran } = dieuKhien(t, RA);
const js = (m) => h.js(m);
const BD = Date.now();
const moc = []; // bảng mốc
const viecs = []; // câu mục tiêu trước mỗi việc
const ghiChu = [];
let chuyenSo = 0;
let soAnh = 0;

const ghi = (s) => { const d = `${((Date.now() - BD) / 1000).toFixed(0)}s ${s}`; ghiChu.push(d); console.log(d); };
const tt = () => js('(()=>{const g=greybox.ctx.game;return g&&{where:g.where,day:g.day,phase:g.phase,trip:g.tripIndex,tally:g.tally,ms:Object.keys(g.milestones),bay:greybox.ctx.trip?.state,scene:greybox.ctx.map?.scene??"wake"}})()');
const mucTieu = () => js('(()=>{if(greybox.ctx.game.where!=="station")return null;const a=TT.mucTieu(greybox.ctx);return {cau:a.cau,dich:a.dich,hud:[...document.querySelectorAll(".ui-goc div")].map((n)=>n.textContent).find((s)=>s.startsWith("Mục tiêu:"))??null}})()');
let tru = 0; // ms chờ chụp ảnh, không tính vào giờ chơi
let batDau = 0;
const phut = []; // mốc của đoạn 0
const luc = (ten) => { if (!NGAY1) return; const s = Math.round((Date.now() - batDau - tru) / 1000); phut.push([ten, s]); ghi(`PHÚT ${ten}: ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`); };
const anh = async (ten) => { const t0 = Date.now(); await duHinh().catch(() => ghi(`ảnh ${ten}: hình chưa đủ`)); await h.cho(0.5); await chup(`${String(++soAnh).padStart(2, '0')}-${ten}`); tru += Date.now() - t0; };
const giayGiong = (ma) => { try { const b = readFileSync(new URL(`../../am-thanh/goc/giong/${ma}.wav`, import.meta.url)); return (b.length - 44) / b.readUInt32LE(28); } catch { return 0; } };
// Người chơi thật đọc xong mới bấm. Cảnh neo là phim 8,8 giây rồi mới nhìn bong bóng.
const doc_ = async () => {
  const m = await js("(()=>{const l=document.querySelector('.ui-man-lop');if(!l)return null;const g=l.querySelector('[data-giong]');return {chu:l.innerText,giong:g?g.dataset.giong.split(' '):[],phim:!!l.querySelector('canvas')}})()");
  if (!m) return;
  const tu = m.chu.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
  const s = m.phim ? 11 : Math.max(tu / 3.5 + 1, m.giong.reduce((a, ma) => a + giayGiong(ma) + 0.3, 0));
  ghi(`đọc ${tu} từ, giọng ${m.giong.join(' ') || 'không'}, chờ ${s.toFixed(1)} s`);
  await h.cho(s);
};
// Quay cả tab (canvas, chữ HUD, lời thoại) kèm tiếng, mỗi 10 giây kéo mảnh về đĩa.
const PHIM_RA = join(RA, `ngay1-${RONG}x${CAO}.webm`);
let henKeo;
const keo = async () => {
  const b = await js("(async()=>{const ds=window.__manh.splice(0);const u=new Uint8Array(await new Blob(ds).arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)})()");
  appendFileSync(PHIM_RA, Buffer.from(b, 'base64'));
};
const quay = async () => {
  writeFileSync(PHIM_RA, '');
  const r = await e.lenh('Runtime.evaluate', { userGesture: true, awaitPromise: true, returnByValue: true, expression: `(async()=>{const s=await navigator.mediaDevices.getDisplayMedia({preferCurrentTab:true,video:{frameRate:20,width:{ideal:${RONG}},height:{ideal:${CAO}}},audio:true});window.__manh=[];window.__may=new MediaRecorder(s,{mimeType:'video/webm;codecs=vp8,opus',videoBitsPerSecond:${RONG > 1000 ? 2500000 : 900000}});__may.ondataavailable=(v)=>__manh.push(v.data);__may.start(1000);const c=s.getVideoTracks()[0].getSettings();return innerWidth+'x'+innerHeight+', quay '+c.width+'x'+c.height+', tiếng '+s.getAudioTracks().length})()` });
  ghi(`khung trang ${r.result.value}`);
  await h.cho(2); // thanh chia sẻ hiện sau vài nhịp, đo lại cỡ khung thật
  ghi(`khung sau khi hiện thanh chia sẻ ${await js('innerWidth+"x"+innerHeight')}`);
  henKeo = setInterval(() => { keo().catch((l) => ghi(`kéo video: ${l.message}`)); }, 10000);
};
const dungQuay = async () => {
  if (!henKeo) return;
  clearInterval(henKeo);
  await js('new Promise((k)=>{__may.onstop=()=>setTimeout(()=>k(1),300);__may.stop()})');
  await keo();
};
// Đứng quầy tốc độ thật: cùng việc với banHang của bộ test, mỗi bước mô phỏng của trang nhận một lệnh.
const BAN_THAT = `window.__banThat=()=>new Promise((xong)=>{const w=greybox.world,c=greybox.ctx,goc=w.step;const mo=()=>c.game.where==='port';
  function* toi(p){for(let i=0;i<1000&&mo();i++){const h=B.huongCang(c.trade.player,p);if(!h)return;yield h}}
  function* bam(){yield {};yield {interact:true,interactHeld:true};yield {}}
  function* phien(){while(mo()){const t=c.trade,co=(k)=>t.orders.find((o)=>o.key===k),o=t.hand&&co(t.hand),i=t.counter.findIndex((k)=>k&&co(k));
    if(o){yield* toi(t.layout.docks[o.dock]);yield* bam()}else if(t.hand){yield* toi(t.layout.stash);yield* bam()}else if(i>=0){yield* toi(t.layout.counter[i]);yield* bam()}else yield {}
    for(let n=0;n<30;n++)yield {}}}
  const g=phien(),bo=()=>{w.step=goc;clearTimeout(hen);clearInterval(nhin);xong(c.game.where)},hen=setTimeout(bo,150000);
  const nhin=setInterval(()=>{if(!mo())bo()},200); // hết phiên thì màn Báo cáo đứng game, world.step không còn được gọi
  w.step=(vao)=>{const n=g.next();if(n.done){bo();return goc.call(w,vao)}return goc.call(w,{...vao,...n.value})};});1`;
const ghiMoc = async (ten) => {
  const s = await tt(); const m = await mucTieu();
  moc.push({ ten, ngay: s.day, chuyen: s.trip, tally: s.tally, giay: Math.round((Date.now() - BD) / 1000), mucTieu: m?.cau ?? '', dich: m?.dich ?? '' });
  ghi(`MỐC ${ten}: ngày ${s.day}, chuyến ${s.trip}, ${s.tally} Tally, mục tiêu "${m?.cau}" (${m?.dich})`);
  await anh(ten.replace(/[^\p{L}\p{N}]+/gu, '-'));
  writeFileSync(join(RA, `luu-${ten}.json`), await js("localStorage.getItem('novent.choi')"));
};

// Bấm một nút trên màn bằng chuột thật. k: data-khoa, chữ trên nút, hoặc bộ chọn bắt đầu bằng dấu chấm.
const timNut = (k) => js(`(()=>{const k=${JSON.stringify(k)};const ds=[...document.querySelectorAll('.ui-goc button')].filter((b)=>b.offsetParent);const b=k.startsWith('.')?document.querySelector(k):ds.find((x)=>x.dataset.khoa===k)??ds.find((x)=>x.textContent.trim()===k)??ds.find((x)=>x.textContent.includes(k));
  if(!b)return {khong:ds.map((x)=>x.dataset.khoa).join(' | ')};if(b.disabled)return {tat:b.parentElement.textContent};b.scrollIntoView({block:'nearest'});const q=b.getBoundingClientRect();return {x:q.x+q.width/2,y:q.y+q.height/2}})()`);
const bam = async (k) => {
  let r;
  for (let i = 0; i < 15; i++) { r = await timNut(k); if (r.x !== undefined) break; await h.cho(0.2); }
  if (r.x === undefined) throw new Error(r.tat ? `nút ${k} đang tắt: ${r.tat}` : `không có nút ${k}, đang có: ${r.khong}`);
  if (NGAY1) await h.cho(1);
  await bamChuot(r.x, r.y); await h.cho(0.3);
};
const co = async (k) => (await timNut(k)).x !== undefined;

// Đóng cảnh thoại, báo cáo chuyến. Bấm Tiếp cho hết thoại như người chơi mới, cảnh phim chỉ có Bỏ qua.
let cauThoai = 0;
const daChup = new Set();
const donMan = async () => {
  await h.cho(0.6);
  for (let i = 0; i < 80; i++) {
    const k = await js(`(()=>{const ds=[...document.querySelectorAll('.ui-goc button')].filter((b)=>b.offsetParent&&!b.disabled).map((b)=>b.dataset.khoa);return ['tiep','Giữ món này','Tiếp tục','bo-qua','bo'].find((c)=>ds.includes(c))??null})()`);
    if (!k) return;
    if (k === 'tiep') cauThoai++;
    else if (!daChup.has(k)) { daChup.add(k); await anh(`man-${await js(`document.querySelector('.ui-goc button[data-khoa="${k}"]').textContent.replace(/^(Esc|Enter)/,'').trim().replaceAll(' ','-')`)}`); }
    if (NGAY1) await doc_();
    await bam(k);
    await h.cho(0.2);
  }
  throw new Error('màn thoại hay báo cáo không đóng được');
};

// Đi bộ tới phòng: phòng trong khung thì bấm chuột vào phòng, ngoài khung thì đi bằng phím theo đường của game. Tới nơi bấm E.
let thuBang = false;
let diPhim = 0;
const phong = async (id) => {
  await donMan();
  const nhac = () => js('(()=>{const t=greybox.ctx.tram;return {p:t?.prompt?.id??null,dich:t?.dich??null}})()');
  for (let lan = 0; lan < 4 && (await nhac()).p !== id; lan++) {
    const diemPhong = () => js(`(()=>{const c=greybox.ctx;const [ex,ey]=R.PHONG['${id}'].e;for(const [dx,dy] of [[0,0],[0,30],[30,0],[-30,0],[0,-30],[50,30]]){const w=R.tuTranh(ex+dx,ey+dy);const s=c.tram.cam.toScreen(w.x,w.z);if(document.elementFromPoint(s.x,s.y)?.tagName==='CANVAS')return {x:s.x,y:s.y}}return null})()`);
    let p = lan < 2 ? await diemPhong() : null;
    // Chuột gần mép thì khung trôi theo: rê tới trước, đợi khung đứng rồi mới bấm đúng chỗ phòng đang hiện.
    if (p) { await nhan(p.x, p.y, false); await h.cho(0.6); p = await diemPhong(); }
    if (p) {
      await bamChuot(p.x, p.y);
      for (let n = 0; n < 100; n++) { await h.cho(0.2); const q = await nhac(); if (!q.dich && (q.p === id || n > 10)) break; }
      if ((await nhac()).p !== id) ghi(`bấm vào phòng ${id} tại (${Math.round(p.x)},${Math.round(p.y)}) không tới, trỏ ${await js('greybox.ctx.tram.tro')}`);
    } else {
      // Người chơi mới hay bấm vào bảng tên ở mép màn: thử một lần xem có đi được không.
      const bang = thuBang ? null : await js(`(()=>{const b=(greybox.ctx.render.tramBang??[]).find((v)=>v.id==='${id}');return b?{x:(b.x0+b.x1)/2,y:(b.y0+b.y1)/2}:null})()`);
      if (bang) {
        thuBang = true;
        await anh(`phong-${id}-ngoai-khung`);
        await bamChuot(bang.x, bang.y); await h.cho(0.6);
        const q = await nhac();
        ghi(`bấm bảng tên ${id} ở mép màn (${Math.round(bang.x)},${Math.round(bang.y)}): ${q.dich === id || q.p === id ? 'đi được' : `không đi tới, đích ${q.dich}`}`);
      }
      const duong = await js(`(()=>{const c=greybox.ctx;R.toiPhong(c,'${id}');const d=c.tram.duong.map((q)=>[...q]);c.tram.duong=[];c.tram.dich=null;return d})()`);
      diPhim++;
      for (const [qx, qy] of duong) {
        const t0 = Date.now(); let cu = null; let dungTu = t0; let truc = 0;
        while (Date.now() - t0 < 8000) {
          const v = await js(`(()=>{const q=R.sangTranh(greybox.ctx.tram);return [${qx}-q.x,${qy}-q.y,greybox.ctx.tram.prompt?.id??null,q.x,q.y]})()`);
          // Tựa vào khung cửa thì làm như người chơi: nhả ra, đi một trục một lúc rồi đi tiếp.
          if (cu && Math.hypot(v[3] - cu[0], v[4] - cu[1]) < 1) {
            if (Date.now() - dungTu > 600) { await di([0, 0]); await di(truc++ % 2 ? [0, v[1]] : [v[0], 0]); await h.cho(0.3); dungTu = Date.now(); }
          } else dungTu = Date.now();
          cu = [v[3], v[4]];
          if (v[2] === id || Math.hypot(v[0], v[1]) < 28) break;
          await di([v[0], v[1]]); await h.cho(0.04);
        }
        if ((await nhac()).p === id) break;
      }
      await di([0, 0]); await h.cho(0.4);
      if ((await nhac()).p !== id) ghi(`đi bộ tới ${id} lần ${lan + 1} chưa tới, đứng ở ${await js('(()=>{const q=R.sangTranh(greybox.ctx.tram);return Math.round(q.x)+","+Math.round(q.y)})()')}, đường ${JSON.stringify(duong.map((q) => q.map(Math.round)))}`);
    }
  }
  { const q = await nhac(); if (q.p !== id) throw new Error(`đi tới phòng ${id} mà lời nhắc là ${q.p}`); }
  if (diPhim && !daChup.has(`toi-${id}`) && id === 'KH04') { daChup.add(`toi-${id}`); await anh('KH04-di-bo-toi'); }
  await h.cho(0.2); await go('KeyE'); await h.cho(0.6);
};
const lam = async (viec, id) => { const m = await mucTieu(); viecs.push({ viec, cau: m?.cau, dich: m?.dich, phong: id }); ghi(`việc: ${viec} | mục tiêu: ${m?.cau} (${m?.dich})`); };

// Công cụ trong trang: bot của bộ test lái world.step.
const nap = async () => {
  await doi('window.greybox?.ctx?.c1', 'trang', 60); await js(TRANG);
  await js(`(async()=>{const [B,G,M,TT,R]=await Promise.all(['/greybox-web/test/bot.mjs','${GB}/game/index.mjs','${GB}/trade/menu.mjs','${GB}/game/muc-tieu.mjs','${GB}/tram/index.mjs'].map((u)=>import(u)));
    Object.assign(window,{B,G,TT,R,M,NC:B.taoNguoiChoi(B.taoBot(greybox.world),G,M)});return 1})()`);
  await gan();
  const khung = await js('new Promise((k)=>{let n=0;const t=performance.now();const f=()=>{n++;if(performance.now()-t<1000)requestAnimationFrame(f);else k(n)};requestAnimationFrame(f);setTimeout(()=>k(n),3000)})');
  ghi(`trang vẽ ${khung} khung mỗi giây`);
  if (khung < 30) throw new Error('trang vẽ quá chậm, game chạy không đúng tốc độ thật');
};
const nhanh = (ma) => js(`(()=>{${ma}})()`);
const cargoVaKho = (id) => js(`G.coTrongKho(greybox.ctx,'${id}')`);

// Qua đêm hoặc ngủ tới khi xuất phát được.
const xuatPhatDuoc = () => js('G.kiemXuatPhat(greybox.ctx).ok');
const ngu = async () => {
  for (let n = 0; n < 4 && !(await xuatPhatDuoc()); n++) {
    await lam('ngủ', 'ngu'); await phong('ngu');
    await bam((await co('ngu')) ? 'ngu' : 'Bỏ qua pha');
    await donMan();
  }
  if (!(await xuatPhatDuoc())) throw new Error('ngủ bốn lần vẫn chưa xuất phát được');
};
const xuatPhat = async (viec) => {
  await ngu();
  await lam(viec, 'cuakhi'); await phong('cuakhi');
  await donMan();
  if (chuyenSo === 0) await anh('cua-khi');
  await bam('di');
  await doi("greybox.ctx.trip.state==='flying'||greybox.ctx.trip.state==='ready'", 'xuất phát', 20);
  chuyenSo++;
};
// Một chuyến chạy nhanh: việc chạy trong trang, xong thì bay về.
const chuyen = async (viec, ma) => {
  await xuatPhat(viec);
  await nhanh(`${ma}; if (NC.dangBay()) NC.veTram();`);
  await donMan();
  const s = await tt();
  if (s.where !== 'station') throw new Error(`${viec}: bay xong mà còn ở ${s.where}, trip ${s.bay}`);
};
const gomToi = async (ten, congThuc, du) => {
  for (let n = 0; n < 14; n++) {
    if (await js(du)) return;
    await chuyen(`kiếm đồ ${ten}`, `NC.lay(${JSON.stringify(congThuc)})`);
  }
  throw new Error(`14 chuyến vẫn chưa đủ đồ ${ten}`);
};

// Phòng Cảng: chọn món bằng chuột, giờ bán chạy nhanh.
let soPhien = 0;
const ban = async (viec, menuBat) => {
  for (let n = 0; n < 4 && (await tt()).phase !== 'evening'; n++) {
    if (await xuatPhatDuoc()) await chuyen('vét đồ cho tới tối', 'NC.vet()');
    else await ngu();
  }
  await lam(viec, 'KH07'); await phong('KH07');
  await bam('ban'); // cảng hỏi trước: bán, đi đêm hay đi ngủ
  const menu = menuBat ?? await js('NC.menuTot()');
  if (!menu.length) { ghi('không còn gì bán'); await go('Escape'); await h.cho(0.4); return false; }
  for (const { key, qty } of menu) {
    if (soPhien === 0 && !(await co(`sp:${key}`))) continue; // phiên đầu là phiên dạy: đơn của Tikko đã điền sẵn
    await bam(`sp:${key}`);
    const het = await js(`(()=>{const b=[...document.querySelectorAll('.ui-goc button')].find((x)=>x.dataset.khoa===${JSON.stringify(`het:${key}`)});return b?b.textContent.trim():null})()`);
    if (het === `Hết ${qty}`) await bam(`het:${key}`);
    else for (let i = 1; i < qty; i++) { if (!(await co(`so:${key}+`))) break; await bam(`so:${key}+`); }
  }
  if (soPhien === 0) await anh('chuan-bi-ban');
  await bam('hoi-mo'); await bam('Mở bán');
  await doi("greybox.ctx.game.where==='port'", 'vào cảng', 15);
  const truoc = (await tt()).tally;
  if (NGAY1) {
    await h.cho(1); await doc_();
    const chu = await js("document.querySelector('.ui-goc').innerText.split(/\\s+/).length");
    await h.cho(Math.min(20, chu / 3.5));
    await js(BAN_THAT);
    // Chụp mỗi 1,5 giây để có ảnh từng bong bóng của Tikko (gọi món, trả Tally).
    let dangBan = true, n = 0;
    const chupCang = (async () => { while (dangBan) { await chup(`cang-${String(++n).padStart(2, '0')}`).catch(() => {}); await h.cho(1.5); } })();
    ghi(`hết giờ bán tốc độ thật, đang ở ${await js('__banThat()')}`);
    dangBan = false; await chupCang;
  } else {
    await nhanh('B.banHang(greybox.world,{giayToiDa:25})');
    if (soPhien === 0) await anh('giua-phien-ban');
    await nhanh('B.banHang(greybox.world,{giayToiDa:400})');
  }
  await donMan();
  soPhien++;
  const s = await tt();
  ghi(`phiên bán ${soPhien}: ${menu.map((m) => `${m.key}x${m.qty}`).join(', ')}, Tally ${truoc} -> ${s.tally}`);
  if (s.where !== 'station') throw new Error(`bán xong mà còn ở ${s.where}`);
  return true;
};
const banToi = async (so) => {
  for (let n = 0; n < 14 && (await tt()).tally < so; n++) {
    if (!(await ban(`bán lấy ${so} Tally`))) await chuyen('vét đồ để bán', 'NC.vet()');
  }
  const co_ = (await tt()).tally;
  if (co_ < so) throw new Error(`14 phiên được ${co_} Tally, cần ${so}`);
};

const sua = async (id) => { await lam(`sửa ${id}`, id); await phong(id); await bam('sua'); await donMan(); };
const chonSo = async (n) => { for (let i = 1; i < n; i++) await bam('.ui-nut-so.cong'); };
const che = async (rid, n = 1) => {
  await lam(`chế ${rid} x${n}`, 'KH05'); await phong('KH05');
  await bam('tab:Chế'); await bam(rid); await chonSo(n);
  await anh(`xuong-${rid}`);
  await bam('che'); await go('Escape'); await donMan();
};
const nang = async (uid, ten) => {
  await lam(`nâng cấp ${ten}`, 'KH05'); await phong('KH05');
  await bam('tab:Nâng cấp'); await bam(uid);
  await anh(`nang-${uid}`);
  if (await co('nang')) await bam('nang');
  else { await bam('Tinh chế phần thiếu'); await anh(`nang-${uid}-hoi`); await bam('.ui-hop button.nguy'); }
  await h.cho(0.5); await go('Escape'); await donMan();
};
const mua = async (sid, lan = 1) => {
  await lam(`mua ${sid}`, 'KH06'); await phong('KH06');
  await bam(sid);
  for (let i = 0; i < lan; i++) await bam('mua');
  await anh(`shop-${sid}`);
  await go('Escape'); await donMan();
};

// Chuyến đầu, tốc độ thật: bay bằng phím tới từng món cần cho Khoang neo.
const chuyenDauThat = async () => {
  await xuatPhat('chuyến đầu (tốc độ thật)');
  luc('xuất phát');
  const b = Date.now(); const oxy0 = await oxy();
  await anh('chuyen-dau');
  const boQua = [];
  while (Date.now() - b < 120e3 && !(await js('NC.phaiVe()'))) {
    const n = await js(`(()=>{const c=greybox.ctx,p=c.player,q=NC.thieuGi('RPR-KH04');if(!q.size)return null;const bo=${JSON.stringify(boQua)};
      const n=c.map.nodes.filter((n)=>!n.done&&!bo.includes(n.id)&&n.kind!=='Node'&&n.loot?.some((l)=>q.has(l.itemId))).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];return n&&{id:n.id,x:n.x,z:n.z,kind:n.kind}})()`);
    if (!n) break;
    boQua.push(n.id);
    ghi(`chuyến đầu: tới ${n.id} (${n.kind}), Oxy ${await oxy()}`);
    try {
      await bayToi(n.x, n.z, 0.8, 40);
      await phim('Space', true); await h.cho(0.5);
      await phim('KeyE', true); await h.cho(n.kind === 'Container' ? 2.6 : 0.15); await phim('KeyE', false);
      await phim('Space', false); await h.cho(0.2);
    } catch (l) { ghi(`chuyến đầu: bỏ món ${n.id}: ${l.message}`); }
  }
  luc('đủ đồ sửa neo (còn ngoài trời)');
  await anh('chuyen-dau-co-do');
  ghi('chuyến đầu: bay về bằng phím');
  const veC = await js("(()=>{const c=greybox.ctx.map.corridor;return {x:(c.minX+c.maxX)/2,z:(c.minZ+c.maxZ)/2,maxX:c.maxX}})()");
  if (await js(`greybox.ctx.player.x<=${veC.maxX}`)) await bayToi(veC.maxX + 3, veC.z, 1, 30);
  await bayToi(veC.x, veC.z, 1.2, 90);
  await phim('Space', true);
  for (let i = 0; i < 20 && ['flying', 'ready'].includes((await tt()).bay); i++) { await go('KeyE'); await h.cho(0.3); }
  await phim('Space', false);
  if (['flying', 'ready'].includes((await tt()).bay)) throw new Error('ở cửa về mà bấm E không về trạm được');
  ghi(`chuyến đầu thật: ${Math.round((Date.now() - b) / 1000)} s, Oxy ${oxy0} -> ${await oxy()}, ghé ${boQua.length} món`);
  await donMan();
};

let ma = 0;
try {
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: BAT_LOI });
  await e.lenh('Page.navigate', { url: goc });
  await nap();
  await doi("[...document.querySelectorAll('.ui-goc button')].some((b)=>b.offsetParent&&b.dataset.khoa==='tiep')", 'màn mở đầu', 60);
  if (NGAY1) { await e.lenh('Emulation.clearDeviceMetricsOverride'); await h.cho(0.5); await quay(); batDau = Date.now(); }
  const DOAN = [
    ['Ván mới', async () => {
      await anh('home');
      await bam('tiep'); await bam('mei'); await anh('chon-mei'); await bam('batdau');
      if (NGAY1) { batDau = Date.now(); tru = 0; }
      await doi('greybox.ctx.game', 'ván mới', 20);
      await doi("document.querySelector('.ui-goc button[data-khoa=bo-qua]')", 'cảnh mở đầu', 20).catch((l) => ghi(l.message));
      await anh('canh-mo-dau');
      await donMan();
      ghi(`nhân vật: ${await js("(async()=>(await import('/greybox-web/src/data/cai-dat.mjs')).nhanVat())()")}`);
      luc('hết đoạn mở truyện');
      await ghiMoc('Ván mới');
    }],
    ['Sửa Khoang neo', async () => {
    
      await chuyenDauThat();
      await gomToi('sửa Khoang neo', 'RPR-KH04', "G.kiemSua(greybox.ctx,'KH04').ok");
      await sua('KH04'); luc('sửa neo xong'); await ghiMoc('Sửa Khoang neo');
    }],
    ['Phiên bán đầu', async () => {
    
      ghi(`Tally trước phiên đầu: ${(await tt()).tally}`);
      await ban('phiên bán đầu', [{ key: 'CGO-101', qty: 1 }]);
      luc('đơn đầu giao xong');
      await ghiMoc('Phiên bán đầu');
    }],
    ['Đi ngủ', async () => {
      const truoc = (await tt()).day;
      await lam('ngủ', 'ngu'); await phong('ngu');
      await bam((await co('ngu')) ? 'ngu' : 'Bỏ qua pha');
      await donMan();
      luc('đi ngủ');
      const s = await tt();
      if (s.day === truoc) throw new Error(`bấm ngủ mà vẫn ngày ${s.day}`);
      await ghiMoc('Đi ngủ');
    }],
    ['Cứu Ingrid', async () => {
    
      for (let n = 0; n < 3 && !(await tt()).ms.includes('C1.4'); n++) await chuyen('cứu Ingrid', "NC.cuu('POD-INGRID')");
      await ghiMoc('Cứu Ingrid');
    }],
    ['Sửa Xưởng', async () => {
      await gomToi('sửa Xưởng', 'RPR-KH05', "G.kiemSua(greybox.ctx,'KH05').ok");
      await sua('KH05'); await ghiMoc('Sửa Xưởng');
    }],
    ['Chế Bộ kích nguồn', async () => {
    
      // Tải lại trang một lần rồi Chơi tiếp.
      const sach = () => js('JSON.stringify({...greybox.ctx.game,flags:undefined})');
      const truoc = await sach();
      await e.lenh('Page.reload'); await h.cho(1.5); await nap();
      await doi("[...document.querySelectorAll('.ui-goc button')].some((b)=>b.offsetParent&&b.textContent.includes('Chơi tiếp'))", 'thẻ Chơi tiếp', 60);
      await anh('tai-lai-home'); await bam('Chơi tiếp');
      await doi('greybox.ctx.game', 'bản lưu', 20); await donMan();
      if (await sach() !== truoc) ghi('LỆCH bản lưu sau khi tải lại'); else ghi('tải lại rồi Chơi tiếp: bản lưu khớp');
      await anh('tai-lai-tram');
    
      await gomToi('Bộ kích nguồn', 'RCP-205', "G.kiemChe(greybox.ctx,'RCP-205').ok");
      await che('RCP-205'); await ghiMoc('Chế Bộ kích nguồn');
    }],
    ['Cứu Linh', async () => {
      for (let n = 0; n < 3 && !(await tt()).ms.includes('C1.6'); n++) await chuyen('cứu Linh', "NC.cuu('POD-LINH')");
      await ghiMoc('Cứu Linh');
    }],
    ['Sửa Liên lạc', async () => {
      await gomToi('sửa Liên lạc', 'RPR-KH06', "G.kiemSua(greybox.ctx,'KH06').ok");
      await sua('KH06'); await ghiMoc('Sửa Liên lạc');
    }],
    ['Sửa Cảng', async () => {
      await gomToi('sửa Cảng', 'RPR-KH07', "G.kiemSua(greybox.ctx,'KH07').ok");
      await sua('KH07'); await ghiMoc('Sửa Cảng');
    }],
    ['Mua Thermal Cutter', async () => {
    
      // Thermal Cutter: đồ tinh chế (COM-101, COM-102) và 150 Tally.
      await gomToi('Thermal Cutter', [{ itemId: 'RES-101', qty: 6 }, { itemId: 'RES-102', qty: 3 }], "G.kiemNangCap(greybox.ctx,'UPG-THC-1',{cheThieu:true}).ok||(G.coTrongKho(greybox.ctx,'RES-101')>=6&&G.coTrongKho(greybox.ctx,'RES-102')>=3)");
      await banToi(150);
      await gomToi('Thermal Cutter', [{ itemId: 'RES-101', qty: 6 }, { itemId: 'RES-102', qty: 3 }], "G.kiemNangCap(greybox.ctx,'UPG-THC-1',{cheThieu:true}).ok");
      await nang('UPG-THC-1', 'Thermal Cutter'); await ghiMoc('Mua Thermal Cutter');
    }],
    ['Nâng cấp dùng Nước tinh khiết', async () => {
    
      // Giáp môi trường cấp 1 cần Nước tinh khiết (COM-105).
      await banToi(680);
      await gomToi('giáp môi trường', [{ itemId: 'RES-101', qty: 9 }], "G.coTrongKho(greybox.ctx,'RES-101')>=9");
      const thieuNuoc = 2 - await cargoVaKho('RES-105');
      if (thieuNuoc > 0) await mua('SHP-05', thieuNuoc);
      await nang('UPG-ENV-1', 'giáp môi trường (Nước tinh khiết)'); await ghiMoc('Nâng cấp dùng Nước tinh khiết');
    }],
    ['Đủ tiền Van', async () => {
    
      await gomToi('vật liệu động cơ', [{ itemId: 'RES-101', qty: 24 }, { itemId: 'RES-103', qty: 16 }], "G.kiemChe(greybox.ctx,'RCP-101',8).ok&&G.kiemChe(greybox.ctx,'RCP-103',8).ok");
      await che('RCP-101', 8); await che('RCP-103', 8);
      await banToi(2000);
      await ghiMoc('Đủ tiền Van');
    }],
    ['Mua Van tiết lưu', async () => {
      await mua('SHP-01'); await ghiMoc('Mua Van tiết lưu');
    }],
    ['Hạ Scrapmaw', async () => {
    
      // Scrapmaw: tốc độ thật, chỉ Plasma Tether.
      for (let luot = 0; luot < 3 && !(await js('!!greybox.ctx.game.flags.bossDown')); luot++) {
        await xuatPhat(`hạ Scrapmaw, lần ${luot + 1} (tốc độ thật)`);
        await go('Digit1'); await h.cho(1); await duHinh();
        const cong = await js("(()=>{const c=greybox.ctx.map.portals.find((q)=>q.to==='cinder');return {x:(c.minX+c.maxX)/2,z:(c.minZ+c.maxZ)/2}})()");
        await bayToi(cong.x, cong.z, 0.6, 90);
        await phim('Space', true); await h.cho(0.6); await phim('Space', false);
        await phim('KeyE', true); await doi("greybox.ctx.map.scene==='cinder'", 'vào Cinder', 15); await phim('KeyE', false); await h.cho(1); await duHinh();
        await bayToi(42, 6, 1, 60);
        const oxyVao = await oxy();
        const tran = await danhTran(luot);
        ghi(`Scrapmaw lần ${luot + 1}: ${tran.thang ? 'THẮNG' : 'THUA'}, Oxy vào ${oxyVao}, ${tran.giay} s, còn ${await oxy()}, trúng ${JSON.stringify(tran.trung)}`);
        await anh(tran.thang ? 'scrapmaw-ha' : 'scrapmaw-thua');
        // Thắng thì nhặt lõi luôn trong chuyến này, rồi bay về (chạy nhanh).
        await nhanh(`if (greybox.ctx.game.flags.bossDown && NC.dangBay()) { const loi = greybox.ctx.map.nodes.find((x) => x.id === 'BS-1:LOOT'); if (loi) NC.lam(loi); } if (NC.dangBay()) NC.veTram();`);
        await donMan();
      }
      if (!(await js('!!greybox.ctx.game.flags.bossDown'))) throw new Error('3 lần chưa hạ được Scrapmaw bằng chuột phím');
      await ghiMoc('Hạ Scrapmaw');
    }],
    ['Hết chương', async () => {
      for (let n = 0; n < 3 && !(await js("!!G.coTrongKho(greybox.ctx,'SMP-191')")); n++) await chuyen('quay lại lấy lõi', "NC.quaCua('cinder'); const loi = greybox.ctx.map.nodes.find((x) => x.id === 'BS-1:LOOT'); if (!loi) throw new Error('không thấy lõi trên map'); NC.lam(loi); NC.quaCua('wake')");
    
      await lam('lắp Động cơ', 'ENG1'); await phong('ENG1'); await anh('lap-dong-co'); await bam('sua');
      await h.cho(1.5);
      for (let i = 0; i < 40 && !(await co('Về màn mở đầu')); i++) {
        const k = await js("(()=>{const ds=[...document.querySelectorAll('.ui-goc button')].filter((b)=>b.offsetParent).map((b)=>b.dataset.khoa);return ['tiep','bo-qua','bo'].find((c)=>ds.includes(c))??null})()");
        if (k) await bam(k); else await h.cho(0.5);
      }
      if (!(await co('Về màn mở đầu'))) throw new Error('lắp động cơ xong không thấy màn hết chương');
      await anh('het-chuong');
      await bam('Chơi tiếp'); await donMan();
      await ghiMoc('Hết chương');
    }],
  ];
  if (TU) {
    await js(`localStorage.setItem('novent.choi', ${JSON.stringify(readFileSync(TU, 'utf8'))})`);
    await e.lenh('Page.reload'); await h.cho(1.5); await nap();
    await doi("[...document.querySelectorAll('.ui-goc button')].some((b)=>b.offsetParent&&b.textContent.includes('Chơi tiếp'))", 'thẻ Chơi tiếp', 60);
    await anh('mo-doan-home'); await bam('Chơi tiếp'); await doi('greybox.ctx.game', 'bản lưu', 20); await donMan();
    ghi(`đoạn ${SO} mở bằng bản lưu đoạn trước`);
  }
  for (const [ten, chay] of DOAN) if (NHOM.includes(ten)) await chay();
  writeFileSync(join(RA, `luu-doan-${SO}.json`), await js("localStorage.getItem('novent.choi')"));
  const g = await js('({ngay:greybox.ctx.game.day,chuyen:greybox.ctx.game.tripIndex,phien:greybox.ctx.game.flags.soPhien??0,tally:greybox.ctx.game.tally})');
  ghi(`ĐOẠN ${SO} XONG: ngày ${g.ngay}, chuyến ${g.chuyen}, ${g.phien} phiên bán, ${g.tally} Tally`);
} catch (l) {
  console.log('LỖI', l.message); ghiChu.push(`LỖI ${l.message}`); ma = 1;
  await chup('loi').catch(() => {});
  ghi(`trạng thái lúc lỗi: ${JSON.stringify(await tt().catch(() => null))}`);
} finally {
  await dungQuay().catch((l) => ghi(`dừng quay: ${l.message}`));
  if (NGAY1) console.log(phut.map(([t, s]) => `${t} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`).join(' | '));
  const loi = await js("JSON.parse(sessionStorage.getItem('loi')||'[]')").catch(() => ['không đọc được']);
  const bang = ['| Mốc | Ngày | Chuyến | Tally | Giây thật | Câu mục tiêu sau mốc | Phòng được chỉ |', '|---|---|---|---|---|---|---|',
    ...moc.map((m) => `| ${m.ten} | ${m.ngay} | ${m.chuyen} | ${m.tally} | ${m.giay} | ${m.mucTieu} | ${m.dich} |`)];
  const lech = viecs.filter((v) => v.dich && v.phong !== v.dich);
  const ra = [...(NGAY1 ? [`Cỡ ${RONG}x${CAO}. Tính từ lúc bấm Bắt đầu.`, '', '| Mốc | Phút:giây |', '|---|---|', ...phut.map(([t, s]) => `| ${t} | ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} |`), ''] : []), ...bang, '', `Số phiên bán ${soPhien}, số chuyến ${chuyenSo}, lần phải đi bộ bằng phím vì phòng ngoài khung ${diPhim}, câu thoại đã bấm ${cauThoai}, tổng ${Math.round((Date.now() - BD) / 1000)} s`, '',
    `Việc làm ở phòng khác đích của câu mục tiêu: ${lech.length}/${viecs.length}`, ...lech.map((v) => `- ${v.viec}: mục tiêu "${v.cau}" (${v.dich})`), '',
    `Lỗi console: ${loi.length ? '' : 'không'}`, ...loi.map((s) => `- ${s}`), '', ...ghiChu];
  writeFileSync(join(RA, `bang-moc-doan${SO}.md`), `${ra.join('\n')}\n`);
  console.log([...bang, `lỗi console ${loi.length}`, ...loi.slice(0, 10)].join('\n'));
  await t.dong();
}
process.exit(ma);
