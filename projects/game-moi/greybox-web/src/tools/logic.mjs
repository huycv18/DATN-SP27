// Phần tính của HUD và bản đồ. Không đụng DOM, để test được.
// LOCKED (D-EXP-49, D-EXP-05): bản đồ không hiện node, Driftlife, đường đi; không chỗ nào hiện "Oxy cần để về".
// Bản đồ chỉ vẽ từ vatTrenBanDo(), HUD chỉ vẽ từ moHinhHud(): muốn thêm thứ gì lên màn thì phải qua hai hàm này.

import { giamChuyenDong, mayManCham } from '../data/cai-dat.mjs';
import { SCREEN_W, le } from '../core/camera.mjs';
import { TEN_PHA, TRANG_BI } from '../game/index.mjs';
import { mucTieu } from '../game/muc-tieu.mjs';
import { khungVien } from '../map/vien.mjs';

// Vùng bản đồ phủ: từ Corridor tới hết Shatterline, theo MapBounds.
export const bienBanDo = (B) => ({ minX: B.RecoveryCorridor.Min[0], maxX: B.Shatterline.Max[0], minZ: B.PlayArea.Min[1], maxZ: B.PlayArea.Max[1] });

// Vùng sương và ảnh bản đồ của cảnh đang đứng. Có rìa mở thì phủ cả chỗ bay được ra ngoài.
export const CALM_TOI_DA = 20; // đầu trên của thanh kéo F8: sương phủ sẵn tới đó, kéo giữa chuyến không hở
export function bienSuong(ctx) {
  const b = bienCanh(ctx);
  const o = ctx.data.MapBounds.OpenRim;
  if (!o || trongCinder(ctx.map)) return b;
  const ra = Math.max(CALM_TOI_DA, o.CalmWidth ?? 0) + o.HardLimitDistance;
  if (ctx.map?.rim?.vien) return { minX: b.minX - ra, maxX: b.maxX + ra, minZ: b.minZ - ra, maxZ: b.maxZ + ra };
  return {
    minX: Math.min(b.minX, o.BaseArea.Min[0] - ra), maxX: Math.max(b.maxX, o.Shatterline.Max[0]),
    minZ: Math.min(o.BaseArea.Min[1] - ra, o.Shatterline.Min[1]), maxZ: Math.max(o.BaseArea.Max[1] + ra, o.Shatterline.Max[1]),
  };
}

// Sương mù bản đồ: lưới ô 1 u.
export function taoSuong(bounds) {
  const nx = Math.ceil(bounds.maxX - bounds.minX);
  const nz = Math.ceil(bounds.maxZ - bounds.minZ);
  return { minX: bounds.minX, minZ: bounds.minZ, nx, nz, da: new Uint8Array(nx * nz) };
}

// Mở các ô có tâm trong bán kính r. Trả về chỉ số các ô mới mở, để chỉ vẽ lại phần đó.
export function moSuong(s, x, z, r) {
  const moi = [];
  for (let j = Math.max(0, Math.floor(z - r - s.minZ)); j <= Math.min(s.nz - 1, Math.floor(z + r - s.minZ)); j++) {
    for (let i = Math.max(0, Math.floor(x - r - s.minX)); i <= Math.min(s.nx - 1, Math.floor(x + r - s.minX)); i++) {
      const k = j * s.nx + i;
      if (!s.da[k] && (s.minX + i + 0.5 - x) ** 2 + (s.minZ + j + 0.5 - z) ** 2 <= r * r) { s.da[k] = 1; moi.push(k); }
    }
  }
  return moi;
}

// Phần đã mở giữ qua chuyến, nằm trong ván lưu (GD-158). Ô 2 u theo bit: ô 1 u thì map ngoài hơn 30 KB.
export function nenSuong({ minX, minZ, nx, nz, da, cu }) {
  const w = Math.ceil(nx / 2);
  const h = Math.ceil(nz / 2);
  const bit = new Uint8Array(Math.ceil((w * h) / 8));
  for (let n = 0; n < da.length; n++) {
    if (!da[n] && !cu?.[n]) continue;
    const k = Math.floor(Math.floor(n / nx) / 2) * w + Math.floor((n % nx) / 2);
    bit[k >> 3] |= 1 << (k & 7);
  }
  return { x: minX, z: minZ, w, h, b: btoa(String.fromCharCode(...bit)) };
}

