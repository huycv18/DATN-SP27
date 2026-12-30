// Đi lại trong Station Ember (briefs/dot27-di-trong-tram.md, ux-tung-man.md U1.3).
// Trạm có mặt phẳng XZ riêng, gốc ở điểm GOC của tranh. Tranh vẽ đúng phép chiếu 45, 45 của game, 55 px cho 1 u (DECISIONS.md 2026-12-25).
import { createCamera, createFollow, SCREEN_W, SCREEN_H, RONG_CHUAN, le, soCham } from '../core/camera.mjs';
import { param } from '../core/params.mjs';
import { so } from '../trade/menu.mjs';
import { KHOANG, bomOxy, ghiLuu, khoaMoc, vaoCangTam } from '../game/index.mjs';
import { giamChuyenDong, mayManCham } from '../data/cai-dat.mjs';
import { O, NX, NY, CO, GOC, SAN_HONG, SAN_DA_SUA, VONG, VAT } from './du-lieu.mjs';
import { mucTieu } from '../game/muc-tieu.mjs';
import { dangDong, viTriNPC, buocNPC, noiChuyen } from './npc.mjs';

export const PX_U_TRANH = 55;
export const CO_TRANH = SCREEN_H / 2 / PX_U_TRANH; // cỡ khung mà 1 px tranh bằng 1 px màn
const TAM = 83 / PX_U_TRANH; // u, đứng cách chỗ E chừng này (83 px tranh, U1.3) thì hiện lời nhắc
const CHUA_HUD = 100; // px màn: khung được lên quá mép trên của tranh chừng này, để phòng trên cùng không nằm dưới HUD
const tranh = createCamera({ size: CO_TRANH });
const [LX, LY] = [GOC[0] - RONG_CHUAN / 2, GOC[1] - SCREEN_H / 2]; // px tranh, gốc theo khung 16:9
export const sangTranh = (p) => { const s = tranh.toScreen(p.x, p.z); return { x: s.x - le() + LX, y: s.y + LY }; };
export const tuTranh = (x, y) => tranh.toWorld(x - LX + le(), y - LY);
// U1.3 ghi điểm theo tranh 1920 x 1080 có gốc ở giữa. Tranh nới mép thì điểm dời theo gốc.
const diem = (x, y) => [x + LX, y + LY];

// Khóa là mã phòng của moPhong. e: chỗ E, bang: chỗ bảng tên, px tranh, theo U1.3.
export const PHONG = {
  ngu: { kh: 'KH01', e: diem(335, 450), bang: diem(346, 262), chu: 'Ngủ' },
  KH05: { kh: 'KH05', e: diem(506, 326), bang: diem(540, 132), chu: 'Chế và nâng cấp', sua: 'Sửa Xưởng' },
  cuakhi: { kh: 'KH02', e: diem(1020, 260), bang: diem(985, 156), chu: 'Chuẩn bị ra ngoài' },
  kho: { kh: 'KH03', e: diem(1180, 390), bang: diem(1135, 276), chu: 'Mở Kho' },
  KH06: { kh: 'KH06', e: diem(1200, 665), bang: diem(1165, 610), chu: 'Mua hàng', sua: 'Sửa Liên lạc' },
  KH04: { kh: 'KH04', e: diem(965, 870), bang: diem(955, 700), sua: 'Sửa Khoang hãm xoay' },
  ENG1: { kh: 'KH13', e: diem(450, 830), bang: diem(455, 664), sua: 'Sửa Động cơ' },
  KH07: { kh: 'KH07', e: diem(1190, 555), bang: diem(1540, 390), chu: 'Vào cảng', sua: 'Sửa Cảng' },
};
// GD-136: mới cứu về thì đứng cạnh buồng của mình ở KH01, khoang kh sửa xong thì về khoang. Chỗ ở KH01 là PROPOSED, chỗ ở khoang theo ảnh duyệt ART-83.
// lat: ở khoang thì mặc định quay về phía phải.
const oDat = (x, z) => { const p = sangTranh({ x, z }); return [p.x, p.y]; };
// Trạm bơm Oxy (GD-211), Art đề xuất: chân x0, z0, x1, z1 (u), thay Cuộn ống, Bình khí, Hộp máy của KH02. Người đứng bên trái.
export const CHAN_BOM = [3.5, 2.1, 5.4, 2.7];
export const BOM = oDat(3.6, 3.2); // Art đề xuất (3; 2,9) nhưng chỗ đó là vách, không đi tới được
export const NPC = {
  'NPC-INGRID': { moc: 'C1.4', kh: 'KH05', lat: true, buong: diem(384, 486), cho: oDat(-1.21, 9.45) },
  'NPC-LINH': { moc: 'C1.6', kh: 'KH06', buong: diem(462, 456), cho: oDat(-0.7, -6.35) },
};
const MA = Object.keys(PHONG);

