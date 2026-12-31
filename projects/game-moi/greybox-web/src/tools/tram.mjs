// Mô hình và thao tác của màn mở đầu, màn trạm và các màn con, kết quả chuyến, tạm dừng.
// Phần dựng nằm ở src/ui/man/ (GIAO-DIEN.md). moHinhTram trả màn đang phải hiện:
//   { loai, man, mo }   man là module màn (null khi đi trong trạm), mo là mô hình thuần
// hanhDong(ctx, ui, viec) là mọi thao tác bấm được, test gọi thẳng không cần DOM.
//   viec = { ve(), bao(chu, muc), veMoDau(), tinhTrangLuu(), choiMoi(), choiTiep(), bayThu(), banDo(mo), dongCargo() }
import { laDev } from '../data/dev.mjs';
import * as manCaiDat from '../ui/man/cai-dat.mjs';
import { nhanVat, mayManCham, giuHayBam } from '../data/cai-dat.mjs';
import * as manTinhDay from '../ui/man/tinh-day.mjs';
import * as manPhim from '../ui/phim-mo-dau.mjs';
import * as manThoai from '../ui/man/thoai.mjs';
import { KHACH_VIP, GHI_CHU_TIKKO, CANH, CANH_FIZZO, NOI, cauNoi, canhCua, THE_CHUONG_1 } from '../data/thoai.mjs';
import * as manNeo from '../ui/man/neo.mjs';
import { KET, THUA, CACH_CHAM, BAT_YEU } from '../data/chi-dan.mjs';
import { VIP, batVip, congThucVip } from '../game/fizzo.mjs';
import { GIAY_VONG } from '../render/canh-vip.mjs';
import * as game from '../game/index.mjs';
import { xongHinhTikko } from './chi-dan.mjs';
import { mucTieu, khoangCanSua } from '../game/muc-tieu.mjs';
import * as manMoDau from '../ui/man/mo-dau.mjs';
import * as manCuaKhi from '../ui/man/cua-khi.mjs';
import * as manKho from '../ui/man/kho.mjs';
import * as manXuong from '../ui/man/xuong.mjs';
import * as manShop from '../ui/man/shop.mjs';
import * as manKhoang from '../ui/man/khoang.mjs';
import * as manSoTay from '../ui/man/so-tay.mjs';
import * as manKetChuyen from '../ui/man/ket-chuyen.mjs';
import * as manNgu from '../ui/man/ngu.mjs';
import * as manTamDung from '../ui/man/tam-dung.mjs';
import * as manBanDo from '../ui/man/ban-do.mjs';
import * as manHetChuong from '../ui/man/het-chuong.mjs';
import * as manCargo from '../ui/man/cargo.mjs';
import * as manBuoiToi from '../ui/man/buoi-toi.mjs';
import * as manChuanBi from '../ui/man/chuan-bi-ban.mjs';
import * as manBaoCaoPhien from '../ui/man/bao-cao.mjs';
import { mauBanDo, vatTrenBanDo, khungBanDo } from './logic.mjs';

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const { KHOANG, MOC, LOAI, TRANG_BI, TEN_PHA } = game;

export const tenMau = (m) => `${LOAI[m.speciesId] ?? 'Driftlife'} ${m.live ? `sống ${m.star} sao` : 'chết'} (${so(m.kg)} kg)`;
const lyDoMan = (lyDo) => (lyDo === 'Thiếu vật liệu' ? 'Không đủ vật liệu' : lyDo ?? null);
// Băng chỉ cắt được bằng Thermal Cutter: thiếu băng hay nước mà chưa có món đó thì nói luôn cách lấy.
const BANG_NUOC = ['RES-105', 'COM-105'];
const dongVatLieu = (ctx, inputs, n = 1) => inputs.map((i) => {
  const [co, can] = [game.coTrongKho(ctx, i.itemId), i.qty * n];
  return { ten: game.tenVat(ctx, i.itemId), co, can, phu: co < can && BANG_NUOC.includes(i.itemId) && !ctx.game.equipment['TOL-605'] ? `Lấy từ băng, cần ${TRANG_BI['TOL-605'].ten}` : undefined };
});
const kgMon = (ctx, id) => Number(ctx.c1.ItemDefinition.find((v) => v.ItemDefinitionID === id)?.UnitWeightKg ?? 0);

// ---- UI-53 ----
function moThoai(ctx, ui) {
  const ds = canhCua(ctx.game, game.canhDau(ctx));
  const i = Math.min(ui.cau ?? 0, ds.length - 1);
  const { ma, ten, cau, mat, im } = ds[i];
  const ra = { ten, cau, mat, im, cuoi: i === ds.length - 1 };
  if (ma !== 'VO_FIZ_09' || !ctx.render) return ra;
  // Trước câu "Nó chạy!" cất hộp thoại, tên lửa bay một vòng quanh cảng (ba sao thì hai). Chạm để bỏ qua đoạn bay.
  const vong = ctx.game.flags.fizzo?.baSao ? 2 : 1;
  ctx.render.bayVip ??= { tu: performance.now(), giay: GIAY_VONG * vong, vong };
  return { ...ra, im: GIAY_VONG * vong, boQua: () => { ctx.render.bayVip = { ...ctx.render.bayVip, tu: -1e9 }; } };
}

// ---- UI-01 ----
// Thoát giữa chuyến là bỏ chuyến (ky-thuat.md, luật 18c). Câu chữ tạm, gd-ux sửa sau.
export const cauBoChuyen = (pha) => `Chuyến dở đã tính là thất bại. Giờ là pha ${pha}`;
function moMoDau(ctx, ui, viec) {
  const tinh = viec.tinhTrangLuu();
  return {
    luu: tinh.loai,
    ghiChu: tinh.loai === 'co' ? `Lần lưu: Ngày ${tinh.day}, ${TEN_PHA[tinh.phase]}` : tinh.loai === 'hong' ? tinh.lyDo : 'Chương 1, chơi một mình',
    canhBao: tinh.where === 'trip' ? `Chuyến đang dở. Chơi tiếp sẽ về trạm, mất đồ của chuyến này và tính là đã dùng pha ${TEN_PHA[tinh.phase]}` : null,
    dev: laDev(),
    lyDoMoi: ctx.c1 ? null : 'Chưa đọc được bộ số chương 1',
    hoi: !!ui.hoiGhiDe,
    giu: !!viec.dangGiu?.(), // đang giữ ván thật của bảng cheat
  };
}

