// GD-148: đánh Scrapmaw như người chơi: xuất phát ở Cửa khí của trạm, bay tới Cinder, vào Khoang máy. Chỉ Plasma Tether cấp 1, bộ đồ gốc, không bình, không nhặt đồ.
//   node projects/game-moi/tools/chup-man/danh-scrapmaw.mjs <thư mục ra> [số lượt]     mỗi lần một trận, dưới 5 phút, mở một Edge
// Máy đọc vệt báo trong trang để chọn chỗ né, nhưng chỉ bấm WASD, Space, Shift, E và chuột. Phản xạ của máy không trễ, người thật sẽ tốn Oxy hơn.
// Ghi vào thư mục ra: ket-qua.txt (Oxy theo giờ, Oxy mất theo từng đòn), ba ảnh, tran.webm. Dòng cuối là KẾT QUẢ.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GB, GIUA, TRANG, moTrang } from './trang.mjs';

if (!process.argv[2]) { console.log('Thiếu thư mục ra'); process.exit(1); }
const RA = resolve(process.argv[2]); mkdirSync(RA, { recursive: true });
const LUOT = Number(process.argv[3]) || 0; // lệch phía né ban đầu để các lượt không đi y hệt nhau

// ---- Chạy trong trang ----

// Người chơi đọc vệt báo: trả hướng bay và chỗ ngắm theo toạ độ màn.
function nghi(phia) {
  const c = greybox.ctx, b = c.boss, p = c.player;
  const man = (x, z, h = 0) => { const q = c.camera.toScreen(x, z, h); return [q.x, q.y]; };
  const than = c.creatures.find((o) => o.id === 'BS-1'), neo = c.creatures.find((o) => o.part === 'anchor');
  const vung = [than?.attack, b?.core?.attack].filter((a) => a && a.phase !== 'recover');
  const trong = (a, q, them) => {
    const g = a.dirDeg * Math.PI / 180, dx = q.x - a.x, dz = q.z - a.z, r = 0.4 + them;
    if (a.shape === 'line') { const d = dx * Math.cos(g) + dz * Math.sin(g); return d >= -r && d <= a.range + a.radius + r && Math.abs(dx * Math.sin(g) - dz * Math.cos(g)) <= a.radius + r; }
    if (a.shape === 'cone' && Math.abs(((Math.atan2(dz, dx) - g) * 180 / Math.PI + 540) % 360 - 180) > a.coneDeg / 2 + 10) return false;
    return Math.hypot(dx, dz) <= a.range + r;
  };
  let dich = null, ne = false, gap = false;
  // Đang trong vùng đòn thì tìm chỗ trống gần nhất, sát giờ quá thì Dash.
  if (than && vung.some((a) => trong(a, p, 0.15))) {
    for (let s = 0.4; s < 9 && !dich; s += 0.3) for (let i = 0; i < 24; i++) {
      const g = i * Math.PI / 12, q = { x: p.x + Math.cos(g) * s, z: p.z + Math.sin(g) * s };
      if (q.x < 40.7 || q.x > 55.3 || q.z < 0.7 || q.z > 11.3 || Math.hypot(q.x - 48, q.z - 6) < 1.7 || Math.hypot(q.x - than.x, q.z - than.z) < than.radius + 0.5) continue;
      if (!vung.some((a) => trong(a, q, 0.3))) { dich = q; ne = true; gap = vung.some((a) => a.phase === 'active' || (a.phase === 'telegraph' && a.t > 0.45)) && s > 0.9; break; }
    }
  }
  const ngam = neo ? { x: (neo.x + neo.den.x) / 2, z: (neo.z + neo.den.z) / 2, h: 0.9 } : { x: b.x, z: b.z, h: 0.7 };
  if (!dich && than) {
    const xa = Math.hypot(than.x - p.x, than.z - p.z) || 1;
    if (neo) { const g = Math.atan2(6 - ngam.z, 48 - ngam.x) + ((phia % 3) - 1) * Math.PI / 5; dich = { x: ngam.x + Math.cos(g) * 3.5, z: ngam.z + Math.sin(g) * 3.5 }; }
    else if (b.exposed) dich = xa > 5.5 ? { x: than.x, z: than.z } : p;
    else if (b.core.ready) dich = { x: 48 - (than.x - 48) * 1.5, z: 6 - (than.z - 6) * 1.5 };
    else if (xa < 4.5) dich = { x: p.x + (p.x - than.x), z: p.z + (p.z - than.z) };
    else if (xa > 6.5) dich = { x: than.x, z: than.z };
    else dich = { x: p.x - (than.z - p.z) / xa * (phia % 2 ? 1 : -1), z: p.z + (than.x - p.x) / xa * (phia % 2 ? 1 : -1) };
    dich = { x: Math.max(40.8, Math.min(55.2, dich.x)), z: Math.max(0.8, Math.min(11.2, dich.z)) };
    if (vung.some((a) => trong(a, dich, 0.3))) dich = p;
  }
  dich ??= p;
  // Vòng qua khối giữa phòng.
  const r = neo ? 2.3 : 1.7, L = Math.hypot(dich.x - p.x, dich.z - p.z) || 1, ux = (dich.x - p.x) / L, uz = (dich.z - p.z) / L;
  const cx = 48 - p.x, cz = 6 - p.z, doc = cx * ux + cz * uz, lech = cx * uz - cz * ux;
  let buoc = dich;
  if (!ne && doc > 0 && doc < L && Math.abs(lech) < r) {
    const xc = Math.hypot(cx, cz) || 1, g = Math.asin(Math.min(1, r / xc)) * (lech >= 0 ? 1 : -1);
    buoc = { x: p.x + (cx * Math.cos(g) - cz * Math.sin(g)) / xc * 1.5, z: p.z + (cx * Math.sin(g) + cz * Math.cos(g)) / xc * 1.5 };
  }
  const tu = man(p.x, p.z), den = man(buoc.x, buoc.z);
  return {
    st: c.trip?.state, oxy: Math.round(p.oxygen), ne, gap,
    mt: document.body.innerText.match(/Xúc tu còn[^\n]*|Bắn lõi[^\n]*/)?.[0],
    huong: Math.hypot(dich.x - p.x, dich.z - p.z) > 0.3 ? [den[0] - tu[0], den[1] - tu[1]] : [0, 0],
    ngam: man(ngam.x, ngam.z, ngam.h),
    ban: !!than && (neo ? Math.hypot(ngam.x - p.x, ngam.z - p.z) < 6.8 : b.exposed && Math.hypot(b.x - p.x, b.z - p.z) < 6.8),
    b: b && { s: b.state, ex: b.exposed, hp: than?.hp, don: than?.attack?.name ?? null },
    neo: c.creatures.filter((o) => o.part === 'anchor').map((o) => o.id.slice(-1) + o.hp).join(' '),
  };
}

