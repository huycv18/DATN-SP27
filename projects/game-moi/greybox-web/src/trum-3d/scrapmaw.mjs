// Scrapmaw 3D, bản mẫu (GD-163). Dùng chung ngữ cảnh WebGL và đồ nghề của người chơi (nhan-vat/index.mjs), vẽ thẳng 1x, viền bằng vỏ lật mặt.
// Thứ tự che: vẽ trọn con, rồi đặt lên hình người đã xóa chỗ bị phần gần hơn che. Phần gần lọc bằng một tấm chắn đứng qua chân người,
// chỉ ghi chiều sâu. Con vật chỉ vẽ ra màn một lần nên không có đường cắt, cả da lẫn viền.
import { PX_U, SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { mayManCham } from '../data/cai-dat.mjs';
import { RAD, NHOM, SO } from './so.mjs';
import { taoKhoi } from './khoi.mjs';
import { LOP_LOI } from './khoi-2.mjs';
import { createDongTac } from './dong-tac.mjs';
import { createDongTac2, createRoiTo, doiCho } from './dong-tac-2.mjs';
import { ROI } from './bang-dong-tac-2.mjs';

const TRAN = 1024; // px, cạnh khung lớn nhất trên điện thoại
const NET = 0.042; // u: 4 px ở 1920x1080 lúc đánh trùm (cỡ khung 5,7), camera gần thì dày theo như viền của hình 2D
const ngau = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); };