/** Các ô 1 u của lưới s đã mở ở chuyến trước. Dữ liệu thiếu hay hỏng thì coi như chưa mở gì. Ghép theo tọa độ, lưới đổi cỡ vẫn đúng chỗ. */
export function giaiSuong(luu, s) {
  const ra = new Uint8Array(s.nx * s.nz);
  const { x, z, w, h, b } = luu ?? {};
  if (!Number.isFinite(x) || !Number.isFinite(z) || !(Number.isInteger(w) && Number.isInteger(h) && w > 0 && h > 0 && w * h <= 1e6) || typeof b !== 'string') return ra;
  let bit;
  try { bit = atob(b); } catch { return ra; }
  if (bit.length !== Math.ceil((w * h) / 8)) return ra;
  for (let k = 0; k < w * h; k++) {
    if (!(bit.charCodeAt(k >> 3) & (1 << (k & 7)))) continue;
    const [i0, j0] = [Math.floor(x + (k % w) * 2 + 0.5 - s.minX), Math.floor(z + Math.floor(k / w) * 2 + 0.5 - s.minZ)];
    for (let j = Math.max(0, j0); j < Math.min(s.nz, j0 + 2); j++) for (let i = Math.max(0, i0); i < Math.min(s.nx, i0 + 2); i++) ra[j * s.nx + i] = 1;
  }
  return ra;
}

export function daMo(s, x, z) {
  const i = Math.floor(x - s.minX);
  const j = Math.floor(z - s.minZ);
  return i >= 0 && j >= 0 && i < s.nx && j < s.nz && s.da[j * s.nx + i] === 1;
}

export const trongCinder = (map) => map?.scene === 'cinder';

// Vùng bản đồ của cảnh đang đứng. Cinder chừa 1 u để vách ngoài không bị cắt.
export function bienCanh(ctx) {
  if (!trongCinder(ctx.map)) return ctx.map?.rim?.vien ? khungVien(ctx.map.rim.vien) : bienBanDo(ctx.data.MapBounds);
  const b = ctx.map.bounds;
  return { minX: b.minX - 1, maxX: b.maxX + 1, minZ: b.minZ - 1, maxZ: b.maxZ + 1 };
}

// Vật cản được vẽ: cạnh dài nhất hoặc đường kính từ minSize trở lên. Tường tàng hình không vẽ.
// Vách Cinder vẽ hết: mẩu vách 2 u mà bỏ thì bản đồ hở ra như có lối đi.
export const vatCanLon = (solids, minSize) =>
  solids.filter((v) => v.kind !== 'Invisible' && (v.kind === 'CinderWall' || (v.shape === 'circle' ? v.r * 2 : Math.max(v.w, v.d)) >= minSize));

