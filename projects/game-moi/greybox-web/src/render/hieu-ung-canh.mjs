// Hiệu ứng của cảnh vật (GD-121, nhóm D): khoáng sản lấp lánh, Recall Beacon dò sóng, cửa khí xì hơi, máy bật nguồn và sóng sáng sau khi sửa phòng, tàu cập bến.
// Chỉ đọc ctx và báo cho vfx.mjs, số ở VfxProfile.csv. Đèn phòng bật lần lượt vẫn ở anh-sang.mjs.
import { hashSeed } from '../core/rng.mjs';
import { shipSpot } from './cang.mjs';
import { nocPhong } from '../tram/ve.mjs';
import { PHONG, tranhDaSua, tuTranh } from '../tram/index.mjs';

const TAM = 11; // u, quanh người, vừa hết khung hình
const TRU = { ra: 2, qua: 1.2 }; // u, hai trụ cửa cách giữa cửa: ở bến trạm, ở cửa trong Cinder
const LAP_LANH = [2.5, 1.5]; // giây giữa hai lần lấp lánh của một node: ngắn nhất, xê dịch thêm
const DO_SONG = 2.4; // giây giữa hai lần dò sóng của một Beacon
const TOC_LAN = 5; // u mỗi giây, sóng sáng lan từ máy ra vách
const RA = [[0, 1], [1, 0], [0, -1]]; // hướng tàu ở ngoài ba dock, theo x z, như OUT ở cang.mjs

const rieng = (ma) => (hashSeed(0, ma) % 1000) / 1000;

