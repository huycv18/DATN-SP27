// Trạm và vòng một ngày. ctx.game là dữ liệu thuần, không đụng DOM. null là chế độ Bay thử.
// Mọi thao tác trả { ok, lyDo }. Xong thì lưu và phát game:changed.
import { CANH } from '../data/thoai.mjs';
import { napC1 } from '../data/chuong-1.mjs';
import { TRANG_BI } from '../data/so-tam.mjs';
import { KHOANG, MOC, BUONG, LOAI, HANG, DASH_HOI_CAP_1, HE_SO_SUIT_CAP_1 } from './so-tam.mjs';
import { planMenu, productName, stageOf } from '../trade/menu.mjs';

export { KHOANG, MOC, LOAI, TRANG_BI };
export const PHIEN_BAN = 1;
export const KHOA_LUU = 'novent.choi';
export const TEN_PHA = { morning: 'Sáng', afternoon: 'Chiều', evening: 'Tối', sleep: 'Ngủ' };
const PHA_SAU = { morning: 'afternoon', afternoon: 'evening', evening: 'sleep', sleep: 'sleep' };
const BO_DOI = { Refine: true, Craft: true, Quest: true }; // công thức làm ở Xưởng

// Phần giữ ngoài ctx.game: bộ lưu, số gốc của params, cờ đang xuất phát.
const phu = new WeakMap();
const cua = (ctx) => phu.get(ctx) ?? phu.set(ctx, { kho: null, goc: new Map(), dangXuat: false, loiLuu: null }).get(ctx);

export const khoBoNho = (dau = null) => {
  let chu = dau;
  return { doc: () => chu, ghi: (s) => { chu = s; } };
};
// Trình duyệt chặn localStorage thì lỗi được báo ra, không làm trắng trang.
export const khoTrinhDuyet = (luu) => ({ doc: () => luu.getItem(KHOA_LUU), ghi: (s) => luu.setItem(KHOA_LUU, s) });

export const trangThaiMoi = (saveSeed = 1) => ({
  version: PHIEN_BAN, saveSeed: saveSeed >>> 0, day: 1, phase: 'morning', where: 'station', tripIndex: 0, tally: 0, rp: 0, hangCaoNhat: 1, lastTrade: null,
  storage: { items: {}, specimens: [] },
  rooms: { KH04: false, KH05: false, KH06: false, KH07: false, ENG1: false },
  milestones: { 'C1.1': 1 },
  blueprints: [], equipment: { 'TOL-601': 1, 'TOL-604': 1 },
  suit: { oxygen: 0, cargo: 0, thruster: 0, suit: 0 },
  loadout: ['TOL-601', 'TOL-604', null, null], bottles: 0, shopStock: {}, flags: {}, lastResult: null, pendingKeep: null,
});

export const hangTu = (rp) => HANG.reduce((h, can, i) => (rp >= can ? i + 1 : h), 1);

const loai = (v) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);

// Đọc bản lưu. Hỏng thì ném lỗi có lý do, không đoán.
export function docBanLuu(chu) {
  const g = JSON.parse(chu);
  if (g?.version !== PHIEN_BAN) throw new Error(`phiên bản ${g?.version ?? '?'}, bản này đọc phiên bản ${PHIEN_BAN}`);
  g.hangCaoNhat ??= hangTu(g.rp ?? 0); // bản lưu từ đợt A chưa có trường này
  // Bản lưu cũ thiếu trường thêm sau thì nhận mặc định. Bốn trường đầu thiếu là hỏng thật.
  for (const [k, v] of Object.entries(trangThaiMoi())) {
    if (!['version', 'day', 'phase', 'storage'].includes(k)) {
      if (g[k] === undefined) g[k] = v;
      else if ((k === 'rooms' || k === 'suit' || k === 'storage') && loai(g[k]) === 'object') g[k] = { ...v, ...g[k] };
    }
    if (v !== null && loai(g[k]) !== loai(v)) throw new Error(`trường ${k} sai dạng`);
  }
  if (loai(g.storage.items) !== 'object' || loai(g.storage.specimens) !== 'array') throw new Error('kho sai dạng');
  return g;
}

// 'khong', 'co' hoặc 'hong'.
export function tinhTrangLuu(kho) {
  try {
    const chu = kho.doc();
    if (chu === null || chu === undefined) return { loai: 'khong' };
    const g = docBanLuu(chu);
    return { loai: 'co', day: g.day, phase: g.phase, ...(g.where !== 'station' && { where: g.where }) }; // không có where là đang ở trạm
  } catch (err) {
    return { loai: 'hong', lyDo: `Bản lưu hỏng (${err.message})` };
  }
}

