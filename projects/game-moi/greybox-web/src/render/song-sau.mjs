// Sinh vật sống ở các lớp sâu (GD-132, briefs/dot46-sinh-vat-lop-sau.md). Chỉ là hình: đọc ctx, không ghi,
// không dùng RNG của seed. Không va chạm, không bắn hay bắt được. Cỡ, tốc độ, độ đậm là PROPOSED.
import { PX_U } from '../core/camera.mjs';
import { createRng } from '../core/rng.mjs';
import { khuTai } from '../map/vien.mjs';
import { FLY, attacksOf } from './song.mjs';
import { nightLevel } from './dem.mjs';
import { chatLuong } from '../data/cai-dat.mjs';

export const TRAN_CON = 24;
// nhip: [giây ít nhất, nhiều nhất] giữa hai đàn. toc: u mỗi giây trên màn. to: rộng một con (u). f: parallax.
const LOP = {
  L2: { loai: 'DL-G01', nhip: [8, 15], toc: 1.3, to: 0.6, f: 0.85, dam: 0.9, dau: 2 },
  L3: { loai: 'DL-G02', nhip: [15, 25], toc: 0.7, to: 1.3, f: 0.65, dam: 0.65, dau: 5 },
  L0: { loai: 'DL-G02', nhip: [20, 35], toc: 5, to: 2.4, f: 1.1, dam: 0.35, dau: 12 },
};
const SO = { Near: { L2: [5, 6], L3: [1, 1] }, Mid: { L2: [6, 8], L3: [1, 2] }, Far: { L2: [7, 9], L3: [2, 3] } };
const PHAN_NHIP = { Near: 0.5, Mid: 0.25, Far: 0 }; // khu Gần lấy nửa sau của khoảng nhịp, khu Xa nửa đầu
const SCRAPMAW = { loai: 'BS-1', toc: 0.8, to: 5, gan: 14 }; // gan: u, người cách cửa Cinder chừng này thì bóng lướt qua
// Tô sẵn một lần: màu do mốc nhìn pha theo các số này, L0 ra bóng đen. Đàn vẽ sau tranh nền nên còn chịu lớp tối phủ sau,
// phải tô sáng hơn màu nền mới nhận ra được (Lead từng không thấy đàn cũ). Vẫn mờ và tối hơn con thật. Ban đêm sáng nhỉnh hơn.
const TO = {
  L2: { BrightnessCap: 150, Fog: 0, Saturation: 90, Blur: 5 },
  L3: { BrightnessCap: 115, Fog: 10, Saturation: 80, Blur: 7 },
  L0: { BrightnessCap: 0, Fog: 0, Saturation: 0, Blur: 14 },
};
const DEM = { L2: { ...TO.L2, BrightnessCap: 165 }, L3: { ...TO.L3, BrightnessCap: 130 }, L0: TO.L0 };

/** Độ rõ của một con ở điểm (x, y) trên màn: cách con thật hay vùng báo đòn dưới 4 u thì mất, từ 5 u thì đủ. */
export function roSau(x, y, that, u) {
  let gan = Infinity;
  for (const t of that) gan = Math.min(gan, Math.hypot(t.x - x, t.y - y) - t.r);
  return Math.max(0, Math.min(1, gan / u - 4));
}

/** Phần con còn lại theo máy và Cài đặt: Nhẹ máy một phần ba, Giảm chuyển động một nửa. */
export const phanCon = (muc, giam) => (muc === 'nhe' ? 1 / 3 : giam ? 1 / 2 : 1);

