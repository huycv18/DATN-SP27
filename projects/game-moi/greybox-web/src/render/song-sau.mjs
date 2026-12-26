// Sinh vật sống ở các lớp sâu (GD-132, briefs/dot46-sinh-vat-lop-sau.md). Chỉ là hình: đọc ctx, không ghi,
// không dùng RNG của seed. Không va chạm, không bắn hay bắt được. Cỡ, tốc độ, độ đậm là PROPOSED.
import { PX_U } from '../core/camera.mjs';
import { createRng } from '../core/rng.mjs';
import { khuTai } from '../map/vien.mjs';
import { FLY, attacksOf } from './song.mjs';
import { chatLuong } from '../data/cai-dat.mjs';
import { HO } from '../data/ho-song.mjs';

export const TRAN_CON = 24;
// nhip: [giây ít nhất, nhiều nhất] giữa hai đàn. toc: u mỗi giây trên màn. to: rộng một con (u). f: parallax.
const LOP = {
  L2: { loai: 'DL-G01', nhip: [8, 15], toc: 1.3, to: 0.9, f: 0.85, dam: 0.9, dau: 2, toiDa: 2 },
  L3: { loai: 'DL-G02', nhip: [15, 25], toc: 0.42, to: 3, f: 0.65, dam: 0.9, dau: 3, toiDa: 1 }, // một bóng to, chậm, lẻ loi (GDM)
  L0: { loai: 'DL-G02', nhip: [20, 35], toc: 5, to: 2.4, f: 1.1, dam: 0.35, dau: 12, toiDa: 1 },
};
const SO = { Near: { L2: [5, 6] }, Mid: { L2: [6, 8] }, Far: { L2: [7, 9] } };
const PHAN_NHIP = { Near: 0.5, Mid: 0.25, Far: 0 }; // khu Gần lấy nửa sau của khoảng nhịp, khu Xa nửa đầu
const SCRAPMAW = { loai: 'BS-1', toc: 0.8, to: 5, gan: 14 }; // gan: u, người cách cửa Cinder chừng này thì bóng lướt qua
// Tô sẵn một lần. L2, L3 pha kiểu screen với màu tím xám tối: chỉ sáng hơn nền một chút trên mọi nền, không phát sáng,
// không trùng xanh dương của đồ và công nghệ (GDM). Nét đủ để còn dáng cánh. L0 là bóng đen nhòe.
const TO = {
  L2: { mau: '#483E66', phu: 0.93, net: 1.5 }, // vật cảnh
  L3: { mau: '#3C345A', phu: 0.93, net: 2 }, // vật cảnh
  L0: { BrightnessCap: 0, Fog: 0, Saturation: 0, Blur: 14 },
};
const NGUONG_HO = 2.5; // điểm hở tối thiểu (khoảng u đường bơi lộ ra gần giữa màn) mới sinh đàn

/** Độ rõ của một con ở điểm (x, y) trên màn: cách con thật hay vùng báo đòn dưới 4 u thì mất, từ 5 u thì đủ. */
export function roSau(x, y, that, u) {
  let gan = Infinity;
  for (const t of that) gan = Math.min(gan, Math.hypot(t.x - x, t.y - y) - t.r);
  return Math.max(0, Math.min(1, gan / u - 4));
}

const giaiMa = new Map(); // chuỗi base64 của một lớp bit ra mảng byte
/** Bit của ô chứa điểm (bx, by) trên màn cơ sở. Ngoài mặt nạ là 0. */
function oBit(ho, chuoi, bx, by) {
  const i = Math.floor((bx - ho.x0) / ho.o);
  const j = Math.floor((by - ho.y0) / ho.o);
  if (!chuoi || i < 0 || j < 0 || i >= ho.cot || j >= ho.hang) return 0;
  if (!giaiMa.has(chuoi)) giaiMa.set(chuoi, Uint8Array.from(atob(chuoi), (c) => c.charCodeAt(0)));
  const k = j * ho.cot + i;
  return (giaiMa.get(chuoi)[k >> 3] >> (k & 7)) & 1;
}
/** Hở xuống khoảng không: không bị sàn hay vật đứng của tranh nền che. */
export const laHo = (bx, by, ho = HO) => !oBit(ho, ho.bit, bx, by);
/** Mảng boong phẳng sáng của tranh lớp sâu: đàn bơi qua đó đọc thành bò trên tàu. */
export const laPhang = (bx, by, ho = HO) => !!oBit(ho, ho.phang, bx, by);
// shortcut: mặt nạ tính cho góc nhìn mặc định, đổi góc ở bảng camera thì chọn đường lệch đi.
// Trả 0 nếu bị che, 1 nếu qua chỗ rối hay tối, ít hơn nếu qua boong phẳng sáng.
const hoTrenMan = (x, y, cam, W, H) => {
  const k = cam.scale();
  const bx = cam.proj().X(cam.x, cam.z) + (x - W / 2) / k;
  const by = cam.proj().Y(cam.x, cam.z) + (y - H / 2) / k;
  return laHo(bx, by) ? (laPhang(bx, by) ? 0.25 : 1) : 0;
};

