// Camera orthographic, góc xoay và góc nghiêng chỉnh được. Thuần tính toán, không đụng DOM.
import { param } from './params.mjs';
import { mayManCham } from '../data/cai-dat.mjs';
export const RONG_CHUAN = 1920; // khung 16:9: gốc tranh trạm, bố cục màn đầy và các luật tính theo mép màn
export const SCREEN_H = 1080;
export let SCREEN_W = RONG_CHUAN; // bề rộng khung thật, đổi theo màn hình (GD-152, ui/khung.mjs). Chiều cao giữ nguyên.
export const datRong = (w) => { SCREEN_W = w; };
/** Phần dôi ra mỗi bên so với khung 16:9 ở giữa. */
export const le = () => (SCREEN_W - RONG_CHUAN) / 2;
export const BASE_SIZE = 5;
export const YAW = 45;
export const PITCH = 45;
export const PX_U = SCREEN_H / (2 * BASE_SIZE); // 108 px cho 1 u ở size 5, chưa tính góc
export const PX_X = 108 * Math.SQRT1_2; // ở góc 45, 45: phần ngang của 1 u theo X hoặc Z
export const PX_Y = 54; // phần dọc của 1 u theo X hoặc Z
export const PX_H = 108 * Math.SQRT1_2; // 1 u chiều cao

const RAD = Math.PI / 180;
// Bỏ đuôi số lẻ để góc vuông ra đúng 0 và 1.
const clean = (v) => (Math.abs(v) < 1e-12 ? 0 : v);

// Phép chiếu của một góc nhìn. X, Y là px màn ở tâm nhìn (0, 0), size 5.
// Hướng lên màn trên mặt đất là W = (sin a, cos a), sang phải là D = (cos a, -sin a).
export function createProjection(yawDeg = YAW, pitchDeg = PITCH) {
  const ca = clean(Math.cos(yawDeg * RAD));
  const sa = clean(Math.sin(yawDeg * RAD));
  const sb = clean(Math.sin(pitchDeg * RAD));
  const cb = clean(Math.cos(pitchDeg * RAD));
  return Object.freeze({
    yawDeg, pitchDeg, ca, sa, sb, cb,
    squash: sb, // vòng tròn trên mặt đất hiện thành ellipse có ry = rx * squash
    X: (x, z) => PX_U * (x * ca - z * sa),
    Y: (x, z, h = 0) => -PX_U * (sb * (x * sa + z * ca) + cb * h),
    side: (x, z) => x * ca - z * sa, // lớn hơn là nằm bên phải
    depth: (x, z) => x * sa + z * ca, // lớn hơn là xa camera hơn
    facing: (nx, nz) => nx * sa + nz * ca < -1e-9, // mặt đứng có pháp tuyến này quay về camera
  });
}
export const DEFAULT_PROJECTION = createProjection();

// Hình chiếu của một độ lệch (dx, dz, h) so với tâm màn, ở size 5.
export const isoX = (dx, dz, p = DEFAULT_PROJECTION) => p.X(dx, dz);
export const isoY = (dx, dz, h = 0, p = DEFAULT_PROJECTION) => p.Y(dx, dz, h);

export function createCamera({ x = 0, z = 0, size = BASE_SIZE, smoothTime = 0.25, deadZone = 1, yawDeg = YAW, pitchDeg = PITCH } = {}) {
  let proj = DEFAULT_PROJECTION;
  const cam = {
    x, z, size, smoothTime, deadZone, yawDeg, pitchDeg,
    userSize: null, // cỡ khung người dùng đặt ở bảng camera, đè lên Camera.Size
    scale: () => BASE_SIZE / cam.size,
    proj() {
      if (proj.yawDeg !== cam.yawDeg || proj.pitchDeg !== cam.pitchDeg) proj = createProjection(cam.yawDeg, cam.pitchDeg);
      return proj;
    },
    toScreen(px, pz, h = 0) {
      const k = cam.scale();
      const p = cam.proj();
      return {
        x: SCREEN_W / 2 + p.X(px - cam.x, pz - cam.z) * k,
        y: SCREEN_H / 2 + p.Y(px - cam.x, pz - cam.z, h) * k,
      };
    },
    // Chỉ đúng với mặt phẳng chơi, h = 0.
    toWorld(sx, sy) {
      const k = cam.scale();
      const p = cam.proj();
      const r = (sx - SCREEN_W / 2) / k / PX_U; // dọc theo D
      const u = -(sy - SCREEN_H / 2) / k / PX_U / p.sb; // dọc theo W
      return { x: cam.x + r * p.ca + u * p.sa, z: cam.z - r * p.sa + u * p.ca };
    },
  };
  return cam;
}