/** Phòng đang chạy. Buồng ngủ đông chỉ đổi tranh khi đã cứu cả hai người, như khoangDaSua ở tools/tram.mjs. */
export const chay = (g, id) => (id === 'ngu' || id === 'kho' || id === 'cuakhi' ? true : !!g.rooms[id]);
export const tranhDaSua = (g, id) => (id === 'ngu' ? !!(g.milestones['C1.4'] && g.milestones['C1.6']) : chay(g, id));
/** Trung tâm chưa có việc sửa riêng: sáng đèn từ lúc Xưởng chạy lại. Chờ GDM chốt mốc. */
export const hubDaSua = (g) => tranhDaSua(g, 'KH05');
/** Cảnh tách lớp của chỗ người đang đứng, ví dụ HUB-da-sua. Ngoài mọi vòng tường thì là Trung tâm. */
export const maCanh = (g, phong) => (phong ? `${PHONG[phong].kh}-${tranhDaSua(g, phong) ? 'da-sua' : 'hong'}` : `HUB-${hubDaSua(g) ? 'da-sua' : 'hong'}`);
export const khoaTranh = (g) => MA.filter((id) => tranhDaSua(g, id)).join();

const trongVong = (vong, x, y) => {
  let trong = false;
  for (let i = 0, j = vong.length - 1; i < vong.length; j = i++) {
    const [[ax, ay], [bx, by]] = [vong[i], vong[j]];
    if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) trong = !trong;
  }
  return trong;
};
export const phongTai = (x, y) => MA.find((id) => trongVong(VONG[PHONG[id].kh], x, y)) ?? null;

// ---- Sàn ----
const moSan = (dong) => {
  const o = new Uint8Array(NX * NY);
  for (const [y, ...r] of dong) for (let i = 0; i < r.length; i += 2) o.fill(1, y * NX + r[i], y * NX + r[i + 1]);
  return o;
};
const [HONG, DA_SUA] = [moSan(SAN_HONG), moSan(SAN_DA_SUA)];
const tamO = (i) => [((i % NX) + 0.5) * O, (Math.floor(i / NX) + 0.5) * O];

// Chỉ giữ phần sàn nối liền với cửa khí: máy có thể cắt ra góc kẹt không lối ra.
function boGocKet(o) {
  const [x, y] = ganNhat(o, ...PHONG.cuakhi.e);
  const cho = [Math.floor(y / O) * NX + Math.floor(x / O)];
  const ra = new Uint8Array(o.length);
  ra[cho[0]] = 1;
  for (let k = 0; k < cho.length; k++) for (const j of [cho[k] - 1, cho[k] + 1, cho[k] - NX, cho[k] + NX]) if (o[j] && !ra[j]) { ra[j] = 1; cho.push(j); }
  return ra;
}
const HO = 0.15; // u, chừa quanh máy cho thân người
const CHAN_NPC = 0.45; // u, vùng chặn tròn quanh Ingrid và Linh ở mọi chỗ đứng (GD-136)
// Đoạn vách xéo ở cửa Xưởng: tranh KH05 vẽ nó nhưng chân mảnh và mặt nạ sàn không có, ai cũng đi xuyên. [x0, z0, x1, z1], u.
export const VACH_CUA = [-2.45, 4.9, -2.1, 6.35];
/** Bản sàn có thêm vùng chặn tròn r u quanh một người, để NPC vòng tránh (GD-182). */
export function chanQuanh(san, c, r) {
  const ra = san.slice(), p = sangTranh(c), o = Math.ceil((r * PX_U_TRANH) / O);
  const [ix, iy] = [Math.floor(p.x / O), Math.floor(p.y / O)];
  for (let y = Math.max(0, iy - o); y <= Math.min(NY - 1, iy + o); y++) {
    for (let x = Math.max(0, ix - o); x <= Math.min(NX - 1, ix + o); x++) {
      const q = tuTranh(...tamO(y * NX + x));
      if (Math.hypot(q.x - c.x, q.z - c.z) < r) ra[y * NX + x] = 0;
    }
  }
  return ra;
}
/** Sàn theo trạng thái từng phòng: phòng nào xong thì lấy bản đã sửa trong vòng tường của phòng đó. */
export function taoSan(g, dong = new Set()) { // dong: NPC đang đi lại (GD-182), không chặn đường
  const o = HONG.slice();
  for (let i = 0; i < o.length; i++) {
    if (HONG[i] === DA_SUA[i]) continue;
    const id = phongTai(...tamO(i));
    if (id && tranhDaSua(g, id)) o[i] = DA_SUA[i];
  }
  const vat = [VACH_CUA, ...(VAT.HUB ?? []), ...MA.filter((id) => tranhDaSua(g, id)).flatMap((id) => (id === 'cuakhi' ? [CHAN_BOM] : VAT[PHONG[id].kh] ?? []))];
  const nguoi = Object.keys(NPC).filter((ma) => !dong.has(ma)).map((ma) => choNPC(g, ma)).filter(Boolean);
  if (vat.length || nguoi.length) {
    for (let i = 0; i < o.length; i++) {
      if (!o[i]) continue;
      const p = tuTranh(...tamO(i));
      if (vat.some(([x0, z0, x1, z1]) => p.x > x0 - HO && p.x < x1 + HO && p.z > z0 - HO && p.z < z1 + HO) || nguoi.some((c) => xa(...c, ...tamO(i)) < CHAN_NPC)) o[i] = 0;
    }
    return boGocKet(o);
  }
  return o;
}
export const diDuoc = (san, x, y) => x >= 0 && y >= 0 && x < NX * O && y < NY * O && san[Math.floor(y / O) * NX + Math.floor(x / O)] === 1;

