// Phần tính của HUD và bản đồ. Không đụng DOM, để test được.
// LOCKED (D-EXP-49, D-EXP-05): bản đồ không hiện node, Driftlife, đường đi; không chỗ nào hiện "Oxy cần để về".
// Bản đồ chỉ vẽ từ vatTrenBanDo(), HUD chỉ vẽ từ moHinhHud(): muốn thêm thứ gì lên màn thì phải qua hai hàm này.

import { giamChuyenDong } from '../data/cai-dat.mjs';
import { nhiemVu, TEN_PHA, TRANG_BI } from '../game/index.mjs';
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

// World Map của map có hình dáng: thu tỷ lệ và đặt tâm cho cả viền vừa khung, chừa lề cho tiêu đề. Tính ở góc nhìn 45 độ.
function vuaKhung(vien, [w, h], [a, b]) {
  const u = khungVien(vien.map(([x, z]) => [x - z, x + z]));
  const k = Math.min(1, (w - 60) / ((u.maxX - u.minX) * a), (h - 110) / ((u.maxZ - u.minZ) * b));
  const [mu, mv] = [(u.minX + u.maxX) / 2, (u.minZ + u.maxZ) / 2];
  return { tiLe: [a * k, b * k], tam: { x: (mu + mv) / 2, z: (mv - mu) / 2 } };
}

export function khungBanDo(ctx, id) {
  const d = ctx.data.MapDisplay.find((m) => m.MapDisplayID === id);
  const [w, h] = d.PanelSize;
  const giua = d.Anchor !== 'TopRight';
  // Đang đánh Scrapmaw thì Minimap còn nửa cỡ, để không che neo và dây điện (Art 2026-12-24).
  if (id === 'minimap' && ['p1', 'transition', 'p2'].includes(ctx.boss?.state)) return { ...khungBanDo({ ...ctx, boss: null }, id), x: 1920 - d.Margin[0] - w / 2, w: w / 2, h: h / 2, tiLe: d.PixelPerU.map((v) => v / 2) };
  return {
    x: giua ? (1920 - w) / 2 : 1920 - d.Margin[0] - w,
    y: giua ? (1080 - h) / 2 : d.Margin[1],
    w, h, tiLe: d.PixelPerU,
    doDuc: ctx.params[`MapDisplay.${id}.BackgroundOpacity`],
    coNhoNhat: ctx.params[`MapDisplay.${id}.MinObstacleSize`],
    ...(id === 'world_map' && { x: WORLD_MAP_X, y: WORLD_MAP_Y }),
    ...(id === 'world_map' && ctx.map?.rim?.vien && vuaKhung(ctx.map.rim.vien, d.PanelSize, d.PixelPerU)),
  };
}

export const mauBanDo = (ctx, id) => ctx.data.MapDisplayElement.find((e) => e.MapDisplayElementID === id)?.Color ?? '#FFFFFF';

// Mọi thứ được phép vẽ lên World Map và Minimap, ngoài vật cản đã mở sương. Tên loại theo MapDisplayElement.
export function vatTrenBanDo(ctx) {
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
  }
  for (const b of map.beacons ?? []) if (b.known || ctx.trip?.beaconsFound?.includes(b.id)) ra.push({ loai: 'RecallBeacon', id: b.id, x: b.x, z: b.z });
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
  if (prompt.type === 'tow') return 'Giữ E  Móc dây kéo buồng';
  if (prompt.type === 'release') return 'E  Thả buồng';
  const node = ctx.map?.nodes?.find((n) => n.id === prompt.targetId);
  const giu = node ? ctx.params[`NodeInteraction.${node.contentId}.HoldSeconds`] ?? node.holdSeconds : 0;
  return giu > 0 ? 'Giữ E  Khai thác' : 'E  Nhặt';
}

const CHU_GIU = { recall: 'Đang gọi Beacon', bottle: 'Đang dùng bình Oxy', cache: 'Đang lấy Oxy', node: 'Đang khai thác', portal: 'Đang qua cửa', tow: 'Đang móc dây', hand: 'Đang bắt bằng tay' };

// Chỗ không bấm được gì nhưng cần biết vì sao: Beacon chưa bật, cửa còn đóng.
function chuTat(ctx) {
  const { map, player: p } = ctx;
  const xa = ctx.params['ExtractionProfile.RecallCancelRange'];
  if ((map?.beacons ?? []).some((b) => b.active === false && Math.hypot(b.x - p.x, b.z - p.z) <= xa)) return 'Beacon chưa bật';
  const cua = (map?.doors ?? []).find((d) => !d.open && cachHop(d, p.x, p.z) <= 1.5);
  if (!cua) return null;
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
  if (trongCinder(ctx.map) && tow?.pods?.length) ra.push(`Buồng đã đưa về B1: ${tow.pods.filter((b) => b.delivered).length}/${tow.pods.length}`);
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
    ngay: g.flags.night ? `Ngày ${g.day}, đi đêm (số thử)` : `Ngày ${g.day}, ${TEN_PHA[g.phase].toLowerCase()}`,
    nhiemVu: nhiemVu(ctx),
    o: slots.map((id, i) => ({
      so: i + 1,
      ten: id ? TRANG_BI[id]?.ten ?? id : null,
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
