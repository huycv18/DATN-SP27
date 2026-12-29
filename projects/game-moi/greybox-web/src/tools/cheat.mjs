// Bảng cheat để thử game (GD-159). Không đụng DOM: giữ ván thật và các phép sửa ván. Bảng ở ui/man/cheat.mjs.
// Luật giữ ván: chép ván thật sang khóa riêng trước cheat đầu tiên, không bao giờ chép đè, chỉ xóa bản chép khi người chơi chọn.
import { KHOA_LUU, TRANG_BI, docBanLuu, loiLuu, moPhien, tenVat } from '../game/index.mjs';
import { HANG, LOAI } from '../game/so-tam.mjs';
import { weaponStats } from '../gear/c1.mjs';
import { TETHER } from '../gear/so-tam.mjs';
import { isFree } from '../creature/geometry.mjs';
import { trongVien } from '../map/vien.mjs';
import { penetration } from '../player/collision.mjs';
import { BUONG } from '../game/so-tam.mjs';
import { products, planMenu, so, stageOf, cangHong } from '../trade/menu.mjs';
import { SO_TAM } from '../trade/so-tam.mjs';
import { KHOA_THAT } from '../data/cai-dat.mjs';

export { KHOA_THAT };
const DAY = 99; // "đầy" vật liệu
const tu = (lyDo) => ({ ok: false, lyDo });

export const dangGiu = (luu) => { try { return luu.getItem(KHOA_THAT) !== null; } catch { return false; } };

/** Chép nguyên chuỗi ván đang lưu rồi đọc lại so khớp. Đang có bản chép thì giữ nguyên. */
export function chepVanThat(ctx, luu) {
  try {
    if (luu.getItem(KHOA_THAT) !== null) return { ok: true };
    if (ctx.game?.where === 'port') return tu('Xong phiên bán rồi hãy cheat'); // nguyên liệu đã nạp không suy lại được
    if (loiLuu(ctx)) return tu(loiLuu(ctx)); // bản đang lưu cũ hơn ván đang chơi
    const chu = luu.getItem(KHOA_LUU);
    if (chu === null) return tu('Chưa có ván đã lưu để chép');
    docBanLuu(chu);
    luu.setItem(KHOA_THAT, chu);
    if (luu.getItem(KHOA_THAT) !== chu) { luu.removeItem(KHOA_THAT); return tu('Chép ván thật không khớp'); }
    return { ok: true };
  } catch (err) {
    return tu(`Không chép được ván thật: ${err.message}`);
  }
}

// Bản chép giữa chuyến là ván lúc xuất phát: đưa về trạm như chưa đi, để Về ván thật không bị tính là bỏ chuyến (K23).
// shortcut: số bình đã mang suy từ số đã chọn, kho lúc đó ít hơn số đã chọn thì trả dư. Cheat từ trạm thì không qua đây.
function truocChuyen(ctx, g) {
  const binh = Math.min(g.bottles, ctx.c1.so.OxygenConsumable['CON-101'].MaxCarryPerTrip);
  if (binh) g.storage.items['CON-101'] = (g.storage.items['CON-101'] ?? 0) + binh;
  g.where = 'station';
  g.tripIndex -= 1;
  g.flags.night = false;
  return g;
}

/** Ghi ván thật về chỗ lưu chính rồi mới xóa bản chép. Gọi sau khi đã rời ván đang chơi, rồi Chơi tiếp. */
export function traVanThat(ctx, luu) {
  try {
    const chu = luu.getItem(KHOA_THAT);
    if (chu === null) return tu('Không có ván thật đang giữ');
    const g = docBanLuu(chu);
    const ghi = g.where === 'trip' ? JSON.stringify(truocChuyen(ctx, g)) : chu;
    luu.setItem(KHOA_LUU, ghi);
    if (luu.getItem(KHOA_LUU) !== ghi) return tu('Ghi lại ván thật không khớp, bản giữ vẫn còn');
    luu.removeItem(KHOA_THAT);
    ctx.render?.datTrum3D?.(false); // ván thật dùng hình mặc định
    return { ok: true };
  } catch (err) {
    return tu(`Không trả được ván thật: ${err.message}`);
  }
}

