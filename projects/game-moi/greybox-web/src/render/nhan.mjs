// Nhãn trên đồ. Chế độ Chơi không hiện mã, đứng gần mới hiện tên.
// Bay thử và lúc bật công cụ đo (ctx.debug.measuring) thì giữ mã cho người thử.
import { tenVat } from '../game/index.mjs';
import { nhanPhim } from '../data/nhan-phim.mjs';
import { MAU_CANVAS, CO_CANVAS, phongCanvas } from '../ui/mau.mjs';
import { mayManCham } from '../data/cai-dat.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';

/** Một px thật của máy bằng mấy px khung. */
export const pxMay = (cua = globalThis) => Math.max(SCREEN_H / (cua.innerHeight || SCREEN_H), SCREEN_W / (cua.innerWidth || SCREEN_W));
/** Cỡ chữ trên canvas: màn chạm thì không nhỏ hơn 14 px thật, máy tính giữ nguyên. */
export const coDoc = (co) => (mayManCham() ? Math.max(co, 14 * pxMay()) : co);

/** Các ô HUD đang che cảnh, px khung. Đo từ phần tử thật nên theo đúng máy, chỉ gọi khi có thứ cần tránh. */
const O_HUD = '.dt-o,.dt button,.dt-can,.ui-cang .ui-tam,.ui-cang-gio .ui-tam,.dt .oxy,.dt .met,.dt-muc,.dt-bao div,.ui-chi-dan,.ui-hud-the,.ui-hud-cot,.ui-hud-cargo,.ui-hud-met,.ui-hud-so,.ui-hud-map,.ui-hud-slot';
let hudCu = { luc: -Infinity, o: [] };
export function oHud(canvas) {
  if (typeof document === 'undefined' || !canvas?.getBoundingClientRect) return [];
  const luc = performance.now();
  if (luc - hudCu.luc < 250) return hudCu.o; // đo lại 4 lần mỗi giây là đủ, đỡ dựng lại trang giữa trận
  const c = canvas.getBoundingClientRect();
  const k = SCREEN_W / (c.width || SCREEN_W);
  const o = [...document.querySelectorAll(O_HUD)].map((e) => [e.getBoundingClientRect(), e.className === 'dt-o' ? 16 : 0, e.matches('.dt-o,.ui-hud-slot')]).filter(([r]) => r.width && r.height) // dải ô dụng cụ có tai khóa thò ra 16 px mỗi bên
    .map(([r, tai, trangBi]) => ({ l: (r.left - tai - c.left) * k, t: (r.top - c.top) * k, r: (r.right + tai - c.left) * k, b: (r.bottom - c.top) * k, trangBi }));
  hudCu = { luc, o };
  return o;
}
/** Vùng an toàn cho popup trên màn chạm, px khung: chừa tai thỏ, góc bo, không sát mép hơn 32 px ngang và 8 px đứng. */
export function vungAn(cua = globalThis) {
  const dt = cua.document?.querySelector?.('.dt'); // .dt đệm đúng bằng env(safe-area-inset-*)
  const s = dt && cua.getComputedStyle(dt);
  const px = pxMay(cua);
  const le = (canh, san) => Math.max(san, parseFloat(s?.[`padding${canh}`]) || 0) * px;
  return { l: le('Left', 32), t: le('Top', 8), r: SCREEN_W - le('Right', 32), b: SCREEN_H - le('Bottom', 8) };
}
const de = (o, c) => o.x < c.r && o.x + o.w > c.l && o.y < c.b && o.y + o.h > c.t;
/** Chỗ đặt popup o {x,y,w,h}: trong vung, không dính ô nào trong chan. Phải dời thì lấy chỗ gần nhất, ưu tiên chỗ không che tranh (tàu). */
export function neKhung(o, vung, chan = [], tranh = [], khe = 8) {
  const kx = (x) => Math.max(vung.l, Math.min(vung.r - o.w, x));
  const ky = (y) => Math.max(vung.t, Math.min(vung.b - o.h, y));
  const goc = { ...o, x: kx(o.x), y: ky(o.y) };
  if (!chan.some((c) => de(goc, c))) return goc;
  const canh = [...chan, ...tranh];
  const xs = [goc.x, ...canh.flatMap((c) => [kx(c.l - o.w - khe), kx(c.r + khe)])];
  const ys = [goc.y, ...canh.flatMap((c) => [ky(c.t - o.h - khe), ky(c.b + khe)])];
  let tot = goc, diem = Infinity; // không còn chỗ trống thì giữ chỗ cũ
  for (const x of xs) for (const y of ys) {
    const p = { ...o, x, y };
    const d = (x - goc.x) ** 2 + (y - goc.y) ** 2 + (tranh.some((c) => de(p, c)) ? 1e9 : 0);
    if (d < diem && !chan.some((c) => de(p, c))) [tot, diem] = [p, d];
  }
  return tot;
}

/** Popup w x h bám quanh tàu (ô tau): trượt dọc bốn cạnh, trong vung, không dính chan. Sát tàu nhất, rồi theo thuTu (0 trên, 1 trái, 2 phải, 3 dưới). Hết chỗ: null. */
export function neSat(w, h, tau, vung, chan = [], khe = 8, thuTu = [0, 1, 2, 3]) {
  let tot = null, diem = Infinity;
  const chua = { l: tau.l - khe, t: tau.t - khe, r: tau.r + khe, b: tau.b + khe }; // chừa khe cả khi bị kẹp vào vung
  for (let i = 0; i <= 8; i++) {
    const x = tau.l - w + ((tau.r - tau.l + w) * i) / 8, y = tau.t - h + ((tau.b - tau.t + h) * i) / 8;
    [[x, tau.t - h - khe], [tau.l - w - khe, y], [tau.r + khe, y], [x, tau.b + khe]].forEach(([a, b], canh) => {
      const p = { x: Math.max(vung.l, Math.min(vung.r - w, a)), y: Math.max(vung.t, Math.min(vung.b - h, b)), w, h };
      if (de(p, chua) || chan.some((c) => de(p, c))) return;
      const xa = Math.hypot(Math.max(tau.l - p.x - w, p.x - tau.r, 0), Math.max(tau.t - p.y - h, p.y - tau.b, 0));
      const d = Math.round(xa) * 100 + thuTu.indexOf(canh) * 10 + Math.abs(i - 4);
      if (d < diem) [tot, diem] = [p, d];
    });
  }
  return tot;
}

