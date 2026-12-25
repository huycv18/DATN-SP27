// Khối sáng, khối tối, nguồn sáng và bóng đổ (GD-120, bản thử ba nơi). Bản đồ sáng vẽ ở cỡ nhỏ rồi nhân lên cảnh.
// Hai lượt: bong() ngay sau khi vẽ sàn nên bóng chỉ nằm trên sàn, phu() sau khi vẽ xong cảnh và trước lớp Ánh sáng của tranh.
// Số ở SceneLight.csv và LightSource.csv. Chưa duyệt nên chỉ chạy khi ctx.render.anhSang bật.
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { hexToRgb } from './mau.mjs';

const NHO = 4; // thu nhỏ bản đồ sáng
const [W, H] = [SCREEN_W / NHO, SCREEN_H / NHO];
const NAC = 5; // số nấc nhạt dần của một bóng

/** Bao lồi của các điểm [x, y], theo chiều kim đồng hồ. */
export function baoLoi(ds) {
  const p = [...ds].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const nua = (v) => { const r = []; for (const q of v) { while (r.length > 1 && (r.at(-1)[0] - r.at(-2)[0]) * (q[1] - r.at(-2)[1]) - (r.at(-1)[1] - r.at(-2)[1]) * (q[0] - r.at(-2)[0]) <= 0) r.pop(); r.push(q); } r.pop(); return r; };
  return p.length < 3 ? p : [...nua(p), ...nua(p.reverse())];
}

/** Bóng của một vật dưới một nguồn: { huong: [x, z], dai, dam } hoặc null khi ngoài tầm. nang: hướng nắng chung ngoài trời. */
export function bongCua(vat, den, nang = null) {
  const dai = Math.min(2.4, 1.6 * vat.h);
  if (nang) return { huong: nang, dai, dam: den.bong };
  const [dx, dz] = [vat.x - den.x, vat.z - den.z];
  const d = Math.hypot(dx, dz);
  if (d >= den.tam || d < 1e-3) return null;
  return { huong: [dx / d, dz / d], dai: dai * (0.6 + 0.6 * Math.min(1, d / den.tam)), dam: den.bong * (1 - (d / den.tam) ** 2) };
}

