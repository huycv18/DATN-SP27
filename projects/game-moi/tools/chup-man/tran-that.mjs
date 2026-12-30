// GD-169: máy đánh trọn trận Scrapmaw trên GÓI sắp đăng, 962 x 325, chỉ bằng ngón tay chạm: cần trái, cần phải, nút Dash, nút Bình Oxy.
//   node tran-that.mjs <thư mục gói> <thư mục ảnh> <edge.mjs> [3d|anh]     3d (mặc định): bản 3D. anh: Edge không có WebGL, trùm vẽ bằng ảnh dự phòng
// Bảng cheat chỉ dùng trước trận: lấy đồ và tới cửa phòng. Trong trận máy chỉ đọc ctx, không gọi sự kiện, không ghi trạng thái.
// Mã thoát: 0 thắng và không lỗi trang, 1 thua hay có lỗi trang, 2 không chạy được trận. Thua thì máy chơi kém, đừng nới luật game.
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { nghi } from './lai.mjs';

const [goi, ra, edge, ban = '3d'] = process.argv.slice(2);
if (!edge || !['3d', 'anh'].includes(ban)) { console.log('dùng: <thư mục gói> <thư mục ảnh> <edge.mjs> [3d|anh]'); process.exit(2); }
const GOI = resolve(goi); const RA = resolve(ra); mkdirSync(RA, { recursive: true });
const { moEdge } = await import(pathToFileURL(resolve(edge)).href);
const HAN = 270; // giây cho cả lượt, quá thì tắt Edge
const HAN_TRAN = 200;
const KIEU = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.css': 'text/css' };
const may = createServer((q, s) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  try { const d = readFileSync(join(GOI, p === '/' ? 'index.html' : p)); s.writeHead(200, { 'content-type': KIEU[extname(p) || '.html'] ?? 'application/octet-stream' }); s.end(d); } catch { s.writeHead(404); s.end(); }
});
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const url = `http://127.0.0.1:${may.address().port}/`;
const e = await moEdge(1100, 700, ban === 'anh' ? ['--disable-gpu', '--disable-3d-apis'] : []);
const dong = async () => { await e.dong(); may.closeAllConnections(); may.close(); };
setTimeout(async () => { console.log(`HẾT GIỜ ${HAN} giây, tắt Edge`); await dong(); process.exit(2); }, HAN * 1000).unref();

const js = (m) => e.chay(m);
const doi = async (bt, ten, giay = 40) => { for (let i = 0; i < giay * 5; i++) { if (await js(`!!(${bt})`).catch(() => false)) return; await e.ngu(200); } throw new Error(`chờ quá lâu: ${ten}`); };
const chup = async (ten) => writeFileSync(join(RA, `${ban}-${ten}.png`), await e.chup());
const bam = async (chu, dung = false) => { // nút của màn và bảng cheat, chỉ dùng trước trận
  const c = await js(`(()=>{const b=[...document.querySelectorAll('button')].filter((b)=>b.getClientRects().length&&!b.disabled).find((b)=>${dung ? `b.textContent.trim()===${JSON.stringify(chu)}` : `b.textContent.includes(${JSON.stringify(chu)})`});b?.click();return b?1:0})()`);
  await e.ngu(600); return !!c;
};
const canBam = async (chu, dung) => { if (!(await bam(chu, dung))) throw new Error(`không bấm được nút "${chu}"`); };

