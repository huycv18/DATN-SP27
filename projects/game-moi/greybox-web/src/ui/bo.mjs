// Bộ khung chung (GIAO-DIEN.md). Mỗi hàm trả một phần tử DOM. Màn chỉ dùng các hàm này,
// thiếu gì thì thêm ở đây, không chép riêng.
import { MAU } from './mau.mjs';
import { hinhVat, hinhMa } from './hinh-vat.mjs';

/** el('div', 'lop', 'chữ' | phần tử | mảng). Con null hay false thì bỏ. */
export function el(the, lop, con) {
  const e = document.createElement(the);
  if (lop) e.className = lop;
  for (const c of [con].flat(Infinity)) {
    if (c === null || c === undefined || c === false || c === '') continue;
    e.append(c.nodeType ? c : String(c));
  }
  return e;
}

const bam = (e, lam) => { if (lam) e.addEventListener('click', () => lam()); };
const nutBam = (lop, con, khoa) => {
  const b = el('button', lop, con);
  b.type = 'button';
  if (khoa) b.dataset.khoa = khoa; // vẽ lại thì focus về đúng nút này
  return b;
};

export const phim = (chu) => el('kbd', null, chu);

/** Khung màn. chan: nút ở đáy, bên phải. Phím nằm trong nút, không có dòng nhắc phím riêng (ux-tung-man.md). */
export function man({ ten, phu, phai, than, chan }) {
  return el('div', 'ui-man', [
    el('header', 'ui-dau', [el('h1', null, ten), phu && el('div', 'ui-phu', phu), phai && el('div', 'ui-phai', phai)]),
    el('main', 'ui-than', than),
    chan && el('footer', 'ui-chan', chan),
  ]);
}

/** rong: bề rộng cố định tính bằng px thiết kế, bỏ trống thì giãn đều. trang: khung trắng ngà, cho thứ đang đọc kỹ, mỗi màn tối đa một. */
export function panel({ ten, phu, con, rong, khoa, trang }) {
  const hinh = hinhVat(ten, 'ui-icon-to'); // bảng chi tiết của một món thì có hình to cạnh tên
  const than = el('div', 'ui-panel-than', con);
  than.dataset.cuon = khoa ?? ten ?? 'panel';
  const e = el('section', `ui-panel${trang ? ' trang' : ''}`, [ten && (hinh ? el('h2', 'ui-kem-icon', [hinh, ten]) : el('h2', null, ten)), phu && el('div', 'ui-phu', phu), than]);
  if (rong) e.style.flex = `0 0 ${rong}px`;
  return e;
}

/** chinh: nút Amber, mỗi màn một nút. lui: Esc bấm nút này. Nút tắt phải có lyDo. */
export function nut({ chu, phim: p, phimTat, chinh, nguy, chon, tat, lyDo, lam, khoa, lui }) {
  const b = nutBam(`ui-nut${chinh ? ' chinh' : ''}${nguy ? ' nguy' : ''}${chon ? ' dang-chon' : ''}`, [p && phim(p), el('span', null, chu)], khoa ?? chu);
  if (lui) b.dataset.lui = '1';
  if (phimTat) b.dataset.phim = p; // lop.mjs bấm nút này khi gõ đúng chữ cái
  if (chon !== undefined) b.setAttribute('aria-pressed', String(!!chon));
  b.disabled = !!tat;
  if (!tat) { bam(b, lam); return b; }
  return el('span', 'ui-nut-bao', [b, el('small', 'ui-ly-do', lyDo)]);
}

// Đủ, thiếu: dấu có hình riêng, không chỉ dựa vào màu.
const DAU = (muc) => {
  if (muc !== 'dat' && muc !== 'thieu' && muc !== 'canh') return null; // canh: làm được nhưng phải thêm một bước
  const e = el('i', `dau ${muc}`);
  e.setAttribute('role', 'img');
  e.setAttribute('aria-label', { dat: 'đủ', thieu: 'thiếu', canh: 'cần tinh chế trước' }[muc]);
  return e;
};