export function createAnhSang({ g, ctx, makeCanvas, itNhay }) {
  const tam = () => { const c = makeCanvas(W, H); return { c, g: c.getContext('2d') }; };
  let kho = null;
  const so = (v) => Number(v);
  const bang = (ten) => ctx.c1?.[ten] ?? [];

  /** Số của một nơi, null khi nơi đó chưa có dòng nào hay đang tắt. */
  function noi(id) {
    if (!ctx.render.anhSang) return null;
    const s = bang('SceneLight').find((r) => r.SceneLightID === id);
    if (!s) return null;
    const goc = s.SunDirDeg === null || s.SunDirDeg === '' || s.SunDirDeg === undefined ? null : (so(s.SunDirDeg) * Math.PI) / 180;
    return {
      toi: so(s.Ambient), mau: hexToRgb(s.AmbientColor), ngoai: so(s.OutsideAmbient), goc: so(s.CornerDark), nang: goc === null ? null : [Math.cos(goc), Math.sin(goc)], bongNang: so(s.SunShadow),
      den: bang('LightSource').filter((r) => r.SceneLightID === id).map((r) => ({ id: r.LightSourceID, x: so(r.X), z: so(r.Z), h: so(r.Height), tam: so(r.Radius), mau: hexToRgb(r.Color), manh: so(r.Strength), bong: so(r.ShadowStrength), nhay: so(r.FlickerSeconds) })),
    };
  }
  /** Nguồn sáng tạm thời của hiệu ứng (GD-121): ctx.render.denTam = [{ x, z, h, tam, mau: '#RRGGBB', manh }], bên hiệu ứng đặt lại cả mảng mỗi khung. Không đổ bóng, mạnh nhất trước, tối đa 8. */
  const denTam = () => (ctx.render.denTam ?? []).filter((d) => d.tam > 0 && d.manh > 0).sort((a, b) => b.manh - a.manh).slice(0, 8)
    .map((d) => ({ id: 'tam', x: d.x, z: d.z, h: d.h ?? 0.5, tam: d.tam, mau: hexToRgb(d.mau), manh: Math.min(2, d.manh), nhay: 0 }));
  // Đèn hỏng chập chờn: phần lớn thời gian sáng, thỉnh thoảng sụt hai nhịp. Tắt nhấp nháy thì đứng yên.
  const nhip = (d, time) => { if (!d.nhay || itNhay()) return 1; const t = (time / d.nhay) % 1; return t < 0.04 || (t > 0.08 && t < 0.11) ? 0.45 : 1 - 0.05 * Math.sin(time * 9 + d.x); };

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

  return {
    noi,
    denTam,
    /** Bóng trên sàn. vat: [{ foot: [[x, z]...], x, z, h, nguoi }]. */
    bong(cam, n, vat, time) {
      if (!n) return;
      kho ??= { m: tam(), d: tam() };
      const c = kho.m.g;
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#FFFFFF'; // vật cảnh: trắng là không tối
      c.fillRect(0, 0, W, H);
      const trongKhung = (v) => { const [x, y] = diem(cam, v.x, v.z); return x > -90 && x < W + 90 && y > -90 && y < H + 90; };
      for (const v of vat.filter(trongKhung)) {
        const ds = (n.nang ? [bongCua(v, { bong: n.bongNang }, n.nang)] : n.den.filter((d) => d.bong > 0).map((d) => { const b = bongCua(v, d); return b && { ...b, dam: b.dam * nhip(d, time) }; }))
          .filter(Boolean).sort((a, b) => b.dam - a.dam).slice(0, 2);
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
      g.save();
      g.globalCompositeOperation = 'multiply';
      g.imageSmoothingQuality = 'high';
      g.drawImage(kho.m.c, 0, 0, SCREEN_W, SCREEN_H);
      g.restore();
    },
    /** Khối tối và nguồn sáng, nhân lên cả cảnh. phong: đa giác sàn (u) của phòng, null là ngoài trời. giu: [{ x, z, r }] chỗ phải đọc được. mu: người đang bật đèn mũ. */
    phu(cam, n, { phong = null, cao = 2.4, giu = [], mu = null } = {}, time) {
      if (!n) return;
      kho ??= { m: tam(), d: tam() };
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
      for (const v of giu) vung(c, diem(cam, v.x, v.z, 0.3), v.r * k, 0.9, [255, 255, 255], v.manh ?? 0.5);
      if (mu) { // đèn mũ rọi theo hướng nhìn
        for (const [xa, r, m] of [[0.9, 1.3, 0.2], [2, 2, 0.26], [3.3, 2.7, 0.16]]) vung(c, diem(cam, mu.x + mu.faceX * xa, mu.z + mu.faceZ * xa), r * k, dep, [255, 244, 220], m);
      }
      g.save();
      g.imageSmoothingQuality = 'high';
      g.globalCompositeOperation = 'multiply';
      g.drawImage(kho.m.c, 0, 0, SCREEN_W, SCREEN_H);
      g.globalCompositeOperation = 'color-dodge';
      g.drawImage(kho.d.c, 0, 0, SCREEN_W, SCREEN_H);
      g.restore();
    },
  };
}

/** Vật đổ bóng từ một món của cảnh (có foot và h). */
export const vatCua = (foot, h) => ({ foot, h, x: foot.reduce((s, p) => s + p[0], 0) / foot.length, z: foot.reduce((s, p) => s + p[1], 0) / foot.length });
/** Người hay con vật tròn bán kính r. */
export const vatTron = (x, z, r, h) => ({ x, z, h, foot: Array.from({ length: 8 }, (_, i) => [x + Math.cos((i * Math.PI) / 4) * r, z + Math.sin((i * Math.PI) / 4) * r]) });
