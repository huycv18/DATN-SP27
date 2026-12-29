// UI-14 Chuẩn bị phiên bán (ux-ui.md 2.7 và 2.14). Luật menu ở src/trade/menu.mjs, ở đây chỉ đọc planMenu.
//   moHinh(ctx, ui) -> mô hình | dung(mo, lam) | thaoTac({ ctx, ui, doi, lam }) -> lam cho dung
//   ui = { menu: { key: số suất }, hoiMo, loi } do chỗ gọi giữ. menuDau(ctx) là menu lúc mới vào màn.
import { el, man, panel, nut, chinhSo, xacNhan } from '../bo.mjs';
import { hinhVat } from '../hinh-vat.mjs';
import { laDtMay } from '../man-dt.mjs';
import { giamChuyenDong } from '../../data/cai-dat.mjs';
import * as game from '../../game/index.mjs';
import { products, planMenu, price, productName, parseKey, keyOf, matches, stageOf, cangHong, phePhai, so } from '../../trade/menu.mjs';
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
const DONG_CO = ['RES-101', 'RES-103']; // G11b: hai thứ món bán dễ hút hết của động cơ

// Công thức một suất của món: k là mã nguyên liệu, mẫu thì kèm sao (DL-G01:2).
function congThuc(ctx, key) {
  const { productId, star } = parseKey(key);
  const id = ctx.c1.TradeProduct.find((p) => p.TradeProductID === productId).RecipeID;
  return ctx.c1.Recipe.find((r) => r.RecipeID === id).inputs.map(({ itemId, qty }) => ({ k: itemId.startsWith('DL-') ? keyOf(itemId, star) : itemId, qty }));
}
const trongKho = (ctx, k) => {
  if (!k.startsWith('DL-')) return ctx.game.storage.items[k] ?? 0;
  const { productId, star } = parseKey(k);
  return ctx.game.storage.specimens.filter((m) => matches(m, productId, star)).length;
};
// Cả menu cần bao nhiêu mỗi thứ, sau khi dùng thành phẩm tồn (G9, G11).
function canDung(ctx, ds) {
  const can = {};
  for (const { key, qty } of ds) {
    const che = qty - Math.min(ctx.game.storage.items[key] ?? 0, qty);
    if (che) for (const i of congThuc(ctx, key)) can[i.k] = (can[i.k] ?? 0) + che * i.qty;
  }
  return can;
}
// Tên và phẩm cấp để dung() tra hình, mô hình không mang mã nội bộ.
function hinhNl(ctx, k) {
  if (!k.startsWith('DL-')) return { ten: game.tenVat(ctx, k), sao: 0, chet: false };
  const { productId, star } = parseKey(k);
  return { ten: game.LOAI[productId] ?? 'Driftlife', sao: star, chet: star === 0 };
}

