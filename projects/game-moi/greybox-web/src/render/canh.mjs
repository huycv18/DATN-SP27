// Lớp bối cảnh xuất từ file cảnh PhotoCraft (tools/canh/xuat.mjs, GD-113), phần không xếp cùng vật đứng: tiền cảnh, ánh sáng, lớp sâu.
// Sàn và L1 đi chung đường với hình phòng cũ. Chỉ là hình.
import { SCREEN_W, SCREEN_H, PX_U, BASE_SIZE } from '../core/camera.mjs';
import { PX_PER_U, basePoint } from './anh.mjs';
import { profilesOf, soanDecor } from './lop.mjs';
import { mayCham, mucDen } from '../data/cai-dat.mjs';
import { SO_DAI, createCuon } from './cuon.mjs';
import { sauNhat } from './khong-gian.mjs';
import { nong } from './nong.mjs';
import { dan } from './ghep-hinh.mjs';
import { hang } from '../core/hang-cho.mjs';
import { LOP_BO } from './cua-tron.mjs';
import { choCua } from '../player/cua-tron.mjs';

const SAU = ['L4', 'L3', 'L2'];

const kep01 = (v) => Math.max(0, Math.min(1, v));
/** Camera ở (x, z) thì tranh vùng nào hiện, và mảnh game tự rải còn hiện bao nhiêu. ds: mọi hình của cảnh, vung: ranh tám vùng theo thứ tự VG1 tới VG8.
 *  Tranh vùng khác tắt nhanh từ 4 tới 8 u ngoài ranh, để hai tranh ít lồng vào nhau. Hẻm giữa các vùng có nền riêng ở cảnh LM-KEEL, nên mảnh tự rải chỉ còn trong vùng chưa có tranh. */
export function theoVung(ds, vung, x, z) {
  const tranh = new Map();
  let rai = 0;
  const co = new Set(ds.map((d) => d.entry.room.id));
  for (const [i, v] of vung.entries()) {
    const sau = sauNhat(v.vong, x, z);
    if (co.has(`VG${i + 1}`)) tranh.set(`VG${i + 1}`, kep01((sau + 8) / 4));
    else rai = Math.max(rai, kep01(0.5 + sau / 16));
  }
  return { tranh, rai };
}

/** Khung của một hình khai kiểu room trên màn cơ sở. */
export const khungHinh = (e, P) => {
  const k = PX_PER_U / e.pxPerU;
  const [x, y] = basePoint(e.room.at[0], e.room.at[1], 0, P);
  const [x0, y0] = [x - e.room.anchor[0] * k, y - e.room.anchor[1] * k];
  return { x0, y0, x1: x0 + (e.rong ?? e.img.width) * k, y1: y0 + (e.cao ?? e.img.height) * k };
};

/** Chia các lớp đang hiện: nen nằm dưới chân, che xếp cùng vật đứng, khac vẽ riêng ở đây. */
export function chiaLop(ds) {
  const ra = { nen: [], che: [], khac: [] };
  for (const d of ds) {
    const { lop, foot } = d.entry.room;
    (lop && lop !== 'san' && lop !== 'L1' ? ra.khac : foot ? ra.che : ra.nen).push(d);
  }
  return ra;
}

/** Món có chân foot [[x, z]...] có đứng trước phòng z { minX, maxX, minZ, maxZ } không, theo hướng nhìn P: so với chỗ trong phòng gần món đó nhất. */
export function dungTruoc(foot, z, P) {
  const [x, y] = [0, 1].map((i) => foot.reduce((t, p) => t + p[i], 0) / foot.length);
  const trong = (v, a, b) => Math.max(a + 0.5, Math.min(b - 0.5, v));
  return P.depth(x, y) < P.depth(trong(x, z.minX, z.maxX), trong(y, z.minZ, z.maxZ));
}

/** Đoạn trôi của một lớp so với mặt chơi (px màn cơ sở): cảnh đúng chỗ khi camera ở tâm cảnh. */
export const doanTroi = (f, tam, cam, P) => [(1 - f) * P.X(cam.x - tam[0], cam.z - tam[1]), (1 - f) * P.Y(cam.x - tam[0], cam.z - tam[1])];

