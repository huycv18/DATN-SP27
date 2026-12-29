// Bảng cheat để thử game (GD-159). Không đụng DOM: giữ ván thật và các phép sửa ván. Bảng ở ui/man/cheat.mjs.
// Luật giữ ván: chép ván thật sang khóa riêng trước cheat đầu tiên, không bao giờ chép đè, chỉ xóa bản chép khi người chơi chọn.
import { KHOA_LUU, TRANG_BI, docBanLuu, loiLuu, tenVat } from '../game/index.mjs';
import { HANG } from '../game/so-tam.mjs';
import { weaponStats } from '../gear/c1.mjs';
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
  sua(ctx.game, ctx);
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
  try { luu.setItem(KHOA_LUU, JSON.stringify({ ...mau, flags: { ...mau.flags, cheat: true } })); } catch (err) { vao(); return tu(`Không lưu được: ${err.message}`); }
  return vao();
}

// Mốc nhảy. mau: khóa trong cheat-mau.mjs. da: ván này đã qua mốc chưa.
export const MOC_NHAY = [
  { mau: 'C1.1', ten: 'Tỉnh dậy', da: () => true },
  { mau: 'C1.2', ten: 'Vào Cinder lần đầu', da: (g) => !!g.milestones['C1.2'] },
  { mau: 'C1.4', ten: 'Cứu Ingrid xong', da: (g) => !!g.milestones['C1.4'] },
  { mau: 'C1.5', ten: 'Xưởng xong', da: (g) => !!g.milestones['C1.5'] },
  { mau: 'C1.6', ten: 'Cứu Linh xong', da: (g) => !!g.milestones['C1.6'] },
  { mau: 'C1.7', ten: 'Cảng xong', da: (g) => !!g.milestones['C1.7'] },
  { mau: 'C1.8', ten: 'Xong đơn đầu', da: (g) => !!g.milestones['C1.8'] },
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

/** Ba thẻ của bảng. Nút: { id, chu, lyDo, sua } đổi ván, hoặc { id, chu, lyDo, moc } nhảy mốc. chon: món đang chọn ở thẻ Đồ. */
export function cacThe(ctx, chon = 0) {
  const g = ctx.game;
  const tram = oTram(g);
  const nut = (id, chu, sua, lyDo = null) => ({ id, chu, sua, lyDo });
  const ke = mocKe(g);

  const tienTrinh = [
    { id: 'xong', chu: ke ? `Xong nhiệm vụ này: tới ${ke.ten}` : 'Đã hết chương', moc: ke?.mau, lyDo: ke ? null : 'Không còn mốc' },
    ...MOC_NHAY.map((m) => ({ id: `moc:${m.mau}`, chu: m.ten, moc: m.mau, lyDo: null })),
    nut('pha', 'Sang pha kế', (v) => { v.phase = v.phase === 'morning' ? 'afternoon' : v.phase === 'afternoon' ? 'evening' : 'sleep'; }, tram ?? (g.phase === 'sleep' ? 'Đến giờ ngủ' : null)),
    nut('ngay', 'Sang ngày kế', (v) => { v.day += 1; v.phase = 'morning'; v.shopStock = {}; v.lastResult = null; }, tram),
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

  return [{ id: 'tien', ten: 'Tiến trình', nut: tienTrinh }, { id: 'do', ten: 'Đồ và Tally', nut: doVaTally }, { id: 'vukhi', ten: 'Vũ khí', nut: vuKhi }];
}