// ---- UI-10 ----
// Khoang vẽ bằng tranh đã sửa. Bốn chỗ có sẵn thì luôn chạy.
// Buồng ngủ đông chỉ dùng tranh hai buồng mở khi đã cứu cả Ingrid lẫn Linh (Art 2026-12-24).
const khoangDaSua = (ctx) => O_TRAM.filter((id) => (id === 'ngu' ? ctx.game.milestones['C1.4'] && ctx.game.milestones['C1.6'] : !KHOANG[id] || ctx.game.rooms[id]));
const O_TRAM = ['KH06', 'ngu', 'KH07', 'kho', 'giua', 'KH05', 'KH04', 'cuakhi', 'ENG1'];
const TEN_O = { ngu: 'Buồng ngủ đông', kho: 'Kho', cuakhi: 'Cửa khí', giua: 'Trung tâm kết nối', ENG1: 'Động cơ chính' };
const GHI_O = { ngu: 'Sang ngày mới', kho: 'Kho chung', cuakhi: 'Ra ngoài bãi vỡ' };

function moTram(ctx) {
  const g = ctx.game;
  const { cau, dich: toi, phong } = mucTieu(ctx);
  const o = O_TRAM.map((id) => {
    const k = KHOANG[id];
    const goc = { id, ten: TEN_O[id] ?? k.ten, mucTieu: id === toi, bam: id !== 'giua' };
    if (id === 'giua') return { ...goc, trangThai: '', ghiChu: null };
    if (!k) return { ...goc, trangThai: '✓ Hoạt động', ghiChu: GHI_O[id] };
    if (g.rooms[id]) return { ...goc, trangThai: '✓ Hoạt động', ghiChu: id === 'KH07' ? `Hạng cảng ${game.hangTu(g.rp)} (${g.rp} RP)` : k.moKhiXong };
    const khoa = game.khoaMoc(g, k);
    return { ...goc, dau: khoa ? 'khoa' : game.kiemSua(ctx, id).ok ? 'duoc' : 'hong', trangThai: '✕ Hỏng', ghiChu: khoa ? k.thieuMoc : `Sửa xong mở: ${k.moKhiXong}` };
  });
  // Vật liệu còn thiếu của phòng đang là mục tiêu.
  const thieu = phong ? dongVatLieu(ctx, game.kiemSua(ctx, phong).inputs) : [];
  return { tieuDe: `Station Ember - Ngày ${g.day}, pha ${TEN_PHA[g.phase]}`, ngay: g.day, pha: g.phase, tally: g.tally, daSua: khoangDaSua(ctx), nhiemVu: cau, dich: toi, baoMoc: g.flags.notice ?? null, loiLuu: game.loiLuu(ctx) ?? null, thieu, o };
}

// ---- UI-11 ----
const oDangChon = (ctx, ui) => ui.oChon ?? ([1, 2, 3].find((i) => !ctx.game.loadout[i]) ?? 1);

function moCuaKhi(ctx, ui) {
  const g = ctx.game;
  const k = game.kiemXuatPhat(ctx);
  const chon = oDangChon(ctx, ui);
  const toiDa = game.binhToiDa(ctx);
  return {
    phu: ({ morning: 'Chuyến sáng', afternoon: 'Chuyến chiều', evening: 'Chuyến đêm' })[g.phase] ?? 'Đến giờ ngủ',
    xuatPhat: { chu: g.phase === 'evening' ? 'Đi đêm' : 'Sẵn sàng', ok: k.ok, lyDo: k.ok ? null : k.lyDo },
    boDo: {
      oxy: ctx.c1.so.OxygenProfile[`oxy_lv${g.suit.oxygen}`].OxygenCapacity,
      kg: ctx.c1.so.CargoStats[`cargo_lv${g.suit.cargo}`].CapacityKg,
      tocDo: ctx.c1.so.PlayerMovement[`thruster_lv${g.suit.thruster}`].MaxMoveSpeed ?? ctx.params['PlayerMovement.MaxMoveSpeed'],
    },
    binh: { n: Math.min(g.bottles, toiDa), max: toiDa, kho: game.coTrongKho(ctx, 'CON-101') },
    bom: g.oxy == null ? null : { phan: game.oxyPhan(ctx), buoc: (dt) => game.bomOxy(ctx, dt), nghi: () => game.ghiLuu(ctx), bamMot: giuHayBam() === 'bam' },
    o: [0, 1, 2, 3].map((i) => ({ so: i + 1, ten: g.loadout[i] ? TRANG_BI[g.loadout[i]].ten : 'Trống', khoa: i === 0, chon: i === chon })),
    kho: game.trangBiChonDuoc(ctx).map((id) => ({ id, ten: TRANG_BI[id].ten, daDeo: g.loadout.includes(id) })),
  };
}

// ---- UI-13, UI-16 ----
const CONG_THUC_XUONG = (ctx) => {
  const ds = ctx.c1.Recipe.filter((r) => r.OutputID && ['Refine', 'Craft', 'Quest'].includes(r.Use));
  for (const v of VIP) {
    const mon = congThucVip(ctx, v);
    if (mon) ds.push(mon);
  }
  return ds;
};
const TEN_NANG = { Oxygen: 'Bình Oxy bộ đồ', Cargo: 'Cargo', Thruster: 'Thruster', Suit: 'Vỏ bộ đồ' };
export const tenNang = (u) => TEN_NANG[u.TargetID] ?? TRANG_BI[u.TargetID]?.ten ?? u.TargetID;