// Bay tới một điểm: cùng cách tìm đường của bot test (lưới ô, nhắm vài ô phía trước).
function bayHuong(x, z, r) {
  const c = greybox.ctx, m = c.map, p = c.player, M = window.DUONG;
  const solids = [...m.solids, ...m.doors.filter((d) => !d.open)];
  const khoa = [m.scene ?? 'wake', x, z, solids.length].join(' ');
  let co = window.NHO.get(khoa);
  if (!co) {
    const luoi = M.taoLuoi({ solids, ...m.bounds, banKinh: 0.65, vien: m.rim?.vien });
    window.NHO.set(khoa, co = { luoi, truong: M.truongKhoangCach(luoi, (a, b) => Math.hypot(a - x, b - z) <= Math.max(r * 0.7, 0.45)) });
  }
  const { luoi, truong } = co;
  const gia = (i, j) => (i < 0 || j < 0 || i >= luoi.nx || j >= luoi.nz ? Infinity : truong[j * luoi.nx + i]);
  const i0 = Math.floor((p.x - luoi.minX) / luoi.o), j0 = Math.floor((p.z - luoi.minZ) / luoi.o);
  let tot = null;
  for (let v = 0; v <= 4 && !tot; v++) for (let j = j0 - v; j <= j0 + v; j++) for (let i = i0 - v; i <= i0 + v; i++) if (gia(i, j) < (tot?.v ?? Infinity)) tot = { i, j, v: gia(i, j) };
  const thong = (qx, qz) => {
    const dai = Math.hypot(qx - p.x, qz - p.z);
    for (let q = 0.5; q < dai; q += 0.25) {
      const i = Math.floor((p.x + (qx - p.x) * q / dai - luoi.minX) / luoi.o), j = Math.floor((p.z + (qz - p.z) * q / dai - luoi.minZ) / luoi.o);
      if (luoi.chan[j * luoi.nx + i]) return false;
    }
    return true;
  };
  let dich = tot;
  for (let n = 0; tot && n < 8; n++) {
    let tiep = tot;
    for (let j = tot.j - 1; j <= tot.j + 1; j++) for (let i = tot.i - 1; i <= tot.i + 1; i++) if (gia(i, j) < tiep.v) tiep = { i, j, v: gia(i, j) };
    tot = tiep;
    if (n < 1 || thong(luoi.tamX(tot.i), luoi.tamZ(tot.j))) dich = tot;
  }
  const d = dich && dich.v > 0 ? { x: luoi.tamX(dich.i), z: luoi.tamZ(dich.j) } : { x, z };
  const tu = c.camera.toScreen(p.x, p.z), den = c.camera.toScreen(d.x, d.z);
  return { huong: [den.x - tu.x, den.y - tu.y], xa: Math.hypot(x - p.x, z - p.z), st: c.trip.state, p: [+p.x.toFixed(1), +p.z.toFixed(1)] };
}