const xa = (ax, ay, bx, by) => Math.hypot(ax - bx, (ay - by) * Math.SQRT2) / (SCREEN_H / 2 / CO_TRANH); // u trên sàn giữa hai điểm của tranh
function ganNhat(san, x, y) { // so bình phương, cùng thứ tự với xa(): quét vạn ô mỗi lần nên không gọi hypot, không tạo mảng
  let tot = -1;
  let d = Infinity;
  for (let i = 0; i < san.length; i++) {
    if (!san[i]) continue;
    const dx = ((i % NX) + 0.5) * O - x, dy = (Math.floor(i / NX) + 0.5) * O - y;
    const v = dx * dx + 2 * dy * dy;
    if (v < d) { d = v; tot = i; }
  }
  return tot < 0 ? null : tamO(tot);
}

/** Đường ngắn nhất từ a tới b, px tranh, đã kéo thẳng qua chỗ trống. Không tới được thì null. */
export function timDuong(san, a, b) {
  const oCua = ([x, y]) => Math.floor(y / O) * NX + Math.floor(x / O);
  const [dau, dich] = [oCua(a), oCua(b)];
  const gia = new Int32Array(san.length).fill(1 << 30);
  const truoc = new Int32Array(san.length).fill(-1);
  const thung = [[dau]]; // chỉ số là giá: ngang 10, dọc 14, chéo 17, vì chiều dọc của tranh bị ép còn 0,707
  gia[dau] = 0;
  for (let v = 0; v < thung.length && gia[dich] > v; v++) {
    for (const i of thung[v] ?? []) {
      if (gia[i] !== v) continue;
      for (const [d, them] of [[-1, 10], [1, 10], [-NX, 14], [NX, 14], [-NX - 1, 17], [-NX + 1, 17], [NX - 1, 17], [NX + 1, 17]]) {
        const j = i + d;
        if (!san[j] || gia[j] <= v + them) continue;
        if (them === 17 && !(san[i + Math.sign(d) * NX] && san[j - Math.sign(d) * NX])) continue; // không cắt góc
        gia[j] = v + them;
        truoc[j] = i;
        (thung[v + them] ??= []).push(j);
      }
    }
  }
  if (gia[dich] === 1 << 30) return null;
  const o = [b];
  for (let i = truoc[dich]; i >= 0 && i !== dau; i = truoc[i]) o.push(tamO(i));
  o.push(a);
  o.reverse();
  const ra = [];
  for (let i = 0; i < o.length - 1;) {
    let k = o.length - 1;
    while (k > i + 1 && !thong(san, o[i], o[k])) k--;
    ra.push(o[k]);
    i = k;
  }
  return ra;
}