function luu(ctx) {
  const p = cua(ctx);
  if (!p.kho || !ctx.game) return;
  try { p.kho.ghi(JSON.stringify(ctx.game)); p.loiLuu = null; } catch (err) { p.loiLuu = `Không lưu được: ${err.message}`; }
}
export const loiLuu = (ctx) => cua(ctx).loiLuu;
export { luu as ghiLuu }; // phần bản đồ đã mở ghi giữa chuyến (tools)

function xong(ctx, them = {}) {
  luu(ctx);
  ctx.events.emit('game:changed', {});
  const g = ctx.game;
  if (g?.where === 'station') ctx.events.emit('map:soan', { seed: seedChuyen(g.saveSeed, g.tripIndex + 1) }); // dựng sẵn map chuyến kế
  return { ok: true, ...them };
}
const tu = (lyDo, them = {}) => ({ ok: false, lyDo, ...them });
const oTram = (ctx) => (!ctx.game ? 'Chưa bắt đầu chơi' : ctx.game.pendingKeep ? 'Chọn một món để giữ trước'
  : ctx.game.where !== 'station' ? 'Đang ở ngoài trạm' : null);

// ---- Số theo cấp đồ ----

function datParam(ctx, khoa, giaTri) {
  const p = cua(ctx);
  if (!p.goc.has(khoa)) p.goc.set(khoa, ctx.params[khoa]);
  const cu = ctx.params[khoa];
  if (cu === giaTri) return;
  if (giaTri === undefined) delete ctx.params[khoa];
  else ctx.params[khoa] = giaTri;
  ctx.events.emit('params:changed', { key: khoa, from: cu, to: giaTri });
}

function apSo(ctx, binh) {
  const g = ctx.game;
  const so = ctx.c1.so;
  const goc = (khoa) => (cua(ctx).goc.has(khoa) ? cua(ctx).goc.get(khoa) : ctx.params[khoa]);
  datParam(ctx, 'OxygenProfile.OxygenCapacity', so.OxygenProfile[`oxy_lv${g.suit.oxygen}`].OxygenCapacity);
  datParam(ctx, 'CargoStats.CapacityKg', so.CargoStats[`cargo_lv${g.suit.cargo}`].CapacityKg);
  datParam(ctx, 'PlayerMovement.MaxMoveSpeed', so.PlayerMovement[`thruster_lv${g.suit.thruster}`].MaxMoveSpeed);
  datParam(ctx, 'DashProfile.DashCooldown', g.suit.thruster ? DASH_HOI_CAP_1 : goc('DashProfile.DashCooldown'));
  for (const khoa of ['SuitStats.CombatOxyDamageMultiplier', 'SuitStats.HazardOxyDamageMultiplier']) {
    datParam(ctx, khoa, g.suit.suit ? HE_SO_SUIT_CAP_1 : goc(khoa));
  }
  datParam(ctx, 'GreyboxRules.StartOxygenConsumableCount', binh);
}

function traSo(ctx) {
  const p = cua(ctx);
  for (const [khoa, v] of p.goc) datParam(ctx, khoa, v);
  p.goc.clear();
}

// ---- Vào, ra ----

export function choiMoi(ctx, { seed = 1, kho = null } = {}) {
  if (!ctx.c1) return tu('Chưa đọc được bộ số chương 1');
  traSo(ctx);
  cua(ctx).kho = kho;
  ctx.game = trangThaiMoi(seed);
  return xong(ctx);
}

export function choiTiep(ctx, { kho }) {
  if (!ctx.c1) return tu('Chưa đọc được bộ số chương 1');
  let g;
  try {
    const chu = kho.doc();
    if (chu === null || chu === undefined) return tu('Chưa có bản lưu');
    g = docBanLuu(chu);
  } catch (err) {
    return tu(`Bản lưu hỏng (${err.message})`);
  }
  traSo(ctx);
  cua(ctx).kho = kho;
  ctx.game = g;
  // Tắt trang giữa chuyến là bỏ chuyến: mất đồ, vẫn mất pha (K23).
  const boDo = g.where === 'trip';
  if (boDo) ketThuc(ctx, 'quit', 'quit', null);
  // Tắt trang giữa phiên bán là bỏ phiên: nguyên liệu đã nạp mất (G12), không có Tally.
  if (g.where === 'port') {
    Object.assign(g, { where: 'station', phase: 'sleep' });
    g.flags.notice = 'Đã bỏ giữa phiên: nguyên liệu đã nạp bị mất, không có Tally';
  }
  return xong(ctx, boDo ? { boChuyen: TEN_PHA[g.phase] } : {}); // boChuyen: pha hiện tại, để báo người chơi
}

