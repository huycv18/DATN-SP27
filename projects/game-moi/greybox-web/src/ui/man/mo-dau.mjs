// UI-01 Menu chính.
import { el, man, panel, nut, xacNhan, phim } from '../bo.mjs';
import { MO_DAU } from '../../data/chi-dan.mjs';
import { nenTranh } from '../hinh-vat.mjs';
import { laFocus, cot } from './chung.mjs';

export const id = 'mo-dau';

// Logo Lead chốt, gốc 1292 px. Rộng 640 px thiết kế nên ở màn 4K vẫn không phóng quá cỡ gốc.
// Không tải được hình thì trình duyệt hiện chữ alt theo kiểu của tên màn.
function logo() {
  const e = el('img');
  Object.assign(e, { src: 'anh/the-novent-logo.png', alt: 'The Novent', draggable: false });
  Object.assign(e.style, { display: 'block', width: '640px', height: 'auto' });
  return e;
}

// Panel chỉ cao bằng nội dung, chỗ còn lại cho bảng phím.
function gon(o) {
  const e = panel(o);
  e.style.flex = '0 0 auto';
  return e;
}

export function dung(mo, lam = {}) {
  const co = mo.luu === 'co';
  const moi = nut({
    chu: 'Thế giới mới', chinh: !co, tat: !!mo.lyDoMoi, lyDo: mo.lyDoMoi, khoa: 'moi',
    lam: co || mo.luu === 'hong' ? lam.hoiGhiDe : lam.choiMoi,
  });
  const nuts = [
    co && laFocus(nut({ chu: 'Chơi tiếp', chinh: true, lam: lam.choiTiep, khoa: 'tiep' })),
    moi,
    mo.dev && nut({ chu: 'Bay thử', lam: lam.bayThu }),
    nut({ chu: 'Cài đặt', lam: lam.caiDat }),
  ];
  const e = man({
    ten: logo(),
    phu: MO_DAU.gioiThieu,
    than: [cot([gon({ ten: mo.ghiChu, con: [mo.canhBao && el('div', 'ui-ly-do', mo.canhBao), ...nuts, mo.dev && el('div', 'ui-phu', 'Bay thử là bản đo đường bay: không kho, không lưu')] }),
    panel({ ten: 'Phím', con: [
      MO_DAU.phim.map(([p, viec]) => el('div', 'ui-bang-phim', [el('span', null, p.split(', ').map((k) => phim(k))), el('span', null, viec)])),
      el('div', 'ui-phu', MO_DAU.chan),
    ] })], 620)],
    chan: [{ phim: 'Mũi tên', chu: 'Chọn' }, { phim: 'Enter', chu: 'Bấm' }],
  });
  e.classList.add('dau-doc');
  const nen = nenTranh('nen-mo-dau', '57% 50%');
  if (nen) { e.classList.add('co-tranh'); e.prepend(nen); }
  if (mo.hoi) {
    e.append(xacNhan({
      ten: 'Ghi đè bản lưu cũ?',
      heQua: [mo.ghiChu, 'Thế giới mới sẽ xóa bản lưu này, không lấy lại được'],
      dongY: { chu: 'Ghi đè', lam: lam.choiMoi },
      quayLai: { lam: lam.thoiGhiDe },
    }));
  }
  return e;
}

const CO = { luu: 'co', ghiChu: 'Lần lưu: Ngày 12, Chiều', lyDoMoi: null, hoi: false };
export const mau = {
  'Có bản lưu': CO,
  'Đang dở chuyến': { ...CO, ghiChu: 'Lần lưu: Ngày 1, Chiều', canhBao: 'Chuyến đang dở. Chơi tiếp sẽ về trạm, mất đồ của chuyến này và tính là đã dùng pha Chiều' },
  'Chưa có bản lưu': { luu: 'khong', ghiChu: 'Chương 1, chơi một mình', lyDoMoi: null, hoi: false },
  'Bản lưu hỏng': { luu: 'hong', ghiChu: 'Bản lưu hỏng, không đọc được', lyDoMoi: null, hoi: false },
  'Hỏi ghi đè': { ...CO, hoi: true },
};