// Món Driftlife: mỗi mức sao đang có mẫu (hay hàng tồn) là một thẻ. Món khác luôn có thẻ, thiếu thì mờ.
function khoaMon(ctx, ds) {
  const out = [];
  for (const p of ctx.c1.TradeProduct) {
    const id = p.TradeProductID;
    const loai = ctx.c1.Recipe.find((r) => r.RecipeID === p.RecipeID).inputs.find((i) => i.itemId.startsWith('DL-'))?.itemId;
    if (!loai) out.push(id);
    else for (const star of [0, 1, 2, 3]) {
      const key = keyOf(id, star);
      if (trongKho(ctx, keyOf(loai, star)) || ctx.game.storage.items[key] || ds.some((d) => d.key === key)) out.push(key);
    }
  }
  return out;
}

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
  const can = canDung(ctx, ds);
  const nhay = new Set(ui.nhay);
  const tongSuat = ds.reduce((a, d) => a + d.qty, 0);
  const lamDuoc = new Map(products(ctx, ds).map((s) => [s.key, s.max]));

  const the = (key) => {
    const { productId } = parseKey(key);
    const n = ui.menu?.[key] ?? 0;
    const max = lamDuoc.get(key) ?? 0;
    // khoa: lý do ghi trên thẻ, null là chọn được.
    const khoa = tam ? (productId !== SO_TAM.tutorialProduct ? 'Sửa xong cảng' : null) : (day && !coLoai.has(productId) && !n ? `Đủ ${loaiToiDa} loại` : null);
    const het = !huongDan && !khoa && n >= max; // không thêm được suất nào nữa
    const nl = congThuc(ctx, key).map(({ k, qty }) => {
      const thieu = het && trongKho(ctx, k) - (can[k] ?? 0) < qty;
      // Đỏ chỉ khi kho không đủ kể cả menu trống. Menu khác lấy hết thì xám.
      return { ...hinhNl(ctx, k), can: qty, trang: !thieu ? null : !n && trongKho(ctx, k) < qty ? 'thieu' : 'het', nhay: nhay.has(k) };
    });
    const ton = ctx.game.storage.items[key] ?? 0;
    return {
      key, ten: productName(ctx, productId), gia: price(ctx, key), n, nl, ton, khoa, coDinh: huongDan,
      max: huongDan ? 1 : Math.min(tam ? toiDa - tongSuat + n : Infinity, max),
      mo: !!khoa || nl.some((x) => x.trang === 'thieu'),
    };
  };

  const ho = [];
  for (const key of huongDan ? [] : khoaMon(ctx, ds)) {
    const { productId, star } = parseKey(key);
    let h = ho.find((o) => o.id === productId);
    if (!h) ho.push(h = { id: productId, ten: productName(ctx, productId), hang: [] });
    h.hang.push({ ...the(key), chon: (ui.menu?.[key] ?? 0) > 0 });
  }
  if (tam) ho.sort((a, b) => (b.id === SO_TAM.tutorialProduct) - (a.id === SO_TAM.tutorialProduct)); // món bán được đứng đầu

  const nap = Object.entries(can).map(([k, q]) => ({
    ...hinhNl(ctx, k), can: q, co: trongKho(ctx, k), nhay: nhay.has(k),
    thieu: !huongDan && trongKho(ctx, k) < q, // phiên hướng dẫn thì Tikko mang theo
    dongCo: !ctx.game.rooms.ENG1 && DONG_CO.includes(k),
  }));
  let suatMoi = 0;
  let coSan = 0;
  if (kh.ok) {
    coSan = Object.values(kh.fromStock).reduce((a, b) => a + b, 0);
    suatMoi = tongSuat - coSan;
  }
  // G85: bán lấn vào phần của việc bắt buộc kế tiếp thì nói còn thiếu bao nhiêu, không chặn.
  let lan = null;
  if (tam && kh.ok) {
    const phe = phePhai(ctx);
    const con = kh.storage.items[phe.itemId] ?? 0;
    if (con < phe.can && con < (ctx.game.storage.items[phe.itemId] ?? 0)) lan = `Còn thiếu ${phe.can - con} ${game.tenVat(ctx, phe.itemId)} để ${phe.ten}`;
  }
  return {
    huongDan: huongDan ? 'Tikko gọi 1 Bộ vá vỏ. Kho thiếu phế liệu thì Tikko mang theo' : null,
    rong: !huongDan && !ho.some((h) => h.hang.some((x) => x.max > 0 || x.n > 0)) ? 'Không đủ nguyên liệu cho món nào' : null,
    ho,
    menuTen: tam ? `Menu tối đa ${toiDa} suất` : `Menu ${soLoai(ds)}/${loaiToiDa} loại`,
    tam: tam && ho.some((h) => h.id !== SO_TAM.tutorialProduct) ? 'Cảng còn hỏng, chỉ bán được Bộ vá vỏ' : null,
    lan,
    day: day ? 'Menu đầy: bỏ bớt một loại để thêm loại khác' : null,
    menu: ds.map((d) => the(d.key)),
    tinh: giamChuyenDong(),
    coSan: coSan ? `Dùng ${coSan} có sẵn` : null,
    suatMoi: kh.ok ? `Nạp ${suatMoi} suất mới` : null,
    nap,
    doanhThu: ds.length ? `Doanh thu tối đa ${ds.reduce((a, d) => a + d.qty * price(ctx, d.key), 0)} Tally, chưa tính tip` : null,
    phienDai: `Phiên dài ${cangHong(bac) ? SO_TAM.tempDuration : ctx.c1.so.TradeSession.c1.SessionDuration} giây`,
    lyDo: !kiem.ok ? kiem.lyDo : kh.ok ? null : kh.lyDo,
    loi: ui.loi ?? null,
    hoi: ui.hoiMo && kh.ok && kiem.ok ? (suatMoi ? `Nạp ${suatMoi} suất vào máy. Phần không dùng mất` : `Dùng ${coSan} thành phẩm có sẵn, không nạp nguyên liệu mới`) : null,
  };
}