// GD-156: màn chạm dùng số riêng, đọc ở bảng Camera (greybox-map.json). Số ở đây chỉ là mặc định khi data thiếu.
const CHAM = {
  Size: 3.6, StationSize: 4.2, BossSize: 4.6, BossSize2: 5.4, PortSize: 5.4, DeadZone: 0, StationDown: 150,
  // GD-160: camera bám sát người. Không nhìn trước, không trượt theo ngắm, vì tâm nhìn chạy qua lại làm chóng mặt.
  DashSmooth: 0, // làm mượt riêng lúc Dash, đang tắt. Lead còn chóng mặt lúc Dash thì đặt DashSmoothTouch 0.1 ở bảng Camera
  SmoothTime: 0, // khóa thẳng vào người: làm mượt 0,1 giây thì Dash (15 u/s) kéo người trượt trên màn hơn 700 px mỗi giây
  SizeFar: 4.2, SizeSwap: 0.9, // cầm Stasis Gun hay Plasma Rifle thì khung SizeFar, đổi món thì đổi êm trong SizeSwap giây
  BossDrift: 190, // px ảo mỗi giây (chừng 57 px thật ở màn cao 325), trần độ trôi khi lệch về Scrapmaw
  // Trận Scrapmaw (combat-driftlife.md 2.10): chân người cách đáy, cách mép trên chừng này px ảo (72 và 52 px thật ở màn cao 325),
  // pha 2 lệch tối đa BossLean2 u, đứng quanh lõi phòng trong BossCoreRadius u thì chỉ lệch BossCoreLean u, trừ lúc lõi Scrapmaw lộ.
  BossFootDown: 240, BossFootUp: 173, BossLean2: 6, BossCoreRadius: 4.4, BossCoreLean: 1.5,
};
/** Số riêng của màn chạm, máy tính trả null nên nơi gọi viết `soCham(...) ?? số máy tính`. */
export const soCham = (ctx, ten) => (mayManCham() ? param(ctx, `Camera.${ten}Touch`, CHAM[ten]) : null);
const TRUOT = 4; // u, camera trượt tối đa (ky-thuat.md luật 35)
const QUA_TAM = 0.7; // u, để cả thân con vật ở cuối tầm nằm trong khung
/** Cầm súng bắn xa hơn mép màn mà ngắm ra gần mép thì camera trượt về phía con trỏ (chỉ máy tính). tam: tầm súng (u). null là không trượt. */
export function truotNgam(camera, p, input, tam) {
  if (!input.aimActive || !(tam > 10)) return null; // chỉ Plasma Rifle bắn xa hơn mép màn
  const [dx, dz] = [input.aimX - p.x, input.aimZ - p.z];
  const d = Math.hypot(dx, dz);
  if (!d) return null;
  // Phần của nửa màn mà một điểm lệch tâm (px) đã đi: 1 là chạm mép.
  const phan = (x, y) => Math.max(Math.abs(x) / (RONG_CHUAN / 2), Math.abs(y) / (SCREEN_H / 2)); // khung 16:9 ở giữa: tỉ lệ màn không đổi cách trượt
  const P = camera.proj();
  const mep = 1 / (camera.scale() * phan(P.X(dx / d, dz / d), P.Y(dx / d, dz / d))); // u, từ người tới mép màn theo hướng ngắm
  const can = Math.min(TRUOT, Math.max(0, tam + QUA_TAM - mep));
  // Theo chỗ con trỏ trên màn, không theo khoảng cách tới người: camera trượt không làm số này đổi nên không nhảy.
  const tro = camera.toScreen(input.aimX, input.aimZ);
  const k = can * Math.min(1, Math.max(0, (phan(tro.x - SCREEN_W / 2, tro.y - SCREEN_H / 2) - 0.55) / 0.35));
  return k ? { x: (dx / d) * k, z: (dz / d) * k } : null;
}

/** Dời camera dọc màn cho điểm chân người chơi nằm trong dải từ `tren` tới cách đáy `duoi` (px ảo). */
export function kepChan(cam, p, tren, duoi) {
  const y = cam.toScreen(p.x, p.z).y;
  const P = cam.proj();
  nhichLen(cam, (kep(y, tren, SCREEN_H - duoi) - y) / (PX_U * P.sb * cam.scale()));
}