export function hang({ nhan, giaTri, muc, chon, lam, khoa, ma, phu, khoaLai }) {
  // Tên món ở bên nào thì hình đứng cạnh tên bên đó.
  const icon = ma ? hinhMa(ma) : hinhVat(nhan);
  const iconPhai = icon ? null : hinhVat(giaTri);
  const con = [icon ? el('span', 'ui-kem-icon', [icon, phu ? el('span', 'hai-dong', [nhan, el('small', null, phu)]) : nhan]) : el('span', null, nhan), khoaLai && el('i', 'dau khoa'), iconPhai ? el('span', 'gia-tri ui-kem-icon', [iconPhai, DAU(muc), giaTri]) : giaTri !== undefined && el('span', 'gia-tri', [DAU(muc), giaTri])];
  const lop = `${muc ? ` ${muc}` : ''}${chon ? ' dang-chon' : ''}`;
  if (!lam) return el('div', `ui-hang${lop}`, con);
  const b = nutBam(`ui-hang-nut${lop}`, con, khoa ?? String(nhan));
  bam(b, lam);
  return b;
}

/** Một khoang bấm được trên tranh trạm. Chỉ vùng trong vong nhận chuột. dau: hong, duoc (đủ đồ để sửa), khoa hoặc bỏ trống. */
export function phongTranh({ id, ten, ghiChu, trangThai, mucTieu, dau, cho: [x, y], vong, ben, lam }) {
  const b = nutBam(`ui-phong${mucTieu ? ' muc-tieu' : ''}`, null, id);
  b.dataset.ben = JSON.stringify(ben);
  b.setAttribute('aria-label', [ten, trangThai.replace(/^[✓✕] /, ''), ghiChu].filter(Boolean).join('. '));
  b.innerHTML = `<svg viewBox="0 0 1920 1080"><polygon points="${vong.map((p) => p.join(',')).join(' ')}"/></svg>`;
  const o = el('span', 'o', [
    mucTieu && el('span', 'mui'),
    dau && el('span', `huy-hieu ${dau}`),
    el('span', `the${y > 780 ? ' tren' : ''}`, [el('b', null, ten), ghiChu && el('small', null, ghiChu)]),
  ]);
  Object.assign(o.style, { left: `${x}px`, top: `${y}px` });
  b.append(o);
  bam(b, lam);
  return b;
}

/** Dòng món trong danh sách trên khung navy: hình, tên kèm một dòng nhỏ, số lượng, cân nặng. can: đồ mục tiêu, có ghim. */
export function dongMon({ ten, phu, soLuong, kg, sao, chet, can, chon, lam, khoa }) {
  const b = nutBam(`ui-hang-nut ui-dong${chon ? ' dang-chon' : ''}`, [
    hinhVat(ten, 'ui-icon', chet) ?? el('span', 'ui-icon'),
    el('span', 'ten', [el('span', null, ten), (phu || chet || sao > 0) && el('small', null, chet ? '✕ Chết' : phu ?? saoHinh(sao))]),
    can && el('i', 'ghim'), el('span', 'so', soLuong), el('span', 'kg', kg),
  ], khoa ?? ten);
  bam(b, lam);
  return b;
}

/** Thẻ lớn bấm được: tranh trên, tên và một dòng dưới. Khóa thì vẫn đọc được lý do nhưng không bấm được. */
export function theLon({ ten, chu, hinh, chon, lyDo, lam, khoa }) {
  const b = nutBam(`ui-the-lon${chon ? ' dang-chon' : ''}`, [el('span', 'tranh', hinh), el('b', null, ten), el('span', 'chu', lyDo ?? chu)], khoa ?? ten);
  b.disabled = !!lyDo;
  if (!lyDo) bam(b, lam);
  return b;
}

/** Dải tab trên đầu một cột. */
export const tab = (ds) => el('div', 'ui-tab', ds.map((t) => {
  const b = nutBam(`ui-tab-nut${t.chon ? ' dang-chon' : ''}`, t.ten, `tab:${t.ten}`);
  b.setAttribute('aria-pressed', String(!!t.chon));
  bam(b, t.lam);
  return b;
}));

