// Vẽ HUD, bản đồ và lớp công cụ lên canvas 1920 x 1080. Chỉ đọc ctx.
import { MAU, MAU_CANVAS } from '../ui/mau.mjs';
import { vatTrenBanDo, xoayBanDo, khungBanDo, mauBanDo, thuocDo } from './logic.mjs';
import { capNhatHud } from '../ui/hud.mjs';
import { duongHinh } from '../ui/hinh-vat.mjs';

const RONG = 1920;
const CAO = 1080;
const LE_X = 96; // lề an toàn 64 x 36 của khung 1280 x 720, nhân 1,5
const LE_Y = 54;
const CHU = (co, dam = 500) => `${dam} ${co}px system-ui, "Segoe UI", sans-serif`;

function chu(g, s, x, y, { co = 22, dam = 500, mau = '#fff', canh = 'left' } = {}) {
  g.font = CHU(co, dam);
  g.textAlign = canh;
  g.textBaseline = 'middle';
  g.lineWidth = 4;
  g.strokeStyle = 'rgba(0,0,0,0.75)';
  g.strokeText(s, x, y);
  g.fillStyle = mau;
  g.fillText(s, x, y);
}

// Ngắt câu thành các dòng không quá dai ký tự.
export function xuongDong(cau, dai) {
  const ra = [];
  for (const tu of (cau ?? '').split(' ')) {
    if (ra.length && `${ra.at(-1)} ${tu}`.length <= dai) ra[ra.length - 1] += ` ${tu}`; else if (tu) ra.push(tu);
  }
  return ra;
}

function duong(g, diem, dong = false) {
  g.beginPath();
  diem.forEach((d, i) => (i ? g.lineTo(d.x, d.y) : g.moveTo(d.x, d.y)));
  if (dong) g.closePath();
}

const hinhChuNhat = (cam, x0, z0, x1, z1) => [cam.toScreen(x0, z0, 0), cam.toScreen(x1, z0, 0), cam.toScreen(x1, z1, 0), cam.toScreen(x0, z1, 0)];

function vongTron(g, cam, x, z, r) {
  duong(g, Array.from({ length: 48 }, (_, i) => cam.toScreen(x + r * Math.cos((i / 24) * Math.PI), z + r * Math.sin((i / 24) * Math.PI), 0)), true);
  g.stroke();
}

function hopXoay(cam, v) {
  const a = ((v.rotDeg ?? 0) * Math.PI) / 180;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const lx = (i * v.w) / 2;
    const lz = (j * v.d) / 2;
    return cam.toScreen(v.x + lx * Math.cos(a) - lz * Math.sin(a), v.z + lx * Math.sin(a) + lz * Math.cos(a), 0);
  });
}

