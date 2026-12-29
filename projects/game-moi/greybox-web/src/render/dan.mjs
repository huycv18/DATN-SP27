// Vẽ ảnh thử lên canvas: sprite, khối ghép từ hai texture, sàn, và nướng hiệu ứng lớp sâu.
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { path, screenPoly } from './khoi.mjs';
import { textureMatrix, textureOffset, shiftMatrix, cellVariant, cellOffset } from './anh.mjs';
import { MAU } from './mau.mjs';
import { MEP_PHAN, MEP_SANG, nightColor, nightFill, vatFill } from './dem.mjs';
import { createPhu, laLon, nong } from './nong.mjs';
import { hang } from '../core/hang-cho.mjs';
import { tungPhan } from '../core/tung-phan.mjs';
import { mayCham } from '../data/cai-dat.mjs';
import { dan } from './ghep-hinh.mjs';

// Mặt trên giữ nguyên. Mặt bên tối dần từ trái sang phải màn: ở góc 45 mặt trái còn 82%, mặt phải còn 56%.
// formula: độ sáng hai mặt do Art đặt.
const darkness = (proj, nx, nz, formula) => {
  const [trai, phai] = formula ? [1 - formula.left, 1 - formula.right] : [0.18, 0.44];
  return (trai + phai) / 2 + ((phai - trai) / 2) * Math.SQRT2 * (proj.side(nx, nz) / Math.hypot(nx, nz));
};

// Bao lồi của các điểm màn, để kẻ viền ngoài của một khối hộp.
export function hull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const out = [];
    for (const p of list) {
      while (out.length > 1 && cross(out[out.length - 2], out[out.length - 1], p) <= 1e-9) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...half(sorted), ...half([...sorted].reverse())];
}

const DAI_VIEN = 96; // px mỗi dải viền

