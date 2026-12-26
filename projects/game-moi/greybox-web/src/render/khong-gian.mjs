// Không gian ngoài trạm đổi theo khoảng cách tới cửa khí Ember (GD-113, 30.0b): càng xa càng tối, ít sao, dày bụi.
// Mọi số ở config/chuong-1/SpaceMood.csv và SpaceZoneTint.csv. Chỉ là hình: tối nền và cảnh, không tối người, vật nhặt, sinh vật, hazard.
import { SCREEN_W, SCREEN_H, PX_U } from '../core/camera.mjs';
import { createRng } from '../core/rng.mjs';
import { hexToRgb, mix } from './mau.mjs';
import { NIGHT_DEFAULT, nightFill } from './dem.mjs';
import { mayCham, mucBui } from '../data/cai-dat.mjs';

const O = 1024; // px, cạnh ô ảnh lặp
const SO = ['StarPercent', 'NebulaPercent', 'DustBackPercent', 'DustMidPercent', 'DustFrontPercent', 'VignettePercent', 'NightFactor', 'FogL2Percent', 'FogL3Percent', 'FogL4Percent', 'SceneryDarkPercent', 'DepthDarkPercent'];
const RANH = 40; // u, quãng màu vùng đậm dần quanh ranh

/** Số của bảng tại khoảng cách d. moc: [mốc trước, mốc sau, phần của mốc sau]. */
export function tamTrang(bang, d) {
  const ds = [...bang].sort((a, b) => a.Distance - b.Distance);
  const j = ds.findIndex((r) => r.Distance >= d);
  const [a, b] = j < 0 ? [ds.at(-1), ds.at(-1)] : j === 0 ? [ds[0], ds[0]] : [ds[j - 1], ds[j]];
  const t = a === b ? 0 : (d - a.Distance) / (b.Distance - a.Distance);
  const ra = Object.fromEntries(SO.map((k) => [k, a[k] + (b[k] - a[k]) * t]));
  return { ...ra, SkyTop: mix(a.SkyTop, b.SkyTop, t), SkyBottom: mix(a.SkyBottom, b.SkyBottom, t), moc: [a, b, t] };
}

/** Cách ranh đa giác bao xa, dương là ở trong. */
export function vaoTrong(vong, x, z) {
  let trong = false;
  let gan = Infinity;
  for (let i = 0, j = vong.length - 1; i < vong.length; j = i++) {
    const ax = vong[i][0], az = vong[i][1], bx = vong[j][0], bz = vong[j][1]; // không tách mảng: hàm này chạy cả nghìn lượt mỗi khung
    if ((az > z) !== (bz > z) && x < ((bx - ax) * (z - az)) / (bz - az) + ax) trong = !trong;
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    const ex = x - ax - dx * t, ez = z - az - dz * t;
    gan = Math.min(gan, ex * ex + ez * ez);
  }
  return trong ? Math.sqrt(gan) : -Math.sqrt(gan);
}
/** Sâu nhất trong các vòng của một vùng. */
export function sauNhat(cacVong, x, z) {
  let sau = -Infinity;
  for (let i = 0; i < cacVong.length; i++) sau = Math.max(sau, vaoTrong(cacVong[i], x, z));
  return sau;
}

/** Pha màu vùng vào một màu nền. vung: [{ ten, vong }], sac: SpaceZoneTint. */
export function phaVung(mau, vung, sac, x, z) {
  let ra = mau;
  for (const v of vung) {
    const s = sac.find((r) => r.ZoneName === v.ten);
    if (!s) continue;
    const sau = sauNhat(v.vong, x, z);
    const w = Math.max(0, Math.min(1, 0.5 + sau / RANH));
    if (w) ra = mix(ra, s.TintColor, (w * s.TintPercent) / 100);
  }
  return ra;
}

const rgba = (hex, a) => `rgba(${hexToRgb(hex).join(',')},${a})`;

const DAI_TROI = 4; // dải, 270 px mỗi dải
const GIU_TROI = 0.13; // giây giữ tấm trời khi vẽ bằng CPU: nền trời trôi rất chậm, vẽ lại 7 lần mỗi giây là đủ