/** Đuôi bong bóng chỉ về điểm a, trong hệ của thân than {l,t,r,b}: hai chân trên cạnh quay về a và chót đuôi. */
export function duoiChi(than, a, rong = 24, dai = 40) {
  const ngang = a.x > than.r || a.x < than.l;
  const kep = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const g = ngang ? { x: a.x > than.r ? than.r : than.l, y: kep(a.y, than.t + 30, than.b - 30) } : { x: kep(a.x, than.l + 36, than.r - 36), y: a.y > than.b ? than.b : than.t };
  const xa = Math.hypot(a.x - g.x, a.y - g.y) || 1;
  const chot = { x: g.x + ((a.x - g.x) * Math.min(dai, xa)) / xa, y: g.y + ((a.y - g.y) * Math.min(dai, xa)) / xa };
  // Chân đuôi lùi vào thân 3 đơn vị để phần tô che được đoạn viền.
  const vao = ngang ? { x: a.x > than.r ? -3 : 3, y: 0 } : { x: 0, y: a.y > than.b ? -3 : 3 };
  const lech = ngang ? { x: 0, y: rong / 2 } : { x: rong / 2, y: 0 };
  return { chan: [-1, 1].map((k) => ({ x: g.x + vao.x + k * lech.x, y: g.y + vao.y + k * lech.y })), chot };
}

/** Điểm p (px khung) có thấy trên màn không: trong khung và không nằm dưới ô HUD nào. */
export const thayTrenMan = (p, rong, cao, hud = []) => p.x >= 0 && p.x <= rong && p.y >= 0 && p.y <= cao
  && !hud.some((o) => p.x > o.l && p.x < o.r && p.y > o.t && p.y < o.b);
/** Màn chạm: mép trên cho chữ và thẻ trong cảnh, dưới dòng tên khu ở giữa màn (ui/cham.mjs .dt-bao). le: mép của máy tính. */
export const mepTren = (le) => (mayManCham() ? Math.max(le, 38 * pxMay()) : le);
/** Màn chạm: chữ canh giữa ở x, đáy ở y mà rơi vào cụm Oxy, bản đồ nhỏ hay dòng tên khu thì tụt xuống dưới. Vật đã ra khỏi mép trên thì thôi. Trả y. */
export function neHud(x, y, rong, co) {
  if (!mayManCham() || y < 0) return y;
  const px = pxMay();
  const chan = x - rong / 2 < 402 * px || x + rong / 2 > SCREEN_W - 190 * px; // bề rộng hai cụm ở ui/cham.mjs
  return Math.max(y, (chan ? 90 * px : mepTren(0)) + co);
}

export const NEAR = 3; // u, tính từ người tới vật

export const showCodes = (ctx) => !ctx.game || !!ctx.debug?.measuring;
export const isNear = (player, o) => !!player && Math.hypot(o.x - player.x, o.z - player.z) <= NEAR;

// Mỏ và hòm không có trong ItemDefinition nên tenVat trả lại mã: tên theo map.md, bảng loại chunk.
const NODE_NAMES = {
  'SLV-101': 'Mảnh vỡ trôi',
  'SLV-102': 'Mạch quặng sắt',
  'SLV-103': 'Tảng băng trôi',
  'SLV-104': 'Hòm kỹ thuật vỡ',
  'SLV-105': 'Tấm vỏ lớn',
};

// Không tra được tên thì trả null: thà không có nhãn còn hơn hiện mã.
export function nameOf(ctx, id) {
  if (!id) return null;
  const name = ctx.c1 ? tenVat(ctx, id) : id;
  return name !== id ? name : NODE_NAMES[id] ?? null;
}

export function dropName(ctx, drop) {
  const name = nameOf(ctx, drop.stack?.itemId);
  return name && `${name} x${drop.stack.qty}`;
}

// Beacon đứng gần: tên, thêm phím dùng khi lời nhắc cạnh người chưa hiện (chưa đủ sát để bấm).
export function beaconLines(beacon, player) {
  if (!isNear(player, beacon)) return [];
  const prompted = player.prompt?.type === 'recall' && player.prompt.targetId === beacon.id;
  return beacon.active === false || prompted ? ['Recall Beacon'] : ['Recall Beacon', nhanPhim('F') === null ? 'Lại gần để về trạm' : 'Giữ F về trạm']; // màn chạm chưa tới sát thì chưa có nút
}

export function writeName(g, text, x, y, align = 'left') {
  const co = coDoc(CO_CANVAS.nhan);
  const rong = text.length * co * 0.6;
  y = neHud(align === 'left' ? x + rong / 2 : x, y, rong, co);
  g.font = phongCanvas(co);
  g.textAlign = align;
  g.lineWidth = 4;
  g.strokeStyle = MAU_CANVAS.vienChu;
  g.fillStyle = MAU_CANVAS.chu;
  g.strokeText(text, x, y);
  g.fillText(text, x, y);
  g.textAlign = 'left';
}