/** Đi thẳng được từ a tới b, tức giữa hai điểm không có vách. Chừa 1 px mỗi bên để giữa hai lần xét không lẹm góc. */
function thong(san, [ax, ay], [bx, by]) {
  const n = Math.ceil(Math.hypot(bx - ax, by - ay));
  for (let i = 1; i < n; i++) {
    const [x, y] = [ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n];
    if (![[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([u, v]) => diDuoc(san, x + u, y + v))) return false;
  }
  return true;
}

// ---- Người ----
/** Đà đi bộ (GD-119): vận tốc của p tới dần vận tốc muốn đi. Dùng chung cho trạm và Cảng. */
export function daBo(ctx, p, muonX, muonZ, dt) {
  const [dx, dz] = [muonX - (p.vx ?? 0), muonZ - (p.vz ?? 0)];
  const d = Math.hypot(dx, dz);
  const buoc = so(ctx, 'StationMovement', Math.hypot(muonX, muonZ) > 1e-6 ? 'Acceleration' : 'Deceleration') * dt;
  const k = d <= buoc ? 1 : buoc / d;
  p.vx = (p.vx ?? 0) + dx * k;
  p.vz = (p.vz ?? 0) + dz * k;
}
/** Hai nhịp (GD-161): mặc định đi bộ, chạy khi giữ Shift, RB hay bật nút Chạy (input.runHeld). Trả tốc độ muốn đi. */
export function nhipDi(ctx, t, dt) {
  const s = (f) => so(ctx, 'StationMovement', f);
  t.nhip = Math.max(0, Math.min(1, (t.nhip ?? 0) + (ctx.input.runHeld ? dt : -dt) / s('JogBlendSeconds'))); // 0 đi, 1 chạy
  return s('WalkSpeed') + (s('MoveSpeed') - s('WalkSpeed')) * t.nhip * t.nhip * (3 - 2 * t.nhip);
}
/** Thân xoay dần về hướng (x, z). nhinX, nhinZ giữ hướng muốn nhìn cho đầu quay trước. */
export function xoayBo(ctx, p, x, z, dt) {
  const dai = Math.hypot(x, z);
  if (dai < 1e-6) return;
  Object.assign(p, { nhinX: x / dai, nhinZ: z / dai });
  const cu = Math.atan2(p.faceZ, p.faceX);
  const lech = Math.atan2(z, x) - cu;
  const gan = Math.atan2(Math.sin(lech), Math.cos(lech));
  const toi = (so(ctx, 'StationMovement', 'TurnSpeed') * Math.PI * dt) / 180;
  const goc = cu + Math.max(-toi, Math.min(toi, gan));
  Object.assign(p, { faceX: Math.cos(goc), faceZ: Math.sin(goc) });
}

const dat = (t, [x, y]) => { Object.assign(t, tuTranh(x, y), { vx: 0, vz: 0, da: { vx: 0, vz: 0 }, duong: [], dich: null }); t.cu = { x: t.x, z: t.z }; };

/** Cỡ khung ở chỗ đang đứng: phòng nhỏ thì lại gần, Trung tâm và Cảng giữ khung khi bay. */
// GD-146: cả trạm liền một khối. Phòng mở đóng nóc tại chỗ, không đổi cảnh, cùng một cỡ camera.
// Công tắc StationMovement.DoorInPlace. 0: trạm chạy như bản 131.
const taiCho = (ctx) => so(ctx, 'StationMovement', 'DoorInPlace') === 1;
export const coKhung = (ctx, phong) => soCham(ctx, 'StationSize') ?? (phong && phong !== 'KH07' && !taiCho(ctx) ? so(ctx, 'StationMovement', 'RoomCameraSize') : param(ctx, 'Camera.Size', 5.7));

/** Điểm cửa (u): chỗ đường đi từ Trung tâm tới chỗ E của phòng cắt vòng tường. */
export function diemCua(san, phong) {
  const tu = sangTranh({ x: -3, z: 2 }); // một chỗ giữa sàn Trung tâm
  let p = ganNhat(san, tu.x, tu.y);
  for (const q of timDuong(san, p, ganNhat(san, ...PHONG[phong].e)) ?? []) {
    const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]));
    for (let i = 1; i <= n; i++) {
      const a = [p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n];
      if (trongVong(VONG[PHONG[phong].kh], ...a)) return tuTranh(...a); // chỉ hỏi phòng đích, phongTai thử cả bảy phòng
    }
    p = q;
  }
  return tuTranh(...PHONG[phong].e);
}

/** Trạng thái các cửa. cu: lần trước (null là vào thẳng), phong: nơi đang đứng, d: { mã phòng: u tới điểm cửa }, so: số ở StationMovement.
 *  HUB và từng mã phòng: { mo: đang coi là mở, a: độ hiện 0 tới 1 }. ten: mã phòng của cửa đang hiện bảng tên, nap: các phòng xin trước hình. */
/** mot: điện thoại chỉ mở một phòng bên một lúc (bộ nhớ hình): phòng đang đứng hay gần cửa nhất, hai cửa gần ngang nhau thì cả hai đóng. */
export function capNhatCua(cu, { phong, d, dt, so, ngay = false, mot = false }) {
  const [mo, dong] = [so('DoorOpenDistance'), so('DoorCloseDistance')];
  const theoXa = so('DoorFadeByDistance') && !ngay; // 0: mờ theo giờ, 1: mờ theo khoảng cách
  const ids = Object.keys(d);
  const gan = ids.reduce((a, b) => (d[b] < d[a] ? b : a));
  // Vừa bước qua cửa nào thì bảng tên cửa đó ẩn, tới khi đi xa hẳn rồi quay lại.
  const vuaQua = cu && cu.phong !== phong ? phong ?? cu.phong : cu?.vuaQua && d[cu.vuaQua] <= so('DoorNameHideDistance') ? cu.vuaQua : null;
  const ten = gan !== vuaQua && (d[gan] <= so('DoorNameDistance') || (d[gan] <= so('DoorNameHideDistance') && cu?.ten === gan)) ? gan : null;
  const nap = ids.filter((id) => id === phong || d[id] <= so('DoorPreloadDistance'));
  const duy = phong ?? gan; // phòng bên duy nhất được mở khi mot
  const nhi = Math.min(...ids.filter((id) => id !== gan).map((id) => d[id]));
  const ra = { phong, vuaQua, ten, nap: mot ? nap.filter((id) => id === duy) : nap };
  for (const ma of ['HUB', ...ids]) {
    const trong = ma === 'HUB' ? !phong : phong === ma;
    const xa = d[ma === 'HUB' ? gan : ma]; // Trung tâm mở theo cửa gần nhất
    const truoc = cu?.[ma];
    const dangMo = trong || xa <= mo || (xa <= dong && !!truoc?.mo);
    let a = dangMo ? 1 : 0;
    if (theoXa) a = trong ? 1 : Math.max(0, Math.min(1, (dong - xa) / (dong - mo)));
    else if (truoc && !ngay) { const buoc = dt / so('DoorFadeSeconds'); a = truoc.a + Math.max(-buoc, Math.min(buoc, a - truoc.a)); }
    if (mot && ma !== 'HUB') {
      // Nhường dần theo khoảng cách tới cửa nhì, để đổi phòng ở giữa hai cửa không giật.
      if (ma !== duy) a = 0; else if (!trong) a = Math.min(a, Math.max(0, Math.min(1, (nhi - d[ma]) / (dong - mo))));
    }
    ra[ma] = { mo: dangMo && a > 0, a };
  }
  return ra;
}

