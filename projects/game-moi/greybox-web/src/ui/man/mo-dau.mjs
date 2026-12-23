// UI-01 Menu chính.
import { el, man, panel, nut, xacNhan } from '../bo.mjs';
import { laFocus } from './chung.mjs';

export const id = 'mo-dau';

export function dung(mo, lam = {}) {
  const co = mo.luu === 'co';
  const moi = nut({
    chu: 'Thế giới mới', chinh: !co, tat: !!mo.lyDoMoi, lyDo: mo.lyDoMoi, khoa: 'moi',
    lam: co || mo.luu === 'hong' ? lam.hoiGhiDe : lam.choiMoi,
  });
  const nuts = [
    co && laFocus(nut({ chu: 'Chơi tiếp', chinh: true, lam: lam.choiTiep, khoa: 'tiep' })),
    moi,
    nut({ chu: 'Bay thử', lam: lam.bayThu }),
  ];
  const e = man({
    ten: 'The Novent',
    phu: 'greybox chơi một mình',
    than: [panel({ rong: 560, ten: mo.ghiChu, con: [mo.canhBao && el('div', 'ui-ly-do', mo.canhBao), ...nuts, el('div', 'ui-phu', 'Bay thử là bản đo đường bay: không kho, không lưu')] })],
    chan: [{ phim: 'Mũi tên', chu: 'Chọn' }, { phim: 'Enter', chu: 'Bấm' }],
  });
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