export function veMoDau(ctx) {
  if (ctx.game?.where === 'trip') boChuyen(ctx);
  traSo(ctx);
  ctx.game = null;
  ctx.events.emit('game:changed', {});
}

// ---- Công thức, sửa, nâng cấp ----

export const congThuc = (ctx, id) => ctx.c1.Recipe.find((r) => r.RecipeID === id);
const tenBanVe = (id) => { const tb = Object.values(TRANG_BI).find((v) => v.blueprint === id); return tb ? `Bản thiết kế ${tb.ten}` : null; };
export const tenVat = (ctx, id) => (id.startsWith('CGO') ? productName(ctx, id) : null) ?? TRANG_BI[id]?.ten ?? tenBanVe(id)
  ?? ctx.c1.ItemDefinition.find((v) => v.ItemDefinitionID === id)?.NameKey ?? id;
export const coTrongKho = (ctx, id) => ctx.game.storage.items[id] ?? 0;
export const laNhiemVu = (ctx, id) => ctx.c1.ItemDefinition.find((v) => v.ItemDefinitionID === id)?.Category === 'QuestItem';

// Tính trước mà không trừ. cheThieu: thiếu vật liệu tinh chế thì tinh chế từ đồ thô (Craft Missing).
// Trả { kho: kho sau khi trừ, cheTruoc: [{ recipeId, outputId, n }], thieu: [{ itemId, qty }] }.
export function keHoach(ctx, inputs, n = 1, { cheThieu = false } = {}) {
  const kho = { ...ctx.game.storage.items };
  const cheTruoc = [];
  const thieu = {};
  const lay = (itemId, qty) => {
    const co = Math.min(kho[itemId] ?? 0, qty);
    if (co) kho[itemId] -= co;
    const con = qty - co;
    if (!con) return;
    const r = cheThieu && ctx.c1.Recipe.find((x) => x.OutputID === itemId && (x.Use === 'Refine' || x.Use === 'Craft'));
    if (!r) { thieu[itemId] = (thieu[itemId] ?? 0) + con; return; }
    for (const i of r.inputs) lay(i.itemId, i.qty * con);
    const cu = cheTruoc.find((x) => x.recipeId === r.RecipeID);
    if (cu) cu.n += con;
    else cheTruoc.push({ recipeId: r.RecipeID, outputId: itemId, n: con });
  };
  for (const i of inputs) lay(i.itemId, i.qty * n);
  for (const [k, v] of Object.entries(kho)) if (!v) delete kho[k];
  return { kho, cheTruoc, thieu: Object.entries(thieu).map(([itemId, qty]) => ({ itemId, qty })) };
}

const laTrangBi = (id) => Boolean(TRANG_BI[id]);

export function kiemChe(ctx, recipeId, n = 1, { cheThieu = false } = {}) {
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo);
  const r = congThuc(ctx, recipeId);
  if (!r || !BO_DOI[r.Use] || !r.OutputID) return tu('Không chế được công thức này ở Xưởng');
  if (!ctx.game.rooms.KH05) return tu('Cần sửa Xưởng');
  if (!Number.isInteger(n) || n < 1) return tu('Số lượng phải từ 1');
  if (laTrangBi(r.OutputID)) {
    if (ctx.game.equipment[r.OutputID]) return tu('Đã có');
    if (n !== 1) return tu('Trang bị chỉ chế một cái');
  }
  const kh = keHoach(ctx, r.inputs, n, { cheThieu });
  return kh.thieu.length ? tu('Thiếu vật liệu', kh) : { ok: true, ...kh };
}

export function che(ctx, recipeId, n = 1, chon = {}) {
  const k = kiemChe(ctx, recipeId, n, chon);
  if (!k.ok) return k;
  const r = congThuc(ctx, recipeId);
  ctx.game.storage.items = k.kho;
  if (laTrangBi(r.OutputID)) ctx.game.equipment[r.OutputID] = 1;
  else ctx.game.storage.items[r.OutputID] = (k.kho[r.OutputID] ?? 0) + n * r.OutputQuantity;
  ctx.events.emit('game:che', {});
  return xong(ctx);
}

