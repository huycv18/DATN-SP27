// Vẽ cảnh trong trạm: tranh theo từng phòng, người, mảnh che, dấu trên phòng, lời nhắc E. Chỉ đọc ctx.tram.
import { SCREEN_W, SCREEN_H, PX_U, createCamera } from '../core/camera.mjs';
import { DT } from '../core/loop.mjs';
import { giuNguoi, veNguoi, hinhNguoi } from '../render/nguoi.mjs';
import { SAN_KHI, veTrongNap, veAnhCam, veSangNap } from '../render/chuyen-canh.mjs';
import { veSangPhong } from '../render/sang-phong.mjs';
import { bongNguoi } from '../render/bong-hinh.mjs';
import { cylinder } from '../render/khoi.mjs';
import { tam } from '../render/bat.mjs';
import { MAU, MAU_HUD, MAU_BOM, phongCanvas } from '../ui/mau.mjs';
import { VIEN } from '../nhan-vat/mau.mjs';
import { anhMan } from '../ui/hinh-vat.mjs';
import { mayManCham, giamChuyenDong, giamNhapNhay, mucDen, nhanVat, NHAN_VAT } from '../data/cai-dat.mjs';
import { nhanPhim } from '../data/nhan-phim.mjs';
import { chonDong, dangLuc, khungHinh, lechXe, tanMep } from '../render/canh.mjs';
import { dan } from '../render/ghep-hinh.mjs';
import { nong } from '../render/nong.mjs';
import { vatCua, vatTron } from '../render/anh-sang.mjs';
import { CO, GOC, VONG, HUY_HIEU } from './du-lieu.mjs';
import { CO_TRANH, PX_U_TRANH, PHONG, NPC, sangTranh, tuTranh, tranhDaSua, choNPC, khoaTranh, maCanh, phongTai, VACH_CUA, CHAN_BOM } from './index.mjs';
import { oxyPhan } from '../game/index.mjs';
import { dangDong, viTriNPC, veNPC3D, gheDangNgoi } from './npc.mjs';

const CAO = PX_U_TRANH; // px tranh từ chân tới đỉnh đầu
// Vùng HUD trạm, px màn: dải nút ở trên cùng, thẻ mục tiêu ở góc trên phải.
const HUD = { get duoiNut() { return mayManCham() ? 78 * SCREEN_H / (globalThis.innerHeight || SCREEN_H) : 135; }, get theX() { return SCREEN_W - 590; }, duoiThe: 404 };
const XE = 9; // số dải khi màn hình cũ xé ngang
const MUI = 64; // chỗ cho mũi tên mục tiêu ở trên bảng tên

// y của đường chân tại x, ngoài hai đầu thì lấy đầu gần hơn.
export function yChan([[ax, ay], [bx, by]], x) {
  const k = bx === ax ? 0 : Math.max(0, Math.min(1, (x - ax) / (bx - ax)));
  return ay + (by - ay) * k;
}

let nen = null; // { khoa, canvas }: tranh đã ghép theo trạng thái phòng
function tranhNen(g) {
  const khoa = khoaTranh(g);
  if (nen?.khoa === khoa) return nen.canvas;
  const [hong, daSua] = [anhMan('tram:hong'), anhMan('tram:da-sua')];
  if (!hong || !daSua) return null; // chưa tải xong
  const c = Object.assign(document.createElement('canvas'), { width: CO[0], height: CO[1] });
  const v = c.getContext('2d');
  v.drawImage(hong, 0, 0);
  for (const [id, { kh }] of Object.entries(PHONG)) {
    if (!tranhDaSua(g, id)) continue;
    v.save();
    duongVong(v, VONG[kh]);
    v.clip();
    v.drawImage(daSua, 0, 0);
    v.restore();
  }
  nen = { khoa, canvas: c };
  return c;
}

// Cảnh tách lớp của một phòng (GD-113): cả khung hình là phòng đang đứng, phòng bên chỉ thấy nóc.
/** Món ở L1 che người đứng ở p (px màn cơ sở) khi chân người nằm sau đường nối hai góc trái phải của chân món. */
export function cheNguoi(foot, chieu, p) {
  const d = foot.map((q) => chieu(...q)).sort((a, b) => a[0] - b[0]);
  return p[1] < yChan([d[0], d[3]], p[0]);
}
// Mảnh "Vách nam và tây" của Xưởng vẽ thêm đoạn xéo ở cửa: trong tầm ngang của đoạn đó thì xét che theo chân riêng.
const CHAN_CUA = [[0, 1], [2, 1], [2, 3], [0, 3]].map(([a, b]) => [VACH_CUA[a], VACH_CUA[b]]);
const VACH_XEO = /^KH05-.*Vách nam và tây/;
export function chanMon(d, chieu, p) {
  if (!VACH_XEO.test(d.entry.name)) return d.entry.room.foot;
  const xs = CHAN_CUA.map((q) => chieu(...q)[0]);
  return p[0] >= Math.min(...xs) && p[0] <= Math.max(...xs) ? CHAN_CUA : d.entry.room.foot;
}
const doiBen = new Map(); // mã phòng -> { nay, truoc, luc }: tranh phòng bên, đổi khi vừa sửa xong
let nocCu = null; // phòng vừa đứng: tranh ngoài của nó còn làm nóc Trung tâm lúc đang mờ
let doi = { nay: null, truoc: null, luc: 0 }; // phòng đang vẽ và phòng vừa rời, để mờ dần sang
const MO = 0.3; // giây

// Nóc phòng bên trong tranh của Art: ô sàn [x0, x1, z0, z1] theo u của trạm, nới 0,55 u, vạt góc 29%. Chép từ art/C/20-boi-canh/khoi_ember.py (SAN, bat_giac, ngoai).
const O_SAN = { HUB: [-8.15, 1.35, -2.55, 6.95], KH01: [-7.7, -3.8, 7.7, 11.8], KH02: [2.85, 6.35, 2.55, 5.45], KH03: [2.85, 6.2, -1.5, 1.5], KH04: [-7.85, -3.8, -7.85, -4.1], KH05: [-2.85, 0.9, 7.85, 11.95], KH06: [-2.85, 1.2, -7.7, -3.45], KH13: [-14.5, -9.5, -1.8, 3.3] };
const CANG = [[1315, 690], [1740, 690], [1790, 635], [1790, 470], [1735, 410], [1300, 410], [1240, 470], [1240, 600]]; // Cảng nằm ngang, px của tranh 1920 x 1080
const NOI = 0.55;
/** Phòng phía trước Trung tâm (vách thấp) vẽ đè lên Trung tâm, phòng phía sau vẽ trước. */
const sauXa = (id) => { const { dinh } = nocPhong(PHONG[id].kh, 'HUB'); return dinh.reduce((s, [x, z]) => s + x + z, 0) / dinh.length; };
const oTruoc = (id) => nocPhong(PHONG[id].kh, 'HUB').h < 1;

