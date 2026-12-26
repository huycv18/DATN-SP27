// Thân tàu vỡ từ hộp va chạm: gờ vát, viền mực, đường ghép tấm, đầu gãy. Công thức của Art ở anh/cong-thuc-than.json,
// bản mẫu art/C/17-demo-web/than_tau.py và art/C/16-concept-art-v2/map-ngoai/xac.py.
// Mọi phần vát và gãy cắt vào trong hộp, chỗ gãy còn boong thấp phủ đủ chân hộp nên không có lối đi giả.
// shortcut: hai hộp rời chạm nhau vẫn là hai thân riêng, gộp như xac.py khi nhìn thấy đường nối lạ.
import { textureMatrix } from './anh.mjs';
import { hashSeed } from '../core/rng.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { THAN_BU, VAT_TOI, nightColor, thanPhu, thanXa } from './dem.mjs';

const dai = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const cheo = (a, b, c) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
const lech = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Đường bao của các hộp thẳng trục [x0, z0, x1, z1]: các vòng, thân luôn nằm bên trái chiều đi (lỗ thì ngược chiều). */
export function duongBao(hop) {
  const moc = (i) => [...new Set(hop.flatMap((b) => [b[i], b[i + 2]]))].sort((a, b) => a - b);
  const [xs, zs] = [moc(0), moc(1)];
  const co = new Set();
  for (const [x0, z0, x1, z1] of hop) for (let i = xs.indexOf(x0); xs[i] < x1; i++) for (let j = zs.indexOf(z0); zs[j] < z1; j++) co.add(`${i},${j}`);
  const canh = new Map(); // điểm đầu -> các điểm cuối
  const them = (p, q) => (canh.get(`${p}`) ?? canh.set(`${p}`, []).get(`${p}`)).push(q);
  for (const o of co) {
    const [i, j] = o.split(',').map(Number);
    if (!co.has(`${i},${j - 1}`)) them([i, j], [i + 1, j]);
    if (!co.has(`${i + 1},${j}`)) them([i + 1, j], [i + 1, j + 1]);
    if (!co.has(`${i},${j + 1}`)) them([i + 1, j + 1], [i, j + 1]);
    if (!co.has(`${i - 1},${j}`)) them([i, j + 1], [i, j]);
  }
  const vong = [];
  while (canh.size) {
    const dau = canh.keys().next().value;
    let p = dau;
    const r = [];
    do {
      const list = canh.get(p);
      const q = list.pop();
      if (!list.length) canh.delete(p);
      r.push([xs[q[0]], zs[q[1]]]);
      p = `${q}`;
    } while (p !== dau);
    vong.push(r.filter((b, i) => Math.abs(cheo(r.at(i - 1), b, r[(i + 1) % r.length])) > 1e-6));
  }
  return vong;
}

// Vát góc lồi tối đa vat(đỉnh) u, cạnh trong dau (số cạnh -> { dang, co }) thì gãy răng cưa. Trả điểm kèm cờ gãy của cạnh bắt đầu từ điểm đó.
function nan(p, dau, vat, MEP) {
  const n = p.length;
  const [q, g] = [[], []];
  for (let i = 0; i < n; i++) {
    const [a, b, c] = [p.at(i - 1), p[i], p[(i + 1) % n]];
    const [L0, L1] = [dai(a, b), dai(b, c)];
    const sau = dau.get(i);
    if (!sau && !dau.has((i - 1 + n) % n)) {
      const v = cheo(a, b, c) > 0 ? Math.min(vat(b), 0.42 * L0, 0.42 * L1) : 0;
      if (v > 0.06) { q.push(lech(b, a, v / L0), lech(b, c, v / L1)); g.push(0, 0); } else { q.push(b); g.push(0); }
    }
    if (!sau) continue;
    const [ux, uz] = [(c[0] - b[0]) / L1, (c[1] - b[1]) / L1];
    const doan = L1 > 12 ? Math.max(1, Math.round(L1 / 9)) : 1; // cạnh rộng thì lặp răng gãy, mỗi răng khoảng 9 u
    const mep = Array.from({ length: doan }, (_, k) => MEP[(sau.dang + k) % 2].map(([s, l]) => [(s + k) / doan, l])).flat();
    mep.forEach(([s, l], k) => {
      q.push([b[0] + ux * s * L1 - uz * l * sau.co, b[1] + uz * s * L1 + ux * l * sau.co]);
      g.push(k < mep.length - 1 ? 1 : 0);
    });
  }
  return { p: q, g };
}