/** Màn hình cũ xé ngang trong 0,2 giây đầu mỗi lần sáng lên (GD-126): dải thứ i lệch bao nhiêu phần bề ngang, null là không xé. */
export function lechXe(chop, time, i) {
  if (!chop || time % chop >= 0.2) return null;
  const v = Math.sin((Math.floor(time * 15) + 1) * 12.9898 + i * 78.233) * 43758.5453;
  return (v - Math.floor(v) - 0.5) * 0.24;
}

/** Trạng thái chuyển động của một hình lúc time: { hien, goc }. dong: món này có được động không (giới hạn mỗi khung, giảm chuyển động). */
export function dangLuc({ chop, nhip, quay }, time, dong) {
  const hien = nhip ? nhip[0] === (dong ? Math.floor(((time % nhip[2]) / nhip[2]) * nhip[1]) : 0) : true;
  return { hien: hien && !(chop && dong && time % chop > Math.min(1, chop / 2)), goc: quay && dong ? ((time % quay[0]) / quay[0]) * Math.PI * 2 : 0 };
}

const TOI_DA_DONG = 6; // chỗ động mỗi khung hình (GD-113), nhiều hơn thì rối mắt
/** Mã các món được động: gần tâm màn nhất, trong số món đang thấy. ds: [{ entry, box }], tam: tâm màn cơ sở. */
export function chonDong(ds, tam, thay) {
  const xa = new Map();
  for (const { entry, box } of ds) {
    const { chop, nhip, quay, mon, id } = entry.room;
    if (!(chop || nhip || quay) || !thay(box)) continue;
    const ma = `${id}|${mon}`;
    xa.set(ma, Math.min(xa.get(ma) ?? Infinity, Math.hypot((box.x0 + box.x1) / 2 - tam[0], (box.y0 + box.y1) / 2 - tam[1])));
  }
  return new Set([...xa].sort((a, b) => a[1] - b[1]).slice(0, TOI_DA_DONG).map(([ma]) => ma));
}

const NUONG = 90e6; // byte cho các bản mờ của lớp sâu
const NUONG_CU = 600; // khung không vẽ tới thì thả: trong phòng không ai vẽ lớp sâu
const AM = 550; // px, hình còn cách mép màn chừng này thì giải nén trước, bay thường mất gần một giây mới tới. 350 thì bay nhanh còn trống 0,2 giây
const GAN_CUA = 25; // u, tới gần cửa vào hay ra Cinder chừng này thì chuẩn bị hình bên kia
const GAN_PHONG = 10; // u, còn cách phòng kế chừng này thì chuẩn bị hình của nó, gần hai giây bay
const GAN_TRAM = 15; // u, bay về gần cửa khí chừng này thì nạp lại hình trạm
const NHIP_XIN = 10; // khung, xin một lần là đủ, kho giữ hình 1,5 giây

