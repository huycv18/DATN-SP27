// Hiệu ứng của người chơi (GD-121, nhóm B): khí đẩy, Dash, trúng đòn, Oxy thấp, nhặt, thả, nhận Oxy.
// Chỉ đọc ctx và báo cho vfx.mjs, số ở VfxProfile.csv.
import { hinhNguoi, mauNguoi, voiXa } from './nguoi.mjs';
import { anhVat, maMau } from '../ui/hinh-vat.mjs';

const NGUC = 0.7; // u, ngực, chỗ khí rò và Oxy vào
const NANG = 15; // Oxy mất một đòn từ mức này là đòn nặng, có rung màn (combat-driftlife.md 7b)
const RO = 1.2; // giây khí còn rò sau khi trúng đòn
const BONG = 0.09; // giây giữa hai bóng mờ của một cú Dash
const THO = { bat: 0.25, gap: 0.1, dau: 1.8, cuoi: 0.9 }; // Oxy còn 25% thì thở 1,8 giây một hơi, nhanh dần tới 0,9 giây khi còn 10%
const DAI = { Fly: 1, Boost: 2, Dash: 2.8 }; // luồng khí dài gấp mấy lần lúc bay đều
const TAT = 0.2; // giây, thả phím thì luồng khí tắt dần
const TO_KHI = 640; // px, tờ riêng của luồng khí, ống xả nằm giữa
const TOC_DU = 4.8; // u/s, dưới tốc độ này mà còn giữ phím là đang tăng tốc

const maCua = (d) => (d.specimen ? maMau(d.specimen.speciesId, d.specimen.live) : d.stack?.itemId);
const soCua = (d) => d.stack?.qty ?? 1;