export const giuVanCheat = (luu) => luu.removeItem(KHOA_THAT);

/** Một cheat sửa ván đang chạy. */
export function cheat(ctx, luu, sua) {
  if (!ctx.game) return tu('Chưa bắt đầu chơi');
  const c = chepVanThat(ctx, luu);
  if (!c.ok) return c;
  const r = sua(ctx.game, ctx);
  if (r?.ok === false) return r;
  ctx.game.flags.cheat = true; // số đo người chơi bỏ qua ván này
  try { luu.setItem(KHOA_LUU, JSON.stringify(ctx.game)); } catch (err) { return tu(`Không lưu được: ${err.message}`); }
  ctx.events.emit('game:changed', {});
  return { ok: true };
}

/** Thay cả ván bằng bản lưu mẫu. roi(): rời ván đang chơi, vao(): Chơi tiếp. */
export function nhay(ctx, luu, mau, { roi, vao }) {
  const c = chepVanThat(ctx, luu);
  if (!c.ok) return c;
  roi(); // trước khi ghi: rời giữa chuyến thì game tự ghi ván đang chạy
  // Bản mẫu do máy chơi nên còn dồn mọi cảnh truyện: chỉ giữ cảnh của mốc này, khỏi phải xem lại từ đầu chương.
  try { luu.setItem(KHOA_LUU, JSON.stringify({ ...mau, flags: { ...mau.flags, canh: (mau.flags.canh ?? []).slice(-1), cheat: true } })); } catch (err) { vao(); return tu(`Không lưu được: ${err.message}`); }
  return vao();
}

// Mốc nhảy. mau: khóa trong cheat-mau.mjs. da: ván này đã qua mốc chưa.
export const MOC_NHAY = [
  { mau: 'C1.1', ten: 'Tỉnh dậy', da: () => true },
  { mau: 'C1.2', ten: 'Sửa neo xong', da: (g) => !!g.milestones['C1.2'] },
  { mau: 'C1.8', ten: 'Xong đơn đầu', da: (g) => !!g.milestones['C1.8'] },
  { mau: 'C1.4', ten: 'Cứu Ingrid xong', da: (g) => !!g.milestones['C1.4'] },
  { mau: 'C1.5', ten: 'Xưởng xong', da: (g) => !!g.milestones['C1.5'] },
  { mau: 'C1.6', ten: 'Cứu Linh xong', da: (g) => !!g.milestones['C1.6'] },
  { mau: 'C1.7', ten: 'Cảng xong', da: (g) => !!g.milestones['C1.7'] },
  { mau: 'mua van', ten: 'Ngay trước Scrapmaw', da: (g) => !!(g.milestones['C1.8'] && (g.storage.items['ENG-101'] || g.rooms.ENG1)) },
  { mau: 'hạ Scrapmaw', ten: 'Hạ Scrapmaw xong', da: (g) => !!g.flags.bossDown },
  { mau: 'C1.9', ten: 'Hết chương', da: (g) => !!g.milestones['C1.9'] },
];
export const mocKe = (g) => MOC_NHAY.find((m) => !m.da(g)) ?? null;

const oTram = (g) => (g.where === 'station' && !g.pendingKeep ? null : 'Chỉ đổi được ở trạm');
const them = (g, id, n) => {
  const moi = Math.max(0, (g.storage.items[id] ?? 0) + n);
  if (moi) g.storage.items[id] = moi;
  else delete g.storage.items[id];
};

export const monChonDuoc = (ctx) => ctx.c1.ItemDefinition.filter((v) => !['LiveSpecimen', 'BiologicalMaterial'].includes(v.Category)).map((v) => v.ItemDefinitionID); // sinh vật là mẫu, không phải món trong kho
const nhom = (ctx, loai) => ctx.c1.ItemDefinition.filter((v) => v.Category === loai).map((v) => v.ItemDefinitionID);