// Đổi suất làm món khác tụt suất tối đa thì nguyên liệu chung của hai món nháy một nhịp.
function nguyenLieuNhay(ctx, cu, moi, key) {
  const max = (menu) => new Map(products(ctx, dongMenu({ menu })).map((s) => [s.key, s.max]));
  const sau = max(moi);
  const dung = new Set(congThuc(ctx, key).map((i) => i.k));
  return [...max(cu)].filter(([k, m]) => k !== key && (sau.get(k) ?? 0) < m).flatMap(([k]) => congThuc(ctx, k).map((i) => i.k)).filter((k) => dung.has(k));
}

// Thao tác, gọi từ hanhDong của src/tools/tram.mjs. doi(ui mới) vẽ lại, lam(việc, khi xong) báo lý do nếu trượt.
export const thaoTac = ({ ctx, ui, doi, lam }) => {
  const datSuat = (key, n) => {
    const menu = { ...ui.menu, [key]: n };
    doi({ menu, nhay: nguyenLieuNhay(ctx, ui.menu ?? {}, menu, key) });
  };
  return {
    themMon: (key) => datSuat(key, ui.menu?.[key] || 1),
    datSuat,
    hoiMoBan: () => doi({ hoiMo: true, nhay: null }),
    thoiMoBan: () => doi({ hoiMo: false }),
    moBan: () => lam(() => game.moPhien(ctx, dongMenu(ui)), () => Object.assign(ui, { menu: null, hoiMo: false, phong: null, nhay: null })),
    dongMenu: () => doi({ menu: null, hoiMo: false, nhay: null }),
  };
};

const hinhSao = (x) => (x.chet ? el('small', 'ui-cb-chet', '✕ Chết') : x.sao ? el('span', 'ui-cb-sao', Array.from({ length: x.sao }, () => el('i'))) : null);
const hinhO = (x) => el('span', 'ui-cb-hinh', [hinhVat(x.ten, 'ui-icon', x.chet), hinhSao(x)]);
const oNl = (x) => el('span', `ui-cb-nl${x.trang ? ` ${x.trang}` : ''}${x.nhay ? ' nhay' : ''}`, [hinhO(x), el('b', null, `×${x.can}`)]);
const oNap = (x) => el('div', `ui-cb-o${x.thieu ? ' thieu' : ''}${x.dongCo ? ' dong-co' : ''}${x.nhay ? ' nhay' : ''}`, [
  hinhO(x), el('b', null, `${x.can}/${x.co}`), x.dongCo && el('small', null, 'còn cần cho động cơ'),
]);

// Một thẻ món. dt: điện thoại ghi giá bằng số dưới hình. co: thẻ có − số +.
function theMon(m, lam, { dt, co, bam }) {
  const khoa = m.khoa && el('span', 'ui-cb-khoa', [el('i', 'dau khoa'), el('span', null, m.khoa)]);
  const e = el(bam ? 'button' : 'div', `ui-cb-the${m.n ? ' chon' : ''}${m.mo ? ' mo' : ''}`, [
    el('span', 'ui-cb-mon', [hinhVat(m.ten, 'ui-icon-to'), m.ton > 0 && el('i', 'ton', m.ton), dt && el('b', null, m.gia)]),
    el('span', 'giua', [el('span', 'ten', m.ten), el('span', 'ds-nl', m.nl.map(oNl))]),
    !dt && !co && el('span', 'gia', [el('span', null, `${m.gia} Tally`), khoa]),
    co && (khoa || (m.coDinh ? el('span', 'co-dinh', 'Số lượng 1') : chinhSo({ giaTri: m.n, min: 0, max: m.khoa ? m.n : m.max, doi: (n) => lam.datSuat?.(m.key, n), khoa: `so:${m.key}` }))),
  ]);
  if (bam) {
    e.type = 'button';
    e.dataset.khoa = `sp:${m.key}`;
    e.disabled = !!m.khoa || (!m.n && m.max < 1);
    e.addEventListener('click', () => lam.themMon?.(m.key));
  }
  return e;
}