function cheToiDa(ctx, id) {
  let n = 0;
  while (n < 99 && game.kiemChe(ctx, id, n + 1).ok) n++;
  return n;
}

// Hỏi trước khi tinh chế phần thiếu: chế gì trước, trừ gì. k là kết quả kiểm với cheThieu.
const hoiThieu = (ctx, k, cau, chu, them = []) => ({
  cau, chu,
  tinhChe: k.cheTruoc.map((c) => `${c.n} ${game.tenVat(ctx, c.outputId)}`).join(', '),
  tru: Object.entries(ctx.game.storage.items).map(([id, q]) => [id, q - (k.kho[id] ?? 0)]).filter(([, q]) => q > 0)
    .map(([id, q]) => `${game.tenVat(ctx, id)} x${q}`).concat(them).join(', '),
});

function moXuong(ctx, ui) {
  const g = ctx.game;
  const x = ui.xuong ?? {};
  if (x.the === 'nang') {
    // Mỗi món một dòng: bậc kế tiếp, hết bậc thì bậc cuối.
    const bang = ctx.c1.UpgradeLevel;
    const ds = [...new Set(bang.map((u) => u.TargetID))].map((dich) => {
      const bac = bang.filter((u) => u.TargetID === dich).sort((a, b) => a.FromLevel - b.FromLevel).map((u) => ({ u, k: game.kiemNangCap(ctx, u.UpgradeLevelID) }));
      const d = bac.find(({ k }) => !k.xong) ?? bac.at(-1);
      return { ...d, thieu: d.k.ok || d.k.xong ? null : game.kiemNangCap(ctx, d.u.UpgradeLevelID, { cheThieu: true }) };
    });
    const dang = ds.find((d) => d.u.TargetID === bang.find((u) => u.UpgradeLevelID === x.nang)?.TargetID) ?? ds[0];
    const cheThieu = !!dang.thieu?.ok;
    return {
      the: 'nang',
      hoi: x.hoi && cheThieu ? hoiThieu(ctx, dang.thieu, `Tinh chế phần thiếu rồi nâng cấp ${tenNang(dang.u)}?`, 'Nâng cấp', [`${dang.u.PriceAmount} Tally`]) : null,
      ds: ds.map(({ u, k, thieu }) => ({
        id: u.UpgradeLevelID, dich: u.TargetID, ten: tenNang(u), chon: u === dang.u, xong: !!k.xong,
        trangThai: k.xong ? 'Tối đa' : `${u.PriceAmount} Tally`, khoa: !k.xong && /thiết kế/.test(k.lyDo ?? ''),
        muc: k.xong || k.ok ? 'dat' : thieu.ok ? 'canh' : 'thieu',
      })),
      chiTiet: {
        id: dang.u.UpgradeLevelID, dich: dang.u.TargetID, moi: !dang.u.FromLevel, ten: tenNang(dang.u), xong: !!dang.k.xong, cheThieu, hieuUng: dang.u.Effect, vatLieu: dongVatLieu(ctx, dang.k.inputs),
        tally: dang.u.PriceAmount, coTally: g.tally, ok: dang.k.ok, lyDo: dang.k.ok ? null : dang.k.xong ? 'Tối đa' : dang.k.lyDo,
      },
    };
  }
  const ds = CONG_THUC_XUONG(ctx);
  const r = ds.find((c) => c.RecipeID === x.id) ?? ds[0];
  const dong = ds.map((c) => {
    const coBan = g.equipment[c.OutputID];
    const k = game.kiemChe(ctx, c.RecipeID);
    const trangThai = coBan ? 'Đã có' : k.ok ? 'Đủ' : game.kiemChe(ctx, c.RecipeID, 1, { cheThieu: true }).ok ? 'Đủ nếu tinh chế' : lyDoMan(k.lyDo) === 'Không đủ vật liệu' ? 'Thiếu' : k.lyDo;
    return { id: c.RecipeID, ten: game.tenVat(ctx, c.OutputID), khoa: !coBan && !k.ok && /thiết kế/.test(k.lyDo ?? ''), trangThai, muc: coBan || k.ok ? 'dat' : trangThai === 'Đủ nếu tinh chế' ? 'canh' : 'thieu', chon: c === r };
  });
  if (!r) return { the: 'che', hoi: null, ds: dong, chiTiet: null };
  const max = cheToiDa(ctx, r.RecipeID);
  const n = Math.max(1, Math.min(x.n ?? 1, Math.max(1, max)));
  const k = game.kiemChe(ctx, r.RecipeID, n);
  const thieu = k.ok ? null : game.kiemChe(ctx, r.RecipeID, n, { cheThieu: true });
  const cheThieu = !!thieu?.ok && thieu.cheTruoc.length > 0;
  const hoi = x.hoi && cheThieu ? hoiThieu(ctx, thieu, `Chế phần thiếu rồi chế ${game.tenVat(ctx, r.OutputID)}?`, 'Chế') : null;
  return {
    the: 'che', hoi, ds: dong,
    chiTiet: {
      id: r.RecipeID, ten: game.tenVat(ctx, r.OutputID), coSan: game.coTrongKho(ctx, r.OutputID), vatLieu: dongVatLieu(ctx, r.inputs, n),
      n, max, ok: k.ok, lyDo: k.ok ? null : lyDoMan(k.lyDo), cheThieu,
    },
  };
}