// bong: hàm tô bóng của mốc nhìn (moc-nhin.mjs). findImage: hình Driftlife đang có.
export function createSongSau({ ctx, bong, findImage, calm, muc = chatLuong }) {
  const nho = new Map(); // tấm đã tô, mỗi loài một tấm cho mỗi lớp, ngày và đêm
  let rng, dan, ke, daLuot, map = null;
  let t = 0, luc = null, giuTether = false, dong = false;
  let that = null; // con thật và vùng báo đòn trên màn, tính một lần mỗi khung

  const lai = (m) => {
    map = m;
    rng = createRng(132);
    dan = [];
    ke = Object.fromEntries(Object.entries(LOP).map(([ten, l]) => [ten, t + l.dau]));
    daLuot = false;
    giuTether = false;
  };
  ctx.events?.on('creature:held', (d) => { giuTether = !!d?.held; });
  for (const ten of ['player:dash', 'gear:shot']) ctx.events?.on(ten, () => { dong = true; });

  const soCon = () => dan.reduce((n, d) => n + d.con.length, 0);
  const khoang = ([it, nhieu], p = 0, rong = 1) => it + (nhieu - it) * (p + rong * rng.next());

  function them(lop, loai, so, cam, W, H, k, to = LOP[lop].to, toc = LOP[lop].toc) {
    const cho = Math.floor(TRAN_CON * phanCon(muc(), calm())) - soCon();
    const n = Math.min(cho, Math.max(1, Math.round(so * phanCon(muc(), calm()))));
    if (n <= 0) return;
    const u = PX_U * k;
    const nua = W / 2 / u + to; // nửa bề ngang màn (u) tính từ giữa, lúc sinh
    // L0 chỉ lướt mép trên hoặc dưới, lớp sâu thì cắt ngang bất kỳ đâu.
    const doc = lop === 'L0' ? (rng.next() < 0.5 ? -1 : 1) * (H / 2 / u - 0.3) : (rng.next() - 0.5) * (H / u) * 0.8;
    const con = Array.from({ length: n }, (_, i) => ({ tre: i * to * (0.9 + 0.5 * rng.next()), lech: (rng.next() - 0.5) * to * 1.2, pha: rng.next() * 6.28 }));
    // Giảm chuyển động: vẫn hiện nhưng trôi chậm.
    dan.push({ lop, loai, to, toc: calm() ? toc * 0.35 : toc, nua, doc, con, x: cam.x, z: cam.z, chieu: rng.next() < 0.5 ? -1 : 1, song: rng.next() * 6.28, sinh: t, tan: -9 });
  }

  function buoc(cam, W, H, coDanh) {
    const k = cam.scale();
    const pl = ctx.player;
    const khu = SO[khuTai(map, cam.x, cam.z)?.id] ? khuTai(map, cam.x, cam.z).id : 'Mid';
    // Bay hết màn thì bỏ, hoặc camera đã đi xa chỗ đàn sinh ra.
    dan = dan.filter((d) => d.toc * (t - d.sinh) - d.con[d.con.length - 1].tre < 2 * d.nua && Math.hypot(d.x - cam.x, d.z - cam.z) < 40);
    const ban = giuTether || !!ctx.tow?.attachedId || coDanh; // đang kéo Tether hoặc đang bị đánh: không sinh đàn mới
    if (!ban) {
      for (const lop of ['L2', 'L3', 'L0']) {
        if (t < ke[lop]) continue;
        const l = LOP[lop];
        ke[lop] = t + (lop === 'L0' ? khoang(l.nhip) : khoang(l.nhip, PHAN_NHIP[khu], 0.5));
        if (dan.filter((d) => d.lop === lop && d.loai === l.loai).length >= (lop === 'L0' ? 1 : 2)) continue;
        const [it, nhieu] = SO[khu][lop] ?? [1, 1];
        them(lop, l.loai, it + rng.int(nhieu - it + 1), cam, W, H, k);
      }
      const cua = !daLuot && pl && !ctx.game?.flags?.bossDown && map.portals?.find((p) => p.to === 'cinder');
      if (cua && Math.hypot((cua.minX + cua.maxX) / 2 - pl.x, (cua.minZ + cua.maxZ) / 2 - pl.z) < SCRAPMAW.gan) {
        daLuot = true; // một lần mỗi chuyến
        them('L3', SCRAPMAW.loai, 1, cam, W, H, k, SCRAPMAW.to, SCRAPMAW.toc);
      }
    }
    if (dong && pl && !calm()) {
      // Dash hoặc bắn ngay phía trên đàn L2: đàn tản ra rồi tụ lại.
      const nguoi = cam.toScreen(pl.x, pl.z, 0);
      for (const d of dan) {
        if (d.lop !== 'L2') continue;
        const c = choCon(d, d.con[Math.floor(d.con.length / 2)], cam);
        if (Math.hypot(c.x - nguoi.x, c.y - nguoi.y) < 3.5 * PX_U * k) d.tan = t;
      }
    }
    dong = false;
  }

  // Chỗ trên màn của một con: cả đàn đi chung một đường lượn, con sau đi đúng đường con trước.
  function choCon(d, c, cam) {
    const u = PX_U * cam.scale();
    const f = LOP[d.lop].f;
    const goc = cam.toScreen(f * d.x + (1 - f) * cam.x, f * d.z + (1 - f) * cam.z, 0);
    const s = -d.nua + d.toc * (t - d.sinh) - c.tre;
    const a = t - d.tan;
    const tan = a < 0.3 ? a / 0.3 : Math.max(0, 1 - (a - 0.3) / 1.7);
    return {
      x: goc.x + (d.chieu * s + Math.cos(c.pha) * tan * 1.4) * u,
      y: goc.y + (d.doc + Math.sin(s * 0.55 + d.song) * 0.5 + c.lech + Math.sin(c.pha) * tan * 1.4) * u,
    };
  }

  function tam(loai, lop, toi, to) {
    const khoa = `${loai}|${lop}|${toi}`;
    let b = nho.get(khoa);
    if (!b && findImage([loai], { types: ['sprite'] })) {
      // Con to (Scrapmaw, bóng lướt) đã nhòe sẵn: tô nửa cỡ rồi vẽ gấp đôi, bớt ba phần tư bộ nhớ.
      const co = to > 2 ? 2 : 1;
      const hinh = (toi ? DEM : TO)[lop];
      const t = bong({ contentId: loai, w: to / co }, { ...hinh, Blur: hinh.Blur / co });
      nho.set(khoa, b = { canvas: t.canvas, ox: t.ox * co, oy: t.oy * co, w: t.w * co, h: t.h * co, byte: t.w * t.h * 4 });
    }
    return b;
  }

  return {
    /** Vẽ một lớp (L3, L2 hoặc L0) của khung này. time là giờ vẽ. Ngoài không gian mới có. */
    ve(g, cam, lop, time, W, H) {
      const m = ctx.map;
      if (m?.scene !== 'wake') { luc = null; return; }
      const attacks = ctx.game ? attacksOf(ctx) : [];
      if (map !== m) lai(m);
      if (time !== luc) {
        t += luc === null ? 0 : Math.max(0, Math.min(0.1, time - luc));
        luc = time;
        that = null;
        const pl = ctx.player;
        buoc(cam, W, H, !!pl && attacks.some((a) => Math.hypot(a.x - pl.x, a.z - pl.z) < 8));
      }
      const u = PX_U * cam.scale();
      const toi = nightLevel(ctx) > 0;
      for (const d of dan) {
        if (d.lop !== lop) continue;
        const b = tam(d.loai, lop, toi, d.to);
        if (!b) continue;
        if (!that) {
          // Map có vài trăm con: lọc theo tầm nhìn trước rồi mới đổi ra toạ độ màn.
          const tam = (W + H) / u;
          that = [];
          for (const c of ctx.creatures ?? []) if (Math.abs(c.x - cam.x) < tam && Math.abs(c.z - cam.z) < tam) that.push({ ...cam.toScreen(c.x, c.z, FLY), r: (c.radius ?? 0) * u });
          for (const a of attacks) that.push({ ...cam.toScreen(a.x, a.z, 0), r: (a.range ?? a.radius ?? 0) * u });
        }
        const k = cam.scale();
        for (const c of d.con) {
          const p = choCon(d, c, cam);
          if (p.x < -b.w * k || p.x > W + b.w * k || p.y < -b.h * k || p.y > H + b.h * k) continue;
          const a = LOP[lop].dam * roSau(p.x, p.y, that, u);
          if (a <= 0.01) continue;
          g.globalAlpha = a;
          // Không save() cho từng con (GD-129). Hình gốc quay sang trái.
          if (d.chieu < 0) { g.drawImage(b.canvas, p.x - b.ox * k, p.y - b.oy * k, b.w * k, b.h * k); continue; }
          g.translate(p.x, p.y);
          g.scale(-1, 1);
          g.drawImage(b.canvas, -b.ox * k, -b.oy * k, b.w * k, b.h * k);
          g.scale(-1, 1);
          g.translate(-p.x, -p.y);
        }
      }
      g.globalAlpha = 1;
    },
    /** Cho phép kiểm: các đàn đang có và số byte tấm đã tô. */
    get dan() { return dan ?? []; },
    get byte() { return [...nho.values()].reduce((n, b) => n + b.byte, 0); },
  };
}