// Lớp công cụ: ranh chunk, marker, Corridor và tường tàng hình, bán kính, thước.
export function veCongCu(g, ctx, trang) {
  const cam = ctx.camera;
  const map = ctx.map;
  const P = ctx.params;
  if (!map) return;
  g.save();
  g.lineWidth = 2;
  if (trang.chunk) {
    g.strokeStyle = '#ffffff';
    // Cinder không có chunk, hiện ranh khu C1 đến C7 thay vào.
    const o = map.scene === 'cinder'
      ? (map.zones ?? []).map((z) => ({ ten: `${z.id} ${z.name ?? ''}`, x0: z.minX, z0: z.minZ, x1: z.maxX, z1: z.maxZ }))
      : (map.chunks ?? []).map((c) => ({ ten: `${c.id} ${c.name ?? ''}`, x0: c.x, z0: c.z, x1: c.x + c.w, z1: c.z + c.d }));
    for (const k of o) {
      duong(g, hinhChuNhat(cam, k.x0, k.z0, k.x1, k.z1), true);
      g.stroke();
      const t = cam.toScreen((k.x0 + k.x1) / 2, (k.z0 + k.z1) / 2, 0);
      chu(g, k.ten, t.x, t.y, { co: 20, canh: 'center' });
    }
  }
  if (trang.marker) {
    const mau = { Resource: '#f0d23c', Creature: '#e65a5a', Hazard: '#ff8c28', Beacon: '#50dcff' };
    for (const m of map.markers ?? []) {
      g.strokeStyle = mau[m.type] ?? '#fff';
      vongTron(g, cam, m.x, m.z, ctx.data.SpawnMarker.find((v) => v.SpawnMarkerID === m.id)?.MinSpacing ?? 0);
      const t = cam.toScreen(m.x, m.z, 0);
      chu(g, m.id, t.x, t.y, { co: 14, canh: 'center' });
    }
  }
  if (trang.corridor) {
    const c = map.corridor;
    if (c) {
      g.strokeStyle = '#5ae68c';
      duong(g, hinhChuNhat(cam, c.minX, c.minZ, c.maxX, c.maxZ), true);
      g.stroke();
    }
    g.strokeStyle = '#ff5ac8';
    g.setLineDash([10, 8]);
    for (const v of map.solids.filter((s) => s.kind === 'Invisible')) { duong(g, hopXoay(cam, v), true); g.stroke(); }
    g.setLineDash([]);
  }
  if (trang.banKinh) {
    g.strokeStyle = '#50dcff';
    for (const b of map.beacons) {
      for (const k of ['RecallDiscoveryRadius', 'RecallActivationRange', 'RecallCancelRange']) vongTron(g, cam, b.x, b.z, P[`ExtractionProfile.${k}`]);
    }
    g.strokeStyle = 'rgba(230,90,90,0.55)';
    for (const c of map.creatures ?? []) {
      const r = P[`CreatureToken.${c.contentId}.DetectionRadius`];
      if (r) vongTron(g, cam, c.x, c.z, r);
    }
  }
  if (trang.thuoc && trang.diem.length) {
    const [a, b = trang.chuot] = trang.diem;
    if (b) {
      const pa = cam.toScreen(a.x, a.z, 0);
      const pb = cam.toScreen(b.x, b.z, 0);
      g.strokeStyle = '#ffe65a';
      duong(g, [pa, pb]);
      g.stroke();
      chu(g, thuocDo(a, b, P['PlayerMovement.MaxMoveSpeed']), (pa.x + pb.x) / 2, (pa.y + pb.y) / 2 - 18, { canh: 'center', mau: '#ffe65a' });
    }
  }
  g.restore();
}

// Tranh map, nạp khi mở World Map lần đầu. Chưa có thì bản đồ vẽ nền trơn và viền như cũ.
let tranh = null;
function tranhMap() {
  const f = duongHinh('map:nen');
  if (!f || typeof Image === 'undefined') return null;
  tranh ??= Object.assign(new Image(), { src: f });
  return tranh.complete && tranh.naturalWidth ? tranh : null;
}

// Sương phủ chỗ chưa tới, mép mềm. Chỉ dựng lại khi vừa mở thêm ô, vì làm nhòe cả tấm thì tốn.
function tamSuong(trang, k, goc, ex, ez, vien) {
  const cu = trang.tamSuong;
  if (cu?.su === trang.suong && cu.lan === trang.suong.lan) return cu.canvas;
  const canvas = trang.canvasMoi(k.w, k.h);
  const c = canvas.getContext('2d');
  c.fillStyle = MAU_CANVAS.suong;
  // Chỉ phủ trong viền: ngoài viền để tranh tối tự nhiên, nên lòng map vẫn sáng hơn một bậc (GDM 2026-12-24).
  c.filter = 'blur(5px)';
  duong(c, vien.map((p) => ({ x: p.x - k.x, y: p.y - k.y })), true);
  c.fill();
  c.globalCompositeOperation = 'destination-out';
  c.filter = 'blur(4px)';
  c.transform(ex.x, ex.y, ez.x, ez.y, goc.x - k.x, goc.y - k.y);
  c.drawImage(trang.daMo, 0, 0);
  trang.tamSuong = { su: trang.suong, lan: trang.suong.lan, canvas };
  return canvas;
}