export function createHieuUngCanh(ctx, vfx) {
  let [nhip, map] = [new Map(), null]; // mã vật -> số lần đã tới nhịp
  let cho = []; // việc do sự kiện báo, làm ở khung vẽ tới
  let daSua = null; // phòng nào đã sửa ở khung trước, theo mã
  const tau = []; // tàu ở từng dock khung trước { id, state }
  const bay = (viec) => () => { if (ctx.game) cho.push(viec); };
  ctx.events.on('trip:start', bay('ra'));
  ctx.events.on('scene:changed', bay('qua'));
  ctx.events.on('beacon:found', ({ beaconId } = {}) => { if (ctx.game) cho.push({ beacon: beaconId }); });
  ctx.events.on('recall:cancel', ({ beaconId } = {}) => { if (ctx.game) cho.push({ huy: beaconId }); });

  // Vật thứ ma vừa tới nhịp mới, chu kỳ giay.
  const denNhip = (ma, giay, time) => {
    const n = Math.floor(time / giay + rieng(ma));
    const cu = nhip.get(ma);
    nhip.set(ma, n);
    return cu !== undefined && cu !== n;
  };

  function phongVuaSua(id) {
    const may = { ...tuTranh(...PHONG[id].e), h: 0.6 };
    vfx.phat('machine:on', null, null, may);
    // Sóng chạm vách nào thì mép vách đó sáng lên, từ gần tới xa.
    const { dinh } = nocPhong(PHONG[id].kh, PHONG[id].kh);
    vfx.phat('room:repaired', null, null, { ...may, h: 0.05 }, undefined, { lon: dinh.reduce((s, [x, z]) => s + Math.hypot(x - may.x, z - may.z), 0) / dinh.length });
    dinh.forEach(([x, z], i) => {
      const [x1, z1] = dinh[(i + 1) % dinh.length];
      const xa = Math.hypot((x + x1) / 2 - may.x, (z + z1) / 2 - may.z);
      vfx.phat('room:wall', null, null, { x, z, h: 0.1 }, { x: x1, z: z1, h: 0.1 }, { tre: xa / TOC_LAN });
    });
  }

  function cang() {
    ctx.trade.docks.forEach((dock, i) => {
      const [cu, s] = [tau[i], dock.ship];
      tau[i] = s && { id: s.id, state: s.state };
      if (!s) return;
      const d = ctx.trade.layout.docks[i];
      const [x, z] = shipSpot(ctx, [d.x, d.z], i, s);
      const [rx, rz] = RA[i];
      const [o, vao] = [{ x, z, h: 0.35 }, { x: x - rx, z: z - rz, h: 0.35 }];
      if (s.state === 'docking') { // hãm: phụt về phía dock
        if (denNhip(`tau:${s.id}`, 0.12, ctx.trade.time)) for (const ben of [-0.5, 0.5]) vfx.phat('ship:retro', null, null, { x: x - rx * 0.5 + rz * ben, z: z - rz * 0.5 + rx * ben, h: 0.3 }, { x: vao.x + rz * ben, z: vao.z + rx * ben, h: 0.3 });
      } else if (cu?.id === s.id && cu.state === 'docking') { // kẹp neo đóng hai bên
        for (const ben of [-1, 1]) vfx.phat('ship:docked', null, 'Clamp', { x: x + rz * ben * 0.4, z: z + rx * ben * 0.4, h: 0.3 }, { x: x + rz * ben * 1.1, z: z + rx * ben * 1.1, h: 0.3 });
        vfx.phat('ship:docked', null, 'Settle', vao, o);
      } else if (cu?.id === s.id && cu.state !== s.state && s.state === 'undocking') vfx.phat('ship:leave', null, null, o, vao);
    });
  }

  return {
    /** Đang bay. Gọi mỗi khung, trước khi vẽ lớp Under. */
    ngoai(g, pl, time, dt) {
      if (map !== ctx.map) { map = ctx.map; nhip = new Map(); }
      if (!pl || !map) return;
      const gan = (o, r = TAM) => Math.abs(o.x - pl.x) + Math.abs(o.z - pl.z) < r * 1.4;
      for (const n of map.nodes ?? []) {
        if (n.done || n.kind !== 'Node' || !gan(n) || n.id === ctx.gear?.mining?.nodeId) continue;
        const r = rieng(n.id);
        if (!denNhip(n.id, LAP_LANH[0] + LAP_LANH[1] * r, time)) continue;
        const [a, b] = [rieng(`${n.id}${nhip.get(n.id)}`), rieng(`${nhip.get(n.id)}${n.id}`)]; // mỗi lần một chỗ khác trên mặt khối
        vfx.phat('node:glint', null, null, { x: n.x + (a - 0.5) * 0.6, z: n.z + (b - 0.5) * 0.6, h: 0.35 + 0.35 * a });
      }
      for (const b of map.beacons ?? []) if (b.active && gan(b) && denNhip(b.id, DO_SONG, time)) vfx.phat('beacon:ping', null, null, { x: b.x, z: b.z, h: 0.05 });
      if (pl.hold?.type === 'recall') {
        const b = map.beacons?.find((v) => v.id === pl.hold.targetId);
        if (b) vfx.giu(g, 'recall:hold', null, null, { x: b.x, z: b.z, h: 1.1 }, { x: pl.x, z: pl.z, h: 0.6 }, dt);
      }
      for (const viec of cho) {
        const b = map.beacons?.find((v) => v.id === (viec.beacon ?? viec.huy));
        if (viec.beacon && b) vfx.phat('beacon:found', null, null, { x: b.x, z: b.z, h: 0.05 });
        else if (viec.huy) vfx.phat('recall:cancel', null, null, { x: pl.x, z: pl.z, h: 0.6 });
        else if (viec === 'ra' || viec === 'qua') for (const ben of [-1, 1]) { // vừa qua cửa khí: hơi xì từ hai trụ cửa ra ngoài, không quanh người
          const [fx, fz] = [pl.faceX ?? 1, pl.faceZ ?? 0];
          const [nx, nz] = [-fz * ben, fx * ben];
          vfx.phat('airlock:vent', null, null, { x: pl.x + nx * TRU[viec], z: pl.z + nz * TRU[viec], h: 0.3 }, { x: pl.x + nx * (TRU[viec] + 1), z: pl.z + nz * (TRU[viec] + 1), h: 0.3 }, { dam: 0.6 });
        }
      }
      cho = [];
    },
    /** Trong trạm và ở cảng. */
    trong(time) {
      cho = cho.filter((v) => v === 'ra'); // sự kiện của chuyến trước không mang vào trạm
      if (ctx.game?.where === 'port' && ctx.trade?.layout) { cang(); return; }
      tau.length = 0;
      if (ctx.game?.where !== 'station') return;
      const nay = Object.fromEntries(Object.keys(PHONG).map((id) => [id, !!tranhDaSua(ctx.game, id)]));
      if (daSua && ctx.tram?.phong && nay[ctx.tram.phong] && daSua[ctx.tram.phong] === false) phongVuaSua(ctx.tram.phong);
      daSua = nay;
    },
  };
}