// ---- UI-15 ----
function moShop(ctx, ui) {
  const g = ctx.game;
  const ds = ctx.c1.ShopEntry.map((e) => ({ e, k: game.kiemMua(ctx, e.ShopEntryID) }))
    .sort((a, b) => Number(!!b.e.RequiredForProgression) - Number(!!a.e.RequiredForProgression));
  const dang = ds.find((d) => d.e.ShopEntryID === ui.shopChon) ?? ds[0];
  return {
    tally: g.tally,
    ds: ds.map(({ e, k }) => ({
      id: e.ShopEntryID, ten: game.tenVat(ctx, e.ItemID), tienTrinh: !!e.RequiredForProgression, chon: e === dang.e,
      phu: k.xong ? 'Đã mua' : k.con !== undefined && k.con <= 0 ? 'Hết hàng hôm nay' : `${e.PriceAmount} Tally${k.con === undefined ? '' : `, còn ${k.con}`}`,
      muc: k.ok || k.xong ? null : 'thieu',
    })),
    chiTiet: dang && {
      id: dang.e.ShopEntryID, ten: `${game.tenVat(ctx, dang.e.ItemID)} x${dang.e.PurchaseQuantity}`, gia: dang.e.PriceAmount,
      coSan: game.coTrongKho(ctx, dang.e.ItemID), sau: g.tally - dang.e.PriceAmount,
      ok: dang.k.ok, lyDo: dang.k.ok ? null : dang.k.lyDo.startsWith('Cần ') && dang.k.lyDo.endsWith('Tally') ? 'Không đủ Tally' : dang.k.lyDo,
    },
  };
}

// ---- UI-17, UI-18 ----
function moKhoang(ctx, id) {
  const k = KHOANG[id];
  const kiem = game.kiemSua(ctx, id);
  const ds = dongVatLieu(ctx, kiem.inputs);
  let nhom = [{ ten: null, ds }];
  if (id === 'ENG1') {
    const tach = (itemId) => kiem.inputs.findIndex((i) => i.itemId === itemId);
    const van = tach('ENG-101');
    const loi = tach('SMP-191');
    nhom = [
      { ten: 'Van tiết lưu', ds: ds.filter((_, i) => i === van) },
      { ten: 'Lõi của Scrapmaw', ds: ds.filter((_, i) => i === loi) },
      { ten: 'Vật liệu', ds: ds.filter((_, i) => i !== van && i !== loi) },
    ];
  }
  return { id, ten: k.ten, moKhiXong: k.moKhiXong, viec: id === 'ENG1' ? 'Lắp giai đoạn' : 'Sửa', ok: kiem.ok, lyDo: kiem.ok ? null : lyDoMan(kiem.lyDo), nhom };
}

// ---- UI-19 ----
const CACH_CHOI = [
  { id: 'vong', ten: 'Kiếm Tally và nâng cấp', noi: ['Ra ngoài khai thác, mang tài nguyên về Kho', 'Xưởng, thẻ Chế: tinh chế đồ thô thành vật liệu', 'Buổi tối mở cảng bán hàng lấy Tally', 'Xưởng, thẻ Nâng cấp: dùng Tally và đồ tinh chế để có dụng cụ mới, đồ tốt hơn'] },
  { id: 'bay', ten: 'Bay', noi: ['W A S D hoặc mũi tên để bay. Chuột để quay hướng nhìn', 'Shift để Dash. Thả phím là tự dừng', 'Trong trạm: đi bộ, giữ Shift để chạy', 'M mở World Map, thời gian không dừng'] },
  { id: 'dung', ten: 'Trang bị và nhặt đồ', noi: ['Chuột trái dùng trang bị ở ô đang chọn. 1 đến 4 hoặc con lăn để đổi ô', 'E để nhặt, giữ E để mở hòm, bắt bằng tay, qua cửa', BAT_YEU, 'Tab mở Cargo'] },
  { id: 've', ten: 'Đường về và Oxy', noi: ['Vào Recovery Corridor rồi bấm E để về', 'Giữ F gọi Recall Beacon khi đã tìm ra Beacon', 'Giữ G dùng bình Oxy. Hết Oxy là thất bại, chỉ giữ được một món'] },
];
// Màn chạm: mục nào nói phím thì thay bằng bảng của trang Cách chơi (GD-151).
const cachChoi = () => (mayManCham() ? [CACH_CHOI[0], { id: 'dk', ten: 'Điều khiển', noi: CACH_CHAM.muc.map(([ten, viec]) => `${ten}: ${viec}`) }, { id: 've', ten: 'Đường về và Oxy', noi: CACH_CHAM.ve }] : CACH_CHOI);

function moSoTay(ctx, ui) {
  const g = ctx.game;
  const s = ui.soTay ?? {};
  const muc = [['muctieu', 'Mục tiêu']];
  const loai = [...new Set(g.storage.specimens.map((m) => m.speciesId))];
  if (loai.length) muc.push(['driftlife', 'Driftlife']);
  if (g.rooms.KH05) muc.push(['congthuc', 'Công thức']);
  muc.push(['cachchoi', 'Cách chơi']);
  const idMuc = muc.some(([id]) => id === s.muc) ? s.muc : 'muctieu';
  let ds;
  if (idMuc === 'driftlife') {
    ds = loai.map((id) => {
      const cua = g.storage.specimens.filter((m) => m.speciesId === id);
      const sao = Math.max(0, ...cua.filter((m) => m.live).map((m) => m.star));
      return { id, ten: LOAI[id] ?? id, noi: [`Đang có trong kho: ${cua.length}`, sao ? `Mẫu sống tốt nhất: ${sao} sao` : 'Chưa có mẫu sống'] };
    });
  } else if (idMuc === 'congthuc') {
    ds = CONG_THUC_XUONG(ctx).map((r) => ({ id: r.RecipeID, ten: game.tenVat(ctx, r.OutputID), noi: r.inputs.map((i) => `${game.tenVat(ctx, i.itemId)} x${i.qty}`) }));
  } else if (idMuc === 'cachchoi') {
    ds = cachChoi();
  } else {
    // Tờ Tikko vẽ xem lại được từ lúc giao đơn đầu (C1.8). Cứu Linh trước đơn đầu (bản lưu cũ) thì không có tờ này (cot-truyen.md, C1.10).
    const moc = Object.keys(g.milestones), coHinh = g.milestones['C1.8'] && !(g.milestones['C1.6'] && moc.indexOf('C1.6') < moc.indexOf('C1.8'));
    const veTikko = { id: 've-tikko', ten: 'Hình vẽ của Tikko', hinh: 'ui/tranh/ve-tikko.webp', noi: g.milestones['C1.6'] ? [GHI_CHU_TIKKO] : [] };
    ds = [{ id: 'nay', ten: 'Mục tiêu hiện tại', noi: [mucTieu(ctx).viec] }, ...(coHinh ? [veTikko] : []),
      ...Object.keys(g.milestones).filter((m) => MOC[m]).sort().map((m) => ({ id: m, ten: MOC[m], xong: true, noi: [`Đạt vào ngày ${g.milestones[m]}`] }))];
  }
  if (idMuc === 'muctieu' && batVip(ctx)) {
    for (const { id } of VIP) {
      const { ten, ghiChu } = KHACH_VIP[id];
      if (g.flags[id]?.buoc === 'xong') ds.push({ id, ten, xong: true, noi: [ghiChu] });
    }
  }
  const dang = ds.find((d) => d.id === s.dong) ?? ds[0];
  return {
    muc: muc.map(([id, ten]) => ({ id, ten, chon: id === idMuc })),
    ds: ds.map((d) => ({ id: d.id, ten: d.ten, xong: !!d.xong, chon: d === dang })),
    noiDung: dang?.noi ?? [],
    hinh: dang?.hinh,
  };
}

