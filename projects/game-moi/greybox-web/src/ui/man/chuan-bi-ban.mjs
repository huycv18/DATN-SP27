// UI-14 Chuẩn bị phiên bán (ux-ui.md 2.7 và 2.14). Luật menu ở src/trade/menu.mjs, ở đây chỉ đọc planMenu.
//   moHinh(ctx, ui) -> mô hình | dung(mo, lam) | thaoTac({ ctx, ui, doi, lam }) -> lam cho dung
//   ui = { menu: { key: số suất }, hoiMo, loi } do chỗ gọi giữ. menuDau(ctx) là menu lúc mới vào màn.
import { el, man, panel, nut, hang, chinhSo, trong, xacNhan } from '../bo.mjs';
import { chanNut } from './chung.mjs';
import * as game from '../../game/index.mjs';
import { products, planMenu, price, productName, parseKey, stageOf } from '../../trade/menu.mjs';
import { SO_TAM } from '../../trade/so-tam.mjs';

export const id = 'chuan-bi-ban';

export const menuDau = (ctx) => (stageOf(ctx) === 'tutorial' ? { [SO_TAM.tutorialProduct]: 1 } : {});
export const dongMenu = (ui) => Object.entries(ui.menu ?? {}).filter(([, n]) => n > 0).map(([key, qty]) => ({ key, qty }));

const phamCap = (star) => (star === null ? 'Thường' : star === 0 ? '✕ Chết' : `${'★'.repeat(star)}${'☆'.repeat(3 - star)}`);
const soLoai = (ds) => new Set(ds.map((d) => parseKey(d.key).productId)).size;

export function moHinh(ctx, ui = {}) {
  const huongDan = stageOf(ctx) === 'tutorial';
  const ds = dongMenu(ui);
  const kh = planMenu(ctx, ds);
  const kiem = game.kiemMoPhien(ctx);
  const loaiToiDa = Number(ctx.c1.so.Menu.c1.MaxProductTypes);
  const coLoai = new Set(ds.map((d) => parseKey(d.key).productId));
  const day = coLoai.size >= loaiToiDa;

  const ho = [];
  for (const s of products(ctx)) {
    let h = ho.find((o) => o.id === s.productId);
    if (!h) ho.push(h = { id: s.productId, ten: productName(ctx, s.productId), hang: [] });
    h.hang.push({
      key: s.key, ten: phamCap(s.star), gia: `${s.price} Tally, làm được ${s.max}`,
      chon: (ui.menu?.[s.key] ?? 0) > 0, khoa: day && !coLoai.has(s.productId) && !(ui.menu?.[s.key] > 0),
    });
  }
  const lamDuoc = new Map(products(ctx).map((s) => [s.key, s.max]));

  const nap = [];
  let suatMoi = 0;
  let coSan = 0;
  if (kh.ok) {
    for (const [k, n] of Object.entries(ctx.game.storage.items)) {
      const mat = n - (kh.storage.items[k] ?? 0);
      if (mat > 0 && !k.startsWith('CGO')) nap.push({ ten: game.tenVat(ctx, k), so: `x${mat}` });
    }
    // Mẫu sống gộp theo loài và sao.
    const mau = new Map();
    for (const m of ctx.game.storage.specimens) {
      if (kh.storage.specimens.includes(m)) continue;
      const ten = `${game.LOAI[m.speciesId] ?? m.speciesId} ${phamCap(m.live ? m.star : 0)}`;
      mau.set(ten, (mau.get(ten) ?? 0) + 1);
    }
    nap.push(...[...mau].map(([ten, n]) => ({ ten, so: `x${n}` })));
    coSan = Object.values(kh.fromStock).reduce((a, b) => a + b, 0);
    suatMoi = ds.reduce((a, d) => a + d.qty, 0) - coSan;
  }
  const thieu = (kh.missing ?? []).map((m) => ({ ten: game.tenVat(ctx, m.itemId), so: `thiếu ${m.qty}` }));
  return {
    huongDan: huongDan ? 'Tikko gọi 1 Hàng phế liệu. Kho thiếu phế liệu thì Tikko mang theo' : null,
    rong: !huongDan && !ho.length ? 'Không đủ nguyên liệu cho món nào' : null,
    ho: huongDan ? [] : ho,
    menuTen: `Menu ${soLoai(ds)}/${loaiToiDa} loại`,
    day: day ? 'Menu đầy: bỏ bớt một loại để thêm loại khác' : null,
    menu: ds.map((d) => ({
      key: d.key, ten: productName(ctx, parseKey(d.key).productId), cap: phamCap(parseKey(d.key).star), n: d.qty,
      max: huongDan ? 1 : lamDuoc.get(d.key) ?? d.qty, coDinh: huongDan,
    })),
    coSan: coSan ? `Dùng ${coSan} có sẵn` : null,
    suatMoi: kh.ok ? `Nạp ${suatMoi} suất mới` : null,
    nap, thieu,
    doanhThu: ds.length ? `Doanh thu tối đa ${ds.reduce((a, d) => a + d.qty * price(ctx, d.key), 0)} Tally, chưa tính tip` : null,
    phienDai: `Phiên dài ${ctx.c1.so.TradeSession.c1.SessionDuration} giây`,
    lyDo: !kiem.ok ? kiem.lyDo : kh.ok ? null : kh.lyDo,
    loi: ui.loi ?? null,
    hoi: ui.hoiMo && kh.ok && kiem.ok ? (suatMoi ? `Nạp ${suatMoi} suất vào máy. Phần không dùng mất` : `Dùng ${coSan} thành phẩm có sẵn, không nạp nguyên liệu mới`) : null,
  };
}