export function createCanh({ g, painter, ctx, calm, itNhay = calm, makeCanvas: taoCanvas = null }) {
  // Map chuyến kế vừa dựng xong ở trạm: rải luôn lớp nền của nó.
  ctx.events?.on('map:soan-xong', ({ map }) => hang.xep(() => soanDecor(ctx.data, map, ctx.rng, ctx.params)));
  // Số của các lớp, tính một lần cho mỗi khung.
  let lopNho = { khung: -1, so: null };
  const soLop = () => (lopNho.khung === khungSo ? lopNho : (lopNho = { khung: khungSo, so: profilesOf(ctx.data, ctx.params) })).so;
  let luTram = []; // hình đang hiện lúc rời trạm, cũng là hình thấy đầu tiên lúc về
  ctx.events?.on('game:launch', () => { luTram = nong.vua(); });
  let duoc = new Set();
  let khoHinh = null;
  const dang = (entry, time) => dangLuc(itNhay() ? { ...entry.room, chop: null } : entry.room, time, !calm() && duoc.has(`${entry.room.id}|${entry.room.mon}`));
  // Hình lớp sâu đã làm mờ, một bản cho mỗi hình ở mỗi lớp. Sương phủ sau, theo màu nền tại chỗ (khong-gian.mjs).
  // Cả ba lớp dùng chung một hạn mức, đầy thì thả bản lâu không vẽ. Hình gốc chưa giải nén xong thì trả null.
  const nuong = new Map(); // 'lớp|file' -> { canvas, luc }
  let nangNuong = 0;
  const boNuong = () => { for (const v of nuong.values()) v.canvas.width = v.canvas.height = 0; nuong.clear(); nangNuong = 0; };
  ctx.events?.on('game:changed', () => { if (ctx.game?.where === 'station') boNuong(); }); // về trạm thì không còn lớp sâu nào
  let khungSo = 0;
  const soByte = (c) => c.width * c.height * 4 || 0;
  const khoaMo = (entry, lop) => lop + idCua(entry.tho ?? entry.img);
  const banMo = (entry, lop, p) => {
    const khoa = khoaMo(entry, lop);
    let o = nuong.get(khoa);
    if (!o) {
      const img = entry.img;
      if (nong.laTrong(img)) return null;
      const thu = lop === 'L4' ? 0.5 : 1;
      const canvas = hang.lam(() => painter.bake(img, p, thu, (thu * entry.pxPerU) / PX_U));
      if (!canvas) return null; // khung này hết giờ, khung sau làm
      o = { canvas };
      nangNuong += soByte(o.canvas);
    }
    o.luc = khungSo;
    nuong.delete(khoa);
    nuong.set(khoa, o); // vừa dùng thì về cuối hàng
    for (const [k, v] of nuong) {
      if (nangNuong <= NUONG || khungSo - v.luc < 60) break;
      nuong.delete(k);
      nangNuong -= soByte(v.canvas);
      v.canvas.width = v.canvas.height = 0;
    }
    return o.canvas;
  };
  const maHinh = new WeakMap();
  let soMa = 0;
  const idCua = (tho) => maHinh.get(tho) ?? (maHinh.set(tho, ++soMa), soMa);
  let banCu = null;
  let nho = null;
  let tamDen = null; // tấm ghép đèn một phòng khi có vách phòng khác che
  let tranhVung = new Map(); // vùng nào hiện bao nhiêu ở khung này
  const ngoaiDem = new Map(); // lớp sâu -> { ma, du, tam: tấm đệm, sap: bộ kế đang dựng dần }. du: các vùng đang vẽ thẳng, chưa nằm trong tấm đệm
  let doiDem = -1; // khung gần nhất có lớp dựng tấm kế
  const CHO_HINH = { width: 1 };
  // gom: mảng nhận hình đứng yên thay vì vẽ ngay
  const ve = (cam, ds, P, { time = 0, che = null, gom = null, vao = g } = {}) => {
    const k = cam.scale();
    const [ox, oy] = [P.X(cam.x, cam.z), P.Y(cam.x, cam.z)];
    const prof = soLop();
    for (const { entry, box } of ds) {
      const { lop, tam, id } = entry.room;
      const mo = tranhVung.get(id) ?? 1;
      if (!mo) continue;
      const { hien, goc } = dang(entry, time);
      if (!hien) continue;
      const [tx, ty] = tam ? doanTroi(prof[lop]?.Parallax ?? 1, tam, cam, P) : [0, 0];
      const x = (box.x0 + tx - ox) * k + SCREEN_W / 2;
      const y = (box.y0 + ty - oy) * k + SCREEN_H / 2;
      const w = (box.x1 - box.x0) * k;
      const h = (box.y1 - box.y0) * k;
      if (x > SCREEN_W || y > SCREEN_H || x + w < 0 || y + h < 0) continue;
      const img = SAU.includes(lop) && prof[lop] ? banMo(entry, lop, { ...prof[lop], Fog: 0 }) : entry.img;
      if (gom && tam && mo === 1 && !goc && !entry.room.chop) { // cả lớp trượt cùng tốc độ, chỉ khác chỗ gốc
        const [gx, gy] = doanTroi(prof[lop]?.Parallax ?? 1, tam, { x: 0, z: 0 }, P);
        gom.push({ img: !img || nong.laTrong(img) ? CHO_HINH : img, box: { x0: box.x0 + gx, y0: box.y0 + gy, x1: box.x1 + gx, y1: box.y1 + gy } });
        continue;
      }
      if (!img || nong.laTrong(img)) continue; // chưa giải nén xong thì để nền tối, không khựng
      vao.globalAlpha = (che && che.x > x && che.x < x + w && che.y > y && che.y < y + h ? 0.55 : 1) * mo;
      if (goc) quayQuanh(x + w / 2, y + h / 2, goc, entry.room.quay[1], () => dan(vao, img, x, y, w, h), vao);
      else dan(vao, img, x, y, w, h);
    }
    vao.globalAlpha = 1;
  };
  // nam: hình nằm trên sàn, quay trong mặt phẳng nghiêng chứ không quay trên màn.
  function quayQuanh(cx, cy, goc, nam, veHinh, v = g) {
    const s = nam ? Math.SQRT1_2 : 1;
    v.save();
    v.translate(cx, cy);
    v.scale(1, s);
    v.rotate(goc);
    v.scale(1, 1 / s);
    v.translate(-cx, -cy);
    veHinh();
    v.restore();
  }
  // Giải nén trước hình sắp vào màn, và phòng đầu của Cinder khi tới gần cửa, để lúc hiện ra không khựng.
  const xin = (entry) => entry.img; // chạm vào là kho bắt đầu giải nén
  let mapXin = null;
  let xinDu = 0;
  const tranhTat = (id) => tranhVung.get(id) === 0; // vùng đang tắt hẳn thì khoan nạp
  function amTruoc(cam, ds, P) {
    const k = cam.scale();
    const prof = soLop();
    const [ox, oy] = [P.X(cam.x, cam.z), P.Y(cam.x, cam.z)];
    for (const { entry, box } of ds) {
      const { lop, tam } = entry.room ?? {};
      const [tx, ty] = tam ? doanTroi(prof[lop]?.Parallax ?? 1, tam, cam, P) : [0, 0]; // lớp sâu trượt chậm hơn camera
      if ((box.x1 + tx - ox) * k > -SCREEN_W / 2 - AM && (box.x0 + tx - ox) * k < SCREEN_W / 2 + AM && (box.y1 + ty - oy) * k > -SCREEN_H / 2 - AM && (box.y0 + ty - oy) * k < SCREEN_H / 2 + AM && !tranhTat(entry.room?.id)
        && !(SAU.includes(lop) && nuong.has(khoaMo(entry, lop)))) xin(entry); // lớp sâu đã có bản pha sương thì thôi giữ hình gốc
    }
    if (ctx.map !== mapXin) { mapXin = ctx.map; xinDu = performance.now() + 400; } // 0,4 giây đầu của nơi mới phải xin đủ, sau đó hình không ai chạm sẽ bị thả (nong.thaCu)
    if (khungSo % NHIP_XIN && performance.now() > xinDu) return;
    const nha = ctx.game && ctx.map?.scene === 'wake' && ctx.map.spawn;
    if (nha && Math.hypot(nha.x - cam.x, nha.z - cam.z) < GAN_TRAM) for (const img of luTram) nong.lay(img);
    const Z = ctx.data?.CinderScene?.Zones ?? [];
    if (!Z.length || !khoHinh?.all) return;
    // Mọi hình thấy được khi đứng ở (x, z), gồm cả phần phòng kế lọt vào khung.
    const xinQuanh = (khoa, x, z) => {
      const [mx, my] = [P.X(x, z), P.Y(x, z)];
      for (const ten of khoa) for (const e of khoHinh.all(ten)) {
        if (SAU.includes(e.room?.lop)) continue;
        const o = khungHinh(e, P);
        if ((o.x1 - mx) * k > -SCREEN_W / 2 && (o.x0 - mx) * k < SCREEN_W / 2 && (o.y1 - my) * k > -SCREEN_H / 2 && (o.y0 - my) * k < SCREEN_H / 2) xin(e);
      }
    };
    const phong = Z.map((v) => `room:${v.ZoneID}`);
    // Sàn các phòng, lần lượt theo thứ tự đưa vào: phòng trước đủ mới xin phòng sau, để hàng chờ không lẫn sàn phòng xa.
    const xinSan = (khoa) => { for (const ten of khoa) { let thieu = false; for (const e of khoHinh.all(ten)) if (e.room?.lop === 'san' && nong.laTrong(xin(e))) thieu = true; if (thieu) return; } };
    const cong = ctx.map?.portals?.find((p) => (p.to === 'cinder' || p.to === 'wake') && Math.hypot((p.minX + p.maxX) / 2 - cam.x, (p.minZ + p.maxZ) / 2 - cam.z) <= GAN_CUA);
    // Sàn hai phòng đầu xin trước hết: vào cửa rồi lướt thẳng sang phòng thứ hai mất chưa tới một giây.
    if (cong?.to === 'cinder') xinSan(phong.slice(0, 2)), xinQuanh([...phong, 'canh:cinder'], (Z[0].Min[0] + Z[0].Max[0]) / 2, (Z[0].Min[1] + Z[0].Max[1]) / 2);
    const ve = ctx.data.CinderEntrance?.[0]?.ReturnPosition;
    if (cong?.to === 'wake' && ve) xinQuanh(['canh:wake'], ...ve);
    if (ctx.map?.scene !== 'cinder') return;
    // Mọi phòng kế ở gần, phòng gần xin trước: đứng ở chỗ vừa bước qua cửa thì thấy gì. Chỉ lấy một phòng thì từ C6 về C2 sàn hiện trễ. Phòng đang đứng có khoảng cách 0.
    const ke = Z.map((v) => { const [x, z] = [Math.max(v.Min[0], Math.min(v.Max[0], cam.x)), Math.max(v.Min[1], Math.min(v.Max[1], cam.z))]; return { id: v.ZoneID, x, z, d: Math.hypot(x - cam.x, z - cam.z) }; })
      .sort((a, b) => a.d - b.d);
    xinQuanh([...phong, 'canh:cinder'], cam.x, cam.z); // cả vách đang ẩn vì người đứng trong phòng đó, bước ra là nó hiện
    for (const v of ke) if (v.d > 0 && v.d < GAN_PHONG) xinQuanh(phong, v.x, v.z);
    // Sàn mọi phòng giữ suốt lúc ở trong Cinder: máy quá tải thì một hình sàn mất hơn nửa giây mới xong, xin lúc tới gần là muộn. Phòng xa đợi tới khi không còn hình nào đang chờ.
    const san = ke.map((v) => `room:${v.id}`);
    if (performance.now() < xinDu) xinSan(phong.slice(0, 2)); // vừa vào cửa, camera còn ở chỗ cũ nên khoảng cách chưa tin được
    else xinSan(nong.dangCho() ? san.slice(0, 2) : san);
  }
  const loc = (ds, lop) => ds.filter((d) => d.entry.room.lop === lop);
  return {
    /** Gọi đầu khung ngoài trời. Trả phần còn hiện của mảnh game tự rải ở lớp sâu, 0 tới 1. */
    vung(cam, ds, ranh) { const { tranh, rai } = theoVung(ds, ranh, cam.x, cam.z); tranhVung = tranh; return rai; },
    /** Gọi đầu khung: chọn món nào được động. ds: mọi lớp của cảnh đang vẽ. */
    chon(cam, ds, P, thay) {
      khungSo++;
      for (const [k, v] of nuong) { // dùng gần nhất nằm cuối, gặp bản còn mới là dừng
        if (khungSo - v.luc < NUONG_CU) break;
        nuong.delete(k);
        nangNuong -= soByte(v.canvas);
        v.canvas.width = v.canvas.height = 0;
      }
      amTruoc(cam, ds, P);
      const den = ctx.render?.xin; // GD-184: camera sắp lia tới đó, xin hình trước
      if (den) amTruoc({ ...cam, x: den.x, z: den.z, scale: () => BASE_SIZE / den.size }, ds, P);
      duoc = calm() ? new Set() : chonDong(ds, [P.X(cam.x, cam.z), P.Y(cam.x, cam.z)], thay);
    },
    /** Một món ở Sàn hay L1. */
    mon(cam, { entry, box }, P, time) {
      const { hien, goc } = dang(entry, time);
      if (!hien) return;
      if (!goc) { painter.sprite(cam, entry.img, box); return; }
      const k = cam.scale();
      quayQuanh(((box.x0 + box.x1) / 2 - P.X(cam.x, cam.z)) * k + SCREEN_W / 2, ((box.y0 + box.y1) / 2 - P.Y(cam.x, cam.z)) * k + SCREEN_H / 2, goc, entry.room.quay[1], () => painter.sprite(cam, entry.img, box));
    },
    /** Cảnh ngoài không gian đang có (khóa canh:wake), đã chia lớp. Null khi chưa có file cảnh nào. */
    ngoai(images, P) {
      return this.cua('canh:wake', images, P);
    },
    /** Sàn hai phòng đầu của Cinder còn thiếu: màn tối đợi thêm, vì lướt sang phòng thứ hai chưa tới một giây. */
    thieuSanDau: (images) => (ctx.data?.CinderScene?.Zones ?? []).slice(0, 2).some((v) => images.all(`room:${v.ZoneID}`).some((e) => e.room.lop === 'san' && nong.laTrong(e.img))),
    /** Phần nằm ngoài vách của Station Cinder: vỏ tàu tối quanh các phòng, để không chỗ nào là khoảng đen. */
    quanhCinder(images, P) { return this.cua('canh:cinder', images, P)?.nen ?? []; },
    cua(ten, images, P) {
      khoHinh = images;
      let ds = images?.all?.(ten) ?? [];
      if (ten === 'canh:wake' && choCua(ctx)) ds = ds.filter((e) => !LOP_BO.some((b) => e.name.includes(b))); // nhường chỗ cho cửa tròn (GD-208)
      if (!ds.length) return null;
      const khoa = `${ten}|${images.version}|${SCREEN_W}|${P.yawDeg}|${P.pitchDeg}`; // đổi tỉ lệ thì mảnh nối vào hay ra ngay
      if (nho?.khoa !== khoa) nho = { khoa, thay: new Set(ds.flatMap((e) => e.room.thay ?? [])), ...chiaLop(ds.map((entry) => ({ entry, box: khungHinh(entry, P) }))) };
      return nho;
    },
    /** Một lớp sâu, vẽ ngay sau các mảnh rải cùng lớp. */
    sau(cam, ds, P, ban, lop, time, tungDai = false) {
      if (ban !== banCu) { boNuong(); banCu = ban; }
      const f = soLop()[lop]?.Parallax ?? 1;
      const gom = mayCham() && taoCanvas ? [] : null;
      const lopNay = loc(ds, lop);
      if (!gom) { ve(cam, lopNay, P, { time }); return; }
      // Đổi danh sách vùng trong tấm đệm là vẽ lại cả tấm, 16 ms một khung: dựng tấm kế từng dải ở phía sau, vài khung đó vẫn vẽ tấm cũ, đủ mới đổi. Mỗi khung chỉ một lớp dựng.
      const du = [...tranhVung].filter(([, v]) => v !== 1).map(([v]) => v);
      const ma = du.join();
      const laSong = (d, bo) => bo.du.includes(d.entry.room.id) || !d.entry.room.tam || d.entry.room.chop || d.entry.room.nhip || d.entry.room.quay;
      const veDem = (bo, hinh, dan, giau) => { if (hinh.length) bo.tam.ve(g, hinh, f * P.X(cam.x, cam.z), f * P.Y(cam.x, cam.z), cam.scale(), `${ban}|${bo.ma}`, (img) => img.width <= 1, dan, giau); };
      const boMoi = () => ({ ma, du, tam: createCuon({ makeCanvas: taoCanvas }), sap: null, dai: 0 });
      let dem = ngoaiDem.get(lop);
      if (!dem) ngoaiDem.set(lop, dem = boMoi());
      if (dem.ma === ma || dem.sap?.ma !== ma) { dem.sap?.tam.tha(); dem.sap = null; }
      if (dem.ma !== ma && doiDem !== khungSo) {
        doiDem = khungSo;
        const sap = dem.sap ??= boMoi();
        const hinh = [];
        ve(cam, lopNay.filter((d) => !laSong(d, sap)), P, { time, gom: hinh });
        veDem(sap, hinh, true, true);
        if (++sap.dai === SO_DAI) { dem.tam.tha(); ngoaiDem.set(lop, dem = sap); }
      }
      ve(cam, lopNay.filter((d) => !laSong(d, dem)), P, { time, gom });
      veDem(dem, gom, tungDai);
      ve(cam, lopNay.filter((d) => laSong(d, dem)), P, { time });
    },
    /** Các món đang đứng (dung) của phòng khác che trước phòng id, để đèn phòng id không sáng xuyên qua. */
    chanDen(id, dung, P) {
      const z = ctx.map?.zones?.find((v) => v.id === id);
      return z ? dung.filter((m) => m.entry.room.id !== id && dungTruoc(m.entry.room.foot, z, P)) : [];
    },
    /** Lớp đèn, cộng sau cùng. */
    sang(cam, ds, P, time, dung = []) {
      if (!mucDen()) return;
      const den = loc(ds, 'sang');
      g.save();
      g.globalCompositeOperation = 'lighter';
      for (const id of new Set(den.map((d) => d.entry.room.id))) {
        const cua = den.filter((d) => d.entry.room.id === id);
        const chan = taoCanvas ? this.chanDen(id, dung, P) : [];
        if (!chan.length) { ve(cam, cua, P, { time }); continue; }
        const [w, h] = [g.canvas.width, g.canvas.height];
        if (tamDen?.canvas.width !== w) tamDen = taoCanvas(w, h).getContext('2d');
        tamDen.setTransform(w / SCREEN_W, 0, 0, h / SCREEN_H, 0, 0);
        tamDen.globalCompositeOperation = 'copy';
        tamDen.fillStyle = 'transparent';
        tamDen.fillRect(0, 0, SCREEN_W, SCREEN_H);
        tamDen.globalCompositeOperation = 'lighter';
        ve(cam, cua, P, { time, vao: tamDen });
        tamDen.globalCompositeOperation = 'destination-out';
        ve(cam, chan, P, { time, vao: tamDen });
        g.drawImage(tamDen.canvas, 0, 0, SCREEN_W, SCREEN_H);
      }
      g.restore();
    },
    truoc: (cam, ds, P, che, time) => ve(cam, loc(ds, 'L0'), P, { che, time }),
  };
}

/** GD-152: tranh phòng hẹp hơn khung rộng thì mép tranh tan dần vào nền tối, ngoài tranh chỉ còn nền. x0, x1: mép tranh trên khung.
 * shortcut: che bằng nền tối, Art vẽ nối tranh trạm và Cảng rộng tới 3:1 (GD-155) thì bỏ. */
export function tanMep(g, x0, x1) {
  const [DAI, NEN] = [220, '#191628']; // vật cảnh: cùng màu tối ngoài vách của trạm
  for (const [mep, ra] of [[x0, -1], [x1, 1]]) {
    if (ra < 0 ? mep < 1 : mep > SCREEN_W - 1) continue;
    const trong = mep - ra * DAI;
    const n = g.createLinearGradient(trong, 0, mep, 0);
    n.addColorStop(0, NEN + '00');
    n.addColorStop(1, NEN);
    g.fillStyle = n;
    g.fillRect(Math.min(trong, mep), 0, DAI, SCREEN_H);
    g.fillStyle = NEN;
    if (ra < 0) g.fillRect(0, 0, mep + 1, SCREEN_H);
    else g.fillRect(mep - 1, 0, SCREEN_W - mep + 1, SCREEN_H);
  }
}