// Dời mỗi đỉnh vào trong để cạnh i lùi rong(i) u.
function thut(p, rong) {
  const n = p.length;
  const N = p.map((a, i) => { const b = p[(i + 1) % n]; const L = dai(a, b) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; });
  return p.map(([x, z], i) => {
    const [[a, b], [c, d]] = [N.at(i - 1), N[i]];
    const [u, v] = [rong((i - 1 + n) % n), rong(i)];
    const D = a * d - b * c;
    return Math.abs(D) > 0.25 ? [x + (u * d - v * b) / D, z + (a * v - c * u) / D] : [x + (a * u + c * v) / 2, z + (b * u + d * v) / 2];
  });
}

// Phần đa giác nằm trong hộp thẳng trục.
function catHop(p, [x0, z0, x1, z1]) {
  for (const [k, dau, gh] of [[0, 1, x1], [0, -1, -x0], [1, 1, z1], [1, -1, -z0]]) {
    p = p.flatMap((a, i) => {
      const b = p[(i + 1) % p.length];
      const [da, db] = [dau * a[k] - gh, dau * b[k] - gh];
      const cat = da * db < 0 ? [lech(a, b, da / (da - db))] : [];
      return da <= 0 ? [a, ...cat] : cat;
    });
  }
  return p;
}

/**
 * Hình học một thân, trong hệ trục của thân. hop: các hộp [x0, z0, x1, z1] ghép thành thân, h: cao. lon: The Keel.
 * ho(cạnh giữa, pháp tuyến): đầu này có hở ra ngoài không, và quay về camera tới mức nào (nhỏ hơn là gần camera hơn), null là bị vật khác bịt.
 * Trả các lăng trụ { loai, vong: [{ p, q, g }], h, hb } và vạch ghép [{ q: [a, b], xuong: [q, p] }].
 */
