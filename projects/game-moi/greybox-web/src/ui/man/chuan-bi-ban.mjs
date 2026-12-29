// UI-14 Chuẩn bị phiên bán (ux-ui.md 2.7 và 2.14). Luật menu ở src/trade/menu.mjs, ở đây chỉ đọc planMenu.
//   moHinh(ctx, ui) -> mô hình | dung(mo, lam) | thaoTac({ ctx, ui, doi, lam }) -> lam cho dung
//   ui = { menu: { key: số suất }, hoiMo, loi } do chỗ gọi giữ. menuDau(ctx) là menu lúc mới vào màn.
import { el, man, panel, nut, hang, chinhSo, trong, xacNhan } from '../bo.mjs';
import { hinhVat } from '../hinh-vat.mjs';
import * as game from '../../game/index.mjs';
import { products, planMenu, price, productName, parseKey, stageOf, cangHong, phePhai, so } from '../../trade/menu.mjs';
import { SO_TAM } from '../../trade/so-tam.mjs';

export const id = 'chuan-bi-ban';

export function menuDau(ctx) {
  const bac = stageOf(ctx);
  if (bac === 'tutorial') return { [SO_TAM.tutorialProduct]: 1 };
  return bac === 'tam' ? { [SO_TAM.tutorialProduct]: phePhai(ctx).suat } : {}; // G85
}
export const dongMenu = (ui) => Object.entries(ui.menu ?? {}).filter(([, n]) => n > 0).map(([key, qty]) => ({ key, qty }));

const phamCap = (star) => (star === null ? 'Thường' : star === 0 ? '✕ Chết' : `${'★'.repeat(star)}${'☆'.repeat(3 - star)}`);
const soLoai = (ds) => new Set(ds.map((d) => parseKey(d.key).productId)).size;

