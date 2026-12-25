// Đo tốc độ máy (GD-120): mở Demo với ?do-toc-do=1. Chạy 20 giây qua ba nơi rồi hiện số hình mỗi giây và tên card, để người thử chụp màn hình gửi lại.
// Mượn phần vẽ của trình chiếu nên không có HUD và không ghi bản lưu nào.
import { SCREEN_W, SCREEN_H } from './core/camera.mjs';
import { chayTrinhChieu, doanLuc } from './trinh-chieu.mjs';
import { chatLuong } from './data/cai-dat.mjs';
import { MAU_HUD, phongCanvas } from './ui/mau.mjs';

export const DOAN_DO = [
  { ten: 'Trung tâm trạm', loai: 'tram', giay: 6, phong: null, nguoi: [0, 0], khung: [-2.8, 2.8], co: 5.1, den: [[960, 510, 0, 1300]] },
  { ten: 'Bến Ember', loai: 'ngoai', giay: 7, di: [[-4, 40], [9, 33]], co: [5, 5] },
  { ten: 'Bãi vỡ', loai: 'ngoai', giay: 7, di: [[60, 46], [82, 56]], co: [5, 5] },
];
const BO = 1; // giây đầu mỗi nơi không tính, lúc đó còn đang nạp hình

/** Từ khoảng cách giữa các khung (ms) ra { hinh: số hình mỗi giây thường thấy (trung vị), cham: số hình mỗi giây ở 5% khung chậm nhất, khung: cú khựng dài nhất (ms) }. */
export function thongKe(ms) {
  if (!ms.length) return { hinh: 0, cham: 0, khung: 0 };
  const ds = [...ms].sort((a, b) => a - b);
  const o = (phan) => ds[Math.min(ds.length - 1, Math.floor(ds.length * phan))];
  return { hinh: Math.round(1000 / o(0.5)), cham: Math.round(1000 / o(0.95)), khung: Math.round(ds.at(-1)) };
}

function tenCard(cua) {
  const gl = cua.document.createElement('canvas').getContext('webgl');
  const mo = gl?.getExtension('WEBGL_debug_renderer_info');
  return gl ? String(gl.getParameter(mo ? mo.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : 'không có WebGL';
}

export async function chayDoTocDo({ canvas, images, cua = window, ...con }) {
  const g = canvas.getContext('2d');
  const chieu = chayTrinhChieu({ canvas, images, cua, ds: DOAN_DO, tu: false, ...con });
  const chu = (noi, x, y, co = 'tieuDe', mau = MAU_HUD.chu) => { g.font = phongCanvas(co); g.textAlign = 'left'; g.fillStyle = mau; g.fillText(noi, x, y); };
  const nen = () => { g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = MAU_HUD.lot; g.fillRect(0, 0, SCREEN_W, SCREEN_H); };
  nen();
  chu('Đang nạp hình, chờ một chút...', 160, 300);
  await images.sau;
  const tong = DOAN_DO.reduce((s, d) => s + d.giay, 0);
  const so = DOAN_DO.map(() => []);
  for (const s of [1, 8, 12, 15, 19]) { chieu.khung(s, 0.1); nen(); chu('Đang nạp hình, chờ một chút...', 160, 300); await new Promise((r) => { cua.setTimeout(r, 400); }); } // chạy nháp để hình lên card hết rồi mới tính
  const khungKe = () => new Promise((r) => { cua.requestAnimationFrame(r); });
  const dau = await khungKe();
  let cu = dau;
  for (;;) {
    const luc = await khungKe();
    const s = (luc - dau) / 1000;
    if (s >= tong) break;
    const { i, t } = doanLuc(s, DOAN_DO);
    if (t > BO) so[i].push(luc - cu);
    chieu.khung(s, Math.min(0.1, (luc - cu) / 1000));
    chu(`Đang đo ${DOAN_DO[i].ten}, còn ${Math.ceil(tong - s)} giây`, 60, 1030);
    cu = luc;
  }
  nen();
  chu('Kết quả đo tốc độ', 160, 180);
  chu('Hình mỗi giây', 760, 280, 'to');
  chu('Lúc chậm', 1100, 280, 'to');
  chu('Khựng dài nhất', 1380, 280, 'to');
  const ket = so.map((ms, i) => ({ ten: DOAN_DO[i].ten, ...thongKe(ms) }));
  ket.forEach((k, i) => { const y = 350 + i * 70; chu(k.ten, 160, y); chu(String(k.hinh), 760, y); chu(String(k.cham), 1100, y); chu(`${(k.khung / 1000).toFixed(2).replace('.', ',')} giây`, 1380, y); });
  chu(`Card: ${tenCard(cua)}`, 160, 640, 'chu');
  chu(`Màn hình: ${cua.innerWidth} x ${cua.innerHeight}, tỉ lệ ${cua.devicePixelRatio}. Mức hình: ${{ nhe: 'Nhẹ', vua: 'Cân bằng', dep: 'Đẹp' }[chatLuong()] ?? chatLuong()}`, 160, 690, 'chu');
  chu('Số hình mỗi giây không vượt được tần số của màn hình, thường là 60.', 160, 740, 'chu');
  chu('Chụp màn hình này rồi gửi lại. Bấm phím R để tải lại trang.', 160, 830, 'to');
  cua.addEventListener('keydown', (e) => { if (e.code === 'KeyR') cua.location.reload(); });
  return ket;
}