export function createPainter(g, makeCanvas) {
  const patterns = new WeakMap();
  const phu = createPhu();
  const patternOf = (img) => {
    if (!patterns.has(img)) patterns.set(img, g.createPattern(img, 'repeat'));
    return patterns.get(img);
  };
  // Ảnh pha màu đêm, làm một lần cho mỗi mức tối. painter.night > 0 thì sprite và khối lấy ảnh này.
  let night = 0;
  // Vật cản ban đêm lấy bản riêng (GD-139), ghi vào mức tối: +1 có ánh hắt, +2 thêm mép trên (chỉ hình rời, texture lát thì không).
  let vat = false;
  const muc = (level, mep = 0) => (level && vat ? level + 1 + mep : level);
  const tintedBy = new WeakMap(); // img -> Map mức tối -> canvas. Vật ở xa trạm tối hơn, nên một hình có thể cần vài mức cùng lúc
  const phaDem = (img, level) => {
    if (img.manh) return { ...img, canvas: phaDem(img.canvas, level) };
    const canvas = makeCanvas(img.width, img.height);
    const c = canvas.getContext('2d');
    const kieu = Math.floor(level);
    c.drawImage(img, 0, 0);
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = kieu ? vatFill(level - kieu) : nightFill(level);
    c.fillRect(0, 0, img.width, img.height);
    if (kieu === 2) { // dải mép trên: hình đã tối trừ đi chính nó dời xuống, cộng lại lên hình
      const mep = makeCanvas(img.width, img.height);
      const m = mep.getContext('2d');
      m.drawImage(canvas, 0, 0);
      m.globalCompositeOperation = 'destination-out';
      m.drawImage(canvas, 0, Math.max(3, Math.round(img.height * MEP_PHAN)));
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = MEP_SANG;
      c.drawImage(mep, 0, 0);
      c.globalAlpha = 1;
      mep.width = mep.height = 0;
    }
    return canvas;
  };
  // Khung này hết giờ thì lấy bản có mức tối gần nhất, chưa có bản nào thì hình rỗng: để trống một hai khung chứ không chớp sáng giữa đêm.
  let rong = null;
  const gan = (cac, level) => cac.filter(Number.isFinite).sort((a, b) => Math.abs(a - level) - Math.abs(b - level))[0];
  const YEN = 500; // ms không cần mức tối nào mới thì coi là đêm đã ổn định, chờ lâu hơn thì lúc ra bến giữ cả hai bản
  function tinted(img, level) {
    if (!level) {
      const cua = img.manh && tintedBy.get(img);
      if (cua) cua.tu = performance.now(); // bản gốc còn đang dùng
      if (!img.mat) return img;
      nong.layGoc(img);
      return cua.get(gan([...cua.keys()], 0));
    }
    if (!nong.canh(img)) { // vật rời: bản pha màu nằm trong mức trần của canvas phụ
      const co = phu.lay(img, level, () => hang.lam(() => phaDem(img, level)));
      if (co) return co;
      const g2 = gan(phu.khoa(img), level);
      return g2 === undefined ? (rong ??= makeCanvas(1, 1)) : phu.lay(img, g2);
    }
    let cua = tintedBy.get(img); // hình cảnh do kho giữ: bản pha màu thả cùng lúc với nó
    if (!cua) tintedBy.set(img, cua = new Map());
    if (!cua.has(level)) {
      if (img.mat) { nong.layGoc(img); return cua.get(gan([...cua.keys()], level)); }
      const canvas = hang.lam(() => phaDem(img, level));
      if (!canvas) return cua.get(gan([...cua.keys()], level)) ?? (rong ??= makeCanvas(1, 1));
      if (cua.size > 3) for (const [l, c] of cua) { cua.delete(l); const v = c.canvas ?? c; v.width = v.height = 0; } // đổi ngày đêm thì bỏ bộ cũ
      cua.set(level, canvas);
      cua.tu = performance.now();
      nong.kem(img, canvas.canvas ?? canvas);
      if (img.manh) nong.thaGoc(img); // pha xong là thả gốc ngay: mức tối không đổi suốt đêm, chờ thì lúc ra bến giữ cả hai bản. Cần lại thì layGoc lo
    } else if (img.manh && !img.mat && performance.now() - cua.tu > YEN) nong.thaGoc(img); // đêm chỉ cần bản pha màu (GD-130)
    return cua.get(level);
  }
  const dems = [];
  /** Bản sao của img tô đè một màu, vào canvas đệm thứ i. Chỉ dùng cho hình ghép sống (Scrapmaw). */
  function phuMau(img, mau, i) {
    const c = dems[i] ??= makeCanvas(img.width, img.height);
    if (c.width !== img.width || c.height !== img.height) { c.width = img.width; c.height = img.height; }
    const x = c.getContext('2d');
    x.globalCompositeOperation = 'copy';
    x.drawImage(img, 0, 0);
    x.globalCompositeOperation = 'source-atop';
    x.fillStyle = mau;
    x.fillRect(0, 0, c.width, c.height);
    return c;
  }
  const place = (cam) => {
    const k = cam.scale();
    const proj = cam.proj();
    const offX = proj.X(cam.x, cam.z);
    const offY = proj.Y(cam.x, cam.z);
    return { k, X: (x) => (x - offX) * k + SCREEN_W / 2, Y: (y) => (y - offY) * k + SCREEN_H / 2 };
  };

  // Ô (một lần lặp của texture) trên một mặt khối dùng biến thể nào. u0..u1, v0..v1 tính bằng px texture.
  const picks = new Map();
  function cellsOn(entry, part, id, face, [u0, u1], [v0, v1]) {
    const img = entry[part];
    const key = `${entry.name}|${id}|${face}|${u0}|${u1}|${v0}|${v1}`;
    let list = picks.get(key);
    if (!list) {
      list = [];
      for (let i = Math.floor(u0 / img.width); i * img.width < u1 - 0.5; i++) {
        for (let j = Math.floor(v0 / img.height); j * img.height < v1 - 0.5; j++) {
          const other = entry.cells[cellVariant(entry.cells, id, face, i, j)]?.[part];
          if (other) list.push({ img: other, x: i * img.width, y: j * img.height, w: img.width, h: img.height });
        }
      }
      if (picks.size > 4000) picks.clear();
      picks.set(key, list);
    }
    return list;
  }

  // Tô đa giác màn bằng texture theo ma trận m (tọa độ màn cơ sở), tô đè các ô biến thể, rồi phủ tối một lần.
  function fill(cam, pts, img, m, dark = 0, cells = []) {
    const { k, X, Y } = place(cam);
    const transform = { a: m.a * k, b: m.b * k, c: m.c * k, d: m.d * k, e: X(m.e), f: Y(m.f) };
    const paint = (source) => {
      const pattern = patternOf(tinted(source, muc(night)));
      pattern.setTransform(transform);
      g.fillStyle = pattern;
      g.fill();
    };
    path(g, pts);
    paint(img);
    if (cells.length) {
      g.save();
      g.clip();
      for (const c of cells) {
        path(g, [[c.x, c.y], [c.x + c.w, c.y], [c.x + c.w, c.y + c.h], [c.x, c.y + c.h]]
          .map(([u, v]) => [transform.a * u + transform.c * v + transform.e, transform.b * u + transform.d * v + transform.f]));
        paint(c.img);
      }
      g.restore();
      path(g, pts);
    }
    if (!dark) return;
    g.save();
    g.globalAlpha *= dark;
    g.fillStyle = '#000000';
    g.fill();
    g.restore();
  }

  let formula = null;
  const net = (cam) => {
    g.strokeStyle = formula?.line ?? MAU.ink;
    g.lineWidth = formula ? Math.max(2, formula.lineWidth * 108 * cam.scale()) : 2;
    g.lineJoin = 'round';
    g.lineCap = 'round';
  };
  const outline = (cam, pts) => {
    path(g, pts);
    net(cam);
    g.lineJoin = 'round';
    g.stroke();
  };

  // Bóng đen nới ra pad px của một ảnh, vẽ lót dưới ảnh thành viền ngoài. Tính một lần cho mỗi cỡ viền.
  // Hình lớn thì vẽ chồng 8 lần cả tấm mất hơn 40 ms bằng CPU, nên làm từng dải qua hàng chờ (GD-130).
  const dangDung = new WeakMap(); // hình -> Map khóa -> { canvas, xong }
  function* dungTungDai(img, canvas, ve) {
    const c = canvas.getContext('2d');
    for (let y = 0; y < canvas.height && img.width; y += DAI_VIEN) {
      const cao = Math.min(DAI_VIEN, canvas.height - y);
      c.save();
      c.beginPath();
      c.rect(0, y, canvas.width, cao);
      c.clip();
      ve(c, y, cao);
      c.restore();
      if (mayCham()) c.getImageData(0, y, 1, 1); // ép tô ngay, không thì trình duyệt ghi nợ rồi tô hết một lần lúc hình được vẽ
      yield;
    }
  }
  /** Dựng dần một canvas làm từ img, gọi lại mỗi khung tới khi khác null. ve(c, y, cao): vẽ dải đang cắt. */
  function dungLon(img, khoa, w, h, ve) {
    const cua = dangDung.get(img) ?? dangDung.set(img, new Map()).get(img);
    let v = cua.get(khoa);
    if (!v) {
      cua.set(khoa, v = { canvas: makeCanvas(w, h), xong: false });
      const viec = tungPhan(dungTungDai(img, v.canvas, ve));
      hang.xep(() => { const con = viec.tiep(); v.xong = !con; return con; }, { gap: true });
    }
    if (!v.xong) return null;
    cua.delete(khoa);
    return v.canvas;
  }
  const vienLon = (img, pad, mau) => dungLon(img, `${pad}|${mau}`, img.width + pad * 2, img.height + pad * 2, (c, y, cao) => {
    for (let i = 0; i < 8; i++) c.drawImage(img, pad + Math.cos((i * Math.PI) / 4) * pad, pad + Math.sin((i * Math.PI) / 4) * pad);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = mau;
    c.fillRect(0, y, img.width + pad * 2, cao);
  });
  const leVien = (img, box) => Math.max(1, Math.round((2 * img.width) / (box.x1 - box.x0))); // viền dày 2 px màn cơ sở
  const TO_CO = 4e6; // px, bản co lớn hơn thì thôi giữ, 16 MB một tấm
  // Vẽ bằng CPU thì co một hình lớn và viền của nó từ cỡ gốc mất 3 ms mỗi khung. Giữ bản đã co đúng cỡ màn rồi chép ở điểm ảnh chẵn, như tấm đệm sàn (cuon.mjs).
  const YEN_CO = 160; // ms camera giữ nguyên cỡ thì mới co sẵn, đang phóng thì vẽ thẳng
  const daCo = createPhu();
  let coCu = { s: 0, tu: 0 };
  function coSan(img, box, ringed, k, X, Y) {
    const net = g.canvas.width / SCREEN_W;
    const s = k * net;
    if (coCu.s !== s) coCu = { s, tu: performance.now() };
    if (performance.now() - coCu.tu < YEN_CO) return false;
    const [w, h] = [(box.x1 - box.x0) * s, (box.y1 - box.y0) * s];
    if (w * h > TO_CO) return false;
    const le = Math.ceil(ringed ? (leVien(img, box) * w) / img.width : 0) + 1;
    const khoa = `${s}|${ringed}|${muc(night, 1)}`;
    const san = daCo.lay(img, khoa, () => { // có rồi thì thôi chạm tới viền và bản pha màu, để kho thả chúng
      const vien = ringed ? ringOf(img, leVien(img, box)) : null;
      const anh = tinted(img, muc(night, 1));
      if (vien === rong || anh === rong) return null; // còn thiếu thì vẽ như thường
      return dungLon(img, `co|${khoa}`, Math.ceil(w) + le * 2, Math.ceil(h) + le * 2, (v) => {
        if (vien?.width) { const p = (leVien(img, box) * w) / img.width; v.drawImage(vien, le - p, le - p, (vien.width * w) / img.width, (vien.height * h) / img.height); }
        if (anh.width) dan(v, anh, le, le, w, h);
      });
    });
    if (!san) return false;
    const cho = (v, goc, nua) => Math.round(v * s) - Math.round((nua - goc) * net) + nua * net - le; // làm tròn y như tấm đệm sàn, để bay không rung so với sàn
    g.drawImage(san, cho(box.x0, X(0), SCREEN_W / 2) / net, cho(box.y0, Y(0), SCREEN_H / 2) / net, san.width / net, san.height / net);
    return true;
  }
  let dom = null; // tờ dùng lại cho đốm sáng quanh chỗ trúng
  // Khung này hết giờ thì trả hình rỗng, viền hiện ở khung sau.
  function ringOf(img, pad, mau = MAU.ink) {
    return phu.lay(img, `${pad}|${mau}`, () => (laLon(img) && globalThis.requestAnimationFrame ? vienLon(img, pad, mau) : hang.lam(() => {
      const canvas = makeCanvas(img.width + pad * 2, img.height + pad * 2);
      const c = canvas.getContext('2d');
      for (let i = 0; i < 8; i++) c.drawImage(img, pad + Math.cos((i * Math.PI) / 4) * pad, pad + Math.sin((i * Math.PI) / 4) * pad);
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = mau;
      c.fillRect(0, 0, canvas.width, canvas.height);
      return canvas;
    }))) ?? (rong ??= makeCanvas(1, 1));
  }

  return {
    fill,
    tinted: (img, level) => tinted(img, muc(level)),
    get night() { return night; },
    set vat(co) { vat = co; },
    hat: Object.assign((mau, level) => nightColor(mau, level), { vat: () => vat && night > 0 }), // thân tàu tự phủ tối khi là vật cản ban đêm
    set night(level) { night = level; },
    set formula(f) { formula = f; },
    /** Xin trước hình và viền của nó. Trả true khi còn thiếu. */
    cho(img, box, ringed = false) {
      const san = nong.lay(img);
      return nong.laTrong(san) || (ringed && laLon(san) && ringOf(san, leVien(san, box)) === rong);
    },
    // box là khung trong tọa độ màn cơ sở. ringed: thêm viền ngoài 2 px ở size 5.
    // nhip: chuyển động của Driftlife { dx, dy, xoay, sx, sy, uon, pha } theo u, lat: lật ngang, loe: 0 đến 1 chớp trắng khi trúng đòn, tai: { x, y, r } px màn thì chỉ sáng quanh đó, vien: { mau, muc } viền sáng ngoài hình, sam: 0 đến 1 tối đi.
    sprite(cam, img, box, alpha = 1, ringed = false, { nhip = null, lat = false, loe = 0, sam = 0, tai = null, vien = null } = {}) {
      // Cả viền cũng làm từ bản đã giải nén, đừng bắt trình duyệt giải nén file gốc trong khung vẽ. Hình đã cắt mảnh thì để nguyên: qua nong() là ghép lại cả tấm mỗi khung.
      if (!img.manh && !img.song) img = laLon(img) ? nong.lay(img) : nong(img);
      if (nong.laTrong(img)) return;
      const { k, X, Y } = place(cam);
      const moCu = g.globalAlpha;
      if (nhip || lat || loe || sam || vien || img.song) g.save(); // hình đứng yên chỉ đổi độ mờ, trả lại bằng tay: save() mỗi hình tích thành hàng trăm MB rác (GD-129)
      g.globalAlpha = moCu * alpha;
      if (nhip || lat || loe || sam || vien || img.song) {
        const unit = (box.x1 - box.x0) / img.width;
        const u = 108 * k;
        const n = nhip ?? { dx: 0, dy: 0, xoay: 0, sx: 1, sy: 1, uon: 0 };
        const [gx, gy] = [(X(box.x0) + X(box.x1)) / 2 + n.dx * u, (Y(box.y0) + Y(box.y1)) / 2 - n.dy * u];
        g.translate(gx, gy);
        g.rotate(n.xoay);
        g.scale(n.sx * (lat ? -1 : 1), n.sy);
        const dat = (anh, pad) => {
          if (anh === rong) return;
          const [w, h] = [anh.width * unit * k, anh.height * unit * k];
          if (!n.uon && !n.cang) { g.drawImage(anh, -w / 2, -h / 2, w, h); return; }
          const lat_ = 14; // chẻ dọc thân, mỗi lát nhấp nhô lệch pha
          for (let i = 0; i < lat_; i++) {
            const [a, b] = [Math.floor((i * anh.width) / lat_), Math.floor(((i + 1) * anh.width) / lat_)];
            const doc_ = (a - pad) / img.width;
            // cang: dây căng rung, hai đầu (vách, thân) đứng yên
            const y = n.cang ? Math.sin(Math.PI * Math.min(1, Math.max(0, doc_ + 0.5 / lat_))) * Math.sin(n.pha) * n.cang * u : Math.sin(n.pha + doc_ * 6) * n.uon * u;
            g.drawImage(anh, a, 0, b - a, anh.height, -w / 2 + a * unit * k, -h / 2 + y, (b - a) * unit * k + 0.6, h);
          }
        };
        const pad = Math.max(1, Math.round(2 / unit));
        // Viền của hình ghép sống: tô đặc một bản rồi vẽ lệch tám hướng, mỗi khung.
        const vienSong = (px, mau) => {
          const bong = phuMau(img, mau, 0);
          const [w, h] = [img.width * unit * k, img.height * unit * k];
          for (let i = 0; i < 8; i++) g.drawImage(bong, -w / 2 + Math.cos((i * Math.PI) / 4) * px * k, -h / 2 + Math.sin((i * Math.PI) / 4) * px * k, w, h);
        };
        if (vien) { const day = pad * 2; g.save(); g.globalAlpha *= vien.muc; if (img.song) vienSong(4, vien.mau); else dat(ringOf(img, day, vien.mau), day); g.restore(); }
        // Viền của hình ghép là tám lượt tô chồng: lúc đang mờ thì dồn thành bóng gần đen, nên bỏ viền (mục 1, Art).
        if (ringed) { if (!img.song) dat(ringOf(img, pad), pad); else if (alpha >= 1) vienSong(2, MAU.ink); }
        const toi = muc(night, 1);
        dat(!img.song ? nong(tinted(img, toi)) : toi ? phuMau(img, nightFill(toi), 1) : img, 0);
        if (sam && !img.song) { g.save(); g.globalAlpha *= sam; dat(ringOf(img, 0, MAU.sky), 0); g.restore(); } // hình ghép sống đã tô trong khop.mjs
        if (loe) {
          g.globalAlpha *= loe;
          const trang = img.song ? phuMau(img, '#FFFFFF', 2) : ringOf(img, 0, '#FFFFFF');
          if (!tai) dat(trang, 0);
          else { // chỉ giữ phần trắng quanh chỗ trúng
            dom ??= makeCanvas(1, 1);
            if (dom.width < img.width || dom.height < img.height) { dom.width = Math.max(dom.width, img.width); dom.height = Math.max(dom.height, img.height); }
            const c = dom.getContext('2d');
            const [cx, cy, r] = [img.width / 2 + ((tai.x - gx) * (lat ? -1 : 1)) / (unit * k), img.height / 2 + (tai.y - gy) / (unit * k), tai.r / (unit * k)];
            const nen = c.createRadialGradient(cx, cy, 0, cx, cy, r);
            nen.addColorStop(0, '#FFFFFF');
            nen.addColorStop(1, '#FFFFFF00');
            c.globalCompositeOperation = 'copy';
            c.fillStyle = nen;
            c.fillRect(0, 0, img.width, img.height);
            c.globalCompositeOperation = 'destination-in';
            c.drawImage(trang, 0, 0);
            g.drawImage(dom, 0, 0, img.width, img.height, (-img.width * unit * k) / 2, (-img.height * unit * k) / 2, img.width * unit * k, img.height * unit * k);
          }
        }
        g.restore();
        return;
      }
      if (mayCham() && g.globalAlpha === 1 && !img.manh && laLon(img) && coSan(img, box, ringed, k, X, Y)) { g.globalAlpha = moCu; return; }
      if (ringed) {
        const unit = (box.x1 - box.x0) / img.width; // đơn vị màn cơ sở cho 1 px ảnh
        const pad = leVien(img, box);
        const ring = ringOf(img, pad);
        g.drawImage(ring, X(box.x0 - pad * unit), Y(box.y0 - pad * unit), ring.width * unit * k, ring.height * unit * k);
      }
      const anh = tinted(img, muc(night, 1));
      dan(g, anh.manh ? anh : nong(anh), X(box.x0), Y(box.y0), (box.x1 - box.x0) * k, (box.y1 - box.y0) * k);
      g.globalAlpha = moCu;
    },
    // Hộp { x, z, w, d, rotDeg } cao h: hai mặt bên thấy được rồi tới mặt trên. poly là đáy ngược chiều kim đồng hồ.
    // Không kẻ cạnh bên trong, ringed thì kẻ một viền bao ngoài.
    // o.whole: khối là một lát của thân lớn hơn { id, x, z, w, d, rotDeg }: vân liền qua các lát, chỉ kẻ mép dọc theo thân.
    block(cam, entry, o, poly, h, id = o.id, ringed = true) {
      const points = [];
      const period = (img) => ({ u: img.width / entry.pxPerU, v: img.height / entry.pxPerU });
      const off = textureOffset(o.whole?.id ?? id, period(entry.top), period(entry.side));
      const proj = cam.proj();
      for (let i = 0; i < poly.length; i++) {
        let p = poly[i];
        let q = poly[(i + 1) % poly.length];
        const nx = q[1] - p[1];
        const nz = -(q[0] - p[0]);
        if (!proj.facing(nx, nz)) continue; // mặt quay đi
        if (proj.side(p[0], p[1]) > proj.side(q[0], q[1])) [p, q] = [q, p]; // p là đầu bên trái trên màn
        const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
        const du = cellOffset(off.side, len, entry.side.width / entry.pxPerU, entry.cells);
        // Mặt bên chỉ lệch ngang: mép trên của ảnh luôn nằm ở mép trên của khối.
        const m = shiftMatrix(textureMatrix(entry.pxPerU, [p[0], p[1], h], [(q[0] - p[0]) / len, (q[1] - p[1]) / len, 0], [0, 0, -1], proj), entry.pxPerU, du);
        const low = screenPoly(cam, [p, q], 0);
        const top = screenPoly(cam, [p, q], h);
        const face = [low[0], low[1], top[1], top[0]];
        // Mặt gắn theo khối (cạnh thứ i), nên xoay camera không đổi hình.
        const cells = entry.cells && cellsOn(entry, 'side', id, i, [du * entry.pxPerU, (len + du) * entry.pxPerU], [0, h * entry.pxPerU]);
        fill(cam, face, entry.side, m, darkness(proj, nx, nz, formula), cells || []);
        if (o.whole && ringed && i % 2 === 0) { net(cam); path(g, face); g.stroke(); } // cạnh 0 và 2 chạy dọc thân
        points.push(...face);
      }
      const rot = ((o.rotDeg ?? 0) * Math.PI) / 180;
      const ux = [Math.cos(rot), Math.sin(rot)];
      const uz = [-Math.sin(rot), Math.cos(rot)];
      const t = o.whole ?? o;
      const corner = [t.x - (t.w / 2) * ux[0] + (t.d / 2) * uz[0], t.z - (t.w / 2) * ux[1] + (t.d / 2) * uz[1], h];
      const top = screenPoly(cam, poly, h);
      const tu = cellOffset(off.u, o.w, entry.top.width / entry.pxPerU, entry.cells);
      const tv = cellOffset(off.v, o.d, entry.top.height / entry.pxPerU, entry.cells);
      const cells = entry.cells && cellsOn(entry, 'top', id, 'top', [tu * entry.pxPerU, (o.w + tu) * entry.pxPerU], [tv * entry.pxPerU, (o.d + tv) * entry.pxPerU]);
      fill(cam, top, entry.top, shiftMatrix(textureMatrix(entry.pxPerU, corner, [ux[0], ux[1], 0], [-uz[0], -uz[1], 0], proj), entry.pxPerU, tu, tv), 0, cells || []);
      points.push(...top);
      if (o.whole && ringed) {
        net(cam);
        for (const [a, b] of [[top[0], top[1]], [top[2], top[3]]]) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      } else if (ringed) outline(cam, hull(points));
    },
    // Sàn phẳng ở độ cao h. along là hướng [x, z] của trục ngang ảnh, origin là một góc trên trái.
    floor(cam, img, pxPerU, poly, h, origin, along = [1, 0]) {
      const m = textureMatrix(pxPerU, [origin[0], origin[1], h], [along[0], along[1], 0], [along[1], -along[0], 0], cam.proj());
      fill(cam, screenPoly(cam, poly, h), img, m);
    },
    // Bản lật ngang của một ảnh đã nướng, cho mảnh lớp sâu.
    mirror(img) {
      const canvas = makeCanvas(img.width, img.height);
      const c = canvas.getContext('2d');
      c.translate(img.width, 0);
      c.scale(-1, 1);
      c.drawImage(img, 0, 0);
      return canvas;
    },
    // Ảnh của lớp sâu chịu cùng nhòe, bão hòa, độ sáng, sương như khối của lớp. factor là tỉ lệ thu.
    bake(img, profile, factor, blurScale) {
      const canvas = makeCanvas(Math.max(1, Math.round(img.width * factor)), Math.max(1, Math.round(img.height * factor)));
      const c = canvas.getContext('2d');
      c.filter = `blur(${(profile.Blur ?? 0) * blurScale}px) saturate(${profile.Saturation ?? 100}%) brightness(${profile.BrightnessCap ?? 100}%)`;
      c.drawImage(img, 0, 0, canvas.width, canvas.height);
      c.filter = 'none';
      c.globalCompositeOperation = 'source-atop';
      c.globalAlpha = (profile.Fog ?? 0) / 100;
      c.fillStyle = MAU.sky;
      c.fillRect(0, 0, canvas.width, canvas.height);
      return canvas;
    },
    // Phần không trong suốt của ảnh, để tính mức che của L0. Không đọc được thì lấy 0,6.
    opaqueShare(img) {
      const n = 32;
      const c = makeCanvas(n, n).getContext('2d');
      c.drawImage(img, 0, 0, n, n);
      const data = c.getImageData?.(0, 0, n, n)?.data;
      if (!data) return 0.6;
      let sum = 0;
      for (let i = 3; i < data.length; i += 4) sum += data[i] / 255;
      return sum / (n * n);
    },
  };
}