/** Ô dụng cụ đeo trên người ở Cửa khí. coDinh: ô 1 không đổi được. */
export function oDeo({ so, ten, coDinh, chon, lam }) {
  const b = nutBam(`ui-o-deo so-${so}${chon ? ' cam' : ''}${ten ? '' : ' trong'}`, [phim(so), hinhVat(ten, 'ui-hud-icon'), el('span', 'ten', [ten ?? 'Trống', coDinh && el('small', null, 'cố định')])], `o${so}`);
  b.disabled = !lam;
  bam(b, lam);
  return b;
}

/** Dòng cài đặt bật tắt: tên trái, chữ Bật/Tắt và công tắc phải. ← → đặt Tắt/Bật qua doiSo, bấm hay Enter thì lật. */
export function congTac({ ten, bat, dat, khoa, nhan }) {
  const b = nutBam('ui-muc-cd', [nhan ?? el('span', null, ten), el('span', 'gia', [el('b', null, bat ? 'Bật' : 'Tắt'), el('i', 'cong-tac')])], khoa);
  b.setAttribute('role', 'switch');
  b.setAttribute('aria-checked', String(!!bat));
  b.doiSo = (buoc) => { if ((buoc > 0) !== !!bat) dat(buoc > 0); };
  bam(b, () => dat(!bat));
  return b;
}

/** Dòng cài đặt chọn một trong vài giá trị. ds: [[giá trị, chữ]]. ← → sang ô bên, không vòng. Enter sang ô kế, vòng. */
export function dayO({ ten, ds, gia, dat, khoa, nhan }) {
  const i = ds.findIndex(([v]) => v === gia);
  const b = nutBam('ui-muc-cd', [nhan ?? el('span', null, ten), el('span', 'day-o', ds.map(([, chu], k) => {
    const o = el('b', k === i ? 'chon' : null, chu);
    o.dataset.i = k;
    return o;
  }))], khoa);
  b.setAttribute('aria-label', `${ten}: ${ds[i]?.[1] ?? 'tùy chỉnh'}`);
  b.doiSo = (buoc) => { const k = Math.max(0, Math.min(ds.length - 1, i + buoc)); if (k !== i) dat(ds[k][0]); };
  b.addEventListener('click', (e) => {
    const o = e.target.closest?.('[data-i]');
    const k = o ? Number(o.dataset.i) : (i + 1) % ds.length;
    if (k !== i) dat(ds[k][0]);
  });
  return b;
}

/** Dòng cài đặt thanh kéo kèm số. dat chạy ngay khi kéo, không dựng lại dòng. */
export function thanhKeo({ ten, gia, min, max, buoc, chu, dat, khoa, nhan }) {
  const keo = el('input');
  Object.assign(keo, { type: 'range', min, max, step: buoc, value: gia });
  keo.dataset.khoa = khoa;
  keo.setAttribute('aria-label', ten);
  const so = el('b', null, chu(gia));
  const doi = () => { so.textContent = chu(Number(keo.value)); dat(Number(keo.value)); };
  keo.addEventListener('input', doi);
  keo.doiSo = (n) => { keo.value = Number(keo.value) + n * buoc; doi(); };
  return el('div', 'ui-muc-cd', [nhan ?? el('span', null, ten), el('span', 'gia', [keo, so])]);
}

/** Một gợi ý phím ở thanh đáy K4. Có lam thì bấm chuột được, phim là một chữ cái thì gõ phím cũng bấm. */
export function phimDay({ phim: p, chu, lam, lui }) {
  const con = [p.split(' ').map((k) => phim(k)), chu && el('span', null, chu)];
  if (!lam) return el('span', 'ui-phim-day', con);
  const b = nutBam('ui-phim-day', con, `day:${p}`);
  b.dataset.ngoai = '1';
  if (lui) b.dataset.lui = '1';
  if (/^[A-Z]$/.test(p)) b.dataset.phim = p;
  bam(b, lam);
  return b;
}

/** Thanh đáy của khung K4: phím thao tác bên trái, Esc hoặc phiên bản bên phải. */
export const thanhDay = (trai, phai) => el('footer', 'ui-thanh-day', [el('div', null, trai), phai]);