/** Mép nóc của phòng kh nhìn từ phòng dung: { dinh: [[x, z] x 8], h }. Phòng ở phía sau thì nóc cao 2 u, phòng ở phía trước chỉ 0,35 u. */
export function nocPhong(kh, dung) {
  const dinhCua = (k) => {
    if (k === 'KH07') {
      const v = CANG.map(([x, y]) => tuTranh(x - 960 + GOC[0], y - 540 + GOC[1]));
      const [cx, cz] = ['x', 'z'].map((t) => v.reduce((s, p) => s + p[t], 0) / 8);
      return { tam: cx + cz, dinh: v.map((p) => [cx + (p.x - cx) * (1 + NOI / 4), cz + (p.z - cz) * (1 + NOI / 4)]) };
    }
    const [a, b, c, d] = O_SAN[k];
    const [x0, x1, z0, z1] = [a - NOI, b + NOI, c - NOI, d + NOI];
    const v = 0.29 * Math.min(x1 - x0, z1 - z0);
    return { tam: (a + b + c + d) / 2, dinh: [[x0 + v, z0], [x1 - v, z0], [x1, z0 + v], [x1, z1 - v], [x1 - v, z1], [x0 + v, z1], [x0, z1 - v], [x0, z0 + v]] };
  };
  const { tam, dinh } = dinhCua(kh);
  return { dinh, h: tam > dinhCua(dung).tam - 0.7 ? 2 : 0.35 };
}

function duongVong(g, vong) {
  g.beginPath();
  vong.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
}

const giua = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k });
const cam = createCamera();

/** y của bảng tên (giữa dòng đầu) sau khi đẩy ra khỏi HUD. phai: mép phải của bảng, tren: chỗ cần chừa phía trên. */
export function tranhHud(y, phai, tren = 0) {
  const nen = (phai > HUD.theX ? HUD.duoiThe : HUD.duoiNut) + 20 + tren;
  return Math.max(nen, y);
}

/** y của bảng tên (giữa dòng đầu) khi phải tránh các bảng đã vẽ. tren: chỗ mũi tên phía trên bảng. */
export function tranhBang(daCo, x0, x1, y, cao, tren) {
  for (const b of daCo) if (x0 < b.x1 && x1 > b.x0 && y - 20 - tren < b.y1 && y - 20 + cao > b.y0) y = b.y1 + 8 + tren + 20;
  return y;
}
/** Thẻ ở cửa lấn vùng đầu người (n đã chừa 20 px trên đỉnh đầu) thì dời lên trên đầu, vướng thẻ khác thì lên trên cả thẻ đó. Đụng HUD mới sang bên có cửa. Trả [mép trái, y]. */
export function neNguoi(daCo, x0, rong, y, cao, tren, n) {
  if (!(x0 < n.x1 && x0 + rong > n.x0 && y - 20 < n.y1 && y - 20 + cao > n.y0)) return [x0, y];
  let len = n.y0 - cao + 20;
  for (const b of [...daCo].sort((a, c) => c.y0 - a.y0)) if (x0 < b.x1 && x0 + rong > b.x0 && len - 20 - tren < b.y1 && len - 20 + cao > b.y0) len = b.y0 - cao + 12;
  if (tranhHud(len, x0 + rong, tren) === len) return [x0, len];
  // Sang phía có cửa, để mũi tên trên thẻ không chỉ ngược. Phía đó hết màn thì sang phía kia.
  const ben = [n.x0 - 8 - rong, n.x1 + 8];
  if (x0 + rong / 2 >= (n.x0 + n.x1) / 2) ben.reverse();
  const x = ben.find((v) => v >= 8 && v + rong <= SCREEN_W - 8) ?? ben[0];
  return [x, tranhBang(daCo, x, x + rong, tranhHud(y, x + rong, tren), cao, tren)];
}
let bang = []; // các bảng tên đã vẽ ở khung này

