// Dùng chung cho chup.mjs và hieu-ung.mjs: máy chủ riêng ở cổng trống, một Edge ẩn, bản lưu mẫu, mã chạy trong trang, phép chờ đủ hình.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { freemem } from 'node:os';
import { moEdge } from '../am-thanh/edge.mjs';
import { ROOT, handle } from '../../greybox-web/phuc-vu.mjs';

export const GB = '/greybox-web/src';
// ---- Bản lưu dùng chung ----
export const KHO = { 'RES-101': 34, 'RES-102': 18, 'RES-103': 12, 'RES-104': 5, 'RES-105': 9, 'RES-106': 14, 'COM-101': 6, 'COM-102': 4, 'COM-103': 3, 'COM-104': 2, 'COM-105': 5, 'CON-101': 3 };
export const MAU = [['DL-G01', true, 3, 0.8], ['DL-G01', true, 2, 0.7], ['DL-G02', false, 0, 1.2], ['DL-G04', true, 1, 1.4], ['DL-G05', false, 0, 2.6]].map(([speciesId, live, star, kg], i) => ({ uid: `1-mau:${i}`, speciesId, live, star, kg }));
export const MOC = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`C1.${i + 1}`, i + 1]));
export const GIUA = { day: 6, tripIndex: 9, tally: 1240, rp: 46, storage: { items: KHO, specimens: MAU }, rooms: { KH04: true, KH05: true, KH06: true, KH07: true, ENG1: false }, milestones: MOC(8),
  blueprints: ['BPR-111', 'BPR-112'], equipment: { 'TOL-601': 1, 'TOL-602': 1, 'TOL-603': 1, 'TOL-604': 1, 'TOL-605': 1, 'TOL-606': 1, 'TOL-401': 1 }, suit: { oxygen: 1, cargo: 0, thruster: 0, suit: 0 },
  loadout: ['TOL-601', 'TOL-602', 'TOL-603', 'TOL-604'], bottles: 2, flags: { disposed: true, cooled: true, soPhien: 3, daKhenMau: true } };
export const HONG = { day: 1, milestones: MOC(1), storage: { items: { 'RES-101': 6, 'RES-102': 6, 'RES-104': 1 }, specimens: [] } };

// ---- Mã chạy trong trang ----
export const TRANG = `greybox.ctx.chuyenCanh && (greybox.ctx.chuyenCanh.tat = true); window.T = {
  async g(them = {}) { const G = await import('${GB}/game/index.mjs'); const c = greybox.ctx; c.game = { ...G.trangThaiMoi(1), ...structuredClone(them) }; c.game.flags.canh = undefined; c.events.emit('game:changed', {}); return 1; },
  nha() { for (let i = 0; i < 5; i++) { const b = document.querySelector('.ui-man-lop [data-lui]'); if (!b) break; b.click(); } return 1; },
  mo(id) { greybox.ctx.events.emit('tram:mo', { id }); return 1; },
  nut(chu) { const ds = [...document.querySelectorAll('.ui-goc button')]; const b = ds.find((n) => n.textContent.trim() === chu) ?? ds.find((n) => n.textContent.includes(chu)); if (!b) throw new Error('không có nút ' + chu + ': ' + ds.map((n) => n.textContent.trim()).join(' | ')); b.click(); return 1; },
// Đi bộ tới phòng như người chơi, chạy nhanh bằng bước mô phỏng để camera dừng đúng chỗ. id trống: đứng giữa Trung tâm.
  async dung(id) { const R = await import('${GB}/tram/index.mjs'); const c = greybox.ctx; const di = (k, nua) => { if (!R.toiPhong(c, k)) throw new Error('không có đường tới ' + k); const n = c.tram.duong.length; let i = 0; while (c.tram.duong.length > (nua ? n / 2 : 0) && i++ < 1500) greybox.world.step({}); };
    if (id) di(id); else { di('cuakhi'); di('KH05', true); Object.assign(c.tram, { duong: [], dich: null }); } T.buoc(3); return 1; },
  async bay(them) { const G = await import('${GB}/game/index.mjs'); await T.g(them); const r = G.xuatPhat(greybox.ctx); if (!r.ok) throw new Error(r.lyDo); return 1; },
  toi(x, z) { greybox.ctx.events.emit('player:teleport', { x, z }); return 1; },
  buoc(giay) { for (let i = 0; i < giay * 50; i++) greybox.world.step({}); return 1; },
  tren(x, z) { const p = greybox.ctx.camera.toScreen(x, z); return [p.x, p.y]; },
  tui() { const c = greybox.ctx.cargo; c.stacks.push({ itemId: 'RES-101', qty: 9, unitKg: 0.5 }, { itemId: 'RES-103', qty: 4, unitKg: 1.2 }, { itemId: 'RES-104', qty: 2, unitKg: 0.3 }); c.specimens.push({ uid: 'mau:91', speciesId: 'DL-G01', live: true, star: 3, kg: 0.8 }, { uid: 'mau:92', speciesId: 'DL-G02', live: false, star: 0, kg: 1.2 }); c.kg = 11.9; greybox.ctx.events.emit('game:changed', {}); return 1; },
  // Chỗ trống cách vật một quãng: thử tám hướng, chỗ nào không chạm vật cản thì đứng đó.
  async canh(o, xa) { const { blocked } = await import('${GB}/gear/geometry.mjs'); const m = greybox.ctx.map; for (let i = 0; i < 8; i++) { const [x, z] = [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]; if (!blocked(m, o.x, o.z, x, z, xa + 0.8)) return T.toi(o.x + x * xa, o.z + z * xa); } throw new Error('không có chỗ đứng'); },
};1`;