export function dung(mo, lam = {}) {
  const dt = laDtMay();
  const lui = nut({ chu: 'Quay lại', phim: 'Esc', lui: true, lam: lam.dongMenu });
  const moBan = nut({ chu: 'Mở bán', khoa: 'hoi-mo', chinh: true, tat: !!mo.lyDo, lyDo: mo.lyDo, lam: lam.hoiMoBan });
  const tatCa = mo.ho.flatMap((h) => h.hang);
  const nap = el('div', 'ui-cb-nap', mo.nap.map(oNap));
  const ghi = (ds) => ds.map((c) => c && el('p', 'ui-phu', c));
  const khung = dt ? man({
    ten: 'Chuẩn bị bán',
    phu: [el('b', null, mo.menuTen), el('span', null, mo.phienDai)],
    than: [
      el('div', 'ui-cb-trai', [
        ghi([mo.huongDan, mo.rong, mo.tam]),
        el('div', 'ui-cb-luoi', (mo.huongDan ? mo.menu : tatCa).map((m) => theMon(m, lam, { dt, co: true }))),
        lui,
      ]),
      el('aside', 'ui-cb-phai', [el('h2', null, 'Sẽ nạp'), nap, ghi([mo.coSan, mo.lan, mo.loi]), moBan]),
    ],
  }) : man({
    ten: 'Chuẩn bị bán',
    phu: mo.phienDai,
    phai: lui,
    than: [
      panel({ ten: 'Làm được', khoa: 'san-pham', rong: 620, phu: mo.tam, con: [ghi([mo.huongDan, mo.rong]), tatCa.map((m) => theMon(m, lam, { bam: true }))] }),
      panel({
        ten: mo.menuTen, khoa: 'menu', phu: mo.day,
        con: [mo.menu.map((m) => theMon(m, lam, { co: true })), Array.from({ length: Math.max(0, (mo.tam ? 1 : 4) - mo.menu.length) }, () => el('div', 'ui-cb-the trong', 'Ô trống'))],
      }),
      panel({
        ten: 'Sẽ nạp', khoa: 'nap', rong: 418, trang: true,
        con: [el('div', 'ui-dai-canh', [el('i', 'dau canh'), 'Nguyên liệu nạp mà không dùng sẽ mất']), nap, ghi([mo.coSan, mo.suatMoi, mo.doanhThu, mo.lan, mo.loi])],
      }),
    ],
    chan: moBan,
  });
  khung.className += ` ui-cb${dt ? ' gon' : ''}${mo.tinh ? ' tinh' : ''}`;
  if (!mo.hoi) return khung;
  return el('div', null, [khung, xacNhan({ ten: 'Mở bán?', heQua: mo.hoi, dongY: { chu: 'Mở bán', lam: lam.moBan }, quayLai: { lam: lam.thoiMoBan } })]);
}

