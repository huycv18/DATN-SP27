// Khoáng sản khai thác xong thì vỡ: hình node cắt thành mảnh ghép khít, bung ra, trôi chậm rồi tan (Lead 2026-12-25).
// Chỉ là hình, không chạm mô phỏng. Số ở ThamSoDon, bảng NodeBreakVisual. Kiểu cắt theo mã node nên phát lại vẫn khớp.
import { createRng, hashSeed } from '../core/rng.mjs';
import { path } from './khoi.mjs';

const DAY_NET = 5; // px hình gốc, mép gãy
const MAU_GAY = 'rgba(24,20,44,0.85)'; // vật cảnh
const LECH_XA = 0.45; // phần hướng bung nghiêng ra xa người khoan

/** Cắt khung w x h thành n mảnh khít nhau, mép gãy gập giữa cạnh: [{ x, y, diem, gay }]. x, y là tâm mảnh, gay là các đoạn mép gãy. */
export function catManh(r, w, h, n) {
  const tam = Array.from({ length: n }, (_, i) => {
    const a = (i / (n - 1)) * Math.PI * 2 + r.range(-0.3, 0.3);
    const xa = i === n - 1 ? 0.08 : r.range(0.42, 0.62);
    return { x: w * (0.5 + (Math.cos(a) * xa) / 2), y: h * (0.5 + (Math.sin(a) * xa) / 2) };
  });
  const lech = new Map(); // cạnh chung của hai mảnh gập cùng một chỗ
  const gap = (i, j) => { const k = Math.min(i, j) * 100 + Math.max(i, j); if (!lech.has(k)) lech.set(k, r.range(-0.16, 0.16)); return lech.get(k) * (i < j ? 1 : -1); };
  return tam.map((t, i) => {
    // Mỗi đỉnh nhớ mảnh kề của cạnh đi từ nó, -1 là mép khung.
    let v = [[0, 0, -1], [w, 0, -1], [w, h, -1], [0, h, -1]];
    tam.forEach((o, j) => {
      if (j === i) return;
      const [nx, ny, c] = [o.x - t.x, o.y - t.y, (o.x ** 2 + o.y ** 2 - t.x ** 2 - t.y ** 2) / 2];
      const ngoai = (p) => p[0] * nx + p[1] * ny - c;
      const ra = [];
      v.forEach((p, k) => {
        const q = v[(k + 1) % v.length];
        const [a, b] = [ngoai(p), ngoai(q)];
        if (a <= 0) ra.push(p);
        if (a <= 0 !== b <= 0) { const s = a / (a - b); ra.push([p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, a <= 0 ? j : p[2]]); }
      });
      v = ra;
    });
    const diem = [];
    const gay = [];
    v.forEach((p, k) => {
      const q = v[(k + 1) % v.length];
      diem.push([p[0], p[1]]);
      if (p[2] < 0) return;
      const s = gap(i, p[2]);
      const m = [(p[0] + q[0]) / 2 + (q[1] - p[1]) * s, (p[1] + q[1]) / 2 - (q[0] - p[0]) * s];
      diem.push(m);
      gay.push([[p[0], p[1]], m, [q[0], q[1]]]);
    });
    return { ...t, diem, gay };
  });
}

/** Trạng thái của một mảnh lúc t giây: { xa (u), xoay, co, mo }. so: dòng NodeBreakVisual, m: { bung, troi, quay } của mảnh. */
export function manhLuc(t, m, so, calm) {
  if (calm) return { xa: 0, xoay: 0, co: 1, mo: Math.max(0, 1 - t / so.CalmLifeSeconds) };
  const p = Math.min(1, t / so.BurstSeconds);
  return {
    xa: m.bung * (1 - (1 - p) ** 3) + m.troi * Math.max(0, t - so.BurstSeconds),
    xoay: m.quay * t,
    co: 1 - (1 - so.EndScale) * Math.min(1, t / so.LifeSeconds),
    mo: Math.max(0, Math.min(1, (so.LifeSeconds - t) / (so.LifeSeconds - so.FadeStartSeconds))),
  };
}

