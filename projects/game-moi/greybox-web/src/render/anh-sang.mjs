// Khối sáng, khối tối, nguồn sáng và bóng đổ (GD-120, bản thử ba nơi). Bản đồ sáng vẽ ở cỡ nhỏ rồi nhân lên cảnh.
// Hai lượt: bong() ngay sau khi vẽ sàn nên bóng chỉ nằm trên sàn, phu() sau khi vẽ xong cảnh và trước lớp Ánh sáng của tranh.
// Số ở SceneLight.csv và LightSource.csv, nơi chưa có dòng thì vẽ như cũ. Tắt nhanh: ctx.render.anhSang = false (bảng F8).
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { hexToRgb } from './mau.mjs';
import { mucDen } from '../data/cai-dat.mjs';

const NHO = 4; // thu nhỏ bản đồ sáng
const [W, H] = [SCREEN_W / NHO, SCREEN_H / NHO];
const NAC = 5; // số nấc nhạt dần của một bóng
const CHUYEN = 0.9; // giây, đi giữa nơi có ánh sáng và nơi chưa có
const NANG = [190, 205, 255]; // vật cảnh: màu nắng

/** Bao lồi của các điểm [x, y], theo chiều kim đồng hồ. */
export function baoLoi(ds) {
  const p = [...ds].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const nua = (v) => { const r = []; for (const q of v) { while (r.length > 1 && (r.at(-1)[0] - r.at(-2)[0]) * (q[1] - r.at(-2)[1]) - (r.at(-1)[1] - r.at(-2)[1]) * (q[0] - r.at(-2)[0]) <= 0) r.pop(); r.push(q); } r.pop(); return r; };
  return p.length < 3 ? p : [...nua(p), ...nua(p.reverse())];
}

/** Bóng của một vật dưới một nguồn: { huong: [x, z], dai, dam } hoặc null khi ngoài tầm. nang: hướng nắng chung ngoài trời. */
export function bongCua(vat, den, nang = null, moiCao = 2.2) {
  const dai = vat.nguoi ? 1 : Math.min(3.8, moiCao * vat.h);
  if (nang) return { huong: nang, dai: Math.min(2.2, dai), dam: den.bong }; // nắng cao, bóng ngắn hơn bóng đèn
  const [dx, dz] = [vat.x - den.x, vat.z - den.z];
  const d = Math.hypot(dx, dz);
  if (d >= den.tam || d < 1e-3) return null;
  return { huong: [dx / d, dz / d], dai: dai * (0.6 + 0.6 * Math.min(1, d / den.tam)), dam: den.bong * (1 - (d / den.tam) ** 2) };
}

// Bóng Scrapmaw lúc còn quấn trụ: ánh lọt qua kẽ thành những ngón dài nhọn dần, [góc trên sàn, dài (u), rộng (u)] theo ảnh đích của Art (ART-72).
const NGON = [[-2.62, 7.6, 0.3], [-2.02, 5.6, 0.2], [-1.5, 6.4, 0.25], [-0.98, 4.6, 0.19], [-0.42, 6.6, 0.24], [0.22, 5.2, 0.22], [0.8, 6, 0.26], [1.5, 4.8, 0.24], [2.15, 6.2, 0.26], [2.86, 8.2, 0.3], [3.45, 6.4, 0.22]];