/** Phần con còn lại theo máy và Cài đặt: Nhẹ máy một phần ba, Giảm chuyển động một nửa. */
export const phanCon = (muc, giam) => (muc === 'nhe' ? 1 / 3 : giam ? 1 / 2 : 1);

// bong: hàm tô bóng của mốc nhìn (moc-nhin.mjs). findImage: hình Driftlife đang có.
export function createSongSau({ ctx, bong, findImage, calm, muc = chatLuong, ho = hoTrenMan }) {
  const nho = new Map(); // tấm đã tô, mỗi loài một tấm cho mỗi lớp, ngày và đêm
  let rng, dan, ke, daLuot, coDan, map = null;
  let t = 0, luc = null, giuTether = false, dong = false;
  let that = null; // con thật và vùng báo đòn trên màn, tính một lần mỗi khung

  const lai = (m) => {
    map = m;
    rng = createRng(132);
    dan = [];
    ke = Object.fromEntries(Object.entries(LOP).map(([ten, l]) => [ten, t + l.dau]));
    daLuot = false;
    coDan = false;
    giuTether = false;
  };
  ctx.events?.on('trip:start', () => { map = null; }); // game dùng lại một object map cho mọi chuyến
  ctx.events?.on('creature:held', (d) => { giuTether = !!d?.held; });
  for (const ten of ['player:dash', 'gear:shot']) ctx.events?.on(ten, () => { dong = true; });

  const soCon = () => dan.reduce((n, d) => n + d.con.length, 0);
  const khoang = ([it, nhieu], p = 0, rong = 1) => it + (nhieu - it) * (p + rong * rng.next());

  function them(lop, loai, so, cam, W, H, k, to = LOP[lop].to, toc = LOP[lop].toc) {
    const cho = Math.floor(TRAN_CON * phanCon(muc(), calm())) - soCon();
    const n = Math.min(cho, Math.max(1, Math.round(so * phanCon(muc(), calm()))));
    if (n <= 0) return false;
    const u = PX_U * k;
    const nua = W / 2 / u + to; // nửa bề ngang màn (u) tính từ giữa, lúc sinh
    // L0 chỉ lướt mép trên hoặc dưới, lớp sâu thì cắt ngang chỗ đang hở.
    const doc = lop === 'L0' ? (rng.next() < 0.5 ? -1 : 1) * (H / 2 / u - 0.3) : duongHo(lop, nua, cam, W, H, u);
    if (doc === null) return false;
    const con = Array.from({ length: n }, (_, i) => ({ tre: i * to * (0.9 + 0.5 * rng.next()), lech: (rng.next() - 0.5) * to * 1.2, pha: rng.next() * 6.28 }));
    // Giảm chuyển động: vẫn hiện nhưng trôi chậm.
    dan.push({ lop, loai, to, toc: calm() ? toc * 0.35 : toc, nua, doc, con, x: cam.x, z: cam.z, chieu: rng.next() < 0.5 ? -1 : 1, song: rng.next() * 6.28, sinh: t, tan: -9, dam: lop === 'L2' && !coDan }); // đàn đầu chuyến đậm hơn để người chơi nhận ra là có
    if (lop === 'L2') coDan = true;
    return true;
  }

  // Độ lệch dọc (u) của một đường ngang đi qua nhiều chỗ hở gần người nhất. null: quanh đây kín, không sinh đàn.
  function duongHo(lop, nua, cam, W, H, u) {
    const ds = Array.from({ length: 12 }, (_, i) => {
      const doc = (-0.33 + (0.56 * i) / 11) * (H / u); // gom quanh người, chừa dải HUD phía dưới
      let diem = 0;
      for (let s = -nua; s <= nua; s += 0.5) {
        const goc = cam.toScreen(cam.x, cam.z, 0);
        const x = goc.x + s * u;
        const y = goc.y + (doc + Math.sin(s * 0.55) * 0.5) * u;
        const hud = y > H * 0.72 || (x < W * 0.25 && y > H * 0.6) || (x > W * 0.79 && y < H * 0.27);
        const h = x < 60 || x > W - 60 || y < 60 || hud ? 0 : +ho(x, y, cam, W, H);
        if (!h) continue;
        diem += 0.5 * h * Math.max(0.2, 1 - Math.hypot(x - W / 2, y - H / 2) / (W / 2));
      }
      return { doc, diem };
    });
    const nhat = Math.max(...ds.map((d) => d.diem));
    if (nhat < (lop === 'L2' ? NGUONG_HO : NGUONG_HO / 2)) return null;
    const chon = ds.filter((d) => d.diem >= nhat * 0.85);
    return chon[rng.int(chon.length)].doc;
  }

  function buoc(cam, W, H, coDanh) {
    const k = cam.scale();
    const pl = ctx.player;
    const khu = SO[khuTai(map, cam.x, cam.z)?.id] ? khuTai(map, cam.x, cam.z).id : 'Mid';
    // Bay hết màn thì bỏ, hoặc camera đã đi xa chỗ đàn sinh ra.
    dan = dan.filter((d) => d.toc * (t - d.sinh) - d.con[d.con.length - 1].tre < 2 * d.nua && Math.hypot(d.x - cam.x, d.z - cam.z) < 2 * d.nua); // bay quá hai nửa màn thì bỏ, nhường chỗ cho đàn mới
    const ban = giuTether || !!ctx.tow?.attachedId || coDanh; // đang kéo Tether hoặc đang bị đánh: không sinh đàn mới
    if (!ban) {
      for (const lop of ['L2', 'L3', 'L0']) {
        if (t < ke[lop]) continue;
        const l = LOP[lop];
        if (dan.filter((d) => d.lop === lop && d.loai === l.loai).length >= l.toiDa) continue; // đủ rồi thì chờ con cũ bơi hết
        ke[lop] = t + (lop === 'L0' ? khoang(l.nhip) : khoang(l.nhip, PHAN_NHIP[khu], 0.5));
        const [it, nhieu] = SO[khu][lop] ?? [1, 1];
        if (!them(lop, l.loai, it + rng.int(nhieu - it + 1), cam, W, H, k)) ke[lop] = t + 1; // đang kín: thử lại ngay khi bay tiếp
      }
      const cua = !daLuot && pl && !ctx.game?.flags?.bossDown && map.portals?.find((p) => p.to === 'cinder');
      if (cua && Math.hypot((cua.minX + cua.maxX) / 2 - pl.x, (cua.minZ + cua.maxZ) / 2 - pl.z) < SCRAPMAW.gan) {
        daLuot = them('L3', SCRAPMAW.loai, 1, cam, W, H, k, SCRAPMAW.to, SCRAPMAW.toc); // một lần mỗi chuyến
      }
    }
    if (dong && pl && !calm()) {
      // Dash hoặc bắn ngay phía trên đàn L2: đàn tản ra rồi tụ lại.
      const nguoi = cam.toScreen(pl.x, pl.z, 0);
      for (const d of dan) {
        if (d.lop !== 'L2') continue;
        if (d.con.some((m) => { const c = choCon(d, m, cam); return Math.hypot(c.x - nguoi.x, c.y - nguoi.y) < 3.5 * PX_U * k; })) d.tan = t;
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

  function tam(loai, lop, to) {
    const khoa = `${loai}|${lop}`;
    let b = nho.get(khoa);
    if (!b && findImage([loai], { types: ['sprite'] })) {
      // Con to (Scrapmaw, bóng lướt) đã nhòe sẵn: tô nửa cỡ rồi vẽ gấp đôi, bớt ba phần tư bộ nhớ.
      const co = to > 2 ? 2 : 1;
      const hinh = TO[lop];
      const t = bong({ contentId: loai, w: to / co }, { ...hinh, ...(hinh.net && { net: hinh.net / co }), ...(hinh.Blur && { Blur: hinh.Blur / co }) });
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
      for (const d of dan) {
        if (d.lop !== lop) continue;
        const b = tam(d.loai, lop, d.to);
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
          if (lop !== 'L0') g.globalCompositeOperation = 'screen';
          // Nhịp vỗ: Driftmoth khép mở cánh, Skitter Ray lượn chậm. Giảm chuyển động thì đứng yên.
          const [sx, sy] = calm() ? [1, 1] : d.loai === 'DL-G01' ? [1 - 0.4 * Math.abs(Math.sin(t * 7 + c.pha)), 1] : d.loai === 'DL-G02' ? [1, 1 + 0.12 * Math.sin(t * 2.2 + c.pha)] : [1, 1];
          const [kx, ky] = [k * sx, k * sy];
          // Không save() cho từng con (GD-129). Hình gốc quay sang trái.
          const lat = d.chieu > 0;
          if (lat) { g.translate(p.x, p.y); g.scale(-1, 1); }
          const [x, y] = [(lat ? 0 : p.x) - b.ox * kx, (lat ? 0 : p.y) - b.oy * ky];
          g.drawImage(b.canvas, x, y, b.w * kx, b.h * ky);
          // screen thêm một lượt nhạt: sáng hơn chừng một phần ba, không cần tấm tô riêng.
          if (d.dam) { g.globalAlpha = a / 3; g.drawImage(b.canvas, x, y, b.w * kx, b.h * ky); }
          if (lat) { g.scale(-1, 1); g.translate(-p.x, -p.y); }
        }
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
    },
    /** Cho phép kiểm: các đàn đang có và số byte tấm đã tô. */
    get dan() { return dan ?? []; },
    get byte() { return [...nho.values()].reduce((n, b) => n + b.byte, 0); },
  };
}
