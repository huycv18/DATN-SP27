// UI-38 Buổi tối: bán, đi đêm hoặc ngủ (ux-ui.md 2.14 Đợt B). Mỗi thẻ là một panel có một nút.
//   moHinh(ctx) -> mô hình | dung(mo, lam) | thaoTac({ ctx, doi }) -> lam cho dung
import { man, nut, theLon } from '../bo.mjs';
import { hinhMan } from '../hinh-vat.mjs';
import { menuDau } from './chuan-bi-ban.mjs';
import * as game from '../../game/index.mjs';

export const id = 'buoi-toi';

export function moHinh(ctx) {
  const g = ctx.game;
  const the = (ma, ten, viec, nutChu, kiem) => ({ ma, ten, viec, nut: nutChu, lyDo: kiem.ok ? null : kiem.lyDo });
  const ds = [
    the('ban', 'Giờ giao thương', [g.milestones['C1.8'] ? 'Chọn hàng, mở cảng, bán cho tàu ghé lấy Tally' : 'Phiên hướng dẫn: giao một Hàng phế liệu cho Tikko'], 'Chuẩn bị bán', game.kiemMoPhien(ctx)),
    // Phải ghi rõ là số thử (GD-098, CHOI-MOT-MINH.md).
    the('dem', 'Night Expedition', ['Ra bãi vỡ ban đêm', 'Số thử, còn có thể đổi'], 'Đi đêm', game.kiemXuatPhat(ctx)),
    the('ngu', 'Bỏ qua và đi ngủ', [`Bỏ tối nay, sang Ngày ${g.day + 1}`], 'Đi ngủ', game.kiemNgu(ctx)),
  ];
  // Thẻ có mục tiêu chương được chọn sẵn: đơn hướng dẫn trước, sau đó là bán hàng. Khóa thì lấy thẻ mở đầu tiên.
  const chon = ds.find((d) => !d.lyDo)?.ma ?? null;
  return { phu: `Ngày ${g.day}, ${game.TEN_PHA[g.phase]}. Tally ${g.tally}`, the: ds.map((d) => ({ ...d, chinh: d.ma === chon })) };
}

// Chuẩn bị bán giữ phong = 'buoitoi' để Quay lại ở UI-14 về đúng màn này.
export const thaoTac = ({ ctx, doi }) => ({
  toi: {
    ban: () => doi({ menu: menuDau(ctx) }),
    dem: () => doi({ phong: 'cuakhi' }),
    ngu: () => doi({ phong: 'ngu' }),
  },
});

const TRANH = { ban: 'toi-giao-thuong', dem: 'toi-di-dem', ngu: 'toi-ngu' };

export function dung(mo, lam = {}) {
  return man({
    ten: 'Tối nay làm gì?',
    phu: mo.phu,
    phai: nut({ chu: 'Quay lại', phim: 'Esc', lui: true, lam: lam.dong }),
    than: mo.the.map((t) => {
      const e = theLon({ ten: t.ten, chu: t.viec.join('. '), hinh: hinhMan(TRANH[t.ma]), chon: t.chinh, lyDo: t.lyDo, lam: lam.toi?.[t.ma], khoa: t.ma });
      if (t.chinh) e.dataset.focus = '1';
      return e;
    }),
  });
}

const T = (ma, ten, viec, n, lyDo = null, chinh = false) => ({ ma, ten, viec, nut: n, lyDo, chinh });
const DEM = ['Ra bãi vỡ ban đêm', 'Số thử, còn có thể đổi'];
export const mau = {
  'Tối hướng dẫn': { phu: 'Ngày 4, Tối. Tally 0', the: [
    T('ban', 'Giờ giao thương', ['Phiên hướng dẫn: giao một Hàng phế liệu cho Tikko'], 'Chuẩn bị bán', null, true),
    T('dem', 'Night Expedition', DEM, 'Đi đêm', 'Đi đêm mở sau đơn hướng dẫn'), T('ngu', 'Bỏ qua và đi ngủ', ['Bỏ tối nay, sang Ngày 5'], 'Đi ngủ')] },
  'Đủ ba lựa chọn': { phu: 'Ngày 6, Tối. Tally 420', the: [
    T('ban', 'Giờ giao thương', ['Chọn hàng, mở cảng, bán cho tàu ghé lấy Tally'], 'Chuẩn bị bán', null, true),
    T('dem', 'Night Expedition', DEM, 'Đi đêm'), T('ngu', 'Bỏ qua và đi ngủ', ['Bỏ tối nay, sang Ngày 7'], 'Đi ngủ')] },
  'Cảng chưa sửa': { phu: 'Ngày 2, Tối. Tally 0', the: [
    T('ban', 'Giờ giao thương', ['Phiên hướng dẫn: giao một Hàng phế liệu cho Tikko'], 'Chuẩn bị bán', 'Cần sửa Khoang liên lạc và Cảng'),
    T('dem', 'Night Expedition', DEM, 'Đi đêm', 'Đi đêm mở sau đơn hướng dẫn'), T('ngu', 'Bỏ qua và đi ngủ', ['Bỏ tối nay, sang Ngày 3'], 'Đi ngủ', null, true)] },
};
