// Vẽ HUD, bản đồ và lớp công cụ lên canvas 1920 x 1080. Chỉ đọc ctx.
import { MAU, MAU_CANVAS, PHONG } from '../ui/mau.mjs';
import { vatTrenBanDo, xoayBanDo, khungBanDo, KHUNG_TRANH, mauBanDo, thuocDo, diaDanhDaBiet, xepNhan, tamWorldMap, TRON_MAP, khoaPhong, phongNay, vatBanDo } from './logic.mjs';
import { capNhatHud } from '../ui/hud.mjs';
import { anhMan, cacVung } from '../ui/hinh-vat.mjs';
import { nhanVat } from '../data/cai-dat.mjs';
import { trongVien } from '../map/vien.mjs';
import { createRng, hashSeed } from '../core/rng.mjs';

const RONG = 1920;
const CAO = 1080;
const LE_X = 96; // lề an toàn 64 x 36 của khung 1280 x 720, nhân 1,5
const LE_Y = 54;
const CHU = (co, dam = 500) => `${dam} ${co}px ${PHONG}`;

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

// Sương trên World Map ghép theo art/C/18-ui/dau.py (dau/khai-bao-dau.json): cụm mây rải lưới so le, chừa chỗ đã mở.
// Xa chỗ đã mở thì mây đặc kín, nên chỉ rải cụm ở mép, phần còn lại tô thẳng.
const MAY = { cach: 34, lech: 7, chua: 50, vien: 3, mep: 26, nha: [341, 760, 75] };
const O_MO = 6; // u, gom các ô đã mở thành điểm thưa để đo khoảng cách
const GIAY_SUONG = 0.5;

function tamSuong(trang, k, chuyen) {
  const su = trang.suong;
  const cu = trang.tamSuong;
  const gio = performance.now() / 1000;
  if (cu?.su === su && (cu.lan === su.lan || gio - cu.luc < GIAY_SUONG)) return cu.canvas;
  const [nen, cum, mep] = ['dau:suong-nen', 'dau:suong-cum', 'dau:suong-mep'].map(anhMan);
  if (!nen || !cum || !mep) return null;
  // Điểm đã mở, px trong khung. Station Ember luôn có một vòng trống.
  const mo = [[...MAY.nha]];
  const co = new Set();
  for (let n = 0; n < su.da.length; n++) {
    if (!su.da[n] && !su.cu?.[n]) continue;
    const [i, j] = [Math.floor((n % su.nx) / O_MO), Math.floor(Math.floor(n / su.nx) / O_MO)];
    if (co.has(j * 10000 + i)) continue;
    co.add(j * 10000 + i);
    const p = chuyen(su.minX + (i + 0.5) * O_MO, su.minZ + (j + 0.5) * O_MO);
    mo.push([p.x - k.x, p.y - k.y, 0]);
  }
  const r = createRng(hashSeed(56, 'suong'));
  const cumMep = [];
  for (let y = -MAY.cach, hang = 0; y < k.h + 80; y += MAY.cach * 0.87, hang++) {
    for (let x = -MAY.cach + (hang % 2) * MAY.cach / 2; x < k.w + 80; x += MAY.cach) {
      const [px, py, goc] = [x + (r() - 0.5) * 2 * MAY.lech, y + (r() - 0.5) * 2 * MAY.lech, r() * Math.PI * 2];
      let gan = null;
      for (const m of mo) { const d = Math.hypot(px - m[0], py - m[1]) - m[2]; if (!gan || d < gan.d) gan = { d, m }; }
      if (gan.d > MAY.chua && gan.d < MAY.chua + 110) cumMep.push({ px, py, goc, ...gan });
    }
  }
  const lop = (bot, to) => {
    const canvas = trang.canvasMoi(k.w, k.h);
    const c = canvas.getContext('2d');
    c.fillRect(0, 0, k.w, k.h);
    c.globalCompositeOperation = 'destination-out';
    for (const [x, y, rong] of mo) { c.beginPath(); c.arc(x, y, rong + MAY.chua + 56, 0, Math.PI * 2); c.fill(); }
    c.globalCompositeOperation = 'source-over';
    const co2 = cum.width / 2 - bot;
    for (const q of cumMep) { c.save(); c.translate(q.px, q.py); c.rotate(q.goc); c.drawImage(cum, -co2, -co2, co2 * 2, co2 * 2); c.restore(); }
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = to(c);
    c.fillRect(0, 0, k.w, k.h);
    return canvas;
  };
  const canvas = lop(0, () => MAU_CANVAS.muc);
  const c = canvas.getContext('2d');
  c.globalCompositeOperation = 'source-over';
  c.drawImage(lop(MAY.vien, (g) => g.createPattern(nen, 'repeat')), 0, 0);
  c.globalAlpha = 0.55;
  for (const q of cumMep) {
    if (q.d > MAY.chua + MAY.mep) continue;
    c.save(); c.translate(q.px, q.py); c.rotate(Math.atan2(q.m[1] - q.py, q.m[0] - q.px)); c.drawImage(mep, -28, -28, 56, 56); c.restore();
  }
  trang.tamSuong = { su, lan: su.lan, luc: gio, canvas };
  return canvas;
}

