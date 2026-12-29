// Chữ, thẻ và thanh bám theo vật trong cảng: HCH-05, 06, 11, 13 đến 18 và thẻ tại chỗ UI-46 (ux-ui.md 2.7, 2.14).
// moHinhVat là hàm thuần, chỉ đọc ctx.trade. veChuCang vẽ mô hình đó. Phần HUD ở mép màn: src/ui/man/cang.mjs.
import { nhanPhim } from '../data/nhan-phim.mjs';
import { mayManCham } from '../data/cai-dat.mjs';
import { SCREEN_W, le } from '../core/camera.mjs';
import { so, price, productName, parseKey } from '../trade/menu.mjs';
import { SO_TAM } from '../trade/so-tam.mjs';
import { viTriDiem, vungSang } from '../trade/dich-vu.mjs';
import * as thoai from '../data/thoai.mjs';
import { CO, MAU, phongCanvas } from '../ui/mau.mjs';
import { anhVat, anhMan } from '../ui/hinh-vat.mjs';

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
  'CGO-102': { mau: '#E08AB8', ve: vong(16), lo: vong(16, 0.45) }, // vật cảnh
  'CGO-103': { mau: '#F08A5A', ve: vong(6) }, // vật cảnh
  'CGO-104': { mau: '#A9D4F5', ve: vong(4) }, // vật cảnh
  'CGO-109': { mau: '#7FC48A', ve: vong(20) }, // vật cảnh
  'CGO-113': { mau: '#7F9BF0', ve: [[0, -1], [0.65, 0.05], [0.6, 0.6], [0, 0.95], [-0.6, 0.6], [-0.65, 0.05]] }, // vật cảnh
  'CGO-151': { mau: '#C9A0F0', ve: [[0, -0.2], [1, -0.9], [0.8, 0.5], [0, 0.3], [-0.8, 0.5], [-1, -0.9]] }, // vật cảnh
  'CGO-152': { mau: '#D8D070', ve: [[0, -0.9], [1, 0], [0.15, 0.3], [0, 1], [-0.15, 0.3], [-1, 0]] }, // vật cảnh
  'CGO-153': { mau: '#F0A0A0', ve: [[-0.9, -0.6], [0.4, -0.8], [1, 0], [0.4, 0.8], [-0.2, 0.6], [0.2, 0], [-0.2, -0.3]] }, // vật cảnh
  'CGO-154': { mau: '#E8E8F0', ve: [[-0.3, -1], [0.7, -1], [0.15, -0.2], [0.7, -0.2], [-0.4, 1], [-0.05, 0.1], [-0.6, 0.1]] }, // vật cảnh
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

export function moHinhVat(ctx) {
  const t = ctx.trade;
  const coBaoTri = t.stage !== 'tutorial';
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
      i, ten: TAU[s.type] ?? 'Tàu lạ', dangDung: s.state === 'waiting' || s.state === 'done',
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
    chu: `Dock ${i + 1}: ${d.needsReset ? 'khóa neo kẹt' : !d.ship ? 'trống' : d.ship.state === 'docking' ? 'đang cập' : d.ship.state === 'undocking' ? 'đang rời' : 'có tàu'}`,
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
    tau: tauCua, dock, may, nhiet, thai, nhac, the, loi: loiTikko(t),
    quay: t.counter.map((k) => (k ? mon(ctx, k) : null)),
    oCat: Object.values(t.stash).reduce((a, b) => a + b, 0),
    tay: t.hand ? mon(ctx, t.hand) : null,
    gia: t.hand ? price(ctx, t.hand) : null,
  };
}

// ---- Vẽ ----

const kep = (v, a, b) => Math.max(a, Math.min(b, v));
const rongChu = (g, s, co) => g.measureText?.(s)?.width ?? s.length * co * 0.52;
const LE_X = 96;
const LE_Y = 54;