// Thao tác, gọi từ hanhDong của src/tools/tram.mjs. doi(ui mới) vẽ lại, lam(việc, khi xong) báo lý do nếu trượt.
export const thaoTac = ({ ctx, ui, doi, lam }) => ({
  themMon: (key) => doi({ menu: { ...ui.menu, [key]: ui.menu?.[key] || 1 } }),
  datSuat: (key, n) => doi({ menu: { ...ui.menu, [key]: n } }),
  boMon: (key) => doi({ menu: { ...ui.menu, [key]: 0 } }),
  hoiMoBan: () => doi({ hoiMo: true }),
  thoiMoBan: () => doi({ hoiMo: false }),
  moBan: () => lam(() => game.moPhien(ctx, dongMenu(ui)), () => Object.assign(ui, { menu: null, hoiMo: false, phong: null })),
  dongMenu: () => doi({ menu: null, hoiMo: false }),
});

const dong = (con, css) => {
  const e = el('div', null, con);
  if (css) e.style.cssText = css;
  return e;
};

export function dung(mo, lam = {}) {
  const canh = el('p', null, '▲ Nguyên liệu nạp mà không dùng sẽ mất');
  canh.style.cssText = 'color:var(--ui-nguy);font-weight:700';
  const khung = man({
    ten: 'Chuẩn bị phiên bán',
    phu: mo.phienDai,
    than: [
      panel({
        ten: 'Sản phẩm', khoa: 'san-pham',
        con: mo.huongDan ? el('p', null, mo.huongDan) : mo.rong ? trong(mo.rong) : mo.ho.map((h) => [
          dong(h.ten, 'font-weight:700;margin-top:8px'),
          h.hang.map((s) => hang({ nhan: s.ten, giaTri: s.gia, chon: s.chon, khoa: `sp:${s.key}`, lam: s.khoa ? undefined : () => lam.themMon?.(s.key) })),
        ]),
      }),
      panel({
        ten: mo.menuTen, khoa: 'menu',
        con: [
          mo.day && dong(mo.day, 'color:var(--ui-chu-phu)'),
          !mo.menu.length && trong('Chọn một sản phẩm bên trái'),
          mo.menu.map((m) => dong([
            dong([m.ten, ' ', m.cap === 'Thường' ? null : m.cap], 'font-weight:600'),
            m.coDinh ? dong('Số lượng 1') : dong([
              chinhSo({ giaTri: m.n, min: 1, max: m.max, doi: (n) => lam.datSuat?.(m.key, n), khoa: `so:${m.key}` }),
              nut({ chu: `Lấy cả ${m.max}`, khoa: `het:${m.key}`, lam: () => lam.datSuat?.(m.key, m.max) }),
              nut({ chu: 'Bỏ', khoa: `bo:${m.key}`, lam: () => lam.boMon?.(m.key) }),
            ], 'display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap'),
          ], 'display:flex;flex-direction:column;gap:8px;padding:12px 0;border-bottom:2px solid var(--ui-vien)')),
        ],
      }),
      panel({
        ten: 'Sẽ nạp', khoa: 'nap', rong: 460,
        con: [
          canh,
          mo.suatMoi && el('p', null, mo.suatMoi),
          mo.coSan && el('p', null, mo.coSan),
          mo.nap.map((n) => hang({ nhan: n.ten, giaTri: n.so })),
          mo.thieu.map((n) => hang({ nhan: n.ten, giaTri: n.so, muc: 'thieu' })),
          mo.doanhThu && el('p', null, mo.doanhThu),
          mo.loi && el('p', null, mo.loi),
        ],
      }),
    ],
    chan: chanNut([{ phim: 'Mũi tên', chu: 'Chọn' }, { phim: 'Enter', chu: 'Thêm vào Menu' }, { phim: 'Esc', chu: 'Quay lại' }], [
      nut({ chu: 'Quay lại', lui: true, lam: lam.dongMenu }),
      nut({ chu: 'Mở bán', khoa: 'hoi-mo', chinh: true, tat: !!mo.lyDo, lyDo: mo.lyDo, lam: lam.hoiMoBan }),
    ]),
  });
  if (!mo.hoi) return khung;
  return el('div', null, [khung, xacNhan({ ten: 'Mở bán?', heQua: mo.hoi, dongY: { chu: 'Mở bán', lam: lam.moBan }, quayLai: { lam: lam.thoiMoBan } })]);
}