// Tranh map làm nền Minimap, đặt đúng chỗ người đang đứng, rồi phủ chỗ chưa tới (D-EXP-49).
function nenMinimap(g, trang, k, tam, tranh, goc, ex, ez) {
  const K = KHUNG_TRANH;
  const r = k.tiLe[0] / K.tiLe[0];
  const px = K.w / 2 + (tam.x - tam.z - (K.tam.x - K.tam.z)) * K.tiLe[0];
  const py = K.h / 2 - (tam.x + tam.z - (K.tam.x + K.tam.z)) * K.tiLe[1];
  g.drawImage(tranh, k.x + k.w / 2 - px * r, k.y + k.h / 2 - py * r, K.w * r, K.h * r);
  const canvas = (trang.suongNho ??= trang.canvasMoi(k.w, k.h));
  const c = canvas.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'copy';
  c.fillStyle = MAU_CANVAS.suong;
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.globalCompositeOperation = 'destination-out';
  c.setTransform(ex.x, ex.y, ez.x, ez.y, goc.x - k.x, goc.y - k.y);
  c.drawImage(trang.daMo, 0, 0);
  return canvas;
}

const dat = (g, khoa, p, co, goc = 0) => {
  const h = anhMan(khoa);
  if (!h) return false;
  g.save(); g.translate(p.x, p.y); g.rotate(goc); g.drawImage(h, -co / 2, -co / 2, co, co); g.restore();
  return true;
};