export function kiemSua(ctx, id) {
  const k = KHOANG[id];
  const ct = congThuc(ctx, k.congThuc);
  if (!ctx.game) return tu('Chưa bắt đầu chơi', { inputs: ct.inputs });
  if (ctx.game.rooms[id]) return tu('Đang hoạt động', { inputs: ct.inputs, xong: true });
  const chan = oTram(ctx) ?? (k.can && !ctx.game.milestones[k.can] ? k.thieuMoc : null);
  const kh = keHoach(ctx, ct.inputs, 1);
  if (chan) return tu(chan, { inputs: ct.inputs, ...kh });
  return kh.thieu.length ? tu('Thiếu vật liệu', { inputs: ct.inputs, ...kh }) : { ok: true, inputs: ct.inputs, ...kh };
}

// Cảnh thoại chờ xem (UI-53). Nằm trong bản lưu nên tải lại vẫn còn.
const xepCanh = (g, id) => { if (CANH[id]) (g.flags.canh ??= []).push(id); };
export function xongCanh(ctx) {
  const ds = ctx.game?.flags.canh;
  if (!ds?.length) return tu('Không có cảnh nào');
  ds.shift();
  if (!ds.length) delete ctx.game.flags.canh;
  return xong(ctx);
}

const datMoc = (ctx, id) => {
  if (ctx.game.milestones[id]) return false;
  ctx.game.milestones[id] = ctx.game.day;
  ctx.game.flags.notice = `Đạt mốc: ${MOC[id]}`;
  xepCanh(ctx.game, id);
  return true;
};

export function sua(ctx, id) {
  const k = kiemSua(ctx, id);
  if (!k.ok) return k;
  const g = ctx.game;
  g.storage.items = k.kho;
  g.rooms[id] = true;
  if (id === 'KH05') xepCanh(g, 'sua-KH05');
  if (id === 'KH04') datMoc(ctx, 'C1.2');
  if (id === 'KH05') datMoc(ctx, 'C1.5');
  if (g.rooms.KH06 && g.rooms.KH07) datMoc(ctx, 'C1.7');
  if (id === 'ENG1') datMoc(ctx, 'C1.9');
  return xong(ctx);
}

// Đã đọc màn hết chương. Chưa bấm thì tải lại vẫn thấy.
export function xemHetChuong(ctx) {
  if (!ctx.game?.milestones['C1.9']) return tu('Chưa hết chương');
  ctx.game.flags.daXemKet = true;
  return xong(ctx);
}

const capHienTai = (g, target) => (target.startsWith('TOL-') ? g.equipment[target] ?? 0 : g.suit[{ Oxygen: 'oxygen', Cargo: 'cargo', Thruster: 'thruster', Suit: 'suit' }[target]]);

export function kiemNangCap(ctx, id, { cheThieu = false } = {}) {
  const u = ctx.c1.UpgradeLevel.find((x) => x.UpgradeLevelID === id);
  const ct = congThuc(ctx, u.CostRecipeID);
  const them = { tally: u.PriceAmount, inputs: ct.inputs };
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo, them);
  const cap = capHienTai(ctx.game, u.TargetID);
  if (cap >= u.ToLevel) return tu('Đã nâng', { ...them, xong: true });
  if (cap !== u.FromLevel) return tu('Chưa có trang bị này', them);
  if (!ctx.game.rooms.KH05) return tu('Cần sửa Xưởng', them);
  const banVe = TRANG_BI[u.TargetID]?.blueprint;
  if (!cap && banVe && !ctx.game.blueprints.includes(banVe)) return tu('Cần bản thiết kế', them);
  const kh = keHoach(ctx, ct.inputs, 1, { cheThieu });
  const thieu = kh.thieu.map((t) => `${t.qty} ${tenVat(ctx, t.itemId)}`);
  if (ctx.game.tally < u.PriceAmount) thieu.unshift(`${u.PriceAmount - ctx.game.tally} Tally`);
  return thieu.length ? tu(`Thiếu ${thieu.join(', ')}`, { ...them, ...kh }) : { ok: true, ...them, ...kh };
}