export function createAnhSang({ g, ctx, makeCanvas, itNhay }) {
  const tam = () => { const c = makeCanvas(W, H); return { c, g: c.getContext('2d') }; };
  let kho = null;
  const moKho = () => { kho ??= { m: tam(), d: tam(), s: tam(), v: null }; };
  let tt = { id: null, canh: null, muc: 0, luc: 0 }; // nơi đang chiếu và độ hiện 0 đến 1
  const phongCu = new Map(); // đa giác phòng lần cuối, để còn mờ dần sau khi đã bước ra
  let hinh = []; // ảnh của người, sinh vật, vật nhặt vừa vẽ trong khung này
  const so = (v) => Number(v);
  const bang = (ten) => ctx.c1?.[ten] ?? [];

  /** Số của một nơi, null khi nơi đó chưa có dòng nào hay đang tắt. */
  function noi(id) {
    if (ctx.render.anhSang === false) return null;
    const s = bang('SceneLight').find((r) => r.SceneLightID === id);
    if (!s) return null;
    const goc = s.SunDirDeg === null || s.SunDirDeg === '' || s.SunDirDeg === undefined ? null : (so(s.SunDirDeg) * Math.PI) / 180;
    return {
      id, toi: so(s.Ambient), mau: hexToRgb(s.AmbientColor), ngoai: so(s.OutsideAmbient), goc: so(s.CornerDark), nang: goc === null ? null : [Math.cos(goc), Math.sin(goc)], bongNang: so(s.SunShadow), sucNang: so(s.SunStrength), tamNang: so(s.SunRadius), bongNguoi: so(s.PlayerShadow), moiCao: so(s.ShadowPerHeight), bui: so(s.DustBeam) || 0,
      den: bang('LightSource').filter((r) => r.SceneLightID === id).map((r) => ({ id: r.LightSourceID, x: so(r.X), z: so(r.Z), h: so(r.Height), tam: so(r.Radius), mau: hexToRgb(r.Color), manh: so(r.Strength), bong: so(r.ShadowStrength), xam: so(r.Desaturate), kieu: r.FlickerKind, nhay: so(r.FlickerSeconds), sau: so(r.FlickerDepth), theo: r.Follow })),
    };
  }
  /** Mức hình Nhẹ thì không có lớp này. Số của nơi đang chiếu kèm muc, chuyển êm khi đi sang nơi chưa có ánh sáng. canh đổi (trạm sang chuyến bay) thì vào thẳng.
   *  shortcut: hai nơi cùng có ánh sáng thì đổi ngay, khi bật nhiều phòng liền nhau thì trộn hai bộ số. */
  function chon(id, canh, time) {
    if (ctx.render.anhSang === false || !mucDen()) { tt = { id: null, canh: null, muc: 0, luc: time }; return null; }
    const moi = noi(id) ? id : null;
    const buoc = Math.max(0, Math.min(0.1, time - tt.luc)) / CHUYEN;
    if (canh !== tt.canh) tt = { id: moi, canh, muc: moi ? 1 : 0, luc: time };
    else if (moi && (tt.id || !tt.muc)) tt = { id: moi, canh, muc: Math.min(1, tt.muc + buoc), luc: time };
    else tt = { ...tt, muc: Math.max(0, tt.muc - buoc), luc: time };
    if (!tt.muc) tt.id = null;
    return tt.id ? { ...noi(tt.id), muc: tt.muc } : null;
  }
  /** Nguồn sáng tạm thời của hiệu ứng (GD-121): ctx.render.denTam = [{ x, z, h, tam, mau: '#RRGGBB', manh }], bên hiệu ứng đặt lại cả mảng mỗi khung. Không đổ bóng, mạnh nhất trước, tối đa 8. */
  const denTam = () => (ctx.render.denTam ?? []).filter((d) => d.tam > 0 && d.manh > 0).sort((a, b) => b.manh - a.manh).slice(0, 8)
    .map((d) => ({ id: 'tam', x: d.x, z: d.z, h: d.h ?? 0.5, tam: d.tam, mau: hexToRgb(d.mau), manh: Math.min(2, d.manh), nhay: 0 }));
  // Độ sáng lúc này của một đèn, 1 là đủ sáng. Tắt nhấp nháy thì đứng yên, trạng thái boss vẫn theo.
  function nhip(d, time) {
    let k = 1;
    if (d.nhay && !itNhay()) {
      const pha = (time / d.nhay) % 1;
      if (d.kieu === 'Broken') k = pha < 0.05 || (pha > 0.09 && pha < 0.12) ? 1 - d.sau : 1 - d.sau * 0.15 * (1 + Math.sin(time * 9 + d.x));
      else k = 1 - d.sau * (0.5 - 0.5 * Math.cos(pha * Math.PI * 2)); // Breathe thở chậm, Spin quay
    }
    if (!d.theo || !ctx.boss) return d.theo && d.theo !== 'CORE' ? 0 : k;
    if (d.theo === 'CORE') { const a = ctx.boss.core?.attack; return a?.phase === 'telegraph' ? 1 + 0.35 * Math.min(1, (a.t ?? 0) / 1.3) : a?.phase === 'active' ? 1.35 : k; }
    const neo = ctx.boss.anchors.find((a) => a.id === d.theo);
    if (!neo || neo.broken || !['idle', 'p1'].includes(ctx.boss.state)) return 0;
    const con = (ctx.creatures ?? []).find((c) => c.id === `BS-1:${d.theo}`);
    return con && con.hp < con.maxHp * 0.67 ? 0.55 * (itNhay() || Math.sin(time * 23) * Math.sin(time * 7.1) > -0.5 ? 1 : 0.5) : 1;
  }

  const diem = (cam, x, z, h = 0) => { const p = cam.toScreen(x, z, h); return [p.x / NHO, p.y / NHO]; };
  const ve = (c, ds) => { c.beginPath(); ds.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
  // Vũng sáng bầu dục trên sàn, tắt dần tới mép tầm.
  function vung(c, [x, y], r, dep, mau, manh) {
    const nen = c.createRadialGradient(0, 0, 0, 0, 0, r);
    for (const t of [0, 0.25, 0.45, 0.65, 0.82, 1]) nen.addColorStop(t, `rgba(${mau.join(',')},${(manh * (1 - t * t) ** 2).toFixed(3)})`);
    c.save();
    c.translate(x, y);
    c.scale(1, dep);
    c.fillStyle = nen;
    c.fillRect(-r, -r, r * 2, r * 2);
    c.restore();
  }

  // Hướng từ (x, z) tới nguồn chính, màu và độ rọi 0 đến 1. null khi ở ngoài tầm.
  function nguonChinh(n, x, z, time) {
    if (n.nang) return { x: -n.nang[0], z: -n.nang[1], mau: NANG, manh: 0.6 };
    const d = n.den.find((v) => v.bong > 0);
    const xa = d && Math.hypot(d.x - x, d.z - z);
    return !d || xa >= d.tam || xa < 1e-3 ? null : { x: (d.x - x) / xa, z: (d.z - z) / xa, mau: d.mau, manh: Math.min(1, 1.3 * (1 - (xa / d.tam) ** 2)) * nhip(d, time) };
  }

  // Viền sáng mỏng phía nguồn chính: ảnh trừ đi chính nó đã xê ra xa nguồn, còn lại một vệt ở mép.
  function vien(cam, n, nguoi, [anh, x, y, w, h], time) {
    const s = nguonChinh(n, nguoi.x, nguoi.z, time);
    if (!s) return;
    const [a, b] = [cam.toScreen(nguoi.x, nguoi.z, 0), cam.toScreen(nguoi.x + s.x, nguoi.z + s.z, 0.6)]; // nguồn cao hơn nên hơi chếch lên
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const day = 4.5 * cam.scale();
    if (!kho.v || kho.v.c.width < w) { const c = makeCanvas(Math.ceil(w), Math.ceil(h)); kho.v = { c, g: c.getContext('2d') }; }
    const v = kho.v.g;
    v.globalCompositeOperation = 'source-over';
    v.clearRect(0, 0, kho.v.c.width, kho.v.c.height);
    v.drawImage(anh, 0, 0, w, h);
    v.globalCompositeOperation = 'destination-out';
    v.drawImage(anh, (-(b.x - a.x) / L) * day, (-(b.y - a.y) / L) * day, w, h);
    v.globalCompositeOperation = 'source-in';
    v.fillStyle = `rgb(${s.mau.join(',')})`;
    v.fillRect(0, 0, kho.v.c.width, kho.v.c.height);
    g.save();
    g.globalAlpha *= 0.75 * s.manh * n.muc;
    g.globalCompositeOperation = 'lighter';
    g.drawImage(kho.v.c, 0, 0, w, h, x, y, w, h);
    g.restore();
  }

  // Luồng sáng qua bụi: trong phòng tỏa từ đèn chính, ngoài trời là ba dải nắng xiên quanh bến.
  function luong(cam, n, phong, bien, time) {
    const dai = [];
    if (n.nang) {
      const [ux, uz] = n.nang;
      for (const [lech, doc, rong] of [[-4.6, 1, 0.9], [-0.8, -0.6, 1.4], [3.4, 1.6, 0.8]]) {
        const [x, z] = [bien.x - uz * lech + ux * doc, bien.z + ux * lech + uz * doc];
        dai.push({ mau: NANG, dau: [x - ux * 5, z - uz * 5, 6.5, rong * 0.8], cuoi: [x, z, 0, rong], ngang: [-uz, ux] });
      }
    } else {
      const d = n.den.find((v) => v.bong > 0);
      const t = phong.reduce((s, p) => [s[0] + p[0] / phong.length, s[1] + p[1] / phong.length], [0, 0]);
      const L = Math.hypot(t[0] - d.x, t[1] - d.z);
      const [ux, uz] = [(t[0] - d.x) / L, (t[1] - d.z) / L];
      const xa = d.tam * 0.8;
      dai.push({ mau: d.mau, dau: [d.x, d.z, d.h + 0.5, 0.25], cuoi: [d.x + ux * xa, d.z + uz * xa, 0, 1.9], ngang: [-uz, ux], tat: true, k: nhip(d, time) });
    }
    const c = kho.s.g;
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, W, H);
    for (const [i, b] of dai.entries()) {
      const tai = (u, v) => { const [p, q] = [b.dau, b.cuoi]; const l = (o) => p[o] + (q[o] - p[o]) * u; return diem(cam, l(0) + b.ngang[0] * v * l(3), l(1) + b.ngang[1] * v * l(3), l(2)); };
      const [p, q] = [tai(0, 0), tai(1, 0)];
      const nen = c.createLinearGradient(...p, ...q);
      const mau = (a) => `rgba(${b.mau.join(',')},${(a * (b.k ?? 1)).toFixed(3)})`;
      for (const [o, a] of b.tat ? [[0, 0.12], [0.4, 0.07], [1, 0]] : [[0, 0], [0.45, 0.06], [0.85, 0.05], [1, 0]]) nen.addColorStop(o, mau(a));
      c.fillStyle = nen;
      for (const r of [1.15, 1, 0.85, 0.7, 0.55, 0.4, 0.25]) { ve(c, [tai(0, -r), tai(0, r), tai(1, r), tai(1, -r)]); c.fill(); }
      const t = itNhay() ? 0 : time;
      for (let h = 0; h < 14; h++) { // hạt bụi trôi chậm trong luồng
        const [r1, r2] = [(h * 0.618 + i * 0.31) % 1, (h * 0.377 + i * 0.17) % 1];
        const u = (r1 + t * (0.008 + 0.008 * r2)) % 1;
        const [x, y] = tai(u, 0.8 * Math.sin(r2 * 6.28 + t * 0.13));
        c.fillStyle = mau(0.75 * Math.sin(u * Math.PI) * (0.6 + 0.4 * Math.sin(t * 0.7 + h * 2)));
        c.fillRect(x, y, 1, 1);
      }
    }
    g.save();
    g.globalAlpha *= n.bui * n.muc;
    g.globalCompositeOperation = 'screen';
    g.imageSmoothingQuality = 'high';
    g.drawImage(kho.s.c, 0, 0, SCREEN_W, SCREEN_H);
    g.restore();
  }

  return {
    noi,
    chon,
    /** Vẽ một vật phải giữ nguyên độ sáng và nhớ các ảnh nó vừa vẽ, để phu() chừa đúng hình. nguoi: có thì thêm viền sáng.
     *  shortcut: vật che phía trước cũng sáng lên ở chỗ trùng hình, thấy rõ ở đâu thì trừ hình vật che ra. */
    chep(cam, n, draw, nguoi = null, time = 0) {
      if (!n) { draw(); return; }
      moKho();
      const goc = g.drawImage;
      const dau = hinh.length;
      g.drawImage = (...a) => { if (g.globalCompositeOperation === 'source-over') hinh.push({ m: g.getTransform(), a: g.globalAlpha, v: a }); goc.apply(g, a); };
      try { draw(); } finally { g.drawImage = goc; }
      const than = nguoi && hinh.slice(dau).find((h) => h.v.length === 5);
      if (than) vien(cam, n, nguoi, than.v, time);
    },
    denTam,
    /** Bóng trên sàn. vat: [{ foot: [[x, z]...], x, z, h, nguoi }]. */
    bong(cam, n, vat, time) {
      if (!n) return;
      moKho();
      const c = kho.m.g;
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#FFFFFF'; // vật cảnh: trắng là không tối
      c.fillRect(0, 0, W, H);
      // Ánh ấm trên sàn tím dễ ra nâu đỏ, lẫn với màu nguy hiểm: làm sàn xám bớt quanh đèn đó trước.
      for (const d of n.den.filter((v) => v.xam > 0)) {
        const [p, r] = [cam.toScreen(d.x, d.z), d.tam * 108 * cam.scale()];
        const nen = g.createRadialGradient(0, 0, 0, 0, 0, r);
        nen.addColorStop(0, `rgba(128,128,128,${d.xam})`); // vật cảnh
        nen.addColorStop(1, 'rgba(128,128,128,0)'); // vật cảnh
        g.save();
        g.translate(p.x, p.y);
        g.scale(1, cam.proj().squash);
        g.globalAlpha *= n.muc;
        g.globalCompositeOperation = 'saturation';
        g.fillStyle = nen;
        g.fillRect(-r, -r, r * 2, r * 2);
        g.restore();
      }
      const trongKhung = (v) => { const [x, y] = diem(cam, v.x, v.z); return x > -90 && x < W + 90 && y > -90 && y < H + 90; };
      for (const v of vat.filter(trongKhung)) {
        const ds = (n.nang ? [bongCua(v, { bong: n.bongNang }, n.nang, n.moiCao)] : n.den.filter((d) => d.bong > 0).map((d) => { const b = bongCua(v, d, null, n.moiCao); return b && { ...b, dam: b.dam * nhip(d, time) }; }))
          .filter(Boolean).map((b) => (v.nguoi ? { ...b, dam: Math.max(b.dam, 0.25) * n.bongNguoi } : b)).sort((a, b) => b.dam - a.dam).slice(0, 2);
        // Vật rỗng ruột như thang nâng nhìn xuyên được, nên bóng không phủ lên chính chân của nó.
        c.save();
        c.beginPath();
        c.rect(0, 0, W, H);
        v.foot.forEach(([x, z], i) => { const p = diem(cam, x, z); if (i) c.lineTo(...p); else c.moveTo(...p); });
        c.closePath();
        c.clip('evenodd');
        for (const b of ds) {
          for (let i = NAC; i > 0; i--) {
            const L = (b.dai * i) / NAC;
            const dinh = v.foot.flatMap(([x, z]) => [diem(cam, x, z), diem(cam, x + b.huong[0] * L, z + b.huong[1] * L)]);
            c.fillStyle = `rgba(8,8,30,${(1 - (1 - Math.min(0.92, b.dam)) ** (1.7 / NAC)).toFixed(3)})`; // vật cảnh
            ve(c, baoLoi(dinh));
            c.fill();
          }
        }
        c.restore();
        // Bóng chạm chân: luôn có để vật bám sàn.
        for (const [no, a] of [[0.22, 0.16], [0.1, 0.24]]) {
          c.fillStyle = `rgba(8,8,30,${a})`; // vật cảnh
          ve(c, baoLoi(v.foot.map(([x, z]) => { const [ex, ez] = [x - v.x, z - v.z]; const e = Math.hypot(ex, ez) || 1; return diem(cam, x + (ex / e) * no, z + (ez / e) * no); })));
          c.fill();
        }
      }
      if (n.id === 'C6' && ['idle', 'p1'].includes(ctx.boss?.state)) {
        const lac = itNhay() ? 0 : 0.045 * Math.sin(time * 1.3);
        const { x, z } = ctx.boss.core;
        // Bảy lớp mờ: lớp ngoài rộng và dài nhất, nên mép mềm và đuôi tan dần, không lẫn với vùng báo đòn.
        for (const [goc, dai, rong] of NGON) for (let i = 7; i > 0; i--) {
          const L = 1.5 + (dai - 1.5) * (0.3 + 0.1 * i);
          const w = rong * (0.55 + 0.13 * i);
          const at = (xa, lech, a = goc + lac) => diem(cam, x + Math.cos(a) * xa - Math.sin(a) * lech, z + Math.sin(a) * xa + Math.cos(a) * lech);
          c.fillStyle = 'rgba(8,8,30,0.17)'; // vật cảnh
          ve(c, [at(1.2, -w * 2.1), at((1.2 + L) / 2, -w * 1.3), at(L, 0, goc + lac + 0.05), at((1.2 + L) / 2, w * 1.3), at(1.2, w * 2.1)]);
          c.fill();
        }
      }
      g.save();
      g.globalAlpha *= n.muc;
      g.globalCompositeOperation = 'multiply';
      g.imageSmoothingQuality = 'high';
      g.drawImage(kho.m.c, 0, 0, SCREEN_W, SCREEN_H);
      g.restore();
    },
    /** Khối tối và nguồn sáng, nhân lên cả cảnh. phong: đa giác sàn (u) của phòng, null là ngoài trời. Hình đã qua chep() thì giữ nguyên độ sáng. mu: người đang bật đèn mũ.
     *  phat: [{ entry, box }] lớp Ánh sáng của tranh, mặt đèn và màn hình vẽ sẵn giữ nguyên độ sáng (Art đòi ít nhất 90%). bien: tâm bến ngoài trời. */
    phu(cam, n, { phong = null, cao = 2.4, mu = null, phat = [], bien = null } = {}, time) {
      if (!n) return;
      moKho();
      if (phong) phongCu.set(n.id, phong); else phong = phongCu.get(n.id) ?? null;
      const k = (108 * cam.scale()) / NHO;
      const dep = cam.proj().squash;
      const [c, d] = [kho.m.g, kho.d.g];
      const khuon = phong && baoLoi([...phong.map(([x, z]) => diem(cam, x, z)), ...phong.map(([x, z]) => diem(cam, x, z, cao))]);
      const mau = (muc) => `rgb(${n.mau.map((v) => Math.round((v * muc * 255) / Math.max(...n.mau))).join(',')})`;
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = mau(phong ? n.ngoai : n.toi);
      c.fillRect(0, 0, W, H);
      if (phong) {
        const day = phong.map(([x, z]) => diem(cam, x, z));
        c.fillStyle = mau(n.toi);
        ve(c, khuon);
        c.fill();
        // Góc phòng và chân vách tối thêm.
        c.save();
        ve(c, day);
        c.clip();
        c.lineJoin = 'round';
        for (const r of [1.5, 1, 0.5]) { c.strokeStyle = `rgba(6,6,28,${n.goc})`; c.lineWidth = r * 2 * k * 0.85; ve(c, day); c.stroke(); } // vật cảnh
        c.restore();
      }
      d.globalCompositeOperation = 'source-over';
      d.fillStyle = '#000000'; // vật cảnh: đen là không thêm
      d.fillRect(0, 0, W, H);
      c.globalCompositeOperation = d.globalCompositeOperation = 'lighter';
      for (const den of [...n.den, ...denTam()]) {
        const m = den.manh * nhip(den, time);
        const [san, tren] = [diem(cam, den.x, den.z), diem(cam, den.x, den.z, den.h)];
        for (const e of [c, d]) { e.save(); if (khuon) { ve(e, khuon); e.clip(); } } // đèn trong phòng không lọt qua vách
        vung(c, san, den.tam * k, dep, den.mau, Math.min(1, m));
        vung(c, tren, den.tam * k * 0.55, 1, den.mau, Math.min(1, m * 0.7)); // hắt lên vách và đồ quanh đèn
        if (m > 1) { vung(d, san, den.tam * k * 0.75, dep, den.mau, (m - 1) * 0.5); vung(d, tren, den.tam * k * 0.4, 1, den.mau, (m - 1) * 0.5); }
        for (const e of [c, d]) e.restore();
      }
      if (bien) vung(c, diem(cam, bien.x, bien.z), n.tamNang * k, dep, NANG, n.sucNang + n.toi - n.ngoai);
      c.globalCompositeOperation = 'source-over';
      const s = kho.s.g; // hình trắng của mọi vật đã nhớ
      s.globalCompositeOperation = 'source-over';
      s.clearRect(0, 0, W, H);
      const [P, kz] = [cam.proj(), cam.scale() / NHO];
      const [ox, oy] = [P.X(cam.x, cam.z), P.Y(cam.x, cam.z)];
      for (const { entry, box } of phat) {
        const [x, y, w, h] = [(box.x0 - ox) * kz + W / 2, (box.y0 - oy) * kz + H / 2, (box.x1 - box.x0) * kz, (box.y1 - box.y0) * kz];
        if (x < W && y < H && x + w > 0 && y + h > 0) for (let i = 0; i < 3; i++) s.drawImage(entry.img, x, y, w, h); // ba lượt cho mặt đèn nửa trong suốt cũng đủ sáng
      }
      for (const { m, a, v } of hinh) { s.setTransform(m.a / NHO, m.b / NHO, m.c / NHO, m.d / NHO, m.e / NHO, m.f / NHO); s.globalAlpha = a; s.drawImage(...v); }
      hinh = [];
      s.setTransform(1, 0, 0, 1, 0, 0);
      s.globalAlpha = 1;
      s.globalCompositeOperation = 'source-in';
      s.fillStyle = '#FFFFFF'; // vật cảnh: trắng là không tối
      s.fillRect(0, 0, W, H);
      c.drawImage(kho.s.c, 0, 0);
      c.globalCompositeOperation = 'lighter';
      if (mu) { // đèn mũ rọi theo hướng nhìn
        for (const [xa, r, m] of [[0.9, 1.3, 0.2], [2, 2, 0.26], [3.3, 2.7, 0.16]]) vung(c, diem(cam, mu.x + mu.faceX * xa, mu.z + mu.faceZ * xa), r * k, dep, [255, 244, 220], m);
      }
      g.save();
      g.globalAlpha *= n.muc;
      g.imageSmoothingQuality = 'high';
      g.globalCompositeOperation = 'multiply';
      g.drawImage(kho.m.c, 0, 0, SCREEN_W, SCREEN_H);
      g.globalCompositeOperation = 'color-dodge';
      g.drawImage(kho.d.c, 0, 0, SCREEN_W, SCREEN_H);
      g.restore();
      if (n.bui && (phong || bien)) luong(cam, n, phong, bien, time);
    },
  };
}

/** Vật đổ bóng từ một món của cảnh (có foot và h). */
export const vatCua = (foot, h) => ({ foot, h, x: foot.reduce((s, p) => s + p[0], 0) / foot.length, z: foot.reduce((s, p) => s + p[1], 0) / foot.length });
/** Người hay con vật tròn bán kính r. */
export const vatTron = (x, z, r, h) => ({ x, z, h, foot: Array.from({ length: 8 }, (_, i) => [x + Math.cos((i * Math.PI) / 4) * r, z + Math.sin((i * Math.PI) / 4) * r]) });
