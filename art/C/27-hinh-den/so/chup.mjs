// ART-81: chụp các cảnh có đèn bằng chính bản game trong một thư mục riêng, để so hình đèn cũ và mới. Không đụng greybox-web/ của cây chung.
//   node chup.mjs <thư mục game-moi> <thư mục ra> <đuôi tên> [cảnh ...]      Mỗi lần chạy một Edge ẩn, có hạn giờ.
// Bản cũ: git archive HEAD. Bản mới: bản cũ, chép bộ hình mới đè lên greybox-web/anh/canh/, rồi chạy tools/gop-anh.mjs của bản đó.
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
import { freemem } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [goc, ra, duoi, ...chon] = process.argv.slice(2);
if (!duoi) throw new Error('dùng: chup.mjs <game-moi> <ra> <đuôi> [cảnh ...]');
if (freemem() < 2.3e9) { console.log(`RAM trống ${(freemem() / 1e9).toFixed(1)} GB, chờ`); process.exit(2); }
mkdirSync(ra, { recursive: true });
const nap = (p) => import(pathToFileURL(resolve(goc, p)).href);
const { moEdge } = await nap('tools/am-thanh/edge.mjs');
const { handle } = await nap('greybox-web/phuc-vu.mjs');

const CANH = { 'HUB-hong': 'HUB-hong', 'HUB-da-sua': 'HUB-da-sua', cang: 'KH07-giao-thuong', 'C2-tay': 'C2', 'C2-dong': 'C2', C7: 'C7', 'ben-ngay': 'BEN-EMBER', 'ben-dem': 'BEN-EMBER' };
const lam = Object.keys(CANH).filter((c) => !chon.length || chon.includes(c));
const may = createServer(handle);
await new Promise((ok) => { may.listen(0, '127.0.0.1', ok); });

// Đồng hồ vẽ do mình cấp: mỗi cảnh một mốc giờ riêng, chạy 3 giây tới mốc rồi đứng. Giờ chỉ đi tới, quay ngược thì màn chuyển cảnh kẹt đen. Mô phỏng tạm dừng, không quái, camera đặt cứng.
const DAU = `try{localStorage.clear();localStorage.setItem('novent.caidat',JSON.stringify({chatLuong:'vua',chatTay:true,amTong:0}))}catch{}
{let s=7;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}}`;
const GIU = `(() => { const { ctx, renderer } = greybox; Object.defineProperty(ctx.debug ??= {}, 'paused', { get: () => true, set() {} }); /* đổi màn thì game tự bỏ tạm dừng, nên khóa hẳn */
  const t = window.__t = { gio: 90, dich: 90, khung: 0, cam: null }; const ve = renderer.draw;
  renderer.draw = (v) => { const buoc = t.gio < t.dich; if (buoc) t.gio = Math.min(t.dich, t.gio + 1 / 30); t.khung++;
    if (ctx.creatures) ctx.creatures.length = 0;
    if (t.cam) Object.assign(ctx.player, t.cam, { vx: 0, vz: 0 });
    const c = t.cam ? Object.assign(Object.create(Object.getPrototypeOf(v.camera)), v.camera, t.cam) : v.camera;
    return ve.call(renderer, { ...v, camera: c, player: t.cam && v.player ? { ...v.player, ...t.cam } : v.player, time: t.gio, dt: buoc ? 1 / 30 : 0 }); }; return 1; })()`;
const tram = (sua) => `(() => { const { ctx } = greybox, t = ctx.tram; ctx.game.where = 'station'; ctx.game.rooms.KH05 = ${sua}; t.phong = null; __t.cam = null;
  const p = { x: -3.4, z: 2.6 }; Object.assign(t, p); Object.assign(t.cu, p); Object.assign(t.cam, p); Object.assign(t.camCu, p, { size: t.cam.size }); })()`;
const phong = (id, k) => `(async () => { const c = greybox.ctx; if (!c.map?.doors?.length || !c.map.zones?.some((z) => z.id === '${id}')) { c.events.emit('map:request', { layout: 'cinder' }); await new Promise((r) => { setTimeout(r, 1500); }); }
  for (const d of c.map.doors) d.open = true; c.game.where = 'trip'; c.debug.paused = true; c.game.flags.night = false; const z = c.map.zones.find((v) => v.id === '${id}'); const p = { x: z.minX + (z.maxX - z.minX) * ${k}, z: (z.minZ + z.maxZ) / 2 };
  Object.assign(c.player, p); Object.assign(c.camera, p); __t.cam = p; return [z.minX, z.maxX, z.minZ, z.maxZ]; })()`;