function cua(t, ctx, st, dt) {
  if (!taiCho(ctx)) { t.cua = null; return; }
  t.diemCua = st.cua;
  const d = Object.fromEntries(MA.map((id) => [id, Math.hypot(t.x - st.cua[id].x, t.z - st.cua[id].z)]));
  t.cua = capNhatCua(t.cua, { phong: t.phong, d, dt, so: (f) => so(ctx, 'StationMovement', f), ngay: giamChuyenDong(), mot: mayManCham() });
}

function keoKhung(t, ctx, dt = Infinity) {
  const { cam } = t;
  const den = coKhung(ctx, t.phong);
  if (t.zoom?.den !== den) t.zoom = { tu: cam.size, den, giay: 0 };
  t.zoom.giay += dt;
  const phan = giamChuyenDong() ? 1 : Math.min(1, t.zoom.giay / so(ctx, 'StationMovement', 'RoomCameraSeconds'));
  cam.size = t.zoom.tu + (den - t.zoom.tu) * phan * phan * (3 - 2 * phan);
  // Khung không ra ngoài mép tranh, trừ phần chừa cho HUD ở trên. Tranh nhỏ hơn màn thì đứng giữa.
  const p = sangTranh(cam);
  const k = cam.size / CO_TRANH; // px tranh cho 1 px màn
  const giu = (v, co, man, them = 0) => (co <= man * k ? co / 2 : Math.max((man / 2) * k - them, Math.min(co - (man / 2) * k, v)));
  Object.assign(cam, tuTranh(giu(p.x, CO[0], SCREEN_W), giu(p.y + (soCham(ctx, 'StationDown') ?? 0) * k, CO[1], SCREEN_H, CHUA_HUD * k)));
}

function vaoTram(ctx, st) {
  // Ván mới hay vừa nạp bản lưu thì dậy ở Buồng ngủ đông.
  const cho = PHONG[(st.game === ctx.game && st.tu) || 'ngu'].e;
  const t = { x: 0, z: 0, faceX: Math.SQRT1_2, faceZ: -Math.SQRT1_2, nhinX: Math.SQRT1_2, nhinZ: -Math.SQRT1_2, cam: createCamera(), phong: null, tro: null, prompt: null };
  st.game = ctx.game;
  st.tu = null;
  capNhatSan(ctx, st);
  dat(t, ganNhat(st.san, ...cho));
  const p0 = sangTranh(t);
  t.phong = phongTai(p0.x, p0.y);
  cua(t, ctx, st, 0);
  t.cam.deadZone = soCham(ctx, 'DeadZone') ?? t.cam.deadZone; // màn chạm: camera đi sát theo người
  st.keo = createFollow(t.cam);
  st.keo.snap(t.x, t.z);
  keoKhung(t, ctx);
  t.camCu = { x: t.cam.x, z: t.cam.z, size: t.cam.size };
  ctx.tram = t;
}

const vaoTramNeuCan = (ctx, st) => { if (!ctx.tram || st.game !== ctx.game || st.tu) vaoTram(ctx, st); };

function capNhatSan(ctx, st) {
  const dong = dangDong(ctx);
  const khoa = khoaTranh(ctx.game) + JSON.stringify(Object.keys(NPC).map((ma) => choNPC(ctx.game, ma))) + [...dong]; // người đổi chỗ thì vùng chặn đổi theo
  if (st.khoa === khoa) return;
  st.khoa = khoa;
  st.san = taoSan(ctx.game, dong);
  st.cua = Object.fromEntries(MA.map((id) => [id, diemCua(st.san, id)]));
  if (!ctx.tram || st.game !== ctx.game) return;
  const p = sangTranh(ctx.tram);
  if (!diDuoc(st.san, p.x, p.y)) dat(ctx.tram, ganNhat(st.san, p.x, p.y)); // buồng vừa mở hay người vừa đứng vào chỗ đang đứng
  else Object.assign(ctx.tram, { duong: [], dich: null });
}

const TAM_VONG = 1.2; // u, nhắm một điểm phía trước chừng này để đi vòng
const NHIP_VONG = 0.2; // giây giữa hai lần tìm đường vòng