const NL = (ten, can, them) => ({ ten, can, sao: 0, chet: false, trang: null, nhay: false, ...them });
const THE = (key, ten, gia, nl, them) => ({ key, ten, gia, nl, n: 0, max: 9, ton: 0, khoa: null, coDinh: false, mo: false, chon: false, ...them });
const VA = THE('a', 'Bộ vá vỏ', 35, [NL('Mảnh vỏ Cradle', 4)], { n: 8, max: 25, chon: true });
const LOI = THE('b:2', 'Lõi lọc khí', 50, [NL('Driftmoth', 1, { sao: 2 }), NL('Quặng sắt thiên thạch', 1)], { n: 2, max: 2, chon: true });
const LOI_CHET = THE('b:0', 'Lõi lọc khí', 30, [NL('Driftmoth', 1, { chet: true }), NL('Quặng sắt thiên thạch', 1)], { max: 3 });
const CAP = THE('c', 'Cáp kéo tàu', 50, [NL('Sợi cáp', 3, { trang: 'thieu' }), NL('Quặng sắt thiên thạch', 1)], { max: 0, mo: true, ton: 1 });
const NAP = [
  { ten: 'Mảnh vỏ Cradle', sao: 0, chet: false, can: 32, co: 40, thieu: false, dongCo: true, nhay: false },
  { ten: 'Driftmoth', sao: 2, chet: false, can: 2, co: 2, thieu: false, dongCo: false, nhay: false },
];
const GOC = {
  huongDan: null, rong: null, day: null, tam: null, lan: null, coSan: null, loi: null, hoi: null, tinh: false, phienDai: 'Phiên dài 300 giây',
  ho: [{ id: 'a', ten: VA.ten, hang: [VA] }, { id: 'b', ten: LOI.ten, hang: [LOI_CHET, LOI] }, { id: 'c', ten: CAP.ten, hang: [CAP] }],
  menuTen: 'Menu 2/4 loại', menu: [VA, LOI], suatMoi: 'Nạp 10 suất mới', nap: NAP, doanhThu: 'Doanh thu tối đa 380 Tally, chưa tính tip', lyDo: null,
};
const TRONG = { menuTen: 'Menu 0/4 loại', menu: [], suatMoi: null, nap: [], doanhThu: null, lyDo: 'Chưa chọn món nào' };
export const mau = {
  'Chưa chọn': { ...GOC, ...TRONG, ho: GOC.ho.map((h) => ({ ...h, hang: h.hang.map((x) => ({ ...x, n: 0, chon: false })) })) },
  'Đã chọn': { ...GOC, coSan: 'Dùng 3 có sẵn' },
  'Hỏi mở bán': { ...GOC, hoi: 'Nạp 10 suất vào máy. Phần không dùng mất' },
  'Menu vượt kho': { ...GOC, nap: [{ ...NAP[0], co: 20, thieu: true }, NAP[1]], lyDo: 'Thiếu nguyên liệu' },
  'Đủ bốn loại': { ...GOC, day: 'Menu đầy: bỏ bớt một loại để thêm loại khác', ho: [{ id: 'c', hang: [{ ...CAP, khoa: 'Đủ 4 loại', mo: true }] }] },
  'Kho không làm được gì': { ...GOC, ...TRONG, rong: 'Không đủ nguyên liệu cho món nào', ho: [{ id: 'c', hang: [CAP] }] },
  'Cảng chạy tạm': {
    ...GOC, tam: 'Cảng còn hỏng, chỉ bán được Bộ vá vỏ', menuTen: 'Menu tối đa 3 suất', phienDai: 'Phiên dài 180 giây', lan: 'Còn thiếu 4 Mảnh vỏ Cradle để sửa Xưởng',
    ho: [{ id: 'a', hang: [{ ...VA, n: 3, max: 3 }] }, { id: 'c', hang: [{ ...CAP, khoa: 'Sửa xong cảng' }] }], menu: [{ ...VA, n: 3, max: 3 }], suatMoi: 'Nạp 3 suất mới', nap: [{ ...NAP[0], can: 12 }], doanhThu: 'Doanh thu tối đa 105 Tally, chưa tính tip',
  },
  'Phiên hướng dẫn': {
    ...GOC, huongDan: 'Tikko gọi 1 Bộ vá vỏ. Kho thiếu phế liệu thì Tikko mang theo', ho: [], menuTen: 'Menu 1/4 loại',
    menu: [{ ...VA, n: 1, max: 1, coDinh: true }], suatMoi: 'Nạp 1 suất mới', nap: [{ ...NAP[0], can: 4, co: 0, dongCo: true }], doanhThu: 'Doanh thu tối đa 35 Tally, chưa tính tip',
  },
};