export function nangCap(ctx, id, chon = {}) {
  const k = kiemNangCap(ctx, id, chon);
  if (!k.ok) return k;
  const u = ctx.c1.UpgradeLevel.find((x) => x.UpgradeLevelID === id);
  const g = ctx.game;
  g.storage.items = k.kho;
  g.tally -= u.PriceAmount;
  if (u.TargetID.startsWith('TOL-')) g.equipment[u.TargetID] = u.ToLevel;
  else g.suit[u.TargetID.toLowerCase()] = u.ToLevel;
  // Dụng cụ mới thì tự vào ô trống của Toolbelt, hết ô thì để người chơi tự đổi.
  const o = [1, 2, 3].find((i) => !g.loadout[i]);
  if (!u.FromLevel && o && !g.loadout.includes(u.TargetID) && trangBiChonDuoc(ctx).includes(u.TargetID)) g.loadout[o] = u.TargetID;
  ctx.events.emit('game:che', { nangCap: true });
  return xong(ctx);
}

// ---- Trang bị mang theo ----

// Trang bị chọn được vào ô 2 đến 4. Chìa không chiếm ô.
export const trangBiChonDuoc = (ctx) => Object.keys(ctx.game.equipment).filter((id) => id !== 'TOL-601' && !TRANG_BI[id]?.chia).sort();

export function datLoadout(ctx, o, id) {
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo);
  if (!(o >= 1 && o <= 3)) return tu('Ô 1 luôn là Plasma Tether');
  if (id !== null && !trangBiChonDuoc(ctx).includes(id)) return tu('Chưa có trang bị này');
  const l = ctx.game.loadout;
  const cu = l.indexOf(id);
  if (id !== null && cu > 0) l[cu] = l[o]; // đang ở ô khác thì đổi chỗ
  l[o] = id;
  return xong(ctx);
}

export const binhToiDa = (ctx) => Math.min(ctx.c1.so.OxygenConsumable['CON-101'].MaxCarryPerTrip, coTrongKho(ctx, 'CON-101'));

export function datBinh(ctx, n) {
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo);
  if (!(Number.isInteger(n) && n >= 0 && n <= binhToiDa(ctx))) return tu('Không đủ bình');
  ctx.game.bottles = n;
  return xong(ctx);
}

// ---- Ngày và pha ----

export function kiemXuatPhat(ctx) {
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo);
  const g = ctx.game;
  if (g.phase === 'sleep') return tu('Đến giờ ngủ');
  if (g.phase === 'evening' && !g.milestones['C1.8']) return tu('Đi đêm mở sau đơn hướng dẫn');
  return { ok: true, night: g.phase === 'evening' };
}

export function kiemBoQua(ctx) {
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo);
  if (ctx.game.phase === 'morning') return tu('Buổi sáng không bỏ qua được');
  if (ctx.game.phase === 'sleep') return tu('Đến giờ ngủ');
  return { ok: true };
}

export function boQua(ctx) {
  const k = kiemBoQua(ctx);
  if (!k.ok) return k;
  ctx.game.phase = PHA_SAU[ctx.game.phase];
  return xong(ctx);
}

export function kiemNgu(ctx) {
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo);
  return ['evening', 'sleep'].includes(ctx.game.phase) ? { ok: true } : tu('Chưa tới tối');
}

export function ngu(ctx) {
  const k = kiemNgu(ctx);
  if (!k.ok) return k;
  const g = ctx.game;
  g.day += 1;
  g.phase = 'morning';
  g.shopStock = {};
  g.lastResult = null;
  delete g.flags.notice;
  return xong(ctx);
}

// ---- Chuyến ----