const capToiDa = (ctx, dich) => Math.max(1, ...ctx.c1.UpgradeLevel.filter((u) => u.TargetID === dich).map((u) => Number(u.ToLevel)));
const KHONG_BO = ['TOL-601', 'TOL-604']; // có từ đầu, ô 1 luôn là Tether
function datDungCu(g, id, cap) {
  if (!cap) {
    delete g.equipment[id];
    g.loadout = g.loadout.map((t) => (t === id ? null : t));
    return;
  }
  g.equipment[id] = cap;
  const banVe = TRANG_BI[id].blueprint;
  if (banVe && !g.blueprints.includes(banVe)) g.blueprints.push(banVe);
  const o = g.loadout.indexOf(null);
  if (!TRANG_BI[id].chia && !g.loadout.includes(id) && o > 0) g.loadout[o] = id;
}
const DO = [['oxygen', 'Bình Oxy bộ đồ', 'Oxygen'], ['cargo', 'Cargo', 'Cargo'], ['thruster', 'Thruster và Dash', 'Thruster'], ['suit', 'Vỏ bộ đồ', 'Suit']];
const capChu = (cap) => (cap ? `bậc ${cap}` : 'chưa có');

const LON = 1e6; // đủ để hạ mọi thứ
const KG_DAY = 9999; // ô Cargo trên màn chỉ đủ chỗ cho bốn chữ số
export const CONG_TAC = [['oxy', 'Không mất Oxy'], ['dan', 'Không hết đạn'], ['cargo', 'Cargo không giới hạn'], ['motPhat', 'Một phát là hạ'], ['nhanh', 'Bay nhanh gấp đôi'], ['banDo', 'Mở hết bản đồ'], ['dich', 'Dịch chuyển trên bản đồ']];
const gocCua = new WeakMap(); // ctx -> số gốc của các khóa đang đổi tạm
function datTam(ctx, khoa, bat, gia) {
  const goc = gocCua.get(ctx) ?? gocCua.set(ctx, {}).get(ctx);
  if (bat) { goc[khoa] ??= ctx.params[khoa]; ctx.params[khoa] = gia(goc[khoa]); } else if (khoa in goc) { ctx.params[khoa] = goc[khoa]; delete goc[khoa]; }
}
const dangBay = (ctx) => ctx.game?.where === 'trip' && ctx.trip?.state === 'flying';

/** Giữ các công tắc lúc bay, gọi đều đặn. bat rỗng là trả mọi thứ về thường. */
export function giuCongTac(ctx, bat) {
  datTam(ctx, 'PlayerMovement.MaxMoveSpeed', bat.nhanh, (v) => v * 2);
  datTam(ctx, 'PlayerMovement.Acceleration', bat.nhanh, (v) => v * 2);
  datTam(ctx, 'NavigationProfile.RevealRadius', bat.banDo, () => 1e4);
  ctx.params['OxygenDistance.CheatHaoXa'] = bat.haoXa ?? 1;
  const g = ctx.game;
  if (!g) return;
  // Sức chứa do game đặt theo bậc Cargo mỗi chuyến, nên trả về cũng tính theo bậc.
  const kg = ctx.c1.so.CargoStats[`cargo_lv${g.suit.cargo}`].CapacityKg;
  if (bat.cargo || ctx.params['CargoStats.CapacityKg'] === KG_DAY) {
    ctx.params['CargoStats.CapacityKg'] = bat.cargo ? KG_DAY : kg;
    if (ctx.cargo) ctx.cargo.capKg = bat.cargo ? KG_DAY : kg;
  }
  if (!dangBay(ctx)) return;
  if (bat.oxy) ctx.player.oxygen = ctx.player.oxygenMax;
  if (bat.dan) for (const id of Object.keys(ctx.gear.ammo)) ctx.gear.ammo[id] = Number(weaponStats(ctx, id).AmmoCapacity);
}