// p: mức phóng của World Map. Hình map phóng theo, dấu và chữ giữ nguyên cỡ.
function veBanDo(g, ctx, trang, id, tam, p = TRON_MAP) {
  const k = khungBanDo(ctx, id);
  const tiLe = k.tiLe.map((v) => v * p.ti);
  const tamX = k.x + k.w / 2;
  const tamY = k.y + k.h / 2;
  const yaw = ctx.camera?.yawDeg ?? 45;
  const chuaPhong = (x, z) => {
    const d = xoayBanDo(x - tam.x, z - tam.z, k.tiLe, yaw);
    return { x: tamX + d.x, y: tamY + d.y };
  };
  const chuyen = (x, z) => {
    const d = chuaPhong(x, z);
    return { x: k.x + p.x + (d.x - k.x) * p.ti, y: k.y + p.y + (d.y - k.y) * p.ti };
  };
  const phu = (anh) => g.drawImage(anh, k.x + p.x, k.y + p.y, k.w * p.ti, k.h * p.ti);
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
  const nen = ctx.map.rim?.vien && yaw === 45 && trang.daMo ? anhMan('map:nen') : null;
  if (nen && id === 'world_map') phu(nen);
  else if (id === 'world_map' && ctx.map.rim?.vien) {
    duong(g, ctx.map.rim.vien.map(([x, z]) => chuyen(x, z)), true);
    g.fillStyle = MAU.panel;
    g.fill();
  }
  // Ảnh trong không gian map (chỗ đã mở, rồi vật cản đã mở), vẽ bằng phép chiếu của bản đồ.
  const su = trang.suong;
  const goc = chuyen(su.minX, su.minZ);
  const ex = xoayBanDo(1, 0, tiLe, yaw);
  const ez = xoayBanDo(0, 1, tiLe, yaw);
  const phuNho = nen && id === 'minimap' ? nenMinimap(g, trang, k, tam, nen, goc, ex, ez) : null;
  g.imageSmoothingEnabled = false;
  // World Map trên tranh không cần lớp chỗ đã mở: hai mức nhìn nằm trong lớp sương.
  for (const [anh, doPhanGiai] of [[nen && id === 'world_map' ? null : trang.anh, 1], [trang.anhVat[id]?.canvas, trang.doPhanGiai]]) {
    if (!anh) continue;
    g.save();
    g.transform(ex.x / doPhanGiai, ex.y / doPhanGiai, ez.x / doPhanGiai, ez.y / doPhanGiai, goc.x, goc.y);
    if (nen) g.globalAlpha = 0.45; // trên tranh thì vật cản đã thấy chỉ phủ nhạt
    g.drawImage(anh, 0, 0);
    g.restore();
  }
  g.imageSmoothingEnabled = true;
  const suong = phuNho ?? (nen ? tamSuong(trang, k, chuaPhong) : null);
  if (suong) phu(suong);
  if (id === 'world_map' && trang.dangDich?.()) { // cheat dịch chuyển: vật cản lớn hiện mờ cả chỗ chưa mở, để biết mà chọn
    g.save();
    g.transform(ex.x, ex.y, ez.x, ez.y, goc.x, goc.y);
    g.globalAlpha = 0.45;
    g.fillStyle = mauBanDo(ctx, 'Obstacle');
    for (const v of vatBanDo(ctx.map, k.coNhoNhat)) {
      g.save();
      g.translate(v.x - su.minX, v.z - su.minZ);
      g.beginPath();
      if (v.shape === 'circle') g.arc(0, 0, v.r, 0, Math.PI * 2);
      else { g.rotate(((v.rotDeg ?? 0) * Math.PI) / 180); g.rect(-v.w / 2, -v.d / 2, v.w, v.d); }
      g.fill();
      g.restore();
    }
    g.restore();
  }
  const vat = vatTrenBanDo(ctx, su.thay);
  for (const v of vat) {
    const mau = mauBanDo(ctx, v.loai);
    if (v.loai === 'RecoveryCorridor') {
      duong(g, khung(v), true);
      g.globalAlpha = 0.55;
      g.fillStyle = mau;
      g.fill();
      g.globalAlpha = 1;
    } else if (v.loai === 'ZoneBounds') {
      // Rìa cũ: chỉ World Map. Rìa mở: thêm Minimap, không kèm tên, cạnh đông (Rạn vụn, vật rắn) vẽ liền.
      if (nen && id === 'world_map' && v.vien) {
        // Nét đứt mờ trên sương, để biết còn bao nhiêu chỗ chưa tới.
        g.globalAlpha = 0.45;
        g.strokeStyle = mau;
        g.lineWidth = 2.5;
        g.setLineDash([12, 9]);
        duong(g, v.vien.map(([x, z]) => chuyen(x, z)), true);
        g.stroke();
        g.setLineDash([]);
        g.globalAlpha = 1;
      }
      if (nen || (id !== 'world_map' && !v.dut)) continue;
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
      if (id !== 'world_map' || nen) continue; // trên tranh thì veNhan lo
      const t = chuyen(v.x, v.z);
      chu(g, v.ten, t.x, t.y, { co: 24, dam: 700, canh: 'center' });
    } else if (v.so) {
      if (id === 'minimap' && v.loai !== 'PocketOpen') continue; // ngách đóng không lên Minimap
      const t = chuyen(v.x, v.z);
      if (dat(g, `dau:map-ngach-${v.so}${v.loai === 'PocketOpen' ? '' : '-dong'}`, t, id === 'minimap' ? 28 : 40)) continue;
      g.fillStyle = mau;
      g.beginPath(); g.arc(t.x, t.y, 8, 0, Math.PI * 2); g.fill();
    } else if (v.loai === 'Passage' || v.loai === 'Landmark') {
      if (id !== 'world_map') continue;
      const t = chuyen(v.x, v.z);
      g.fillStyle = mau;
      g.beginPath(); g.arc(t.x, t.y, 5, 0, Math.PI * 2); g.fill();
    } else if (v.loai === 'EmberMooring') {
      // Có hình thì dấu nhà ở đúng Station Ember, không thì mỏ neo ở Ember Mooring.
      if (nen && dat(g, 'dau:map-nha', chuyen(ctx.map.spawn?.x ?? 0, ctx.map.spawn?.z ?? 36), id === 'minimap' ? 36 : 48)) continue;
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
      if (dat(g, 'dau:map-cua', t, id === 'minimap' ? 36 : 48)) continue;
      g.fillStyle = mau;
      g.fillRect(t.x - 6, t.y - 6, 12, 12);
    } else if (v.loai === 'Container' || v.loai === 'Node') {
      const t = chuyen(v.x, v.z);
      g.fillStyle = v.loai === 'Container' ? MAU.kgCamSang : MAU.kgTuiSang;
      if (v.loai === 'Container') g.fillRect(t.x - 4, t.y - 4, 8, 8);
      else {
        g.beginPath(); g.arc(t.x, t.y, 4, 0, Math.PI * 2); g.fill();
      }
    } else if (v.loai === 'RecallBeacon') {
      const t = chuyen(v.x, v.z);
      if (dat(g, v.bat === false ? 'dau:map-beacon-tat' : 'dau:map-beacon-bat', t, id === 'minimap' ? 40 : 56)) continue;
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
      const coMinh = id === 'minimap' ? 44 : 64;
      if (dat(g, `dau:map-minh-${nhanVat()}`, t, coMinh) && dat(g, 'dau:map-huong', t, coMinh, goc + Math.PI / 2)) continue;
      const diem = (r, lech) => ({ x: t.x + r * Math.cos(goc + lech), y: t.y + r * Math.sin(goc + lech) });
      g.fillStyle = mau;
      duong(g, [diem(11, 0), diem(8, 2.5), diem(2, Math.PI), diem(8, -2.5)], true);
      g.fill();
    }
  }
  if (nen && id === 'world_map') veNhan(g, ctx, trang, k, chuyen, vat);
  g.restore();
  return k;
}