const ben = (dem) => `(async () => { const c = greybox.ctx; if (c.game.where !== 'trip') { (await import('/greybox-web/src/game/index.mjs')).xuatPhat(c); await new Promise((r) => { setTimeout(r, 4000); }); }
  c.debug.paused = true; c.game.flags.night = ${dem}; const p = window.__ben ??= { x: c.map.spawn.x, z: c.map.spawn.z }; Object.assign(c.player, p); Object.assign(c.camera, p); __t.cam = p; return p; })()`;
const cang = `(async () => { const c = greybox.ctx; c.game.where = 'port'; __t.cam = { x: 0, z: 0 }; c.events.emit('trade:start', { menu: [], stage: 2, fromStock: {} });
  const { so } = await import('/greybox-web/src/trade/menu.mjs'); const lau = so(c, 'Ship', 'UndockingDuration');
  c.trade.docks.forEach((d, i) => { d.ship = { id: i + 1, type: i === 1 ? 'TA01' : 'TA02', dock: i, state: 'undocking', timer: lau, orderId: null, service: null }; }); return 1; })()`;
const VAO = { 'HUB-hong': tram(false), 'HUB-da-sua': tram(true), cang, 'C2-tay': phong('C2', 0.25), 'C2-dong': phong('C2', 0.75), C7: phong('C7', 0.5), 'ben-ngay': ben(false), 'ben-dem': ben(true) };
const THU_TU = ['HUB-hong', 'HUB-da-sua', 'ben-ngay', 'ben-dem', 'C2-tay', 'C2-dong', 'C7', 'cang'];

const NONG = "(await import('/greybox-web/src/render/nong.mjs')).nong";
let e;
let ma = 0;
setTimeout(async () => { console.log('HẾT GIỜ, tắt Edge'); await e?.dong(); process.exit(1); }, 900e3).unref();
try {
  e = await moEdge(1920, 1080);
  await e.lenh('Page.enable');
  await e.lenh('Emulation.setFocusEmulationEnabled', { enabled: true });
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: DAU });
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/?choi=1`);
  const doi = async (bt, ten, giay = 150) => {
    for (let i = 0; i < giay * 4; i++) { if (await e.chay(`(async()=>!!(${bt}))()`)) return; await e.ngu(250); }
    writeFileSync(join(ra, `loi-${duoi}.png`), await e.chup());
    console.log(await e.chay(`(async()=>JSON.stringify({gio:window.__t?.gio,khung:window.__t?.khung,where:greybox.ctx.game.where,an:document.visibilityState,cho:${NONG}.dangCho(),tick:greybox.ctx.tick}))()`));
    throw new Error(`chờ quá lâu: ${ten}`);
  };
  // Hình ngoài màn không bao giờ được giải nén, nên chờ tới khi số đang chờ đứng yên 3 giây.
  const yen = async () => { let cu = -1; let lan = 0; for (let i = 0; i < 160 && lan < 12; i++) { const n = await e.chay(`(async()=>${NONG}.dangCho())()`); lan = n === cu ? lan + 1 : 0; cu = n; if (!n) return; await e.ngu(250); } };
  await doi("window.greybox?.ctx.game?.where==='station'&&greybox.ctx.tram", 'vào trạm');
  await e.ngu(800);
  await e.chay(GIU);
  for (const c of THU_TU.filter((x) => lam.includes(x))) {
    const cho = await e.chay(VAO[c]);
    await e.ngu(1500);
    await yen();
    const moc = 100 + 20 * THU_TU.indexOf(c);
    await e.chay(`__t.dich=${moc},__t.gio=${moc - 3},1`);
    await doi('__t.gio>=__t.dich', `${c} chạy tới giờ`);
    for (let vong = 0; vong < 2; vong++) { await yen(); const k = await e.chay('__t.khung'); await doi(`__t.khung>${k}+8`, 'vẽ thêm 8 khung'); }
    const khoa = CANH[c];
    const den = await e.chay(`greybox.images.all('${khoa === 'BEN-EMBER' ? 'canh:wake' : (/^(HUB|KH)/.test(khoa) ? 'tram:' : 'room:') + khoa}').filter((x)=>x.room?.lop==='sang'&&x.room.id==='${khoa}').map((x)=>x.pxPerU).reduce((o,p)=>({...o,[p]:(o[p]??0)+1}),{})`);
    writeFileSync(join(ra, `${c}-${duoi}.png`), Buffer.from(await e.chay("greybox.ctx.render.canvas.toDataURL('image/png').slice(22)"), 'base64'));
    console.log(new Date().toLocaleTimeString('vi'), c, duoi, 'hình đèn theo px mỗi u', JSON.stringify(den), JSON.stringify(cho ?? ''), await e.chay('document.visibilityState'), await e.chay('JSON.stringify([greybox.ctx.tick, greybox.ctx.player?.x, greybox.ctx.player?.z, __t.cam])'));
  }
} catch (loi) { ma = 1; console.log('LỖI', loi.message); } finally { await e?.dong(); may.closeAllConnections(); may.close(); }
process.exit(ma);