/** Một số lớn kèm nhãn nhỏ, cho màn kết quả. */
export const soLon = (so, nhan) => el('div', 'ui-so-lon', [el('b', null, so), el('span', null, nhan)]);

export const luoi = (con) => el('div', 'ui-luoi', con);
export const trong = (chu) => el('div', 'ui-trong', chu);

export function saoHinh(n) {
  const e = el('span', 'ui-sao', [1, 2, 3].map((i) => el('i', i > n ? 'rong' : null)));
  e.setAttribute('role', 'img');
  e.setAttribute('aria-label', `${n} sao`);
  return e;
}

/** Thẻ vật phẩm: icon kèm tên, chưa có icon thì chỉ có tên. hinh: hình riêng thay icon. sao: 1 đến 3. */
export function theVat({ ten, phu, soLuong, sao, hiem, chet, chon, lam, khoa, hinh }) {
  const lop = `${hiem ? ' hiem' : ''}${chet ? ' chet' : ''}${chon ? ' dang-chon' : ''}`;
  const con = [
    el('span', 'hinh', [hinh ?? hinhVat(ten, 'ui-icon-to', chet), ten]),
    el('span', 'duoi', [
      el('span', 'so', soLuong),
      sao ? saoHinh(sao) : null,
      chet ? el('span', null, '✕ Chết') : null,
      hiem ? el('span', 'dau-hiem', '◆ Hiếm') : null,
    ]),
    phu && el('span', 'phu', phu),
  ];
  if (!lam) return el('div', `ui-the${lop}`, con);
  const b = nutBam(`ui-the-nut${lop}`, con, khoa ?? ten);
  bam(b, lam);
  return b;
}

/** Thanh Oxy, kg, kiên nhẫn, nhiệt. mau: tên trong MAU. e.capNhat đổi số mà không dựng lại. */
export function thanh({ nhan, giaTri, toiDa, mau = 'chu', chu }) {
  const trai = el('span');
  const phai = el('span');
  const day = el('div', 'day');
  day.style.background = `var(--ui-${mau === 'chuPhu' ? 'chu-phu' : mau in MAU ? mau : 'chu'})`;
  const e = el('div', 'ui-thanh', [el('div', 'nhan', [trai, phai]), el('div', 'ray', day)]);
  e.capNhat = (v, max = toiDa, moi = chu, ten = nhan) => {
    const w = `${max > 0 ? Math.max(0, Math.min(1, v / max)) * 100 : 0}%`;
    if (day.style.width !== w) day.style.width = w;
    if (trai.textContent !== (ten ?? '')) trai.textContent = ten ?? '';
    const t = moi ?? `${Math.round(v)}/${Math.round(max)}`;
    if (phai.textContent !== t) phai.textContent = t;
  };
  e.capNhat(giaTri, toiDa, chu);
  return e;
}

/** Ô Toolbelt. dan: số đạn, null khi không dùng đạn. */
export function oTrangBi({ phim: p, ten, dan, dangCam }) {
  const het = dan === 0;
  return el('div', `ui-o-tb${dangCam ? ' cam' : ''}${het ? ' het' : ''}`, [
    phim(p), hinhVat(ten), el('span', 'ten', ten ?? 'Trống'),
    dan === null || dan === undefined ? null : el('span', 'dan', het ? 'Hết đạn' : `Đạn ${dan}`),
  ]);
}

export function chinhSo({ giaTri, min = 0, max, doi, khoa = 'so' }) {
  const mot = (chu, buoc, het) => {
    const b = nutBam(`ui-nut-so ${buoc < 0 ? 'tru' : 'cong'}`, null, `${khoa}${chu}`);
    b.setAttribute('aria-label', buoc < 0 ? 'Bớt một' : 'Thêm một');
    b.disabled = het;
    bam(b, () => doi(giaTri + buoc));
    return het ? el('span', 'ui-nut-bao', [b, el('small', 'ui-ly-do', buoc < 0 ? 'Ít nhất' : 'Tối đa')]) : b;
  };
  return el('span', 'ui-so', [mot('-', -1, giaTri <= min), el('span', 'gia-tri', giaTri), mot('+', 1, giaTri >= max)]);
}