const CO_DAU = { Player: 60, CinderEntrance: 48, EmberMooring: 48, RecallBeacon: 56, PocketOpen: 40, PocketClosed: 40, Passage: 12, Landmark: 12 };

// Tên địa danh trên tranh map. Câu tả chỉ ở vùng đang đứng và chỗ đang trỏ hay chọn (ux-tung-man.md U1.5). Nhãn tránh dấu và tránh nhau.
function veNhan(g, ctx, trang, k, chuyen, vat) {
  // Phóng lên thì chỗ ngoài khung thôi hiện tên.
  const ds = diaDanhDaBiet(ctx, trang.suong).map((v) => ({ ...v, t: chuyen(v.x, v.z) }))
    .filter(({ t }) => t.x >= k.x && t.x <= k.x + k.w && t.y >= k.y && t.y <= k.y + k.h);
  const c = trang.chuotMap;
  const tro = c && ds.map((v) => ({ v, d: Math.hypot(v.t.x - c.x, v.t.y - c.y) })).filter((o) => o.d < 44).sort((a, b) => a.d - b.d)[0]?.v;
  const chon = tro ?? ds.find((v) => v.ten === trang.chonMap);
  const { x, z } = ctx.player;
  const nay = cacVung().find((o) => o.vong.some((vong) => trongVien(vong, x, z)))?.ten;
  const hang = (v) => (v === chon ? 0 : v.ten === nay ? 1 : ['AreaLabel', 'Landmark', 'Passage'].indexOf(v.loai) + 2);
  const nhan = ds.filter((v) => !v.so || v === chon).sort((a, b) => hang(a) - hang(b)).map((v) => {
    const chinh = v.loai === 'AreaLabel' || v === chon;
    const co = chinh ? 24 : 20;
    const dong = v === chon || v.ten === nay ? xuongDong(v.chuThich, 22) : [];
    g.font = CHU(co, 700);
    const ten = g.measureText(v.ten).width;
    g.font = CHU(20);
    return { ...v, co, dong, ten: v.ten, x: v.t.x, y: v.t.y, w: Math.max(ten, ...dong.map((d) => g.measureText(d).width)), h: 28 + dong.length * 24, can: chinh, khe: v.loai === 'Passage' || v.loai === 'Landmark' ? 14 : 34 };
  });
  const chan = vat.filter((v) => CO_DAU[v.loai]).map((v) => {
    const goc = v.loai === 'EmberMooring' ? { x: ctx.map.spawn?.x ?? 0, z: ctx.map.spawn?.z ?? 36 } : v;
    return { ...chuyen(goc.x, goc.z), w: CO_DAU[v.loai], h: CO_DAU[v.loai] };
  });
  xepNhan(nhan, chan, k).forEach((o, i) => {
    if (!o) return;
    const n = nhan[i];
    const y = o.y - n.h / 2 + 14;
    chu(g, n.ten, o.x, y, { co: n.co, dam: 700, canh: 'center', ...(n.loai !== 'AreaLabel' && { mau: mauBanDo(ctx, n.loai) }) });
    n.dong.forEach((d, j) => chu(g, d, o.x, y + 25 + j * 24, { co: 20, canh: 'center', mau: MAU.chuPhu }));
  });
  if (!chon) return;
  g.strokeStyle = MAU.amber;
  g.lineWidth = 3;
  g.beginPath(); g.arc(chon.t.x, chon.t.y, chon.so ? 26 : 14, 0, Math.PI * 2); g.stroke();
}

