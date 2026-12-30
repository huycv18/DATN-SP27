// Chữ, thẻ và thanh bám theo vật trong cảng: HCH-05, 06, 11, 13 đến 18 và thẻ tại chỗ UI-46 (ux-ui.md 2.7, 2.14).
// moHinhVat là hàm thuần, chỉ đọc ctx.trade. veChuCang vẽ mô hình đó. Phần HUD ở mép màn: src/ui/man/cang.mjs.
import { nhanPhim } from '../data/nhan-phim.mjs';
import { mayManCham, giamChuyenDong } from '../data/cai-dat.mjs';
import { SCREEN_W, SCREEN_H, le } from '../core/camera.mjs';
import { so, price, productName, parseKey, cangHong, toWorld } from '../trade/menu.mjs';
import { CHO_DAU } from './canh-vip.mjs';
import { SO_TAM } from '../trade/so-tam.mjs';
import { viTriDiem, vungSang } from '../trade/dich-vu.mjs';
import * as thoai from '../data/thoai.mjs';
import { CO, MAU, phongCanvas } from '../ui/mau.mjs';
import { anhVat, anhMan, urlHinh } from '../ui/hinh-vat.mjs';
import { isNear, pxMay, coDoc, oHud, vungAn, neKhung, neSat, duoiChi } from './nhan.mjs';

const NGUY = MAU.nguy;
const CANH = MAU.canhBao; // sắp kẹt mà chưa kẹt
const CAO_CHU = 28;
const HANG_DOI = 4;        // HCH-13: hàng đợi tối đa 4 ô nhìn thấy
export const TAU = { TA01: 'Loose Bolt', TA02: 'Tàu vội' };
const PHIM_NHAN = 'E';
export const DICH_VU = { recharge: 'Nạp năng lượng', hull: 'Vá vỏ', diag: 'Chẩn đoán' }; // strings.tsv lbl.svc.*
export const PHIM_TU_CHOI = 'R'; // ux-ui.md 2.9, input.mjs gửi ctx.input.decline

// ---- Hình riêng từng món: đa giác trong ô -1..1, y xuống dưới ----
const vong = (n, r = 1, lech = 0) => Array.from({ length: n }, (_, i) => {
  const a = -Math.PI / 2 + lech + (i * 2 * Math.PI) / n;
  return [Math.cos(a) * r, Math.sin(a) * r];
});
export const HINH = {
  'CGO-101': { mau: '#C9A78A', ve: [[-0.9, -0.5], [0.2, -0.9], [0.9, -0.1], [0.5, 0.8], [-0.7, 0.7]] }, // vật cảnh
  'CGO-115': { mau: '#F08A5A', ve: vong(16), lo: vong(16, 0.45) }, // vật cảnh
  'CGO-116': { mau: '#A9D4F5', ve: vong(6) }, // vật cảnh
  'CGO-161': { mau: '#7FC48A', ve: [[0, -0.2], [1, -0.9], [0.8, 0.5], [0, 0.3], [-0.8, 0.5], [-1, -0.9]] }, // vật cảnh
  'CGO-162': { mau: '#7F9BF0', ve: [[0, -1], [0.65, 0.05], [0.6, 0.6], [0, 0.95], [-0.6, 0.6], [-0.65, 0.05]] }, // vật cảnh
  'CGO-163': { mau: '#E08AB8', ve: [[-0.9, -0.6], [0.4, -0.8], [1, 0], [0.4, 0.8], [-0.2, 0.6], [0.2, 0], [-0.2, -0.3]] }, // vật cảnh
  'CGO-164': { mau: '#D8D070', ve: [[-0.3, -1], [0.7, -1], [0.15, -0.2], [0.7, -0.2], [-0.4, 1], [-0.05, 0.1], [-0.6, 0.1]] }, // vật cảnh
};
const HINH_LA = { mau: '#E6E6F0', ve: vong(4, 1, Math.PI / 4) }; // vật cảnh
export const hinhMon = (key) => HINH[parseKey(key).productId] ?? HINH_LA;

// ---- Mô hình ----

const mon = (ctx, key) => {
  const { productId, star } = parseKey(key);
  return { key, ten: productName(ctx, productId), sao: star || 0, chet: star === 0 };
};
// 3 nấc của thanh kiên nhẫn: đổi hình ở 50% và 25% (HCH-06, GDM 2026-12-24).
export const nac = (ti) => (ti > 0.5 ? 3 : ti > 0.25 ? 2 : 1);

/** Đơn sẽ phải chế, theo thứ tự đặt. Đơn đã có hàng ở quầy, trên tay, trong máy hay ô cất thì bỏ (G25). */
export function hangDoiMay(t) {
  const co = { ...t.stash };
  for (const k of [...t.counter, t.hand, t.fab.job?.key]) if (k) co[k] = (co[k] ?? 0) + 1;
  const con = { ...t.fab.loaded };
  const ra = [];
  for (const { key } of t.orders) {
    if (co[key] > 0) { co[key] -= 1; continue; }
    if (con[key] > 0) { con[key] -= 1; ra.push(key); }
  }
  return ra;
}

// Ngắn để vừa bảng máy, cách gỡ nằm ở dòng gợi ý (ux-tung-man.md U2.11).
const DUNG = { 'quầy đầy': 'Quầy đầy', 'khay chất thải đầy': 'Khay đầy', 'quá nhiệt': 'Quá nhiệt' };

function chuMay(ctx, coBaoTri) {
  const t = ctx.trade;
  const { job, blocked } = t.fab;
  const lyDo = blocked.map((b) => DUNG[b] ?? `Dừng: ${b}`);
  const nong = coBaoTri && t.heat >= so(ctx, 'Cooling', 'HeatWarningThreshold');
  if (lyDo.length) return { chu: lyDo, xau: true };
  if (nong && t.overheated) return { chu: ['Quá nhiệt'], xau: true };
  if (nong) return { chu: ['Máy nóng'], xau: false, canh: true };
  return { chu: [job ? 'Đang chế' : 'Chờ đơn'], xau: false };
}

// Lời của Tikko lúc giao xong đơn hướng dẫn (VO_TIK_C18_0, cot-truyen.md mục 2.5). Hiện tới khi tàu rời hẳn, phiên không dừng.
function loiTikko(t) {
  const cau = thoai.BONG_BONG?.['C1.8'];
  const i = t.docks.findIndex((d) => d.ship?.type === SO_TAM.tutorialShip && ['done', 'undocking'].includes(d.ship.state));
  return cau && t.stage === 'tutorial' && t.stats.delivered && i >= 0 ? { i, ten: cau.ten, cau: cau.cau } : null;
}

// Bong bóng hình của Tikko (ban-giao/art/mo-dau.md), ô xếp dọc theo o, đuôi ở góc dưới trái. Chưa có Linh thì tàu không có chữ (G51b).
export const BONG_HINH = { file: 'ui/bong-tikko.webp', o: ['ghe', 'xin', 'cho', 'tra', 'oxy', 've', 'chao'], rong: 240, cao: 132, net: 2, duoi: [30, 127] };

function bongCua(t, s, don) {
  if (s.state === 'docking') return 'ghe';
  if (s.state === 'waiting') return don && nac(don.patience / don.patienceMax) === 1 ? 'cho' : 'xin';
  // Đơn đầu: trả Tally, đưa tờ hình vẽ, rồi chào và đi.
  if (s.state === 'done') return t.stage === 'tutorial' && s.timer <= SO_TAM.tutorialHinh ? 've' : 'tra';
  return s.daGiao && t.stage !== 'tutorial' ? 'tra' : 'chao';
}