/** Một phát là hạ: con trúng đòn mà còn sống thì nhận thêm một đòn rất lớn. Gọi một lần, sau init của các module. */
export function noiMotPhat(ctx, bat) {
  ctx.events.on('creature:damage', ({ id, amount, source }) => {
    if (bat().motPhat && amount < LON && ctx.creatures.some((c) => c.id === id)) ctx.events.emit('creature:damage', { id, amount: LON, source });
  });
}

// Chỗ trống gần điểm muốn tới nhất, dò theo vòng.
function choTrong(ctx, { x, z }) {
  const r = ctx.player.radius;
  for (let xa = 0; xa <= 8; xa += 0.5) {
    for (let k = 0; k < 16; k++) {
      const p = { x: x + Math.cos((k * Math.PI) / 8) * xa, z: z + Math.sin((k * Math.PI) / 8) * xa };
      if (isFree(ctx.map, p.x, p.z, r)) return p;
    }
  }
  return { x, z };
}
// Trong viền map (map không viền thì biên đã nằm trong va chạm). Hành lang về trạm luôn tính là trong.
const trongMap = ({ rim, corridor: c }, x, z) => !rim?.vien || trongVien(rim.vien, x, z) || (!!c && x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ);

/** Chỗ đáp khi dịch chuyển: chỗ người đứng được gần điểm chọn nhất trong 6 u, không có thì null. */
export function choDap(ctx, { x, z }) {
  const r = ctx.player.radius;
  for (let xa = 0; xa <= 6; xa += 0.25) {
    const n = Math.max(1, Math.ceil(xa * 16));
    for (let k = 0; k < n; k++) {
      const p = { x: x + Math.cos((k / n) * Math.PI * 2) * xa, z: z + Math.sin((k / n) * Math.PI * 2) * xa };
      if (trongMap(ctx.map, p.x, p.z) && penetration(ctx.map, p.x, p.z, r) <= 0) return p;
    }
  }
  return null;
}

/** Dịch người tới chỗ trống gần điểm chọn (GD-171): vận tốc về 0, camera nhảy theo, buồng đang kéo đi cùng, không tốn Oxy.
 *  Đổi cảnh thì game vẫn thả buồng như khi bay qua cổng: buồng chỉ có trong Cinder. */
export function dichToi(ctx, diem) {
  const p = choDap(ctx, diem);
  if (!p) return tu('Không có chỗ trống trong 6 u quanh điểm này');
  const kem = ctx.tow.attachedId;
  ctx.events.emit('player:teleport', p);
  const pod = ctx.tow.pods.find((o) => o.id === kem);
  if (pod) { ctx.tow.attachedId = kem; Object.assign(pod, p); }
  return { ok: true };
}
const giua = (o) => ({ x: (o.minX + o.maxX) / 2, z: (o.minZ + o.maxZ) / 2 });
const sangCanh = (ctx, to) => { if (ctx.map.scene !== to) ctx.events.emit('scene:request', { to }); };
const beaconGan = (ctx) => (ctx.map.beacons ?? []).filter((b) => b.active !== false)
  .sort((a, b) => Math.hypot(a.x - ctx.player.x, a.z - ctx.player.z) - Math.hypot(b.x - ctx.player.x, b.z - ctx.player.z))[0];

function vaoCinder(ctx) {
  sangCanh(ctx, 'cinder');
  for (const d of ctx.map.doors) ctx.events.emit('door:open', { id: d.id }); // không kẹt sau cửa
}

function vaoPhongBoss(ctx) {
  vaoCinder(ctx);
  const phong = ctx.map.zones.find((z) => z.id === 'C6');
  return dichToi(ctx, { x: phong.minX + 2, z: giua(phong).z });
}