export function createVoNode({ ctx, makeCanvas, calm, itNhay }) {
  let vo = []; // cũ trước, mới sau
  const so = () => Object.fromEntries(Object.entries(ctx.c1?.so?.NodeBreakVisual?.c1 ?? {}).map(([k, v]) => [k, Number(v)]));
  return {
    dem: () => vo.reduce((s, v) => s + v.manh.length, 0),
    /** Node vừa vỡ. img: hình đang vẽ, unit: px màn cơ sở cho 1 px hình, lech: tâm hình so với chân node (px màn cơ sở), nhip: trôi của khung cuối, xaNguoi: [x, y] hướng ra xa người trên màn. */
    them({ id, x, z }, { img, unit, lech, nhip = null, xaNguoi = [0, 0] }) {
      const s = so();
      if (!s.LifeSeconds) return;
      const r = createRng(hashSeed(0, id));
      const [w, h] = [img.width, img.height];
      const huong = (dx, dy) => {
        const L = Math.hypot(dx, dy) || 1;
        const [a, b] = [dx / L + xaNguoi[0] * LECH_XA, dy / L + xaNguoi[1] * LECH_XA];
        const M = Math.hypot(a, b) || 1;
        return [a / M, b / M];
      };
      const bay = () => ({ bung: r.range(s.BurstDistanceMin, s.BurstDistanceMax), troi: r.range(s.DriftSpeedMin, s.DriftSpeedMax), quay: r.range(-0.5, 0.5) });
      const manh = catManh(r, w, h, s.ShardCountMin + r.int(s.ShardCountMax - s.ShardCountMin + 1)).map((m) => {
        const [x0, y0] = [0, 1].map((i) => Math.floor(Math.min(...m.diem.map((p) => p[i]))));
        const [x1, y1] = [0, 1].map((i) => Math.ceil(Math.max(...m.diem.map((p) => p[i]))));
        const anh = makeCanvas(Math.max(1, x1 - x0), Math.max(1, y1 - y0));
        const v = anh.getContext('2d');
        v.translate(-x0, -y0);
        path(v, m.diem);
        v.fill();
        v.globalCompositeOperation = 'source-in';
        v.drawImage(img, 0, 0);
        v.globalCompositeOperation = 'source-atop';
        v.strokeStyle = MAU_GAY;
        v.lineWidth = DAY_NET;
        for (const [a, b, c] of m.gay) { v.beginPath(); v.moveTo(...a); v.lineTo(...b); v.lineTo(...c); v.stroke(); }
        return { anh, tam: [m.x - w / 2, m.y - h / 2], goc: [x0 - m.x, y0 - m.y], huong: huong(m.x - w / 2, m.y - h / 2), ...bay() };
      });
      const vun = Array.from({ length: s.CrumbCountMin + r.int(s.CrumbCountMax - s.CrumbCountMin + 1) }, () => {
        const [a, xa, c] = [r() * Math.PI * 2, r.range(0.1, 0.5), r.range(0.05, 0.1) * w];
        const p = [(Math.cos(a) * xa * w) / 2, (Math.sin(a) * xa * h) / 2];
        return { cat: [p[0] + w / 2 - c / 2, p[1] + h / 2 - c / 2, c], tam: p, huong: huong(...p), ...bay() };
      });
      vo.push({ x, z, map: ctx.map, luc: null, img, unit, lech, nhip: { dx: 0, dy: 0, xoay: 0, sx: 1, sy: 1, ...nhip }, manh, vun, s });
      // Quá trần thì bỏ mảnh cũ nhất.
      for (let thua = this.dem() - s.MaxShards; thua > 0; thua--) { while (!vo[0].manh.length) vo.shift(); vo[0].manh.shift(); }
    },
    ve(g, cam, time) {
      const yen = calm();
      vo = vo.filter((v) => { v.luc ??= time; const t = time - v.luc; return v.map === ctx.map && t >= 0 && t < (yen ? v.s.CalmLifeSeconds : v.s.LifeSeconds); });
      const k = cam.scale();
      const u = 108 * k;
      for (const v of vo) {
        const t = time - v.luc;
        const c = cam.toScreen(v.x, v.z, 0);
        const e = v.unit * k;
        const n = v.nhip;
        g.save();
        g.translate(c.x + v.lech[0] * k + n.dx * u, c.y + v.lech[1] * k - n.dy * u);
        g.rotate(n.xoay);
        g.scale(n.sx, n.sy);
        const dat = (m, hinh) => {
          const { xa, xoay, co, mo } = manhLuc(t, m, v.s, yen);
          g.save();
          g.globalAlpha = mo;
          g.translate(m.tam[0] * e + m.huong[0] * xa * u, m.tam[1] * e + m.huong[1] * xa * u * Math.SQRT1_2);
          g.rotate(xoay);
          g.scale(e * co, e * co);
          hinh();
          g.restore();
        };
        for (const m of v.vun) dat(m, () => g.drawImage(v.img, m.cat[0], m.cat[1], m.cat[2], m.cat[2], -m.cat[2] / 2, -m.cat[2] / 2, m.cat[2], m.cat[2]));
        for (const m of v.manh) dat(m, () => g.drawImage(m.anh, m.goc[0], m.goc[1]));
        if (t < v.s.FlashSeconds && !itNhay()) {
          g.globalCompositeOperation = 'lighter';
          g.globalAlpha = 0.8 * (1 - t / v.s.FlashSeconds);
          g.drawImage(v.img, (-v.img.width * e) / 2, (-v.img.height * e) / 2, v.img.width * e, v.img.height * e);
        }
        g.restore();
      }
    },
  };
}
