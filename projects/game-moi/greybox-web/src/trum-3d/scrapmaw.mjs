// Scrapmaw 3D, bản mẫu (GD-163). Dùng chung ngữ cảnh WebGL và đồ nghề của người chơi (nhan-vat/index.mjs), vẽ thẳng 1x, viền bằng vỏ lật mặt.
// Thứ tự che: vẽ trọn con, đặt người lên, rồi vẽ lại phần gần hơn người trong khung người. Phần gần lọc bằng một tấm chắn đứng qua chân người, chỉ ghi chiều sâu.
import { PX_U, SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { mayManCham } from '../data/cai-dat.mjs';
import { taoKhoi } from './khoi.mjs';

const RAD = Math.PI / 180;
const TRAN = 1024; // px, cạnh khung lớn nhất trên điện thoại
const NET = 3; // px màn, dày hơn nét người (2,2) vì con vật to
const CAO_NEO = 1.3; // u, tâm tấm neo trên vách
const KHUNG = { x: 3.4, len: 4.4, xuong: 2.4 }; // u quanh trụ, trên màn: thân, càng và đầu ở mọi hướng quay
const BONG = 'void main() { vec4 w = modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * viewMatrix * vec4(w.x + 0.12 * w.y, 0.01, w.z - 0.12 * w.y, 1.0); }';

export function taoScrapmaw({ T, gl, k }) {
  const canh = new T.Scene();
  const khoi = taoKhoi(T, k);
  canh.add(khoi.goc);
  const chan = new T.Mesh(new T.PlaneGeometry(60, 60), khoi.sau); // tấm chắn đứng qua người
  chan.layers.set(1);
  canh.add(chan);
  const bong = new T.ShaderMaterial({ vertexShader: BONG, fragmentShader: 'void main() { gl_FragColor = vec4(0.02, 0.02, 0.06, 0.38); }', transparent: true, depthFunc: T.LessDepth });
  const ong = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);

  /** Vẽ phần trong khung o (px màn) ra góc dưới trái của canvas chung, rồi đặt lên g. */
  function ve(g, cam, b, o, tl, nguoi) {
    const s = PX_U * cam.scale();
    const [W, H] = [Math.ceil((o.x1 - o.x0) * tl), Math.ceil((o.y1 - o.y0) * tl)];
    if (W < 1 || H < 1) return;
    const cv = gl.domElement;
    if (cv.width < W || cv.height < H) gl.setSize(Math.max(cv.width, W), Math.max(cv.height, H), false);
    const [yaw, pitch] = [cam.yawDeg * RAD, cam.pitchDeg * RAD];
    const p = cam.toScreen(b.x, b.z, 0);
    ong.position.set(-Math.sin(yaw) * Math.cos(pitch) * 25, Math.sin(pitch) * 25, Math.cos(yaw) * Math.cos(pitch) * 25);
    ong.up.set(Math.sin(pitch) * Math.sin(yaw), Math.cos(pitch), -Math.sin(pitch) * Math.cos(yaw));
    ong.lookAt(0, 0, 0);
    Object.assign(ong, { left: (o.x0 - p.x) / s, right: (o.x0 - p.x + W / tl) / s, top: (p.y - o.y0) / s, bottom: (p.y - o.y0 - H / tl) / s });
    ong.updateProjectionMatrix();
    k.datNgat(0);
    k.datNet(NET / s);
    gl.setViewport(0, 0, W, H);
    gl.setScissor(0, 0, W, H);
    gl.autoClear = false;
    gl.clear();
    if (nguoi) {
      chan.rotation.set(0, -yaw, 0);
      chan.position.set(nguoi.x - b.x, 0, b.z - nguoi.z);
      ong.layers.set(1);
      gl.render(canh, ong);
    } else {
      canh.overrideMaterial = bong;
      ong.layers.set(0);
      gl.render(canh, ong);
      canh.overrideMaterial = null;
    }
    ong.layers.set(0);
    gl.render(canh, ong);
    gl.autoClear = true;
    g.drawImage(cv, 0, cv.height - H, W, H, o.x0, o.y0, W / tl, H / tl);
  }

  return {
    khoi,
    /**
     * b: ctx.boss. nhin: hướng đầu, radian trong hệ game. nguoi: { x, z, hinh, dat(g) }, hinh là khung người vừa vẽ (nhanVat.hinh).
     * phong: { maxX, minZ... } để đặt tấm neo sát vách, thiếu thì lấy chỗ neo.
     */
    ve(g, cam, b, { nhin = 0, nguoi = null, phong = null } = {}) {
      const kep = (v, a, z) => (v <= a + 1 ? a : v >= z - 1 ? z : v);
      khoi.datNeo(b.anchors.map((n) => ({ id: n.id, broken: n.broken, h: CAO_NEO, x: (phong ? kep(n.x, phong.minX, phong.maxX) : n.x) - b.x, z: (phong ? kep(n.z, phong.minZ, phong.maxZ) : n.z) - b.z })));
      khoi.datDau(nhin);
      const s = PX_U * cam.scale();
      const p = cam.toScreen(b.x, b.z, 0);
      const o = { x0: p.x - KHUNG.x * s, x1: p.x + KHUNG.x * s, y0: p.y - KHUNG.len * s, y1: p.y + KHUNG.xuong * s };
      for (const n of b.anchors) if (!n.broken) { const q = cam.toScreen(n.x, n.z, CAO_NEO); o.x0 = Math.min(o.x0, q.x - 1.8 * s); o.x1 = Math.max(o.x1, q.x + 1.8 * s); o.y0 = Math.min(o.y0, q.y - 1.8 * s); o.y1 = Math.max(o.y1, q.y + 1.8 * s); }
      Object.assign(o, { x0: Math.max(0, o.x0), y0: Math.max(0, o.y0), x1: Math.min(SCREEN_W, o.x1), y1: Math.min(SCREEN_H, o.y1) });
      if (o.x1 <= o.x0 || o.y1 <= o.y0) return;
      let tl = g.canvas.width / SCREEN_W;
      if (mayManCham()) tl = Math.min(tl, TRAN / Math.max(o.x1 - o.x0, o.y1 - o.y0));
      ve(g, cam, b, o, tl);
      if (!nguoi) return;
      nguoi.dat(g);
      const h = nguoi.hinh;
      const giao = { x0: Math.max(o.x0, h.x), y0: Math.max(o.y0, h.y), x1: Math.min(o.x1, h.x + h.canh), y1: Math.min(o.y1, h.y + h.canh) };
      if (giao.x1 > giao.x0 && giao.y1 > giao.y0) ve(g, cam, b, giao, tl, nguoi);
    },
  };
}