/** Màn chạm (GD-208): dời tâm về phía cửa cho tâm giếng nằm giữa hai hàng ô, người vẫn trong dải trống. k: 0 đến 1, đã nhích bao nhiêu. */
export function nhinCua(cam, cua, p, so, k) {
  const { x, z } = cam, P = cam.proj();
  const y = cam.toScreen(cua.x, cua.z).y;
  nhichLen(cam, (kep(y, so('DoorLeanTop'), SCREEN_H - so('DoorLeanBottom')) - y) / (PX_U * P.sb * cam.scale()));
  kepChan(cam, p, so('DoorFootTop'), so('DoorFootBottom'));
  cam.x = x + (cam.x - x) * k;
  cam.z = z + (cam.z - z) * k;
}

/** Dời tâm camera u đơn vị về phía trên màn (hướng W trên mặt đất). */
export function nhichLen(cam, u) {
  const P = cam.proj();
  cam.x += u * P.sa;
  cam.z += u * P.ca;
}

/** Làm mượt riêng cú Dash: vận tốc camera đuổi dần vận tốc người, nên nền không vọt đi trong một khung. Đuổi kịp thì lại bám cứng.
 *  tau: giây làm mượt, 0 là tắt. Gọi mỗi bước sau follow.update, cộng phần lệch vào camera. */
export function createMuotDash() {
  let c, v, truoc, con, lech;
  const xoa = () => { c = truoc = null; v = [0, 0]; con = 0; lech = false; };
  xoa();
  return {
    xoa,
    them(cam, p, dt, tau) {
      if (!(tau > 0)) return xoa();
      const nay = [p.x, p.z];
      const pv = truoc ? [(nay[0] - truoc[0]) / dt, (nay[1] - truoc[1]) / dt] : [0, 0];
      truoc = nay;
      con = p.dashing ? 2 : con - 1; // bước cuối của cú Dash thì cờ dashing đã tắt
      if (!c || (con <= 0 && !lech)) { c = [...nay]; v = pv; return; }
      for (let i = 0; i < 2; i++) {
        // Đuổi vận tốc người, cộng phần kéo về chỗ người. Lò xo tắt dần tới hạn (omega = 1/tau), không lắc qua lại.
        v[i] += (pv[i] - v[i]) * Math.min(1, (2 * dt) / tau) + (nay[i] - c[i]) * (dt / (tau * tau));
        c[i] += v[i] * dt;
      }
      lech = Math.hypot(c[0] - nay[0], c[1] - nay[1]) > 0.02 || Math.hypot(v[0] - pv[0], v[1] - pv[1]) > 0.2;
      cam.x += c[0] - nay[0];
      cam.z += c[1] - nay[1];
    },
  };
}

// GD-184: trần tốc độ đổi cỡ khung, cỡ mỗi giây, tính ở chỗ nhanh nhất (kich-ban-camera.md, Luật chung).
export const TRAN_CO = { may: 1.5, cham: 1 };
/** Cỡ khung đi êm tới đích: tăng và giảm tốc dần, không bao giờ quá trần. */
export function createCoEm() {
  let co = null;
  let v = 0;
  return {
    xoa() { co = null; },
    buoc(dich, dt, tran) {
      if (co === null) { co = dich; v = 0; return co; }
      const d = dich - co;
      const gia = 2 * tran; // tới trần trong nửa giây
      // Tốc độ lớn nhất mà còn hãm kịp ở đích, tính cho bước rời rạc.
      const muon = Math.sign(d) * Math.min(tran, Math.sqrt(2 * gia * Math.abs(d) + (gia * dt) ** 2 / 4) - (gia * dt) / 2);
      v += kep(muon - v, -gia * dt, gia * dt);
      if (Math.abs(d) <= Math.abs(v * dt) + 1e-9 || Math.abs(d) < 1e-4) { co = dich; v = 0; } else co += v * dt;
      return co;
    },
  };
}

/** Dời camera sao cho cả cảnh xê đi (sx, sy) px ảo trên màn. Dùng cho rung màn. */
export function doiCanh(cam, sx, sy) {
  const P = cam.proj();
  const [a, b, c, d] = [P.X(1, 0), P.X(0, 1), P.Y(1, 0), P.Y(0, 1)];
  const det = (a * d - b * c) * cam.scale();
  cam.x += (b * sy - d * sx) / det;
  cam.z += (c * sx - a * sy) / det;
}