export function veMinimap(g, ctx, trang) {
  veBanDo(g, ctx, trang, 'minimap', ctx.player);
}

export function veWorldMap(g, ctx, trang) {
  const tam = tamWorldMap(ctx, trang.suong);
  const p = phongNay(trang.phongMap?.[khoaPhong(ctx.map)], performance.now() / 1000);
  veBanDo(g, ctx, trang, 'world_map', tam, p);
  if (!trang.ghim || !trang.dangDich?.()) return;
  // Ghim chỗ định dịch tới (GD-171): đầu nhọn đặt đúng điểm đã chọn.
  const k = khungBanDo(ctx, 'world_map');
  const d = xoayBanDo(trang.ghim.x - tam.x, trang.ghim.z - tam.z, k.tiLe, ctx.camera?.yawDeg ?? 45);
  const [x, y] = [k.x + p.x + (k.w / 2 + d.x) * p.ti, k.y + p.y + (k.h / 2 + d.y) * p.ti];
  g.save();
  g.fillStyle = MAU.amber;
  g.strokeStyle = MAU_CANVAS.muc;
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(x, y);
  g.arc(x, y - 30, 14, Math.PI * 0.75, Math.PI * 0.25);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
}

// Chữ HUD là DOM (src/ui/hud.mjs). Lời nhắc và vòng giữ cạnh người do src/render/nhac.mjs vẽ.
export function veHud(g, ctx, trang, giay) {
  capNhatHud(ctx, trang, giay);
}