// Vật cản và cửa đang đóng của cảnh đang đứng.
/** Vật cản nằm trong từng ô 1 u của lưới sương: mã ô -> các vật có khung bao chạm ô đó. su: { minX, minZ, nx, nz }. */
export function oCuaVat(ds, su) {
  const ra = new Map();
  for (const v of ds) {
    const nua = v.shape === 'circle' ? v.r : Math.hypot(v.w, v.d) / 2;
    const [i0, i1, j0, j1] = [v.x - nua - su.minX, v.x + nua - su.minX, v.z - nua - su.minZ, v.z + nua - su.minZ].map(Math.floor);
    for (let j = Math.max(0, j0); j <= Math.min(su.nz - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(su.nx - 1, i1); i++) {
      const k = j * su.nx + i;
      if (!ra.has(k)) ra.set(k, []);
      ra.get(k).push(v);
    }
  }
  return ra;
}
export const vatBanDo = (map, minSize) => [...vatCanLon(map.solids, minSize), ...(map.doors ?? []).filter((d) => !d.open)];

// Địa chỉ ?map=fallback, ?map=cinder, ?map=seed:7. Sai dạng thì null. Không liên quan tới ?seed= của ctx.rng.
export function docMapChon(search) {
  const v = new URLSearchParams(search).get('map');
  if (v === 'fallback' || v === 'cinder') return { layout: v, seed: null };
  const m = /^seed:(\d{1,10})$/.exec(v ?? '');
  return m && Number(m[1]) <= 0xffffffff ? { layout: 'seed', seed: Number(m[1]) } : null;
}

// Cửa mở bằng phím thử (1, 2, 3). Chỉ trong Cinder, cửa còn đóng.
export const cuaTheoPhim = (map, so) =>
  (trongCinder(map) ? (map.doors ?? []).find((d) => String(d.testKey) === String(so) && !d.open) ?? null : null);

// Khoảng cách từ điểm tới mép hộp đã xoay.
function cachHop(v, x, z) {
  const a = ((v.rotDeg ?? 0) * Math.PI) / 180;
  const dx = x - v.x;
  const dz = z - v.z;
  const lx = dx * Math.cos(a) + dz * Math.sin(a);
  const lz = -dx * Math.sin(a) + dz * Math.cos(a);
  return Math.hypot(Math.max(0, Math.abs(lx) - v.w / 2), Math.max(0, Math.abs(lz) - v.d / 2));
}

// Chỗ và cỡ khung bản đồ trên màn 1920 x 1080, theo bảng MapDisplay. id: 'minimap' hay 'world_map'.
// World Map: mép trái theo ux-ui.md 2.14 UI-33 (x 12%) để chú giải nằm ngoài khung bên phải. Cỡ vẫn theo
// UI-33 (ux-ui.md 2.14): khung x 12-79, y 14-97, giữ 900 px vì cả bản đồ cần 886. Đỉnh nằm dưới thẻ Oxy.
const WORLD_MAP_X = 230;
const WORLD_MAP_Y = 151;

// World Map của map có hình dáng nằm trên tranh map của Art, nên chỗ, cỡ và phép chiếu lấy đúng theo tranh
// (anh/ui/tranh/map-vung.json: man và u_sang_px, tranh lớn gấp đôi). Test so hai bên.
export const KHUNG_TRANH = { x: 58, y: 112, w: 1464, h: 910, tiLe: [1.555635, 1.1], tam: { x: 240, z: 47.5 } };

export function khungBanDo(ctx, id) {
  const d = ctx.data.MapDisplay.find((m) => m.MapDisplayID === id);
  const [w, h] = d.PanelSize;
  const giua = d.Anchor !== 'TopRight';
  // Đang đánh Scrapmaw thì Minimap còn nửa cỡ, để không che neo và dây điện (Art 2026-12-24).
  if (id === 'minimap' && ['p1', 'transition', 'p2'].includes(ctx.boss?.state)) return { ...khungBanDo({ ...ctx, boss: null }, id), x: SCREEN_W - d.Margin[0] - w / 2, w: w / 2, h: h / 2, tiLe: d.PixelPerU.map((v) => v / 2) };
  return {
    x: giua ? (SCREEN_W - w) / 2 : SCREEN_W - d.Margin[0] - w,
    y: giua ? (1080 - h) / 2 : d.Margin[1],
    w, h, tiLe: d.PixelPerU,
    doDuc: ctx.params[`MapDisplay.${id}.BackgroundOpacity`],
    coNhoNhat: ctx.params[`MapDisplay.${id}.MinObstacleSize`],
    ...(id === 'world_map' && { x: WORLD_MAP_X, y: WORLD_MAP_Y }),
    ...(id === 'world_map' && ctx.map?.rim?.vien && khungTranh()),
  };
}

// Màn chạm: tranh to hết chiều cao màn, chừa cột Oxy và nút bên phải (GD-158).
function khungTranh() {
  if (!mayManCham()) return { ...KHUNG_TRANH, x: KHUNG_TRANH.x + le() };
  const cho = le() + 1514; // từ mép trái màn (chừa 16 px) tới cột Oxy ở 1546 của khung giữa
  const f = Math.min(1064 / KHUNG_TRANH.h, cho / KHUNG_TRANH.w);
  const [w, h] = [KHUNG_TRANH.w * f, KHUNG_TRANH.h * f];
  return { x: 16 + (cho - w) / 2, y: (1080 - h) / 2, w, h, tiLe: KHUNG_TRANH.tiLe.map((v) => v * f), tam: KHUNG_TRANH.tam };
}

/** Tâm của World Map, u. Map có hình thì theo tranh của Art, không thì giữa vùng sương. */
export const tamWorldMap = (ctx, su) => (ctx.map?.rim?.vien && KHUNG_TRANH.tam) || (su.tam ?? { x: su.minX + su.rongU / 2, z: su.minZ + su.sauU / 2 });

// Phóng World Map (GD-124). Mức phóng { ti, x, y }: ti lần, x y là góc trên trái của cả bản đồ so với góc khung, px.
export const TRON_MAP = { ti: 1, x: 0, y: 0 };
const PHONG_TOI_DA = 4;
const GIAY_PHONG = 0.15;
/** Không để hở mép map trong khung. */
export const giuTrongMap = ({ ti, x, y }, k) => ({ ti, x: Math.min(0, Math.max(k.w * (1 - ti), x)), y: Math.min(0, Math.max(k.h * (1 - ti), y)) });
/** Phóng thêm lan lần quanh điểm (cx, cy) trên màn, không có thì quanh giữa khung. */
export function phongQuanh(p, k, lan, cx = k.x + k.w / 2, cy = k.y + k.h / 2) {
  const ti = Math.max(1, Math.min(PHONG_TOI_DA, p.ti * lan));
  const [dx, dy, r] = [cx - k.x, cy - k.y, ti / p.ti];
  return giuTrongMap({ ti, x: dx - (dx - p.x) * r, y: dy - (dy - p.y) * r }, k);
}
/** Một ngón kéo, hai ngón vừa chụm vừa dời (GD-158). truoc, sau: điểm màn của cùng một hay hai ngón. */
export function phongNgon(p, k, truoc, sau) {
  const giua = (d) => ({ x: (d[0].x + d.at(-1).x) / 2, y: (d[0].y + d.at(-1).y) / 2 });
  const cach = (d) => Math.hypot(d[0].x - d.at(-1).x, d[0].y - d.at(-1).y);
  const [a, b] = [giua(truoc), giua(sau)];
  return phongQuanh({ ti: p.ti, x: p.x + b.x - a.x, y: p.y + b.y - a.y }, k, truoc.length > 1 && cach(truoc) > 0 ? cach(sau) / cach(truoc) : 1, b.x, b.y);
}
/** Điểm màn (sx, sy) trên World Map đang phóng p, đổi về tọa độ map. Ngược của phép vẽ ở tools/ve.mjs. */
export function diemTuBanDo(ctx, su, p, sx, sy) {
  const k = khungBanDo(ctx, 'world_map');
  const tam = tamWorldMap(ctx, su);
  const [X, Y] = [(sx - k.x - p.x) / p.ti - k.w / 2, (sy - k.y - p.y) / p.ti - k.h / 2];
  const [a, b] = [xoayBanDo(1, 0, k.tiLe, ctx.camera?.yawDeg ?? 45), xoayBanDo(0, 1, k.tiLe, ctx.camera?.yawDeg ?? 45)];
  const det = a.x * b.y - b.x * a.y;
  return { x: tam.x + (X * b.y - Y * b.x) / det, z: tam.z + (Y * a.x - X * a.y) / det };
}
/** Chỗ nhớ mức phóng: ngoài trời và Cinder nhớ riêng. */
export const khoaPhong = (map) => (trongCinder(map) ? 'cinder' : 'ngoai');
/** Mức phóng đang thấy, đổi êm từ o.tu sang o.dich. */
export function phongNay(o, giay) {
  if (!o) return TRON_MAP;
  const u = 1 - (1 - Math.max(0, Math.min(1, (giay - o.luc) / GIAY_PHONG))) ** 2;
  const tron = (f) => o.tu[f] + (o.dich[f] - o.tu[f]) * u;
  return { ti: tron('ti'), x: tron('x'), y: tron('y') };
}

export const mauBanDo = (ctx, id) => ctx.data.MapDisplayElement.find((e) => e.MapDisplayElementID === id)?.Color ?? '#FFFFFF';

const cachDoan = (p, [[ax, az], [bx, bz] = [ax, az]]) => {
  const [dx, dz] = [bx - ax, bz - az];
  const t = Math.max(0, Math.min(1, ((p.x - ax) * dx + (p.z - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(p.x - ax - dx * t, p.z - az - dz * t);
};

/** Địa danh vừa tới gần mà chưa biết. giu: nhớ qua các chuyến (Keep World), không thì hết chuyến là quên. */
export function diaDanhMoi(ctx, thay) {
  const { map, player: p } = ctx;
  if (!map || trongCinder(map)) return [];
  const r = ctx.data.MapPlace?.find((v) => v.MapPlaceID === 'POCKET-MOUTH')?.DiscoveryRadius ?? 0;
  return [
    ...(map.pockets ?? []).filter((v) => !thay.has(v.id) && v.mouths.some((m) => Math.hypot(m.x - p.x, m.z - p.z) <= r)).map((v) => ({ id: v.id, giu: false })),
    ...(map.places ?? []).filter((v) => !thay.has(v.id) && cachDoan(p, v.path) <= v.r).map((v) => ({ id: v.id, giu: true })),
  ];
}

/** Địa danh có tên trên World Map, từ tây sang đông: vùng đã vào, hẻm, cụm mốc và ngách đã biết. */
export const diaDanhDaBiet = (ctx, su) => vatTrenBanDo(ctx, su?.thay)
  .filter((v) => v.ten && v.loai !== 'ZoneBounds' && (v.loai !== 'AreaLabel' || su?.tenVung?.has(v.ten)))
  .sort((a, b) => a.x - b.x);

/** Xếp nhãn không đè nhau. nhan: [{ x, y, w, h, can }] theo thứ tự ưu tiên, x y là chỗ của địa danh. chan: ô đã có hình.
 *  Trả tâm của từng nhãn, null khi hết chỗ. khe: cách dấu bao xa. can: buộc phải hiện, hết chỗ thì về đúng chỗ của nó. */
export function xepNhan(nhan, chan, k) {
  const da = [...chan];
  const de = (a, b) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 6 && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + 4;
  return nhan.map((n) => {
    const [dx, dy] = [n.w / 2 + (n.khe ?? 34), n.h / 2 + (n.khe ?? 34)];
    const cho = [[0, 0], [0, -dy], [0, dy], [dx, 0], [-dx, 0], [dx, -dy], [-dx, -dy], [dx, dy], [-dx, dy], [0, -dy * 1.8], [0, dy * 1.8]]
      .map(([x, y]) => ({ x: n.x + x, y: n.y + y, w: n.w, h: n.h }))
      .find((o) => o.x - o.w / 2 > k.x + 8 && o.x + o.w / 2 < k.x + k.w - 8 && o.y - o.h / 2 > k.y + 8 && o.y + o.h / 2 < k.y + k.h - 8 && !da.some((d) => de(o, d)));
    const o = cho ?? (n.can ? { x: n.x, y: n.y, w: n.w, h: n.h } : null);
    if (o) da.push(o);
    return o && { x: o.x, y: o.y };
  });
}

// Mọi thứ được phép vẽ lên World Map và Minimap, ngoài vật cản đã mở sương. Tên loại theo MapDisplayElement.
// thay: mã địa danh đã phát hiện.
export function vatTrenBanDo(ctx, thay = new Set()) {
  const map = ctx.map;
  if (!map) return [];
  const ra = [];
  // Trong Cinder chỉ còn người chơi và Beacon đã phát hiện, ngoài vách và cửa.
  if (!trongCinder(map)) {
    if (map.corridor) ra.push({ loai: 'RecoveryCorridor', ...map.corridor });
    // Rìa mở: viền theo vùng gốc của dòng đẩy, vẽ nét đứt để không đọc thành tường.
    const mo = map.rim?.mode === 'open';
    const choi = ctx.data.MapBounds.PlayArea;
    const vien = mo ? map.rim.edge ?? map.rim.base : { minX: choi.Min[0], maxX: choi.Max[0], minZ: choi.Min[1], maxZ: choi.Max[1] };
    ra.push({ loai: 'ZoneBounds', ten: 'Ember Anchorage', minX: vien.minX, maxX: vien.maxX, minZ: vien.minZ, maxZ: vien.maxZ, ...(mo && { dut: true }), ...(map.rim?.vien && { vien: map.rim.vien }) });
    for (const n of map.labels ?? []) ra.push({ loai: 'AreaLabel', ten: n.name, chuThich: n.note, x: n.x, z: n.z });
    for (const [id, loai] of [['LM-MOORING', 'EmberMooring'], ['LM-CINDER', 'CinderEntrance']]) {
      const l = map.landmarks?.find((v) => v.id === id);
      if (l) ra.push({ loai, x: l.x, z: l.z });
    }
    for (const n of map.places ?? []) {
      if (!thay.has(n.id)) continue;
      const cuoi = n.path.at(-1);
      ra.push({ loai: n.kind, ten: n.name, chuThich: n.note, x: (n.path[0][0] + cuoi[0]) / 2, z: (n.path[0][1] + cuoi[1]) / 2 });
    }
    (map.pockets ?? []).forEach((n, i) => {
      if (n.known || thay.has(n.id)) ra.push({ loai: n.open ? 'PocketOpen' : 'PocketClosed', ten: n.name, chuThich: n.note, so: i + 1, x: (n.rooms[0] ?? n.mouths[0]).x, z: (n.rooms[0] ?? n.mouths[0]).z });
    });
  }
  for (const n of map.nodes ?? []) {
    if (n.known && !n.done) ra.push({ loai: n.kind, id: n.id, x: n.x, z: n.z });
  }
  for (const b of map.beacons ?? []) if (b.known || ctx.trip?.beaconsFound?.includes(b.id)) ra.push({ loai: 'RecallBeacon', id: b.id, x: b.x, z: b.z, ...(b.active === false && { bat: false }) });
  if (ctx.player) ra.push({ loai: 'Player', x: ctx.player.x, z: ctx.player.z, faceX: ctx.player.faceX, faceZ: ctx.player.faceZ });
  return ra;
}

// Điểm trên bản đồ, cùng công thức chiếu với màn chơi: +X lên phải, +Z lên trái. tiLe = [px ngang, px dọc] mỗi u.
// a, b là px mỗi u ở góc 45. Camera xoay góc khác thì bản đồ xoay theo.
export function xoayBanDo(dx, dz, [a, b], yawDeg = 45) {
  if (yawDeg === 45) return { x: (dx - dz) * a, y: -(dx + dz) * b };
  const goc = (yawDeg * Math.PI) / 180;
  return { x: (dx * Math.cos(goc) - dz * Math.sin(goc)) * Math.SQRT2 * a, y: -(dx * Math.sin(goc) + dz * Math.cos(goc)) * Math.SQRT2 * b };
}

export function mucOxy(oxy, max, P) {
  const t = max > 0 ? oxy / max : 0;
  if (t <= P['OxyWarningProfile.EmergencyThreshold']) return 10;
  if (t <= P['OxyWarningProfile.CriticalThreshold']) return 25;
  if (t <= P['OxyWarningProfile.LowThreshold']) return 50;
  return 0;
}

// Độ sáng của nháy cảnh báo (0 đến 1). Thay cho tiếng: 50% một lần khi vừa chạm, 25% và 10% lặp.
export function doNhay(muc, giayTuLucCham, P) {
  if (!muc || giayTuLucCham < 0 || giamChuyenDong()) return 0; // giảm chuyển động: bỏ nháy, chữ cảnh báo vẫn hiện
  if (muc === 50) return giayTuLucCham < 0.6 ? 1 - giayTuLucCham / 0.6 : 0;
  const nhip = muc === 25 ? P['GreyboxRules.OxyCriticalBeepSeconds'] : P['GreyboxRules.OxyEmergencyBeepSeconds'];
  const pha = giayTuLucCham % nhip;
  return pha < 0.33 ? 1 - pha / 0.33 : 0;
}

export function chuNhac(prompt, ctx) {
  if (!prompt) return null;
  if (prompt.type === 'hand') return 'Giữ E  Bắt bằng tay';
  if (prompt.type === 'drop') return 'E  Nhặt';
  if (prompt.type === 'locked') return prompt.text ?? 'Chưa dùng được';
  if (prompt.type === 'return') return 'E  Về trạm';
  if (prompt.type === 'recall') return 'Giữ F  Gọi Recall Beacon';
  if (prompt.type === 'cache') return 'Giữ E  Lấy Oxy';
  if (prompt.type === 'full') return 'Đầy kg';
  if (prompt.type === 'portal') {
    const cong = ctx.map?.portals?.find((c) => c.id === prompt.targetId);
    if (!cong) return 'Giữ E  Qua cửa';
    if (cong.locked) return cong.lockedText ?? 'Cửa đang khóa';
    return cong.to === 'cinder' ? 'Giữ E  Vào Station Cinder' : 'Giữ E  Ra ngoài';
  }
  if (prompt.type === 'socket') return 'Giữ E  Kích nguồn';
  if (prompt.type === 'tow') return 'Giữ E  Móc dây kéo buồng';
  if (prompt.type === 'release') return 'E  Thả buồng';
  const node = ctx.map?.nodes?.find((n) => n.id === prompt.targetId);
  const giu = node ? ctx.params[`NodeInteraction.${node.contentId}.HoldSeconds`] ?? node.holdSeconds : 0;
  return giu > 0 ? 'Giữ E  Khai thác' : 'E  Nhặt';
}

const CHU_GIU = { recall: 'Đang gọi Beacon', bottle: 'Đang dùng bình Oxy', cache: 'Đang lấy Oxy', node: 'Đang khai thác', portal: 'Đang qua cửa', tow: 'Đang móc dây', socket: 'Đang kích nguồn', hand: 'Đang bắt bằng tay' };

// Chỗ không bấm được gì nhưng cần biết vì sao: Beacon chưa bật, cửa còn đóng.
function chuTat(ctx) {
  const { map, player: p } = ctx;
  const xa = ctx.params['ExtractionProfile.RecallCancelRange'];
  if ((map?.beacons ?? []).some((b) => b.active === false && Math.hypot(b.x - p.x, b.z - p.z) <= xa)) return 'Beacon chưa bật';
  const cua = (map?.doors ?? []).find((d) => !d.open && cachHop(d, p.x, p.z) <= 1.5);
  if (!cua) return null;
  if (cua.mo !== undefined) return null; // đang mở
  if (['p1', 'transition', 'p2'].includes(ctx.boss?.state)) return null; // đang đánh boss thì nhãn cửa đè lên con boss
  if (cua.socket && ctx.game) return 'Cửa khóa nguồn, kích ở trụ bên cạnh';
  return cua.testKey && !ctx.game ? `Cửa đóng (bản thử: phím ${cua.testKey})` : 'Cửa đóng';
}

const so = (v) => String(v).replace('.', ',');

// Trạng thái kéo buồng: dòng đang kéo, và số buồng đã đưa về (chỉ trong Cinder).
function dongBuong(ctx) {
  const tow = ctx.tow;
  const ra = [];
  if (tow?.attachedId) {
    ra.push(`Đang kéo buồng: tốc độ x${so(ctx.params['TowProfile.SoloSpeedMultiplier'])}, Oxy x${so(ctx.params['TowProfile.TowOxyMultiplier'])}, không Dash`);
  }
  if (trongCinder(ctx.map) && tow?.pods?.some((b) => !b.delivered)) ra.push(`Buồng đã về Bến kéo: ${tow.pods.filter((b) => b.delivered).length}/${tow.pods.length}`);
  return ra;
}

// Mọi thứ HUD của người chơi hiện ra. Không có quãng đường, hướng về hay thời gian còn lại.
export function moHinhHud(ctx) {
  const p = ctx.player;
  if (!p) return null;
  const st = ctx.trip?.state;
  return {
    oxy: Math.ceil(p.oxygen - 1e-9),
    oxyMax: Math.round(p.oxygenMax),
    muc: mucOxy(p.oxygen, p.oxygenMax, ctx.params),
    thieuDash: ctx.metrics?.dashThieu !== undefined && ctx.tick - ctx.metrics.dashThieu < 50, // 1 giây
    binh: p.bottles ?? 0,
    kg: ctx.trip?.cargoKg ?? 0,
    kgMax: ctx.params['CargoStats.CapacityKg'],
    nhac: chuNhac(p.prompt, ctx) ?? (p.hold ? null : chuTat(ctx)),
    buong: dongBuong(ctx),
    giu: p.hold ? { chu: CHU_GIU[p.hold.type] ?? p.hold.type, tienDo: p.hold.progress } : null,
    ketThuc: st === 'extracted' ? (ctx.trip.exitKind === 'beacon' ? 'Đã về bằng Recall Beacon' : 'Đã về trạm')
      : st === 'failed' ? 'Hết Oxy. Chuyến thất bại' : null,
    ...(ctx.game && { choi: moHinhChoi(ctx) }), // Bay thử giữ đúng các mục cũ
    ...(ctx.map?.rim && !trongCinder(ctx.map) && { ria: moHinhRia(ctx) }),
  };
}

// Đang ở rìa nào (GD-095). map.rim.maxSpeed là tốc độ dòng cuốn: bay gần bằng nó thì dòng không giữ nổi, biên cứng mới chặn.
export function moHinhRia(ctx) {
  const rim = ctx.map.rim;
  const mo = rim.mode === 'open';
  return {
    chu: ctx.game || rim.vien ? null : mo ? 'Rìa: mở (F4)' : 'Rìa: cũ (F4)', // chữ cho người làm, chế độ Chơi không hiện
    canhBao: mo && ctx.params['PlayerMovement.MaxMoveSpeed'] >= rim.maxSpeed - 1 ? 'Bay nhanh: có thể vượt rìa' : null,
    ...(mo && ctx.rimFlow?.active && { cuon: 'Tới rìa: đang bị cuốn vào' }),
  };
}

const TRANG_THAI_BAT = { holding: 'Đang bắt', slipping: 'Sắp tuột, giữ ngắm vào con vật' };

// Phần HUD chỉ có ở chế độ Chơi: ngày, nhiệm vụ, 4 ô trang bị, đạn, trạng thái bắt, lý do không làm được.
export function moHinhChoi(ctx) {
  const g = ctx.game;
  if (!g) return null;
  const gear = ctx.gear;
  const slots = gear?.slots ?? g.loadout;
  return {
    ngay: g.flags.night ? `Ngày ${g.day}, đi đêm` : `Ngày ${g.day}, ${TEN_PHA[g.phase].toLowerCase()}`,
    nhiemVu: mucTieu(ctx).viec,
    o: slots.map((id, i) => ({
      so: i + 1,
      ten: id ? TRANG_BI[id]?.ten ?? id : null,
      ...(g.equipment?.[id] >= 2 && { bac: g.equipment[id] }), // đổi bậc thì ô vẽ lại icon
      dung: i === (gear?.active ?? 0),
      dan: id ? gear?.ammo?.[id] ?? null : null,
    })),
    bat: TRANG_THAI_BAT[gear?.beam?.state] ? { chu: TRANG_THAI_BAT[gear.beam.state], tienDo: gear.beam.progress, tuot: gear.beam.state === 'slipping' } : null,
    baoLoi: gear?.notice ?? null,
  };
}

export function thuocDo(a, b, tocDo) {
  const u = Math.sqrt((a.x - b.x) ** 2 + (a.z - b.z) ** 2);
  return `${u.toFixed(1).replace('.', ',')} u, ${(u / tocDo).toFixed(1).replace('.', ',')} giây`;
}