function theLucBay(ctx, bat) {
  const lyBay = dangBay(ctx) ? null : 'Chỉ dùng khi đang bay';
  const cong = lyBay ? null : ctx.map.portals.find((p) => p.to === 'cinder');
  const khoa = lyBay ?? (ctx.map.scene !== 'cinder' && cong?.locked ? 'Cổng Cinder đang khóa' : null);
  const toi = (id, chu, lyDo, sua) => ({ id, chu, lyDo, sua, dong: true });
  return [
    ...CONG_TAC.map(([k, chu]) => ({ id: `bat:${k}`, chu: `${chu}: ${bat[k] ? 'Bật' : 'Tắt'}`, lyDo: null, sua: () => { bat[k] = !bat[k]; } })),
    // Ba mức hao Oxy theo quãng cách để Lead thử (GD-179). Số trên nút là hệ số ở cuối map khi chưa có Suit.
    ...[[1, '1,25'], [2, '1,5'], [4, '2']].map(([k, so]) => ({ id: `hao:${so}`, chu: `Hao Oxy cuối map x${so}${(bat.haoXa ?? 1) === k ? ' (đang dùng)' : ''}`, lyDo: null, sua: () => { bat.haoXa = k; } })),
    // Tới nơi (GD-171), đang ở cảnh khác thì game tự chuyển cảnh.
    toi('toi:ember', 'Tới hành lang về trạm', lyBay, () => { sangCanh(ctx, 'wake'); return dichToi(ctx, { x: ctx.map.corridor.x, z: ctx.map.spawn.z }); }),
    toi('toi:beacon', 'Tới Recall Beacon gần nhất', lyBay ?? (beaconGan(ctx) ? null : 'Chỗ này không có Beacon'), () => dichToi(ctx, beaconGan(ctx))),
    toi('toi:cinder', 'Tới cửa Cinder', lyBay, () => { sangCanh(ctx, 'wake'); return dichToi(ctx, giua(ctx.map.portals.find((p) => p.to === 'cinder'))); }),
    ...Object.entries(BUONG).map(([id, b]) => toi(`toi:${id}`, `Tới buồng của ${b.ten}`, khoa, () => {
      vaoCinder(ctx);
      return dichToi(ctx, ctx.tow.pods.find((o) => o.id === id && !o.delivered) ?? ctx.map.props.find((o) => o.id === id));
    })),
    toi('toi:boss', 'Tới cửa phòng Scrapmaw', khoa, () => vaoPhongBoss(ctx)),
    { id: 'oxy-day', chu: 'Đầy Oxy ngay', lyDo: lyBay, sua: () => { ctx.player.oxygen = ctx.player.oxygenMax; } },
    ...Object.entries(LOAI).map(([speciesId, ten]) => toi(`goi:${speciesId}`, `Gọi ${ten}`, lyBay, () => {
      const p = ctx.player;
      // Phía trên người trên màn hình (cả hai trục tăng): phía dưới và hai bên dễ rơi sau cần gạt, hàng nút.
      ctx.events.emit('creature:call', { speciesId, ...choTrong(ctx, { x: p.x + 2, z: p.z + 2 }) });
    })),
  ];
}

// Kho bù đủ nguyên liệu rồi chọn món. Phiên hướng dẫn chỉ bán đúng một Bộ vá vỏ.
function moPhienNgay(ctx, moPhien) {
  const g = ctx.game;
  for (const loai of ['RawMaterial', 'RefinedMaterial']) for (const x of nhom(ctx, loai)) g.storage.items[x] = Math.max(DAY, g.storage.items[x] ?? 0);
  g.phase = 'evening';
  const ds = products(ctx);
  const bac = stageOf(ctx);
  const menu = cangHong(bac)
    ? [{ key: SO_TAM.tutorialProduct, qty: bac === 'tam' ? so(ctx, 'TempPort', 'MaxOrders') : 1 }]
    : [...new Map(ds.map((p) => [p.productId, p])).values()].slice(0, so(ctx, 'Menu', 'MaxProductTypes')).map((p) => ({ key: p.key, qty: Math.min(3, p.max) }));
  return planMenu(ctx, menu).ok ? moPhien(ctx, menu) : tu(planMenu(ctx, menu).lyDo);
}