/** hv: { da, vo, loi, rang } ảnh hoa văn đã tải (anh/trum-3d/hv-*.webp). */
export function taoScrapmaw({ T, gl, k }, makeCanvas, hv = {}) {
  const canh = new T.Scene();
  const khoi = taoKhoi(T, k, hv, mayManCham() ? 16 : 32); // số cạnh quanh thân: ở cỡ điện thoại 16 cạnh đã không thấy gãy (Art)
  canh.add(khoi.goc);
  const chan = new T.Mesh(new T.PlaneGeometry(60, 60), khoi.sau); // tấm chắn đứng qua người
  chan.layers.set(2);
  canh.add(chan);
  const ong = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  const cum = [0, 1, 2].map((k) => { // ba cụm bụi mờ mép, vẽ sẵn một lần
    const c = makeCanvas(96, 96);
    const g = c.getContext('2d');
    for (let i = 0; i < 6; i++) {
      const [a, r] = [i * 1.05 + k * 2, i ? 13 + 9 * ngau(i + k * 7) : 24];
      const [x, y] = [48 + (i ? Math.cos(a) * 19 : 0), 50 + (i ? Math.sin(a) * 13 : 0)];
      const n = g.createRadialGradient(x - r * 0.25, y - r * 0.35, 0, x, y, r);
      for (const [o, m] of [[0, 'rgba(214,192,186,0.95)'], [0.55, 'rgba(168,142,148,0.8)'], [1, 'rgba(120,98,112,0)']]) n.addColorStop(o, m); // vật cảnh
      g.fillStyle = n;
      g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    return c;
  });
  const tam = makeCanvas(2, 2); // hình người đã xóa chỗ bị che
  const raLoi = makeCanvas(2, 2); // riêng viên pha lê
  const ra = makeCanvas(2, 2); // hình con vật của khung này. Lớp đèn của cảnh nhớ lại hình để dùng sau, nên không đưa thẳng canvas WebGL
  let dongTac = createDongTac();
  let dongTac2 = createDongTac2();
  let roiTo = null;
  let daPha2 = false; // trận đánh lại thì dựng máy động tác mới
  const gio = { dung: 0, ve: 0, chep: 0 }; // ms của khung vừa vẽ: tính hình, gọi WebGL, chép sang canvas
  // Một lượt vẽ cho mọi lớp: khối đặc trước (trụ và tấm chắn chỉ ghi chiều sâu nên xếp đầu), bóng trong suốt three.js tự vẽ sau.
  const veLop = (...ds) => { ong.layers.disableAll(); for (const n of ds) ong.layers.enable(n); gl.render(canh, ong); };
  chan.renderOrder = -1;
  const nam = (n) => n.z < -3; // tấm nam ở vách gần camera nhất, vẽ sau cùng
  let cu = null;
  let cuoi1 = null; // dáng pha 1 cuối cùng, để rời tổ nối tiếp từ đó
  let vongDap = null; // vòng bụi lúc đáp

  /** Vẽ phần trong khung o (px màn) ra góc dưới trái của canvas chung, rồi đặt lên g. nguoi: chỉ phần gần hơn người, dùng để xóa. */
  function ve(g, cam, b, o, tl, nguoi) {
    const t0 = performance.now();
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
    if (nguoi) {
      chan.rotation.set(0, -yaw, 0);
      chan.position.set(nguoi.x - b.x, 0, b.z - nguoi.z);
      veLop(0, 1, 2);
    } else veLop(0, 1, 3, 4); // 3: bóng của vòng quấn trên tranh trụ, 4: bóng trên sàn
    gl.autoClear = true;
    const t1 = performance.now();
    gio.ve += t1 - t0;
    if (nguoi) g.drawImage(cv, 0, cv.height - H, W, H, o.x0, o.y0, W / tl, H / tl);
    else {
      if (ra.width < W || ra.height < H) { ra.width = Math.max(ra.width, W); ra.height = Math.max(ra.height, H); }
      const c = ra.getContext('2d');
      c.globalCompositeOperation = 'copy';
      c.drawImage(cv, 0, cv.height - H, W, H, 0, 0, W, H);
      g.drawImage(ra, 0, 0, W, H, o.x0, o.y0, W / tl, H / tl);
    }
    gio.chep += performance.now() - t1;
  }

  // Lõi đang lộ: quầng xanh sau viên pha lê, rồi vẽ lại đúng viên đó đè lên quầng. Gọi ngay sau ve() vì dùng lại chiều sâu của lượt đó.
  function veLoi(g, cam, b, o, tl, nhip) {
    const c = khoi.choLoi;
    if (!c) return;
    const s = PX_U * cam.scale();
    const p = cam.toScreen(b.x + c[0], b.z + c[2], c[1]);
    const R = 1.5 * 0.72 * s;
    const nen = g.createRadialGradient(p.x, p.y, 0.15 * R, p.x, p.y, R);
    for (const [v, a] of [[0, 0.6], [0.5, 0.26], [1, 0]]) nen.addColorStop(v, `rgba(70,140,255,${a * nhip})`); // vật cảnh
    g.save();
    g.globalCompositeOperation = 'screen';
    g.fillStyle = nen;
    g.fillRect(p.x - R, p.y - R, R * 2, R * 2);
    g.restore();
    const [W, H] = [Math.ceil((o.x1 - o.x0) * tl), Math.ceil((o.y1 - o.y0) * tl)];
    const cv = gl.domElement;
    gl.setViewport(0, 0, W, H);
    gl.autoClear = false;
    gl.clear(true, false, false);
    veLop(LOP_LOI);
    gl.autoClear = true;
    const nua = 0.85 * s;
    const [x0, y0] = [Math.max(o.x0, p.x - nua), Math.max(o.y0, p.y - nua)];
    const [w, h] = [Math.floor((Math.min(o.x1, p.x + nua) - x0) * tl), Math.floor((Math.min(o.y1, p.y + nua) - y0) * tl)];
    if (w < 1 || h < 1) return;
    if (raLoi.width !== w || raLoi.height !== h) { raLoi.width = w; raLoi.height = h; }
    const k = raLoi.getContext('2d');
    k.globalCompositeOperation = 'copy';
    k.drawImage(cv, (x0 - o.x0) * tl, cv.height - H + (y0 - o.y0) * tl, w, h, 0, 0, w, h);
    g.drawImage(raLoi, 0, 0, w, h, x0, y0, w / tl, h / tl);
  }

  // Bụi hai mép vệt và mảnh vách lúc tay chạm. sau: lớp nằm dưới con vật.
  function veBui(g, cam, cham, time, sau) {
    const s = PX_U * cam.scale();
    for (const c of cham) {
      if (c.kieu === 'vong') { // bụi bật thành vòng quanh chỗ quét, chỗ đáp
        for (let i = 0; i < 44; i++) {
          if (ngau(i + 11) < 0.25) continue;
          const a = (i / 44) * Math.PI * 2 + ngau(i) * 0.2;
          const t = time - c.luc - 0.03 * ngau(i + 5);
          const to = 0.5 + 1.1 * ngau(i + 2) ** 2;
          const dai = 0.4 + 0.5 * to * ngau(i + 9);
          if (t < 0 || t > dai) continue;
          const u = t / dai;
          const xa = c.r + (0.3 + 0.9 * ngau(i + 7)) * (1 - (1 - u) ** 3);
          const [x, z] = [c.x + Math.cos(a) * xa, c.z + Math.sin(a) * xa];
          if ((cam.proj().depth(Math.cos(a), Math.sin(a)) > 0) !== sau) continue;
          const p = cam.toScreen(x, z, 0.1 + 0.6 * ngau(i + 21) * u);
          const canhBui = (0.45 + 0.9 * (1 - (1 - u) ** 2)) * to * s;
          g.globalAlpha = 0.9 * Math.min(1, u * 25) * (1 - u) ** 0.8;
          g.drawImage(cum[i % 3], p.x - canhBui / 2, p.y - canhBui / 2, canhBui, canhBui * 0.86);
        }
        continue;
      }
      const [ux, uz] = [Math.cos(c.goc), Math.sin(c.goc)];
      const quat = c.kieu === 'scrapmaw_whip';
      const moBong = 1 - Math.max(0, time - c.luc - 0.35) / 0.3; // bóng tiếp xúc giữa dải, nhấc tay lên thì tan
      if (sau && moBong > 0 && time >= c.luc) {
        g.fillStyle = '#120B1C'; // vật cảnh
        g.globalAlpha = 0.3 * moBong;
        for (const nua of [0.78, 0.66, 0.54]) { // ba lớp chồng cho mép mềm
          g.beginPath();
          for (const [d, n] of [[2.4, 1], [c.D * 0.68, 0.9], [c.D, 0.12], [c.D, -0.12], [c.D * 0.68, -0.9], [2.4, -1]]) { const p = cam.toScreen(c.x + ux * d - uz * n * nua, c.z + uz * d + ux * n * nua, 0); g.lineTo(p.x, p.y); }
          g.fill();
        }
      }
      const so = Math.round((c.D - 2.4) / 0.3);
      for (let i = 0; i < so * 2; i++) {
        if (ngau(i + 90) < 0.34) continue; // chỗ thưa chỗ dày
        const ben = i % 2 ? 1 : -1;
        const d = 2.6 + ((i >> 1) + 1.6 * ngau(i)) * 0.3;
        const t = time - c.luc + (quat ? 0.06 * (1 - (d - 2.6) / (c.D - 2.6)) : 0) - 0.02 * ngau(i + 12);
        const to = 0.5 + 1.1 * ngau(i + 2) ** 2; // phần lớn nhỏ, vài cụm to
        const dai = 0.35 + 0.45 * to * ngau(i + 9) + 0.12;
        if (t < 0 || t > dai) continue;
        const u = t / dai;
        const ng = ben * (0.4 + (0.35 + 0.75 * ngau(i + 5)) * (1 - (1 - u) ** 3));
        const x = c.x + ux * d - uz * ng; const z = c.z + uz * d + ux * ng;
        if ((cam.proj().depth(x - c.x - ux * d, z - c.z - uz * d) > 0) !== sau) continue; // mép xa nằm dưới tay, mép gần nằm trên
        const p = cam.toScreen(x, z, 0.1 + (0.25 + 0.6 * ngau(i + 21)) * u);
        const canhBui = (0.45 + 0.85 * (1 - (1 - u) ** 2)) * to * s;
        g.globalAlpha = 0.9 * Math.min(1, u * 25) * (1 - u) ** 0.8;
        g.drawImage(cum[i % 3], p.x - canhBui / 2, p.y - canhBui / 2, canhBui, canhBui * 0.86);
      }
      if (sau) continue;
      for (let i = 0; i < 11; i++) { // mảnh vách văng ngược về phòng
        const t = time - c.luc;
        const dai = 0.55 + 0.35 * ngau(i + 30);
        if (t < 0 || t > dai) continue;
        const [vd, vn, vh] = [-1.5 - 3.5 * ngau(i + 40), (ngau(i + 50) - 0.5) * 5, 2 + 3 * ngau(i + 60)];
        const d = c.D - 0.1 + vd * t; const ng = vn * t; const h = Math.max(0.05, 0.4 + vh * t - 7 * t * t);
        const p = cam.toScreen(c.x + ux * d - uz * ng, c.z + uz * d + ux * ng, h);
        const r = (0.07 + 0.09 * ngau(i + 70)) * s;
        g.globalAlpha = Math.min(1, (dai - t) / 0.15);
        g.fillStyle = i % 2 ? '#6F5B66' : '#A48C86'; // vật cảnh
        g.strokeStyle = '#1D1930'; // vật cảnh
        g.lineWidth = 0.02 * s;
        g.beginPath();
        for (let j = 0; j < 4; j++) { const a = j * 1.57 + t * 14 * (ngau(i) - 0.5) + i; g.lineTo(p.x + Math.cos(a) * r * (j % 2 ? 1 : 0.6), p.y + Math.sin(a) * r * (j % 2 ? 1 : 0.6)); }
        g.closePath(); g.fill(); g.stroke();
      }
    }
    g.globalAlpha = 1;
  }

  // Đâm càng mà vách ở quá tầm tay: sàn nứt chạy tiếp tới hết vệt, để chỗ không có tay vẫn thấy có đòn.
  function veVet(g, cam, v, time) {
    if (!v || v.den - v.tu < 0.4) return;
    const t = time - v.luc;
    if (t < 0 || t > 1.4) return;
    const [c, s] = [Math.cos(v.goc), Math.sin(v.goc)];
    const den = v.tu + (v.den - v.tu) * Math.min(1, t / 0.03);
    const k = PX_U * cam.scale();
    g.save();
    g.globalAlpha = Math.min(1, (1.4 - t) / 0.5);
    g.lineJoin = 'round';
    for (const [rong, mau] of [[0.2, '#1D1930'], [0.07, '#E0A35C']]) { // vật cảnh
      g.strokeStyle = mau; g.lineWidth = rong * k; g.beginPath();
      for (let i = 0, d = v.tu - 0.4; d < den; i++, d += 0.45) { const n = (ngau(i + 3) - 0.5) * 0.5; const p = cam.toScreen(v.x + c * d - s * n, v.z + s * d + c * n, 0); g.lineTo(p.x, p.y); }
      g.stroke();
    }
    g.restore();
  }

  function datNguoi(g, cam, b, o, tl, net, nguoi, tru, che) {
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
    if (che && giao.x1 - giao.x0 >= 1 && giao.y1 - giao.y0 >= 1) ve(m, cam, b, giao, tl, nguoi);
    g.drawImage(tam, h.x, h.y, canhPx / net, canhPx / net);
  }

  return {
    khoi, gio, dongTac,
    get dang() { return cu; },
    /** Dựng shader trước lúc gặp trùm, không thì khung đầu trong Cinder khựng hơn nửa giây. */
    dungSan: () => gl.compileAsync(canh, ong),
    /** Xác có đang che người không: điểm dò (px màn) nào nằm trong hình một vòng thân hay một cánh giáp gần camera hơn người. */
    cheNguoi(cam, b, pl, probes) {
      if (!cu?.dang?.cang) return false;
      const [s, P] = [PX_U * cam.scale(), cam.proj()];
      const sau = P.depth(pl.x, pl.z);
      return [...cu.dang.hang, ...Object.values(cu.dang.cang).flat()].some((q) => {
        if (P.depth(b.x + q[0], b.z + q[2]) >= sau) return false;
        const p = cam.toScreen(b.x + q[0], b.z + q[2], q[1]);
        return probes.some((o) => Math.hypot(o.x - p.x, o.y - p.y) < q[3] * s);
      });
    },
    /**
     * b: ctx.boss. them: { don, serial, mau, player, D, time, dt, giam, trungO } như capNhat ở dong-tac.mjs.
     * nguoi: { x, z, hinh }, hinh là khung người vừa vẽ (nhanVat.hinh), hàm này tự đặt nó lên g. tru(g): vẽ tranh trụ lõi.
     * tam(g, neo): vẽ tranh tấm neo. Tấm bắc và đông nằm sau xúc tu, tấm nam đứng trước tất cả vì vách đó gần camera nhất.
     */
    ve(g, cam, b, { nguoi = null, tru = () => {}, tam: veTam = () => {}, ...them }) {
      gio.ve = gio.chep = 0;
      const t0 = performance.now();
      const roi = b.state === 'transition' ? them.roi ?? 0 : null;
      if (['idle', 'p1'].includes(b.state) && daPha2) { dongTac = createDongTac(); dongTac2 = createDongTac2(); roiTo = null; daPha2 = false; }
      if (b.state !== 'idle' && b.state !== 'p1') daPha2 = true;
      const pha2 = roi === null ? ['p2', 'dead'].includes(b.state) : roi >= ROI.thao;
      let d;
      if (!pha2) {
        d = dongTac.capNhat({ boss: b, ...them, roi });
        khoi.datThan(d.dang, d);
        for (const id of Object.keys(SO.neo)) khoi.datXucTu(id, d.xucTu[id]);
        khoi.datCang(d.cang?.hang ?? null, d.cang?.huong, d.cang?.chum);
        roiTo = null;
        cuoi1 = d;
      } else {
        if (roi !== null && roi < ROI.dap) { // tháo khỏi trụ: một đường liền từ vòng quấn tới chỗ đáp
          if (!roiTo) { const c = cuoi1 ?? dongTac.capNhat({ boss: b, ...them, roi: ROI.thao }); if (!cuoi1) khoi.datThan(c.dang, c); roiTo = createRoiTo({ hang0: c.hang, dau0: khoi.tamMieng, mat0: c.mat, ngua0: SO.dau.ngua - c.cui, ham0: c.ham }); }
          d = { cham: [], ...roiTo.dang(roi), coTru: roi < ROI.roiTru };
        } else if (roi !== null) { // đáp xong, vươn lên gầm. Mô phỏng còn giữ thân ở tâm trụ tới giây 2
          d = dongTac2.capNhat({ ...them, boss: { ...b, x: b.x - ROI.cach, exposed: false }, don: null, faceDeg: roi < 1.55 ? 180 : (Math.atan2(them.player.z - b.z, them.player.x - b.x + ROI.cach) * 180) / Math.PI, D: (g) => them.D(g, -ROI.cach), roi });
          d = { ...d, dang: doiCho(d.dang, [-ROI.cach, 0]) };
        } else d = dongTac2.capNhat({ boss: b, ...them });
        khoi.datThan2(d.dang, { ...d, tru: b.core && [b.core.x - b.x, b.core.z - b.z] });
      }
      if (roi !== null && !vongDap && roi > 1.32) vongDap = { luc: them.time - (roi - 1.32), x: b.x - ROI.cach, z: b.z };
      if (roi === null && vongDap && them.time - vongDap.luc > 2) vongDap = null;
      cu = d;
      NHOM.forEach((ten, i) => { khoi.trang[i] = d.trang?.[ten] ?? 0; });
      // Khung vừa đủ quanh mọi vòng, và có vòng nào che người không.
      const s = PX_U * cam.scale();
      const P = cam.proj();
      const o = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity };
      const h = nguoi?.hinh;
      const sauNguoi = nguoi ? P.depth(nguoi.x, nguoi.z) : 0;
      let che = false;
      const xet = (ds, nua) => { for (let i = 0; i < ds.length; i += ds.length > 12 && i + 3 < ds.length ? 3 : 1) {
        const q = ds[i];
        const p = cam.toScreen(b.x + q[0], b.z + q[2], q[1]);
        const r = (q[3] + nua) * s;
        if (p.x - r < o.x0) o.x0 = p.x - r; if (p.x + r > o.x1) o.x1 = p.x + r; if (p.y - r < o.y0) o.y0 = p.y - r; if (p.y + r > o.y1) o.y1 = p.y + r;
        if (h && !che && p.x + r > h.x && p.x - r < h.x + h.canh && p.y + r > h.y && p.y - r < h.y + h.canh && P.depth(b.x + q[0], b.z + q[2]) - q[3] - nua < sauNguoi) che = true;
      } };
      if (pha2) {
        xet(d.dang.hang, 0.75 + 0.7 * d.vo); // gai lưng, hai cánh vỏ bật
        if ((d.moc ?? 1) > 0) for (const ds of Object.values(d.dang.cang)) xet(ds, 0.35);
      } else {
        xet(d.hang, 0.45);
        xet(d.hang.slice(-6), 0.9); // miệng, vỏ và cáp trên gáy
        for (const ds of Object.values(d.xucTu)) if (ds) xet(ds, 0.25);
        if (d.cang) xet(d.cang.hang, 0.9);
      }
      Object.assign(o, { x0: Math.max(0, o.x0), y0: Math.max(0, o.y0), x1: Math.min(SCREEN_W, o.x1), y1: Math.min(SCREEN_H, o.y1 + 0.6 * s) });
      gio.dung = performance.now() - t0;
      const tamO = (n) => ({ ...n, x: n.x + d.rungTam, z: n.z + d.rungTam });
      for (const n of b.anchors) if (!nam({ z: n.z - b.z })) veTam(g, tamO(n));
      const cham = vongDap ? [...d.cham, { kieu: 'vong', r: 2.6, ...vongDap }] : d.cham;
      veVet(g, cam, d.vet, them.time);
      veBui(g, cam, cham, them.time, true);
      tru(g);
      const net = g.canvas.width / SCREEN_W;
      let tl = net;
      if (mayManCham()) tl = Math.min(tl, TRAN / Math.max(o.x1 - o.x0, o.y1 - o.y0));
      if (o.x1 - o.x0 >= 1 && o.y1 - o.y0 >= 1) { ve(g, cam, b, o, tl); if ((d.nac ?? 0) < 4) veLoi(g, cam, b, o, tl, d.sangLoi ?? 1); }
      if (nguoi) datNguoi(g, cam, b, o, tl, net, nguoi, tru, che);
      for (const n of b.anchors) if (nam({ z: n.z - b.z })) veTam(g, tamO(n));
      veBui(g, cam, cham, them.time, false);
    },
  };
}