export function moHinh(ctx, ui = {}) {
  const bac = stageOf(ctx);
  const huongDan = bac === 'tutorial';
  const tam = bac === 'tam';
  const toiDa = tam ? so(ctx, 'TempPort', 'MaxOrders') : Infinity;
  const ds = dongMenu(ui);
  const kh = planMenu(ctx, ds);
  const kiem = game.kiemMoPhien(ctx);
  const loaiToiDa = Number(ctx.c1.so.Menu.c1.MaxProductTypes);
  const coLoai = new Set(ds.map((d) => parseKey(d.key).productId));
  const day = coLoai.size >= loaiToiDa;

  const ho = [];
  for (const s of products(ctx, ds)) {
    let h = ho.find((o) => o.id === s.productId);
    if (!h) ho.push(h = { id: s.productId, ten: productName(ctx, s.productId), hang: [] });
    h.hang.push({
      key: s.key, ten: phamCap(s.star), gia: `${s.price} Tally, tối đa ${s.max}`,
      chon: (ui.menu?.[s.key] ?? 0) > 0, khoa: tam ? s.key !== SO_TAM.tutorialProduct : day && !coLoai.has(s.productId) && !(ui.menu?.[s.key] > 0),
    });
  }
  const lamDuoc = new Map(products(ctx, ds).map((s) => [s.key, s.max]));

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
      const ten = `${game.LOAI[m.speciesId] ?? 'Driftlife'} ${phamCap(m.live ? m.star : 0)}`;
      mau.set(ten, (mau.get(ten) ?? 0) + 1);
    }
    nap.push(...[...mau].map(([ten, n]) => ({ ten, so: `x${n}` })));
    coSan = Object.values(kh.fromStock).reduce((a, b) => a + b, 0);
    suatMoi = ds.reduce((a, d) => a + d.qty, 0) - coSan;
  }
  // G85: bán lấn vào phần của việc bắt buộc kế tiếp thì nói còn thiếu bao nhiêu, không chặn.
  let lan = null;
  if (tam && kh.ok) {
    const phe = phePhai(ctx);
    const con = kh.storage.items[phe.itemId] ?? 0;
    if (con < phe.can && con < (ctx.game.storage.items[phe.itemId] ?? 0)) lan = `Còn thiếu ${phe.can - con} ${game.tenVat(ctx, phe.itemId)} để ${phe.ten}`;
  }
  const thieu = (kh.missing ?? []).map((m) => {
    const { productId, star } = parseKey(m.itemId);
    const ten = game.LOAI[productId] ? `${game.LOAI[productId]} ${phamCap(star)}` : game.tenVat(ctx, m.itemId);
    return { ten, so: `thiếu ${m.qty}` };
  });
  return {
    huongDan: huongDan ? 'Tikko gọi 1 Bộ vá vỏ. Kho thiếu phế liệu thì Tikko mang theo' : null,
    rong: !huongDan && !ho.length ? 'Không đủ nguyên liệu cho món nào' : null,
    ho: huongDan ? [] : ho,
    menuTen: tam ? `Menu tối đa ${toiDa} suất` : `Menu ${soLoai(ds)}/${loaiToiDa} loại`,
    tam: tam && ho.some((h) => h.id !== SO_TAM.tutorialProduct) ? 'Sửa xong cảng mới bán được' : null,
    lan,
    day: day ? 'Menu đầy: bỏ bớt một loại để thêm loại khác' : null,
    menu: ds.map((d) => ({
      key: d.key, ten: productName(ctx, parseKey(d.key).productId), cap: phamCap(parseKey(d.key).star), n: d.qty,
      max: huongDan ? 1 : Math.min(toiDa, lamDuoc.get(d.key) ?? d.qty), coDinh: huongDan,
    })),
    coSan: coSan ? `Dùng ${coSan} có sẵn` : null,
    suatMoi: kh.ok ? `Nạp ${suatMoi} suất mới` : null,
    nap, thieu,
    doanhThu: ds.length ? `Doanh thu tối đa ${ds.reduce((a, d) => a + d.qty * price(ctx, d.key), 0)} Tally, chưa tính tip` : null,
    phienDai: `Phiên dài ${cangHong(bac) ? SO_TAM.tempDuration : ctx.c1.so.TradeSession.c1.SessionDuration} giây`,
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

export function dung(mo, lam = {}) {
  const mon = (m) => el('div', 'ui-mon', [
    hinhVat(m.ten, 'ui-icon-to'),
    el('div', 'giua', [
      el('div', 'ten', [m.ten, m.cap !== 'Thường' && el('small', null, m.cap)]),
      m.coDinh ? el('div', null, 'Số lượng 1') : el('div', 'nut-mon', [
        chinhSo({ giaTri: m.n, min: 1, max: m.max, doi: (n) => lam.datSuat?.(m.key, n), khoa: `so:${m.key}` }),
        nut({ chu: `Hết ${m.max}`, khoa: `het:${m.key}`, lam: () => lam.datSuat?.(m.key, m.max) }),
        nut({ chu: 'Bỏ', khoa: `bo:${m.key}`, lam: () => lam.boMon?.(m.key) }),
      ]),
    ]),
  ]);
  const khung = man({
    ten: 'Chuẩn bị bán',
    phu: mo.phienDai,
    phai: nut({ chu: 'Quay lại', phim: 'Esc', lui: true, lam: lam.dongMenu }),
    than: [
      panel({
        ten: 'Làm được', khoa: 'san-pham', rong: 542,
        con: mo.huongDan ? el('p', null, mo.huongDan) : mo.rong ? trong(mo.rong) : [mo.tam && el('p', 'ui-phu', mo.tam), ...mo.ho.flatMap((h) => h.hang.map((s) => hang({
          nhan: h.ten, phu: [s.ten !== 'Thường' && s.ten, s.gia.split(', ')[1]].filter(Boolean).join(', '), giaTri: s.gia.split(', ')[0], chon: s.chon, khoa: `sp:${s.key}`, lam: s.khoa ? undefined : () => lam.themMon?.(s.key),
        })))],
      }),
      panel({
        ten: mo.menuTen, khoa: 'menu', phu: mo.day,
        con: [mo.menu.map(mon), Array.from({ length: Math.max(0, 4 - mo.menu.length) }, () => el('div', 'ui-mon trong', 'Ô trống'))],
      }),
      panel({
        ten: 'Sẽ nạp', khoa: 'nap', rong: 418, trang: true,
        con: [
          el('div', 'ui-dai-canh', [el('i', 'dau canh'), 'Nguyên liệu nạp mà không dùng sẽ mất']),
          mo.nap.map((n) => hang({ nhan: n.ten, giaTri: n.so })),
          mo.thieu.map((n) => hang({ nhan: n.ten, giaTri: n.so, muc: 'thieu' })),
          [mo.suatMoi, mo.coSan, mo.doanhThu, mo.lan, mo.loi].map((c) => c && el('p', 'ui-phu', c)),
        ],
      }),
    ],
    chan: nut({ chu: 'Mở bán', khoa: 'hoi-mo', chinh: true, tat: !!mo.lyDo, lyDo: mo.lyDo, lam: lam.hoiMoBan }),
  });
  if (!mo.hoi) return khung;
  return el('div', null, [khung, xacNhan({ ten: 'Mở bán?', heQua: mo.hoi, dongY: { chu: 'Mở bán', lam: lam.moBan }, quayLai: { lam: lam.thoiMoBan } })]);
}

const GOC = {
  huongDan: null, rong: null, day: null, tam: null, lan: null, coSan: null, thieu: [], loi: null, hoi: null, phienDai: 'Phiên dài 300 giây',
  ho: [
    { id: 'a', ten: 'Bộ vá vỏ', hang: [{ key: 'a', ten: 'Thường', gia: '35 Tally, tối đa 25', chon: true, khoa: false }] },
    { id: 'b', ten: 'Lõi lọc khí', hang: [
      { key: 'b:0', ten: '✕ Chết', gia: '20 Tally, tối đa 3', chon: false, khoa: false },
      { key: 'b:2', ten: '★★☆', gia: '40 Tally, tối đa 2', chon: true, khoa: false }] },
    { id: 'c', ten: 'Hàng nước tinh khiết', hang: [{ key: 'c', ten: 'Thường', gia: '50 Tally, tối đa 12', chon: false, khoa: false }] },
  ],
  menuTen: 'Menu 2/4 loại',
  menu: [{ key: 'a', ten: 'Bộ vá vỏ', cap: 'Thường', n: 8, max: 25 }, { key: 'b:2', ten: 'Lõi lọc khí', cap: '★★☆', n: 2, max: 2 }],
  suatMoi: 'Nạp 10 suất mới', nap: [{ ten: 'Mảnh vỏ Cradle', so: 'x32' }, { ten: 'Driftmoth ★★☆', so: 'x2' }],
  doanhThu: 'Doanh thu tối đa 360 Tally, chưa tính tip', lyDo: null,
};
export const mau = {
  'Chưa chọn': { ...GOC, ho: GOC.ho.map((h) => ({ ...h, hang: h.hang.map((s) => ({ ...s, chon: false })) })), menuTen: 'Menu 0/4 loại', menu: [], suatMoi: null, nap: [], doanhThu: null, lyDo: 'Chưa chọn món nào' },
  'Đã chọn': { ...GOC, coSan: 'Dùng 3 có sẵn' },
  'Hỏi mở bán': { ...GOC, hoi: 'Nạp 10 suất vào máy. Phần không dùng mất' },
  'Menu đầy, thiếu nguyên liệu': {
    ...GOC, menuTen: 'Menu 4/4 loại', day: 'Menu đầy: bỏ bớt một loại để thêm loại khác',
    ho: [...GOC.ho, { id: 'd', ten: 'Hàng quặng', hang: [{ key: 'd', ten: 'Thường', gia: '45 Tally, tối đa 40', chon: false, khoa: true }] }],
    menu: [...GOC.menu, { key: 'c', ten: 'Hàng nước tinh khiết', cap: 'Thường', n: 12, max: 12 }, { key: 'e', ten: 'Hàng đồ Trái Đất', cap: 'Thường', n: 20, max: 20 }],
    suatMoi: null, nap: [], thieu: [{ ten: 'Quặng sắt thiên thạch', so: 'thiếu 38' }], lyDo: 'Thiếu nguyên liệu',
  },
  'Kho không làm được gì': { ...GOC, rong: 'Không đủ nguyên liệu cho món nào', ho: [], menuTen: 'Menu 0/4 loại', menu: [], suatMoi: null, nap: [], doanhThu: null, lyDo: 'Chưa chọn món nào' },
  'Cảng chạy tạm': {
    ...GOC, tam: 'Sửa xong cảng mới bán được', menuTen: 'Menu tối đa 3 suất', phienDai: 'Phiên dài 180 giây', lan: 'Còn thiếu 4 Mảnh vỏ Cradle để sửa Xưởng',
    menu: [{ key: 'a', ten: 'Bộ vá vỏ', cap: 'Thường', n: 3, max: 3 }], suatMoi: 'Nạp 3 suất mới', nap: [{ ten: 'Mảnh vỏ Cradle', so: 'x12' }], doanhThu: 'Doanh thu tối đa 105 Tally, chưa tính tip',
  },
  'Phiên hướng dẫn': {
    ...GOC, huongDan: 'Tikko gọi 1 Bộ vá vỏ. Kho thiếu phế liệu thì Tikko mang theo', ho: [], menuTen: 'Menu 1/4 loại',
    menu: [{ key: 'a', ten: 'Bộ vá vỏ', cap: 'Thường', n: 1, max: 1, coDinh: true }], suatMoi: 'Nạp 1 suất mới', nap: [{ ten: 'Mảnh vỏ Cradle', so: 'x4' }], doanhThu: 'Doanh thu tối đa 35 Tally, chưa tính tip',
  },
};