/** Hộp xác nhận (UI-54). "Quay lại" là nút chính và có sẵn focus, Esc cũng là quay lại. Nút làm việc đó viền đỏ. heQua nêu bằng số. */
export function xacNhan({ ten, heQua, dongY, quayLai }) {
  const lui = nut({ chu: quayLai.chu ?? 'Quay lại', chinh: true, lam: quayLai.lam, lui: true });
  lui.dataset.focus = '1';
  const hop = el('div', 'ui-hop', [
    el('h2', null, ten),
    [heQua].flat().filter(Boolean).map((d) => el('p', null, d)),
    el('div', 'nut-hop', [lui, nut({ chu: dongY.chu ?? 'Xác nhận', nguy: true, lam: dongY.lam })]),
  ]);
  hop.dataset.xacNhan = '1'; // lop.mjs phân biệt với hộp giữa màn thường
  return el('div', 'ui-hop-nen', hop);
}

/** Dòng báo, tự ẩn sau 3 giây. */
export function baoDong(chu, muc, song = 3000) {
  const e = el('div', `ui-bao${muc ? ` ${muc}` : ''}`, [DAU(muc), chu]);
  e.setAttribute('role', 'status');
  if (song) setTimeout(() => e.remove(), song);
  return e;
}

// Icon nét của màn Cài đặt (mau-cai-dat-v2), ăn màu chữ.
const ICON = {
  banhRang: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
  manHinh: 'M3 5h18v11H3zM8 20h8M12 16v4',
  banPhim: 'M2 6h20v12H2zM6 10h1M10 10h1M14 10h1M18 10h1M7 14h10',
  hop: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  nguoi: 'M12 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM4 8l8 2 8-2M12 10v5l-4 6M12 15l4 6',
  set: 'M13 2L5 14h6l-1 8 9-13h-6z',
  toanManHinh: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  matTroi: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',
  bui: 'M3 8q4-4 9 0t9 0M3 13q4-4 9 0t9 0M6 19h1M12 19h1M18 19h1',
  den: 'M12 3l2.6 6 6.4.6-4.8 4.3 1.4 6.4-5.6-3.3-5.6 3.3 1.4-6.4L3 9.6 9.4 9z',
  chu: 'M2 19L8 5l6 14M4 15h8M14 19l4-9 4 9M15.5 16h5',
  dongHo: 'M3 17a9 9 0 1 1 18 0M12 17l5-6',
  tay: 'M8 13V6a2 2 0 0 1 4 0v5-7a2 2 0 0 1 4 0v8-4a2 2 0 0 1 4 0v6a7 7 0 0 1-13 3l-3-5a2 2 0 0 1 4-1z',
  goiY: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-3 13v1h6v-1a7 7 0 0 0-3-13z',
  troi: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8',
  chop: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM3 3l18 18',
};
export function hinhNet(ten) {
  const e = el('i', 'ui-net');
  e.setAttribute('aria-hidden', 'true');
  if (ICON[ten]) e.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICON[ten]}"/></svg>`;
  return e;
}

// Hình dụng cụ của HUD (nét đơn, ăn màu chữ).
const NET = {
  tether: 'M-26 22l12-12M-14 10c14-2 0-20 16-22s4 20 20-16M14-28h14v14',
  drill: 'M-30-14h22v28h-22ZM-8-12l36 12-36 12M2-9v18M13-5v10',
  stasis: 'M-28-12h34v14h-18l-4 18h-12ZM14-16q12 11 0 22M24-22q18 17 0 34',
  binh: 'M-12-14h8v-10h8v10h8l4 8v32h-32v-32ZM-8 6h16M0-2v16',
  trong: 'M-18 0h36',
  tui: 'M-20-10h40v32h-40ZM-10-10v-8q0-6 6-6h8q6 0 6 6v8M-20 4h40',
};
export function hinhDungCu(loai) {
  const e = el('span', 'ui-hud-icon');
  if (NET[loai]) e.innerHTML = `<svg viewBox="-36 -32 72 64"><path d="${NET[loai]}"${loai === 'trong' ? ' stroke-dasharray="8 6"' : ''}/></svg>`;
  return e;
}