// ---- UI-35, UI-36 ----
// Món đáng giữ nhất được chọn sẵn: mẫu sống theo sao, rồi giá mua ở Shop. Cách xếp này là tạm.
function giaTri(ctx, m) {
  if (m.specimen) return m.specimen.live ? 1000 + m.specimen.star : 1;
  const e = ctx.c1.ShopEntry.find((v) => v.ItemID === m.itemId);
  return e ? e.PriceAmount / e.PurchaseQuantity : 2;
}
const theMau = (m) => ({ ten: LOAI[m.speciesId] ?? 'Driftlife', soLuong: 'x1', phu: `${so(m.kg)} kg`, sao: m.live ? m.star : 0, chet: !m.live });
const coNhiemVu = (ctx, kq) => !!kq?.stacks.some((s) => game.laNhiemVu(ctx, s.itemId));

function moGiu(ctx, ui) {
  const ds = ctx.game.pendingKeep;
  const tot = ds.reduce((a, m, i) => (giaTri(ctx, m) > giaTri(ctx, ds[a]) ? i : a), 0);
  const chon = ds[ui.giuChon] ? ui.giuChon : tot;
  const kq = ctx.game.lastResult;
  const giu = ds[chon];
  const soStack = (id) => kq.stacks.filter((s) => s.itemId === id).reduce((n, s) => n + s.qty, 0);
  const loot = ds.map((m, i) => ({
    i, chon: i === chon,
    ...(m.specimen ? theMau(m.specimen) : { ten: game.tenVat(ctx, m.itemId), soLuong: `x${soStack(m.itemId)}`, phu: null, sao: 0, chet: false }),
  }));
  const mat = [];
  for (const m of ds) {
    if (m.specimen) { if (m !== giu) mat.push(tenMau(m.specimen)); continue; }
    const n = soStack(m.itemId) - (m === giu ? 1 : 0);
    if (n > 0) mat.push(`${game.tenVat(ctx, m.itemId)} x${n}`);
  }
  return { kieu: 'giu', phu: THUA.chon, loot, giu: giu.specimen ? tenMau(giu.specimen) : `1 ${game.tenVat(ctx, giu.itemId)}`, mat, nhiemVu: coNhiemVu(ctx, kq) };
}

const KET_QUA = { extracted: 'Đã về trạm', failed: 'Hết Oxy, chuyến thất bại', quit: 'Đã bỏ chuyến' };

// Câu chính của màn Đã về trạm trên điện thoại (ux/dien-thoai.md 3c): dòng đầu tiên đúng, chỉ đọc luật sẵn có.
function viecTiep(ctx) {
  const id = khoangCanSua(ctx.game);
  if (id) {
    const k = game.kiemSua(ctx, id);
    if (k.ok) return `Đủ đồ sửa ${KHOANG[id].ten}.`;
    const t = k.thieu?.[0];
    if (t) return `Còn thiếu ${t.qty} ${game.tenVat(ctx, t.itemId)} để sửa ${KHOANG[id].ten}.`;
  }
  const u = ctx.c1.UpgradeLevel.find((x) => game.kiemNangCap(ctx, x.UpgradeLevelID).ok);
  return u ? `Đủ đồ nâng cấp ${tenNang(u)}.` : 'Đồ đã vào Kho.';
}

function moKetQua(ctx) {
  const kq = ctx.game.lastResult;
  const mang = kq.outcome === 'extracted';
  const kg = kq.stacks.reduce((n, s) => n + s.qty * kgMon(ctx, s.itemId), 0) + kq.specimens.reduce((n, m) => n + m.kg, 0);
  const nhiemVu = !mang && coNhiemVu(ctx, kq);
  const loot = [
    ...kq.stacks.filter((s) => mang || !game.laNhiemVu(ctx, s.itemId)).map((s) => ({ ten: game.tenVat(ctx, s.itemId), soLuong: `x${s.qty}`, phu: null, sao: 0, chet: false })),
    ...kq.specimens.map(theMau),
  ];
  return {
    kieu: 've', tieuDe: KET_QUA[kq.outcome] ?? kq.outcome, phu: `Ngày ${kq.day}`,
    nhan: mang ? `Mang về kho: ${so(kg)} kg` : 'Trong Cargo lúc kết thúc, đã mất',
    rong: loot.length ? null : mang ? 'Chuyến trống' : 'Không có gì để mất',
    loot, nhiemVu,
    giuLai: kq.kept ? (kq.kept.specimen ? tenMau(kq.kept.specimen) : `1 ${game.tenVat(ctx, kq.kept.itemId)}`) : null,
    baoMoc: ctx.game.flags.notice ?? null,
    dongVien: mang ? null : THUA.ve,
    viec: mang && loot.length ? viecTiep(ctx) : null,
  };
}