// Cần đẩy vào góc đồ, khung cửa hay hốc (GD-206): tìm đường ngắn tới điểm phía trước rồi đi theo. Đường vòng quá dài hay không tiến theo cần thì thôi.
function diVong(ctx, st, mx, mz, quang) {
  const t = ctx.tram;
  const p = sangTranh(t);
  // Đã bắt đầu vòng thì đi hết đoạn đó khi cần còn đẩy cùng hướng, không thì bước thẳng lại kéo người về hốc.
  const cu = st.vong?.san === st.san && ctx.tick - st.vong.dung <= 2 && st.vong.mx * mx + st.vong.mz * mz > 0.9 ? st.vong : null;
  if (!cu || (!cu.duong?.length && ctx.tick >= cu.han)) {
    const truoc = sangTranh({ x: t.x + mx * TAM_VONG, z: t.z + mz * TAM_VONG });
    const den = ganNhat(st.san, truoc.x, truoc.y);
    const o = den && tuTranh(...den);
    const duong = o && (o.x - t.x) * mx + (o.z - t.z) * mz > TAM_VONG / 3 ? timDuong(st.san, [p.x, p.y], den) : null;
    let dai = 0;
    let [ax, ay] = [p.x, p.y];
    for (const [bx, by] of duong ?? []) { dai += xa(ax, ay, bx, by); [ax, ay] = [bx, by]; }
    st.vong = { san: st.san, mx, mz, dung: ctx.tick, han: ctx.tick + NHIP_VONG * 50, duong: duong && dai <= 3 * TAM_VONG ? duong : null };
  }
  st.vong.dung = ctx.tick; // buông cần thì bỏ đường vòng cũ
  const d = st.vong.duong;
  while (d?.length && xa(p.x, p.y, ...d[0]) <= quang / 2) d.shift();
  if (!d?.length) return false;
  const q = tuTranh(...d[0]);
  const xaQ = Math.hypot(q.x - t.x, q.z - t.z);
  if (xaQ < 1e-6) return false;
  const k = Math.min(quang, xaQ) / xaQ;
  const toi = { x: t.x + (q.x - t.x) * k, z: t.z + (q.z - t.z) * k };
  const r = sangTranh(toi);
  if (!diDuoc(st.san, r.x, r.y)) return false;
  Object.assign(t, toi);
  return true;
}

function diTay(ctx, st, mx, mz, quang) {
  const t = ctx.tram;
  const thu = (dx, dz) => {
    const p = sangTranh({ x: t.x + dx, z: t.z + dz });
    if (!diDuoc(st.san, p.x, p.y)) return false;
    t.x += dx;
    t.z += dz;
    return true;
  };
  const [dx, dz] = [mx * quang, mz * quang];
  if (st.vong?.duong?.length && diVong(ctx, st, mx, mz, quang)) return;
  if (thu(dx, dz)) return;
  // Chạm mép: lấy hướng trống quanh chỗ định tới làm pháp tuyến rồi trượt dọc mép.
  let [nx, nz] = [0, 0];
  for (let i = 0; i < 16; i++) {
    const [c, s] = [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)];
    const p = sangTranh({ x: t.x + dx + c * 0.15, z: t.z + dz + s * 0.15 });
    if (diDuoc(st.san, p.x, p.y)) { nx += c; nz += s; }
  }
  const dai = Math.hypot(nx, nz);
  if (dai < 1e-6) return void diVong(ctx, st, mx, mz, quang);
  nx /= dai;
  nz /= dai;
  const vao = Math.min(0, dx * nx + dz * nz);
  const [tx, tz] = [dx - vao * nx, dz - vao * nz];
  const truot = Math.hypot(tx, tz);
  if (truot >= quang * 0.4 && thu(tx, tz)) return;
  if (diVong(ctx, st, mx, mz, quang)) return; // trượt không nổi thì đi vòng qua góc
  if (truot < quang * 0.15) return; // đâm thẳng vào vách thì đứng lại, không rung
  if (thu(tx, tz)) return;
  // Sàn chia ô vuông nên mép chéo là bậc thang: bước chéo bị chặn thì đi theo từng trục của ô. Thiếu bước này thì đi chậm bị kẹt ở bậc.
  const [p, q] = [sangTranh(t), sangTranh({ x: t.x + tx, z: t.z + tz })];
  for (const [ax, ay] of Math.abs(q.x - p.x) > Math.abs(q.y - p.y) ? [[q.x, p.y], [p.x, q.y]] : [[p.x, q.y], [q.x, p.y]]) {
    const o = tuTranh(ax, ay);
    if (Math.hypot(ax - p.x, ay - p.y) > 0.05 && thu(o.x - t.x, o.z - t.z)) return;
  }
  for (const day of [0.02, 0.05]) if (thu(tx + nx * day, tz + nz * day)) return;
}

export function diTheoDuong(t, quang) {
  while (quang > 0 && t.duong.length) {
    const p = sangTranh(t);
    const [bx, by] = t.duong[0];
    const con = xa(p.x, p.y, bx, by);
    const dich = tuTranh(bx, by);
    if (con > 1e-6) Object.assign(t, { nhinX: (dich.x - t.x) / con, nhinZ: (dich.z - t.z) / con });
    if (con <= quang) { Object.assign(t, dich); t.duong.shift(); quang -= con; continue; }
    t.x += t.nhinX * quang;
    t.z += t.nhinZ * quang;
    return;
  }
}