// Chuyến đầu của mọi lượt chơi mới dùng một map chọn sẵn, đủ chỗ học từng thao tác (demo-d4.md bước 9). Đổi bộ ghép hay chỗ đặt quái thì dò lại bằng tools/do-seed-dau.mjs,
// rồi chạy choi.test và trang-bi.test: có map đủ đồ mà người máy vẫn về tay không.
export const SEED_DAU = 47;
export function seedChuyen(saveSeed, tripIndex) {
  if (tripIndex === 1) return SEED_DAU;
  let h = (saveSeed ^ Math.imul(tripIndex, 0x9e3779b1)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  return (h ^ (h >>> 13)) >>> 0;
}

export function xuatPhat(ctx) {
  const k = kiemXuatPhat(ctx);
  if (!k.ok) return k;
  const g = ctx.game;
  const binh = Math.min(g.bottles, binhToiDa(ctx));
  if (binh) g.storage.items['CON-101'] -= binh;
  if (!g.storage.items['CON-101']) delete g.storage.items['CON-101'];
  g.tripIndex += 1;
  g.where = 'trip';
  g.flags.night = k.night;
  g.lastResult = null;
  delete g.flags.notice;

  const p = cua(ctx);
  p.dangXuat = true; // chuyến cũ còn dở bị đóng khi nạp map, không tính vào chuyến mới
  try {
    apSo(ctx, binh);
    ctx.events.emit('game:launch', { night: k.night });
    ctx.events.emit('map:request', { layout: 'seed', seed: seedChuyen(g.saveSeed, g.tripIndex) });
  } finally {
    p.dangXuat = false;
  }
  // Người đã cứu thì buồng không còn ở Cinder.
  for (const [id, b] of Object.entries(BUONG)) {
    if (g.milestones[b.moc] && ctx.tow && !ctx.tow.pods.some((x) => x.id === id)) ctx.tow.pods.push({ id, x: 0, z: 0, delivered: true });
  }
  ctx.events.emit('portal:lock', { id: 'cinder-enter', locked: !g.rooms.KH04, text: 'Cần sửa Khoang neo' });
  return xong(ctx, { binh });
}

const laDoHoc = (id) => id.startsWith('BPR-');

function nhanDo(g, itemId, qty) {
  if (laDoHoc(itemId)) { if (!g.blueprints.includes(itemId)) g.blueprints.push(itemId); return; }
  if (itemId.startsWith('TOL-')) { g.equipment[itemId] ??= 1; return; }
  g.storage.items[itemId] = (g.storage.items[itemId] ?? 0) + qty;
}
const nhanMau = (g, m) => g.storage.specimens.push({ ...m, uid: `${g.tripIndex}-${m.uid}` });

function ketThuc(ctx, outcome, exitKind, cargo) {
  const g = ctx.game;
  const stacks = (cargo?.stacks ?? []).filter((s) => s.qty > 0).map(({ itemId, qty }) => ({ itemId, qty }));
  const specimens = (cargo?.specimens ?? []).map((m) => ({ ...m }));
  const kq = { outcome, exitKind, stacks, specimens, rescued: [], tripIndex: g.tripIndex, day: g.day, phase: g.phase };

  if (outcome === 'extracted') {
    for (const s of stacks) nhanDo(g, s.itemId, s.qty);
    for (const m of specimens) nhanMau(g, m);
    // Mẫu sống ba sao đầu tiên về trạm: Ingrid khen, khi cô đã ở trạm.
    if (!g.flags.daKhenMau && g.milestones['C1.4'] && specimens.some((m) => m.live && m.star >= 3)) {
      g.flags.daKhenMau = true;
      xepCanh(g, 'khen-mau');
    }
    // Bình mang đi nằm ở người, không nằm trong stacks của Cargo (src/gear/cargo.mjs chỉ cộng kg): trả về kho.
    const binh = ctx.player?.bottles ?? 0;
    if (binh) nhanDo(g, 'CON-101', binh);
    for (const pod of ctx.tow?.pods ?? []) {
      const b = BUONG[pod.id];
      if (pod.delivered && b && datMoc(ctx, b.moc)) {
        kq.rescued.push(b.ten);
        g.flags.notice = `${b.ten} đã tỉnh. Đạt mốc: ${MOC[b.moc]}`;
      }
    }
  } else if (outcome === 'failed') {
    g.flags.soHong = (g.flags.soHong ?? 0) + 1;
    // Thua khi trận Scrapmaw đang chạy: lần sau nó báo đòn lâu hơn (72a).
    if (['p1', 'transition', 'p2'].includes(ctx.boss?.state)) g.flags.bossThua = (g.flags.bossThua ?? 0) + 1;
    // Vật nhiệm vụ không mất hẳn (D-EXP-32, xuất hiện lại ở chỗ lấy) nên không nằm trong phần để chọn.
    const chon = [...stacks.filter((s) => !laNhiemVu(ctx, s.itemId)).map((s) => ({ itemId: s.itemId })), ...specimens.map((m) => ({ specimen: m }))];
    g.pendingKeep = chon.length ? chon : null;
  }
  g.lastResult = kq;
  g.phase = PHA_SAU[g.phase];
  g.where = 'station';
  g.flags.night = false;
}

// Thất bại: giữ một đơn vị, phần còn lại mất. i là null thì không giữ gì.
export function giuMot(ctx, i) {
  const g = ctx.game;
  if (!g?.pendingKeep) return tu('Không có gì để chọn');
  const m = i === null ? null : g.pendingKeep[i];
  if (i !== null && !m) return tu('Không có món này');
  if (m?.specimen) nhanMau(g, m.specimen);
  else if (m) nhanDo(g, m.itemId, 1);
  g.lastResult.kept = m;
  g.pendingKeep = null;
  ctx.events.emit('cargo:keep', m?.specimen ? { uid: m.specimen.uid } : m ? { itemId: m.itemId } : {});
  return xong(ctx);
}

export function boChuyen(ctx) {
  if (ctx.game?.where !== 'trip') return tu('Không ở trong chuyến');
  ctx.events.emit('trip:reset', {});
  return { ok: true };
}

// ---- Shop ----

export function kiemMua(ctx, id) {
  const e = ctx.c1.ShopEntry.find((x) => x.ShopEntryID === id);
  const them = { gia: e.PriceAmount, soLuong: e.PurchaseQuantity };
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo, them);
  const g = ctx.game;
  if (!g.rooms.KH06) return tu('Cần sửa Khoang liên lạc', them);
  if (e.StockMode === 'GuaranteedRequired' && !g.milestones['C1.8']) return tu('Mở sau đơn hướng dẫn', them);
  if (e.LifetimePurchaseLimit && (g.flags.daMua?.[id] ?? 0) >= e.LifetimePurchaseLimit) return tu('Đã mua', { ...them, xong: true });
  if (e.DailyStockLimit) {
    them.con = e.DailyStockLimit - (g.shopStock[id] ?? 0);
    if (them.con <= 0) return tu('Hết hàng hôm nay', them);
  }
  return g.tally < e.PriceAmount ? tu(`Cần ${e.PriceAmount} Tally`, them) : { ok: true, ...them };
}