export function createKhongGian({ g: man, makeCanvas, ctx, calm, vung }) {
  let g = man; // đổi tạm sang tấm trời lúc vẽ tấm đó
  let troiNho = null; // { c, luc, x, z }
  // shortcut: ô ảnh tạm vẽ bằng code, Art giao ô ảnh DEC-035 và tinh vân thì nạp ảnh thay hàm này.
  const o = new Map();
  const ve = (khoa, lam, thu = 1) => { // thu: hình nhòe sẵn thì giữ cỡ nhỏ cho đỡ bộ nhớ
    if (!o.has(khoa)) {
      const c = makeCanvas(O * thu, O * thu);
      const v = c.getContext('2d');
      if (thu !== 1) v.scale(thu, thu);
      lam(v, createRng(khoa.length * 7919 + 31));
      o.set(khoa, c);
    }
    return o.get(khoa);
  };
  // Vẽ một đốm ở mọi chỗ lặp quanh mép để ô ghép liền.
  const lap = (x, y, r, lam) => { for (const dx of [-O, 0, O]) for (const dy of [-O, 0, O]) if (x + dx > -r && x + dx < O + r && y + dy > -r && y + dy < O + r) lam(x + dx, y + dy); };
  const dom = (v, x, y, rx, ry, mau, a, goc = 0) => lap(x, y, rx, (cx, cy) => {
    v.save();
    v.translate(cx, cy);
    v.rotate(goc);
    v.scale(1, ry / rx);
    const n = v.createRadialGradient(0, 0, 0, 0, 0, rx);
    n.addColorStop(0, rgba(mau, a));
    n.addColorStop(0.6, rgba(mau, a * 0.55));
    n.addColorStop(1, rgba(mau, 0));
    v.fillStyle = n;
    v.fillRect(-rx, -rx, rx * 2, rx * 2);
    v.restore();
  });
  const sao = () => ve('sao', (v, r) => {
    for (let i = 0; i < 190; i++) {
      const [x, y, to] = [4 + r() * (O - 8), 4 + r() * (O - 8), r() < 0.12];
      v.fillStyle = rgba('#DDE4FF', to ? 1 : 0.5 + r() * 0.5); // vật cảnh
      if (to) { v.fillRect(x - 4, y - 1, 9, 2); v.fillRect(x - 1, y - 4, 2, 9); } else v.fillRect(x, y, 2.5, 2.5);
    }
  });
  const tinhVan = (mau) => ve(`tinh-van:${mau}`, (v, r) => { for (let i = 0; i < 30; i++) dom(v, r() * O, r() * O, 170 + r() * 260, 20 + r() * 46, mau, 0.35 + r() * 0.3); }, 0.5);
  // Bụi: hạt rời và vệt mềm nằm xiên, giữa hai vệt thấy cảnh trong. Vệt to và nhòe để không giống vệt báo Mảnh trôi.
  const bui = (mau) => ve(`bui:${mau}`, (v, r) => {
    for (let i = 0; i < 7; i++) dom(v, r() * O, r() * O, 260 + r() * 200, 34 + r() * 40, mau, 0.6, -0.5 - r() * 0.15);
    for (let i = 0; i < 260; i++) dom(v, r() * O, r() * O, 1.5 + r() * r() * 5, 1.5 + r() * r() * 5, mau, 1);
  });
  const lat = (anh, x, y, a, co = 1) => {
    if (a <= 0.004) return;
    const c = O * co;
    g.globalAlpha = a;
    for (let i = -(((x % c) + c) % c); i < SCREEN_W; i += c) for (let j = -(((y % c) + c) % c); j < SCREEN_H; j += c) g.drawImage(anh, i, j, c, c);
    g.globalAlpha = 1;
  };
  const haiMoc = (m, hinh, cot, x, y, a, co) => {
    const [t, s, k] = m.moc;
    if (k < 1) lat(hinh(t[cot]), x, y, a * (1 - k), co);
    if (k > 0) lat(hinh(s[cot]), x, y, a * k, co);
  };
  let nay = null; // tâm trạng của khung đang vẽ
  const nen = (a) => {
    const n = g.createLinearGradient(0, 0, 0, SCREEN_H);
    n.addColorStop(0, rgba(nay.SkyTop, a));
    n.addColorStop(1, rgba(nay.SkyBottom, a));
    g.fillStyle = n;
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
  };
  const dan = (cam, f, time, troi) => [cam.proj().X(cam.x, cam.z) * f + (calm() ? 0 : time * troi), cam.proj().Y(cam.x, cam.z) * f];
  const kho = (map, x, z) => tamTrang(ctx.c1.SpaceMood, Math.hypot(x - map.spawn.x, z - map.spawn.z));

  return {
    /** Đặt tâm trạng cho khung này. Trả false khi không có bảng số hoặc không ở ngoài trạm. */
    dat(cam, map) {
      nay = null;
      if (map?.scene !== 'wake' || !map.spawn || !ctx.c1?.SpaceMood?.length) return false;
      nay = kho(map, cam.x, cam.z);
      const b = mayCham() ? 0 : mucBui(); // vẽ bằng CPU thì bỏ các tấm bụi phủ kín màn, mỗi khung bớt hơn 4 ms
      nay.DustBackPercent *= b;
      nay.DustMidPercent *= b;
      nay.DustFrontPercent = Math.min(8, nay.DustFrontPercent * b); // quá 8% thì che đòn
      const sac = ctx.c1.SpaceZoneTint ?? [];
      for (const k of ['SkyTop', 'SkyBottom']) nay[k] = phaVung(nay[k], vung(), sac, cam.x, cam.z);
      return true;
    },
    troi(cam, time) {
      const veTroi = (cam, time) => {
        nen(1);
        haiMoc(nay, tinhVan, 'NebulaColor', ...dan(cam, 0.03, time, 1), nay.NebulaPercent / 100, 1.6);
        lat(sao(), ...dan(cam, 0.05, time, 2.5), nay.StarPercent / 100);
      };
      if (!mayCham()) { veTroi(cam, time); return; }
      const [w, h] = [man.canvas.width, man.canvas.height];
      if (troiNho?.c.width !== w) troiNho = { c: makeCanvas(w, h), sau: makeCanvas(w, h), luc: -Infinity, x: 0, z: 0, viec: null };
      const o = troiNho;
      const xa = Math.hypot(cam.x - o.x, cam.z - o.z);
      const het = time < o.luc || time - o.luc > 5 || xa > 8; // vừa đổi nơi: vẽ đủ ngay
      if (het) o.viec = null;
      if (het || (!o.viec && (time - o.luc > GIU_TROI || xa > 3))) Object.assign(o, { luc: time, x: cam.x, z: cam.z, viec: { cam: { x: cam.x, z: cam.z, proj: cam.proj }, time, nay, dai: 0 } });
      // Vẽ dần vào tấm sau, mỗi khung một dải, đủ mới đổi tấm: vẽ cả tấm một khung thì cứ 0,13 giây lại khựng một nhịp.
      for (const v = o.viec; o.viec; ) {
        const nayCu = nay;
        g = o.sau.getContext('2d');
        g.setTransform(w / SCREEN_W, 0, 0, h / SCREEN_H, 0, 0);
        g.save();
        g.beginPath();
        g.rect(0, (v.dai * SCREEN_H) / DAI_TROI, SCREEN_W, SCREEN_H / DAI_TROI);
        g.clip();
        nay = v.nay;
        try { veTroi(v.cam, v.time); } finally { g.restore(); g = man; nay = nayCu; }
        if (++v.dai === DAI_TROI) { [o.c, o.sau] = [o.sau, o.c]; o.viec = null; }
        if (!het) break;
      }
      man.drawImage(troiNho.c, 0, 0, SCREEN_W, SCREEN_H);
    },
    /** Sương phủ lên một lớp sâu, pha về màu nền tại chỗ. Sau L3 và sau L2 còn nhân tối: L2 tối một lần, L3, L4 và nền trời tối hai lần. */
    suong(lop) {
      const a = nay?.[`Fog${lop}Percent`];
      if (a) nen(a / 100);
      const toi = lop === 'L4' ? 0 : nay?.DepthDarkPercent;
      if (toi) { g.fillStyle = rgba('#000000', toi / 100); g.fillRect(0, 0, SCREEN_W, SCREEN_H); } // vật cảnh
    },
    /** Sau lớp sâu, trước vật chơi: đêm, tối mép màn, bụi sau và ngang người. night: mức đêm của dem.mjs. */
    phu(cam, time, night) {
      if (night) { g.fillStyle = nightFill((1 - nay.NightFactor) * (night / NIGHT_DEFAULT)); g.fillRect(0, 0, SCREEN_W, SCREEN_H); }
      haiMoc(nay, bui, 'DustColor', ...dan(cam, 0.92, time, 5), nay.DustBackPercent / 100);
      haiMoc(nay, bui, 'DustColor', ...dan(cam, 1, time, 8), nay.DustMidPercent / 100, 1.35);
      if (nay.VignettePercent > 0.5) {
        const n = g.createRadialGradient(SCREEN_W / 2, SCREEN_H / 2, SCREEN_H * 0.45, SCREEN_W / 2, SCREEN_H / 2, SCREEN_W * 0.62);
        n.addColorStop(0, rgba('#02030C', 0)); // vật cảnh
        n.addColorStop(1, rgba('#02030C', nay.VignettePercent / 100)); // vật cảnh
        g.fillStyle = n;
        g.fillRect(0, 0, SCREEN_W, SCREEN_H);
      }
    },
    /** Bụi trước người, chừa tròn 1,5 u quanh người. */
    truoc(cam, time, nguoi) {
      if (!nay || nay.DustFrontPercent < 0.4) return;
      g.save();
      if (nguoi) {
        g.beginPath();
        g.rect(0, 0, SCREEN_W, SCREEN_H);
        g.arc(nguoi.x, nguoi.y, 1.5 * PX_U * cam.scale(), 0, Math.PI * 2, true);
        g.clip('evenodd');
      }
      haiMoc(nay, bui, 'DustColor', ...dan(cam, 1.3, time, 14), nay.DustFrontPercent / 100, 1.9);
      g.restore();
    },
    /** Vật rắn ở (x, z) tối đi bao nhiêu. Tính theo chỗ của vật nên bay qua không thấy nhảy màu. */
    toi: (map, x, z) => (map?.scene === 'wake' && map.spawn && ctx.c1?.SpaceMood?.length ? Math.round(kho(map, x, z).SceneryDarkPercent / 10) / 10 : 0),
    get nay() { return nay; },
  };
}