export function createHieuUngNguoi(ctx, vfx, { calm, makeCanvas = null }) {
  let cho = []; // việc do sự kiện báo, làm ở khung vẽ tới
  let doCu = new Map(); // đồ rơi của khung trước: mã -> { ma, qty, x, z }
  let canhCu = null; // map của doCu
  let ro = { luc: -9, x: 0, z: 0 }; // lần trúng đòn gần nhất và hướng bị đẩy
  let bongLuc = -9; // giờ của bóng Dash gần nhất
  let hoiTho = 0;
  const luong = { dai: 0, dam: 0, chay: 0, luc: 0, cu: { x: 0, z: 0 } }; // luồng khí đẩy đang phụt
  const to = []; // hai tờ giữ bóng Dash, dùng lại
  const nay = { x: 0, z: 0, h: NGUC }; // ba lô của người ở khung đang vẽ
  const veBaLo = () => nay;
  let toKhi = null;
  const mu = { x: 0, z: 0, h: 1.03 }; // kính mũ, u

  const on = (ten, fn) => ctx.events.on(ten, (d) => { if (ctx.game && ctx.trip?.state === 'flying') fn(d ?? {}); });
  const trung = ({ oxyLoss, pushX = 0, pushZ = 0 }) => { if (oxyLoss > 0 && !ctx.player.invulnerable) cho.push({ viec: 'trung', x: pushX, z: pushZ, nang: oxyLoss >= NANG }); };
  on('player:dash', () => cho.push({ viec: 'dash' }));
  on('creature:hit', trung);
  on('hazard:hit', trung);
  on('oxygen:restore', ({ amount, source, id }) => { if (amount > 0) cho.push({ viec: 'oxy', source, id }); });
  on('cargo:drop', () => cho.push({ viec: 'tha' }));
  on('node:done', ({ nodeId }) => {
    const n = ctx.map.nodes.find((o) => o.id === nodeId);
    if (n?.kind === 'Loose' && n.loot?.length) cho.push({ viec: 'nhat', ma: n.loot[0].itemId, x: n.x, z: n.z });
  });

  const nhat = (ma, x, z) => vfx.phat('item:pickup', null, null, { x, z, h: 0.3 }, { ...nay }, { img: anhVat(ma), theo: veBaLo });

  // Chép tấm hình người vừa vẽ, nhuộm một màu, đặt lại chỗ người đang đứng.
  function bong(pl, i) {
    const h = hinhNguoi(ctx);
    if (!h || !makeCanvas || calm()) return;
    const c = to[i] ??= makeCanvas(256, 256);
    const v = c.getContext('2d');
    v.globalCompositeOperation = 'copy';
    v.drawImage(h.anh, 0, 0, 256, 256);
    v.globalCompositeOperation = 'source-atop';
    v.globalAlpha = 0.55; // còn thấy nét người
    v.fillStyle = mauNguoi();
    v.fillRect(0, 0, 256, 256);
    v.globalAlpha = 1;
    vfx.phat('dash:ghost', null, null, { x: pl.x, z: pl.z, h: 0.5 }, undefined, { img: c, canh: h.canh });
  }

  // Đồ rơi mất đi hay vơi bớt ở sát người là vừa nhặt.
  function xemDo(pl) {
    const cu = canhCu === ctx.map ? doCu : new Map();
    canhCu = ctx.map;
    doCu = new Map();
    for (const d of ctx.drops ?? []) if (d.scene === (ctx.map.scene ?? 'wake')) doCu.set(d.id, { ma: maCua(d), qty: soCua(d), x: d.x, z: d.z });
    if (ctx.trip?.state !== 'flying') return;
    for (const [id, d] of cu) if ((doCu.get(id)?.qty ?? 0) < d.qty && Math.hypot(d.x - pl.x, d.z - pl.z) < 3) nhat(d.ma, d.x, d.z);
  }

  return {
    /** Luồng khí đẩy ở ống xả, luôn ngược hướng bay. Gọi đúng lúc vẽ người để khí nằm trước hay sau lưng. */
    phut(g, cam, pl, time) {
      const dt = Math.max(0, Math.min(0.1, time - luong.luc));
      luong.luc = time;
      const [mx, mz] = [ctx.input?.moveX ?? 0, ctx.input?.moveZ ?? 0];
      const [v, m] = [Math.hypot(pl.vx ?? 0, pl.vz ?? 0), Math.hypot(mx, mz)];
      const day = pl.dashing || (pl.mode === 'flying' && m > 0.1 && !ctx.input?.brake);
      const [ux, uz] = v > 0.5 ? [pl.vx / v, pl.vz / v] : m > 0.1 ? [mx / m, mz / m] : [pl.faceX ?? 1, pl.faceZ ?? 0];
      const ket = pl.dashing ? 'Dash' : v < TOC_DU || (mx * ux + mz * uz) / (m || 1) < 0.7 ? 'Boost' : 'Fly';
      if (day) {
        const moi = luong.dam <= 0;
        const bam = Math.min(1, dt / 0.08);
        luong.dai = moi || pl.dashing ? DAI[ket] : luong.dai + (DAI[ket] - luong.dai) * bam;
        luong.dam = Math.min(1, luong.dam + dt / 0.06 + (moi ? 0.4 : 0));
        const tre = moi || pl.dashing ? 1 : Math.min(1, dt / 0.15);
        luong.cu.x += (-ux - luong.cu.x) * tre;
        luong.cu.z += (-uz - luong.cu.z) * tre;
      } else luong.dam = Math.max(0, luong.dam - dt / TAT);
      if (luong.dam <= 0) return;
      luong.chay += dt * (calm() ? 1.5 : 4);
      const voi = voiXa(cam, pl); // có model thì ra từ đáy ống xả, chưa có thì từ sau lưng
      const cho = voi.length ? voi.map((q) => vfx.tuMan(q, 0.4)) : [{ x: pl.x - ux * 0.25, z: pl.z - uz * 0.25, h: 0.5 }];
      const a = cho[0];
      const [o, c] = [cam.toScreen(0, 0, 0), cam.toScreen(luong.cu.x, luong.cu.z, 0)];
      const dai = luong.dai * (0.4 + 0.6 * luong.dam);
      const phun = (v) => cho.forEach((q) => vfx.giu(v, 'player:jet', null, null, q, { x: q.x - ux, z: q.z - uz, h: q.h }, dt / cho.length, { xa: dai, dam: luong.dam, chay: luong.chay, cu: { x: c.x - o.x, y: c.y - o.y } }));
      if (!makeCanvas) { phun(g); return; }
      // Lớp ánh sáng chỉ chừa vật vẽ bằng ảnh (anh-sang.mjs chep), nên luồng khí vẽ ra tờ riêng rồi dán. Dán đủ 9 số vì hình 5 số đầu tiên được coi là thân người.
      toKhi ??= makeCanvas(TO_KHI, TO_KHI);
      const [t, p] = [toKhi.getContext('2d'), cam.toScreen(a.x, a.z, a.h)];
      const [x, y] = [p.x - TO_KHI / 2, p.y - TO_KHI / 2];
      t.clearRect(0, 0, TO_KHI, TO_KHI);
      t.save();
      t.translate(-x, -y);
      phun(t);
      t.restore();
      g.drawImage(toKhi, 0, 0, TO_KHI, TO_KHI, x, y, TO_KHI, TO_KHI);
    },
    /** Gọi mỗi khung, trước khi vfx vẽ lớp Over. dt: giây từ khung trước. */
    ve(g, cam, pl, time, dt) {
      if (!pl) return;
      const [fx, fz] = [pl.faceX ?? 1, pl.faceZ ?? 0];
      Object.assign(nay, { x: pl.x - fx * 0.15, z: pl.z - fz * 0.15 });
      const nguc = { x: pl.x, z: pl.z, h: NGUC };
      const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
      const [ux, uz] = v > 0.01 ? [pl.vx / v, pl.vz / v] : [fx, fz];
      if (time < ro.luc || time < bongLuc) { ro.luc = bongLuc = -9; hoiTho = 0; } // chuyến mới đếm giờ lại

      xemDo(pl);
      for (const c of cho) {
        if (c.viec === 'dash') {
          vfx.phat('player:dash', null, null, { x: pl.x + ux * 0.2, z: pl.z + uz * 0.2, h: 0.55 }, { x: pl.x - ux * 0.3, z: pl.z - uz * 0.3, h: 0.5 });
          bong(pl, 0);
          bongLuc = time;
        } else if (c.viec === 'trung' && time - ro.luc > 0.3) {
          const L = Math.hypot(c.x, c.z);
          ro = { luc: time, x: L ? c.x / L : -fx, z: L ? c.z / L : -fz };
          vfx.phat('player:hit', null, c.nang ? 'Heavy' : 'Light', { x: pl.x - ro.x * 0.5, z: pl.z - ro.z * 0.5, h: NGUC }, nguc);
        } else if (c.viec === 'nhat') nhat(c.ma, c.x, c.z);
        else if (c.viec === 'tha') {
          const d = ctx.drops?.at(-1);
          if (d) vfx.phat('item:drop', null, null, { ...nay }, { x: d.x + (d.dirX ?? 0) * 0.3, z: d.z + (d.dirZ ?? 0) * 0.3, h: 0.3 });
        } else if (c.viec === 'oxy') vfx.phat('oxy:gain', null, c.source, nguc, { ...nguc, h: NGUC + 0.1 }, { theo: veBaLo });
      }
      cho = [];
      if (pl.dashing && time - bongLuc > BONG && time - bongLuc < BONG * 2) { bong(pl, 1); bongLuc = -9; }

      // Phanh: phụt về phía đang trôi.
      if (ctx.input?.brake && v > 0.8) vfx.giu(g, 'player:thrust', null, 'Brake', { x: pl.x + ux * 0.3, z: pl.z + uz * 0.3, h: 0.5 }, { x: pl.x + ux, z: pl.z + uz, h: 0.5 }, dt);
      // Bộ đồ rò khí ở bên bị trúng.
      if (time - ro.luc < RO) vfx.giu(g, 'player:leak', null, null, { x: pl.x - ro.x * 0.2, z: pl.z - ro.z * 0.2, h: NGUC }, { x: pl.x - ro.x, z: pl.z - ro.z, h: NGUC + 0.1 }, dt);
      // Oxy thấp: mỗi hơi thở phả đục kính mũ, một cụm hơi nhỏ trước mũ, hai cụm thoát ở vai. Càng cạn càng gấp và càng đục.
      Object.assign(mu, { x: pl.x + fx * 0.05, z: pl.z + fz * 0.05 });
      const phan = pl.oxygen / pl.oxygenMax;
      if (phan > 0 && phan <= THO.bat && pl.mode !== 'suffocating' && (time >= hoiTho || hoiTho - time > THO.dau)) {
        const muc = phan <= THO.gap ? 'Emergency' : 'Critical';
        hoiTho = time + THO.cuoi + (THO.dau - THO.cuoi) * Math.max(0, (phan - THO.gap) / (THO.bat - THO.gap));
        if (cam.toScreen(fx, fz).y > cam.toScreen(0, 0).y - 1) { // quay lưng thì không thấy kính, chỉ thấy hơi ở vai
          vfx.phat('oxy:fog', null, muc, mu, { ...mu }, { theo: () => mu });
          vfx.phat('oxy:breath', null, muc, { x: pl.x + fx * 0.16, z: pl.z + fz * 0.16, h: 0.98 }, { x: pl.x + fx, z: pl.z + fz, h: 1 });
        }
        for (const d of [-1, 1]) vfx.phat('oxy:vent', null, muc, { x: pl.x - fz * d * 0.2, z: pl.z + fx * d * 0.2, h: 0.72 }, { x: pl.x - fz * d, z: pl.z + fx * d, h: 0.8 });
      }
      // Đang nạp Oxy: giọt chạy từ bình hay từ Oxygen Cache vào ngực.
      const nap = pl.hold?.type;
      if (nap === 'bottle' || nap === 'cache') {
        const kho = nap === 'cache' && ctx.map.caches?.find((k) => k.id === pl.hold.targetId);
        vfx.giu(g, 'oxy:hold', null, nap, kho ? { x: kho.x, z: kho.z, h: 0.7 } : { x: pl.x + fx * 0.45, z: pl.z + fz * 0.45, h: 0.9 }, nguc, dt);
      }
    },
  };
}