/** sua: { đuôi đường dẫn: hàm sửa chữ } áp lúc gửi file cho trình duyệt, file trên đĩa giữ nguyên. */
export async function moTrang({ sua = {}, hanGio = 2400, them = [] } = {}) {
  if (freemem() < 2.1e9) { console.log(`RAM trống ${(freemem() / 1e9).toFixed(1)} GB, chờ`); process.exit(2); }
  const may = createServer((req, res) => {
    const duong = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const k = Object.keys(sua).find((d) => duong.endsWith(d));
    if (!k) return handle(req, res);
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(sua[k](readFileSync(ROOT + duong, 'utf8')));
  });
  await new Promise((ok) => { may.listen(0, '127.0.0.1', ok); });
  const goc = `http://127.0.0.1:${may.address().port}/greybox-web/`;
  const NONG = `(await import('${GB}/render/nong.mjs')).nong`;
  let e;
  const dong = async () => { await e?.dong(); may.closeAllConnections(); may.close(); };
  setTimeout(async () => { console.log('HẾT GIỜ, tắt Edge'); await dong(); process.exit(1); }, hanGio * 1e3).unref();
  try {
    e = await moEdge(1920, 1080, them);
    for (const mien of ['Page', 'Network']) await e.lenh(`${mien}.enable`);
    await e.lenh('Emulation.setFocusEmulationEnabled', { enabled: true });
    await e.lenh('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
    const PHIM = { Escape: 27, Tab: 9, Enter: 13, KeyM: 77, KeyJ: 74, KeyE: 69 };
    const h = {
      js: (m) => e.chay(m), cho: (s) => e.ngu(s * 1000),
      async nut(chu) { await e.chay(`T.nut(${JSON.stringify(chu)})`); await e.ngu(400); },
      async phim(code) {
        const key = code.replace(/^(Key|Digit)/, '').toLowerCase(); const ma = PHIM[code] ?? 48 + Number(code.slice(5));
        for (const type of ['rawKeyDown', 'keyUp']) { await e.lenh('Input.dispatchKeyEvent', { type, code, key: code.length > 6 && !code.startsWith('Digit') ? code : code === 'Tab' ? 'Tab' : key, windowsVirtualKeyCode: ma }); await e.ngu(90); }
        await e.ngu(300);
      },
      /** Ngắm vật trong biến dich rồi giữ chuột trái, đuổi theo nó trong giay. */
      async nham(dich, giay) {
        const o = async () => { const [x, y] = await e.chay(`(()=>{const c=greybox.ctx;const v=c.creatures.find((o)=>o.id===${dich}.id)??${dich};return T.tren(v.x,v.z)})()`); return { x: Math.round(x), y: Math.round(y) }; };
        let p = await o();
        await e.lenh('Input.dispatchMouseEvent', { type: 'mouseMoved', ...p });
        await e.ngu(120);
        await e.lenh('Input.dispatchMouseEvent', { type: 'mousePressed', ...p, button: 'left', buttons: 1, clickCount: 1 });
        for (let t = 0; t < giay * 1000; t += 60) { p = await o(); await e.lenh('Input.dispatchMouseEvent', { type: 'mouseMoved', ...p, button: 'left', buttons: 1 }); await e.ngu(50); }
      },
      async tha() { await e.lenh('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 960, y: 200, button: 'left', clickCount: 1 }); await e.ngu(80); },
    };
    const doi = async (bt, ten, giay = 90) => { for (let i = 0; i < giay * 5; i++) { if (await e.chay(`(async()=>!!(${bt}))()`).catch(() => false)) return; await e.ngu(200); } throw new Error(`chờ quá lâu: ${ten}`); };
    // Đủ hình: kho hình không còn món đang chờ suốt 1,5 giây, hết màn phủ chờ hình, mọi thẻ img đã về.
    const duHinh = async () => {
      await doi("[...document.images].filter((i)=>i.offsetParent).every((i)=>i.complete&&i.naturalWidth)", 'hình trên giao diện', 30);
      let lan = 0;
      for (let i = 0; lan < 6; i++) {
        if (i > 700) throw new Error('hình cảnh chưa tải xong sau ba phút');
        lan = await e.chay(`(async()=>greybox.ctx.render.stats.cho||${NONG}.dangCho()>0)()`) ? 0 : lan + 1;
        await e.ngu(250);
      }
    };
    h.duHinh = duHinh;
    return { e, h, doi, duHinh, goc, NONG, dong };
  } catch (l) { await dong(); throw l; }
}
