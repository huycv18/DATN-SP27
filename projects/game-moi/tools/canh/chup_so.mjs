// Chụp C2 và KH05 đã sửa ngay trong bản web để so với bản dựng lại từ gói Unity (ART-84, dung_lai.py đọc kết quả).
//   node tools/canh/chup_so.mjs <thư mục ra> [thư mục anh khác, ví dụ bộ hình nhẹ của điện thoại]
// Mỗi nơi hai ảnh: -hinh là chỉ các lớp hình (ctx.render.anhSang = false), -game là đủ ánh sáng. Kèm <nơi>.json ghi camera.
// Bật giảm chuyển động: khung 0, không chớp, nên hai bên cùng một trạng thái. Không người, không quái, không đồ nhặt, không HUD.
// Riêng C2: mười khung đầu có người đứng trong phòng (t.cua) để game chọn đúng bộ vách, rồi mới bỏ người.
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { freemem } from 'node:os';
import { join } from 'node:path';
import { moEdge } from '../am-thanh/edge.mjs';
import { handle } from '../../greybox-web/phuc-vu.mjs';

const [, , ra, anhKhac] = process.argv;
if (!ra) throw new Error('dùng: chup_so.mjs <thư mục ra>');
if (freemem() < 2e9) { console.log(`RAM trống ${(freemem() / 1e9).toFixed(1)} GB, chờ`); process.exit(2); }
mkdirSync(ra, { recursive: true });
const DAU = "try{localStorage.clear();localStorage.setItem('novent.caidat',JSON.stringify({chatLuong:'vua',chatTay:true,amTong:0,giamChuyenDong:true,nhapNhay:true}))}catch{}";
const GIU = `(() => { const { ctx, renderer } = greybox; Object.defineProperty(ctx.debug ??= {}, 'paused', { get: () => true, set() {} });
  const t = window.__t = { gio: 90, khung: 0, cam: null, phong: null, may: null, cua: 0 }; const ve = renderer.draw;
  renderer.draw = (v) => { t.gio += 1 / 30; t.khung++; if (ctx.creatures) ctx.creatures.length = 0; ctx.render.overlays.length = 0; ctx.render.tramMo = null;
    if (t.cua) for (const ds of [ctx.drops, ctx.map.props, ctx.map.nodes, ctx.map.caches]) if (ds) ds.length = 0;
    if (t.phong) { const s = ctx.tram; s.phong = t.phong; for (const o of [s, s.cu]) Object.assign(o, { x: 60, z: -60 }); Object.assign(s.cam, t.cam); Object.assign(s.camCu, t.cam, { size: s.cam.size }); }
    const c = t.cam ? Object.assign(Object.create(Object.getPrototypeOf(v.camera)), v.camera, t.cam) : v.camera;
    t.may = t.phong ? { x: t.cam.x, z: t.cam.z, size: ctx.tram.cam.size } : { x: c.x, z: c.z, size: c.size };
    return ve.call(renderer, { ...v, camera: c, player: t.cua-- > 0 ? { ...v.player, ...t.cam } : null, hazards: [], time: t.gio, dt: 1 / 30 }); }; return 1; })()`;
const VAO = {
  'KH05-Repaired': `(() => { const { ctx } = greybox; ctx.game.where = 'station'; ctx.game.rooms.KH05 = true; __t.cam = { x: -2.6, z: 8.2 }; __t.phong = 'KH05'; return 'HUB-Repaired'; })()`,
  C2: `(async () => { const c = greybox.ctx; __t.phong = null; c.events.emit('map:request', { layout: 'cinder' }); await new Promise((r) => { setTimeout(r, 1500); });
    for (const d of c.map.doors) d.open = false; c.game.where = 'trip'; c.game.flags.night = false; const p = { x: 30, z: 7.5 };
    Object.assign(c.player, p); Object.assign(c.camera, p); __t.cam = p; __t.cua = 10; return JSON.stringify(c.map.zones.map((z) => [z.id, z.minX, z.maxX, z.minZ, z.maxZ])); })()`,
};
const NONG = "(await import('/greybox-web/src/render/nong.mjs')).nong";
const may = createServer((q, s) => {
  const ten = decodeURIComponent(/^\/greybox-web\/anh\/([^?]+)/.exec(q.url)?.[1] ?? '');
  const f = anhKhac && ten && !ten.includes('..') && join(anhKhac, ten);
  if (!f || !existsSync(f)) return handle(q, s);
  s.writeHead(200, { 'content-type': f.endsWith('.json') ? 'application/json; charset=utf-8' : f.endsWith('.png') ? 'image/png' : 'image/webp' });
  return s.end(readFileSync(f));
});
await new Promise((ok) => { may.listen(0, '127.0.0.1', ok); });
let e;
let ma = 0;
setTimeout(async () => { console.log('HẾT GIỜ, tắt Edge'); await e?.dong(); process.exit(1); }, 240e3).unref();
try {
  e = await moEdge(1920, 1080);
  await e.lenh('Page.enable');
  await e.lenh('Emulation.setFocusEmulationEnabled', { enabled: true });
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: DAU });
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/?choi=1`);
  const doi = async (bt, ten, giay = 60) => { for (let i = 0; i < giay * 4; i++) { if (await e.chay(`(async()=>!!(${bt}))()`)) return; await e.ngu(250); } throw new Error(`chờ quá lâu: ${ten}`); };
  // Chờ tới khi số hình đang giải nén đứng yên 3 giây: hình ngoài màn không bao giờ được giải nén.
  const yen = async () => { let cu = -1; let lan = 0; for (let i = 0; i < 80 && lan < 12; i++) { const n = await e.chay(`(async()=>${NONG}.dangCho())()`); lan = n === cu ? lan + 1 : 0; cu = n; if (!n) return; await e.ngu(250); } };
  await doi("window.greybox?.ctx.game?.where==='station'&&greybox.ctx.tram", 'vào trạm', 120);
  await e.ngu(800);
  await e.chay(GIU);
  for (const [noi, vao] of Object.entries(VAO)) {
    const them = await e.chay(vao);
    for (const [ten, sang] of [['hinh', false], ['game', true]]) {
      await e.chay(`greybox.ctx.render.anhSang=${sang},1`);
      await e.ngu(2500);
      await yen();
      const k = await e.chay('__t.khung');
      await doi(`__t.khung>${k}+8`, 'vẽ thêm 8 khung');
      writeFileSync(join(ra, `${noi}-${ten}.png`), Buffer.from(await e.chay("greybox.ctx.render.canvas.toDataURL('image/png').slice(22)"), 'base64'));
    }
    const cam = await e.chay('__t.may');
    writeFileSync(join(ra, `${noi}.json`), JSON.stringify({ ...cam, them }));
    console.log(noi, JSON.stringify(cam), them);
  }
} catch (loi) { ma = 1; console.log('LỖI', loi.message); } finally { await e?.dong(); may.closeAllConnections(); may.close(); }
process.exit(ma);