const GOC = {
  huongDan: null, rong: null, day: null, coSan: null, thieu: [], loi: null, hoi: null, phienDai: 'Phiên dài 300 giây',
  ho: [
    { id: 'a', ten: 'Hàng phế liệu', hang: [{ key: 'a', ten: 'Thường', gia: '35 Tally, làm được 25', chon: true, khoa: false }] },
    { id: 'b', ten: 'Hàng Driftmoth', hang: [
      { key: 'b:0', ten: '✕ Chết', gia: '20 Tally, làm được 3', chon: false, khoa: false },
      { key: 'b:2', ten: '★★☆', gia: '40 Tally, làm được 2', chon: true, khoa: false }] },
    { id: 'c', ten: 'Hàng nước tinh khiết', hang: [{ key: 'c', ten: 'Thường', gia: '50 Tally, làm được 12', chon: false, khoa: false }] },
  ],
  menuTen: 'Menu 2/4 loại',
  menu: [{ key: 'a', ten: 'Hàng phế liệu', cap: 'Thường', n: 8, max: 25 }, { key: 'b:2', ten: 'Hàng Driftmoth', cap: '★★☆', n: 2, max: 2 }],
  suatMoi: 'Nạp 10 suất mới', nap: [{ ten: 'Mảnh vỏ Cradle', so: 'x32' }, { ten: 'Driftmoth ★★☆', so: 'x2' }],
  doanhThu: 'Doanh thu tối đa 360 Tally, chưa tính tip', lyDo: null,
};
export const mau = {
  'Chưa chọn': { ...GOC, ho: GOC.ho.map((h) => ({ ...h, hang: h.hang.map((s) => ({ ...s, chon: false })) })), menuTen: 'Menu 0/4 loại', menu: [], suatMoi: null, nap: [], doanhThu: null, lyDo: 'Chưa chọn món nào' },
  'Đã chọn': { ...GOC, coSan: 'Dùng 3 có sẵn' },
  'Hỏi mở bán': { ...GOC, hoi: 'Nạp 10 suất vào máy. Phần không dùng mất' },
  'Menu đầy, thiếu nguyên liệu': {
    ...GOC, menuTen: 'Menu 4/4 loại', day: 'Menu đầy: bỏ bớt một loại để thêm loại khác',
    ho: [...GOC.ho, { id: 'd', ten: 'Hàng quặng', hang: [{ key: 'd', ten: 'Thường', gia: '45 Tally, làm được 40', chon: false, khoa: true }] }],
    menu: [...GOC.menu, { key: 'c', ten: 'Hàng nước tinh khiết', cap: 'Thường', n: 12, max: 12 }, { key: 'e', ten: 'Hàng đồ Trái Đất', cap: 'Thường', n: 20, max: 20 }],
    suatMoi: null, nap: [], thieu: [{ ten: 'Quặng sắt thiên thạch', so: 'thiếu 38' }], lyDo: 'Thiếu nguyên liệu',
  },
  'Kho không làm được gì': { ...GOC, rong: 'Không đủ nguyên liệu cho món nào', ho: [], menuTen: 'Menu 0/4 loại', menu: [], suatMoi: null, nap: [], doanhThu: null, lyDo: 'Chưa chọn món nào' },
  'Phiên hướng dẫn': {
    ...GOC, huongDan: 'Tikko gọi 1 Hàng phế liệu. Kho thiếu phế liệu thì Tikko mang theo', ho: [], menuTen: 'Menu 1/4 loại',
    menu: [{ key: 'a', ten: 'Hàng phế liệu', cap: 'Thường', n: 1, max: 1, coDinh: true }], suatMoi: 'Nạp 1 suất mới', nap: [{ ten: 'Mảnh vỏ Cradle', so: 'x4' }], doanhThu: 'Doanh thu tối đa 35 Tally, chưa tính tip',
  },
};