// ---- UI-44, UI-50, UI-54, UI-33, hết chương ----
function moNgu(ctx) {
  const g = ctx.game;
  const k = game.kiemNgu(ctx);
  return {
    ngay: g.day, pha: TEN_PHA[g.phase], ok: k.ok, lyDo: k.ok ? null : k.lyDo, boQua: !k.ok && game.kiemBoQua(ctx).ok, // đã ngủ được thì bỏ qua pha là thừa
    nhac: g.phase === 'evening' && game.kiemMoPhien(ctx).ok ? 'Tối nay chưa mở phiên bán' : null,
  };
}

function moTamDung(ctx, ui) {
  if (!ui.hoiBo) return { hoi: null };
  if (ctx.game.where === 'port') {
    return { hoi: { ten: 'Bỏ phiên?', heQua: ['Mất toàn bộ nguyên liệu đã nạp', 'Phiên này nhận 0 Tally'], dongY: 'Bỏ phiên' } };
  }
  const c = ctx.cargo ?? { kg: 0, stacks: [], specimens: [] };
  const n = c.stacks.reduce((a, s) => a + s.qty, 0) + c.specimens.length;
  return { hoi: { ten: 'Thoát chuyến?', heQua: [`Cargo ${so(c.kg)} kg (${n} món) sẽ mất`, 'Vẫn mất một pha'], dongY: 'Thoát chuyến' } };
}

const CHU_GIAI = [['▲', 'Bạn', 'Player', () => `map-minh-${nhanVat()}`], ['▬', 'Recovery Corridor', 'RecoveryCorridor'], ['◉', 'Recall Beacon', 'RecallBeacon', () => 'map-beacon-bat'],
  ['■', 'Lối vào Cinder', 'CinderEntrance', () => 'map-cua'], ['⌂', 'Station Ember', 'EmberMooring', () => 'map-nha'],
  ['●', 'Ngách mở', 'PocketOpen', () => 'map-ngach-1'], ['✕', 'Ngách đóng', 'PocketClosed', () => 'map-ngach-1-dong'], ['●', 'Hẻm', 'Passage'], ['●', 'Mốc lớn', 'Landmark']];
export const moBanDo = (ctx, thay) => ({ khung: (({ x, y, w, h }) => ({ x, y, w, h }))(khungBanDo(ctx, 'world_map')), dangBay: !ctx.game || ctx.game.where === 'trip', chuGiai: CHU_GIAI.filter(([, , id]) => vatTrenBanDo(ctx, thay).some((v) => v.loai === id)).map(([ky, ten, id, hinh]) => ({ ky, ten, mau: mauBanDo(ctx, id), hinh: hinh?.() ?? null })) });

function moHetChuong(ctx) {
  const g = ctx.game;
  const { soHong = 0, soPhien = 0 } = g.flags;
  return {
    mo: 'Đầu đẩy sáng lại một phần. Sóng của Station Lantern vang lên trong khoang liên lạc',
    so: [[String(g.day), 'ngày'], [String(g.tripIndex), `chuyến ra ngoài${soHong ? `, ${soHong} lần thất bại` : ''}`], [String(soPhien), 'phiên giao thương'], [String(g.hangCaoNhat), 'hạng cảng cao nhất']],
    dong: KET,
  };
}