function veBanDo(g, ctx, trang, id, tam) {
  const k = khungBanDo(ctx, id);
  const tamX = k.x + k.w / 2;
  const tamY = k.y + k.h / 2;
  const yaw = ctx.camera?.yawDeg ?? 45;
  const chuyen = (x, z) => {
    const d = xoayBanDo(x - tam.x, z - tam.z, k.tiLe, yaw);
    return { x: tamX + d.x, y: tamY + d.y };
  };
  const khung = (v) => [chuyen(v.minX, v.minZ), chuyen(v.maxX, v.minZ), chuyen(v.maxX, v.maxZ), chuyen(v.minX, v.maxZ)];
  g.save();
  g.beginPath();
  g.rect(k.x, k.y, k.w, k.h);
  g.globalAlpha = k.doDuc;
  g.fillStyle = id === 'minimap' ? MAU.panel : MAU_CANVAS.nenBanDo;
  g.fill();
  g.globalAlpha = 1;
  g.clip();
  // Lòng map sáng hơn ngoài viền một bậc, để thấy hình dáng map cả khi chưa khám phá (GDM 2026-12-24).
  const nen = id === 'world_map' && ctx.map.rim?.vien && yaw === 45 && trang.daMo ? tranhMap() : null;
  if (nen) g.drawImage(nen, k.x, k.y, k.w, k.h);
  else if (id === 'world_map' && ctx.map.rim?.vien) {
    duong(g, ctx.map.rim.vien.map(([x, z]) => chuyen(x, z)), true);
    g.fillStyle = MAU.panel;
    g.fill();
  }
  // Ảnh trong không gian map (chỗ đã mở, rồi vật cản đã mở), vẽ bằng phép chiếu của bản đồ.
  const su = trang.suong;
  const goc = chuyen(su.minX, su.minZ);
  const ex = xoayBanDo(1, 0, k.tiLe, yaw);
  const ez = xoayBanDo(0, 1, k.tiLe, yaw);
  g.imageSmoothingEnabled = false;
  for (const [anh, doPhanGiai] of [[trang.anh, 1], [trang.anhVat[id].mo, trang.doPhanGiai]]) {
    g.save();
    g.transform(ex.x / doPhanGiai, ex.y / doPhanGiai, ez.x / doPhanGiai, ez.y / doPhanGiai, goc.x, goc.y);
    if (nen) g.globalAlpha = 0.45; // trên tranh thì vật cản đã thấy chỉ phủ nhạt
    g.drawImage(anh, 0, 0);
    g.restore();
  }
  if (nen) g.drawImage(tamSuong(trang, k, goc, ex, ez, ctx.map.rim.vien.map(([x, z]) => chuyen(x, z))), k.x, k.y);
  for (const v of vatTrenBanDo(ctx)) {
    const mau = mauBanDo(ctx, v.loai);
    if (v.loai === 'RecoveryCorridor') {
      duong(g, khung(v), true);
      g.globalAlpha = 0.55;
      g.fillStyle = mau;
      g.fill();
      g.globalAlpha = 1;
    } else if (v.loai === 'ZoneBounds') {
      // Rìa cũ: chỉ World Map. Rìa mở: thêm Minimap, không kèm tên, cạnh đông (Rạn vụn, vật rắn) vẽ liền.
      if (id !== 'world_map' && !v.dut) continue;
      g.strokeStyle = mau;
      g.lineWidth = 2;
      if (v.vien) {
        g.setLineDash([9, 7]);
        duong(g, v.vien.map(([x, z]) => chuyen(x, z)), true);
        g.stroke();
        g.setLineDash([]);
        continue;
      }
      const goc4 = khung(v); // [tây nam, đông nam, đông bắc, tây bắc]
      if (v.dut) {
        g.setLineDash([9, 7]);
        duong(g, [goc4[2], goc4[3], goc4[0], goc4[1]]);
        g.stroke();
        g.setLineDash([]);
        duong(g, [goc4[1], goc4[2]]);
      } else duong(g, goc4, true);
      g.stroke();
      if (id !== 'world_map') continue;
      const t = chuyen((v.minX + v.maxX) / 2, (v.minZ + v.maxZ) / 2);
      chu(g, v.ten, t.x, k.y + 70, { co: 24, dam: 700, canh: 'center', mau });
    } else if (v.loai === 'AreaLabel') {
      if (id !== 'world_map') continue;
      const t = chuyen(v.x, v.z);
      chu(g, v.ten, t.x, t.y, { co: 20, dam: 700, canh: 'center' });
      xuongDong(v.chuThich, Math.max(30, Math.ceil(v.chuThich.length / 2) + 6)).forEach((d, i) => chu(g, d, t.x, t.y + 19 + i * 16, { co: 13, canh: 'center', mau: MAU.chuPhu }));
    } else if (v.loai === 'EmberMooring') {
      // Dấu mỏ neo.
      const t = chuyen(v.x, v.z);
      g.strokeStyle = mau;
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(t.x, t.y - 6, 2.5, 0, Math.PI * 2);
      g.moveTo(t.x, t.y - 3.5);
      g.lineTo(t.x, t.y + 8);
      g.moveTo(t.x - 5, t.y);
      g.lineTo(t.x + 5, t.y);
      g.moveTo(t.x + 7, t.y + 2);
      g.arc(t.x, t.y + 2, 7, 0, Math.PI);
      g.stroke();
    } else if (v.loai === 'CinderEntrance') {
      const t = chuyen(v.x, v.z);
      g.fillStyle = mau;
      g.fillRect(t.x - 6, t.y - 6, 12, 12);
    } else if (v.loai === 'RecallBeacon') {
      const t = chuyen(v.x, v.z);
      // Vòng rỗng có chấm giữa, khác hẳn mũi tên người chơi.
      g.strokeStyle = mau;
      g.fillStyle = mau;
      g.lineWidth = 3;
      g.beginPath();
      g.arc(t.x, t.y, 8, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.arc(t.x, t.y, 3, 0, Math.PI * 2);
      g.fill();
    } else if (v.loai === 'Player') {
      // Mũi tên theo hướng mặt, chiếu cùng phép với bản đồ.
      let t = chuyen(v.x, v.z);
      if (id === 'world_map') {
        // Ra ngoài khung thì ghim mũi tên ở mép, đúng hướng từ tâm bản đồ.
        const le = 14;
        const co = Math.min(1, (k.w / 2 - le) / Math.abs(t.x - tamX || 1e-9), (k.h / 2 - le) / Math.abs(t.y - tamY || 1e-9));
        if (co < 1) t = { x: tamX + (t.x - tamX) * co, y: tamY + (t.y - tamY) * co };
      }
      const d = xoayBanDo(v.faceX ?? 1, v.faceZ ?? 0, k.tiLe, yaw);
      const goc = Math.atan2(d.y, d.x);
      const diem = (r, lech) => ({ x: t.x + r * Math.cos(goc + lech), y: t.y + r * Math.sin(goc + lech) });
      g.fillStyle = mau;
      duong(g, [diem(11, 0), diem(8, 2.5), diem(2, Math.PI), diem(8, -2.5)], true);
      g.fill();
    }
  }
  g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.6)';
  g.lineWidth = 2;
  g.strokeRect(k.x, k.y, k.w, k.h);
  return k;
}

export function veMinimap(g, ctx, trang) {
  veBanDo(g, ctx, trang, 'minimap', ctx.player);
}

export function veWorldMap(g, ctx, trang) {
  const su = trang.suong;
  veBanDo(g, ctx, trang, 'world_map', (ctx.map?.rim?.vien && khungBanDo(ctx, 'world_map').tam) ?? su.tam ?? { x: su.minX + su.rongU / 2, z: su.minZ + su.sauU / 2 });
}

// Chữ HUD là DOM (src/ui/hud.mjs). Lời nhắc và vòng giữ cạnh người do src/render/nhac.mjs vẽ.
export function veHud(g, ctx, trang, giay) {
  capNhatHud(ctx, trang, giay);
}