export function moHinhVat(ctx) {
  const t = ctx.trade;
  const coBaoTri = !cangHong(t.stage);
  const p = t.prompt;
  const tauCua = t.docks.map((d, i) => {
    const s = d.ship;
    if (!s) return null;
    const don = t.orders.find((o) => o.id === s.orderId);
    const dv = s.service;
    const hien = dv?.state === 'offered' || dv?.state === 'accepted';
    const canh = p?.i === i && (p.type === 'accept' || p.type === 'service');
    const nhan = dv?.state === 'accepted';
    const diem = dv?.diem?.map((d, k) => ({ ...viTriDiem(i, d.lech, SO_TAM.dichVu.dauNgoaiMep), xong: d.xong, gan: nhan && canh && p.diem === k }));
    const daVa = diem?.filter((d) => d.xong).length;
    return {
      i, ten: TAU[s.type] ?? 'Tàu lạ', voi: s.type === 'TA02', dangDung: s.state === 'waiting' || s.state === 'done',
      bong: ctx.game?.milestones?.['C1.6'] ? null : bongCua(t, s, don),
      don: don ? { ...mon(ctx, don.key), giay: Math.ceil(don.patience), ti: Math.max(0, don.patience / don.patienceMax) } : null,
      dichVu: hien ? {
        loai: dv.kind, ten: DICH_VU[dv.kind], sai: dv.wait > 0,
        trangThai: dv.wait > 0 ? (dv.kind === 'diag' ? 'Chưa đúng, thử lại' : 'Trượt, thử lại') : diem ? (nhan ? `Đã vá ${daVa}/${diem.length}` : `${diem.length} điểm hở`) : nhan ? 'Đã nhận' : 'Được mời',
        nhan, canh, diem,
        tien: `+${so(ctx, 'RewardProfile', 'ServiceBaseReward')} Tally`,
        tienDo: nhan && diem ? daVa / diem.length : null,
        nap: nhan && canh && dv.kind === 'recharge' ? { muc: dv.muc, vung: vungSang(dv) } : null,
        moBang: t.board === i,
        // Trước giao dùng chung thanh của đơn. Sau giao mới có đồng hồ riêng (G35, G36).
        rieng: dv.when === 'post' && s.state === 'done'
          ? { giay: Math.ceil(dv.patience), ti: Math.max(0, dv.patience / so(ctx, 'PatienceProfile', 'PostServicePatience')) } : null,
      } : null,
    };
  });
  const dock = t.docks.map((d, i) => ({
    i, ket: d.needsReset,
    chu: d.closed || d.needsReset ? `Dock ${i + 1}: ${d.closed ? 'chưa sửa' : 'khóa neo kẹt'}` : null, // chỉ ghi khi dock chưa dùng được, còn lại nhìn tàu là biết
  }));

  const hang = hangDoiMay(t);
  const may = { ...chuMay(ctx, coBaoTri), dang: t.fab.job ? { ...mon(ctx, t.fab.job.key), tienDo: Math.min(1, t.fab.job.progress) } : null, hang: hang.slice(0, HANG_DOI), du: Math.max(0, hang.length - HANG_DOI) };

  const maxNhiet = so(ctx, 'Cooling', 'MaxHeat');
  const nguongNong = so(ctx, 'Cooling', 'HeatWarningThreshold');
  const sucChua = so(ctx, 'Waste', 'WasteCapacity');
  const thaiDay = t.waste + SO_TAM.wastePerProduct > sucChua;
  const nhiet = coBaoTri ? {
    ti: t.heat / maxNhiet, vach: nguongNong / maxNhiet, so: `${Math.round(t.heat)}/${maxNhiet}`,
    chu: t.overheated ? 'Quá nhiệt' : t.heat >= nguongNong ? 'Máy nóng' : null, nguy: t.overheated,
  } : null;
  const thai = coBaoTri ? {
    ti: t.waste / sucChua, vach: so(ctx, 'Waste', 'WarningThreshold'), so: `${Math.round(t.waste)}/${sucChua}`,
    chu: thaiDay ? 'Khay đầy' : t.waste >= sucChua * so(ctx, 'Waste', 'WarningThreshold') ? 'Gần đầy' : null, nguy: thaiDay,
  } : null;

  // Bấm E: lời nhắc trên đầu người (HCH-11). Giữ E: thẻ cạnh thiết bị (UI-46).
  const NHAC = {
    take: () => `Lấy ${productName(ctx, t.counter[p.i])}`, put: () => 'Đặt lên quầy', stash: () => 'Cất vào ô cất', deliver: () => 'Giao hàng',
  };
  let nhac = p && NHAC[p.type] ? { phim: PHIM_NHAN, chu: NHAC[p.type]() } : null;
  if (!nhac && t.hand) {
    // Đứng ở dock mà cầm nhầm món thì nói ra, hàng không mất (G33).
    const i = t.layout.docks.findIndex((d) => Math.hypot(d.x - t.player.x, d.z - t.player.z) <= SO_TAM.interactRange);
    if (tauCua[i]?.don && tauCua[i].don.key !== t.hand) nhac = { phim: null, chu: `Sai loại, tàu cần ${productName(ctx, tauCua[i].don.key)}` };
  }
  const tienDo = t.hold && t.hold.type === p?.type ? Math.min(1, t.hold.progress) : 0;
  const the = p?.type === 'cool' ? { cho: 'cooling', ten: 'Làm mát máy', ti: t.heat / maxNhiet, ghi: `Nhiệt ${Math.round(t.heat)}/${maxNhiet}`, dang: !!t.hold }
    : p?.type === 'dispose' ? { cho: 'waste', ten: 'Nén chất thải', ti: tienDo, ghi: 'Thả ra là làm lại', dang: !!t.hold }
      : p?.type === 'reset' ? { cho: 'dock', i: p.i, ten: 'Mở khóa neo', ti: tienDo, ghi: 'Thả ra là làm lại', dang: !!t.hold } : null;

  return {
    tau: tauCua, dock, may, nhiet, thai, nhac, the,
    loi: ctx.game?.milestones?.['C1.6'] ? loiTikko(t) : null, // chưa có Linh thì không ai dịch, tàu chỉ có hình (G51b)
    quay: t.counter.map((k) => (k ? mon(ctx, k) : null)),
    oCat: Object.values(t.stash).reduce((a, b) => a + b, 0),
    cat: Object.keys(t.stash).filter((k) => t.stash[k] > 0).slice(0, 3).map((k) => mon(ctx, k)), // hình ở ô cất, tối đa 3 loại, số đủ ở chữ
    tay: t.hand ? mon(ctx, t.hand) : null,
    gia: t.hand ? price(ctx, t.hand) : null,
  };
}

// ---- Vẽ ----

const kep = (v, a, b) => Math.max(a, Math.min(b, v));
const rongChu = (g, s, co) => g.measureText?.(s)?.width ?? s.length * co * 0.52;
const LE_X = 96;
const LE_Y = 54;

// Điện thoại: phóng thẻ để chữ 20 px của khung thành 14 px thật.
const phongDt = () => coDoc(20) / 20;
// Vẽ quanh gốc x, y ở cỡ phóng f.
function phong(g, x, y, f, ve) {
  if (f === 1) return ve(x, y);
  g.save();
  g.translate(x, y);
  g.scale(f, f);
  ve(0, 0);
  g.restore();
}

// Chữ có viền tối, trả về bề rộng. canh: left, center, right.
function chu(g, s, x, y, { co = 20, dam = 600, mau = MAU.chu, canh = 'left', vien = true, rong } = {}) {
  g.font = phongCanvas(co, dam);
  g.textAlign = canh;
  g.textBaseline = 'middle';
  if (vien) {
    g.lineWidth = 5;
    g.lineJoin = 'round';
    g.strokeStyle = MAU.nen;
    g.strokeText(s, x, y, rong);
  }
  g.fillStyle = mau;
  g.fillText(s, x, y, rong); // rong: chữ dài hơn thì ép hẹp lại, không tràn khỏi thẻ
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  return rongChu(g, s, co);
}

// Khung chỉ khâu như mọi màn. Cạnh lặp theo mảnh 64 px để mũi khâu không giãn. Chưa có hình thì khung trơn.
function nen(g, x, y, w, h, vien = null) {
  const img = anhMan('khung-phu-nho');
  if (img) {
    const [s, X, Y, W, H] = [28, x - 6, y - 6, w + 12, h + 12];
    const manh = (dai, d0) => {
      const n = Math.max(1, Math.round((dai - 2 * s) / 64));
      const o = (dai - 2 * s) / n;
      return [[0, s, d0, s], ...Array.from({ length: n }, (_, i) => [s, 64, d0 + s + i * o, o]), [92, s, d0 + dai - s, s]];
    };
    if (H >= 2 * s) for (const [sy, sh, dy, dh] of manh(H, Y)) for (const [sx, sw, dx, dw] of manh(W, X)) g.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    if (!vien) return;
    g.strokeStyle = vien;
    g.lineWidth = CO.vien;
    g.strokeRect(x + 2, y + 2, w - 4, h - 4);
    return;
  }
  g.fillStyle = MAU.nenHud;
  g.strokeStyle = vien ?? MAU.vien;
  g.lineWidth = CO.vien;
  g.beginPath();
  g.rect(x, y, w, h);
  g.fill();
  g.stroke();
}

// GD-180: cỡ hình hàng và sao theo px thật, không theo món. Mọi chỗ dùng chung một hình CGO (đọc qua bảng hình).
/** Cạnh hình ở quầy, trên tay, ô cất (px khung). */
export const coOMon = () => (mayManCham() ? 28 * pxMay() : 56);
export function veMon(g, x, y, r, key) {
  const { productId, star } = parseKey(key);
  const chet = star === 0;
  const img = anhVat(productId);
  if (img) {
    g.globalAlpha = chet ? 0.55 : 1;
    g.drawImage(img, x - r * 1.35, y - r * 1.35, r * 2.7, r * 2.7);
    g.globalAlpha = 1;
    if (chet) gachChet(g, x, y, r);
    return;
  }
  const h = hinhMon(key);
  const duong = (ds) => ds.forEach(([a, b], i) => (i ? g.lineTo(x + a * r, y + b * r) : g.moveTo(x + a * r, y + b * r)));
  g.beginPath();
  duong(h.ve);
  g.closePath();
  if (h.lo) { duong([...h.lo].reverse()); g.closePath(); }
  g.globalAlpha = chet ? 0.55 : 1;
  g.fillStyle = h.mau;
  g.fill();
  g.globalAlpha = 1;
  g.strokeStyle = MAU.nen;
  g.lineWidth = 2;
  g.stroke();
  if (chet) gachChet(g, x, y, r);
}
function gachChet(g, x, y, r) {
  g.strokeStyle = NGUY;
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke();
}