// ---- Thao tác ----
export function hanhDong(ctx, ui, viec) {
  const ve = () => viec.ve();
  // Thao tác của game: trượt thì báo lý do, xong thì vẽ lại.
  const lam = (thaoTac, khiXong) => {
    const r = thaoTac();
    ui.loi = r && r.ok === false ? r.lyDo : null;
    ui.hoiGhiDe = false;
    if (ui.loi) viec.bao?.(ui.loi, 'thieu');
    else khiXong?.();
    ve();
    return r;
  };
  const doi = (them) => {
    if (them.phong === 'sotay') xongHinhTikko(ctx);
    Object.assign(ui, them); ui.loi = null; ve();
  };
  const xuong = (them) => doi({ xuong: { ...ui.xuong, ...them } });
  const dong = () => doi({ phong: null });

  return {
    // Màn mở đầu
    choiMoi: () => lam(() => { const r = viec.choiMoi(); if (r.ok) viec.boGiu?.(); return r; }, () => { ui.canhMo = true; ui.phimMo = !!viec.coPhim; if (ui.phimMo) ctx.phimMoDau = { dang: true, cho: 0 }; }), // thế giới mới mở bằng phim (GD-207) rồi tới cảnh tỉnh dậy
    xongPhim: () => { ctx.phimMoDau = null; ctx.events.emit('phim:het'); if (ui.phimMo) doi({ phimMo: false }); },
    tiengPhim: (ma) => ctx.events.emit('phim:tieng', { ma }),
    nhipPhim: (n, t) => ctx.events.emit('phim:nhip', { n, t }),
    giongPhim: (ma) => ctx.events.emit('phim:giong', { ma }),
    dangNoi: () => !!ctx.phimMoDau?.noi,
    choPhim: (so) => { if (ctx.phimMoDau) ctx.phimMoDau.cho = so; },
    chePhim: () => !!ctx.phimMoDau?.che,
    boCanh() {
      if (!ui.canhMo) return;
      doi({ canhMo: false });
      viec.bao?.(THE_CHUONG_1);
    },
    tiepCanh() {
      ctx.events.emit('ui:thoai', {});
      if (ui.noi) return doi({ noi: null });
      const id = game.canhDau(ctx);
      const ds = id && canhCua(ctx.game, id);
      if (!ds) return;
      if ((ui.cau ?? 0) + 1 < ds.length) return doi({ cau: (ui.cau ?? 0) + 1 });
      ui.cau = 0;
      if (ctx.render) ctx.render.bayVip = null;
      lam(() => game.xongCanh(ctx));
    },
    boThoai() { if (ui.noi) return doi({ noi: null }); ui.cau = 0; if (ctx.render) ctx.render.bayVip = null; lam(() => game.xongCanh(ctx)); },
    choiTiep: () => (ctx.game ? lam(() => game.xemHetChuong(ctx)) : lam(() => viec.choiTiep())),
    hoiGhiDe: () => { ui.hoiGhiDe = true; ve(); },
    thoiGhiDe: () => { ui.hoiGhiDe = false; ve(); },
    bayThu: () => viec.bayThu(),
    // Trạm
    moPhong(id) {
      const g = ctx.game;
      if (id === 'ngu' && game.gapTruocNgu(ctx)) return doi({ phong: null });
      if (NOI[id]) { // người trên trạm (GD-136): một câu mỗi lần
        const c = cauNoi(g, id, game.coTrongKho(ctx, 'ENG-101') > 0, (ui.daNoi ??= {})[id]);
        ui.daNoi[id] = c.ma;
        return doi({ noi: { ten: c.ten, cau: c.cau } });
      }
      if (id === 'KH07' && (g.rooms.KH07 || game.vaoCangTam(ctx))) {
        const k = game.kiemMoPhien(ctx);
        if (k.ok) return doi({ phong: 'buoitoi' }); // UI-38: bán, đi đêm hoặc ngủ
        ui.loi = k.lyDo;
        viec.bao?.(k.lyDo, 'thieu');
        return ve();
      }
      if (KHOANG[id] && g.rooms[id]) {
        if (id === 'KH05') return doi({ phong: 'xuong' });
        if (id === 'KH06') return doi({ phong: 'shop' });
        viec.bao?.(id === 'KH04' ? 'Lối vào Station Cinder đã mở' : 'Đã lắp xong');
        return ve();
      }
      if (KHOANG[id]?.thieuMoc && game.khoaMoc(g, KHOANG[id])) return;
      return doi({ phong: KHOANG[id] ? `khoang:${id}` : id });
    },
    soTay: () => doi({ phong: ui.phong === 'sotay' ? null : 'sotay' }),
    kho: () => doi({ phong: 'kho' }),
    banDo: () => viec.banDo?.(!ui.banDoMo),
    tamDung: () => doi({ tamDung: true, hoiBo: false }),
    dong,
    // Cửa khí
    chonO: (o) => doi({ oChon: o }),
    deo(id) {
      const g = ctx.game;
      const dangO = g.loadout.indexOf(id);
      return lam(() => (dangO > 0 ? game.datLoadout(ctx, dangO, null) : game.datLoadout(ctx, oDangChon(ctx, ui), id)), () => { ui.oChon = null; });
    },
    binh: (n) => lam(() => game.datBinh(ctx, n)),
    // Dựng map và khung đầu mất khoảng 1 giây: che màn trước khi tính. Đang che thì bấm nữa không chạy.
    xuatPhat() {
      if (ui.dangMo) return null;
      const di = () => lam(() => game.xuatPhat(ctx), () => { ui.phong = null; });
      if (!game.kiemXuatPhat(ctx).ok) return di();
      if (ctx.chuyenCanh && !ctx.chuyenCanh.tat) return ctx.chuyenCanh.ra(() => { di(); ve(); }); // cảnh ra ngoài che lúc dựng map (GD-208)
      if (!viec.cheMo) return di();
      ui.dangMo = true;
      return viec.cheMo('Đang mở cửa khí', di).finally(() => { ui.dangMo = false; ve(); });
    },
    // Kho
    datLoc: (loc) => doi({ khoUi: { ...ui.khoUi, loc, chon: null } }),
    chonKho: (chon) => doi({ khoUi: { ...ui.khoUi, chon } }),
    // Xưởng
    theXuong: (the) => xuong({ the, hoi: false }),
    chonCongThuc: (id) => (ui.xuong?.the === 'nang' ? xuong({ nang: id, hoi: false }) : xuong({ id, n: 1, hoi: false })),
    soLuong: (n) => xuong({ n }),
    che() {
      const ct = moXuong(ctx, ui).chiTiet;
      return lam(() => game.che(ctx, ct.id, ct.n), () => viec.bao?.(`${ct.ten} đã chế xong`, 'dat'));
    },
    hoiCheThieu: () => xuong({ hoi: true }),
    thoiCheThieu: () => xuong({ hoi: false }),
    cheThieu() {
      if (ui.xuong?.the === 'nang') return this.nang({ cheThieu: true });
      const ct = moXuong(ctx, ui).chiTiet;
      return lam(() => game.che(ctx, ct.id, ct.n, { cheThieu: true }), () => { ui.xuong = { ...ui.xuong, hoi: false }; viec.bao?.(`${ct.ten} đã chế xong`, 'dat'); });
    },
    nang(chon) {
      const ct = moXuong(ctx, ui).chiTiet;
      return lam(() => game.nangCap(ctx, ct.id, chon), () => { ui.xuong = { ...ui.xuong, nang: ct.id, hoi: false }; viec.bao?.(ct.moi && /^TOL-/.test(ct.dich) ? `Đã có ${ct.ten}` : `Đã nâng ${ct.ten}`, 'dat'); });
    },
    // Shop
    chonHang: (id) => doi({ shopChon: id }),
    mua() {
      const ct = moShop(ctx, ui).chiTiet;
      return lam(() => game.mua(ctx, ct.id), () => viec.bao?.(`Đã mua ${ct.ten}`, 'dat'));
    },
    // Sửa khoang, động cơ
    sua: () => lam(() => game.sua(ctx, ui.phong.slice('khoang:'.length)), () => { ui.phong = null; }),
    // Sổ tay
    chonMuc: (muc) => doi({ soTay: { muc } }),
    chonDong: (d) => doi({ soTay: { ...ui.soTay, dong: d } }),
    // Kết quả chuyến
    chonGiu: (i) => doi({ giuChon: i }),
    giu() {
      const i = moGiu(ctx, ui).loot.find((m) => m.chon).i;
      return lam(() => game.giuMot(ctx, i), () => { ui.giuChon = null; });
    },
    tiepTuc: () => doi({ xemKetQua: false }),
    // Ngủ
    ngu() {
      if (ui.dangMo) return null; // đang chuyển ngày, bấm nữa không nhảy hai ngày
      const di = () => lam(() => game.ngu(ctx), () => { ui.phong = null; });
      if (!viec.quaNgay || !game.kiemNgu(ctx).ok) return di();
      ui.dangMo = true;
      return viec.quaNgay({ ngay: ctx.game.day, lam: di, loi: () => game.loiLuu(ctx) }).finally(() => { ui.dangMo = false; ve(); });
    },
    boQua() {
      if (ui.dangMo) return null;
      return lam(() => game.boQua(ctx));
    },
    // Tạm dừng
    tiepTucChoi: () => doi({ tamDung: false, hoiBo: false }),
    caiDat: () => doi({ caiDat: true }),
    dongCaiDat: () => doi({ caiDat: false }),
    veMoDau() {
      if (ctx.game && ctx.game.where !== 'station' && !ui.hoiBo) { ui.hoiBo = true; return ve(); } // ngoài trạm hay giữa phiên: về là mất
      return viec.veMoDau();
    },
    boVeMoDau: () => viec.veMoDau(),
    thoiBo: () => doi({ hoiBo: false }),
    // Cargo, buổi tối, chuẩn bị bán, báo cáo phiên: thao tác nằm cạnh màn.
    cargo: () => manCargo.thaoTac(ctx, (ui.cargoUi ??= {}), { ve, dong: () => viec.dongCargo() }),
    ...manBuoiToi.thaoTac({ ctx, doi }),
    ...manChuanBi.thaoTac({ ctx, ui, doi, lam }),
    ...manBaoCaoPhien.thaoTac({ ctx, doi, lam }),
  };
}