const VE_TRAM = { x: -2, z: 0 }; // u, khung cửa khí Art đã dựng cảnh theo
/** Đứng gần cửa khí Ember thì camera lệch về phía trạm (GD-113), bay ra 13 u thì về giữa. null là không lệch. */
export function truotVeTram(map, p, ti = 1) {
  if (map?.scene !== 'wake' || !map.spawn) return null;
  const k = ti * Math.min(1, Math.max(0, (13 - Math.hypot(p.x - map.spawn.x, p.z - map.spawn.z)) / 8));
  return k ? { x: VE_TRAM.x * k, z: VE_TRAM.z * k } : null;
}

// Tâm camera dừng ở biên cảnh để màn hình luôn kín hình (Lead 2026-12-25, số ở boi-canh-tung-noi.md 1.1). Người đi tiếp ra mép màn.
// GD-152: tranh sàn bến Ember cắt thẳng ở mép trái (px tranh 108 px một u, anh/bang-anh.json, đoạn cắt từ y0 tới y1).
// Khung rộng có mảnh nối GD-155 nên mép lùi từ -4533 ra -4833.
const MEP_BEN = { x: -4833, y0: -2177, y1: 223 };
/** Khung rộng hơn 16:9 thì đẩy camera ngang màn cho khỏi lộ mép cắt, giữ nguyên chiều dọc. 16:9 đứng đúng chỗ cũ. */
export function tranhMep(cam, mep) {
  if (!mep || SCREEN_W <= RONG_CHUAN) return;
  const k = cam.scale();
  const p = cam.proj();
  const X = p.X(cam.x, cam.z);
  const Y = p.Y(cam.x, cam.z);
  const ho = (rong) => Math.max(0, mep.x + rong / 2 / k - X);
  const thay = Math.min(Y + SCREEN_H / 2 / k - mep.y0, mep.y1 - (Y - SCREEN_H / 2 / k)); // đoạn mép đang lọt vào khung
  const u = ((ho(SCREEN_W) - ho(RONG_CHUAN)) * kep(thay / 400, 0, 1)) / (p.X(1, 0) - p.X(0, 1));
  cam.x += u;
  cam.z -= u;
}
const BIEN = { wake: { minX: -2, mep: MEP_BEN }, cinder: { minX: 3, maxX: 61, minZ: 3, maxZ: 21 } };
export const bienCamera = (map) => (map?.spawn ? BIEN[map.scene] ?? null : null);
const kep = (v, a = -Infinity, b = Infinity) => Math.max(a, Math.min(b, v));

// Bám người chơi: SmoothDamp như Unity, vùng chết tính bằng u trên mặt phẳng.
export function createFollow(camera) {
  let vx = 0;
  let vz = 0;
  let gx = camera.x;
  let gz = camera.z;
  let [ox, oz] = [0, 0]; // phần camera trượt thêm về phía con trỏ
  let [sx, sz] = [camera.x, camera.z];
  const damp = (cur, goal, vel, t, dt) => {
    const omega = 2 / t;
    const k = omega * dt;
    const decay = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
    const change = cur - goal;
    const temp = (vel + omega * change) * dt;
    return [goal + (change + temp) * decay, (vel - omega * temp) * decay];
  };
  return {
    snap(x, z, bien = null) { camera.x = gx = kep(x, bien?.minX, bien?.maxX); camera.z = gz = kep(z, bien?.minZ, bien?.maxZ); vx = vz = ox = oz = 0; [sx, sz] = [camera.x, camera.z]; },
    /** truot: { x, z } u, camera lệch thêm về phía đó, trượt chậm. bien: { minX, maxX, minZ, maxZ } của tâm camera. tau: giây trượt. */
    update(x, z, dt, truot = null, bien = null, tau = 0.45) {
      camera.x = sx;
      camera.z = sz;
      const dx = x - gx;
      const dz = z - gz;
      const dist = Math.hypot(dx, dz);
      if (dist > camera.deadZone) {
        const pull = (dist - camera.deadZone) / dist;
        gx += dx * pull;
        gz += dz * pull;
      }
      const t = Math.max(0.0001, camera.smoothTime);
      [camera.x, vx] = damp(camera.x, gx, vx, t, dt);
      [camera.z, vz] = damp(camera.z, gz, vz, t, dt);
      const k = 1 - Math.exp(-dt / tau);
      ox += ((truot?.x ?? 0) - ox) * k;
      oz += ((truot?.z ?? 0) - oz) * k;
      [sx, sz] = [camera.x, camera.z]; // chỗ camera khi chưa trượt và chưa kẹp
      camera.x = kep(sx + ox, bien?.minX, bien?.maxX);
      camera.z = kep(sz + oz, bien?.minZ, bien?.maxZ);
    },
  };
}
