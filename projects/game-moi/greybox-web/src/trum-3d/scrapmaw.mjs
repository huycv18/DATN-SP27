// Scrapmaw 3D, bản mẫu (GD-163). Dùng chung ngữ cảnh WebGL và đồ nghề của người chơi (nhan-vat/index.mjs), vẽ thẳng 1x, viền bằng vỏ lật mặt.
// Thứ tự che: vẽ trọn con, rồi đặt lên hình người đã xóa chỗ bị phần gần hơn che. Phần gần lọc bằng một tấm chắn đứng qua chân người,
// chỉ ghi chiều sâu. Con vật chỉ vẽ ra màn một lần nên không có đường cắt, cả da lẫn viền.
import { PX_U, SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { mayManCham } from '../data/cai-dat.mjs';
import { taoKhoi } from './khoi.mjs';

const RAD = Math.PI / 180;
const TRAN = 1024; // px, cạnh khung lớn nhất trên điện thoại
const NET = 0.042; // u: 4 px ở 1920x1080 lúc đánh trùm (cỡ khung 5,7), camera gần thì dày theo như viền của hình 2D
export const CAO_NEO = 1.3; // u, tâm tấm neo trên vách, đo từ tranh neo 2D trong game
const KHUNG = { x: 3.2, len: 4.9, xuong: 2.4 }; // u quanh trụ trên màn, đủ thân và đầu ở mọi hướng quay
const BONG = 'void main() { vec4 w = modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * viewMatrix * vec4(w.x + 0.12 * w.y, 0.01, w.z - 0.12 * w.y, 1.0); }';

/** hv: { da, vo, loi, rang } ảnh hoa văn đã tải (anh/trum-3d/hv-*.webp). */
export function taoScrapmaw({ T, gl, k }, makeCanvas, hv = {}) {
  const canh = new T.Scene();
  const khoi = taoKhoi(T, k, hv);
  canh.add(khoi.goc);
  const chan = new T.Mesh(new T.PlaneGeometry(60, 60), khoi.sau); // tấm chắn đứng qua người
  chan.layers.set(2);
  canh.add(chan);
  const bong = new T.ShaderMaterial({ vertexShader: BONG, fragmentShader: 'void main() { gl_FragColor = vec4(0.02, 0.02, 0.06, 0.38); }', transparent: true, depthFunc: T.LessDepth });
  const ong = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  const tam = makeCanvas(2, 2); // hình người đã xóa chỗ bị che
  const ra = makeCanvas(2, 2); // hình con vật của khung này. Lớp đèn của cảnh nhớ lại hình để dùng sau, nên không đưa thẳng canvas WebGL
  const lop = (n) => { ong.layers.set(n); gl.render(canh, ong); };

  /** Vẽ phần trong khung o (px màn) ra góc dưới trái của canvas chung, rồi đặt lên g. nguoi: chỉ phần gần hơn người, dùng để xóa. */
  function ve(g, cam, b, o, tl, nguoi) {
    const s = PX_U * cam.scale();
    const [W, H] = [Math.ceil((o.x1 - o.x0) * tl), Math.ceil((o.y1 - o.y0) * tl)];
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
    k.datNet(NET);
    gl.setViewport(0, 0, W, H);
    gl.setScissor(0, 0, W, H);
    gl.autoClear = false;
    gl.clear();
    lop(1); // trụ lõi, chỉ chiều sâu
    if (nguoi) {
      chan.rotation.set(0, -yaw, 0);
      chan.position.set(nguoi.x - b.x, 0, b.z - nguoi.z);
      lop(2);
    } else {
      canh.overrideMaterial = bong;
      lop(0);
      canh.overrideMaterial = null;
      lop(3); // bóng của vòng quấn trên tranh trụ
    }
    lop(0);
    gl.autoClear = true;
    if (nguoi) { g.drawImage(cv, 0, cv.height - H, W, H, o.x0, o.y0, W / tl, H / tl); return; }
    if (ra.width < W || ra.height < H) { ra.width = Math.max(ra.width, W); ra.height = Math.max(ra.height, H); }
    const c = ra.getContext('2d');
    c.globalCompositeOperation = 'copy';
    c.drawImage(cv, 0, cv.height - H, W, H, 0, 0, W, H);
    g.drawImage(ra, 0, 0, W, H, o.x0, o.y0, W / tl, H / tl);
  }

  return {
    khoi,
    /**
     * b: ctx.boss. nhin: hướng đầu, radian trong hệ game. tho: giây của nhịp thở, null là đứng yên.
     * nguoi: { x, z, hinh }, hinh là khung người vừa vẽ (nhanVat.hinh), hàm này tự đặt nó lên g. tru(g): vẽ tranh trụ lõi.
     * phong: { minX, maxX, minZ, maxZ } để đặt tấm neo sát vách, thiếu thì lấy chỗ neo.
     */
    ve(g, cam, b, { nhin = 0, tho = null, nguoi = null, phong = null, tru = () => {} } = {}) {
      const kep = (v, a, z) => (v <= a + 1 ? a : v >= z - 1 ? z : v);
      khoi.dat({ nhin, tho, neo: b.anchors.map((n) => ({ id: n.id, broken: n.broken, h: CAO_NEO, x: (phong ? kep(n.x, phong.minX, phong.maxX) : n.x) - b.x, z: (phong ? kep(n.z, phong.minZ, phong.maxZ) : n.z) - b.z })) });
      const s = PX_U * cam.scale();
      const p = cam.toScreen(b.x, b.z, 0);
      const o = { x0: p.x - KHUNG.x * s, x1: p.x + KHUNG.x * s, y0: p.y - KHUNG.len * s, y1: p.y + KHUNG.xuong * s };
      for (const n of b.anchors) if (!n.broken) { const q = cam.toScreen(n.x, n.z, CAO_NEO); o.x0 = Math.min(o.x0, q.x - 1.8 * s); o.x1 = Math.max(o.x1, q.x + 1.8 * s); o.y0 = Math.min(o.y0, q.y - 1.8 * s); o.y1 = Math.max(o.y1, q.y + 1.8 * s); }
      Object.assign(o, { x0: Math.max(0, o.x0), y0: Math.max(0, o.y0), x1: Math.min(SCREEN_W, o.x1), y1: Math.min(SCREEN_H, o.y1) });
      tru(g);
      const net = g.canvas.width / SCREEN_W;
      let tl = net;
      if (mayManCham()) tl = Math.min(tl, TRAN / Math.max(o.x1 - o.x0, o.y1 - o.y0));
      if (o.x1 - o.x0 >= 1 && o.y1 - o.y0 >= 1) ve(g, cam, b, o, tl);
      if (!nguoi) return;
      const h = nguoi.hinh;
      const canhPx = Math.ceil(h.canh * net);
      if (tam.width !== canhPx) tam.width = tam.height = canhPx;
      const m = tam.getContext('2d');
      m.setTransform(net, 0, 0, net, -h.x * net, -h.y * net);
      m.globalCompositeOperation = 'copy';
      m.drawImage(h.anh, h.x, h.y, h.canh, h.canh);
      m.globalCompositeOperation = 'destination-out';
      const P = cam.proj();
      if (P.depth(b.x, b.z) < P.depth(nguoi.x, nguoi.z)) tru(m); // người ở sau trụ thì trụ cũng che
      const giao = { x0: Math.max(o.x0, h.x), y0: Math.max(o.y0, h.y), x1: Math.min(o.x1, h.x + h.canh), y1: Math.min(o.y1, h.y + h.canh) };
      if (giao.x1 - giao.x0 >= 1 && giao.y1 - giao.y0 >= 1) ve(m, cam, b, giao, tl, nguoi);
      g.drawImage(tam, h.x, h.y, canhPx / net, canhPx / net);
    },
  };
}