// ---- Ngón tay ----
const ngon = new Map(); // id -> { x, y }
const gui = (type) => e.lenh('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [...ngon].map(([id, p]) => ({ id, x: p.x, y: p.y, radiusX: 6, radiusY: 6, force: 1 })) });
const dat = async (id, x, y) => { const moi = !ngon.has(id); ngon.set(id, { x, y }); await gui(moi ? 'touchStart' : 'touchMove'); };
const nhac = async (id) => { if (ngon.delete(id)) await gui(ngon.size ? 'touchMove' : 'touchEnd'); };
const GOC = { 1: [130, 235], 2: [868, 235] }; // tâm cần trái, cần phải, px
/** Kéo cần: hướng [dx, dy] px màn trên sàn nghiêng 45 độ, xa: px từ tâm. Dưới 48 px thì đế cần không trôi. */
const keo = async (id, [dx, dy], xa) => {
  const y = dy * Math.SQRT2; const d = Math.hypot(dx, y);
  if (!(d > 0) || !xa) { await nhac(id); return; }
  if (!ngon.has(id)) await dat(id, ...GOC[id]);
  await dat(id, GOC[id][0] + (dx / d) * xa, GOC[id][1] + (y / d) * xa);
};
const tamNut = (lop) => js(`(()=>{const b=document.querySelector('.dt .${lop}');if(!b||!b.getClientRects().length)return null;const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
const cham = async (id, lop, giay = 0.05) => { const p = await tamNut(lop); if (!p) return false; await dat(id, ...p); await e.ngu(giay * 1000); await nhac(id); return true; };

let ma = 2;
try {
  await e.lenh('Page.enable');
  await e.lenh('Emulation.setFocusEmulationEnabled', { enabled: true });
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: 962, height: 325, deviceScaleFactor: 2, mobile: true });
  await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(v)=>{if(v.message)__loi.push(v.message)});addEventListener('unhandledrejection',(v)=>__loi.push(String(v.reason)));{const c=console.error;console.error=(...a)=>{__loi.push(a.join(' ').slice(0,200));c(...a)}}" });
  const mo = async () => { await e.toi(url); await doi("window.greybox?.ctx?.c1&&!document.getElementById('tai')", 'trang'); await e.ngu(1200); };

  // ---- Trước trận: ván mới, bảng cheat ----
  await mo();
  await js("(async()=>{const G=await import('/src/game/index.mjs');const c=greybox.ctx;G.choiMoi(c,{seed:7,kho:G.khoTrinhDuyet(localStorage)});c.game.flags.canh=[];localStorage.setItem('novent.choi',JSON.stringify(c.game));const k='novent.caidat';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)||'{}'),bangCheat:true}));return 1})()");
  await mo();
  await canBam('Chơi tiếp'); await e.ngu(2000);
  await canBam('Cheat', true); await bam('Tiến trình'); await canBam('Ngay trước Scrapmaw'); await e.ngu(1200);
  for (let i = 0; i < 14 && ((await bam('Bỏ qua')) || (await bam('Tiếp', true))); i++);
  await js("(()=>{const g=greybox.ctx.game;g.phase='morning';g.flags.canh=[];greybox.ctx.events.emit('game:changed',{});return 1})()"); await bam('Đóng', true);
  const di = await js("(async()=>{const G=await import('/src/game/index.mjs');return G.xuatPhat(greybox.ctx)})()");
  if (!di.ok) throw new Error(`không xuất phát được: ${di.lyDo}`);
  await e.ngu(2500);
  if (ban === '3d') await doi('greybox.ctx.render.trum3D', 'mẫu 3D');
  await canBam('Cheat', true); await bam('Lúc bay'); await canBam('Tới cửa phòng Scrapmaw'); await bam('Đóng', true); await e.ngu(700);
  const dau = await js("(()=>{const c=greybox.ctx,b=c.boss,p=c.player;return {boss:b?.state,hp:c.creatures.find((o)=>o.id==='BS-1')?.hp,neo:c.creatures.filter((o)=>o.part==='anchor').length,oxy:Math.round(p.oxygen),batTu:!!(c.debug?.batTu||p.invulnerable),tay:c.game.loadout,binh:p.bottles,suit:c.game.suit,trum3D:!!c.render.trum3D,nguoi3D:!!c.render.nhanVat}})()");
  console.log('vào phòng', JSON.stringify(dau));
  if (!['idle', 'p1'].includes(dau.boss) || dau.neo !== 3) throw new Error('trùm không ở trạng thái đầu trận');
  if (dau.trum3D !== (ban === '3d')) throw new Error(`trùm đang vẽ sai bản, cần ${ban}`);
  const o = dau.tay.indexOf('TOL-601');
  if (o < 0) throw new Error('không mang Plasma Tether');
  const oDs = await js("[...document.querySelectorAll('.dt .dt-o button')].map((b)=>{const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})");
  await dat(3, ...oDs[o]); await e.ngu(60); await nhac(3);
  await js("(()=>{const c=greybox.ctx;window.DEM={trung:{},vach:[]};c.events.on('creature:hit',(d)=>{if(!d.oxyLoss)return;const o=DEM.trung[d.type]??={lan:0,oxy:0};o.lan++;o.oxy+=d.oxyLoss});c.events.on('boss:vach',(d)=>DEM.vach.push(d.noi));return 1})()"); // chỉ nghe

  // ---- Trận: từ đây chỉ có ngón tay ----
  const bd = Date.now(); const giay = () => Math.round((Date.now() - bd) / 1000);
  const hinh = new Set(); const anh = async (ten) => { if (hinh.has(ten)) return; hinh.add(ten); await chup(ten); };
  let [cu, phia, moc, lanNe, lanBinh, lo, moCu, moLuc, thang, ly] = ['', 0, bd, 0, 0, 0, false, 0, false, `quá ${HAN_TRAN} giây`];
  while (Date.now() - bd < HAN_TRAN * 1000) {
    const v = await js(`(${nghi})(${phia})`);
    if (v.b?.s === 'dead') { thang = true; break; }
    if (v.st !== 'flying') { ly = `hết chuyến: ${v.st}`; break; }
    const dong_ = `${v.b.s} neo ${v.neo || '-'} lõi ${v.b.hp}`;
    if (dong_ !== cu) { cu = dong_; console.log(`${giay()}s Oxy ${v.oxy} ${dong_}`); }
    if (v.b.ex && !moCu) { lo++; moLuc = Date.now(); }
    moCu = v.b.ex;
    if (v.b.s === 'p1' && giay() > 8) await anh('1-pha1');
    if (v.b.s === 'p2' && !v.b.ex) await anh('2-pha2');
    if (v.b.ex && Date.now() - moLuc > 600) await anh('3-lo-loi'); // vỏ mở hẳn
    if (Date.now() - moc > 4000) { phia++; moc = Date.now(); }
    await keo(1, v.huong, 40);
    await keo(2, v.huongNgam, v.ban ? 40 : 18); // quá 24 px là bắn, 18 px chỉ ngắm
    if (v.gap && Date.now() - lanNe > 800) { lanNe = Date.now(); await cham(3, 'dash'); }
    if (v.oxy < 130 && Date.now() - lanBinh > 6000) { lanBinh = Date.now(); if (await js('greybox.ctx.player.bottles>0')) await cham(4, 'binh', 1.6); }
    await e.ngu(30);
  }
  const het = giay();
  ngon.clear(); await gui('touchEnd');
  if (thang) { await e.ngu(150); await chup('4-chet'); await e.ngu(1700); await chup('5-xac'); await e.ngu(3500); await chup('6-sau-tran'); } else await chup('thua');
  const kq = await js("({dem:DEM,loi:__loi,oxy:Math.round(greybox.ctx.player?.oxygen??0),down:!!greybox.ctx.game.flags.bossDown,trum3D:!!greybox.ctx.render.trum3D})");
  const trung = Object.values(kq.dem.trung).reduce((a, x) => a + x.lan, 0);
  const vach = kq.dem.vach.reduce((a, n) => ({ ...a, [n]: (a[n] ?? 0) + 1 }), {});
  console.log('trúng theo đòn', JSON.stringify(kq.dem.trung));
  console.log('lỗi trang', kq.loi.length ? JSON.stringify(kq.loi.slice(0, 6)) : 'không');
  console.log(`KẾT QUẢ ${ban}: ${thang && kq.down ? 'THẮNG' : `THUA do máy chơi (${ly})`} | ${het} giây | trúng đòn ${trung} lần | trùm húc ${kq.dem.vach.length} lần ${JSON.stringify(vach)}, lộ lõi ${lo} lần | Oxy ${dau.oxy} còn ${kq.oxy} | lỗi trang ${kq.loi.length}`);
  ma = thang && kq.down && !kq.loi.length ? 0 : 1;
} catch (l) { console.log('KHÔNG CHẠY ĐƯỢC', l.message); await chup('hong').catch(() => {}); } finally { await dong(); }
process.exit(ma);