// ---- Điều khiển ----

const t = await moTrang({ hanGio: 295 });
const { e, h, doi, duHinh, goc } = t;
let ma = 0; let giu = false;
const chuot = (type, x, y) => e.lenh('Input.dispatchMouseEvent', { type, x: Math.round(x), y: Math.round(y), button: type === 'mouseMoved' ? 'none' : 'left', buttons: giu ? 1 : 0, clickCount: 1 });
const nhan = async (x, y, bam) => { if (bam !== giu) { giu = bam; await chuot(bam ? 'mousePressed' : 'mouseReleased', x, y); } await chuot('mouseMoved', x, y); };
const VK = { KeyW: 87, KeyA: 65, KeyS: 83, KeyD: 68, KeyE: 69, Space: 32, ShiftLeft: 16, Digit1: 49 };
const dang = new Set();
const phim = async (code, bam) => {
  if (dang.has(code) === bam) return;
  if (bam) dang.add(code); else dang.delete(code);
  await e.lenh('Input.dispatchKeyEvent', { type: bam ? 'rawKeyDown' : 'keyUp', code, key: code.replace(/Key|Digit/, ''), windowsVirtualKeyCode: VK[code] });
};
const go = async (code) => { await phim(code, true); await phim(code, false); };
const di = async ([dx, dy]) => { const L = Math.max(1, Math.hypot(dx, dy)); await phim('KeyD', dx / L > 0.35); await phim('KeyA', dx / L < -0.35); await phim('KeyS', dy / L > 0.35); await phim('KeyW', dy / L < -0.35); };
const oxy = () => h.js('Math.round(greybox.ctx.player.oxygen)');
const chup = async (ten) => { const r = await e.lenh('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); writeFileSync(join(RA, `${ten}.jpg`), Buffer.from(r.data, 'base64')); };
const bayToi = async (x, z, r, han) => {
  const t0 = Date.now(); let v;
  do {
    v = await h.js(`(${bayHuong})(${x},${z},${r})`);
    if (v.xa <= r || (v.st !== 'flying' && v.st !== 'ready')) break;
    await di(v.huong); await h.cho(0.04);
  } while (Date.now() - t0 < han * 1000);
  await di([0, 0]);
  if (v.xa > r) throw new Error(`không bay tới ${x},${z}: ${JSON.stringify(v)}`);
};

try {
  await e.lenh('Page.navigate', { url: `${goc}?choi=1` }); await doi('window.greybox?.ctx?.c1', 'trang'); await h.js(TRANG); await h.cho(1.5);
  const luu = { ...GIUA, equipment: { 'TOL-601': 1 }, loadout: ['TOL-601', null, null, null], suit: { oxygen: 0, cargo: 0, thruster: 0, suit: 0 }, bottles: 0, blueprints: [] };
  await h.js(`T.bay(${JSON.stringify(luu)})`); await h.cho(1.5); await duHinh();
  await h.js("(()=>{const cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];window.K=[];window.R=new MediaRecorder(cv.captureStream(24),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:2200000});R.ondataavailable=(v)=>K.push(v.data);R.start(1000);return 1})()");
  await h.js(`(async()=>{window.DUONG=await import('${GB}/metrics/duong.mjs');window.NHO=new Map();window.TRUNG={};
    greybox.ctx.events.on('creature:hit',(d)=>{if(!d.oxyLoss)return;const o=TRUNG[d.type]??={lan:0,oxy:0};o.lan++;o.oxy+=d.oxyLoss});return 1})()`);

  // Đường đi: Cửa khí, cửa vào Cinder, Khoang máy.
  const batDau = Date.now(); const oxyXuatPhat = await oxy(); await go('Digit1');
  const cong = await h.js("(()=>{const c=greybox.ctx.map.portals.find((q)=>q.to==='cinder');return {x:(c.minX+c.maxX)/2,z:(c.minZ+c.maxZ)/2}})()");
  await bayToi(cong.x, cong.z, 0.6, 90);
  await phim('Space', true); await h.cho(0.6); await phim('Space', false);
  await phim('KeyE', true); await doi("greybox.ctx.map.scene==='cinder'", 'vào Cinder'); await phim('KeyE', false); await h.cho(1); await duHinh();
  await bayToi(42, 6, 1, 60);
  const oxyVao = await oxy(); const giayBay = Math.round((Date.now() - batDau) / 1000);

  const nk = [`bay ${giayBay} s, Oxy xuất phát ${oxyXuatPhat}, vào Khoang máy ${oxyVao}`];
  const bd = Date.now(); let cu = ''; let thang = false; let phia = LUOT; let lanNe = 0; let moc = bd; let ke = 0; let hinh = 0; let giay = 0;
  while (Date.now() - bd < 200e3) {
    const v = await h.js(`(${nghi})(${phia})`); giay = Math.round((Date.now() - bd) / 1000);
    const dong = `${v.b?.s} ${v.neo} lõi ${v.b?.hp ?? '-'} | ${v.mt ?? ''}`;
    if (dong !== cu || giay >= ke) { cu = dong; ke = giay + 10; nk.push(`${giay}s oxy ${v.oxy} ${dong}`); }
    if (v.st !== 'flying') break;
    if (!v.b || v.b.s === 'dead') { thang = v.b?.s === 'dead'; break; }
    if (hinh === 0 && giay > 6) { await chup('pha1'); hinh = 1; }
    if (hinh === 1 && v.b.s === 'p2' && v.b.don) { await chup('pha2-don'); hinh = 2; }
    if (hinh === 2 && v.b.ex) { await chup('pha2-lo-loi'); hinh = 3; }
    if (Date.now() - moc > 4000) { phia++; moc = Date.now(); }
    await di(v.huong);
    if (v.gap && Date.now() - lanNe > 800) { lanNe = Date.now(); await go('ShiftLeft'); }
    await nhan(Math.max(20, Math.min(1900, v.ngam[0])), Math.max(20, Math.min(1060, v.ngam[1])), v.ban);
    await h.cho(0.05);
  }
  const trung = await h.js('TRUNG');
  const cu_ = Object.values(trung).reduce((s, o) => s + o.lan, 0);
  nk.push(`trúng ${JSON.stringify(trung)}`);
  nk.push(`KẾT QUẢ: ${thang ? 'THẮNG' : 'THUA'} | Oxy vào phòng ${oxyVao} | trận ${giay} s | trúng ${cu_} cú | Oxy còn ${await oxy()} | bay ${giayBay} s`);
  console.log(nk.join('\n')); writeFileSync(join(RA, 'ket-qua.txt'), `${nk.join('\n')}\n`);
  await h.cho(2.5);
  const b64 = await h.js("(async()=>{await new Promise((k)=>{R.onstop=k;R.stop()});const b=await new Blob(K).arrayBuffer();let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)})()");
  writeFileSync(join(RA, 'tran.webm'), Buffer.from(b64, 'base64'));
} catch (l) { console.log('LỖI', l.message); ma = 1; } finally { await t.dong(); }
process.exit(ma);