// Chỉ sao đặc, đếm là ra. x: mép trái, y: tâm, c: cỡ một sao.
const SAO = vong(10).map(([a, b], i) => (i % 2 ? [a * 0.48, b * 0.48] : [a, b]));
const rongSao = (n, c) => n * c + ((n - 1) * c) / 12;
function veSao(g, x, y, n, c) {
  g.fillStyle = MAU.amber;
  g.strokeStyle = MAU.nen;
  g.lineWidth = 2;
  for (let i = 0; i < n; i++) {
    const tam = x + c / 2 + i * (c + c / 12);
    g.beginPath();
    SAO.forEach(([a, b], k) => (k ? g.lineTo(tam + (a * c) / 2, y + (b * c) / 2) : g.moveTo(tam + (a * c) / 2, y + (b * c) / 2)));
    g.closePath();
    g.fill();
    g.stroke();
  }
}
// Sao đặt dưới hình ở quầy, trên tay, ô cất, có nền riêng. y: mép dưới của hình.
function saoDuoi(g, x, y, n, c) {
  const w = rongSao(n, c);
  g.fillStyle = MAU.nen;
  g.fillRect(x - w / 2 - 3, y, w + 6, c + 3);
  veSao(g, x - w / 2, y + c / 2 + 1, n, c);
}
// Tàu vội trên điện thoại: không thêm chữ, chỉ dấu đồng hồ bấm giờ.
function dauVoi(g, x, y, r) {
  g.fillStyle = MAU.amber;
  g.strokeStyle = MAU.nen;
  g.lineWidth = 2;
  g.beginPath(); g.rect(x - r / 4, y - r * 1.35, r / 2, r / 2); g.fill(); g.stroke();
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x, y - r * 0.65); g.lineTo(x, y); g.lineTo(x + r * 0.55, y); g.stroke();
}