let tauGoi = 0;
function theTranCang(ctx) {
  const g = ctx.game;
  const lyBoss = !dangBay(ctx) || ctx.map.scene !== 'cinder' || !ctx.boss ? 'Chỉ dùng khi đang ở Cinder' : null;
  const chet = ctx.boss?.state === 'dead';
  const phien = ctx.trade?.state === 'open' ? null : 'Chỉ dùng trong phiên bán';
  const boss = (id, chu, lyDo, sua) => ({ id, chu, lyDo: lyBoss ?? lyDo, sua, dong: true });
  return [
    { id: 'boss:3d', chu: `Scrapmaw: hình 3D: ${ctx.render?.muonTrum3D ? 'Bật' : 'Tắt'}`, lyDo: ctx.render?.datTrum3D ? null : 'Bản này không có hình 3D', sua: () => { ctx.render.datTrum3D(!ctx.render.muonTrum3D); } },
    boss('boss:loi', 'Scrapmaw: sang giai đoạn lõi', ['idle', 'p1'].includes(ctx.boss?.state) ? null : 'Đã qua giai đoạn xúc tu', () => {
      for (const c of ctx.creatures.filter((v) => v.part === 'anchor')) ctx.events.emit('creature:damage', { id: c.id, amount: LON, source: TETHER });
    }),
    boss('boss:ha', 'Scrapmaw: hạ luôn', chet ? 'Đã hạ' : null, () => { ctx.events.emit('boss:cheat', { lam: 'ha' }); }),
    boss('boss:lai', 'Scrapmaw: đánh lại', null, (v) => { v.flags.bossDown = false; ctx.events.emit('boss:cheat', { lam: 'lai' }); vaoPhongBoss(ctx); }),
    { id: 'cang:mo', chu: 'Mở phiên bán ngay', dong: true, lyDo: oTram(g) ?? (g.rooms.KH04 ? null : 'Cần sửa Khoang neo'), sua: () => moPhienNgay(ctx, moPhien) },
    { id: 'cang:tau', chu: 'Gọi tàu tới', dong: true, lyDo: phien, sua: () => { ctx.trade.queue.push({ id: 900 + ++tauGoi, type: ctx.trade.stage === 'tutorial' ? SO_TAM.tutorialShip : 'TA02', wait: 0 }); } },
    { id: 'cang:gio', chu: 'Cộng 60 giây', lyDo: phien, sua: () => { ctx.trade.duration += 60; } },
  ];
}

/** Năm thẻ của bảng. Nút: { id, chu, lyDo, sua, dong } đổi ván (dong: đóng bảng sau khi bấm), hoặc { id, chu, lyDo, moc } nhảy mốc.
 *  chon: món đang chọn ở thẻ Đồ. bat: công tắc lúc bay. */