export function dungThan(hop, h, F, { lon = false, id = '', ho = () => 0 } = {}) {
  const cao = h > F.go_vat.cao_tu_h;
  const go = cao ? F.go_vat.than_cao : F.go_vat.than_thap;
  const bao = duongBao(hop);
  const tat = bao.flat();
  const [xs, zs] = [tat.map((p) => p[0]), tat.map((p) => p[1])];
  const [Lx, Lz] = [Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)];
  const L = Math.max(Lx, Lz);
  let dang = hashSeed(0, `gay:${id}`) % 2;
  const [than, boong] = [[], []];
  for (const p of bao) {
    const n = p.length;
    const ung = [];
    for (let i = 0; i < n; i++) {
      const [a, b, c, e] = [p.at(i - 1), p[i], p[(i + 1) % n], p[(i + 2) % n]];
      const l = dai(b, c);
      const ke = Math.min(dai(a, b), dai(c, e));
      if (cheo(a, b, c) <= 0 || cheo(b, c, e) <= 0 || (l > 11 && !lon) || ke < Math.max(2, 0.5 * l) || l > 0.8 * L) continue;
      const gan = ho(lech(b, c, 0.5), [(c[1] - b[1]) / l, -(c[0] - b[0]) / l]);
      if (gan !== null) ung.push({ i, gan, co: Math.min(1, l / 2.6, ke / 5) * (lon ? 1.7 : 1) });
    }
    ung.sort((a, b) => a.gan - b.gan); // đầu quay về camera được ưu tiên
    const dau = new Map();
    for (const u of ung.slice(0, L >= 8 ? 2 : L >= 5 ? 1 : 0)) {
      if ([...dau.keys()].every((j) => ![1, n - 1].includes((u.i - j + n) % n))) dau.set(u.i, { dang: dang++ % 2, co: u.co });
    }
    const hep = Math.min(1, ...[...dau.values()].map((d) => d.co));
    const t = nan(p, dau, () => Math.min(go.vat_goc, 0.5 * hep + 0.08), F.dau_gay.dang);
    than.push({ ...t, q: thut(t.p, (i) => (t.g[i] ? F.dau_gay.mep.rong : go.rong)) });
    if (!dau.size) continue;
    const goc = new Set([...dau.keys()].flatMap((i) => [p[i], p[(i + 1) % n]]));
    const thap = nan(p, new Map(), (b) => (goc.has(b) ? Math.min(0.3, 0.5 * hep) : 0.55), F.dau_gay.dang);
    const chan = thut(thap.p, () => F.dau_gay.boong.lui);
    boong.push({ p: chan, q: thut(chan, () => 0.2), g: thap.g });
  }
  // Đường ghép tấm cắt ngang trục dài, chạy trên nóc rồi xuống vách.
  const truc = Lx >= Lz ? 0 : 1;
  const goc = Math.min(...(truc ? zs : xs));
  const B = F.duong_ghep.buoc;
  const khoang = Math.round(L / (lon ? B.the_keel : L < 9 ? B.than_duoi_9 : B.than_tu_9));
  const ghep = [];
  for (let k = 1; k < khoang; k++) {
    const at = goc + (k * L) / khoang;
    const cat = than.flatMap((v) => v.p.flatMap((_, i) => {
      const j = (i + 1) % v.p.length;
      const [ta, tb] = [v.q[i][truc] - at, v.q[j][truc] - at];
      if (ta * tb >= 0) return [];
      const [pa, pb] = [v.p[i][truc] - at, v.p[j][truc] - at];
      return [{ q: lech(v.q[i], v.q[j], ta / (ta - tb)), p: pa * pb < 0 ? lech(v.p[i], v.p[j], pa / (pa - pb)) : null }];
    })).sort((a, b) => a.q[1 - truc] - b.q[1 - truc]);
    for (let i = 0; i + 1 < cat.length; i += 2) ghep.push({ q: [cat[i].q, cat[i + 1].q], xuong: [cat[i], cat[i + 1]].filter((c) => c.p).map((c) => [c.q, c.p]) });
  }
  const thapH = h * F.dau_gay.boong.cao;
  return {
    lang: [...(boong.length ? [{ loai: 'boong', vong: boong, h: thapH, hb: thapH }] : []), { loai: 'than', vong: than, h, hb: h - go.cao, chan: thapH }],
    ghep,
  };
}

/** Chia hình học của một thân lớn cho từng lát, để mỗi lát vẫn xếp trước sau riêng. Cạnh dài chẻ nhỏ rồi về lát chứa nó. */
export function chiaLat(geo, hop) {
  const cua = ([x, z]) => hop.findIndex(([x0, z0, x1, z1]) => x >= x0 - 1e-3 && x <= x1 + 1e-3 && z >= z0 - 1e-3 && z <= z1 + 1e-3);
  const lat = hop.map(() => ({ lang: geo.lang.map((l) => ({ ...l, vong: [], noc: [] })), ghep: [] }));
  geo.lang.forEach((l, k) => {
    for (const v of l.vong) {
      hop.forEach((b, i) => { const m = catHop(v.q, b); if (m.length > 2) lat[i].lang[k].noc.push(m); });
      v.p.forEach((a, i) => {
        const j = (i + 1) % v.p.length;
        const m = Math.max(1, Math.ceil(dai(a, v.p[j]) / 2.2));
        for (let s = 0; s < m; s++) {
          const doan = [s / m, (s + 1) / m];
          const [pa, pb] = doan.map((t) => lech(a, v.p[j], t));
          const [qa, qb] = doan.map((t) => lech(v.q[i], v.q[j], t));
          const o = cua(lech(lech(pa, pb, 0.5), lech(qa, qb, 0.5), 0.2));
          if (o >= 0) lat[o].lang[k].vong.push({ a: pa, b: pb, qa, qb, gay: v.g[i], dau: s === 0, cuoi: s === m - 1 });
        }
      });
    }
  });
  for (const g of geo.ghep) { const o = cua(lech(g.q[0], g.q[1], 0.5)); if (o >= 0) lat[o].ghep.push(g); }
  return lat;
}