export function mua(ctx, id) {
  const k = kiemMua(ctx, id);
  if (!k.ok) return k;
  const e = ctx.c1.ShopEntry.find((x) => x.ShopEntryID === id);
  const g = ctx.game;
  g.tally -= e.PriceAmount;
  g.shopStock[id] = (g.shopStock[id] ?? 0) + 1;
  g.flags.daMua = { ...g.flags.daMua, [id]: (g.flags.daMua?.[id] ?? 0) + 1 };
  nhanDo(g, e.ItemID, e.PurchaseQuantity);
  ctx.events.emit('game:mua', {});
  return xong(ctx);
}

// ---- Giờ giao thương ----

export function kiemMoPhien(ctx) {
  const lyDo = oTram(ctx);
  if (lyDo) return tu(lyDo);
  const g = ctx.game;
  if (!g.rooms.KH06 || !g.rooms.KH07) return tu('Cần sửa Khoang liên lạc và Cảng');
  if (g.phase !== 'evening') return tu(g.phase === 'sleep' ? 'Đến giờ ngủ' : 'Cảng mở vào buổi tối');
  return { ok: true };
}

// Trừ nguyên liệu một lần rồi giao phiên cho src/trade.
export function moPhien(ctx, menu) {
  const k = kiemMoPhien(ctx);
  if (!k.ok) return k;
  const p = planMenu(ctx, menu);
  if (!p.ok) return tu(p.lyDo, { missing: p.missing });
  const g = ctx.game;
  const stage = stageOf(ctx);
  Object.assign(g, { storage: p.storage, where: 'port', lastTrade: null, lastResult: null });
  delete g.flags.notice;
  xong(ctx);
  ctx.events.emit('trade:start', { menu, stage, fromStock: p.fromStock });
  return { ok: true };
}

function ketPhien(ctx, { tally = 0, rp = 0, sold = {}, leftover = {}, report = {} } = {}) {
  const g = ctx.game;
  const rpTruoc = g.rp;
  g.tally += tally;
  g.rp = Math.max(ctx.c1.so.Reputation.c1.MinRP, g.rp + rp);
  g.hangCaoNhat = Math.max(g.hangCaoNhat, hangTu(g.rp));
  for (const [key, n] of Object.entries(leftover)) if (n > 0) nhanDo(g, key, n);
  if (report.disposed) g.flags.disposed = true;
  if (report.cooled) g.flags.cooled = true;
  if (report.delivered) datMoc(ctx, 'C1.8');
  g.lastTrade = { ...report, tally, sold, leftover, rpTruoc, rpSau: g.rp, day: g.day };
  g.flags.soPhien = (g.flags.soPhien ?? 0) + 1;
  Object.assign(g, { where: 'station', phase: 'sleep' });
  xong(ctx);
}