// Khung chín mảnh: góc giữ nguyên cỡ, cạnh kéo dài. s: bề rộng góc trong hình.
function khung9(g, img, s, x, y, w, h) {
  const [W, H] = [img.naturalWidth, img.naturalHeight];
  const cot = [[0, s, x, s], [s, W - 2 * s, x + s, w - 2 * s], [W - s, s, x + w - s, s]];
  const hang = [[0, s, y, s], [s, H - 2 * s, y + s, h - 2 * s], [H - s, s, y + h - s, s]];
  for (const [sx, sw, dx, dw] of cot) for (const [sy, sh, dy, dh] of hang) if (sw > 0 && sh > 0 && dw > 0 && dh > 0) g.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

// Kiên nhẫn: đặc, sọc rồi báo động, mất dần từ phải. Chưa có hình thì vẽ ba đốt.
function thanhKienNhan(g, x, y, w, ti) {
  const n = nac(ti);
  const [vo, day] = [anhMan('kien-nhan-vo'), anhMan(`kien-nhan-${['', 'nguy', 'thap', 'du'][n]}`)];
  if (vo && day) {
    khung9(g, vo, 14, x - 4, y - 10, w + 8, 30);
    for (let con = Math.max(ti > 0 ? 8 : 0, Math.round((w * kep(ti, 0, 1)) / 8) * 8), a = x; con > 0; con -= 64, a += 64) g.drawImage(day, 0, 0, Math.min(64, con), 14, a, y - 2, Math.min(64, con), 14);
    const canh = n === 1 && anhMan('huy-hieu-canh-bao');
    if (canh) g.drawImage(canh, x + w + 4, y - 11, 32, 32);
    return;
  }
  const mau = n === 3 ? MAU.chu : n === 2 ? MAU.amber : NGUY;
  const cao = n === 1 ? 14 : 10;
  const o = (w - 8) / 3;
  for (let i = 0; i < 3; i++) {
    const a = x + i * (o + 4);
    g.fillStyle = MAU.vien;
    g.fillRect(a, y, o, 10);
    const day = kep(ti * 3 - i, 0, 1);
    if (day > 0) { g.fillStyle = mau; g.fillRect(a, y - (cao - 10) / 2, o * day, cao); }
  }
  if (n === 1) chu(g, '!', x + w + 6, y + 5, { co: 24, dam: 700, mau: NGUY });
}

function thanhNgang(g, x, y, w, ti, mau = MAU.amber, cao = 12) {
  g.fillStyle = MAU.vien;
  g.fillRect(x, y, w, cao);
  g.fillStyle = mau;
  g.fillRect(x, y, w * kep(ti, 0, 1), cao);
}

// Thanh dọc cho nhiệt và chất thải, có vạch ngưỡng, không chữ: số nằm ở bảng máy.
function thanhDoc(g, x, y, cao, m, loai) {
  const [vo, day, vach] = ['doc-vo', m.chu ? 'doc-qua' : loai, 'doc-nguong'].map(anhMan);
  if (vo && day && vach) {
    khung9(g, vo, 16, x - 16, y - 9, 48, cao + 18);
    for (let con = Math.round(cao * kep(m.ti, 0, 1)), b = y + cao; con > 0; con -= 64, b -= 64) { const h = Math.min(64, con); g.drawImage(day, 0, 64 - h, 30, h, x - 7, b - h, 30, h); }
    g.drawImage(vach, x - 24, y + cao * (1 - m.vach) - 8);
    return;
  }
  g.fillStyle = MAU.nen;
  g.fillRect(x - 2, y - 2, 20, cao + 4);
  g.fillStyle = MAU.vien;
  g.fillRect(x, y, 16, cao);
  const h = cao * kep(m.ti, 0, 1);
  g.fillStyle = m.nguy ? NGUY : m.chu ? CANH : MAU.chu;
  g.fillRect(x, y + cao - h, 16, h);
  g.fillStyle = MAU.chuPhu;
  g.fillRect(x - 6, y + cao * (1 - m.vach) - 1, 28, 3);
}

// GD-210: mặt đồng hồ và vành đầy dần ở máy (art/C/44-net-nhap). Tâm vòng ở (44; 44) của khung 88 x 90.
function vongMay(g, x, y, ti, xau) {
  const [nenMay, day] = ['may-dong-ho', xau ? 'may-day-xau' : 'may-day-tot'].map(anhMan);
  const toi = -Math.PI / 2 + Math.PI * 2 * kep(ti, 0, 1);
  if (!nenMay || !day) { // hình chưa về
    g.lineWidth = 8;
    g.strokeStyle = xau ? NGUY : MAU.dat;
    g.beginPath(); g.arc(x, y, 30, -Math.PI / 2, toi); g.stroke();
    return;
  }
  g.drawImage(nenMay, x - 44, y - 44, 88, 90);
  g.save();
  g.beginPath(); g.moveTo(x, y); g.arc(x, y, 60, -Math.PI / 2, toi); g.closePath(); g.clip();
  g.drawImage(day, x - 44, y - 44, 88, 90);
  g.restore();
}

// Dấu "tới đây làm", tâm ở x, y.
function tamGiac(g, x, y, co = 40) {
  const img = anhMan('huy-hieu-canh-bao');
  if (img) g.drawImage(img, x - co / 2, y - co / 2, co, co);
  else chu(g, '▲', x, y, { co, canh: 'center', mau: CANH });
}

// Bảng máy ở mép dưới, ngoài sàn (ux-tung-man.md U2.11): mọi chữ về máy nằm một chỗ.
const BANG = { get x() { return (mayManCham() ? 320 : 480) + le(); }, day: 1026, rong: 314, dong: 32 }; // theo khung HUD Cảng ở giữa, máy tính chừa Menu còn lại (hình 64 kèm tên)
function bangMay(g, m) {
  const { may } = m;
  const mau = may.xau ? NGUY : may.canh ? CANH : MAU.chu;
  const h = (m.nhiet ? 4 : 2) * BANG.dong + 18 + (may.dang ? 44 : 0);
  const { x, rong: w } = BANG;
  let y = BANG.day - h + 25;
  nen(g, x, BANG.day - h, w, h);
  const phai = x + w - 20;
  chu(g, 'Fabricator', x + 20, y, { dam: 700, vien: false });
  chu(g, may.chu[0], phai, y, { dam: 700, canh: 'right', mau, vien: false });
  if (may.dang) { // HCH-13: hình món đang chế và vạch tiến độ, một hàng để bảng không che khay chất thải
    veMon(g, x + 42, y + 36, 16, may.dang.key);
    thanhNgang(g, x + 72, y + 30, w - 92, may.dang.tienDo, MAU.chu);
    y += 44;
  }
  for (const [ten, v] of m.nhiet ? [['Nhiệt', m.nhiet], ['Chất thải', m.thai]] : []) {
    y += BANG.dong;
    const mauV = v.nguy ? NGUY : v.chu ? CANH : MAU.chu;
    const [x0, rong] = [x + 126, w - 248];
    chu(g, ten, x + 20, y, { vien: false });
    thanhNgang(g, x0, y - 7, rong, v.ti, mauV);
    g.fillStyle = MAU.chuPhu;
    g.fillRect(x0 + rong * v.vach - 1, y - 11, 3, 20);
    chu(g, v.so, phai, y, { canh: 'right', mau: mauV, vien: false });
  }
  y += BANG.dong;
  chu(g, 'Chờ chế', x + 20, y, { vien: false });
  may.hang.forEach((key, i) => veMon(g, x + 142 + i * 40, y, 13, key));
  if (may.du) chu(g, `+${may.du}`, phai, y, { canh: 'right', vien: false });
}

// Bảng máy trên điện thoại: một dòng trạng thái, hai thanh kèm hình, hàng chờ. Nằm dưới ô giờ, vì đáy màn đã chật và sát khay.
const BANG_DT = { rong: 196, cao: 137 };
let choBang = { x: 0, y: 0 };
/** Góc dưới trái của ô giờ (px khung), man/cang.mjs đo vì ô này có lúc hai dòng. */
export const datBangDt = (x, y) => { choBang = { x, y }; };
// Màn thấp (GD-187): hình đang chế lên hàng tiêu đề, hàng chờ chỉ chiếm chỗ khi có, để bảng dừng trên cần điều khiển.
const caoBangDt = (m, gon) => (gon ? (m.nhiet ? 90 : 42) + (m.may.hang.length ? 24 : 0) : (m.nhiet ? BANG_DT.cao : 83) + (m.may.dang ? 58 : 0));
function bangMayDt(g, m, f, gon) {
  const { may } = m;
  const { rong: w } = BANG_DT;
  const them = may.dang && !gon ? 58 : 0;
  const h = caoBangDt(m, gon);
  phong(g, choBang.x + 6, choBang.y + 14, f, (x, y) => {
    nen(g, x, y, w, h);
    chu(g, may.chu[0], x + 12, y + 20, { dam: 700, vien: false, mau: may.xau ? NGUY : may.canh ? CANH : MAU.chu });
    if (may.dang) {
      veMon(g, x + (gon ? w - 20 : w / 2), y + (gon ? 18 : 52), gon ? 13 : 16, may.dang.key);
      thanhNgang(g, x + 10, y + (gon ? 33 : 80), w - 20, may.dang.tienDo, MAU.chu, gon ? 7 : 12); // màn thấp: thanh mỏng, chừa chân chữ
    }
    let yy = y + (gon ? 52 : 46) + them;
    for (const [hinh, v] of m.nhiet ? [['ic-nhiet', m.nhiet], ['ic-chat-thai', m.thai]] : []) {
      const img = anhMan(hinh);
      if (img) g.drawImage(img, x + 10, yy - 12, 24, 24);
      const [x0, rong] = [x + 40, w - 54];
      thanhNgang(g, x0, yy - 6, rong, v.ti, v.nguy ? NGUY : v.chu ? CANH : MAU.chu);
      g.fillStyle = MAU.chuPhu;
      g.fillRect(x0 + rong * v.vach - 1, yy - 10, 3, 20);
      yy += gon ? 24 : 27;
    }
    const yHang = gon ? y + h - 14 : yy + 8;
    may.hang.forEach((key, i) => veMon(g, x + 24 + i * 44, yHang, gon ? 11 : 15.5, key));
    if (may.du) chu(g, `+${may.du}`, x + w - 8, gon ? yHang + 6 : y + 20, { canh: 'right', vien: false }); // cạnh chữ trạng thái, hàng chờ đã chật
  });
}

function phim(g, x, y, phimGoc) {
  const k = nhanPhim(phimGoc);
  if (k === null) return 28;
  g.fillStyle = MAU.nen;
  g.strokeStyle = MAU.chu;
  g.lineWidth = CO.vien;
  g.beginPath();
  g.rect(x, y - 14, 28, 28);
  g.fill();
  g.stroke();
  chu(g, k, x + 14, y + 1, { canh: 'center', vien: false });
  return 28;
}

const THE_DON = 300;
const THE_VIEC = 280;
const THE_DV = 340;

const CAO_DON = 144;
function theDon(g, x, y, tau) {
  const { don } = tau;
  nen(g, x, y, THE_DON, CAO_DON);
  chu(g, `Dock ${tau.i + 1}: ${tau.ten}`, x + 16, y + 20, { mau: MAU.chuPhu });
  veMon(g, x + 48, y + 68, 72 / 2.7, don.key);
  chu(g, tenGon(don.ten), x + 96, y + 52, { co: 22, dam: 700 });
  if (don.sao) veSao(g, x + 96, y + 84, don.sao, 26);
  else if (don.chet) chu(g, '✕ Chết', x + 96, y + 84, { mau: NGUY });
  hangCho(g, x, y + 124, don, THE_DON);
}

// Thẻ giữ nút trên điện thoại rộng THE_DT.
const THE_DT = 240;
export const tenGon = (ten) => ten.replace(/^Hàng (.)/, (_, c) => c.toUpperCase()); // món nào cũng mở đầu bằng "Hàng"
function hangCho(g, x, y, v, rong) {
  thanhKienNhan(g, x + 16, y - 5, rong - (nac(v.ti) === 1 ? 68 : 32), v.ti);
}
function duoiNutViec(canvas, h, khe) {
  const nut = canvas?.getBoundingClientRect && globalThis.document?.querySelector('.dt button.viec')?.getBoundingClientRect();
  if (!nut?.width) return null;
  const c = canvas.getBoundingClientRect(), k = SCREEN_W / c.width;
  return { x: (nut.left - c.left) * k, w: nut.width * k, y: Math.min((nut.bottom - c.top) * k + khe, SCREEN_H - h) };
}

function theViecDt(g, x, y, v, w = THE_DT) {
  nen(g, x, y, w, 92);
  chu(g, v.ten, x + 14, y + 22, { dam: 700, rong: w - 28 });
  thanhNgang(g, x + 14, y + 40, w - 28, v.ti);
  chu(g, v.ghi, x + 14, y + 72, { mau: MAU.chuPhu, rong: w - 28 });
}

// Hình riêng từng dịch vụ, nét vẽ trong ô -1..1: tia điện, tấm vỏ nứt, nhịp tín hiệu.
const NET_DV = {
  recharge: { kin: true, ve: [[[0.25, -1], [-0.65, 0.15], [-0.05, 0.15], [-0.25, 1], [0.65, -0.2], [0.05, -0.2]]] },
  hull: { ve: [[[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8], [-0.8, -0.8]], [[0.15, -0.8], [-0.2, -0.25], [0.25, 0.1], [-0.1, 0.45]]] },
  diag: { ve: [[[-1, 0.1], [-0.55, 0.1], [-0.25, -0.85], [0.15, 0.85], [0.4, 0.1], [1, 0.1]]] },
};
function netDichVu(g, x, y, r, loai, mau) {
  const { ve, kin } = NET_DV[loai];
  g.beginPath();
  for (const ds of ve) ds.forEach(([a, b], i) => (i ? g.lineTo(x + a * r, y + b * r) : g.moveTo(x + a * r, y + b * r)));
  if (kin) { g.closePath(); g.fillStyle = mau; g.fill(); return; }
  g.strokeStyle = mau;
  g.lineWidth = Math.max(3, r * 0.22);
  g.lineJoin = 'round';
  g.stroke();
}
function dia(g, x, y, r, vien) {
  g.fillStyle = MAU.nen;
  g.strokeStyle = vien;
  g.lineWidth = 4;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
}

// Điểm hở: vết nứt trong vòng đỏ, tới gần thì vòng to và cam. Vá xong: dấu kiểm trong vòng xanh.
function veDiem(g, x, y, d) {
  const r = d.gan ? 24 : 19;
  dia(g, x, y, r, d.xong ? MAU.dat : d.gan ? MAU.amber : NGUY);
  g.strokeStyle = d.xong ? MAU.dat : MAU.chu;
  g.beginPath();
  (d.xong ? [[-0.5, 0], [-0.1, 0.4], [0.5, -0.4]] : [[0.1, -0.65], [-0.25, -0.15], [0.25, 0.1], [-0.1, 0.65]])
    .forEach(([a, b], i) => (i ? g.lineTo(x + a * r, y + b * r) : g.moveTo(x + a * r, y + b * r)));
  g.stroke();
}

// Thanh nạp: vùng sáng có hai vạch cao hơn thanh, nhìn hình cũng biết chứ không chỉ màu.
function thanhNap(g, x, y, w, { muc, vung }) {
  const cao = 20;
  g.fillStyle = MAU.vien;
  g.fillRect(x, y, w, cao);
  const [a, b] = vung.map((v) => x + w * v);
  g.fillStyle = MAU.dat;
  g.fillRect(a, y, b - a, cao);
  g.fillStyle = MAU.amber;
  g.fillRect(x, y + 5, w * kep(muc, 0, 1), cao - 10);
  g.fillStyle = MAU.chu;
  for (const v of [a, b]) g.fillRect(v - 2, y - 6, 4, cao + 12);
}

const coHang = (d) => d.canh || (d.nhan && d.loai === 'hull');
export const caoTheDichVu = (d) => 72 + (d.rieng ? 24 : 0) + (d.tienDo !== null ? 24 : 0) + (coHang(d) ? 40 : 0);
function theDichVu(g, x, y, d) {
  nen(g, x, y, THE_DV, caoTheDichVu(d), d.canh ? MAU.amber : null);
  netDichVu(g, x + 28, y + 23, 11, d.loai, MAU.amber);
  chu(g, d.ten, x + 50, y + 22, { dam: 700 });
  chuTien(g, d.tien, x + THE_DV - 16, y + 22);
  chu(g, d.trangThai, x + 16, y + 50, { mau: d.sai ? NGUY : MAU.chuPhu });
  let yy = y + 70;
  if (d.rieng) { thanhKienNhan(g, x + 16, yy, THE_DV - 52, d.rieng.ti); yy += 24; }
  if (d.tienDo !== null) { thanhNgang(g, x + 16, yy, THE_DV - 32, d.tienDo); yy += 24; }
  if (!coHang(d)) return;
  yy += 14;
  const cham = nhanPhim('E') === null; // màn chạm: việc bấm bằng nút bên phải, chữ trên thẻ không bấm được
  if (d.nhan) {
    if (!d.canh) chu(g, 'Đến điểm hở sát tàu', x + 16, yy);
    else if (d.moBang) chu(g, 'Đang xem bảng', x + 16, yy);
    else if (cham) chu(g, d.loai === 'diag' ? 'Bấm Chẩn đoán để mở' : d.loai === 'hull' ? 'Giữ nút để vá' : 'Giữ nút, thả ở vùng sáng', x + 16, yy);
    else if (d.loai === 'diag') { phim(g, x + 16, yy, 'E'); chu(g, 'Mở bảng', x + 52, yy); }
    else { const w = chu(g, 'Giữ', x + 16, yy); phim(g, x + 24 + w, yy, 'E'); chu(g, d.loai === 'hull' ? 'để vá' : 'thả ở vùng sáng', x + 62 + w, yy); }
    return;
  }
  if (cham) return chu(g, 'Chọn bằng nút bên phải', x + 16, yy, { mau: MAU.chuPhu });
  phim(g, x + 16, yy, 'E');
  chu(g, 'Nhận', x + 52, yy, { mau: MAU.amber, dam: 700 });
  phim(g, x + 136, yy, PHIM_TU_CHOI);
  chu(g, 'Từ chối', x + 172, yy);
}

function theViec(g, x, y, v) {
  nen(g, x, y, THE_VIEC, 120);
  chu(g, v.ten, x + 16, y + 22, { dam: 700 });
  thanhNgang(g, x + 16, y + 42, THE_VIEC - 32, v.ti);
  // Màn chạm không có ô phím: chữ "Giữ" đứng một mình thì bỏ, nút trên màn đã ghi "Giữ: ...".
  if (nhanPhim('E') !== null) phim(g, x + 24 + chu(g, 'Giữ', x + 16, y + 78), y + 78, 'E');
  chu(g, v.ghi, x + 16, y + 104, { mau: MAU.chuPhu });
}

// GD-190, thẻ gọn trên điện thoại. Mọi số trong khối này là px màn thật, vẽ dưới phép phóng pxMay().
const NHAN = { w: 52, h: 50 };
const THE_DU = { w: 200, h: 64 };
const THE_THAP = { w: 200, h: 44 }; // màn dưới 300 px: bỏ dòng phụ, không thì ba tàu không đủ chỗ (GDM, bản 154)
const LE_NHAN = 6; // chừa cho dấu tàu vội, dấu "!" và đĩa dịch vụ lòi khỏi thân
const mauCho = (ti) => [NGUY, MAU.amber, MAU.chu][nac(ti) - 1];
function vachCho(g, x, y, w, ti, cao) {
  thanhNgang(g, x, y, w, ti, mauCho(ti), cao);
}
// Thân nền đậm bo 12, đuôi liền thân chỉ về điểm a. Tính đuôi ở cỡ gấp 4 vì duoiChi chừa mép theo đơn vị khung.
function bongThe(g, w, h, a, vien) {
  g.fillStyle = MAU.muc;
  g.strokeStyle = vien;
  g.lineWidth = 2;
  g.lineJoin = 'round';
  g.beginPath();
  (g.roundRect ?? g.rect).call(g, 0, 0, w, h, 12);
  g.fill();
  g.stroke();
  const d = duoiChi({ l: 0, t: 0, r: w * 4, b: h * 4 }, { x: a.x * 4, y: a.y * 4 }, 56, 40);
  const [p, q, c] = [...d.chan, d.chot].map((v) => ({ x: v.x / 4, y: v.y / 4 }));
  const giua = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
  const xa = Math.hypot(giua.x - c.x, giua.y - c.y) || 1;
  const vao = (v) => ({ x: v.x + (2 * (giua.x - c.x)) / xa, y: v.y + (2 * (giua.y - c.y)) / xa }); // phần tô lùi vào thân, che đoạn viền dưới đuôi
  g.beginPath();
  [vao(p), p, c, q, vao(q)].forEach((v, i) => (i ? g.lineTo(v.x, v.y) : g.moveTo(v.x, v.y)));
  g.fill();
  g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(c.x, c.y); g.lineTo(q.x, q.y); g.stroke();
}
// Đĩa dịch vụ: hình riêng từng loại, đã nhận thì tô đặc.
function diaDv(g, x, y, r, d) {
  g.fillStyle = d.nhan ? MAU.amber : MAU.muc;
  g.strokeStyle = MAU.amber;
  g.lineWidth = 2;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
  netDichVu(g, x, y, r * 0.6, d.loai, d.nhan ? MAU.muc : MAU.amber);
}
const choCua = (tau) => (tau.don ?? tau.dichVu.rieng)?.ti ?? null; // kiên nhẫn đang chạy của tàu, null: không có đồng hồ
function dauCanh(g, tau, yCanh) {
  if (tau.voi) dauVoi(g, 2, 4, 8);
  if (choCua(tau) === null || nac(choCua(tau)) > 1) return;
  g.fillStyle = NGUY;
  g.beginPath(); g.arc(2, yCanh, 8, 0, Math.PI * 2); g.fill();
  chu(g, '!', 2, yCanh + 1, { co: 14, dam: 700, canh: 'center', vien: false });
}
function nhanDt(g, tau) {
  const { don, dichVu: d } = tau;
  if (don) {
    veMon(g, 26, 19, 34 / 2.7, don.key);
    if (don.sao) veSao(g, 26 - rongSao(don.sao, 8) / 2, 36, don.sao, 8);
  } else netDichVu(g, 26, 20, 14, d.loai, MAU.amber); // giao rồi, còn dịch vụ: chỉ hình và đồng hồ riêng (D-TRADE-18)
  if (choCua(tau) !== null) vachCho(g, 6, 42, 40, choCua(tau), 5);
  else if (d.tienDo !== null) thanhNgang(g, 6, 42, 40, d.tienDo, MAU.chu, 5);
  if (don && d) diaDv(g, 47, 5, 11, d);
  dauCanh(g, tau, 40);
}
function theDu(g, tau, c) {
  const { don, dichVu: d } = tau;
  const thap = c === THE_THAP;
  if (don) {
    veMon(g, 22, 20, 32 / 2.7, don.key);
    if (don.sao) veSao(g, 22 - rongSao(don.sao, 8) / 2, 36, don.sao, 8);
    if (d) diaDv(g, thap ? 37 : 22, thap ? 7 : 52, thap ? 9 : 10, d);
  } else diaDv(g, 22, thap ? 22 : 30, 16, d);
  const tien = d && !d.sai ? chuTien(g, d.tien, THE_DU.w - 8, 14, { co: 14, dam: 700, mau: MAU.amber, vien: false }) + 6 : 0;
  chu(g, don ? tenGon(don.ten) : d.ten, 44, 14, { co: 14, dam: 700, vien: false, rong: THE_DU.w - 52 - tien });
  if (choCua(tau) !== null) vachCho(g, 44, 27, 148, choCua(tau), 8);
  else if (d.tienDo !== null) thanhNgang(g, 44, 27, 148, d.tienDo, MAU.chu, 8);
  if (d && !thap) {
    const viec = don ? `${d.ten}, ${d.trangThai[0].toLowerCase()}${d.trangThai.slice(1)}` : d.trangThai;
    chu(g, viec, 44, 49, { co: 14, mau: d.sai ? NGUY : MAU.chu, vien: false, rong: 148 });
  }
  dauCanh(g, tau, c.h - 8);
}
// Tàu được mở thẻ đủ: tàu mà nút đang tác động, không thì tàu gần nhất trong tầm. Đang mở tàu nào thì tàu kia phải gần hơn 1 u mới đổi.
let dockThe = null;
function tauTrongTam(m, t) {
  const xa = (i) => Math.hypot(t.layout.docks[i].x - t.player.x, t.layout.docks[i].z - t.player.z);
  const co = (i) => m.tau[i]?.dangDung && (m.tau[i].don || m.tau[i].dichVu);
  if (['accept', 'service', 'deliver'].includes(t.prompt?.type) && co(t.prompt.i)) return (dockThe = t.prompt.i);
  const gan = [0, 1, 2].filter((i) => co(i) && isNear(t.player, t.layout.docks[i])).sort((a, b) => xa(a) - xa(b));
  if (!gan.includes(dockThe) || xa(dockThe) - xa(gan[0]) >= 1) dockThe = gan[0] ?? null;
  return dockThe;
}

// Thẻ đơn và thẻ dịch vụ trên máy tính nằm ngoài vách, cạnh khung dock, không che lối đi. Dock 2 nằm dưới ô Tally, kể cả chữ 125%. px tính từ chỗ tàu đậu, ở cỡ khung của cảng.
const CHO_THE = [{ don: [-521, -128], viec: [-770, 28] }, { don: [177, -96], viec: [197, 60] }, { don: [165, 74], viec: [165, 230] }];
// Ngắt dòng theo từ, đo bằng canvas.
function ngatDong(g, s, rong, co) {
  g.font = phongCanvas(co);
  const dong = [];
  for (const tu of s.split(' ')) {
    const thu = dong.length ? `${dong.at(-1)} ${tu}` : tu;
    if (dong.length && rongChu(g, thu, co) <= rong) dong[dong.length - 1] = thu; else dong.push(tu);
  }
  return dong;
}

function bongBong(g, x, y, m, rong = THE_DON) {
  const dong = ngatDong(g, m.cau, rong - 32, 20);
  nen(g, x, y, rong, 48 + dong.length * CAO_CHU);
  chu(g, m.ten, x + 16, y + 22, { mau: MAU.amber, dam: 700 });
  dong.forEach((s, i) => chu(g, s, x + 16, y + 52 + i * CAO_CHU));
}

let hinhBong = null;
function anhBong() {
  if (typeof Image === 'undefined') return null;
  if (!hinhBong) { const i = (hinhBong = new Image()); urlHinh(BONG_HINH.file).then((u) => { i.src = u; }); }
  return hinhBong.complete && hinhBong.naturalWidth ? hinhBong : null;
}

// Số tiền canh phải ở x, đồng Tally đứng sau số. Trả bề ngang như chu. Chưa có hình thì viết chữ.
function chuTien(g, s, x, y, o = {}) {
  const i = anhVat('TALLY');
  if (!i) return chu(g, s, x, y, { ...o, canh: 'right' });
  const w = (o.co ?? 20) * 1.2, h = (w * i.naturalHeight) / i.naturalWidth;
  g.drawImage(i, x - w, y - h / 2, w, h);
  return chu(g, s.replace(' Tally', ''), x - w - 4, y, { ...o, canh: 'right' }) + w + 4;
}

const trongMan = (x, w) => kep(x, LE_X, SCREEN_W - LE_X - w);
const trongCao = (y, h) => kep(y, LE_Y, 1080 - LE_Y - h);
const trongDt = (y, h) => kep(y, 8, SCREEN_H - 8 - h); // màn thấp: thẻ được sát mép hơn

// Chỗ bong bóng trên màn, s là tàu đậu, dt là màn chạm (rộng ít nhất 120 px thật).
function oBong(s, dt, px) {
  const { rong, cao, duoi } = BONG_HINH;
  const w = dt ? Math.max(rong, 120 * px) : rong;
  const ti = w / rong;
  return { x: trongMan(s.x - 70 - duoi[0] * ti, w), y: trongDt(s.y - duoi[1] * ti, cao * ti), w, h: cao * ti };
}

// GD-186: trên điện thoại bong bóng trượt quanh tàu, nên bỏ đuôi dính sẵn ở góc trái dưới của hình và vẽ đuôi chỉ về tàu a.
// Đơn đang chờ thì vạch kiên nhẫn nằm trong bong bóng, không vẽ thẻ đơn nữa: một tàu một popup.
const THAN_BONG = { l: 4, t: 3, r: 236, b: 108 }; // thân trong ô 240 x 132, chưa kể đuôi
function veBongDt(g, anh, tau, v, a) {
  const { o, rong, cao, net } = BONG_HINH;
  const ti = v.w / rong;
  g.drawImage(anh, 0, o.indexOf(tau.bong) * cao * net, rong * net, THAN_BONG.b * net, v.x, v.y, v.w, THAN_BONG.b * ti);
  const d = duoiChi(THAN_BONG, { x: (a.x - v.x) / ti, y: (a.y - v.y) / ti });
  g.save();
  g.translate(v.x, v.y);
  g.scale(ti, ti);
  g.strokeStyle = MAU.muc;
  g.lineWidth = 3;
  g.lineJoin = 'round';
  g.beginPath(); g.moveTo(34, 106.5); g.lineTo(66, 106.5); g.stroke(); // vá viền đáy chỗ đuôi cũ
  g.beginPath(); g.moveTo(d.chan[0].x, d.chan[0].y); g.lineTo(d.chot.x, d.chot.y); g.lineTo(d.chan[1].x, d.chan[1].y);
  g.fillStyle = MAU.trang;
  g.fill();
  g.stroke();
  if (tau.don && (tau.bong === 'xin' || tau.bong === 'cho')) {
    // Thanh riêng, không dùng thanhKienNhan: hình của nó nhạt màu, thu nhỏ đặt lên nền giấy thì không đọc được.
    const n = nac(tau.don.ti);
    g.fillStyle = MAU.muc;
    g.fillRect(40, 95, 160, 13);
    g.fillStyle = n === 3 ? MAU.dat : n === 2 ? MAU.amber : MAU.nguy;
    g.fillRect(43, 98, 154 * kep(tau.don.ti, 0, 1), 7);
  }
  g.restore();
}

/** tauO: chỗ tàu đậu { x, z } theo thứ tự dock, do cang.mjs tính. */
export function veChuCang(g, cam, ctx, tauO, tayO = null, duoiNguoi = (ve) => ve()) {
  const t = ctx.trade;
  const m = moHinhVat(ctx);
  const { layout } = t;
  const k = cam.scale() * 108;
  const at = (p, h = 0) => cam.toScreen(p.x, p.z, h);
  const dt = mayManCham();
  const [f, px] = [phongDt(), pxMay()];
  const co = 20 * f;
  const gon = dt && SCREEN_H / px < 300;
  const fThe = gon ? f * 0.82 : f; // iPhone trong Safari còn 260 px cao: ba tàu cần sáu thẻ nhỏ hơn mới đủ chỗ (GD-187)
  const hien = (p) => !dt || isNear(t.player, p); // điện thoại: nhãn trên sàn chỉ hiện khi đứng gần

  // Điện thoại (GD-186): popup nằm trong vùng an toàn, né ô HUD, bảng máy và popup đã xếp trước, cố không che tàu.
  const vung = dt && vungAn();
  const chan = dt ? [...oHud(g.canvas), { l: choBang.x, t: choBang.y + 14, r: choBang.x + 6 + BANG_DT.rong * f, b: choBang.y + 14 + caoBangDt(m, gon) * f }] : [];
  const quanh = (p, rong, tren, duoi) => { const s = at(p); return { l: s.x - rong * k, t: s.y - tren * k, r: s.x + rong * k, b: s.y + duoi * k }; };
  const than = dt ? m.tau.map((tau, i) => tau && quanh(tauO[i], 1.1, 0.9, 0.2)).filter(Boolean) : [];
  const tranh = dt ? [...than, ...layout.docks.filter((_, i) => m.tau[i]).map((d) => quanh(d, 0.6, 0.4, 0.4))] : []; // thân tàu và vòng đậu của bến đang có tàu
  const xep = (x, y, w, h, ne = tranh) => {
    const p = neKhung({ x, y, w, h }, vung, chan, ne, 4 * px);
    chan.push({ l: p.x, t: p.y, r: p.x + w, b: p.y + h });
    return p;
  };
  // Thẻ của việc đang giữ nút đứng cạnh thiết bị. Điện thoại: xếp trước thẻ tàu để không nằm dưới cần điều khiển hay đè thẻ khác.
  const choViec = m.the && (() => {
    const { cho } = m.the;
    const o = cho === 'dock' ? at(layout.docks[m.the.i]) : at(layout[cho]);
    const w = dt ? THE_DT * fThe : THE_VIEC;
    const x = cho === 'dock' ? o.x - k - 16 - w : cho === 'cooling' ? o.x - 0.6 * k - 16 - w : o.x + (cho === 'waste' ? 1.4 : 0.9) * k;
    const y = cho === 'cooling' ? o.y - 78 : cho === 'waste' ? o.y : o.y - 60;
    const yDt = cho === 'waste' ? o.y - 92 * f : cho === 'cooling' ? o.y - 130 : y; // chừa dòng gợi ý và thẻ Menu ở đáy
    return { x, y, yDt, w };
  })();
  // Bảng mở khóa trên điện thoại nằm ở cạnh phải ngay dưới nút đang giữ, không đè sàn (Art Lead, GD-210). Không đo được nút thì đứng cạnh dock.
  const duoi = dt && m.the?.cho === 'dock' ? duoiNutViec(g.canvas, 92 * fThe, 4 * px) : null;
  if (duoi) chan.push({ l: duoi.x, t: duoi.y, r: duoi.x + duoi.w, b: duoi.y + 92 * fThe });
  const giuCho = duoi ?? (dt && choViec && xep(trongMan(choViec.x, choViec.w), choViec.yDt, choViec.w, 92 * fThe));
  // Điện thoại đang hiện bảng mở khóa: đơn của dock đó thu về nhãn nhỏ, bỏ dòng chữ đỏ, khỏi chồng ba thứ lên nhau (GD-210).
  const moKhoa = dt && m.the?.cho === 'dock' ? m.the.i : null;
  const gan = dt ? tauTrongTam(m, t) : null;
  const chon = gan === moKhoa ? null : gan;
  const bongO = m.tau.map((tau, i) => {
    if (!tau?.bong || (i === chon && tau.dichVu)) return null;
    const o = oBong(at(tauO[i], 1), dt, px);
    if (!dt) return o;
    const sat = neSat(o.w, o.h, quanh(tauO[i], 1.1, 0.9, 0.2), vung, chan, 4 * px);
    if (!sat) return xep(o.x, o.y, o.w, o.h);
    chan.push({ l: sat.x, t: sat.y, r: sat.x + o.w, b: sat.y + o.h });
    return sat;
  });
  // GD-190: mỗi tàu một nhãn ngay dưới tàu, tàu trong tầm thay nhãn bằng thẻ đủ. Chừa người chơi, quầy, ô cất, máy.
  const popup = [];
  const vat = !dt ? [] : [...[...layout.counter, layout.stash, layout.fab].map((d) => quanh(d, 0.4, 0.6, 0.3)), quanh(t.player, 0.35, 0.9, 0.2)];
  if (dt) {
    const dat = (i, loai) => {
      const c = loai === 'the' ? (gon ? THE_THAP : THE_DU) : NHAN;
      const [w, h] = [(c.w + 2 * LE_NHAN) * px, (c.h + 2 * LE_NHAN) * px];
      const hop = quanh(tauO[i], 1.1, 0.9, 0.2);
      // Không có chỗ sát tàu thì cho đè thân tàu khác, còn hơn trôi ra xa: HUD, nút, người, quầy, máy thì không bao giờ.
      // neSat: 3 dưới, 0 trên, 1 trái, 2 phải. Nhãn thích bên trái hơn bên trên, để tàu dock 3 không chiếm chỗ dưới tàu dock 2.
      const thu = loai === 'the' ? [3, 0, 1, 2] : [3, 1, 0, 2];
      let o = neSat(w, h, hop, vung, [...chan, ...than, ...vat], 4 * px, thu) ?? neSat(w, h, hop, vung, [...chan, ...vat], 4 * px, thu);
      if (o) chan.push({ l: o.x, t: o.y, r: o.x + w, b: o.y + h });
      else o = xep(at(tauO[i]).x - w / 2, hop.b, w, h, [...than, ...vat]);
      popup.push({ i, loai, x: o.x, y: o.y, w, h });
    };
    const co = (i) => m.tau[i]?.dangDung && (m.tau[i].don || m.tau[i].dichVu) && !bongO[i];
    if (chon !== null && co(chon)) dat(chon, 'the'); // thẻ đủ chọn chỗ trước, nhãn nhỏ dễ lách
    for (const i of [2, 0, 1]) if (co(i) && i !== chon) dat(i, 'nhan'); // dock 3 trước: ít chỗ quanh nhất
    popup.sort((x, y) => (x.loai === 'the') - (y.loai === 'the')); // thẻ đủ vẽ sau cùng
  }

  // Trạng thái dock nằm trên sàn, dưới vòng đậu. Dock 3 có tàu ở ngay dưới nên chữ nằm trên vòng.
  duoiNguoi(() => m.dock.forEach((d, i) => {
    if (!d.chu || i === moKhoa || !hien(layout.docks[i])) return;
    const s = at(layout.docks[i]);
    chu(g, d.ket ? `▲ ${d.chu}` : d.chu, s.x, s.y + (i === 2 ? -1 : 1) * (0.57 * k + 18 * f), { co, canh: 'center', mau: d.ket ? NGUY : MAU.chu });
  }));

  // Khu máy: quanh máy chỉ có thanh dọc, vòng tiến độ và dấu tam giác ở đúng chỗ phải tới. Chữ ở bảng máy.
  const fab = at(layout.fab);
  if (m.nhiet) thanhDoc(g, fab.x - 0.6 * k - 92, fab.y - 84, 112, m.nhiet, 'doc-nhiet');
  if (dt) bangMayDt(g, m, f, gon); else bangMay(g, m);
  if (m.may.dang) {
    const s = at(layout.fab, 1.2);
    vongMay(g, s.x, s.y, m.may.dang.tienDo, m.may.xau);
    veMon(g, s.x, s.y, dt ? 20 : 14, m.may.dang.key);
  }
  if (m.may.xau) { const s = at(layout.fab, 1.2); tamGiac(g, s.x, s.y - 62, 56); }
  const cool = at(layout.cooling);
  // Dưới chân bình, không đè bảng sáng trên vách. Đang làm mát thì thẻ bên cạnh đã ghi tên.
  if (!dt) chu(g, 'Làm mát', cool.x, cool.y + 0.42 * k + 14, { canh: 'center' });
  else if (hien(layout.cooling) && m.the?.cho !== 'cooling') chu(g, 'Làm mát', fab.x - 0.6 * k - 124, cool.y + 0.6 * k + 14 * f, { co, canh: 'right' }); // dừng trước thanh nhiệt
  if (m.nhiet?.chu) tamGiac(g, cool.x, cool.y - 1.15 * k - 54);
  const waste = at(layout.waste);
  if (m.thai) thanhDoc(g, waste.x + 0.65 * k + 14, waste.y - 64, 84, m.thai, 'doc-chat-thai');
  if (m.thai?.chu) tamGiac(g, waste.x, waste.y - 0.5 * k);
  const stash = at(layout.stash);
  if (!dt) chu(g, `Ô cất: ${m.oCat}`, stash.x, stash.y + 0.28 * k + 18, { canh: 'center' });
  else if (hien(layout.stash) && m.the?.cho !== 'waste') chu(g, `Ô cất: ${m.oCat}`, stash.x - 0.35 * k, stash.y + 0.4 * k + 18 * f, { co }); // chừa thanh chất thải bên trái

  // Quầy: tên hàng bên phải ô, để ba ô không đè chữ nhau.
  const nguoi = at(t.player, 0.5);
  const cach = layout.counter.map((c) => Math.hypot(c.x - t.player.x, c.z - t.player.z));
  // Quầy và ô cất: đĩa nền, hình, rồi mới tới sao của mọi ô để ô bên cạnh không che được.
  const [cMon, cSao] = [coOMon(), dt ? 9 * px : 16];
  const veO = [...m.quay.map((q, i) => q && { q, s: at(layout.counter[i], 0.65) }).filter(Boolean),
    ...m.cat.map((q, i) => { const s = at(layout.stash, 0.6); return { q, s: { x: s.x + (i - (m.cat.length - 1) / 2) * (cMon + 8), y: s.y } }; })];
  for (const { q, s } of veO) {
    dia(g, s.x, s.y, cMon / 2 + (dt ? 3 * px : 3), MAU.vien); // nền tối, hình không lẫn vào mặt quầy sáng
    veMon(g, s.x, s.y, cMon / 2.7, q.key);
  }
  for (const { q, s } of veO) if (q.sao) saoDuoi(g, s.x, s.y + cMon / 2, q.sao, cSao);
  m.quay.forEach((q, i) => {
    if (!q) return;
    const s = at(layout.counter[i], 0.65);
    if (dt && !(!m.nhac && hien(layout.counter[i]) && cach[i] === Math.min(...cach.filter((_, j) => m.quay[j])))) return; // chữ 14 px thật cao bằng khe giữa hai ô: chỉ ghi ô gần nhất, đã có lời nhắc thì thôi
    // Người đứng sau chữ thì chữ mờ đi, không che người (GDM 2026-12-25).
    let [ten, x] = [dt ? tenGon(q.ten) : `${q.ten}${q.chet ? ' ✕ Chết' : ''}`, s.x + Math.max(0.4 * k, cMon / 2) + 10];
    g.font = phongCanvas(co, 600);
    if (m.tay?.sao && tayO) { // ô sao của hàng đang cầm đè đầu chữ thì dời chữ sang phải
      const [phai, tren] = [tayO.x + rongSao(m.tay.sao, cSao) / 2 + 3, tayO.y + cMon / 2];
      if (phai > x && tayO.x < x + rongChu(g, ten, co) && tren < s.y + 4 + co / 2 && tren + cSao + 3 > s.y + 4 - co / 2) x = phai + 8;
    }
    const de = nguoi.x + 0.3 * k > x && nguoi.x - 0.3 * k < x + rongChu(g, ten, co) && Math.abs(nguoi.y - s.y) < 0.5 * k;
    g.globalAlpha = de ? 0.4 : 1;
    chu(g, ten, x, s.y + 4, { co });
    g.globalAlpha = 1;
  });
  if (m.tay?.sao && tayO) saoDuoi(g, tayO.x, tayO.y + cMon / 2, m.tay.sao, cSao); // sau chữ ở quầy, không gì che sao
  const giua = at(layout.counter[1]);
  const dauQuay = at(layout.counter[0], 0.5);
  const satQuay = cach.some((d) => d < 1.5);
  if (!satQuay && layout.counter.some(hien)) chu(g, 'Quầy', dauQuay.x, dauQuay.y - 0.28 * k - 22 * f, { co, canh: 'center', dam: 700 });
  if (!dt && m.quay.every((q) => !q)) chu(g, 'Trống', giua.x + 0.4 * k + 10, giua.y - 0.35 * k, { mau: MAU.chuPhu });

  if (!dt) m.tau.forEach((tau, i) => {
    if (!tau?.dangDung) return;
    const s = at(tauO[i]);
    const { don, viec } = CHO_THE[i];
    if (tau.don) theDon(g, trongMan(s.x + don[0], THE_DON), trongCao(s.y + don[1], CAO_DON), tau);
    if (tau.dichVu) theDichVu(g, trongMan(s.x + viec[0], THE_DV), trongCao(s.y + viec[1], caoTheDichVu(tau.dichVu)), tau.dichVu);
  });

  // Dấu dịch vụ trên đầu tàu và các điểm hở trên thân.
  m.tau.forEach((tau, i) => {
    if (!tau?.dichVu) return;
    if (!(tau.dichVu.diem && tau.dichVu.nhan) && !popup.some((q) => q.i === i)) { // đang vá vỏ thì điểm hở đã nói đủ, điện thoại có đĩa trên nhãn
      const s = at(tauO[i], 1.5);
      dia(g, s.x, s.y, 28, MAU.amber);
      netDichVu(g, s.x, s.y, 15, tau.dichVu.loai, MAU.chu);
    }
    for (const d of tau.dichVu.diem ?? []) { const q = at(d, 0.35); veDiem(g, q.x, q.y, d); }
  });

  // Lời thoại nằm đúng chỗ thẻ đơn vừa giao xong.
  if (m.loi) {
    const s = at(tauO[m.loi.i]);
    const [dx, dy] = CHO_THE[m.loi.i].don;
    if (dt) {
      const cao = (48 + ngatDong(g, m.loi.cau, THE_DON - 32, 20).length * CAO_CHU) * f;
      const p = xep(m.loi.i ? s.x + dx : s.x - 221 - THE_DON * f, 50 * px, THE_DON * f, cao, than); // giao xong rồi, che vòng đậu được, đừng che người đứng dưới
      phong(g, p.x, p.y, f, (x, y) => bongBong(g, x, y, m.loi));
    } else bongBong(g, trongMan(s.x + dx, THE_DON), trongCao(s.y + dy, 132), m.loi);
  }

  if (t.gheVip) {
    const s = at(toWorld(CHO_DAU.u, CHO_DAU.v));
    const le = 6 * f;
    const rong = dt ? 240 : THE_DON; // điện thoại: hẹp lại cho lọt khoảng trống bên phải ba tàu
    const w = rong * f + 2 * le;
    const h = (48 + ngatDong(g, t.gheVip.cau, rong - 32, 20).length * CAO_CHU) * f + 2 * le;
    const o = { x: s.x - w, y: s.y - h, w, h };
    const dinh = (p, ds) => ds.some((c) => p.x < c.r && p.x + w > c.l && p.y < c.b && p.y + h > c.t);
    const ne = [...than, quanh(toWorld(CHO_DAU.u, CHO_DAU.v), 1.1, 0.9, 0.2)];
    let p = { x: trongMan(o.x, w), y: trongCao(o.y, h) };
    // Không che người và quầy. Màn quá chật thì chừa người (ô cuối của vat), rồi mới tới chỗ nào cũng được.
    if (dt) for (const chua of [vat, vat.slice(-1), []]) {
      p = neKhung(o, vung, [...chan, ...chua], [...ne, ...vat], 4 * px);
      if (!dinh(p, [...chan, ...chua])) break;
    }
    if (!dinh(p, chan)) {
      phong(g, p.x + le, p.y + le, f, (x, y) => bongBong(g, x, y, t.gheVip, rong));
    }
  }

  const anh = m.tau.some((tau) => tau?.bong) && anhBong();
  if (anh) {
    g.save();
    g.imageSmoothingQuality = 'high'; // hình nét gấp đôi thu nhỏ lại, mức thường thì răng cưa
    m.tau.forEach((tau, i) => {
      if (!bongO[i]) return;
      const { o, rong, cao, net } = BONG_HINH;
      const v = bongO[i];
      if (dt) return veBongDt(g, anh, tau, v, at(tauO[i], 0.5));
      g.drawImage(anh, 0, o.indexOf(tau.bong) * cao * net, rong * net, cao * net, v.x, v.y, v.w, v.h);
    });
    g.restore();
  }

  for (const q of popup) {
    const tau = m.tau[q.i];
    const c = q.loai === 'the' ? (gon ? THE_THAP : THE_DU) : NHAN;
    const gap = choCua(tau) !== null && nac(choCua(tau)) === 1;
    const rung = gap && !giamChuyenDong() ? Math.sin(t.time * 4 * Math.PI) * 2 : 0; // 2 lần mỗi giây
    const goc = { x: q.x + (LE_NHAN + rung) * px, y: q.y + LE_NHAN * px };
    const a = at(tauO[q.i], 0.5);
    phong(g, goc.x, goc.y, px, (x, y) => {
      g.save();
      g.translate(x, y);
      bongThe(g, c.w, c.h, { x: (a.x - goc.x) / px, y: (a.y - goc.y) / px }, gap ? NGUY : tau.dichVu?.canh ? MAU.amber : MAU.chu);
      (q.loai === 'the' ? theDu : nhanDt)(g, tau, c);
      g.restore();
    });
  }
  m.popup = popup;

  if (m.the) {
    if (dt) phong(g, giuCho.x, giuCho.y, fThe, (a, b) => theViecDt(g, a, b, m.the, duoi ? duoi.w / fThe : THE_DT));
    else theViec(g, trongMan(choViec.x, THE_VIEC), trongCao(choViec.y, 120), m.the);
  }

  // Người chơi: lời nhắc trên đầu. Món đang cầm thì hình trên tay đã nói đủ.
  const dau = at(t.player, 1);
  const y = dau.y - 0.3 * k - 36; // trên đỉnh đầu, không che người
  const nap = m.tau.map((tau) => tau?.dichVu?.nap).find(Boolean);
  if (nap) {
    phong(g, trongMan(dau.x - 160 * f, 320 * f), y - 30 * f, f, (a, b) => { nen(g, a, b, 320, 60); thanhNap(g, a + 20, b + 20, 280, nap); });
  }
  if (m.nhac) {
    const [c, coPhim] = [dt ? 20 : 24, m.nhac.phim && nhanPhim(m.nhac.phim) !== null];
    g.font = phongCanvas(c, 'rat');
    const dau0 = coPhim || (m.nhac.phim && !dt) ? 52 : 16;
    const w = rongChu(g, m.nhac.chu, c) + dau0 + 16;
    phong(g, trongMan(dau.x - (w * f) / 2, w * f), y - 22 * f, f, (x, b) => {
      nen(g, x, b, w, 44);
      if (m.nhac.phim) phim(g, x + 12, b + 22, m.nhac.phim);
      chu(g, m.nhac.chu, x + dau0, b + 23, { co: c, dam: 700, mau: m.nhac.phim ? MAU.chu : NGUY, vien: false });
    });
  }
  return m;
}