/** Tự đi tới chỗ E của phòng. Trả false khi không có đường. */
export function toiPhong(ctx, id) {
  const st = states.get(ctx);
  const t = ctx.tram;
  if (!t || !PHONG[id]) return false;
  const p = sangTranh(t);
  const duong = timDuong(st.san, [p.x, p.y], ganNhat(st.san, ...PHONG[id].e));
  if (!duong) return false;
  Object.assign(t, { duong, dich: id });
  return true;
}

// Vệt sáng dẫn tới chỗ E của đích (GD-206). t.vet = { id, san, duong: các điểm px tranh, điểm đầu là chỗ người lúc tìm đường }.
const LECH_VET = 0.6; // u, lệch quá thì tìm lại đường
const NHIP_VET = 0.3; // giây giữa hai lần xét đích và tìm đường
const GIAY_SANG = 4; // vệt rõ lên bấy lâu khi chạm ô nhiệm vụ

// Cách đoạn a-b bao xa (u), đo trên sàn: chiều dọc của tranh bị ép còn 0,707.
function cachDoan(p, [ax, ay], [bx, by]) {
  const [dx, dy] = [bx - ax, (by - ay) * Math.SQRT2];
  const k = Math.max(0, Math.min(1, ((p.x - ax) * dx + (p.y - ay) * Math.SQRT2 * dy) / (dx * dx + dy * dy || 1)));
  return xa(p.x, p.y, ax + (bx - ax) * k, ay + (by - ay) * k);
}

function vetDan(ctx, st, p, dt) {
  const t = ctx.tram;
  t.sang = Math.max(0, (t.sang ?? 0) - dt);
  let lech = Infinity;
  const d = t.vet?.duong;
  if (d) {
    let gan = 0;
    for (let i = 0; i < d.length - 1; i++) { const v = cachDoan(p, d[i], d[i + 1]); if (v <= lech) { lech = v; gan = i; } }
    d.splice(0, gan); // đoạn đã qua thì bỏ
  }
  st.cho -= dt;
  if (st.cho > 0) return;
  st.cho = NHIP_VET;
  const id = mucTieu(ctx).dich;
  if (!PHONG[id]) { t.vet = null; return; }
  if (t.vet?.id === id && t.vet.san === st.san && lech <= LECH_VET) return;
  const duong = timDuong(st.san, [p.x, p.y], ganNhat(st.san, ...PHONG[id].e));
  t.vet = duong && { id, san: st.san, duong: [[p.x, p.y], ...duong] };
}

/** Chỗ đứng lúc này, px tranh. Chưa cứu thì null. */
export const choNPC = (g, ma) => (g.milestones[NPC[ma].moc] ? NPC[ma][g.rooms[NPC[ma].kh] ? 'cho' : 'buong'] : null);

// Lời nhắc ở chỗ E gần nhất, của phòng hay của người.
function loiNhac(ctx, p, san) {
  const g = ctx.game;
  let tot = null;
  let d = TAM;
  for (const id of MA) {
    const chu = chay(g, id) || (id === 'KH07' && vaoCangTam(ctx)) ? PHONG[id].chu : PHONG[id].sua;
    if (chu === PHONG[id].sua && KHOANG[id]?.thieuMoc && khoaMoc(g, KHOANG[id])) continue;
    const v = xa(p.x, p.y, ...PHONG[id].e);
    if (chu && v <= d) { d = v; tot = { id, chu }; }
  }
  if (g.oxy != null) {
    const v = xa(p.x, p.y, ...BOM);
    if (v <= d) { d = v; tot = { id: 'bom', chu: 'bơm Oxy', giu: true }; }
  }
  for (const id of Object.keys(NPC)) {
    const cho = viTriNPC(ctx, id);
    const v = cho && xa(p.x, p.y, ...cho);
    // Không nói xuyên vách: cùng phòng, hay ở cửa thì đi thẳng tới nhau được.
    if (cho && v <= d && (phongTai(p.x, p.y) === phongTai(...cho) || thong(san, [p.x, p.y], cho))) { d = v; tot = { id, chu: 'Nói chuyện' }; }
  }
  return tot;
}

const states = new WeakMap();

export function init(ctx) {
  const st = { game: null, khoa: null, san: null, tu: null, cho: 0 };
  states.set(ctx, st);
  ctx.tram = null;
  ctx.events.on('trip:end', () => { st.tu = 'cuakhi'; });
  ctx.events.on('tram:chiDuong', () => { if (ctx.tram) ctx.tram.sang = GIAY_SANG; });
  ctx.events.on('trade:start', () => { st.tu = 'KH07'; });
  // Tạm dừng hay mở màn trước bước đầu tiên thì phía sau vẫn phải là cảnh trạm.
  ctx.events.on('game:changed', () => { if (ctx.game?.where === 'station') vaoTramNeuCan(ctx, st); });
}