const rgb = (c) => `#${c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`;

/** Đổi hình học một lát ra danh sách nét và mảng ở màn cơ sở, theo góc camera. at: đưa điểm của thân ra map. */
function nuong(lat, at, proj, entry, F, { nhan, lon, nen, bo }) {
  const ops = [];
  const S = (p, h) => { const [x, z] = at(p); return [proj.X(x, z), proj.Y(x, z, h)]; };
  const huong = (a, b) => { const [p, q] = [at(a), at(b)]; const L = dai(p, q) || 1; return [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; };
  const hinh = (...vong) => { const o = new Path2D(); for (const v of vong) { v.forEach(([x, y], i) => (i ? o.lineTo(x, y) : o.moveTo(x, y))); o.closePath(); } return o; };
  const net = (doan) => { const o = new Path2D(); for (const [a, b] of doan) { o.moveTo(...a); o.lineTo(...b); } return o; };
  const { net: N, go_vat: go, dau_gay: { mep, boong } } = F;
  const ke = (doan, lien, nhan_ = 1) => { if (doan.length) ops.push({ net: net(doan), day: N.vien * 108 * nhan_ * (lien ? 1 : 0.8), dut: !lien }); };
  const goc = at([0, 0]);
  const [r0, r1] = [huong([0, 0], [1, 0]), huong([0, 0], [0, 1])];
  for (const l of lat.lang) {
    const thap = l.loai === 'boong';
    const [lien, dut] = [[], []];
    const canh = l.vong.map((v) => {
      const d = huong(v.a, v.b);
      const n = [d[1], -d[0]]; // ra ngoài
      return { ...v, d, truoc: proj.facing(...n), phai: Math.max(0, Math.min(1, (proj.side(...n) * Math.SQRT2 + 1) / 2)), xa: proj.depth(...at(lech(v.a, v.b, 0.5))) };
    }).sort((a, b) => b.xa - a.xa);
    for (const v of canh) {
      const day = v.gay ? l.chan ?? 0 : 0; // chỗ gãy đứng trên boong thấp
      if (v.truoc) {
        const [p, q] = proj.side(...v.d) > 0 ? [v.a, v.b] : [v.b, v.a]; // p là đầu bên trái trên màn
        const u = huong(p, q);
        const P = at(p);
        const doc = (P[0] - goc[0]) * u[0] + (P[1] - goc[1]) * u[1]; // vân chạy liền qua các đoạn cùng một vách
        const m = textureMatrix(entry.pxPerU, [P[0] - u[0] * doc, P[1] - u[1] * doc, l.hb], [u[0], u[1], 0], [0, 0, -1], proj);
        const sang = nhan * (F.sang_vach.trai + (F.sang_vach.phai - F.sang_vach.trai) * v.phai) * (thap ? 0.8 : 1);
        ops.push({ to: hinh([S(p, l.hb), S(q, l.hb), S(q, day), S(p, day)]), anh: entry.side, m, toi: 1 - sang });
        ke([[S(p, day), S(q, day)], ...((v.a === p ? v.dau : v.cuoi) ? [[S(p, day), S(p, l.hb)]] : []), ...((v.a === p ? v.cuoi : v.dau) ? [[S(q, day), S(q, l.hb)]] : [])], true);
      }
      const T = (t) => S(lech(v.a, v.qa, t), l.hb + (l.h - l.hb) * t);
      const U = (t) => S(lech(v.b, v.qb, t), l.hb + (l.h - l.hb) * t);
      const dai_ = (t0, t1, mau) => ops.push({ to: hinh([T(t0), U(t0), U(t1), T(t1)]), mau: rgb(mau.map((c) => c * nhan)) });
      if (thap) dai_(0, 1, boong.mep_rgb);
      else if (v.gay) {
        const [vo, loi] = bo ? [mep.vo_rgb_bo, mep.loi_rgb_bo] : [mep.vo_rgb, mep.loi_rgb];
        const [k0, k1] = mep.vach_ngan;
        dai_(0, 1, vo); dai_(k0, k1, loi);
        lien.push([T(k0), U(k0)], [T(k1), U(k1)]);
      } else {
        const mau = nen.map((c, i) => c * (go.trai[i] + (go.phai[i] - go.trai[i]) * v.phai));
        dai_(0, 1, mau); dai_(go.vet_sang.tu, go.vet_sang.den, mau.map((c) => c * go.vet_sang.nhan));
      }
      const dac = thap || v.gay || !v.truoc;
      (dac ? lien : dut).push([T(0), U(0)]);
      (dac ? lien : dut).push([T(1), U(1)]);
      if (v.dau) (thap || v.gay ? lien : dut).push([T(0), T(1)]);
    }
    const noc = l.noc.map((v) => v.map((p) => S(p, l.h)));
    if (noc.length) {
      const m = textureMatrix(entry.pxPerU, [goc[0], goc[1], l.h], [r0[0], r0[1], 0], [-r1[0], -r1[1], 0], proj);
      ops.push(thap ? { to: hinh(...noc), mau: rgb(boong.rgb.map((c) => c * nhan * (bo ? 0.62 : 1))) } : { to: hinh(...noc), anh: entry.top, m, toi: 1 - nhan });
    }
    if (!thap) {
      const ghep = lat.ghep.flatMap((g) => [[S(g.q[0], l.h), S(g.q[1], l.h)], ...g.xuong.filter(([q, p]) => proj.facing(...ngoai(at, q, p))).flatMap(([q, p]) => [[S(q, l.h), S(p, l.hb)], [S(p, l.hb), S(p, 0)]])]);
      if (ghep.length) ops.push({ net: net(ghep), day: N.ghep * 108 * (lon ? 1.6 : 1) * 0.62, dut: !lon });
    }
    ke(lien, true);
    ke(dut, false);
  }
  return ops;
}
const ngoai = (at, q, p) => { const [a, b] = [at(q), at(p)]; return [b[0] - a[0], b[1] - a[1]]; };

/**
 * Bộ vẽ thân tàu của một map. solids: mọi vật rắn. Hình học dựng khi vật lần đầu vào màn.
 * dau(id) trả { ops, trong(x, z) } hoặc null, draw(cam, ops, night) vẽ ra g.
 */
// Màu trung bình của nóc, để gờ vát cùng tông với texture. Phải đọc ngược từ card nên tốn, tính một lần cho mỗi hình.
const nenCua = new WeakMap();
export function mauNoc(img, makeCanvas) {
  if (!nenCua.has(img)) {
    const c = makeCanvas(1, 1).getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(img, 0, 0, 1, 1);
    nenCua.set(img, [...c.getImageData(0, 0, 1, 1).data].slice(0, 3));
  }
  return nenCua.get(img);
}

export function createHulls(g, makeCanvas, solids, F, hullOf) {
  const nho = new Map(); // id -> { lat, at, trong, ops, goc }
  const patterns = new WeakMap(); // canvas pha màu đêm bị thả thì mẫu tô của nó cũng thả
  const hopCua = (s) => [-s.w / 2, -s.d / 2, s.w / 2, s.d / 2];
  const he = (o) => {
    const a = ((o.rotDeg ?? 0) * Math.PI) / 180;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    return { at: ([x, z]) => [o.x + x * c - z * s, o.z + x * s + z * c], ve: (x, z) => [(x - o.x) * c + (z - o.z) * s, (z - o.z) * c - (x - o.x) * s] };
  };
  const trongVat = (s, x, z) => {
    if (s.shape === 'circle') return Math.hypot(x - s.x, z - s.z) < s.r;
    const [u, v] = he(s).ve(x, z);
    return Math.abs(u) < s.w / 2 && Math.abs(v) < s.d / 2;
  };
  function dung(s) {
    const lon = hullOf && s.group === 'keel' ? hullOf : null;
    const cung = lon ? solids.filter((o) => o.group === 'keel') : [s];
    const goc = lon ?? s;
    const { at, ve } = he(goc);
    // Tọa độ trong dữ liệu làm tròn 0,001 nên nới 0,01 u cho các lát dính liền.
    const hop = cung.map((o) => { const [x, z] = lon ? ve(o.x, o.z) : [0, 0]; const [a, b, c, d] = hopCua(o); return [x + a - 0.005, z + b, x + c + 0.005, z + d].map((v) => Math.round(v * 1000) / 1000); });
    const khac = solids.filter((o) => !cung.includes(o) && Math.hypot(o.x - goc.x, o.z - goc.z) < Math.hypot(goc.w, goc.d) / 2 + (o.r ?? Math.hypot(o.w, o.d) / 2) + 1);
    const geo = dungThan(hop, s.h, F, {
      lon: !!lon, id: lon ? 'keel' : s.id,
      ho: ([x, z], [nx, nz]) => {
        const [p, q] = [at([x + nx * 0.4, z + nz * 0.4]), at([x, z])];
        return khac.some((o) => trongVat(o, ...p)) ? null : Math.round((p[0] - q[0] + p[1] - q[1]) * 1e6);
      },
    });
    chiaLat(geo, hop).forEach((lat, i) => nho.set(cung[i].id, {
      lat, at, lon: !!lon,
      trong: (x, z) => { const [u, v] = ve(x, z); return geo.lang.at(-1).vong.filter((r) => trongDaGiac(r.q, u, v)).length % 2 === 1; },
    }));
  }
  return {
    of(s, proj, entry) {
      if (!nho.has(s.id)) dung(s);
      const n = nho.get(s.id);
      const goc = `${proj.yawDeg}|${proj.pitchDeg}`;
      if (n.goc !== goc || n.entry !== entry) {
        const bo = s.group === 'bank';
        n.ops = nuong(n.lat, n.at, proj, entry, F, { nhan: bo ? 0.92 : s.h > F.go_vat.cao_tu_h ? F.sang.cao : F.sang.thap, lon: n.lon, nen: mauNoc(entry.top, makeCanvas), bo });
        n.ops.keel = n.lon;
        n.goc = goc;
        n.entry = entry;
      }
      return n;
    },
    draw(cam, ops, night, tinted, hat = nightColor) {
      const vat = hat.vat?.() === true;
      const dem = vat ? thanXa(night) : night; // vật cản lấy màu ban ngày, phần tối thêm của đêm phủ sau từng mặt
      const phu = vat ? thanPhu(ops.keel, night) : 0;
      const bu = vat && !ops.keel ? THAN_BU : 0;
      const k = cam.scale();
      const proj = cam.proj();
      const muc = `rgb(${F.net.rgb.join(',')})`;
      g.save();
      g.transform(k, 0, 0, k, SCREEN_W / 2 - proj.X(cam.x, cam.z) * k, SCREEN_H / 2 - proj.Y(cam.x, cam.z) * k);
      g.lineJoin = 'round';
      g.lineCap = 'round';
      for (const o of ops) {
        if (o.net) {
          g.setLineDash(o.dut ? F.net.dut.map((v) => v * 108) : []);
          g.lineCap = o.dut ? 'butt' : 'round';
          g.strokeStyle = muc;
          g.lineWidth = o.day;
          g.stroke(o.net);
          continue;
        }
        if (o.mau) g.fillStyle = hat(o.mau, dem);
        else {
          const img = tinted(o.anh, dem);
          if (!patterns.has(img)) patterns.set(img, g.createPattern(img, 'repeat'));
          const p = patterns.get(img);
          p.setTransform(o.m);
          g.fillStyle = p;
        }
        g.fill(o.to, 'evenodd');
        const a = g.globalAlpha;
        if (bu) { // nhân sáng: điểm đen vẫn đen
          g.globalCompositeOperation = 'lighter';
          g.globalAlpha = a * bu;
          g.fill(o.to, 'evenodd');
          g.globalCompositeOperation = 'source-over';
        }
        for (const [mau, duc] of [['#000000', o.toi], [VAT_TOI, phu]]) { // vật cảnh
          if (!(duc > 0.01)) continue;
          g.globalAlpha = a * duc;
          g.fillStyle = mau;
          g.fill(o.to, 'evenodd');
        }
        g.globalAlpha = a;
      }
      g.restore();
    },
  };
}

function trongDaGiac(p, x, z) {
  let co = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    if ((p[i][1] > z) !== (p[j][1] > z) && x < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) co = !co;
  }
  return co;
}