// Tên thao tác trong hàm dung của từng màn khác với tên chung ở trên thì đổi ở đây.
export function lamCho(man, tat) {
  if (man === manCargo) return tat.cargo();
  if (man === manKho) return { dong: tat.dong, datLoc: tat.datLoc, chon: tat.chonKho };
  if (man === manXuong) return { ...tat, the: tat.theXuong, chon: tat.chonCongThuc };
  if (man === manShop) return { ...tat, chon: tat.chonHang };
  if (man === manTamDung) return { ...tat, tiepTuc: tat.tiepTucChoi };
  return tat;
}

// Màn đang phải hiện, hoặc null khi đang chơi (hay đang bay thử).
export function moHinhTram(ctx, ui, viec) {
  const ra = (loai, man, mo) => ({ loai, man, mo });
  const g = ctx.game;
  if (ui.caiDat) return ra('caidat', manCaiDat, {}); // màn tự đọc và đổi src/data/cai-dat.mjs
  if (!g) return ui.moDau ? ra('modau', manMoDau, moMoDau(ctx, ui, viec)) : null;
  if (ui.canhMo && ui.phimMo) return ra('phim', manPhim, {});
  if (ui.canhMo) return ra('tinhday', manTinhDay, { buong: [true, false, false, false], radio: CANH['UI-05'] });
  if (ui.phong === 'sotay') return ra('sotay', manSoTay, moSoTay(ctx, ui));
  if (ui.tamDung) return ra('tamdung', manTamDung, moTamDung(ctx, ui));
  if (g.pendingKeep) return ra('giu', manKetChuyen, moGiu(ctx, ui));
  if (g.where === 'trip') return ui.cargo ? ra('cargo', manCargo, manCargo.moHinh(ctx, (ui.cargoUi ??= {}))) : null;
  if (g.where === 'port') return null;
  if (ui.xemBaoCao && g.lastTrade) return ra('baocao', manBaoCaoPhien, manBaoCaoPhien.moHinh(ctx));
  if (ui.xemKetQua && g.lastResult) return ra('ketqua', manKetChuyen, moKetQua(ctx));
  // Đơn đầu khi chưa có Linh thì không có cảnh thoại: bỏ khỏi hàng chờ.
  while (g.where === 'station' && g.flags.canh?.[0] === 'C1.8' && !g.milestones['C1.6']) g.flags.canh.shift();
  if (g.flags.canh && !g.flags.canh.length) delete g.flags.canh;
  const idCanh = game.canhDau(ctx);
  if (!ui.dangMo && g.where === 'station' && (CANH[idCanh] || CANH_FIZZO[idCanh])) {
    return idCanh === 'C1.2' ? ra('neo', manNeo, {}) : ra('thoai', manThoai, moThoai(ctx, ui));
  }
  if (g.milestones['C1.9'] && !g.flags.daXemKet) return ra('hetchuong', manHetChuong, moHetChuong(ctx));
  if (ui.noi && g.where === 'station') return ra('thoai', manThoai, { ...ui.noi, cuoi: true });
  if (ui.menu) return ra('menu', manChuanBi, manChuanBi.moHinh(ctx, ui));
  if (ui.banDoMo) return ra('bando', manBanDo, moBanDo(ctx, ui.suong?.thay));
  const phong = ui.phong ?? '';
  if (phong === 'cuakhi') return ra('cuakhi', manCuaKhi, moCuaKhi(ctx, ui));
  if (phong === 'kho') return ra('kho', manKho, manKho.moHinh(ctx, ui.khoUi));
  if (phong === 'xuong') return ra('xuong', manXuong, moXuong(ctx, ui));
  if (phong === 'shop') return ra('shop', manShop, moShop(ctx, ui));
  if (phong === 'buoitoi') return ra('buoitoi', manBuoiToi, manBuoiToi.moHinh(ctx));
  if (phong === 'ngu') return ra('ngu', manNgu, moNgu(ctx));
  if (phong.startsWith('khoang:') && !g.rooms[phong.slice(7)]) return ra('khoang', manKhoang, moKhoang(ctx, phong.slice(7)));
  return ra('tram', null, moTram(ctx)); // đang đi trong trạm: cảnh ở src/tram/, không có màn che
}