export function step(ctx, dt) {
  const st = states.get(ctx);
  const g = ctx.game;
  if (g?.where !== 'station') return;
  vaoTramNeuCan(ctx, st);
  capNhatSan(ctx, st);
  const t = ctx.tram;
  const { input } = ctx;
  t.cu = { x: t.x, z: t.z };
  t.camCu = { x: t.cam.x, z: t.cam.z, size: t.cam.size };

  // Chuột: ctx.camera đã đổi điểm trỏ sang tọa độ map, đổi ngược ra điểm trên màn rồi lấy điểm trên tranh.
  t.tro = null;
  if (input.aimActive) {
    const s = ctx.camera.toScreen(input.aimX, input.aimZ);
    const p = sangTranh(t.cam.toWorld(s.x, s.y));
    // Bảng tên phòng bấm được như nóc phòng: phòng ngoài khung chỉ còn bảng ghim ở mép màn.
    const bang = ctx.render?.tramBang?.find((b) => s.x >= b.x0 && s.x <= b.x1 && s.y >= b.y0 && s.y <= b.y1);
    t.tro = bang?.id ?? phongTai(p.x, p.y) ?? MA.find((id) => xa(p.x, p.y, ...PHONG[id].e) <= TAM) ?? null; // chỗ E của Cảng ở hành lang nối, ngoài mọi vòng tường
    if (input.fire && t.tro) toiPhong(ctx, t.tro);
  }

  const tay = Math.hypot(input.moveX, input.moveZ);
  const nhip = nhipDi(ctx, t, dt); // tính cả lúc đứng yên, để bước đầu đúng nhịp đang chọn
  if (tay > 1e-6) {
    // Phím đã xoay theo góc camera người chơi chỉnh, còn tranh trạm luôn ở góc 45.
    const a = ((45 - (ctx.camera.yawDeg ?? 45)) * Math.PI) / 180;
    const [mx, mz] = [input.moveX / tay, input.moveZ / tay];
    const [hx, hz] = [mx * Math.cos(a) + mz * Math.sin(a), mz * Math.cos(a) - mx * Math.sin(a)];
    Object.assign(t, { duong: [], dich: null, nhinX: hx, nhinZ: hz });
    // Đi bộ thì cần đẩy nhẹ đi chậm theo, đang chạy thì đủ tốc độ để dáng không lưng chừng.
    const toc = nhip * Math.min(1, tay + t.nhip * (1 - tay));
    daBo(ctx, t.da, hx * toc, hz * toc, dt);
  } else if (t.duong.length) {
    // Còn bao xa tới đích để hãm kịp, không trượt quá.
    let con = 0;
    let p0 = sangTranh(t);
    for (const [bx, by] of t.duong) { con += xa(p0.x, p0.y, bx, by); p0 = { x: bx, y: by }; }
    const v = Math.min(nhip, Math.hypot(t.vx, t.vz) + so(ctx, 'StationMovement', 'Acceleration') * dt, Math.sqrt(2 * so(ctx, 'StationMovement', 'Deceleration') * con) + 0.2);
    diTheoDuong(t, v * dt);
    if (!t.duong.length) {
      const e = tuTranh(...PHONG[t.dich].e);
      const d = Math.hypot(e.x - t.x, e.z - t.z);
      if (d > 0.05) Object.assign(t, { nhinX: (e.x - t.x) / d, nhinZ: (e.z - t.z) / d });
      t.dich = null;
    }
    t.da = { vx: (t.x - t.cu.x) / dt, vz: (t.z - t.cu.z) / dt };
  } else daBo(ctx, t.da, 0, 0, dt);
  // da: đà muốn đi, tách khỏi vận tốc thật để trượt dọc vách không bị khựng. Đi theo đường thì đã dời ở trên.
  if (t.x === t.cu.x && t.z === t.cu.z) {
    const v = Math.hypot(t.da.vx, t.da.vz);
    if (v > 1e-6) diTay(ctx, st, t.da.vx / v, t.da.vz / v, v * dt);
  }
  xoayBo(ctx, t, t.nhinX, t.nhinZ, dt);
  t.vx = (t.x - t.cu.x) / dt;
  t.vz = (t.z - t.cu.z) / dt;

  const p = sangTranh(t);
  t.phong = phongTai(p.x, p.y);
  cua(t, ctx, st, dt);
  vetDan(ctx, st, p, dt);
  buocNPC(ctx, st, t, dt);
  t.prompt = loiNhac(ctx, p, st.san);
  t.oBom = xa(p.x, p.y, ...BOM) <= TAM;
  // Giữ E ở chỗ bơm, thả hay bước ra thì giữ phần đã bơm.
  const bom = t.prompt?.id === 'bom' && !!input.interactHeld;
  if (bom) {
    bomOxy(ctx, dt);
    const may = tuTranh(...BOM); // quay mặt về trạm bơm
    Object.assign(t, { nhinX: (CHAN_BOM[0] + CHAN_BOM[2]) / 2 - may.x, nhinZ: (CHAN_BOM[1] + CHAN_BOM[3]) / 2 - may.z });
  }
  else if (t.bom) ghiLuu(ctx);
  t.bom = bom;
  if (input.interact && t.prompt && t.prompt.id !== 'bom') { noiChuyen(ctx, t.prompt.id); ctx.events.emit('tram:mo', { id: t.prompt.id }); }

  st.keo.update(t.x, t.z, dt);
  keoKhung(t, ctx, dt);
}