// Trụ góc cửa Khoang neo (nằm trong tranh tường nam) và cánh cửa Cửa khí: người ở sau thì khoét quanh người, vật che còn 45%.
// Cùng cỡ lỗ, mép tan và nhịp mờ với trụ lõi ở phòng boss (LO trong render.mjs).
export const KHOET = /\|(Vách nam \[4,6|Cửa sang Trung tâm \[1,7)/;
const LO = { rx: 270, ry: 189, tan: 54, con: 0.45 };
const doMo = new Map(); // tên món -> { a, tam, luc }
let nenLo = null;

const daRa = new WeakMap(); // ván -> { mã: giờ bắt đầu bước ra khỏi buồng }
const RA_GIAY = 1.2;
const O_NGUOI = 288; // ô của ingrid-tram.webp và linh-tram.webp (ART-83): 216 px mỗi u, chân ở (144, 270)
const DONG_TAC = [2, 3, ...Array(8).fill(4), 3, 2]; // mỗi khung 0,12 giây, giữ cột 4 gần 1 giây (ART-83)
/** Cột thân trên lúc này, 1 là đứng nghỉ. Hai lần làm động tác (nhấc cờ lê, chỉnh tai nghe) cách nhau 6 tới 14 giây. */
export function cotNPC(time, lech) {
  const k = Math.floor(time / 10);
  return DONG_TAC[Math.floor((time - k * 10 - 2 - 2 * Math.sin(k * 7 + lech)) / 0.12)] ?? 1;
}

const NET = 2.2; // px màn, viền như model của Việt (hàm chup ở src/nhan-vat/index.mjs)
const tam2 = new Map(); // mã -> [người đã ghép, người kèm viền]. Riêng từng người vì lớp đèn vẽ lại canvas sau.
/** Ghép thân dưới với thân trên rồi mới viền bóng của cả người, viền riêng từng phần thì ra vạch ngang bụng. canh: cạnh ô, px màn. net: px thật mỗi px màn. */
function ghepNguoi(ma, img, hang, cot, nhac, canh, net) {
  const [than, ra] = tam2.get(ma) ?? tam2.set(ma, [0, 1].map(() => document.createElement('canvas'))).get(ma);
  const px = Math.ceil((canh + 2 * NET) * net);
  for (const c of [than, ra]) if (c.width !== px) c.width = c.height = px;
  const [t, r] = [than.getContext('2d'), ra.getContext('2d')];
  t.clearRect(0, 0, px, px);
  t.imageSmoothingQuality = 'high';
  const lop = (c, len) => t.drawImage(img, c * O_NGUOI, hang * O_NGUOI, O_NGUOI, O_NGUOI, NET * net, NET * net - Math.round(len * net), canh * net, canh * net);
  lop(0, 0);
  lop(cot, nhac);
  r.globalCompositeOperation = 'source-over';
  r.clearRect(0, 0, px, px);
  for (let i = 0; i < 12; i++) r.drawImage(than, Math.cos((i * Math.PI) / 6) * NET * net, Math.sin((i * Math.PI) / 6) * NET * net);
  r.globalCompositeOperation = 'source-in';
  r.fillStyle = VIEN;
  r.fillRect(0, 0, px, px);
  r.globalCompositeOperation = 'source-over';
  r.drawImage(than, 0, 0);
  return { hinh: ra, canh: px / net };
}

/**
 * Vẽ một người trên trạm (GD-136): thân dưới đứng yên, thân trên thở và làm động tác. Người chơi lại gần dưới 1,5 u thì quay về phía đó.
 * Hàng 0 là 3/4 trước, hàng 1 là 3/4 sau, đều quay trái. Lần đầu thấy ở Buồng ngủ đông thì bước ra khỏi buồng.
 */
function veNPC(g, ctx, ma, cho, { me, time, tren, s }) {
  const img = anhMan(`nguoi-tram:${ma.slice(4).toLowerCase()}`);
  if (!img) return;
  let p = tuTranh(...cho);
  let hien = 1;
  if (cho === NPC[ma].buong) {
    const luc = daRa.get(ctx.game) ?? daRa.set(ctx.game, {}).get(ctx.game);
    // Đếm cả giờ thật: đang thoại thì game đứng, người vừa được cứu vẫn phải bước ra.
    const [t0, n0] = (luc[ma] ??= [time, performance.now() / 1000]);
    hien = giamChuyenDong() ? 1 : Math.min(1, Math.max(time - t0, performance.now() / 1000 - n0) / RA_GIAY);
    p = giua(tuTranh(cho[0] - 40, cho[1] - 30), p, hien); // từ phía buồng
  }
  const [q, toi] = [sangTranh(p), sangTranh(me)];
  const gan = Math.hypot(me.x - p.x, me.z - p.z) < 1.5;
  const hang = gan && toi.y < q.y - 10 ? 1 : 0;
  const [cot, tho] = giamChuyenDong() ? [1, 0] : [cotNPC(time, ma.length), 1 + Math.sin(time * 2 + ma.length)]; // thở: thân trên nhấc 0 tới 2 px
  const k = (PX_U_TRANH / 216) * s; // px màn cho 1 px của file
  const nguoi = ghepNguoi(ma, img, hang, cot, tho, O_NGUOI * k, g.getTransform().a);
  g.save();
  g.globalAlpha *= hien;
  const [fx, fy] = tren(q.x, q.y);
  const net = g.getTransform().a; // đặt trúng điểm ảnh của canvas cho khỏi nhòe
  const tron = (v) => Math.round(v * net) / net;
  const tren0 = tron(-270 * k - NET);
  const lat = gan ? toi.x > q.x : cho === NPC[ma].cho && NPC[ma].lat;
  g.translate(tron(fx), tron(fy));
  if (lat) g.scale(-1, 1);
  const trai = tron(-144 * k - NET);
  g.drawImage(nguoi.hinh, trai, tren0, nguoi.canh, nguoi.canh);
  g.restore();
  // Cho giuNguoi: lớp đèn cộng sau cùng không đè lên người này.
  return { anh: nguoi.hinh, canh: nguoi.canh, x: tron(fx) + (lat ? -trai - nguoi.canh : trai), y: tron(fy) + tren0, lat };
}

// Thẻ chữ căn giữa tại (x, y), dòng đầu đậm, nằm ngoài HUD. Trả y đã đặt.
function theChu(g, x, y0, dong, tren, nguoi = null) {
  const co = [24, 20];
  const rong = Math.max(...dong.map((s, i) => { g.font = phongCanvas(co[i], i ? 'thuong' : 'rat'); return g.measureText(s).width; })) + 40;
  const cao = 40 + (dong.length - 1) * 28;
  let x0 = Math.max(8, Math.min(SCREEN_W - 8 - rong, x - rong / 2));
  let y = tranhBang(bang, x0, x0 + rong, tranhHud(y0, x0 + rong, tren), cao, tren);
  if (nguoi) [x0, y] = neNguoi(bang, x0, rong, y, cao, tren, nguoi);
  bang.push({ x0, x1: x0 + rong, y0: y - 20, y1: y - 20 + cao });
  tam(g, x0, y - 20, rong, cao);
  g.textAlign = 'center';
  dong.forEach((s, i) => {
    g.font = phongCanvas(co[i], i ? 'thuong' : 'rat');
    g.fillStyle = i ? MAU.chuPhu : MAU.chu;
    g.fillText(s, x0 + rong / 2, y + 9 + i * 28);
  });
  return y;
}

function dau(g, ten, x, y, co, thay) {
  const h = anhMan(`dau:${ten}`);
  if (h) { g.drawImage(h, x - co / 2, y - co / 2, co, co); return; }
  g.font = phongCanvas(co * 0.7, 'rat');
  g.textAlign = 'center';
  g.fillStyle = MAU.amber;
  g.fillText(thay, x, y + co * 0.25);
}

// Trạm bơm (GD-211): hình rỗng cột, nước bằng code, rồi lớp kính. Số đặt theo art/C/45-cong-tram/xuat/bom.json, px của hình.
const BOM_HINH = { co: [382, 381], neo: [95.7, 380.5], tam: 134.4, rx: 42.6, ry: 11.7, day: 192.7, tren: 72.7 };
// Bóng mềm theo chân trạm, lệch 0,1 u vào phía trong phòng (Art). Ba lớp nở dần, chồng lại đậm khoảng 0,4.
function bongBom(g, q) {
  const [x0, z0, x1, z1] = CHAN_BOM;
  g.save();
  g.fillStyle = MAU_BOM.bong;
  g.globalAlpha *= 0.16;
  for (const n of [0.12, 0.04, -0.04]) {
    g.beginPath();
    [[x0 - n, z0 - n], [x1 + n, z0 - n], [x1 + n, z1 + n], [x0 - n, z1 + n]].forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo'](...q(x, z + 0.1)));
    g.fill();
  }
  g.restore();
}

// neo: điểm màn của góc x0, z0 chân trạm. k: px màn cho 1 px hình.
function veBom(g, [x, y], k, phan, time) {
  const [tram, kinh] = [anhMan('dau:bom-tram'), anhMan('dau:bom-kinh')];
  if (!tram || !kinh) return;
  const { co, neo, tam, rx, ry, day, tren } = BOM_HINH;
  g.save();
  g.translate(x - neo[0] * k, y - neo[1] * k);
  g.scale(k, k);
  g.drawImage(tram, 0, 0, ...co);
  if (phan > 0) {
    const mat = day - (day - tren) * phan;
    g.fillStyle = MAU_BOM.nuoc;
    g.beginPath();
    g.ellipse(tam, day, rx, ry, 0, 0, Math.PI);
    g.lineTo(tam - rx, mat);
    g.ellipse(tam, mat, rx, ry, 0, Math.PI, Math.PI * 2);
    g.closePath();
    g.fill();
    g.fillStyle = MAU_BOM.mat;
    g.beginPath();
    g.ellipse(tam, mat, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
    if (!giamChuyenDong()) for (let i = 0; i < 5; i++) {
      const c = (time * 0.6 + i / 5) % 1;
      g.beginPath();
      g.arc(tam + Math.sin(i * 2.4) * rx * 0.65, day - (day - mat) * c, 3.5, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.drawImage(kinh, 0, 0, ...co);
  g.restore();
}

// Chỉ đường trên sàn (GD-206), hình và nhịp ở art/C/43-chi-duong/README.md. Vẽ ngay sau sàn để đồ đạc và người che lên.
function veVet(g, t, tren, s, time) {
  const [vet, goc] = [anhMan('dau:chi-vet'), anhMan('dau:chi-dich')];
  if (!vet || !goc) return;
  const DON_VI = SCREEN_H / 2 / CO_TRANH; // px tranh mỗi u
  const k = (DON_VI * s) / 108; // tỉ lệ so với mặt sàn 108 px mỗi u của hình
  const me = sangTranh(t);
  const diem = [[me.x, me.y], ...t.vet.duong.slice(1)];
  const dai = [0]; // u đi dọc đường tới từng điểm
  for (let i = 1; i < diem.length; i++) dai.push(dai[i - 1] + Math.hypot(diem[i][0] - diem[i - 1][0], (diem[i][1] - diem[i - 1][1]) * Math.SQRT2) / DON_VI);
  const tong = dai.at(-1);
  const tai = (u) => {
    let i = 1;
    while (i < diem.length - 1 && dai[i] < u) i++;
    const v = Math.max(0, Math.min(1, (u - dai[i - 1]) / (dai[i] - dai[i - 1] || 1)));
    return [diem[i - 1][0] + (diem[i][0] - diem[i - 1][0]) * v, diem[i - 1][1] + (diem[i][1] - diem[i - 1][1]) * v];
  };
  // Vẽ hình nằm trên mặt sàn: trục x của hình theo hướng (dx, dz) của thế giới, tâm ở (x, y) px tranh.
  const dat = (h, x, y, dx, dz, dam) => {
    const to = k * (h === vet && mayManCham() ? 1.3 : 1); // màn chạm vệt hơi mảnh (Art), khoảng cách giữ nguyên
    const [c, d] = [108 * Math.SQRT1_2 * to / 216, 54 * to / 216];
    g.save();
    g.globalAlpha = dam;
    g.translate(...tren(x, y));
    g.transform((dx - dz) * c, -(dx + dz) * d, (-dz - dx) * c, -(dx - dz) * d, 0, 0);
    g.drawImage(h, -h.naturalWidth / 2, -h.naturalHeight / 2);
    g.restore();
  };
  if (tong > 0) {
    const dung = giamChuyenDong();
    for (let u = 0.8; u <= tong - 1; u += 0.9) {
      // Đường bo góc: lấy trung bình quanh điểm, vệt quay theo đoạn trước sau.
      const [a, b, c] = [tai(u - 0.4), tai(u), tai(u + 0.4)];
      const [truoc, sau] = [tai(u - 0.5), tai(u + 0.5)];
      const [p, q] = [tuTranh(...truoc), tuTranh(...sau)];
      const n = Math.hypot(q.x - p.x, q.z - p.z) || 1;
      const lech = (((u - time * 3) % 5) + 5) % 5; // sóng sáng chạy từ chân tới đích, 3 u mỗi giây, cách nhau 5 u
      const song = dung ? 0.56 : Math.max(0, 1 - Math.min(lech, 5 - lech));
      const nen = t.sang > 0 ? 0.85 : 0.55; // chạm ô nhiệm vụ thì rõ lên
      dat(vet, (a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (q.x - p.x) / n, (q.z - p.z) / n, nen + (1 - nen) * song);
    }
  }
  // Bốn góc ngàm ở đích, người bước vào thì mờ đi.
  const [x, y] = diem.at(-1);
  const gan = Math.max(0, Math.min(1, (Math.hypot(x - me.x, (y - me.y) * Math.SQRT2) / DON_VI - 0.3) / 0.75));
  if (gan > 0) dat(goc, x, y, 1, 0, gan * (giamChuyenDong() ? 0.85 : 0.85 + 0.15 * Math.sin((time * 2 * Math.PI) / 1.2)));
}

/** Bề rộng ô lời nhắc. Không có ô phím (màn chạm, GD-151) thì ô chỉ còn chữ. */
function rongNhac(g, chu) {
  g.font = phongCanvas(24, 'rat');
  return g.measureText(chu).width + (nhanPhim('E') === null ? 36 : 82);
}

/** Lời nhắc ngay trên đầu người: ô phím E (tay cầm: A) rồi tới việc. */
function nhacE(g, x, day, chu, giu) {
  g.font = phongCanvas(24, 'rat');
  const truoc = giu ? 'Giữ ' : '';
  const lui = g.measureText(truoc).width;
  const w = rongNhac(g, chu) + lui;
  const x0 = Math.max(8, Math.min(SCREEN_W - 8 - w, x - w / 2));
  const y0 = Math.max(8, day - 48);
  tam(g, x0, y0, w, 48, { ray: MAU_HUD.chu });
  const nut = nhanPhim('E');
  const le = (nut === null ? 18 : 62) + lui;
  if (giu) { g.textAlign = 'left'; g.fillStyle = MAU_HUD.chu; g.fillText(truoc, x0 + 18, y0 + 33); }
  if (nut !== null) {
    g.fillStyle = MAU_HUD.chu;
    g.fillRect(x0 + 18 + lui, y0 + 8, 32, 32);
    g.textAlign = 'center';
    g.fillStyle = MAU_HUD.lot;
    g.fillText(nut, x0 + 34 + lui, y0 + 33);
  }
  g.textAlign = 'left';
  g.fillStyle = MAU_HUD.chu;
  g.fillText(chu, x0 + le, y0 + 33);
}

/** Px màn cần đẩy cảnh để người nói (chân ở fx, fy) ra khỏi khung chữ đáy màn và chân dung. trai: chân dung bên trái. x sang phải, y lên trên. */
export function dichThoai(fx, fy, trai) {
  const x = fy <= 420 ? 0 : trai ? Math.max(0, 600 - fx) : Math.min(0, 1320 - fx);
  return { x, y: Math.max(0, fy - 730) };
}

// Đang thoại thì game đứng, nên khung hình nhích theo giờ thật, chỉ ở bước vẽ.
const nhich = { x: 0, y: 0, luc: 0 };
// GD-184: nói chuyện thì lại gần (5,7 còn 4,8, điện thoại 4,2 còn 3,6) và đưa hai người vào giữa, trong 0,9 giây.
const lai = { p: 0, giua: null };
/** Cỡ khung khi đã lại gần được p (0 tới 1) phần đường, từ cỡ co. */
export const coThoai = (p, co, cham) => co * (1 - p * p * (3 - 2 * p) * (1 - (cham ? 3.6 / 4.2 : 4.8 / 5.7)));

/** Chỉnh khung hình theo đoạn thoại, trả tỉ lệ px màn cho 1 px tranh sau khi chỉnh. */
function nhichThoai(ctx, me) {
  const ten = ctx.render.thoaiTen;
  const nay = performance.now();
  const dt = Math.min(0.1, Math.max(0, (nay - nhich.luc) / 1000));
  let q = null, cho = null, toiNoi = false;
  if (ten && !giamChuyenDong()) {
    const ma = `NPC-${ten.toUpperCase()}`;
    cho = NPC[ma] && viTriNPC(ctx, ma);
    toiNoi = ten === NHAN_VAT.find(([id]) => id === nhanVat())[1];
    q = cho ? (phongTai(...cho) === ctx.tram.phong ? { x: cho[0], y: cho[1] } : null) : toiNoi ? sangTranh(me) : null;
  }
  // Lượt lời của mình thì giữ khung đang ngắm vào người kia.
  if (q && cho) { const toi = sangTranh(me); lai.giua = { x: (q.x + toi.x) / 2, y: (q.y + toi.y) / 2 }; }
  lai.p = giamChuyenDong() ? 0 : Math.max(0, Math.min(1, lai.p + (q && lai.giua ? dt : -dt) / 0.9));
  if (!lai.p && !q) lai.giua = null;
  if (lai.p && lai.giua) {
    const e = lai.p * lai.p * (3 - 2 * lai.p);
    const c = sangTranh(cam);
    Object.assign(cam, tuTranh(c.x + (lai.giua.x - c.x) * e, c.y + (lai.giua.y - c.y) * e), { size: coThoai(lai.p, cam.size, mayManCham()) });
  }
  const s = CO_TRANH / cam.size;
  let dich = { x: 0, y: 0 };
  if (q) {
    const o = tuTranh(q.x, q.y);
    const p = cam.toScreen(o.x, o.z);
    dich = dichThoai(p.x, p.y, !NHAN_VAT.some(([, t]) => t === ten));
  }
  const a = Math.min(1, (nay - nhich.luc) / 125);
  Object.assign(nhich, { x: nhich.x + (dich.x - nhich.x) * a, y: nhich.y + (dich.y - nhich.y) * a, luc: nay });
  if (Math.abs(nhich.x) + Math.abs(nhich.y) >= 0.5) {
    const p = sangTranh(cam);
    Object.assign(cam, tuTranh(p.x - nhich.x / s, p.y + nhich.y / s));
  }
  return s;
}

/**
 * view.time như renderer.draw nhận. mo: mô hình của màn trạm (moTram), dùng mo.o để vẽ dấu và tên phòng.
 * sauCanh: gọi khi xong cảnh, trước chữ và dấu.
 */
export function drawTram(g, ctx, { time }, { mo = null, sauCanh = null, canh = () => [], anhSang = null, canhKhi = () => null } = {}) {
  const t = ctx.tram;
  const k = Math.max(0, Math.min(1, time / DT - ctx.tick));
  const me = { ...t, ...giua(t.cu, t, k) };
  Object.assign(cam, giua(t.camCu, t.cam, k), { size: t.camCu.size + (t.cam.size - t.camCu.size) * k });
  const s = nhichThoai(ctx, me);
  const goc = cam.toScreen(...Object.values(tuTranh(0, 0)));
  const tren = (x, y) => [goc.x + x * s, goc.y + y * s];

  g.save();
  // GD-146: cảnh nền luôn là Trung tâm, phòng nào đang mở thì chồng lên tại chỗ. Không đổi cảnh khi qua cửa.
  let cap = t.cua;
  // Đang thoại thì game đứng, cửa đang mờ dở sẽ đứng hình: cho xong luôn.
  if (cap && ctx.render.thoaiTen) cap = Object.fromEntries(Object.entries(cap).map(([ma, v]) => [ma, v && typeof v.a === 'number' ? { ...v, a: v.mo ? 1 : 0 } : v]));
  const maNay = maCanh(ctx.game, cap ? null : t.phong);
  if (doi.nay !== maNay) doi = { nay: maNay, truoc: doi.nay && time >= doi.luc && time - doi.luc < 3600 ? doi.nay : null, luc: time };
  const P0 = cam.proj();
  const chieu = (x, z) => [P0.X(x, z), P0.Y(x, z)];
  const dungYen = giamChuyenDong();
  const xep = (ma, a) => canh(ma).map((entry) => ({ entry, box: khungHinh(entry, P0), a: entry.room.lop === 'ngoai' ? 1 : a }));
  const laNen = (entry) => /nền$/.test(entry.name);
  let ds = cap ? xep(maNay, cap.HUB.a) : canh(maNay).map((entry) => ({ entry, box: khungHinh(entry, P0) }));
  // Phòng bên đang mở hay sắp mở, xa trước gần sau. Tranh ngoài vách của phòng đang đứng có nóc Trung tâm, dùng làm nóc khi Trung tâm đóng.
  const ben = cap ? Object.keys(PHONG).filter((id) => cap[id].a > 0 || cap.nap.includes(id)).sort((a, b) => sauXa(b) - sauXa(a)) : [];
  let nocHub = [];
  if (ben.length && ds.length) {
    nocCu = t.phong ?? nocCu;
    const [sau, truoc] = [[], []];
    for (const id of ben) {
      const ma = maCanh(ctx.game, id);
      let d = doiBen.get(id);
      // Vừa sửa xong phòng bên: tranh cũ mờ dần đi trên tranh mới, như phòng đang đứng.
      if (d?.nay !== ma) doiBen.set(id, (d = { nay: ma, truoc: d && time >= d.luc && time - d.luc < 3600 ? d.nay : null, luc: time }));
      const moBen = d.truoc && !dungYen && time >= d.luc ? Math.max(0, 1 - (time - d.luc) / MO) : 0;
      // Tường lửng phía nam là tấm phẳng nằm ngang đè lên Trung tâm, hiện nửa độ thì thành một vệt chữ nhật: cho vào muộn, rời sớm.
      const lay = (m, a) => canh(m).map((entry) => ({ entry, box: khungHinh(entry, P0), a: /\|(Vách nam|Trụ và vách nam)/.test(entry.name) ? a ** 3 : a, ben: id }));
      const cac = [...lay(ma, cap[id].a), ...(moBen ? lay(d.truoc, cap[id].a * moBen).filter((e) => e.entry.room.lop !== 'ngoai') : [])];
      if (id === nocCu) nocHub = cac.filter((e) => e.entry.room.lop === 'ngoai');
      if (cap.nap.includes(id)) for (const e of cac) if (e.entry.room.lop !== 'ngoai' || id === nocCu) e.entry.img; // chạm vào là bắt đầu giải nén, kho giữ lại khi còn đứng gần
      (oTruoc(id) ? truoc : sau).push(...cac.filter((e) => e.a > 0 && e.entry.room.lop !== 'ngoai'));
    }
    if (cap.nap.length) for (const d of ds) d.entry.img;
    ds = [...sau, ...ds, ...truoc];
  }
  /** Độ hiện của nơi ph (mã phòng, null là Trung tâm). */
  const hienO = (ph) => (cap ? cap[ph ?? 'HUB'].a : ph === t.phong ? 1 : 0);
  const duoc = dungYen ? new Set() : chonDong(ds, chieu(cam.x, cam.z), () => true);
  const [ox0, oy0] = chieu(cam.x, cam.z);
  const kz = cam.scale();
  const veLop = (cac) => {
    const g0 = g.globalAlpha;
    for (const { entry, box, a = 1 } of cac) {
      if (!(a > 0)) continue;
      g.globalAlpha = g0 * a;
      const r = giamNhapNhay() ? { ...entry.room, chop: null } : entry.room;
      if (!dangLuc(r, time, duoc.has(`${r.id}|${r.mon}`)).hien) continue;
      const [x, y, w, h] = [(box.x0 - ox0) * kz + SCREEN_W / 2, (box.y0 - oy0) * kz + SCREEN_H / 2, (box.x1 - box.x0) * kz, (box.y1 - box.y0) * kz];
      if (x >= SCREEN_W || y >= SCREEN_H || x + w <= 0 || y + h <= 0) continue;
      if (/^Màn .*nhiễu/.test(entry.name.split('|').pop()) && duoc.has(`${r.id}|${r.mon}`) && lechXe(r.chop, time, 0) !== null) {
        const lien = nong(entry.img); // cắt dải ngang nên cần cả tấm liền
        const [rong, cao] = [lien.width, lien.height / XE];
        for (let i = 0; i < XE; i++) g.drawImage(lien, 0, i * cao, rong, cao, x + lechXe(r.chop, time, i) * w, y + (i * h) / XE, w, h / XE);
      } else dan(g, entry.img, x, y, w, h);
    }
    g.globalAlpha = g0;
  };
  ds = ds.filter((d) => !/^KH02-.*\|(Cuộn ống|Bình khí|Hộp máy)/.test(d.entry.name)); // trạm bơm đứng đúng chỗ đó
  const lop = (...ten) => ds.filter((d) => ten.includes(d.entry.room.lop));
  // Vừa qua cửa: phòng cũ mờ dần đi trên phòng mới, đèn của nó cũng vậy.
  const conMo = doi.truoc && !dungYen ? Math.max(0, 1 - (time - doi.luc) / MO) : 0;
  // Liền mạch thì cảnh cũ chỉ còn phần trong Trung tâm: tranh ngoài của nó có nóc, sẽ trùm lên phòng đang mở.
  const cu = conMo ? canh(doi.truoc).filter((e) => !cap || e.room.lop !== 'ngoai').map((entry) => ({ entry, box: khungHinh(entry, P0), a: cap ? cap.HUB.a : 1 })) : [];
  const cong = () => {
    if (!mucDen()) return;
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = 1 - conMo;
    veLop(lop('sang'));
    g.globalAlpha = conMo;
    veLop(cu.filter((d) => d.entry.room.lop === 'sang'));
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
  };
  const tachLop = ds.length > 0;
  const noiSang = tachLop ? anhSang?.chon(cap ? Object.fromEntries([[maNay, cap.HUB.a], ...ben.map((id) => [maCanh(ctx.game, id), cap[id].a])]) : maNay, 'tram', time, { cam, cong: !!cap }) : null;
  g.fillStyle = tachLop ? '#191628' : MAU.nenTram; // vật cảnh: chỗ tranh phòng chưa phủ tới thì tối như ngoài vách
  g.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const nenTram = tachLop ? null : tranhNen(ctx.game); // ghép tranh cũ mất cả trăm ms, có cảnh tách lớp thì thôi
  if (nenTram) g.drawImage(nenTram, goc.x, goc.y, CO[0] * s, CO[1] * s);
  if (tachLop) {
    // Tranh phòng chưa phủ hết khung hình thì lót phần ngoài vách của Trung tâm ở dưới, cùng mốc tọa độ.
    if (t.phong && !cap) veLop(canh(maCanh(ctx.game, null)).filter((e) => e.room.lop === 'ngoai').map((entry) => ({ entry, box: khungHinh(entry, P0) })));
    // Trung tâm đóng: tranh ngoài của phòng bên lót dưới cùng, nóc Trung tâm của nó hiện qua đúng cái lỗ trong tranh ngoài Trung tâm.
    // Đậm gấp đôi phần đã đóng để giữa lúc mờ không lộ chỗ tối phía dưới.
    if (cap && cap.HUB.a < 1) {
      g.globalAlpha = Math.min(1, 2 * (1 - cap.HUB.a));
      veLop(nocHub);
      g.globalAlpha = 1;
    }
    veLop(lop('ngoai'));
    // Sàn phòng bên nằm trên nền Trung tâm, dưới đồ treo vách của Trung tâm.
    const san = lop('san');
    veLop(cap ? san.filter((d) => !d.ben && laNen(d.entry)) : san);
    if (cap) {
      veLop(san.filter((d) => d.ben));
      veLop(san.filter((d) => !d.ben && !laNen(d.entry)));
    }
    const nenNgoai = [...lop('ngoai', 'san').map((d) => d.box), ...canh(maCanh(ctx.game, null)).filter((e) => e.room.lop === 'ngoai').map((e) => khungHinh(e, P0))];
    if (nenNgoai.length) tanMep(g, (Math.min(...nenNgoai.map((b) => b.x0)) - ox0) * kz + SCREEN_W / 2, (Math.max(...nenNgoai.map((b) => b.x1)) - ox0) * kz + SCREEN_W / 2);
    anhSang?.bong(cam, noiSang, [...lop('L1').filter((d) => (d.a ?? 1) > 0.5 && d.entry.room.foot && !/^(Vách|Trụ|Ống vòng|Holo)/.test(d.entry.name.split('|').pop())).map((d) => vatCua(d.entry.room.foot, d.entry.room.h)), { ...vatTron(me.x, me.z, 0.2, 1), nguoi: true, khoa: 'player', hinh: ctx.render.bongHinh ? bongNguoi(hinhNguoi(ctx), cam, me) : null }, ...Object.keys(NPC).map((ma) => choNPC(ctx.game, ma)).filter((c) => c && hienO(phongTai(...c)) > 0.5).map((c) => { const q = tuTranh(...c); return vatTron(q.x, q.z, 0.2, 1); })], time);
  }
  const dich = cap ? mo?.o.find((o) => o.mucTieu && PHONG[o.id]) : null;
  if (dich && t.vet?.id === dich.id && t.prompt?.id !== dich.id && !(t.oBom && ctx.game.oxy != null)) veVet(g, t, tren, s, time);

  // Người đứng xa vẽ trước. Sau mỗi người vẽ lại các mảnh nằm trước người đó.
  // GD-208: đang chạy cảnh ra vào thì người đứng ở vạch tròn dưới nắp trần, bay lên hay hạ xuống.
  const khi = ctx.chuyenCanh?.khi();
  const khiHinh = (ten) => canhKhi(ten);
  const ai = khi ? { ...me, ...SAN_KHI, vx: 0, vz: 0, faceX: -Math.SQRT1_2, faceZ: -Math.SQRT1_2 } : me; // đứng thẳng, hướng cố định cho thấy đầu
  const veMe = () => veNguoi(ctx, g, cam, ai, time, { bo: khi?.bo ?? 'tram', dung: true }) || cylinder(g, cam, ai.x, ai.z, 0.3, 1, MAU.chu);
  const nguoi = [{ toi: true, p: sangTranh(ai), ve: () => (khi ? veTrongNap(g, cam, khi, khiHinh, veMe) : veMe()) }];
  const dong = dangDong(ctx);
  const coMat = Object.keys(NPC).map((ma) => ({ ma, cho: viTriNPC(ctx, ma, dong) }))
    .filter(({ cho }) => cho && !(tachLop && !hienO(phongTai(...cho)))); // phòng đóng chỉ thấy nóc
  for (const { ma, cho } of coMat) {
    const a = tachLop ? hienO(phongTai(...cho)) : 1;
    nguoi.push({ p: { x: cho[0], y: cho[1] }, bong: dong.has(ma), ghe: dong.has(ma) ? gheDangNgoi(ctx, ma) : null, ve() { g.save(); g.globalAlpha *= a; this.hinh = dong.has(ma) ? veNPC3D(ctx, g, cam, ma, me, performance.now() / 1000) : veNPC(g, ctx, ma, cho, { me, time, tren, s }); g.restore(); } });
  }
  // Ingrid rời Xưởng đi tay không, cờ lê tựa lại cạnh chỗ làm (GD-182).
  const coLe = dong.has('NPC-INGRID') && ctx.game.rooms.KH05 && choNPC(ctx.game, 'NPC-INGRID') && (!tachLop || hienO(phongTai(...NPC['NPC-INGRID'].cho))) && ctx.render.nhanVat?.doNPC?.('ingrid');
  if (coLe) {
    const [x, y] = [NPC['NPC-INGRID'].cho[0] - 30, NPC['NPC-INGRID'].cho[1] - 12];
    nguoi.push({ vat: true, p: { x, y }, ve() {
      const cao = 0.8 * 0.75 * PX_U * cam.scale(); // 0,8 u, dựng đứng nhìn từ góc 45
      const [fx, fy] = tren(x, y);
      g.save();
      g.translate(fx, fy);
      g.rotate(-0.24);
      g.shadowColor = VIEN;
      g.shadowBlur = 2;
      g.drawImage(coLe, -cao * coLe.width / coLe.height / 2, -cao, cao * coLe.width / coLe.height, cao);
      g.restore();
    } });
  }
  if (!tachLop || hienO('cuakhi')) {
    const p = sangTranh({ x: CHAN_BOM[0], z: CHAN_BOM[1] });
    nguoi.push({ vat: true, p: sangTranh({ x: (CHAN_BOM[0] + CHAN_BOM[2]) / 2, z: (CHAN_BOM[1] + CHAN_BOM[3]) / 2 }), ve() {
      bongBom(g, (x, z) => { const q = sangTranh({ x, z }); return tren(q.x, q.y); });
      veBom(g, tren(p.x, p.y), (PX_U_TRANH * s) / 216, oxyPhan(ctx), time);
    } });
  }
  nguoi.sort((a, b) => a.p.y - b.p.y);
  if (khi) veAnhCam(g, cam, khi, khiHinh);
  const mon = lop('L1');
  let daVe = new Set();
  const duoi = (foot, [x, z]) => Math.min(...foot.map((q) => q[0])) < x && x < Math.max(...foot.map((q) => q[0])) && Math.min(...foot.map((q) => q[1])) < z && z < Math.max(...foot.map((q) => q[1])); // ghế người đang ngồi không che họ
  const che = (d, m) => { const q = tuTranh(m.p.x, m.p.y), p = chieu(q.x, q.z); return !!d.entry.room.foot && !(m.ghe && duoi(d.entry.room.foot, m.ghe)) && cheNguoi(chanMon(d, chieu, p), chieu, p); };
  for (const [i, n] of nguoi.entries()) {
    // Món nằm sau người thì vẽ trước người, món nằm trước thì để lại cho lượt sau.
    const [a, b] = [n.p.x, n.p.y];
    const q = tuTranh(a, b);
    const treo = (d) => !!cap && /Ống vòng/.test(d.entry.name); // khung cáp treo trên cửa: người luôn vẽ đè lên, không hiện mờ xuyên qua
    const sau = mon.filter((d) => !daVe.has(d) && (treo(d) || !(VACH_XEO.test(d.entry.name) ? nguoi.slice(i).some((m) => che(d, m)) : che(d, n))));
    // Vách xéo: còn ai đứng sau nó thì chưa vẽ, không thì người đứng xa làm nó vẽ sớm và người gần đè lên.
    veLop(sau);
    daVe = new Set([...daVe, ...sau]);
    // Đứng sát bàn máy thì tranh của bàn đè mất bóng trên sàn: tô thêm bóng ngay dưới chân người chơi.
    if (n.toi || n.bong) {
      const c = cam.toScreen(q.x, q.z);
      const r = 0.3 * PX_U * cam.scale();
      const nen = g.createRadialGradient(0, 0, 0, 0, 0, r);
      nen.addColorStop(0, 'rgba(8,8,30,0.5)'); // vật cảnh
      nen.addColorStop(0.6, 'rgba(8,8,30,0.35)'); // vật cảnh
      nen.addColorStop(1, 'rgba(8,8,30,0)'); // vật cảnh
      g.save();
      g.translate(c.x, c.y);
      g.scale(1, cam.proj().squash);
      g.fillStyle = nen;
      g.fillRect(-r, -r, r * 2, r * 2);
      g.restore();
    }
    if (noiSang) anhSang.chep(cam, noiSang, () => n.ve(), n.toi ? me : null, time); else n.ve();
  }

  const truoc = mon.filter((d) => !daVe.has(d) && (d.a ?? 1) > 0);
  const khoet = (d) => {
    const { name, room } = d.entry;
    const n = nguoi.find((v) => {
      if (v.vat) return false;
      const q = tuTranh(v.p.x, v.p.y), [x, y] = tren(v.p.x, v.p.y), ngang = (x - SCREEN_W / 2) / kz + ox0, cao = (y - CAO * s / 2 - SCREEN_H / 2) / kz + oy0;
      return room.foot && cheNguoi(room.foot, chieu, chieu(q.x, q.z)) && ngang > d.box.x0 && ngang < d.box.x1 && cao > d.box.y0 && cao < d.box.y1;
    });
    const st = doMo.get(name) ?? { a: 0, tam: null, luc: time };
    const dt = Math.max(0, Math.min(0.1, time - st.luc));
    st.a = n ? Math.min(1, st.a + dt / 0.15) : Math.max(0, st.a - dt / 0.25);
    st.luc = time;
    if (n) { const [x, y] = tren(n.p.x, n.p.y); st.tam = [x, y - CAO * s / 2]; }
    doMo.set(name, st);
    if (!st.a || !globalThis.document) { veLop([d]); return; }
    // Chép nền, vẽ vật đủ, rồi đắp nền lại qua mặt nạ tan dần ở mép.
    const [rx, ry] = [LO.rx * kz, LO.ry * kz], [x0, y0] = [st.tam[0] - rx, st.tam[1] - ry];
    const tl = g.canvas.width / SCREEN_W, [W, H] = [Math.ceil(rx * 2 * tl), Math.ceil(ry * 2 * tl)];
    nenLo ??= document.createElement('canvas').getContext('2d');
    if (nenLo.canvas.width < W || nenLo.canvas.height < H) { nenLo.canvas.width = Math.max(W, nenLo.canvas.width); nenLo.canvas.height = Math.max(H, nenLo.canvas.height); }
    nenLo.globalCompositeOperation = 'source-over';
    nenLo.clearRect(0, 0, nenLo.canvas.width, nenLo.canvas.height);
    nenLo.drawImage(g.canvas, x0 * tl, y0 * tl, W, H, 0, 0, W, H);
    nenLo.globalCompositeOperation = 'destination-in';
    nenLo.save();
    nenLo.scale(W / 2, H / 2);
    const mat = nenLo.createRadialGradient(1, 1, 0, 1, 1, 1);
    for (const [cho, muc] of [[0, 1], [1 - LO.tan / LO.rx, 1], [1 - LO.tan / LO.rx / 2, 0.5], [1, 0]]) mat.addColorStop(cho, `rgba(0,0,0,${((1 - LO.con) * st.a * muc).toFixed(3)})`); // vật cảnh
    nenLo.fillStyle = mat;
    nenLo.fillRect(0, 0, 2, 2);
    nenLo.restore();
    veLop([d]);
    g.drawImage(nenLo.canvas, 0, 0, W, H, x0, y0, rx * 2, ry * 2);
  };
  for (const d of truoc) if (cap && KHOET.test(d.entry.name)) khoet(d); else veLop([d]);
  // Máy che ngực người thì vẽ người mờ đè lên, để không mất dấu.
  const nguc = chieu(me.x, me.z);
  nguc[1] -= 60;
  const biChe = truoc.some(({ entry, box, a = 1 }) => !(cap && KHOET.test(entry.name)) && a > 0.5 && nguc[0] > box.x0 && nguc[0] < box.x1 && nguc[1] > box.y0 && nguc[1] < box.y1);
  if (biChe && !khi) veNguoi(ctx, g, cam, me, time, { bo: 'tram', dung: true, alpha: 0.45 });
  if (tachLop) veLop(lop('L0'));
  if (conMo) {
    g.globalAlpha = conMo;
    if (cu.length) for (const ten of ['ngoai', 'san', 'L1']) veLop(cu.filter((d) => d.entry.room.lop === ten));
    else if (nenTram) g.drawImage(nenTram, goc.x, goc.y, CO[0] * s, CO[1] * s);
    g.globalAlpha = 1;
    nguoi.find((n) => n.toi)?.ve(); // người không mờ theo phòng cũ
  }
  if (tachLop) {
    anhSang?.phu(cam, noiSang, { phong: (id) => { const kh = id.split('-')[0]; return nocPhong(kh, kh).dinh; }, phat: lop('sang') }, time);
    // shortcut: đèn của đồ đứng trước Ingrid, Linh bị hụt đúng trong bóng người đó, khi nào thấy lỗ thì trừ hình món đó khỏi mặt nạ.
    giuNguoi(ctx, g, cong, biChe, nguoi.map((n) => n.hinh));
  }
  const sp = ctx.render.sangPhong;
  if (sp) veSangPhong(g, cam, sp, time - sp.luc, giamChuyenDong()); // khoang vừa sửa xong
  sauCanh?.();

  const [cx, cy] = tren(sangTranh(me).x, sangTranh(me).y);
  const dinh = cy - (CAO + 14) * s; // đáy lời nhắc, ngay trên đầu
  const nhun = giamChuyenDong() ? 0 : 6 * Math.sin(time * 5);
  bang = [];
  // Chỗ thẻ ở cửa phải tránh: người (chừa 20 px trên đỉnh đầu) và lời nhắc E đang hiện.
  const than = { x0: cx - 0.3 * CAO * s, x1: cx + 0.3 * CAO * s, y0: cy - CAO * s - 24, y1: cy + 4 };
  let nhac = null; // điểm đặt lời nhắc: giữa, đáy
  if (mo && t.prompt) {
    // Nói chuyện thì ô nhắc nổi trên đầu người kia, không che mặt họ.
    const cho = NPC[t.prompt.id] && viTriNPC(ctx, t.prompt.id);
    if (cho) { const [x, y] = tren(...cho); nhac = [x, y - (CAO + 18) * s]; } else nhac = [cx, dinh];
    const nua = rongNhac(g, t.prompt.chu) / 2;
    Object.assign(than, { x0: Math.min(than.x0, nhac[0] - nua), x1: Math.max(than.x1, nhac[0] + nua), y0: Math.min(than.y0, nhac[1] - 56) });
  }
  const giuaThe = () => (bang.at(-1).x0 + bang.at(-1).x1) / 2;
  // Bảng tên phòng đích treo ở cửa của chính nó (GD-206). Không còn mũi tên và chữ "Tới:", chỉ đường là việc của vệt trên sàn.
  const cuaDan = dich && t.phong !== dich.id ? dich.id : null;
  // Bảng tên phòng bên kia ngay trên cửa. Đang có lời nhắc E thì ẩn cho khỏi chồng chữ.
  const benKia = !cap?.ten || t.prompt || cap.ten === cuaDan ? null : t.phong === cap.ten ? 'HUB' : t.phong ? null : cap.ten;
  // Thẻ ở cửa nằm trên đầu người đang đứng ở cửa, không đè lên họ.
  const oCua = (id) => { const p = sangTranh(t.diemCua[id]); const [x, y] = tren(p.x, p.y); return [x, y - (CAO + 14) * s - 24]; };
  const DAU_PHONG = { hong: ['tram-hong', '✕'], duoc: ['tram-sua-duoc', '✓'], khoa: ['tram-khoa', '■'] };
  for (const o of mo?.o ?? []) {
    const P = PHONG[o.id];
    if (!P) continue;
    const [trong, tro, quaCua] = [t.phong === o.id, t.tro === o.id, benKia === o.id];
    const mot = (cap?.[o.id].a ?? 0) > 0.5; // phòng đã mở nóc: không viền nóc, không huy hiệu trên nóc
    const chiNoc = o.mucTieu && !cap; // liền mạch thì mục tiêu chỉ ở cửa, không chỉ thêm trên nóc
    if ((tro || chiNoc) && !trong && !mot) {
      const noc = tachLop && nocPhong(P.kh, t.phong ? PHONG[t.phong].kh : 'HUB');
      const vong = noc && noc.dinh.map(([x, z]) => { const p = cam.toScreen(x, z, noc.h); return [(p.x - goc.x) / s, (p.y - goc.y) / s]; });
      g.save();
      g.translate(goc.x, goc.y);
      g.scale(s, s);
      duongVong(g, vong || VONG[P.kh]);
      g.strokeStyle = MAU.chu;
      g.lineWidth = 4 / s;
      if (!tro) g.setLineDash([16 / s, 10 / s]);
      g.stroke();
      g.restore();
    }
    if (o.dau && !trong && !mot) dau(g, DAU_PHONG[o.dau][0], ...tren(...HUY_HIEU[P.kh]), 48, DAU_PHONG[o.dau][1]);
    let [bx, by] = quaCua ? oCua(o.id) : tren(...P.bang);
    // Phòng mục tiêu ở ngoài khung thì bảng tên và mũi tên nằm ở mép màn phía đó.
    if (chiNoc && !trong) { bx = Math.max(200, Math.min(SCREEN_W - 200, bx)); by = Math.min(SCREEN_H - 140, by); }
    // Bảng tên đè lên người hay lời nhắc thì đưa lên trên lời nhắc, trên đó là HUD thì đưa xuống dưới chân.
    by = Math.max(HUD.duoiNut + 20, by);
    if (quaCua && Math.abs(bx - cx) < 240 && by > dinh - 76 && by < cy + 20) by = dinh - 76 < HUD.duoiNut + 20 ? cy + 44 : dinh - 76;
    // GD-182: đã vào phòng thì không treo tên phòng đó nữa, bảng che đầu người làm việc trong phòng.
    if (!trong && (tro || chiNoc || quaCua)) {
      const them = o.dau === 'duoc' ? 'Sửa được' : o.dau && tro ? o.ghiChu : null; // phòng chạy rồi thì chỉ còn tên
      by = theChu(g, bx, by, [o.ten, them].filter(Boolean), chiNoc && !trong ? MUI : 0, quaCua ? than : null);
      bang.at(-1).id = o.id;
      // Phòng hỏng: thêm dấu hỏng đang dùng trên bảng tên ở cửa.
      if (quaCua && o.dau) dau(g, DAU_PHONG[o.dau][0], giuaThe(), by - 46, 40, DAU_PHONG[o.dau][1]);
    }
    if (!o.mucTieu || cap || t.prompt?.id === o.id) continue; // cửa liền mạch thì dấu vẽ một lần ở chỗ E, sau vòng này
    const [mx, my] = trong ? tren(...P.e) : [bx, by];
    dau(g, 'tram-muc-tieu', mx, my - (trong ? 40 : 56) + nhun, 56, '▼');
  }

  if (benKia === 'HUB') theChu(g, ...oCua(t.phong), ['Trung tâm'], 0, than);
  if (cuaDan && t.prompt?.id !== dich.id) {
    // Ngoài khung thì ghim mép màn về phía cửa đó.
    let [bx, by] = oCua(cuaDan);
    bx = Math.max(200, Math.min(SCREEN_W - 200, bx));
    by = Math.max(HUD.duoiNut + 20, Math.min(SCREEN_H - 140, by));
    theChu(g, bx, by, [dich.ten], 0, than);
    bang.at(-1).id = dich.id;
  }

  if (nhac && !khi) nhacE(g, ...nhac, t.prompt.chu, t.prompt.giu);
  if (ctx.render) ctx.render.tramBang = bang.filter((b) => b.id); // index.mjs đọc để bấm
  g.restore();
  if (khi) veSangNap(g, cam, khi, khiHinh);
}
