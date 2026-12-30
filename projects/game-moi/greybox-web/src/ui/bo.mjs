// Bộ khung chung (GIAO-DIEN.md). Mỗi hàm trả một phần tử DOM. Màn chỉ dùng các hàm này,
// thiếu gì thì thêm ở đây, không chép riêng.
import { nhanPhim, nhapDang } from '../data/nhan-phim.mjs';
import { MAU } from './mau.mjs';
import { hinhVat, hinhMa, tachTien } from './hinh-vat.mjs';

/** el('div', 'lop', 'chữ' | phần tử | mảng). Con null hay false thì bỏ. */
export function el(the, lop, con) {
  const e = document.createElement(the);
  if (lop) e.className = lop;
  for (const c of [con].flat(Infinity)) {
    if (c === null || c === undefined || c === false || c === '') continue;
    if (c.nodeType) e.append(c); else e.append(...tachTien(String(c)));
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

/** tay: tay cầm thì tra theo phím này thay cho chu. */
export const phim = (chu, tay) => {
  const k = el('kbd', null, chu);
  k.setAttribute('data-phim', chu);
  if (tay) k.setAttribute('data-tay', tay);
  return k;
};

/** Đổi chữ mọi ô phím theo thứ đang cầm. Bảng phím (Cách chơi, Cài đặt) là bảng tra: màn chạm vẫn giữ tên phím. */
export function veLaiPhim(doc) {
  for (const k of doc.querySelectorAll('kbd[data-phim]')) {
    const bang = !!k.closest('.ui-ds-phim, .bang-hai-cot');
    const goc = (nhapDang() === 'tay' && k.getAttribute('data-tay')) || k.getAttribute('data-phim');
    const chu = nhanPhim(goc, !bang && !!k.closest('.ui-man-lop')) ?? (bang && nhapDang() !== 'tay' ? goc : null);
    const an = chu === null ? 'none' : '';
    if (k.style.display !== an) k.style.display = an;
    if (chu !== null && k.textContent !== chu) k.textContent = chu;
  }
  // Cụm chỉ còn chữ mà hết ô phím thì ẩn cả cụm.
  for (const c of doc.querySelectorAll('span.ui-phim-day')) {
    const an = [...c.querySelectorAll('kbd')].every((k) => k.style.display === 'none') ? 'none' : '';
    if (c.style.display !== an) c.style.display = an;
  }
}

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

// Nút mới hiện đúng chỗ ngón vừa chạm (nút túi, Tạm dừng): click sinh ra từ cú chạm đó rơi vào đây và đóng ngay.
// Nên chỉ nhận cú chạm đặt xuống từ chính nút này, click chỉ dành cho bàn phím (detail 0).
export function chiChamTrenNut(b, lam) {
  let xuong = false;
  b.addEventListener('pointerdown', () => { xuong = true; });
  b.addEventListener('pointercancel', () => { xuong = false; });
  b.addEventListener('pointerup', () => { if (xuong) lam(); xuong = false; });
  b.addEventListener('click', (e) => { if (!e.detail) lam(); });
}

/** Nút X góc phải trên, chỗ đóng duy nhất của mọi bảng (GD-205). Esc và nút B bấm nó qua data-lui. */
export function nutX(lam, khoa = 'dong') {
  const b = nutBam('ui-x', [el('i')], khoa);
  b.dataset.lui = '1';
  b.setAttribute('aria-label', 'Đóng');
  if (lam) chiChamTrenNut(b, lam);
  return b;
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

/**
 * Dòng cài đặt (mau-cai-dat-v3): tên trái, ‹ giá trị › hoặc thanh kéo bên phải. ← → đổi qua doiSo.
 * gia(): đọc giá trị đang đặt. ds: [[giá trị, chữ]], vòng ở hai đầu. keo: { min, max, buoc, chu }. dat(v): đặt giá trị.
 */
/** Giá trị cách v đúng n bước. Thanh kéo thì kẹp hai đầu, danh sách thì quay vòng. */
export const giaKe = ({ ds, keo }, v, n) => (keo ? Math.max(keo.min, Math.min(keo.max, v + n * keo.buoc)) : ds[(ds.findIndex(([k]) => k === v) + n + ds.length) % ds.length][0]);
/** Giá trị của thanh kéo ở chỗ ti (0 tới 1), tròn theo bước. */
export const giaTai = ({ min, max, buoc }, ti) => Math.round((min + Math.max(0, Math.min(1, ti)) * (max - min)) / buoc) * buoc;

export function dongChinh({ ten, khoa, gia, ds, keo, dat }) {
  const so = el('b');
  const ray = keo && el('i', 'ray');
  const o = el('span', `o-gia${keo ? ' keo' : ''}`, keo ? [ray, so] : [el('u', 'lui', '‹'), so, el('u', 'toi', '›')]);
  const b = nutBam('ui-dong-chinh', [el('span', null, ten), o], khoa);
  b.capNhat = () => {
    const v = gia();
    so.textContent = keo ? keo.chu(v) : ds.find(([k]) => k === v)?.[1] ?? '';
    b.setAttribute('aria-label', `${ten}: ${so.textContent}`);
    ray?.style.setProperty('--ti', (v - keo.min) / (keo.max - keo.min));
  };
  const datMoi = (v) => { if (v !== gia()) dat(v); b.capNhat(); };
  b.doiSo = (n) => datMoi(giaKe({ ds, keo }, gia(), n));
  if (keo) {
    const theoChuot = (e) => {
      const r = ray.getBoundingClientRect();
      datMoi(giaTai(keo, (e.clientX - r.left) / r.width));
    };
    o.addEventListener('pointerdown', (e) => { o.setPointerCapture(e.pointerId); theoChuot(e); });
    o.addEventListener('pointermove', (e) => { if (o.hasPointerCapture(e.pointerId)) theoChuot(e); });
  } else {
    // Chuột bấm mũi tên. Enter hay nút A thì sang giá trị kế.
    b.addEventListener('click', (e) => {
      if (e.target.closest?.('.lui')) b.doiSo(-1);
      else if (e.target.closest?.('.toi') || e.detail === 0) b.doiSo(1);
    });
  }
  b.capNhat();
  return b;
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
export const thanhDay = (trai, phai) => el('footer', 'ui-thanh-day', [el('div', null, trai), phai]); // không có phai thì nằm giữa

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