// Chữ có viền tối, trả về bề rộng. canh: left, center, right.
function chu(g, s, x, y, { co = 20, dam = 600, mau = MAU.chu, canh = 'left', vien = true } = {}) {
  g.font = phongCanvas(co, dam);
  g.textAlign = canh;
  g.textBaseline = 'middle';
  if (vien) {
    g.lineWidth = 5;
    g.lineJoin = 'round';
    g.strokeStyle = MAU.nen;
    g.strokeText(s, x, y);
  }
  g.fillStyle = mau;
  g.fillText(s, x, y);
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

export function veMon(g, x, y, r, key, chet = parseKey(key).star === 0) {
  const img = anhVat(parseKey(key).productId);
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

const chuSao = (m) => (m.chet ? '✕ Chết' : m.sao ? '★'.repeat(m.sao) + '☆'.repeat(3 - m.sao) : '');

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

function thanhNgang(g, x, y, w, ti, mau = MAU.amber) {
  g.fillStyle = MAU.vien;
  g.fillRect(x, y, w, 12);
  g.fillStyle = mau;
  g.fillRect(x, y, w * kep(ti, 0, 1), 12);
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

// Dấu "tới đây làm", tâm ở x, y.
function tamGiac(g, x, y, co = 40) {
  const img = anhMan('huy-hieu-canh-bao');
  if (img) g.drawImage(img, x - co / 2, y - co / 2, co, co);
  else chu(g, '▲', x, y, { co, canh: 'center', mau: CANH });
}

// Bảng máy ở mép dưới, ngoài sàn (ux-tung-man.md U2.11): mọi chữ về máy nằm một chỗ.
const BANG = { get x() { return (mayManCham() ? 320 : 286) + le(); }, day: 1026, rong: 314, dong: 32 }; // theo khung HUD Cảng ở giữa
function bangMay(g, m) {
  const { may } = m;
  const mau = may.xau ? NGUY : may.canh ? CANH : MAU.chu;
  const h = (m.nhiet ? 4 : 2) * BANG.dong + 18;
  const { x, rong: w } = BANG;
  let y = BANG.day - h + 25;
  nen(g, x, BANG.day - h, w, h);
  const phai = x + w - 20;
  chu(g, 'Fabricator', x + 20, y, { dam: 700, vien: false });
  chu(g, may.chu[0], phai, y, { dam: 700, canh: 'right', mau, vien: false });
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
  may.hang.forEach((key, i) => veMon(g, x + 139 + i * 34, y, 11, key));
  if (may.du) chu(g, `+${may.du}`, phai, y, { canh: 'right', vien: false });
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

function theDon(g, x, y, tau) {
  const { don } = tau;
  nen(g, x, y, THE_DON, 132);
  chu(g, `Dock ${tau.i + 1}: ${tau.ten}`, x + 16, y + 22, { mau: MAU.chuPhu });
  veMon(g, x + 32, y + 56, 15, don.key);
  chu(g, don.ten, x + 58, y + 56, { co: 22, dam: 700 });
  const sao = chuSao(don);
  if (sao) chu(g, sao, x + 16, y + 88, { mau: don.chet ? NGUY : MAU.chu });
  chu(g, `${don.giay} giây`, x + THE_DON - 16, y + 88, { canh: 'right', mau: nac(don.ti) === 1 ? NGUY : MAU.chu });
  thanhKienNhan(g, x + 16, y + 108, THE_DON - 52, don.ti);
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
  chu(g, d.tien, x + THE_DV - 16, y + 22, { canh: 'right' });
  chu(g, d.trangThai, x + 16, y + 50, { mau: d.sai ? NGUY : MAU.chuPhu });
  if (d.rieng) chu(g, `${d.rieng.giay} giây`, x + THE_DV - 16, y + 50, { canh: 'right', mau: nac(d.rieng.ti) === 1 ? NGUY : MAU.chu });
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

// Thẻ đơn và thẻ dịch vụ nằm ngoài vách, cạnh khung dock, không che lối đi. Dock 2 nằm dưới ô Tally, kể cả chữ 125%. px tính từ chỗ tàu đậu, ở cỡ khung của cảng.
const CHO_THE = [{ don: [-521, -128], viec: [-770, 16] }, { don: [177, -96], viec: [197, 48] }, { don: [165, 74], viec: [165, 218] }];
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

function bongBong(g, x, y, m) {
  const dong = ngatDong(g, m.cau, THE_DON - 32, 20);
  nen(g, x, y, THE_DON, 48 + dong.length * CAO_CHU);
  chu(g, m.ten, x + 16, y + 22, { mau: MAU.amber, dam: 700 });
  dong.forEach((s, i) => chu(g, s, x + 16, y + 52 + i * CAO_CHU));
}

const trongMan = (x, w) => kep(x, LE_X, SCREEN_W - LE_X - w);
const trongCao = (y, h) => kep(y, LE_Y, 1080 - LE_Y - h);

/** tauO: chỗ tàu đậu { x, z } theo thứ tự dock, do cang.mjs tính. */
export function veChuCang(g, cam, ctx, tauO) {
  const t = ctx.trade;
  const m = moHinhVat(ctx);
  const { layout } = t;
  const k = cam.scale() * 108;
  const at = (p, h = 0) => cam.toScreen(p.x, p.z, h);

  // Trạng thái dock nằm trên sàn, dưới vòng đậu. Dock 3 có tàu ở ngay dưới nên chữ nằm trên vòng.
  m.dock.forEach((d, i) => {
    const s = at(layout.docks[i]);
    chu(g, d.ket ? `▲ ${d.chu}` : d.chu, s.x, s.y + (i === 2 ? -1 : 1) * (0.57 * k + 18), { canh: 'center', mau: d.ket ? NGUY : MAU.chu });
  });

  // Khu máy: quanh máy chỉ có thanh dọc, vòng tiến độ và dấu tam giác ở đúng chỗ phải tới. Chữ ở bảng máy.
  const fab = at(layout.fab);
  if (m.nhiet) thanhDoc(g, fab.x - 0.6 * k - 92, fab.y - 84, 112, m.nhiet, 'doc-nhiet');
  bangMay(g, m);
  if (m.may.dang) {
    const s = at(layout.fab, 1.2);
    g.lineWidth = 8;
    g.strokeStyle = MAU.nen;
    g.beginPath(); g.arc(s.x, s.y, 30, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = m.may.xau ? NGUY : MAU.dat;
    g.beginPath(); g.arc(s.x, s.y, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * m.may.dang.tienDo); g.stroke();
    veMon(g, s.x, s.y, 14, m.may.dang.key);
  }
  if (m.may.xau) { const s = at(layout.fab, 1.2); tamGiac(g, s.x, s.y - 62, 56); }
  const cool = at(layout.cooling);
  chu(g, 'Làm mát', cool.x, cool.y - 1.15 * k - 16, { canh: 'center' }); // trên quạt, không đè lên
  if (m.nhiet?.chu) tamGiac(g, cool.x, cool.y - 1.15 * k - 54);
  const waste = at(layout.waste);
  if (m.thai) thanhDoc(g, waste.x + 0.65 * k + 14, waste.y - 64, 84, m.thai, 'doc-chat-thai');
  if (m.thai?.chu) tamGiac(g, waste.x, waste.y - 0.5 * k);
  const stash = at(layout.stash);
  chu(g, `Ô cất: ${m.oCat}`, stash.x, stash.y + 0.28 * k + 18, { canh: 'center' });

  // Quầy: tên hàng bên phải ô, để ba ô không đè chữ nhau.
  const nguoi = at(t.player, 0.5);
  m.quay.forEach((q, i) => {
    if (!q) return;
    const s = at(layout.counter[i], 0.65);
    veMon(g, s.x, s.y, 14, q.key);
    // Người đứng sau chữ thì chữ mờ đi, không che người (GDM 2026-12-25).
    const [ten, x] = [`${q.ten} ${chuSao(q)}`.trim(), s.x + 0.4 * k + 10];
    g.font = phongCanvas(20, 600);
    const de = nguoi.x + 0.3 * k > x && nguoi.x - 0.3 * k < x + rongChu(g, ten, 20) && Math.abs(nguoi.y - s.y) < 0.5 * k;
    g.globalAlpha = de ? 0.4 : 1;
    chu(g, ten, x, s.y + 4);
    g.globalAlpha = 1;
  });
  const giua = at(layout.counter[1]);
  const dauQuay = at(layout.counter[0], 0.5);
  const satQuay = layout.counter.some((c) => Math.hypot(c.x - t.player.x, c.z - t.player.z) < 1.5);
  if (!satQuay) chu(g, 'Quầy', dauQuay.x, dauQuay.y - 0.28 * k - 22, { canh: 'center', dam: 700 });
  if (m.quay.every((q) => !q)) chu(g, 'Trống', giua.x + 0.4 * k + 10, giua.y - 0.35 * k, { mau: MAU.chuPhu });

  m.tau.forEach((tau, i) => {
    if (!tau?.dangDung) return;
    const s = at(tauO[i]);
    const { don, viec } = CHO_THE[i];
    if (tau.don) theDon(g, trongMan(s.x + don[0], THE_DON), trongCao(s.y + don[1], 132), tau);
    if (tau.dichVu) theDichVu(g, trongMan(s.x + viec[0], THE_DV), trongCao(s.y + viec[1], caoTheDichVu(tau.dichVu)), tau.dichVu);
  });

  // Dấu dịch vụ trên đầu tàu và các điểm hở trên thân.
  m.tau.forEach((tau, i) => {
    if (!tau?.dichVu) return;
    if (!(tau.dichVu.diem && tau.dichVu.nhan)) { // đang vá vỏ thì các điểm hở đã nói đủ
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
    bongBong(g, trongMan(s.x + dx, THE_DON), trongCao(s.y + dy, 132), m.loi);
  }

  if (m.the) {
    const o = m.the.cho === 'dock' ? at(layout.docks[m.the.i]) : at(layout[m.the.cho]);
    const x = m.the.cho === 'dock' ? o.x - k - 16 - THE_VIEC : m.the.cho === 'cooling' ? o.x - 0.6 * k - 16 - THE_VIEC : o.x + (m.the.cho === 'waste' ? 1.4 : 0.9) * k;
    const y = m.the.cho === 'cooling' ? o.y - 78 : m.the.cho === 'waste' ? o.y : o.y - 60;
    theViec(g, trongMan(x, THE_VIEC), trongCao(y, 120), m.the);
  }

  // Người chơi: lời nhắc trên đầu. Món đang cầm thì hình trên tay đã nói đủ.
  const dau = at(t.player, 1);
  const y = dau.y - 0.3 * k - 36; // trên đỉnh đầu, không che người
  const nap = m.tau.map((tau) => tau?.dichVu?.nap).find(Boolean);
  if (nap) {
    const x = trongMan(dau.x - 160, 320);
    nen(g, x, y - 30, 320, 60);
    thanhNap(g, x + 20, y - 10, 280, nap);
  }
  if (m.nhac) {
    g.font = phongCanvas('vua', 'rat');
    const w = rongChu(g, m.nhac.chu, 24) + (m.nhac.phim ? 44 : 8) + 24;
    const x = trongMan(dau.x - w / 2, w);
    nen(g, x, y - 22, w, 44);
    if (m.nhac.phim) phim(g, x + 12, y, m.nhac.phim);
    chu(g, m.nhac.chu, x + (m.nhac.phim ? 52 : 16), y + 1, { co: 24, dam: 700, mau: m.nhac.phim ? MAU.chu : NGUY, vien: false });
  }
  return m;
}