// Một dòng nhiệm vụ hiện tại.
export function nhiemVu(ctx) {
  const g = ctx.game;
  if (!g) return '';
  // Đang đánh Scrapmaw thì chỉ nói việc trước mắt.
  if (ctx.boss?.state === 'p1') return `Xúc tu còn ${ctx.boss.anchors.filter((a) => !a.broken).length}/${ctx.boss.anchors.length}`; // một dòng, không che miệng boss
  if (ctx.boss?.state === 'p2') return 'Dụ nó đâm vào tường rồi bắn lõi';
  if (!g.rooms.KH04) return 'Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang neo';
  if (!g.milestones['C1.4']) return 'Vào Station Cinder, móc buồng của Ingrid và kéo về Bến kéo';
  if (!g.rooms.KH05) return 'Sửa Xưởng';
  if (!g.equipment['TOL-401'] && !g.milestones['C1.6']) return 'Chế Bộ kích nguồn ở Xưởng';
  if (!g.milestones['C1.6']) return 'Vào Cinder, qua cửa khóa nguồn, kéo buồng của Linh về Bến kéo';
  if (!g.rooms.KH06 || !g.rooms.KH07) return 'Sửa Khoang liên lạc và Cảng';
  if (!g.milestones['C1.8']) return g.phase === 'evening' ? 'Mở phiên hướng dẫn ở Cảng, giao một Hàng phế liệu cho Tikko' : 'Chờ tới pha Tối rồi mở phiên hướng dẫn cho Tikko';
  if (g.rooms.ENG1) return 'Động cơ giai đoạn 1 đã lắp. Hết chương 1';
  const thieu = [];
  // Đồ đang trong Cargo tính là đã có, chỉ còn mang về.
  const mang = (id) => (g.where === 'trip' ? (ctx.cargo?.stacks ?? []).reduce((s, d) => s + (d.itemId === id ? d.qty : 0), 0) : 0);
  const co = (id) => coTrongKho(ctx, id) + mang(id);
  let canMang = false;
  if (!coTrongKho(ctx, 'ENG-101')) thieu.push('Van tiết lưu (mua ở Shop bằng Tally)');
  if (!co('SMP-191')) thieu.push('lõi của Scrapmaw (khu sâu Cinder)');
  for (const i of congThuc(ctx, KHOANG.ENG1.congThuc).inputs) {
    if (i.itemId !== 'ENG-101' && i.itemId !== 'SMP-191' && co(i.itemId) < i.qty) thieu.push(`${tenVat(ctx, i.itemId)} ${co(i.itemId)}/${i.qty}`);
    if (coTrongKho(ctx, i.itemId) < i.qty && mang(i.itemId)) canMang = true;
  }
  const veTram = canMang ? 'Mang đồ trong Cargo về trạm' : '';
  if (thieu.length) return `Lắp động cơ, còn thiếu: ${thieu.join(', ')}${veTram && `. ${veTram}`}`;
  return veTram ? `${veTram} để lắp động cơ` : 'Sửa Động cơ giai đoạn 1';
}

export async function init(ctx) {
  ctx.game = null;
  phu.delete(ctx);
  if (!ctx.c1) {
    try { ctx.c1 = await napC1(); } catch (err) { ctx.c1 = null; console.error(`Không đọc được bộ số chương 1: ${err.message}`); }
  }
  ctx.events.on('trip:end', ({ state, exitKind } = {}) => {
    if (ctx.game?.where !== 'trip' || cua(ctx).dangXuat) return;
    ketThuc(ctx, state, exitKind, ctx.cargo);
    xong(ctx);
  });
  ctx.events.on('trade:end', (data) => { if (ctx.game?.where === 'port') ketPhien(ctx, data); });
  ctx.events.on('scene:changed', ({ to } = {}) => {
    const g = ctx.game;
    if (g?.where !== 'trip' || to !== 'cinder') return;
    if (datMoc(ctx, 'C1.3')) xong(ctx);
    if (g.flags.cuaD1 || g.milestones['C1.6']) ctx.events.emit('door:open', { id: 'D1' }); // bản lưu cũ đã cứu Linh là đã mở
    if (g.milestones['C1.8']) ctx.events.emit('door:open', { id: 'D2' });
  });
  // Kích nguồn ở trụ thì cửa mở mãi. Phím thử 1, 2, 3 không ghi vào bản lưu.
  ctx.events.on('door:open', ({ id, by } = {}) => {
    if (ctx.game?.where !== 'trip' || id !== 'D1' || by !== 'socket') return;
    ctx.game.flags.cuaD1 = true;
    xong(ctx);
  });
  ctx.events.on('boss:down', () => {
    if (!ctx.game) return;
    ctx.game.flags.bossDown = true;
    xong(ctx);
  });
}

export function step() {}