export function cacThe(ctx, chon = 0, bat = {}) {
  const g = ctx.game;
  const tram = oTram(g);
  const nut = (id, chu, sua, lyDo = null) => ({ id, chu, sua, lyDo });
  const ke = mocKe(g);

  const tienTrinh = [
    { id: 'xong', chu: ke ? `Xong nhiệm vụ này: tới ${ke.ten}` : 'Đã hết chương', moc: ke?.mau, lyDo: ke ? null : 'Không còn mốc' },
    ...MOC_NHAY.map((m) => ({ id: `moc:${m.mau}`, chu: m.ten, moc: m.mau, lyDo: null })),
    nut('pha', 'Sang pha kế', (v) => { v.phase = v.phase === 'morning' ? 'afternoon' : v.phase === 'afternoon' ? 'evening' : 'sleep'; }, tram ?? (g.phase === 'sleep' ? 'Đến giờ ngủ' : null)),
    nut('ngay', 'Sang ngày kế', (v) => { v.day += 1; v.mapNgay = {}; v.phase = 'morning'; v.shopStock = {}; v.lastResult = null; }, tram),
  ];

  const ds = monChonDuoc(ctx);
  const mon = ds[((chon % ds.length) + ds.length) % ds.length];
  const tally = (n) => nut(`tally:${n}`, n ? `Tally +${n.toLocaleString('vi-VN')}` : 'Tally về 0', (v) => { v.tally = n ? v.tally + n : 0; });
  const day = (id, chu, loai) => nut(id, chu, (v) => { for (const x of nhom(ctx, loai)) v.storage.items[x] = Math.max(DAY, v.storage.items[x] ?? 0); });
  const doVaTally = [
    tally(100), tally(1000), tally(10000), tally(0),
    day('tho', 'Đầy vật liệu thô', 'RawMaterial'),
    day('tinh', 'Đầy đồ tinh chế', 'RefinedMaterial'),
    nut('bv', 'Mở hết bản vẽ', (v) => { for (const t of Object.values(TRANG_BI)) if (t.blueprint && !v.blueprints.includes(t.blueprint)) v.blueprints.push(t.blueprint); }),
    ...HANG.map((rp, i) => nut(`hang:${i + 1}`, `Hạng cảng ${i + 1}`, (v) => { v.rp = rp; v.hangCaoNhat = i + 1; })),
    { id: 'mon', chu: `${tenVat(ctx, mon)}: ${g.storage.items[mon] ?? 0}`, tin: true },
    { id: 'mon-truoc', chu: '‹ Món trước', buoc: -1, lyDo: null },
    { id: 'mon-sau', chu: 'Món sau ›', buoc: 1, lyDo: null },
    nut('mon:-10', '−10', (v) => them(v, mon, -10)), nut('mon:-1', '−1', (v) => them(v, mon, -1)),
    nut('mon:1', '+1', (v) => them(v, mon, 1)), nut('mon:10', '+10', (v) => them(v, mon, 10)),
  ];

  const toiDaBinh = ctx.c1.so.OxygenConsumable['CON-101'].MaxCarryPerTrip;
  const vuKhi = [
    nut('het', 'Có hết vũ khí và công cụ', (v) => { for (const id of Object.keys(TRANG_BI)) datDungCu(v, id, v.equipment[id] ?? 1); }, tram),
    ...Object.entries(TRANG_BI).map(([id, t]) => {
      const cap = g.equipment[id] ?? 0;
      const san = KHONG_BO.includes(id) ? 1 : 0;
      const sau = cap >= capToiDa(ctx, id) ? san : cap + 1;
      return nut(`tb:${id}`, `${t.ten}: ${capChu(cap)}`, (v) => datDungCu(v, id, sau), tram);
    }),
    ...DO.map(([k, ten, dich]) => nut(`do:${k}`, `${ten}: bậc ${g.suit[k]}`, (v) => { v.suit[k] = v.suit[k] >= capToiDa(ctx, dich) ? 0 : v.suit[k] + 1; }, tram)),
    nut('binh', 'Đầy bình Oxy', (v) => { v.storage.items['CON-101'] = Math.max(toiDaBinh, v.storage.items['CON-101'] ?? 0); v.bottles = toiDaBinh; }, tram),
    nut('dan', 'Đầy đạn', (v, c) => { for (const id of Object.keys(c.gear.ammo)) c.gear.ammo[id] = Number(weaponStats(c, id).AmmoCapacity); }, g.where === 'trip' && ctx.gear ? null : 'Chỉ dùng khi đang bay'),
  ];

  return [{ id: 'tien', ten: 'Tiến trình', nut: tienTrinh }, { id: 'do', ten: 'Đồ và Tally', nut: doVaTally }, { id: 'vukhi', ten: 'Vũ khí', nut: vuKhi },
    { id: 'bay', ten: 'Lúc bay', nut: theLucBay(ctx, bat) }, { id: 'tran', ten: 'Trận và Cảng', nut: theTranCang(ctx) }];
}
