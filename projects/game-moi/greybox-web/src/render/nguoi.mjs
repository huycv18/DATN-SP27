// Đặt người chơi vào cảnh: model 3D, không có thì hình 2D chụp sẵn (GD-129). Trả false thì chỗ gọi vẽ trụ, chỉ còn khi F9 đang ở chế độ khối.
import { nhanVat, giamChuyenDong, mucDen } from '../data/cai-dat.mjs';
import { createViec } from '../nhan-vat/viec.mjs';
import { SCREEN_W } from '../core/camera.mjs';

// Màu theo người đang điều khiển: vòng chân, vạch ngắm, viền khi bị che, đường dóng xuống bóng.
const MAU_NGUOI = { viet: '#F26B1D', niamh: '#D6309B', jonas: '#1FB5D6', mei: '#D8E21F' }; // vật cảnh
export const mauNguoi = () => MAU_NGUOI[nhanVat()];

const bo3d = (ctx) => (ctx.render?.nhanVat && !ctx.render.nhanVat.mat ? ctx.render.nhanVat : null);
const boVe = (ctx) => (ctx.render?.imageMode === 'khoi' ? null : bo3d(ctx) ?? ctx.render?.nguoi2d ?? null);
export const coModel = (ctx) => !!boVe(ctx);
/** Có model 3D, tức tự cầm được vũ khí 3D. Hình 2D thì dụng cụ vẽ bằng hình riêng. */
export const co3d = (ctx) => coModel(ctx) && !!bo3d(ctx);
/** Tấm hình người vừa vẽ { anh, canh, x, y: góc trên màn }, cho bóng mờ của cú Dash và giuNguoi. */
export const hinhNguoi = (ctx) => boVe(ctx)?.hinh ?? null;

const viecCua = new WeakMap(); // ctx -> bộ theo dõi việc đang làm
let voi = null; // đáy vòi xả và hướng phụt của khung vừa vẽ, cùng hệ với tay
let nong = null; // đầu nòng của vũ khí 3D ở khung vừa vẽ { ma, x, y }, cùng hệ với tay
let tay = null; // bàn tay phải của model ở khung vừa vẽ, u trên màn tính từ giữa người
/** Số của bước chân, đọc từ StationMovement. */
export const soBuoc = (ctx) => { const s = ctx.c1?.so?.StationMovement?.c1; return s ? { nhipDi: s.WalkCadence, nhip: s.StrideCadence, cham: s.FootContactLength, di: s.WalkSpeed, toc: s.MoveSpeed } : null; };
// Lớp đèn của tranh cộng sau cùng để không bị lớp tối phủ, nên vạch sáng trên sàn từng đè lên người. Giữ lại phần cảnh nằm trong
// bóng dáng người, cộng đèn xong thì đặt về chỗ cũ. che: người đang bị vật khác che thì thôi, kẻo khoét cả đèn của vật đó.
const giu = []; // canvas tạm, một cái cho mỗi người
// them: người khác cần giữ như người chơi (GD-136), mỗi người { anh, canh, x, y, lat }, lat: hình đang lật ngang.
// khuat(c): vẽ các vật đứng trước người lên c theo tọa độ màn, phần người khuất sau chúng thì vẫn được cộng đèn.
// luon: giữ cả khi tắt đèn, dùng cho chữ phải nằm dưới người.
export function giuNguoi(ctx, g, veDen, che = false, them = [], khuat = null, luon = false) {
  const ds = (luon || mucDen()) && globalThis.document ? [!che && hinhNguoi(ctx), ...them].filter(Boolean) : [];
  const s = g.canvas.width / SCREEN_W;
  const mieng = ds.map((h, i) => {
    const c = (giu[i] ??= document.createElement('canvas').getContext('2d'));
    const canh = Math.ceil(h.canh * s) + 2;
    if (c.canvas.width !== canh) c.canvas.width = c.canvas.height = canh;
    const [x, y] = [Math.floor(h.x * s), Math.floor(h.y * s)];
    c.globalCompositeOperation = 'copy';
    c.drawImage(g.canvas, x, y, canh, canh, 0, 0, canh, canh);
    c.globalCompositeOperation = 'destination-in';
    c.save();
    c.translate(h.x * s - x, h.y * s - y);
    if (h.lat) { c.translate(h.canh * s, 0); c.scale(-1, 1); }
    c.drawImage(h.anh, 0, 0, h.canh * s, h.canh * s);
    c.restore();
    if (khuat) {
      c.globalCompositeOperation = 'destination-out';
      c.save();
      c.setTransform(s, 0, 0, s, -x, -y);
      khuat(c);
      c.restore();
    }
    return { anh: c.canvas, x: x / s, y: y / s, canh: canh / s };
  });
  veDen();
  for (const m of mieng) g.drawImage(m.anh, m.x, m.y, m.canh, m.canh);
}
export function veNguoi(ctx, g, cam, pl, time, them = {}) {
  tay = voi = nong = null;
  const bo = boVe(ctx);
  if (!bo) return false;
  if (!viecCua.has(ctx)) viecCua.set(ctx, createViec(ctx));
  const viec = viecCua.get(ctx)(pl, time, !!them.dung);
  const so = them.dung ? soBuoc(ctx) : null;
  if (!bo.ve(g, cam, pl, time, { id: nhanVat(), yen: giamChuyenDong(), viec, so, ...them })) return false;
  // am-thanh đọc: so tăng là vừa có bàn chân chạm sàn.
  if (so) ctx.render.buocChan = { so: bo.chamSan, chay: Math.hypot(pl.vx ?? 0, pl.vz ?? 0) > (so.di + so.toc) / 2 };
  tay = bo.banTay ?? null;
  voi = bo.voi ?? null;
  nong = bo.dauNong ?? null;
  return true;
}
/** Bàn tay phải trên màn, null khi không vẽ bằng model. Trễ một khung khi dụng cụ vẽ trước người, mắt không thấy. */
export function banTay(cam, pl) {
  if (!tay) return null;
  const p = cam.toScreen(pl.x, pl.z, 0.5);
  const k = 108 * cam.scale();
  return { x: p.x + tay.x * k, y: p.y + tay.y * k };
}
/** Đầu nòng của món đang cầm trên màn, lấy từ model. null khi món đó chưa có bản 3D hay không vẽ bằng model. */
export function dauNong(cam, pl) {
  if (!nong) return null;
  const p = cam.toScreen(pl.x, pl.z, 0.5);
  const k = 108 * cam.scale();
  return { x: p.x + nong.x * k, y: p.y + nong.y * k };
}
/** Đáy các vòi xả sau lưng trên màn và véc tơ phụt dài 1 u: [{ x, y, dx, dy }]. Rỗng khi vẽ trụ hay mặc đồ trạm. Trễ một khung như banTay. */
export function voiXa(cam, pl) {
  const p = cam.toScreen(pl.x, pl.z, 0.5);
  const k = 108 * cam.scale();
  return (voi ?? []).map(([a, b]) => ({ x: p.x + a.x * k, y: p.y + a.y * k, dx: (b.x - a.x) * k, dy: (b.y - a.y) * k }));
}
