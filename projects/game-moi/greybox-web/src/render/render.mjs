// Vẽ một khung: nền trời, L4, L3, bóng, L2, bóng, sàn L1, vật đứng L1, L0, lớp đè.
// Chỉ đọc ctx. Không ghi nhánh nào ngoài ctx.render.
import { PX_U, DEFAULT_PROJECTION, SCREEN_W, SCREEN_H, RONG_CHUAN, doiCanh } from '../core/camera.mjs';
import { param } from '../core/params.mjs';
import { MAU, shade } from './mau.mjs';
import { footprint, screenBox, sortScene, shadowParams, lookDistance, blendReceiver, pointInPoly, hull, shadowPoint, receiverUnder, matNhan, BONG_TAU } from './hinh.mjs';
import { flat, path, prism, cylinder, solid, ring, screenPoly } from './khoi.mjs';
import { buildDecor, bakeVariant, bakeShadow, pieceAt, manhQuanh } from './lop.mjs';
import { shadowProfile, shapeOf, scatterRadius, shapePoly } from './bang.mjs';
import { PX_PER_U, basePoint, fitScale, spriteBox, boxTrims, mirrored } from './anh.mjs';
import { createPainter } from './dan.mjs';
import { createBongHinh, bongNguoi } from './bong-hinh.mjs';
import { createStreaks } from './bui.mjs';
import { isCinder, cinderFloor, drawFloor, drawPortals, drawRope, PROP_SHAPES, UNKNOWN_PROP, SOLID_PROP_COLOR } from './cinder.mjs';
import { hazardKind, stripPoly, drawHazardFloor, drawHazardOutline, createArrows, conDich } from './hazard.mjs';
import {
  attacksOf, trangLoi, drawAttackFill, drawAttackOutline, creatureHeight, drawCreature, drawCreatureMarks, createTenLoai,
  drawAnchorChains, drawDrop, drawDropLabel, drawNodeWear,
  SPECIES, FLY, drawCreatureCue, drawIcon,
} from './song.mjs';
import { createCaptureHud } from './bat.mjs';
import { giamChuyenDong, chatLuong } from '../data/cai-dat.mjs';
import { createSights } from './moc-nhin.mjs';
import { createSongSau, laHo, laTau } from './song-sau.mjs';
import { createRng, hashSeed } from '../core/rng.mjs';
import { createNgach, denNgach } from './ngach.mjs';
import { createHulls, mauNoc } from './than.mjs';
import { anhMan } from '../ui/hinh-vat.mjs';
import { createPhong, dangBoss, nutNeo } from './phong.mjs';
import { createCanh, dungTruoc } from './canh.mjs';
import { createCuon, SO_DAI } from './cuon.mjs';
import { createPhu, laLon, nong } from './nong.mjs';
import { hang } from '../core/hang-cho.mjs';
import { createPhuNap } from './phu-nap.mjs';
import { createCho } from './cho.mjs';
import { createKhongGian, sauNhat, vaoTrong } from './khong-gian.mjs';
import { cacVung } from '../ui/hinh-vat.mjs';
import * as caiDat from '../data/cai-dat.mjs';
const itNhay = () => giamChuyenDong() || caiDat.giamNhapNhay(); // đèn và cảnh báo sáng đều
import { createDungCu, dungCuCam, nhipLoai, veTayCam } from './dung-cu.mjs';
import { createKhop, dangKhop, dangTrum, gocCua, noiDang, themGoc, DANG, GIAY_CHET } from './khop.mjs';
import { DON_TAY, daiTay, daiTrongPhong, veTay } from './tay.mjs';
import { VU_KHI } from '../nhan-vat/vu-khi.mjs';
import { createAnhSang, vatCua, vatTron } from './anh-sang.mjs';
import { createVoNode } from './vo-node.mjs';
import { createTroi, SAO_TROI } from './troi.mjs';
import { createDapDenh, lech } from './dap-denh.mjs';
import { MAU_CANVAS, phongCanvas } from '../ui/mau.mjs';
import { createNhac } from './nhac.mjs';
import { bung, createTrumTrung, veBongBung } from './trum-trung.mjs';
import { drawPort, portCamera, CANH_CANG } from './cang.mjs';
import { drawTram } from '../tram/ve.mjs';
import { maCanh, PHONG } from '../tram/index.mjs';
import { veNguoi, giuNguoi, coModel, co3d, mauNguoi, hinhNguoi } from './nguoi.mjs';
import { nightLevel, nightFill, nightColor, sparseOut, glow } from './dem.mjs';
import { showCodes, isNear, nameOf, dropName, beaconLines, writeName, coDoc, oHud } from './nhan.mjs';

const ICON_VAT = { 'CLUE-M4': 'STY-101', 'CLUE-M3': 'STY-111', 'QUEST-V1': 'STY-102', 'BS-1': 'SMP-191' }; // vật truyện trong Cinder (cot-truyen.md) và lõi Scrapmaw mượn icon
const HULLS = new Set(['Wreck', 'cluster', 'bank', 'keel']); // khóa hình vẽ thành thân tàu vỡ
const DEFAULT_H = { Hull: 2.4, Shatterline: 1.2 };

// Bộ nền L2 của Art vẽ quá tối, gần trùng màu trời: nâng sáng cho đủ thấy (GD-113). Sương của L3, L4 phủ sau theo màu nền tại chỗ (khong-gian.mjs), L0 thành bóng tối gần camera.
const DEEP_AS_IS = { L2: { BrightnessCap: 132, Saturation: 85 }, L3: { BrightnessCap: 145, Saturation: 80, Blur: 2 }, L4: { BrightnessCap: 145, Saturation: 80, Blur: 5 }, L0: { BrightnessCap: 60, Blur: 4 } };
// Gần nhà nền sáng thì xác tàu là bóng tối, khu Xa nền gần đen thì xác tàu sáng hơn nền. Không vậy thì chìm mất ở khu Giữa.
const SANG_KHU = { ember_mooring: 0.6, outer_belt_near: 0.6, outer_belt_mid: 0.35 };

// Shatterline là một dải 8 u nằm dọc x: xếp các cụm 12 u nối đuôi.
function shatterline(s, deco) {
  const { x, z, d } = s.solid;
  for (let k = 0; k < Math.round(d / 12); k++) deco('Shatterline:cluster', `ran:${k}`, x, z - d / 2 + 6 + k * 12, 5, s.h);
}

// Điểm khai thác nứt dần theo độ bền còn lại.
const HO_NODE = { Loose: 'pickup', Container: 'container' }; // hồ sơ trôi theo loại node, còn lại là quặng
const crackState = (n) => {
  const con = n.maxDurability ? n.durability / n.maxDurability : 1;
  return con <= 0.34 ? 'n2' : con <= 0.67 ? 'n1' : null;
};

/** Bề ngang, bề dọc của một dòng GreyboxShape, u. */
const coCua = (s) => (s.Shape === 'Circle' ? { w: s.Radius * 2, d: s.Radius * 2 } : { w: s.Size[0], d: s.Size[1] });

// Phao hai mép Recovery Corridor, chừa lối ra cửa khí ở mép ngoài.
function buoysOf(map) {
  const c = map.corridor;
  const out = [];
  for (let z = c.minZ + 3; z < c.maxZ; z += 6) {
    out.push({ id: `phao:t${z}`, x: c.minX + 0.4, z });
    if (Math.abs(z - map.spawn.z) > 4) out.push({ id: `phao:d${z}`, x: c.maxX - 0.4, z });
  }
  return out;
}

// Chỗ đặt các vật trang trí của map có hình dáng.
function decoOf(map, hazards, deco) {
  if (map.corridor && map.rim?.vien) {
    for (const b of buoysOf(map)) deco('corridor:buoy', b.id, b.x, b.z);
  }
  denNgach(map).forEach((d, i) => deco('corridor:buoy', `ngach:${i}`, d.x, d.z));
  for (const p of map.pockets ?? []) {
    if (!p.open) continue;
    p.mouths.forEach((m, i) => {
      const xa = m.width / 2 + 1.8;
      deco(`pocket:${p.id}`, `${p.id}:${i}`, m.x - m.dir[1] * xa - m.dir[0], m.z + m.dir[0] * xa - m.dir[1], 1.2, 1.5);
    });
  }
  for (const h of hazards ?? []) {
    if (h.startX === undefined) continue;
    const kind = hazardKind(h);
    if (kind === 'H02') {
      const tat = h.off ? { toi: 0.8 } : {};
      deco('H02:end', `${h.id}:a`, h.startX, h.startZ, 0.4, 1, tat);
      deco('H02:end', `${h.id}:b`, h.endX, h.endZ, 0.4, 1, tat);
    } else if (kind === 'H03') {
      const goc = Math.round((Math.atan2(h.endZ - h.startZ, h.endX - h.startX) * 180) / Math.PI / 45) * 45;
      deco(`H03:${(goc + 360) % 360}`, h.id, h.startX, h.startZ, 0.7);
    }
  }
}

export function createRenderer(canvas, ctx, { makeCanvas, images = null }) {
  const g = canvas.getContext('2d', { alpha: false });
  // Sprite bóng theo độ nhòe, nướng một lần cho mỗi mức 1 px.
  const shadows = new Map();
  const shadowSprite = (blur) => {
    const key = Math.round(blur);
    if (!shadows.has(key)) shadows.set(key, bakeShadow(key, makeCanvas));
    return shadows.get(key);
  };
  const shadowStates = new Map(); // id vật đổ bóng -> trạng thái chuyển mặt nhận
  const bongHinh = createBongHinh(makeCanvas);
  const BONG_THAT = new Set(['DL-G02', 'DL-G05']); // Skitter Ray, Arc Eel; con nhỏ giữ đốm mờ, Scrapmaw chờ bản 3D
  const hinhBong = new Map(); // id người, Driftlife -> hình của khung này để đổ bóng (GD-173)

  // Ảnh thử. F9 đổi ctx.render.imageMode, mặc định dùng ảnh nếu có khai.
  const imageMode = () => ctx.render.imageMode ?? 'anh';
  const findImage = (keys, opts) => (imageMode() === 'khoi' ? null : images?.find(keys, opts) ?? null);
  const painter = createPainter(g, makeCanvas);
  let P = DEFAULT_PROJECTION; // phép chiếu của khung đang vẽ, theo góc camera
  const boxOf = (poly, h) => screenBox(poly, h, P);

  // Viền collider đè lên ảnh để soi lệch (chế độ 'vien').
  function wire(cam, poly, h) {
    const low = screenPoly(cam, poly, 0);
    const top = screenPoly(cam, poly, h);
    g.strokeStyle = '#FF00FF';
    g.lineWidth = 2;
    path(g, low); g.stroke();
    path(g, top); g.stroke();
    g.beginPath();
    low.forEach(([x, y], i) => { g.moveTo(x, y); g.lineTo(top[i][0], top[i][1]); });
    g.stroke();
  }

  const union = (a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) });

  // Mảnh chắp của khối hộp thẳng lưới, tính một lần cho mỗi vật và mỗi lần nạp bảng ảnh.
  const trimCache = new Map();
  function trimsOf(keys, shape, poly, h) {
    if (!shape || shape.rotDeg || imageMode() === 'khoi' || !images) return [];
    const key = `${images.version}|${P.yawDeg}|${P.pitchDeg}|${keys[0]}|${shape.x}|${shape.z}|${shape.w}|${shape.d}|${h}`;
    let list = trimCache.get(key);
    if (!list) {
      list = boxTrims(images, keys, keys[0], poly, P).map((t) => ({ img: t.entry.img, box: spriteBox(t.entry, ...basePoint(t.x, t.z, h, P)) }));
      if (trimCache.size > 2000) trimCache.clear(); // đang kéo góc thì mỗi khung một góc
      trimCache.set(key, list);
    }
    return list;
  }

  // Mỗi vật đứng ở L1 đi qua đây: có hình thì vẽ hình, không thì vẽ khối.
  // shape là hộp { x, z, w, d, rotDeg } (vật tròn thì bỏ trống), extent là chân đế để phóng sprite,
  // block là khung bao của khối, extras là phần luôn vẽ thêm (vạch ngắm, vòng choáng).
  // lift: vật trôi trên mặt tầng chơi (Driftlife) thì ảnh nhấc lên cùng độ cao với khối.
  // Chi tiết dán trên nóc thân tàu (tấm vá, lưới thông gió, vết nứt...): chọn và đặt theo băm mã khối, nhớ lại.
  const decalMemo = new Map();
  // Thân tàu có vát, viền, đầu gãy. Bảng ảnh không kèm công thức của Art thì vẽ hộp như cũ.
  const thanCache = new WeakMap(); // map -> bộ vẽ, nhớ cả map ngoài lúc ở trong Cinder
  function thanTau() {
    const F = images?.formula?.hull;
    if (!F || !ctx.map) return null;
    if (thanCache.get(ctx.map)?.F !== F) thanCache.set(ctx.map, { F, bo: createHulls(g, makeCanvas, ctx.map.solids, F, ctx.map.belly?.hull) });
    return thanCache.get(ctx.map).bo;
  }
  function decalsOf(keys, o, h, trong = null) {
    const list = images?.all?.('roof:decal') ?? [];
    if (!list.length || h < 1 || o.whole || !keys.some((k) => k === 'Wreck' || k === 'cluster' || k === 'bank')) return [];
    let out = decalMemo.get(keys[0]);
    if (out?.version === images.version) return out;
    const r = createRng(hashSeed(0, `dan:${keys[0]}`));
    out = [];
    out.version = images.version;
    const a = ((o.rotDeg ?? 0) * Math.PI) / 180;
    const [ux, uz] = [[Math.cos(a), Math.sin(a)], [-Math.sin(a), Math.cos(a)]];
    const dat = [];
    for (let n = Math.min(7, Math.floor((o.w * o.d) / 34 + r())); n > 0; n--) {
      const e = list[r.int(list.length)];
      const [w, d] = [e.img.width / e.pxPerU, e.img.height / e.pxPerU];
      const [ru, rv] = [(o.w - w) / 2 - 0.4, (o.d - d) / 2 - 0.4];
      if (ru < 0 || rv < 0) continue;
      const [u, v] = [r.range(-ru, ru), r.range(-rv, rv)];
      if (dat.some((q) => Math.abs(q[0] - u) < 3 && Math.abs(q[1] - v) < 2.4)) continue;
      const at = (i, j) => [o.x + (u + (i * w) / 2) * ux[0] + (v + (j * d) / 2) * uz[0], o.z + (u + (i * w) / 2) * ux[1] + (v + (j * d) / 2) * uz[1]];
      const poly = [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)];
      if (trong && !poly.every(([x, z]) => trong(x, z))) continue; // rơi vào chỗ gãy
      dat.push([u, v]);
      out.push({ img: e.img, pxPerU: e.pxPerU, poly, origin: at(-1, 1), along: ux });
    }
    if (decalMemo.size > 3000) decalMemo.clear();
    decalMemo.set(keys[0], out);
    return out;
  }

  // Đá bờ và đá viền tối hơn đá lẻ, để không hút mắt hơn đường bay (Art 2026-12-24).
  const daToiNho = createPhu();
  const daToi = (img) => { const san = nong.lay(img); return nong.laTrong(san) ? san : daToiNho.lay(img, 'toi', () => painter.bake(san, { BrightnessCap: 75 }, 1, 1)); };
  // Hình vật rời chỉ xin giải nén trước lúc màn còn tối. Xin cả lúc bay thì canvas tăng vọt, card vẽ chậm hẳn (GD-130).
  let dangSoan = false;
  let vatCho = 0; // hình quanh màn còn đang giải nén, đếm lại ở mỗi lần soạn

  let nocCua = null; // bộ hình đã tính màu nóc
  function amNoc() { // tính màu nóc từ lúc còn trong trạm: đang ra bến thì phải chờ card làm xong hết việc mới đọc được, khựng 70 ms (GD-130)
    if (nocCua === images?.version) return;
    anhMan('map:nen'); // tranh nền bản đồ nhỏ 21 MB, tải sẵn để lần giải nén đầu rơi vào lúc màn còn tối
    nocCua = images?.version;
    for (const k of HULLS) { const e = findImage([k], { id: k, box: true }); if (e?.type === 'block') hang.xep(() => { mauNoc(e.top, makeCanvas); return false; }); }
  }
  function dress(cam, keys, { x, z, poly, h, block, draw, extras, shape = null, extent, state = null, alpha = 1, lift = 0, hull = false, song = null, toi = false, nap = true }) {
    const entry = findImage(keys, { id: keys[0], box: !!shape, state });
    const trims = trimsOf(keys, shape, poly, h);
    const tam = !entry && imageMode() !== 'khoi' && images?.dangTai?.(keys); // hình còn đang tải thì để trống, đừng ra khối
    if (!entry && !trims.length) return { box: block, draw: () => { if (!tam) draw(); extras?.(); } };
    let box = block;
    let body = tam ? () => {} : draw;
    let picture = null;
    let bong = null; // hình và khung của sprite, để đổ bóng theo hình
    if (entry?.type === 'block') {
      const than = hull ? thanTau()?.of(shape, P, entry) : null;
      const dan = decalsOf(keys, shape, h, than?.trong);
      body = () => {
        if (than) thanTau().draw(cam, than.ops, painter.night, painter.tinted, painter.hat);
        else painter.block(cam, entry, shape, poly, h, keys[0], imageMode() !== 'tron');
        for (const d of dan) painter.floor(cam, d.img, d.pxPerU, d.poly, h, d.origin, d.along);
      };
    } else if (entry) {
      picture = spriteBox(entry, ...basePoint(x, z, lift, P), fitScale(entry.base, extent));
      box = union(block, picture);
      let hinh = toi && nap ? daToi(entry.img) : entry.img;
      if (song?.khop) ({ img: hinh, box: picture } = khopVe.song(entry, song.khop.ma, song.khop.dang, song.khop.pha, picture, song.khop));
      if (song?.khop) box = union(block, picture);
      if (dangSoan && nap && painter.cho(entry.img, picture, imageMode() !== 'tron')) vatCho++;
      body = () => painter.sprite(cam, hinh, picture, alpha, imageMode() !== 'tron', song ?? undefined);
      bong = { img: hinh, box: picture, song };
    }
    for (const t of trims) box = union(box, t.box);
    return {
      box,
      image: !!entry,
      bong,
      anh: entry?.type === 'sprite' ? entry.img : null,
      tranh: picture,
      // Mảnh chắp vẽ cùng lượt với khối nên chung thứ tự vẽ và lỗ khoét.
      draw: () => {
        body();
        for (const t of trims) painter.sprite(cam, t.img, t.box);
        extras?.();
        if (imageMode() === 'vien') wire(cam, poly, h);
      },
    };
  }

  const stars = (() => {
    const r = ctx.rng.fork('sky');
    return Array.from({ length: 220 }, () => [r() * RONG_CHUAN * 1.6, r() * SCREEN_H * 1.6, r() < 0.15 ? 3 : 2]);
  })();
  const occlusion = new Map(); // id vật che -> độ mờ 0..1
  const l0Admit = new Map(); // id mảnh L0 đang thấy -> được vẽ hay không
  let cache = null; // của map đang vẽ
  let daDung = new WeakMap(); // map -> cache đã dựng: ra khỏi Cinder thì dùng lại map ngoài, không dựng lại
  const arrows = createArrows();
  const streaks = createStreaks();
  const phong = createPhong();
  const canh = createCanh({ g, painter, ctx, calm: giamChuyenDong, itNhay, makeCanvas });
  const khongGian = createKhongGian({ g, makeCanvas, ctx, calm: giamChuyenDong, vung: cacVung });
  let raiNay = 1; // mảnh tự rải ở lớp sâu còn hiện bao nhiêu, vùng có tranh thật thì tắt
  let canhNay = null; // lớp bối cảnh từ file cảnh của khung này: của phòng, hoặc của chỗ ngoài không gian
  let phongNay = null; // lớp phòng Cinder của khung này, null thì vẽ khối
  let bossCu = { state: null, luc: -9 };
  let trum3 = null; // mẫu Scrapmaw 3D (trum-3d/noi.mjs) của khung đang vẽ, null là vẽ bản 2D
  const noiCu = new Map(); // id sinh vật -> trạng thái nối dáng
  const dutLuc = new Map(); // id neo -> lúc đứt
  let thanCu = null; // thân Scrapmaw lần vẽ cuối, để còn hình lúc gục
  // Vỡ tổ: giây 1,2 tới 2 rời trụ lõi ra chỗ đứng đầu pha 2. raTo: chỗ đó cách tâm trụ bao xa về phía cửa, đúng như boss.mjs.
  const raTo = () => (ctx.map.solids?.find((s) => s.id === 'CINDER:CORE')?.r ?? 1) + (ctx.c1?.so?.BossPhase?.['BS-1-P2']?.BodyRadius ?? 1.4) + 0.2;
  const truot = (time) => { const k = Math.max(0, Math.min(1, (time - bossCu.luc - 1.2) / 0.8)); return k * k * (3 - 2 * k); };
  const trumTrung = createTrumTrung();
  let neoLuc = -9; let quayLuc = -9; let trumTrai = true; // Scrapmaw: lần cuối neo trúng đạn, đang quay sang bên nào
  const dungCu = createDungCu(ctx, { calm: giamChuyenDong, makeCanvas, hinh: (ten, opts) => findImage([ten], opts) });
  const anhSang = createAnhSang({ g, ctx, makeCanvas, itNhay });
  // Node khai thác xong vỡ thành mảnh cắt từ đúng hình đang vẽ, ở đúng chỗ khung cuối. Hòm và đồ nhặt bằng tay thì không.
  const voNode = createVoNode({ ctx, makeCanvas, calm: giamChuyenDong, itNhay });
  let gioVe = 0;
  ctx.events.on('node:done', ({ nodeId } = {}) => {
    const n = ctx.map?.nodes?.find((o) => o.id === nodeId);
    const s = n?.kind === 'Node' && shapeOf(ctx, 'Node');
    const entry = s && findImage([n.id, n.contentId], { state: 'n2' });
    if (!entry?.img) return;
    const [bx, by] = basePoint(n.x, n.z, 0, P);
    const o = spriteBox(entry, bx, by, fitScale(entry.base, coCua(s)));
    const pl = ctx.player;
    const xa = pl ? [P.X(n.x - pl.x, n.z - pl.z), P.Y(n.x - pl.x, n.z - pl.z)] : [0, 0];
    const L = Math.hypot(...xa) || 1;
    voNode.them(n, {
      img: entry.img, unit: (o.x1 - o.x0) / entry.img.width, lech: [(o.x0 + o.x1) / 2 - bx, (o.y0 + o.y1) / 2 - by],
      nhip: dapDenh.cua(HO_NODE[n.kind] ?? 'rock', n.id, n.x, n.z, gioVe), xaNguoi: xa.map((v) => v / L),
    });
  });
  let giat = 0; // độ giật của dụng cụ khung này
  const mauCu = new Map(); // id con vật -> { hp, luc } để chớp trắng khi mất máu
  const dangCu = new Map(); // id -> { dang, luc } lần đổi dáng gần nhất
  const tenLoai = createTenLoai();
  ctx.events.on('game:launch', () => tenLoai.quen());
  const riengCu = new Map(); // mã -> số lệch riêng, khỏi băm lại mỗi khung
  const rieng = (ma) => riengCu.get(ma) ?? (riengCu.set(ma, lech(ma)), riengCu.get(ma));
  const huongCu = new Map(); // id con vật -> đang lật hay không
  const khopVe = createKhop(makeCanvas);
  const captureHud = createCaptureHud({ calm: giamChuyenDong });
  const troi = createTroi({ calm: giamChuyenDong });
  const dapDenh = createDapDenh(ctx, { calm: giamChuyenDong });
  const ngach = createNgach({ calm: giamChuyenDong });
  const sights = createSights({ makeCanvas, findImage, bake: painter.bake, calm: giamChuyenDong });
  const songSau = createSongSau({ ctx, bong: sights.bong, findImage, calm: giamChuyenDong });
  const nhac = createNhac(); // lời nhắc, vòng giữ, phản hồi Scrapmaw (Dev 3)

  // Dựng lại khi map đổi.
  function mapCache() {
    const map = ctx.map;
    const key = `${map?.id}|${map?.layoutHash}|${map?.seed}`;
    if (cache && cache.map === map && cache.key === key) return cache;
    occlusion.clear();
    l0Admit.clear();
    shadowStates.clear();
    trimCache.clear();
    cache = map ? daDung.get(map) : null;
    if (cache?.key === key) return cache;
    const statics = [];
    const props = new Map((map?.props ?? []).map((p) => [p.id, p]));
    for (const s of map?.solids ?? []) {
      if (/invis/i.test(s.kind ?? '')) continue;
      const poly = footprint(s);
      const h = s.h ?? DEFAULT_H[s.kind] ?? 1.2;
      // Vật đặt sẵn có va chạm: nhận hình theo mã và loại của nó, rồi mới tới loại vật cản.
      const prop = s.kind === 'CinderProp' ? props.get(s.id.replace(/^CINDER:/, '')) : null;
      const keys = prop ? [prop.id, prop.type, s.kind] : [s.id, s.group, s.kind];
      if (s.group === 'keel' && map.belly) s.whole = { id: 'keel', ...map.belly.hull };
      statics.push({ id: s.id, keys, solid: s, poly, h, box: boxOf(poly, h), color: SOLID_PROP_COLOR[prop?.type] ?? MAU[s.kind] ?? MAU.unknown });
    }
    // Trong Cinder không có lớp sâu tự sinh, chỉ có sàn phẳng ở L2.
    const ground = isCinder(map) ? cinderFloor(ctx.data, ctx.params, map.bounds) : null;
    const decor = ground ? {} : buildDecor(ctx.data, map, ctx.rng, ctx.params);
    for (const layer of Object.values(decor)) {
      layer.sprites = new Map(); // nướng ở bakeDecor, theo góc camera
    }
    const creatureSpots = new Map();
    for (const c of map?.creatures ?? []) {
      const r = ctx.rng.fork(`creature:${c.id}`);
      // Độ lệch theo tỷ lệ của ScatterRadius, con đầu đứng đúng marker.
      creatureSpots.set(c.id, Array.from({ length: c.count ?? 1 }, (_, i) => {
        if (i === 0) return [0, 0];
        const a = r() * Math.PI * 2;
        const d = 0.27 + r() * 0.73;
        return [Math.cos(a) * d, Math.sin(a) * d];
      }));
    }
    cache = { map, key, statics, decor, creatureSpots, ground, boxAngle: null, bakeAngle: null };
    if (map) daDung.set(map, cache);
    return cache;
  }

  function followAngle(c, dragging) {
    const angle = `${P.yawDeg}|${P.pitchDeg}`;
    if (c.boxAngle !== angle) {
      for (const s of c.statics) { s.box = boxOf(s.poly, s.h); s.khung = null; }
      c.boxAngle = angle;
    }
    if (c.bakeAngle === angle || (dragging && c.bakeAngle !== null)) return;
    for (const layer of Object.values(c.decor)) {
      layer.sprites = new Map(layer.variants.map((v) => [v, bakeVariant(v, layer.profile, layer.res, makeCanvas, P)]));
    }
    c.bakeAngle = angle;
  }

  ctx.events.on('params:changed', ({ key = '' } = {}) => {
    if (/^Layer(VisualProfile|Coverage)\./.test(key)) { cache = null; daDung = new WeakMap(); }
  });

  const visibleLayer = (name) => ctx.debug?.layers?.[name] !== false;

  // Mảnh của một lớp đang nằm trong màn.
  // Sprite của một mảnh lớp sâu: ảnh nếu có khai cho lớp, không thì khối nướng sẵn.
  // Mảnh đặt tay (sàn bến) không lấy ảnh chung của lớp. L2, L3, L4 lật ngang theo mã mảnh, L0 thì không.
  function layerSprite(name, layer, piece) {
    const entry = piece.landmark ? null : findImage([`${name}:${piece.variant.wreck ? 'wreck' : 'rock'}`, name, `L2:${piece.area}`, 'L2:outer_belt_near'], { id: piece.id, types: ['sprite'] });
    if (!entry) return layer.sprites.get(piece.variant);
    layer.baked ??= new Map();
    const khu = `${entry.name}|${SANG_KHU[piece.area] ?? 1}`;
    let baked = layer.baked.get(khu);
    if (!baked) {
      const goc = entry.asIs ? DEEP_AS_IS[name] : layer.profile;
      const canvas = painter.bake(entry.img, name === 'L0' ? goc : { ...goc, BrightnessCap: goc.BrightnessCap * (SANG_KHU[piece.area] ?? 1) }, (layer.res * PX_PER_U) / entry.pxPerU, layer.res);
      layer.baked.set(khu, baked = { canvas, fill: painter.opaqueShare(entry.img), faces: [] });
    }
    const side = name !== 'L0' && mirrored(piece.id) ? 1 : 0;
    const face = (baked.faces[side] ??= { canvas: side ? painter.mirror(baked.canvas) : baked.canvas, sprites: new Map() });
    let sprite = face.sprites.get(piece.variant);
    if (!sprite) {
      // Tâm chân đế của mảnh lớp sâu là tâm mặt trên.
      const box = spriteBox(entry, 0, 0, fitScale(entry.base, name === 'L0' ? { w: piece.variant.ext.w, d: piece.variant.ext.w } : piece.variant.ext)); // L0 khai rất dẹt, lấy theo bề dài
      sprite = { canvas: face.canvas, fill: baked.fill, ox: -box.x0, oy: -box.y0, w: box.x1 - box.x0, h: box.y1 - box.y0 };
      face.sprites.set(piece.variant, sprite);
    }
    return sprite;
  }

  // Mảnh trôi tầng giữa (GD-133): 16 hình của Art (ART-82), vẽ đúng cỡ hình.
  const manhNho = new Map(); // phiên bản ảnh và tên hình -> canvas đã nướng
  const manhArt = () => ['near', 'mid', 'far'].map((k) => images?.all(`troi:${k}`) ?? []);
  function nuongManh(entry, prof) {
    const khoa = `${images.version}|${entry.name}`;
    let c = manhNho.get(khoa);
    if (c) return c;
    const img = entry.img;
    if (nong.laTrong(img)) return null; // chưa giải nén xong, khung sau làm
    // Độ sáng, bão hòa theo lớp L2, không phủ sương xanh.
    manhNho.set(khoa, c = painter.bake(img, { ...prof, Fog: 0 }, 1, 1));
    return c;
  }
  /** Nướng sẵn lúc màn còn tối, mỗi khung chừng HAN_NHAP ms. false: còn ảnh chưa nướng. */
  function soanManh() {
    const prof = cache?.decor.L2?.profile;
    if (!prof?.FloatCell || imageMode() === 'khoi') return true;
    const dau = performance.now();
    let du = true;
    for (const e of manhArt().flat()) {
      if (manhNho.has(`${images.version}|${e.name}`)) continue;
      if (performance.now() - dau > HAN_NHAP) return false;
      const c = nuongManh(e, prof);
      if (!c) du = false;
      else if (caiDat.mayCham()) c.getContext('2d').getImageData(0, 0, 1, 1); // tô ngay, không thì cả chục hình dồn vào cuối khung
    }
    return du;
  }
  /** Mảnh của khung này đã có hình, kèm chân đế để nhận bóng. */
  function manhKhung(cam, prof, map, time) {
    if (!prof?.FloatCell) return [];
    const art = manhArt();
    const out = [];
    for (const m of manhQuanh(prof, map, cam.x, cam.z, time, { still: giamChuyenDong(), nua: chatLuong() === 'nhe', itXa: caiDat.mayCham() })) { // không card: khu Xa vượt trần thời gian vẽ
      const list = art[m.khu].length ? art[m.khu] : art[0];
      const entry = list[Math.floor(m.art * list.length)];
      const canvas = entry && nuongManh(entry, prof);
      if (!canvas) continue;
      const size = entry.img.width / entry.pxPerU;
      const r = size * 0.45; // hình chừa mép trong, chân đế nhỏ hơn bề ngang một chút
      const poly = Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4) * r, Math.sin((i * Math.PI) / 4) * r]);
      // Không card thì vẽ xoay tốn hơn 1 ms mỗi khung: để mảnh đứng thẳng.
      out.push({ ...m, size, rot: caiDat.mayCham() ? 0 : m.rot, canvas, piece: { id: m.id, h: m.h, variant: { poly } } });
    }
    return out;
  }
  function veManh(cam, list) { // không tự pha đêm: lớp đêm phủ sau đã làm tối một lần
    const k = cam.scale();
    for (const m of list) {
      const p = cam.toScreen(m.x, m.z, m.h);
      const w = m.size * PX_PER_U * k;
      const h = (w * m.canvas.height) / m.canvas.width;
      if (p.x < -w || p.x > SCREEN_W + w || p.y < -w || p.y > SCREEN_H + w) continue;
      g.translate(p.x, p.y);
      g.rotate(m.rot);
      g.drawImage(m.canvas, -w / 2, -h / 2, w, h);
      g.rotate(-m.rot);
      g.translate(-p.x, -p.y);
    }
  }

  // Sàn đặt tay ở lớp sâu (sàn bến) có texture sàn thì tô texture.
  function layerFloor(layer, piece, x, z) {
    const entry = piece.landmark ? findImage([piece.landmark], { types: ['floor'] }) : null;
    if (!entry) return null;
    layer.baked ??= new Map();
    let canvas = layer.baked.get(entry);
    if (!canvas) layer.baked.set(entry, canvas = painter.bake(entry.img, layer.profile, PX_PER_U / entry.pxPerU, 1));
    const poly = piece.variant.poly.map(([px, pz]) => [px + x, pz + z]);
    const origin = [Math.min(...poly.map((p) => p[0])), Math.max(...poly.map((p) => p[1]))];
    return { canvas, poly, origin, h: piece.h };
  }

  function visiblePieces(name, layer, cam, time, night = 0) {
    const out = [];
    const k = cam.scale();
    const f = layer.profile.Parallax;
    // Tra hình cho mọi mảnh trên map mỗi khung thì tốn hơn cả vẽ: nhớ lại tới khi đổi góc nhìn, bộ hình hay chế độ ảnh.
    const khoa = `${images?.version}|${imageMode()}|${P.yawDeg}|${P.pitchDeg}`;
    if (layer.khoaNho !== khoa || layer.nhoTu !== layer.sprites) Object.assign(layer, { khoaNho: khoa, nhoTu: layer.sprites, nho: new Map() });
    for (const piece of layer.pieces) {
      if (night && !piece.landmark && sparseOut(piece.id)) continue;
      if (piece.landmark ? canhNay?.thay?.has(piece.landmark) : raiNay <= 0.01) continue;
      const [x, z] = pieceAt(piece, f, cam.x, cam.z, time);
      const p = cam.toScreen(x, z, piece.h);
      let s = layer.nho.get(piece);
      if (!s) layer.nho.set(piece, s = layerSprite(name, layer, piece));
      const left = p.x - s.ox * k;
      const top = p.y - s.oy * k;
      if (left > SCREEN_W || top > SCREEN_H || left + s.w * k < 0 || top + s.h * k < 0) continue;
      out.push({ piece, x, z, s, left, top, w: s.w * k, h: s.h * k, floor: layerFloor(layer, piece, x, z) });
    }
    return out;
  }

  const drawPieces = (cam, list, alpha = 1, night = 0) => {
    for (const v of list) {
      g.globalAlpha = typeof alpha === 'function' ? alpha(v) : alpha;
      if (v.floor) painter.floor(cam, v.floor.canvas, PX_PER_U, v.floor.poly, v.floor.h, v.floor.origin);
      else g.drawImage(painter.tinted(v.s.canvas, night), v.left, v.top, v.w, v.h);
    }
    g.globalAlpha = 1;
  };

  function sky(cam, time) {
    g.fillStyle = MAU.sky;
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    if (isCinder(ctx.map)) return;
    if (khongGian.dat(cam, ctx.map)) { khongGian.troi(cam, time); return; }
    const f = param(ctx, 'LayerVisualProfile.Sky.Parallax', 0.05);
    const ox = P.X(cam.x, cam.z) * f + (giamChuyenDong() ? 0 : time * SAO_TROI);
    const oy = P.Y(cam.x, cam.z) * f;
    const W = SCREEN_W * 1.6;
    const H = SCREEN_H * 1.6;
    const entry = findImage(['sky'], { types: ['sprite', 'floor'] });
    if (entry) {
      // 1 px của file là 1 px màn. Tâm ảnh ứng với giữa map, trôi theo parallax và không hở mép.
      const b = ctx.map?.bounds;
      const [mx, my] = b ? basePoint((b.minX + b.maxX) / 2, (b.minZ + b.maxZ) / 2, 0, P) : [0, 0];
      const [cx, cy] = basePoint(cam.x, cam.z, 0, P);
      const [w0, h0] = [Math.max(entry.img.width, RONG_CHUAN), Math.max(entry.img.height, SCREEN_H)];
      const to = Math.max(1, SCREEN_W / w0); // khung rộng hơn hình thì phóng đều cả hai chiều, không kéo méo
      const [w, h] = [w0 * to, h0 * to];
      const clamp = (v, lo) => Math.min(0, Math.max(lo, v));
      g.drawImage(entry.img, clamp(SCREEN_W / 2 + (mx - cx) * f - w / 2, SCREEN_W - w), clamp(SCREEN_H / 2 + (my - cy) * f - h / 2, SCREEN_H - h), w, h);
      return;
    }
    g.fillStyle = MAU.star;
    for (const [x, y, size] of stars) {
      const sx = ((((x * SCREEN_W) / RONG_CHUAN - ox) % W) + W) % W - SCREEN_W * 0.3; // sao rải cho 16:9, giãn theo khung
      const sy = (((y - oy) % H) + H) % H - SCREEN_H * 0.3;
      if (sx >= 0 && sx < SCREEN_W && sy >= 0 && sy < SCREEN_H) g.fillRect(sx, sy, size, size);
    }
  }

  // Ngoài trời bóng nghiêng theo hướng nắng chung, cùng hướng bóng vách và xác tàu.
  const huongNang = (prof) => anhSang.noi('BEN-EMBER')?.nang ?? prof.OffsetDirection;

  function drawShadow(cam, s, prof) {
    const p = shadowParams(lookDistance(s.hit, s.cao ?? 0, prof), prof);
    if (!p) return;
    const o = hinhBong.get(s.id);
    if (o) {
      const nang = huongNang(prof);
      const xa = Math.max(Math.hypot(...prof.OffsetDirection) * prof.OffsetPerHeight * s.hit.d, o.day ?? 0); // chỗ rơi xa như cũ, đổi sang hướng nắng
      const [x, z] = [s.x + nang[0] * xa, s.z + nang[1] * xa];
      const q = cam.toScreen(x, z, -s.hit.d);
      const r = cam.toScreen(x + nang[0], z + nang[1], -s.hit.d);
      bongHinh(g, s.id, o, q.x, q.y, [r.x - q.x, r.y - q.y], { to: p.size, dam: Math.min(0.75, p.alpha * s.weight * (s.id === 'player' ? 1.5 : 1.2)), nhoe: Math.max(2, p.blur) });
      if (s.id !== 'player') return;
    }
    const nho = o ? 0.5 : 1; // có bóng dáng thì đốm cũ còn một nửa và dẹt hơn: chỉ chỗ người trên sàn
    const { lx, lz } = shadowPoint(s.x, s.z, s.hit.d, prof);
    const q = cam.toScreen(lx, lz, -s.hit.d);
    const sprite = shadowSprite(p.blur);
    const k = ((s.width * 108 * p.size * nho) / 2 / sprite.rx) * cam.scale();
    const tilt = (P.squash / Math.SQRT1_2) * (o ? 0.7 : 1);
    g.globalAlpha = p.alpha * s.weight;
    g.drawImage(sprite.canvas, q.x - (sprite.canvas.width * k) / 2, q.y - (sprite.canvas.height * k * tilt) / 2, sprite.canvas.width * k, sprite.canvas.height * k * tilt);
    g.globalAlpha = 1;
  }

  // Đêm và trên tàu lớn nền gần đen, bóng đen mất vào nền: đèn bộ đồ hắt một vệt sáng nhạt xuống đúng chỗ bóng rơi (GD-133).
  function soiDuoi(cam, s, d, he, prof) {
    const { lx, lz } = shadowPoint(s.x, s.z, d.hit.d, prof);
    g.globalAlpha = d.weight * he;
    glow(g, cam, lx, lz, 0.8, '#9C93D6', -d.hit.d); // vật cảnh
    g.globalAlpha = 1;
  }

  // Giảm chuyển động (UI-51): không nháy, người đang bất tử mờ đứng yên.
  const blinking = (pl, time) => (pl.invulnerable && (itNhay() || Math.floor(time * 16) % 2 === 0));

  function playerExtras(cam, pl, r) {
    aimLine(cam, pl);
    if ((pl.stunTime ?? 0) > 0) ring(g, cam, pl.x, pl.z, r * 1.2, { stroke: MAU.H02, width: 4, h: 1.25, dash: [8, 6] });
  }

  function playerBody(cam, pl, time) {
    const blink = blinking(pl, time);
    if (!isCinder(ctx.map)) troi.xi(g, cam, pl, time, MAU.dust);
    const khoaTay = `hold:${dungCuCam(ctx)}`;
    const tay = ctx.game && findImage(ctx.game.equipment?.[dungCuCam(ctx)] >= 2 ? [`${khoaTay}_b2`, khoaTay] : [khoaTay]); // món chưa có hình bậc 2 thì dùng hình bậc 1
    const cam3d = ctx.game && pl.mode !== 'exited' && co3d(ctx) ? dungCu.tay3d(pl, giat) : null;
    const sung = cam3d && VU_KHI[cam3d.ma] ? cam3d : null; // món đã có bản 3D thì model tự cầm
    const cam_ = () => { if (tay && !sung && pl.mode !== 'exited') veTayCam(g, cam, dungCu.ngam(pl), tay, giat, dungCu.cua(time)); };
    const quayLung = P.depth(pl.faceX, pl.faceZ) > 0.3;
    const khi = () => dungCu.phut(g, cam, pl, time);
    if (quayLung) cam_(); else khi(); // quay lưng thì vòi ở phía mình nên khí đè lên người
    if (veNguoi(ctx, g, cam, pl, time, { alpha: blink ? 0.45 : 1, tay: tay ? 1 : 0, haiTay: dungCuCam(ctx) === 'TOL-604', sung })) { if (quayLung) khi(); else cam_(); return; }
    if (quayLung) khi();
    if (blink) g.globalAlpha = 0.45;
    const shape = shapeOf(ctx, 'Player');
    const r = pl.radius;
    cylinder(g, cam, pl.x, pl.z, r, shape?.Height ?? 1, pl.mode === 'suffocating' ? '#FFB0B0' : shape?.Color ?? MAU.player);
    g.globalAlpha = 1;
  }

  // Chỉ hiện khi đang dùng trang bị, bình thường đã có dấu ngắm ở con trỏ.
  function aimLine(cam, pl) {
    if (!pl.aiming || (ctx.game && findImage([`hold:${dungCuCam(ctx)}`]))) return; // cầm dụng cụ thì chính nó chỉ hướng
    const fx = pl.faceX ?? 1;
    const fz = pl.faceZ ?? 0;
    const len = Math.hypot(fx, fz) || 1;
    // Có model thì vạch đi từ trước ngực, vẽ trụ thì đi từ mặt trên.
    const [h, r0] = coModel(ctx) ? [0.55, 0.4] : [1, 0];
    const a = cam.toScreen(pl.x + (fx / len) * r0, pl.z + (fz / len) * r0, h);
    const b = cam.toScreen(pl.x + (fx / len) * 0.9, pl.z + (fz / len) * 0.9, h);
    g.lineCap = 'round';
    for (const [color, width] of [[MAU.ink, 9], [mauNguoi(), 5]]) {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    }
    g.lineCap = 'butt';
  }

  // Viền nét đứt của người khi bị vật cản hoặc L0 che.
  function playerOutline(cam, pl) {
    const k = cam.scale();
    const shape = shapeOf(ctx, 'Player');
    const rx = 108 * pl.radius * k;
    const ry = rx * P.squash;
    const a = cam.toScreen(pl.x, pl.z, 0);
    const b = cam.toScreen(pl.x, pl.z, shape?.Height ?? 1);
    g.beginPath();
    g.ellipse(a.x, a.y, rx, ry, 0, 0, Math.PI);
    g.lineTo(b.x - rx, b.y);
    g.ellipse(b.x, b.y, rx, ry, 0, Math.PI, Math.PI * 2);
    g.closePath();
    g.setLineDash([10, 7]);
    for (const [color, width] of [[MAU.ink, 6], [mauNguoi(), 3]]) {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.stroke();
    }
    g.setLineDash([]);
    aimLine(cam, pl);
  }

  function floor(cam, map, time) {
    const c = map.corridor;
    if (c) {
      const poly = [[c.minX, c.minZ], [c.maxX, c.minZ], [c.maxX, c.maxZ], [c.minX, c.maxZ]];
      const entry = findImage(['corridor'], { types: ['floor'] });
      if (entry) painter.floor(cam, entry.img, entry.pxPerU, poly, 0, [c.minX, c.maxZ]);
      else {
        // Vệt sáng mờ dọc giữa hai hàng phao, tan hết ở hai mép.
        const [a, b] = [cam.toScreen(c.minX, c.minZ), cam.toScreen(c.maxX, c.minZ)];
        const doc = cam.toScreen(c.minX, c.maxZ);
        const n = [doc.y - a.y, a.x - doc.x]; // vuông góc với mép trên màn
        const L = Math.hypot(...n) || 1;
        const w = ((b.x - a.x) * n[0] + (b.y - a.y) * n[1]) / L;
        const sang = g.createLinearGradient(a.x, a.y, a.x + (n[0] / L) * w, a.y + (n[1] / L) * w);
        for (const [t, k] of [[0, 0], [0.5, 0.1], [1, 0]]) sang.addColorStop(t, `rgba(${MAU.corridorLight}, ${k})`);
        flat(g, cam, poly, sang);
        if (map.rim?.vien) for (const p of buoysOf(map)) glow(g, cam, p.x, p.z, 1.3, MAU.buoy, 0.5 * anhSang.phao(p.id, time));
      }
      if (entry && imageMode() === 'vien') flat(g, cam, poly, null, '#FF00FF', 2);
    }
  }

  // Đèn trên vỏ Station Cinder: chỗ đặt theo khai-bao-A.json (chua_co_khoa) của Art. Ba đèn vách còn sáng, ba đèn chết.
  const DEN_VACH = [[89.7, 65.4, 2.4, 'on'], [113.4, 70.4, 2.4, 'on'], [95, 58.6, 1.6, 'on'], [84.8, 68.5, 2.4], [98.8, 65.8, 2.4], [105.4, 62.6, 1.6]];
  // Thân đèn vẽ dưới lớp tối như vỏ trạm, quầng sáng gom vào quang để vẽ sau lớp tối.
  function datDen(cam, khoa, x, z, h, sang, quang, toi) {
    const entry = findImage([khoa], { state: sang ? 'on' : null });
    if (!entry) return false;
    const box = spriteBox(entry, ...basePoint(x, z, h, P), 1);
    painter.night = toi(x, z); // tối theo chỗ đứng như vỏ trạm bên cạnh (mucToi)
    painter.sprite(cam, entry.img, box, 1, false);
    painter.night = 0;
    if (sang) quang.push([x, z, h + 0.3]);
    return true;
  }

  // Đèn nháy và các mảnh đặt tay ở L1 (không va chạm).
  function lamps(cam, time, night, toi) {
    const quang = [];
    if (ctx.map?.landmarks?.some((l) => l.id === 'LM-CINDER')) for (const [x, z, h, sang] of DEN_VACH) datDen(cam, 'cinder:den', x, z, h, sang, quang, toi);
    for (const mark of ctx.data?.LandmarkDecor ?? []) {
      if (mark.LayerID !== 'L1') continue;
      const sang = itNhay() || Math.floor(time) % 2 === 0; // đổi tối đa một lần mỗi giây (Art 2026-12-24)
      if (mark.LandmarkID === 'LM-CINDER' && datDen(cam, 'cinder:hieu', mark.Center[0], mark.Center[1], 2.4, sang, quang, toi)) continue;
      if (!sang) continue;
      if (night) glow(g, cam, mark.Center[0], mark.Center[1], 1.8, MAU.cinder, mark.Height);
      prism(g, cam, footprint({ shape: 'box', x: mark.Center[0], z: mark.Center[1], w: mark.Size[0], d: mark.Size[1] }), 0.3, MAU.cinder, { y0: mark.Height });
    }
    return quang;
  }

  // Hình Scrapmaw và vùng báo đòn to hơn phòng: cắt theo lòng phòng của con vật, để không thò ra ngoài vách.
  // cao: phần dựng đứng được giữ lại phía trên sàn, 0 là chỉ mặt sàn. lo: nới hai cạnh phía trước cho càng, đuôi của thân trùm.
  function trongPhong(cam, o, cao, draw, lo = 0) {
    const z = isCinder(ctx.map) && o ? ctx.map.zones?.find((v) => o.x >= v.minX && o.x <= v.maxX && o.z >= v.minZ && o.z <= v.maxZ) : null;
    if (!z) { draw(); return; }
    const at = (x, y, h) => { const p = cam.toScreen(x, y, h); return [p.x, p.y]; };
    g.save();
    const [x0, z0] = [z.minX - lo, z.minZ - lo];
    path(g, [at(x0, z0, 0), at(z.maxX, z0, 0), at(z.maxX, z0, cao), at(z.maxX, z.maxZ, cao), at(x0, z.maxZ, cao), at(x0, z.maxZ, 0)]);
    g.clip();
    draw();
    g.restore();
  }

  function sceneItems(view, c, visible) {
    const { camera: cam, player: pl, hazards, time } = view;
    trum3 = pl && ctx.render?.trum3D?.hoatDong() ? ctx.render.trum3D : null;
    const map = c.map;
    const items = [];
    const casters = [];
    const duoiTranh = [];
    vatCho = 0;
    const doiVo = ctx.boss?.state === 'transition' ? time - bossCu.luc : -1;
    const rungDo = doiVo >= 1.2 && doiVo < 1.9 && !giamChuyenDong();
    const phongTrum = rungDo && map.zones?.find((v) => ctx.boss.x >= v.minX && ctx.boss.x <= v.maxX && ctx.boss.z >= v.minZ && ctx.boss.z <= v.maxZ);
    const trongPhongTrum = (o) => !!phongTrum && o.x > phongTrum.minX && o.x < phongTrum.maxX && o.z > phongTrum.minZ && o.z < phongTrum.maxZ;
    const add = (poly, h, draw, extra = {}) => {
      const box = extra.box ?? boxOf(poly, h);
      if (!visible(box)) return;
      let x = 0; let z = 0;
      for (const p of poly) { x += p[0]; z += p[1]; }
      if (phongNay && !extra.phong && phongNay.an(x / poly.length, z / poly.length)) return; // đồ trong phòng chưa mở
      const ve = rungDo && extra.rung ? () => { g.save(); g.translate(Math.sin(time * 55 + x) * 3 * cam.scale(), 0); draw(); g.restore(); } : draw;
      items.push({ poly, box, key: P.depth(x, z) / poly.length, draw: ve, h, ...extra });
    };
    const around = (x, z, r) => footprint({ shape: 'circle', x, z, r }, 8);
    // Vật nhỏ ở xa khung hình thì bỏ qua trước khi tính gì khác. Chừa 8 u cho hình to hơn va chạm và cho bóng rơi xuống lớp sâu.
    const hopGan = { x0: 0, x1: 0, y0: 0, y1: 0 }; // dùng lại một hộp, hàm này chạy cho mọi vật trên map
    const gan = (x, z) => { const a = P.X(x, z), b = P.Y(x, z), m = 8 * PX_PER_U; hopGan.x0 = a - m; hopGan.x1 = a + m; hopGan.y0 = b - m; hopGan.y1 = b + m; return visible(hopGan); };
    const troiCua = (ho, id, x, z) => ({ dx: 0, sx: 1, sy: 1, uon: 0, pha: 0, ...dapDenh.cua(ho, id, x, z, time) });
    const [XIN_X, XIN_Y] = [P.X(cam.x, cam.z), P.Y(cam.x, cam.z)];
    const [RONG_X, RONG_Y] = [SCREEN_W / 2 / cam.scale() + 550, SCREEN_H / 2 / cam.scale() + 550]; // px, xa bằng khoảng nạp trước của tranh nền
    const den = ctx.render.xin; // GD-184: camera sắp lia tới đó thì vật quanh đó cũng là sắp vào
    const [DEN_X, DEN_Y] = den ? [P.X(den.x, den.z), P.Y(den.x, den.z)] : [XIN_X, XIN_Y];
    const quanh = (b, x, y, bot) => b.x1 > x - RONG_X + bot && b.x0 < x + RONG_X - bot && b.y1 > y - RONG_Y + bot && b.y0 < y + RONG_Y - bot;
    const sapVao = (b, bot = 0) => quanh(b, XIN_X, XIN_Y, bot) || quanh(b, DEN_X, DEN_Y, bot);
    const night = nightLevel(ctx);
    // Chỉ vật rắn đi qua đây mới pha màu đêm, cả khối lẫn ảnh.
    const dim = (draw, muc = night) => (muc ? () => { painter.night = muc; painter.vat = night > 0; draw(); painter.night = 0; painter.vat = false; } : draw);
    // Vật rắn ở xa trạm tối sẵn, đêm tối thêm trên nền đó.
    const mucToi = (x, z) => { const t = khongGian.toi(map, x, z); return t ? Math.round((1 - (1 - night) * (1 - t)) * 20) / 20 : night; };
    // Driftlife lúc chơi: tìm hình theo mã con rồi loài, thiếu thì vẽ khối. Neo Scrapmaw có khóa riêng để không lấy hình thân.
    // Dáng đòn giữ từ lúc báo trước tới hết lúc còn gây đòn, hồi sức mới về dáng cảnh giác. Đòn vùng (Arc Eel phóng điện) có hình đỏ riêng, khóa attack2, chưa có hình thì dùng alert.
    const coBoss = ctx.boss && findImage(['BS-1'], { state: 'p1' });
    const poseOf = (cr, keys) => {
      if (cr.part === 'body' && ctx.boss) return dangBoss(ctx.boss, cr, P);
      if (cr.part === 'anchor') return nutNeo(cr.hp, cr.maxHp);
      if (cr.state !== 'attack') return cr.state;
      if (!['telegraph', 'active'].includes(cr.attack?.phase)) return 'alert';
      if (cr.attack.shape !== 'circle') return 'attack';
      return findImage(keys, { state: 'attack2' })?.state === 'attack2' ? 'attack2' : 'alert';
    };
    // Một con: trôi theo lớp môi trường, cộng nét riêng của loài, khựng lúc vừa trúng đòn, duỗi về phía luồng lúc bị kéo.
    const nhipCon = (cr, tuTrung) => {
      const troi = dapDenh.cua(cr.speciesId, cr.id, cr.x, cr.z, time, { te: cr.state === 'stasis', nhanh: 0.5 + (0.5 * cr.hp) / cr.maxHp, mat: cr.faceDeg });
      const rig = !!khopCua(cr); // có khớp thì cánh tự đập, thôi co ngang cả tấm
      const n = nhipLoai(cr, troi.t, giamChuyenDong(), rig ? 0 : dapDenh.hoSo(cr.speciesId)?.WingSquash);
      const co = 0.88 + 0.24 * rieng(cr.id); // đàn có con to con nhỏ, va chạm giữ nguyên
      // Chúc đầu theo hướng đang bơi trên màn. Hình gốc quay trái, lật rồi thì quay phải nên góc đổi dấu.
      const mat = (cr.faceDeg * Math.PI) / 180;
      const [m0, m1] = [cam.toScreen(cr.x, cr.z, 0), cam.toScreen(cr.x + Math.cos(mat), cr.z + Math.sin(mat), 0)];
      const chuc = Math.max(-0.7, Math.min(0.7, Math.atan2(m1.y - m0.y, Math.abs(m1.x - m0.x)))) * (dapDenh.hoSo(cr.speciesId)?.HeadingTilt ?? 0) * (huongCu.get(cr.id) ? 1 : -1);
      const ra = { ...n, dy: n.dy + troi.dy, xoay: n.xoay + troi.xoay + (cr.state === 'stasis' ? 0 : chuc), sx: n.sx * co, sy: n.sy * co };
      const xe = dungCu.xe(cr.id, dapDenh.luat('HitShiftTime') ?? 0.15); // trúng đạn thì xê theo hướng bắn, chỉ là hình
      if (xe) {
        const q = cam.toScreen(cr.x + xe.x, cr.z + xe.z, 0);
        const xaXe = (dapDenh.hoSo(cr.speciesId)?.HitShift ?? 0) / (108 * cam.scale());
        ra.dx += (q.x - m0.x) * xaXe;
        ra.dy -= (q.y - m0.y) * xaXe;
      }
      if (giamChuyenDong()) return ra;
      if (tuTrung >= 0 && tuTrung < 0.2) { const k = 1 - tuTrung / 0.2; ra.sx *= 1 - 0.18 * k; ra.sy *= 1 + 0.12 * k; ra.dx += Math.sin(time * 90) * 0.05 * k; }
      if (cr.state === 'held' && pl) {
        const [a, b] = [cam.toScreen(cr.x, cr.z, 0), cam.toScreen(pl.x, pl.z, 0)];
        const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const giat = 0.05 + 0.03 * Math.max(0, Math.sin(time * 17));
        ra.dx += ((b.x - a.x) / L) * giat;
        ra.dy -= ((b.y - a.y) / L) * giat;
        ra.sx *= 1.08 + giat;
        ra.sy *= 0.94;
      }
      return ra;
    };
    // Con đã cắt bộ phận (bang-anh.json có "khop" ở tấm nghỉ) thì ảnh ghép lo mọi dáng còn sống.
    const khopCua = (cr) => {
      if (cr.part === 'body') { // Scrapmaw: vỡ tổ và lúc gục dùng luôn tấm khớp pha 2
        const pha = ['p2', 'transition', 'dead'].includes(ctx.boss?.state) ? 'p2' : ['idle', 'p1'].includes(ctx.boss?.state) ? 'p1' : null;
        const e = pha && findImage(['BS-1'], { state: pha });
        return e?.khop ? e : null;
      }
      if (cr.part || !DANG[cr.speciesId] || cr.hp <= 0) return null;
      const e = findImage([cr.id, cr.speciesId], { id: cr.id });
      return e?.khop ? e : null;
    };
    // Lật theo hướng nhìn trên màn (hình gốc quay sang trái), có khoảng lì để không lật qua lật lại.
    const songOf = (cr, dang, rig) => {
      const a = (cr.faceDeg * Math.PI) / 180;
      const phai = P.side(Math.cos(a), Math.sin(a));
      if (Math.abs(phai) > 0.25) huongCu.set(cr.id, phai > 0);
      const cu = mauCu.get(cr.id);
      if (!cu || cr.hp > cu.hp) mauCu.set(cr.id, { hp: cr.hp, luc: -1 });
      else if (cr.hp < cu.hp) {
        mauCu.set(cr.id, { hp: cr.hp, luc: time });
        if (cr.part === 'anchor') neoLuc = time;
      }
      const t = time - (mauCu.get(cr.id).luc);
      // Scrapmaw thở nhẹ.
      const tho = giamChuyenDong() ? 0 : Math.sin(time * 2) * 0.012;
      const boss = { dx: 0, dy: 0, xoay: 0, sx: 1, sy: 1 + tho, uon: 0, pha: 0 };
      let nhip = cr.part === 'body' ? boss : cr.part ? null : nhipCon(cr, t);
      if (cr.part === 'anchor' && cr.hp > 0 && !giamChuyenDong()) { // xúc tu căng: rung mạnh dần khi neo sắp vỡ, giật khi trúng
        const giat = t >= 0 && t < 0.35 ? 1 - t / 0.35 : 0;
        nhip = { dx: 0, dy: 0, xoay: 0, sx: 1, sy: 1, uon: 0, pha: time * 38 + 6 * rieng(cr.id), cang: 0.025 + 0.05 * (1 - cr.hp / cr.maxHp) + 0.18 * giat };
      }
      // Hình tĩnh đổi dáng thì co còn 0,85 rồi bung ra trong 0,1 giây. Con có khớp đã nối góc, co thêm là giật (GD-162).
      const d = dangCu.get(cr.id);
      if (d?.dang !== dang) dangCu.set(cr.id, { dang, luc: d ? time : -1 });
      const doi = time - dangCu.get(cr.id).luc;
      if (nhip && !cr.part && !rig && !giamChuyenDong() && doi >= 0 && doi < 0.1) { const k = 0.85 + 1.5 * doi; nhip = { ...nhip, sx: nhip.sx * k, sy: nhip.sy * k }; }
      // Trúng đòn: Driftlife sáng tối đa một nửa và viền sáng một nhịp (Art, GD-121). Scrapmaw và neo chớp trắng đúng bộ phận (GD-165):
      // xúc tu là cả tấm của nó, thân có khớp thì phủ trong khop.mjs (song.khop.chop).
      const sangLen = !cr.part && t >= 0 && t < 0.15 ? 1 - t / 0.15 : 0;
      const { muc: chop, mat } = cr.part ? trumTrung.trung(cr.id, cr.hp, time, giamChuyenDong()) : { muc: 0, mat: false };
      if (mat) dungCu.tia(cr.id); // trắng và tia trắng nghĩa là có mất máu (GD-165)
      return { nhip, lat: !cr.part && !!huongCu.get(cr.id), loe: cr.part ? (rig ? 0 : chop) : 0.5 * sangLen, chop, sanTrang: cr.part === 'anchor', vien: sangLen ? { mau: '#FFFFFF', muc: 0.7 * sangLen } : null, sam: cr.part ? 0 : 0.16 * rieng(`${cr.id}:sam`) };
    };
    // Tay vươn theo vệt của đòn Đâm càng và Quật xúc tu. Chỉ về phía sau màn thì vẽ dưới thân.
    const tayCua = (cam, cr) => {
      const don = cr.attack;
      const dai = don ? daiTay(don) : 0;
      const [ong, dau] = dai ? [findImage(['BS-1:tay']), findImage(['BS-1:' + DON_TAY[don.name]])] : [];
      if (!ong?.img || !dau?.img) return null;
      const run = don.phase === 'telegraph' && !giamChuyenDong() ? Math.sin(time * 40) * 0.05 : 0;
      const goc = (don.dirDeg * Math.PI) / 180;
      const diem = (d, ngang) => cam.toScreen(cr.x + Math.cos(goc) * d - Math.sin(goc) * ngang, cr.z + Math.sin(goc) * d + Math.cos(goc) * ngang, 0.6);
      const a = diem(0.8, 0);
      const phong = ctx.map.zones?.find((v) => cr.x >= v.minX && cr.x <= v.maxX && cr.z >= v.minZ && cr.z <= v.maxZ);
      const b = diem(Math.max(0.8, daiTrongPhong(dai, phong, cr.x, cr.z, goc)), run);
      return { sau: b.y < a.y, ve: () => veTay(g, a, b, 0.9 * PX_PER_U * cam.scale(), ong.img, dau.img) };
    };
    // Xúc tu vừa đứt: phần còn dính thân rụt về trong 0,2 giây.
    const tayRut = (cam, cr) => {
      const [ong, dau] = [findImage(['BS-1:tay']), findImage(['BS-1:tay-dut'])];
      return (ctx.boss?.anchors ?? []).flatMap((n) => {
        if (!n.broken) { dutLuc.delete(n.id); return []; }
        if (!dutLuc.has(n.id)) dutLuc.set(n.id, time);
        const u = (time - dutLuc.get(n.id)) / 0.2;
        if (u < 0 || u >= 1 || !ong?.img || !dau?.img) return [];
        const goc = Math.atan2(n.z - cr.z, n.x - cr.x);
        const diem = (d) => cam.toScreen(cr.x + Math.cos(goc) * d, cr.z + Math.sin(goc) * d, 0.6);
        const [a, b] = [diem(0.8), diem(0.8 + Math.max(0, Math.hypot(n.x - cr.x, n.z - cr.z) - 0.8) * (1 - u))];
        return [() => veTay(g, a, b, 0.9 * PX_PER_U * cam.scale(), ong.img, dau.img)];
      });
    };
    const addCreature = (goc, tam, alpha = 1) => {
      if (trum3 && goc.part === 'anchor' && !trum3.truoc(goc)) return; // mẫu 3D tự vẽ xúc tu và tấm neo, riêng tấm sát vách gần camera xếp lượt riêng để nằm trên trụ điện
      const vo = goc.part === 'body' && ctx.boss?.state === 'transition';
      if (vo && trum3) tam = trum3.giuTru ? 'p1' : 'p2'; // mẫu 3D liền một con, không mờ chéo hai tấm
      if (vo && !tam) { // 0,15 giây mờ chéo giữa hai tấm, lúc thân đang động
        const doi = time - bossCu.luc;
        if (doi >= 1.2 && doi < 1.35) { const k = (doi - 1.2) / 0.15; addCreature(goc, 'p1', 1 - k); addCreature(goc, 'p2', k); return; }
        tam = doi < 1.2 ? 'p1' : 'p2';
      }
      // Tấm pha 2 đứng trước trụ lõi rồi trượt tới chỗ đứng đầu pha 2.
      const k = vo ? truot(time) : 0;
      const cr = vo && tam === 'p2' ? { ...goc, x: goc.x - 0.6 - (raTo() - 0.6) * k, z: goc.z - 0.6 * (1 - k) } : goc;
      if (goc.part === 'body' && ctx.boss?.state !== 'dead') thanCu = goc;
      const keys = [cr.part === 'body' ? null : cr.id, cr.part === 'anchor' ? `${cr.speciesId}:anchor` : cr.speciesId];
      const poly = around(cr.x, cr.z, vo && tam === 'p2' ? 0.6 : cr.radius); // chân nhỏ lại để xếp hẳn trước trụ
      const h = creatureHeight(cr) + FLY;
      const dang = poseOf(cr, keys);
      const rig = khopCua(cr);
      const song = songOf(cr, dang, rig);
      // Ghép mỗi khung chỉ cho con đang trên màn, gan() còn nhận cả con cách 8 u.
      const [sx, sy, le] = [P.X(cr.x, cr.z), P.Y(cr.x, cr.z), 6 * PX_PER_U];
      const trenMan = visible({ x0: sx - le, x1: sx + le, y0: sy - le, y1: sy + le });
      if (vo && tam === 'p2' && !giamChuyenDong()) { // rơi xuống, bung quá cỡ rồi về cỡ thật (GD-167)
        const b = bung(time - bossCu.luc);
        song.nhip = { ...song.nhip, dy: song.nhip.dy + b.cao, sx: song.nhip.sx * b.to, sy: song.nhip.sy * b.to };
      }
      if (rig && cr.part === 'body') {
        const a = cr.attack;
        const goc = a ? (a.dirDeg * Math.PI) / 180 : pl ? Math.atan2(pl.z - cr.z, pl.x - cr.x) : Math.PI;
        const ben = P.side(Math.cos(goc), Math.sin(goc));
        if (Math.abs(ben) > 0.25 && trumTrai !== ben < 0 && time - quayLuc >= 0.4 && !ctx.boss.exposed) { trumTrai = ben < 0; quayLuc = time; }
        const tu = time - neoLuc;
        const doi = time - bossCu.luc; // giây từ lúc đổi trạng thái trùm
        const { vuaDam, ham } = trumTrung.truoc(ctx, cr, time);
        const [ma, d] = dangTrum(ctx.boss, a, { trai: trumTrai, trung: tu >= 0 && tu < 0.45, quay: time - quayLuc, doi, tam, vuaDam, ham });
        const { giay, motLan, tienDo } = DANG[ma][d];
        const giam = giamChuyenDong();
        // Lấy đà và đánh chạy theo giờ của đòn, dáng khác theo đồng hồ chung. Giảm chuyển động vẫn giữ lấy đà và đánh vì đó là thông tin né.
        const tuLuc = d.startsWith('vo') ? 0 : d.startsWith('noi') ? 0.5 : d === 'gam' ? 1.2 : d === 'ru' ? 0.6 : ctx.boss.state === 'transition' ? 1.35 : null; // dáng chạy theo giờ vỡ tổ, chết
        const pha = tienDo && tuLuc !== null ? (doi - tuLuc) / giay
          : d === 'ham' ? ham : tienDo && a ? a.t / (d.startsWith('bao') ? a.telegraph || 1 : giay) : giam ? 0 : motLan ? tu / giay : time / giay;
        const khoa = tam ? `${cr.id}:${tam}` : cr.id; // lúc mờ chéo hai tấm nối dáng riêng
        const nho = noiCu.get(khoa) ?? noiCu.set(khoa, {}).get(khoa);
        if (ctx.boss.state === 'p2' && noiCu.has(`${cr.id}:p2`)) { Object.assign(nho, noiCu.get(`${cr.id}:p2`)); noiCu.delete(`${cr.id}:p2`); noiCu.delete(`${cr.id}:p1`); }
        const goc0 = noiDang(nho, ma, d, pha, time) ?? gocCua(ma, d, pha);
        const goc1 = giam ? goc0 : themGoc(goc0, ma, { tho: Math.sin(time * 2.4), rung: (d.startsWith('bao') && d !== 'baoVach' && pha > 2 / 3) || d === 'gam' || d === 'sung' || /^(vo|noi)/.test(d) ? 1.5 * Math.sin(time * 45) : 0, vay: d === 'lao' ? Math.sin(time * 18) : d === 'gam' ? 2 * Math.sin(time * 12) : 0 });
        song.khop = { ma, dang: d, pha, goc: goc1, hien: nho.hien, khoa, chop: song.chop };
        song.lat = ma === 'BS-1-p2' && trumTrai; // pha 1 tự lật đầu trong dáng, pha 2 lật cả con
        if (ma === 'BS-1-p2') { // cú đâm vách: hình húc sát, dồn lại, vỏ rung lúc sắp khép (GD-164)
          const v = trumTrung.sau(ctx, cam, cr, rig.khop, goc1, { dang: d, time, lat: song.lat, giam, fly: FLY });
          if (song.chop) song.khop.bo = trumTrung.bo(rig.khop, cam, cr, ctx.player, song.lat, FLY);
          song.nhip = { ...song.nhip, dx: song.nhip.dx + v.dx, dy: song.nhip.dy + v.dy, sx: song.nhip.sx * v.sx, sy: song.nhip.sy * v.sy };
        }
        if (d === 'mo' || d === 'khung') { // lõi đập, cửa sổ A (3,2 giây) đập nhanh dần
          const qua = Math.max(0, 3.2 - ctx.boss.exposedTime);
          song.khop.sang = giamChuyenDong() ? 0.2 : 0.22 + 0.2 * Math.sin(d === 'mo' ? qua * (5 + 4 * qua) : time * 9);
        }
      } else if (rig && trenMan) {
        const tu = time - mauCu.get(cr.id).luc;
        const d = dangKhop(cr.speciesId, cr.state, tu >= 0 && tu < 0.35, cr.attack?.phase);
        const { giay, motLan } = DANG[cr.speciesId][d];
        // Giảm chuyển động thì đứng ở khung đầu của dáng. Trúng đòn đếm từ lúc trúng, không theo đồng hồ chung.
        const pha = giamChuyenDong() ? 0 : motLan ? tu / giay : time / giay + rieng(cr.id);
        const nho = noiCu.get(cr.id) ?? noiCu.set(cr.id, {}).get(cr.id);
        const goc = noiDang(nho, cr.speciesId, d, pha, time);
        song.khop = { ma: cr.speciesId, dang: d, pha, goc, hien: nho.hien, khoa: cr.id, sam: song.sam };
      }
      const look = dress(cam, keys, {
        x: cr.x, z: cr.z, poly, h, block: boxOf(poly, h), extent: cr.part === 'body' ? null : { w: cr.radius * 2, d: cr.radius * 2 }, /* boss: cỡ hình nằm ở tấm, không co theo bán kính va chạm (GD-167) */ state: !rig ? dang : cr.part !== 'body' ? null : song.khop.ma === 'BS-1-p2' ? 'p2' : 'p1',
        song, alpha,
        lift: cr.part === 'anchor' ? 0 : FLY, draw: () => drawCreature(g, cam, cr, view.time),
      });
      const b = !cr.part && ctx.render.bongHinh && BONG_THAT.has(cr.speciesId) ? look.bong : null;
      if (b && !b.img.manh) {
        const n = b.song?.nhip; const k = cam.scale();
        hinhBong.set(cr.id, { anh: b.img, w: (b.box.x1 - b.box.x0) * k * (n?.sx ?? 1), h: (b.box.y1 - b.box.y0) * k * (n?.sy ?? 1), ax: 0.5, ay: 0.5, lat: !!b.song?.lat, bay: true, x: cr.x, z: cr.z, day: cr.radius * 2 }); // day: tầm đẩy bóng tối thiểu, ngay dưới bụng thì thân che mất
      }
      const tay = cr.part === 'body' && look.image ? tayCua(cam, cr) : null;
      const rut = cr.part === 'body' && look.image ? tayRut(cam, goc) : [];
      const veThan = tay || rut.length ? () => { for (const ve of rut) ve(); if (tay?.sau) tay.ve(); look.draw(); if (tay && !tay.sau) tay.ve(); } : look.draw;
      const than = trum3 && cr.part ? () => (cr.part === 'body' ? trum3.ve(g, cam, pl, time) : trum3.veTam(g, cam, cr)) : cr.part === 'body' && look.image ? () => trongPhong(cam, cr, 8, veThan, 3) : look.draw;
      add(poly, h, look.image ? () => { than(); if (ctx.boss?.state !== 'dead' || cr.part !== 'body') drawCreatureCue(g, cam, cr); } : look.draw, { box: look.box, sang: true, ...(cr.part === 'body' && look.image && { trum: true, id: 'TRUM', theoHinh: true, con: 0.45 }) }); // trùm che người thì khoét như vách
    };

    // Vật trang trí không va chạm: phao hành lang, dấu hiệu ngách, đầu cáp, miệng ống. Thiếu hình thì không vẽ.
    const deco = (key, id, x, z, r = 0.4, h = 1, extra = {}, state = null) => {
      if (r < 2 && !gan(x, z)) return; // Rạn vụn là cụm to thì để khung hình của nó quyết định
      const entry = findImage([key], { id, state });
      if (!entry) return;
      const picture = spriteBox(entry, ...basePoint(x, z, 0, P), 1);
      if (laLon(entry.img) && sapVao(picture) && painter.cho(entry.img, picture) && visible(picture)) vatCho++;
      const nhip = key === 'corridor:buoy' && troiCua('buoy', id, x, z); // phao trôi, dấu hiệu và miệng ống đứng yên
      const veCoc = () => painter.sprite(cam, entry.img, picture, 1, false, nhip ? { nhip } : undefined);
      add(around(x, z, r), h, extra.toi ? dim(veCoc, extra.toi) : veCoc, { box: picture, sang: key === 'corridor:buoy', ...extra }); // toi: cọc cáp mất điện (GD-148)
    };
    decoOf(map, hazards, deco);
    // Phòng Cinder: vách, trụ, cánh cửa của Art thay khối vách, xếp trước sau cùng người.
    for (const { entry, box } of canhNay?.che ?? []) {
      const { foot, h } = entry.room;
      const ve = () => canh.mon(cam, { entry, box }, P, time);
      add(foot, h, phongNay ? ve : dim(ve), { box, id: entry.name, solid: true, phong: true });
    }
    // Cánh cửa đang trượt sang hai bên: mỗi nửa hình dời dọc cửa, chỉ thấy phần còn nằm trong khung cửa.
    for (const { entry, box, cua: d, phan } of phongNay?.truot ?? []) {
      const doc = d.w >= d.d;
      const nua = (doc ? d.w : d.d) / 2;
      add(entry.room.foot, entry.room.h, () => {
        for (const s of [-1, 1]) {
          const xa = s * phan * nua;
          const [dx, dz] = doc ? [xa, 0] : [0, xa];
          const goc = (t, h) => { const p = cam.toScreen(d.x + (doc ? t : 0), d.z + (doc ? 0 : t), h); return [p.x, p.y]; };
          g.save();
          path(g, [goc(xa, -1), goc(s * nua, -1), goc(s * nua, 4), goc(xa, 4)]);
          g.clip();
          const [x, y] = [P.X(dx, dz), P.Y(dx, dz)];
          canh.mon(cam, { entry, box: { x0: box.x0 + x, x1: box.x1 + x, y0: box.y0 + y, y1: box.y1 + y } }, P, time);
          g.restore();
        }
      }, { box, id: entry.name, solid: true, phong: true });
    }
    // Neo đã vỡ và xác Scrapmaw: vật không còn trong danh sách sinh vật nhưng vẫn nằm đó.
    if (coBoss) {
      for (const a of ctx.boss.anchors) if (a.broken) deco(`BS-1:${a.id}`, a.id, a.x, a.z, 0.6, 0.4, { rung: true }, 'broken');
      if (ctx.boss.state === 'dead' && bossCu.thay) {
        if ((trum3 || time - bossCu.luc < GIAY_CHET) && thanCu) addCreature({ ...thanCu, x: ctx.boss.x, z: ctx.boss.z, attack: null }); // đang gục, chưa thành xác
        else deco('BS-1', 'BS-1', ctx.boss.x, ctx.boss.z, 1.4, 1, { xac: true, sang: true }, 'dead'); // sáng như sinh vật, không tối theo phòng (Art)
      }
    }

    const doiHinh = `${images?.version}|${imageMode()}`;
    for (const s of c.statics) {
      // Viền xin trễ hơn hình: nó nặng bằng hình mà dựng chỉ mất chừng 0,2 giây.
      if (s.khung?.khoa === doiHinh && !visible(s.khung.box)) { if (s.khung.anh && sapVao(s.khung.box)) painter.cho(s.khung.anh, s.khung.tranh, imageMode() !== 'tron' && sapVao(s.khung.box, 350)); continue; } // đã biết khung hình của nó, đang ngoài màn
      // Thân tàu nằm gọn trong khung khối (mảnh chắp chìa ra chưa tới 200 px): còn xa thì khoan dựng, dựng cả map một lúc mất 0,2 giây (GD-130).
      if (s.khung?.khoa !== doiHinh && s.solid.shape !== 'circle' && s.keys.some((k) => HULLS.has(k)) && !visible({ x0: s.box.x0 - 200, y0: s.box.y0 - 200, x1: s.box.x1 + 200, y1: s.box.y1 + 200 })) continue;
      if (phongNay && s.solid.kind === 'CinderWall') continue;
      if (coBoss && s.id === 'CINDER:CORE' && (trum3 ? trum3.giuTru : ['idle', 'p1'].includes(ctx.boss.state))) continue; // tranh pha 1 đã vẽ sẵn lõi trong tổ
      if (s.id === 'shatterline' && findImage(['Shatterline:cluster'], { id: s.id })) { shatterline(s, deco); continue; }
      const before = items.length;
      const o = s.solid;
      const round = o.shape === 'circle';
      const toi = mucToi(o.x, o.z);
      const look = dress(cam, s.keys, { x: o.x, z: o.z, poly: s.poly, h: s.h, block: s.box, toi: round && s.keys.some((k) => k === 'bank' || k === 'rim'), shape: round ? null : o, extent: round ? { w: o.r * 2, d: o.r * 2 } : o, hull: !round && s.keys.some((k) => HULLS.has(k)), state: s.id === 'CINDER:CORE' ? trangLoi(ctx.boss) : null, nap: visible(s.khung?.box ?? s.box), draw: () => solid(g, cam, o, nightColor(s.color, toi), s.h) });
      s.khung = { khoa: doiHinh, box: look.box, anh: laLon(look.anh) ? look.anh : null, tranh: look.tranh };
      // Tranh bối cảnh đã vẽ sẵn vật này thì nó nằm dưới tranh, chỉ lộ ra ngoài mép tranh. Va chạm vẫn còn.
      if (canhNay?.thay?.has(s.id)) { if (visible(look.box)) duoiTranh.push(dim(look.draw, toi)); continue; }
      add(s.poly, s.h, dim(look.draw, toi), { box: look.box, id: s.id, solid: true, rung: trongPhongTrum(o), ...(s.id === 'CINDER:CORE' && { theoHinh: true, con: 0.45 }) });
      if (items.length > before) {
        casters.push({ id: s.id, x: o.x, z: o.z, width: Math.min(6, o.shape === 'circle' ? o.r * 2 : Math.min(o.w, o.d) * 1.5) });
      }
    }
    for (const d of map.doors ?? []) {
      if (d.open || phongNay) continue;
      const poly = footprint(d);
      const h = d.h ?? 1.2;
      const look = dress(cam, [d.id, 'Door'], { x: d.x, z: d.z, poly, h, block: boxOf(poly, h), shape: d.shape === 'circle' ? null : d, extent: d, draw: () => solid(g, cam, d, nightColor(MAU.Door, night), h) });
      add(poly, h, dim(look.draw), { box: look.box, solid: true, id: d.id });
    }
    // Một vật theo bảng GreyboxShape: hình, cỡ, cao, màu đều lấy ở bảng.
    const widthOf = (s) => (s.Shape === 'Circle' ? s.Radius * 2 : Math.min(...s.Size));
    const block = (s, x, z, color = s.Color) => {
      if (s.Shape === 'Circle') cylinder(g, cam, x, z, s.Radius, s.Height, color);
      else prism(g, cam, shapePoly(s, x, z), s.Height, color);
    };
    // nhip: vật trôi lơ lửng. Không có thì đứng yên hẳn.
    const thing = (keys, s, x, z, draw, { extra, extras, alpha, state, nhip = null } = {}) => {
      casters.push({ id: keys[0], x, z, width: widthOf(s), cao: nhip?.dy });
      const poly = shapePoly(s, x, z);
      const extent = coCua(s);
      // Chỉ cửa vào Cinder là vật hộp, còn lại là sprite.
      const shape = s.Shape === 'Box' ? { x, z, w: s.Size[0], d: s.Size[1], rotDeg: 0 } : null;
      const look = dress(cam, keys, { x, z, poly, h: s.Height, block: boxOf(poly, s.Height), draw, extras, alpha, state, shape, extent, song: nhip && { nhip } });
      add(poly, s.Height, extra?.solid ? dim(look.draw) : look.draw, { box: look.box, sang: !extra?.solid, ...extra });
    };

    // Vật nhiệm vụ và chiến lợi phẩm chưa có hình trong cảnh thì dùng icon của món.
    const iconOf = (ma, x, z, nhip) => imageMode() !== 'khoi' && drawIcon(g, cam, ma, x, z, nhip, 0.9);
    const node = shapeOf(ctx, 'Node');
    for (const n of node ? map.nodes ?? [] : []) {
      if (n.id === 'BS-1:LOOT' && trum3?.conLoi) continue; // lõi còn trong ngực Scrapmaw 3D, văng ra rồi mới hiện dưới sàn
      if (n.done || !gan(n.x, n.z)) continue; // lấy rồi thì mất hẳn, mảnh vỡ bay ra ở vo-node.mjs
      // Mã vẽ cả khi dùng ảnh, để người thử đọc được. Chế độ Chơi hiện tên ở lượt vẽ dấu.
      const label = () => {
        const p = cam.toScreen(n.x, n.z, node.Height);
        g.font = phongCanvas('nhan');
        g.fillStyle = MAU_CANVAS.chu;
        g.strokeStyle = MAU_CANVAS.vienChu;
        g.lineWidth = 4;
        g.strokeText(n.contentId ?? '', p.x + 30, p.y + 6);
        g.fillText(n.contentId ?? '', p.x + 30, p.y + 6);
      };
      const nhip = troiCua(HO_NODE[n.kind] ?? 'rock', n.id, n.x, n.z);
      if (ctx.gear?.mining?.nodeId === n.id && !giamChuyenDong()) nhip.dx = Math.sin(time * 60) * 0.02; // đang khoan thì rung
      thing([n.id, n.contentId], node, n.x, n.z, () => (iconOf(ICON_VAT[n.contentId] ?? n.contentId, n.x, n.z, nhip) || block(node, n.x, n.z)), { extras: n.done || !showCodes(ctx) ? undefined : label, state: n.done ? 'done' : crackState(n), nhip });
    }
    const creature = shapeOf(ctx, 'Creature');
    for (const cr of creature && !ctx.game ? map.creatures ?? [] : []) {
      const scatter = scatterRadius(ctx, cr.contentId);
      (c.creatureSpots.get(cr.id) ?? [[0, 0]]).forEach(([dx, dz], i) => {
        const x = cr.x + dx * scatter;
        const z = cr.z + dz * scatter;
        thing([`${cr.id}:${i}`, cr.id, cr.contentId], creature, x, z, () => block(creature, x, z));
      });
    }
    const beacon = shapeOf(ctx, 'RecallBeacon');
    for (const b of beacon ? map.beacons ?? [] : []) {
      // Beacon trong Cinder chưa bật (cửa còn đóng) thì tối đi.
      const off = b.active === false;
      thing([b.id, 'beacon'], beacon, b.x, b.z, () => block(beacon, b.x, b.z, off ? shade(beacon.Color, 0.4) : beacon.Color),
        { state: b.known && !off ? 'on' : null, alpha: off ? 0.6 : 1 });
    }
    const supply = shapeOf(ctx, 'OxygenCache');
    for (const k of supply ? map.caches ?? [] : []) {
      // Kho đã dùng thì tối đi.
      thing([k.id, 'cache'], supply, k.x, k.z, () => block(supply, k.x, k.z, k.used ? shade(supply.Color, 0.45) : supply.Color),
        { state: k.used ? 'used' : null, alpha: k.used && findImage([k.id, 'cache'], { state: 'used' })?.state !== 'used' ? 0.45 : 1 });
    }
    if (ctx.game) {
      for (const cr of ctx.creatures ?? []) {
        if (!gan(cr.x, cr.z)) continue;
        addCreature(cr);
        if (cr.part !== 'anchor') casters.push({ id: cr.id, x: cr.x, z: cr.z, width: cr.radius * 2, cao: dapDenh.cua(cr.speciesId, cr.id, cr.x, cr.z, time, { te: cr.state === 'stasis' }).dy }); // sau addCreature: nhịp của khung này đã tính, đây chỉ đọc lại
      }
      for (const drop of dropsHere()) {
        if (!gan(drop.x, drop.z)) continue;
        const nhip = troiCua(drop.specimen && !drop.specimen.live ? 'specimen_dead' : 'pickup', drop.id, drop.x, drop.z);
        casters.push({ id: drop.id, x: drop.x, z: drop.z, width: 0.44, cao: nhip.dy });
        add(around(drop.x, drop.z, 0.22), 0.3, () => drawDrop(g, cam, drop, nhip, () => {
          // Con chết còn nguyên thân, buông lơi, trôi chậm, có viền nhặt (combat-driftlife.md mục 7).
          const loai = drop.specimen.speciesId;
          const entry = findImage([loai], { state: 'dead' });
          if (entry?.state !== 'dead') return false;
          const lat = rieng(drop.id) > 0.5;
          painter.sprite(cam, entry.img, spriteBox(entry, ...basePoint(drop.x, drop.z, FLY, P), 1), 1, imageMode() !== 'tron', { nhip: { ...nhip, xoay: nhip.xoay + 0.5 * (rieng(`${drop.id}:nghieng`) - 0.5) }, lat, vien: { mau: '#D8E070', muc: 0.9 } });
          return true;
        }), { sang: true });
      }
    }
    for (const prop of map.props ?? []) {
      if (prop.collides) continue; // đã vẽ cùng vật rắn
      if (prop.type === 'BossAnchor' && ctx.boss) continue; // neo bắn được nằm trong ctx.creatures
      const shape = PROP_SHAPES[prop.type] ?? UNKNOWN_PROP;
      const pod = prop.type === 'TowPod' ? ctx.tow?.pods.find((p) => p.id === prop.id) : null;
      const { x, z } = pod ?? prop;
      const done = !!pod?.delivered;
      const label = () => {
        const p = cam.toScreen(x, z, shape.Height);
        g.font = phongCanvas('nhanNho');
        g.textAlign = 'center';
        g.fillStyle = MAU_CANVAS.chu;
        g.strokeStyle = MAU_CANVAS.vienChu;
        g.lineWidth = 4;
        g.strokeText(prop.id, p.x, p.y - 14);
        g.fillText(prop.id, p.x, p.y - 14);
        g.textAlign = 'left';
      };
      const nhip = prop.type === 'TowPod' && !done ? troiCua('container', prop.id, x, z) : null;
      thing([prop.id, prop.type], shape, x, z, () => (iconOf(ICON_VAT[prop.id], x, z, nhip) || block(shape, x, z, done ? shade(shape.Color, 0.55) : shape.Color)), { extras: showCodes(ctx) ? label : undefined, state: done ? 'done' : null, nhip, extra: pod && ctx.tow.attachedId === prop.id ? { solid: true, id: prop.id, mo: 0.5 } : undefined }); // buồng đang kéo mà che người thì mờ ở chỗ đè lên người
    }
    const gate = shapeOf(ctx, 'CinderEntrance');
    for (const mark of gate ? map.landmarks ?? [] : []) {
      if (mark.id !== 'LM-CINDER') continue;
      thing([mark.id, 'cinder'], gate, mark.x, mark.z, () => block(gate, mark.x, mark.z, nightColor(gate.Color, night)), { extra: { solid: true, id: mark.id } });
    }
    for (const h of hazards ?? []) {
      // Lúc đang nghỉ thì mảnh chưa có mặt, chỉ còn vệt bụi báo trước.
      if (hazardKind(h) !== 'H01' || h.phase !== 'active') continue;
      const r = h.radius ?? 1;
      casters.push({ id: h.id, x: h.x, z: h.z, width: r * 2 });
      const poly = around(h.x, h.z, r);
      const look = dress(cam, [h.id, 'H01'], { x: h.x, z: h.z, poly, h: 1, block: boxOf(poly, 1), extent: { w: r * 2, d: r * 2 }, draw: () => cylinder(g, cam, h.x, h.z, r, 1, MAU.H01) });
      add(poly, 1, look.draw, { box: look.box });
    }
    let self = null;
    if (pl) {
      const shape = shapeOf(ctx, 'Player');
      const r = pl.radius;
      casters.push({ id: 'player', x: pl.x, z: pl.z, width: r * 2, player: true, cao: ctx.render.nhanVat?.nhap ?? 0 });
      const height = shape?.Height ?? 1;
      const poly = around(pl.x, pl.z, r);
      const look = dress(cam, ['player'], {
        x: pl.x, z: pl.z, poly, h: height, block: boxOf(poly, height), alpha: blinking(pl, time) ? 0.45 : 1, extent: { w: r * 2, d: r * 2 },
        draw: () => playerBody(cam, pl, time), extras: () => playerExtras(cam, pl, r),
      });
      add(poly, height, look.draw, { box: look.box, sang: 'nguoi' });
      self = items[items.length - 1];
    }
    return { items, casters: phongNay ? casters.filter((s) => !phongNay.an(s.x, s.z)) : casters, self, duoiTranh };
  }

  // Rung màn theo số ở VfxProfile.csv (tắt khi Giảm chuyển động): dời camera trong lúc vẽ rồi draw() trả lại, nên cảnh vẫn đủ tới
  // mép và HUD đứng yên. Số rung là px trên màn thật. Màn chạm rung bằng một nửa.
  function rungCanh(cam, time) {
    const manh = dungCu.rung() * (caiDat.mayManCham() ? 0.5 : 1);
    if (!manh) return;
    const ao = (manh * SCREEN_H) / (canvas.clientHeight || SCREEN_H);
    doiCanh(cam, Math.sin(time * 71) * ao, Math.cos(time * 83) * ao);
  }

  // Scrapmaw đổi pha: nhớ lúc đổi để thu nhỏ dần.
  function nhipBoss(time) {
    const nay = ctx.boss?.state ?? null;
    if (nay !== bossCu.state) bossCu = { state: nay, luc: ['p1', 'transition', 'p2'].includes(bossCu.state) ? time : -9, thay: ['p1', 'transition', 'p2'].includes(bossCu.state) };
  }

  const dropsHere = () => (ctx.drops ?? []).filter((d) => d.scene === (ctx.map?.scene ?? 'wake'));

  // Vật vẽ sau người mà phủ lên người trên màn là vật che.
  function occluders(order, self, cam, probes) {
    const out = new Set();
    if (!self) return out;
    for (let i = order.indexOf(self) + 1; i < order.length; i++) {
      const it = order[i];
      if (!(it.solid || it.trum) || it.h <= 0.5) continue;
      const o = cam.toScreen(0, 0, 0); const k = cam.scale(); const b = it.box; // theoHinh: xét theo khung hình, không theo khối (GD-148)
      const shape = it.theoHinh ? [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]].map(([x, y]) => [o.x + x * k, o.y + y * k]) : hull([...screenPoly(cam, it.poly, 0), ...screenPoly(cam, it.poly, it.h)]);
      if (probes.some((p) => pointInPoly(p.x, p.y, shape))) out.add(it);
    }
    return out;
  }

  // Lỗ nhìn xuyên vật che người (GD-113): bán kính px màn ở size 5, tan: mép mờ dần 0,5 u, con: vật che còn lại chừng này ở giữa lỗ.
  const LO = { rx: 270, ry: 189, tan: 54, con: 0.25 };
  const nenLo = []; // một tờ cho mỗi lỗ
  // Lõi Scrapmaw đang lộ: trụ lõi phòng che nó thì khoét trụ như lúc che người (GD-169). Dò tâm thân, lõi hình 2D (lệch ngang) và lõi hình 3D (cao 2,5 u).
  function truCheLoi(order, cam) {
    const b = ctx.boss;
    if (!b?.exposed) return false;
    const giua = cam.toScreen(b.x, b.z, 0.5);
    const [san, k] = [cam.toScreen(b.x, b.z, 0), PX_U * cam.scale()];
    const probes = [giua, { x: san.x + (trumTrai ? -1.22 : 1.22) * k, y: san.y + 0.52 * k }, cam.toScreen(b.x, b.z, 2.5)];
    return [...occluders(order, order.find((it) => it.trum), cam, probes)].some((it) => it.id === 'CINDER:CORE');
  }
  // Đứng ở đâu thì theo ánh sáng nơi đó. Trong Cinder lấy phòng gần nhất, để đứng ở khung cửa không bị hụt sáng.
  const phongSang = (map, p) => (map.zones ?? []).filter((z) => anhSang.noi(z.id)).map((z) => [z.id, Math.hypot(Math.max(z.minX - p.x, 0, p.x - z.maxX), Math.max(z.minZ - p.z, 0, p.z - z.maxZ))]).sort((a, b) => a[1] - b[1])[0]?.[0] ?? null;
  // Ngoài trời: rời bến thì ánh sáng bến nhường dần cho vùng đang bay trong quãng 6 tới 22 u, nên không có chỗ nào nhảy.
  function vungSang(map, cam) {
    const k = Math.max(0, Math.min(1, (22 - Math.hypot(cam.x - map.spawn.x, cam.z - map.spawn.z)) / 16));
    const ben = k * k * (3 - 2 * k);
    let gan = null;
    if (ben < 1) for (const [i, v] of cacVung().entries()) { const sau = sauNhat(v.vong, cam.x, cam.z); if (!gan || sau > gan[1]) gan = [`VG${i + 1}`, sau]; }
    // Vào lòng The Keel thì nhường dần cho ánh sáng ở đó: tính theo khoảng cách ngang tới trục tàu, 24 u là chưa, 14 u là hết.
    const b = map.belly;
    let trong = 0;
    if (b && vaoTrong(b.interior, cam.x, cam.z) > -1) {
      const a = (b.hull.rotDeg * Math.PI) / 180;
      const q = Math.max(0, Math.min(1, (24 - Math.abs((cam.z - b.hull.z) * Math.cos(a) - (cam.x - b.hull.x) * Math.sin(a))) / 10));
      trong = q * q * (3 - 2 * q);
    }
    return { 'BEN-EMBER': gan ? ben : 1, ...(gan && { [gan[0]]: (1 - ben) * (1 - trong) }), KEEL: trong };
  }

  // Vào và rời giờ giao thương là đổi góc nhìn: che bằng một nhịp sáng dần 0,4 giây (GD-123).
  const doi = { noi: null, luc: -9 };
  const phuNap = createPhuNap();
  const phuTram = createPhuNap(); // vào trạm: ctx.tram là vật mới mỗi lần vào
  const veCho = createCho();
  let choVat = 0; // lúc bắt đầu chờ hình vật rời
  let nhapVat = null; // số vật đã vẽ nháp
  const HAN_NHAP = 12; // ms mỗi khung
  let toEp = null;
  function epTo() { // bắt trình duyệt tô ngay các lệnh vừa ghi
    if (caiDat.mayCham()) g.getImageData(0, 0, 1, 1);
    else (toEp ??= makeCanvas(1, 1).getContext('2d')).drawImage(canvas, 0, 0, 1, 1, 0, 0, 1, 1); // có card thì đọc ngược là phải chờ, chép một điểm sang tờ khác là đủ
  }
  function veNhap(items) {
    const dau = performance.now();
    for (nhapVat ??= 0; nhapVat < items.length; nhapVat++) {
      if (performance.now() - dau > HAN_NHAP) return false;
      items[nhapVat].draw();
      if (caiDat.mayCham()) epTo();
    }
    return true;
  }
  let doiMap = null; // { map, luc }: map đang vẽ và lúc đổi sang nó, luc null là đã thả hình của map trước
  // Mặt sàn đứng yên: có card thì vẽ thẳng từng hình, vẽ bằng CPU thì qua tấm đệm cuộn (GD-130).
  const cuonSan = createCuon({ makeCanvas });
  let cuonMap = null;
  let cuonSo = 0;
  function veSan(cam, map, ds, noiSang, time, tungDai = false) {
    if (!caiDat.mayCham() || noiSang) { for (const m of ds) canh.mon(cam, m, P, time); return; } // có đèn thì lớp sáng phải thấy từng hình
    if (map !== cuonMap) { cuonMap = map; cuonSo++; }
    const dong = ({ entry: { room } }) => !!(room.chop || room.nhip || room.quay);
    const manh = ds.filter((m) => !dong(m)).map((m) => ({ img: painter.tinted(m.entry.img, painter.night), box: m.box }));
    cuonSan.ve(g, manh, P.X(cam.x, cam.z), P.Y(cam.x, cam.z), cam.scale(), `${cuonSo}|${images.version}|${painter.night}`, (img) => img.width <= 1, tungDai);
    for (const m of ds) if (dong(m)) canh.mon(cam, m, P, time);
  }
  function chePhim(time) {
    const noi = ctx.game.where;
    if (doi.noi && noi !== doi.noi && [noi, doi.noi].includes('port')) doi.luc = time;
    doi.noi = noi;
    const u = (time - doi.luc) / 0.4;
    if (u < 0 || u >= 1) return;
    g.save();
    g.globalAlpha = 1 - u;
    g.fillStyle = '#05060F'; // vật cảnh
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    g.restore();
  }

  // Scrapmaw trôi trên sàn: vách thấp phía trước phòng vẽ trước nó, để càng và đuôi không chìm sau vách (Art, GDM).
  // Đồ thấp đặt sát vách đó cũng vậy. Pha 1 thân ở giữa phòng, xúc tu neo phải giữ đúng lớp nên không đụng.
  function truocVach(order) {
    const xac = order.findIndex((it) => it.xac); // xác nằm trên sàn: người đứng sau không bị khuất
    const nguoi = order.findIndex((it) => it.sang === 'nguoi');
    if (nguoi >= 0 && xac > nguoi) order.splice(nguoi, 0, ...order.splice(xac, 1));
    const t = order.find((it) => it.trum || it.xac); // xác theo đúng luật của trùm lúc sống (Art)
    if (!t || !isCinder(ctx.map) || ['idle', 'p1'].includes(ctx.boss?.state)) return;
    const tam = (it) => [0, 1].map((i) => it.poly.reduce((a, p) => a + p[i], 0) / it.poly.length);
    const [x, z] = tam(t);
    const zone = ctx.map.zones?.find((v) => x >= v.minX && x <= v.maxX && z >= v.minZ && z <= v.maxZ);
    if (!zone) return;
    const satMep = (it) => { const [a, b] = tam(it); return a < zone.minX + 1.5 || b < zone.minZ + 1.5; };
    const vach = order.slice(order.indexOf(t) + 1).filter((it) => it.sang !== 'nguoi' && ((it.phong && dungTruoc(it.poly, zone, P)) || satMep(it)));
    for (const v of vach) order.splice(order.indexOf(v), 1);
    order.splice(order.indexOf(t), 0, ...vach);
  }

  // Khoét quanh một điểm màn: chép nền trước khi vẽ vật che, vẽ vật đủ, rồi gọi hàm trả về để đắp nền lại qua một mặt nạ tan dần ở mép.
  function khoet(tam, muc, con, i, k) {
    const [rx, ry] = [LO.rx * k, LO.ry * k];
    const [x0, y0, w, h] = [tam.x - rx, tam.y - ry, rx * 2, ry * 2];
    const tl = canvas.width / SCREEN_W;
    const nen = (nenLo[i] ??= makeCanvas(2, 2));
    const [W, H] = [Math.ceil(w * tl), Math.ceil(h * tl)];
    if (nen.width < W || nen.height < H) { nen.width = Math.max(W, nen.width); nen.height = Math.max(H, nen.height); }
    const n = nen.getContext('2d');
    n.globalCompositeOperation = 'source-over';
    n.clearRect(0, 0, nen.width, nen.height);
    n.drawImage(canvas, x0 * tl, y0 * tl, W, H, 0, 0, W, H);
    n.globalCompositeOperation = 'destination-in';
    n.save();
    n.scale(W / 2, H / 2);
    const mat = n.createRadialGradient(1, 1, 0, 1, 1, 1);
    const ro = (1 - (con ?? LO.con)) * muc;
    for (const [cho, m] of [[0, 1], [1 - LO.tan / LO.rx, 1], [1 - LO.tan / LO.rx / 2, 0.5], [1, 0]]) mat.addColorStop(cho, `rgba(0,0,0,${(ro * m).toFixed(3)})`); // vật cảnh
    n.fillStyle = mat;
    n.fillRect(0, 0, 2, 2);
    n.restore();
    return () => g.drawImage(nen, 0, 0, W, H, x0, y0, w, h);
  }

  // Độ mờ của một lỗ: vào 0,15 giây, ra 0,25 giây.
  function doMo(khoa, che, dt) {
    const cu = occlusion.get(khoa) ?? 0;
    const muc = che ? Math.min(1, cu + dt / 0.15) : Math.max(0, cu - dt / 0.25);
    if (muc) occlusion.set(khoa, muc); else occlusion.delete(khoa);
    return muc;
  }

  function drawScene(order, hidden, cam, pl, dt, noiSang, cheLoi) {
    const center = pl ? cam.toScreen(pl.x, pl.z, 0.5) : null;
    const loi = ctx.boss ? cam.toScreen(ctx.boss.x, ctx.boss.z, 0.5) : null;
    const k = cam.scale();
    for (const it of order) {
      let fade = it.id ? occlusion.get(it.id) ?? 0 : 0;
      if (it.solid || it.trum) fade = doMo(it.id, hidden.has(it), dt);
      const lo = fade && center ? [[center, fade]] : [];
      const moLoi = it.id === 'CINDER:CORE' ? doMo('LOI', cheLoi, dt) : 0;
      if (moLoi && loi) lo.push([loi, moLoi]);
      if (!lo.length) { if (it.sang) anhSang.chep(cam, noiSang, it.draw, it.sang === 'nguoi' ? pl : null); else it.draw(); continue; }
      const dap = lo.map(([tam, muc], i) => khoet(tam, muc, it.con, i, k));
      if (it.sang) anhSang.chep(cam, noiSang, it.draw); else it.draw();
      for (const d of dap) d();
    }
  }

  // Trần L0: tối đa 2 mảnh, che tối đa 15% màn. Mảnh đã bị loại thì ẩn cho tới khi ra khỏi màn.
  function admitL0(list, maxPct) {
    const seen = new Set(list.map((v) => v.piece.id));
    for (const id of l0Admit.keys()) if (!seen.has(id)) l0Admit.delete(id);
    const areaPct = (v) => {
      const w = Math.min(SCREEN_W, v.left + v.w) - Math.max(0, v.left);
      const h = Math.min(SCREEN_H, v.top + v.h) - Math.max(0, v.top);
      const b = v.s.box ?? v.piece.variant.box;
      const planeToScreen = v.piece.variant.area * PX_U * PX_U * P.sb;
      const fill = v.s.fill ?? Math.min(1, planeToScreen / ((b.x1 - b.x0) * (b.y1 - b.y0)) + 0.2);
      return (Math.max(0, w) * Math.max(0, h) * fill * 100) / (SCREEN_W * SCREEN_H);
    };
    let count = 0;
    let cover = 0;
    const out = [];
    const take = (v) => { count++; cover += areaPct(v); out.push(v); };
    for (const v of list) if (l0Admit.get(v.piece.id) === true) take(v);
    for (const v of list) {
      if (l0Admit.has(v.piece.id)) continue;
      const ok = count < 2 && cover + areaPct(v) <= maxPct;
      l0Admit.set(v.piece.id, ok);
      if (ok) take(v);
    }
    return { list: out, cover };
  }

  // Chế độ Chơi: tên của thứ đứng gần người, vẽ đè lên cảnh.
  function drawNames(cam, map, pl) {
    const nodeHeight = shapeOf(ctx, 'Node')?.Height ?? 0.8;
    for (const n of map.nodes ?? []) {
      const name = !n.done && isNear(pl, n) && nameOf(ctx, n.contentId);
      if (!name) continue;
      const p = cam.toScreen(n.x, n.z, nodeHeight);
      writeName(g, name, p.x + 30, p.y + 6);
    }
    for (const drop of dropsHere()) {
      if (Math.hypot(drop.x - pl.x, drop.z - pl.z) > 3) continue; // chỉ món ở sát người, để khỏi đầy chữ
      if (drop.troi > 0 && drop.specimen && !drop.specimen.live) continue; // mẫu vừa rơi đang có dòng "Mẫu chết" của HUD-20
      // Mẫu vật mang tên loài, đồ xếp chồng mang tên đồ.
      const text = drop.specimen ? undefined : dropName(ctx, drop);
      if (text !== null) drawDropLabel(g, cam, drop, text);
    }
    const height = shapeOf(ctx, 'RecallBeacon')?.Height ?? 2;
    for (const b of map.beacons ?? []) {
      const lines = beaconLines(b, pl);
      if (!lines.length) continue;
      const p = cam.toScreen(b.x, b.z, height);
      lines.forEach((text, i) => writeName(g, text, p.x, p.y - 34 - (lines.length - 1 - i) * (coDoc(15) + 5), 'center'));
    }
  }

  // Độ sáng ở Cài đặt chỉ nhân cảnh, chữ và dấu vẽ sau giữ nguyên. 60 là như gốc.
  function nhanSang() {
    const sang = caiDat.heSoSang();
    if (sang === 1) return;
    g.save();
    const xam = Math.round(255 * (sang > 1 ? 1 - 1 / sang : sang));
    g.globalCompositeOperation = sang > 1 ? 'color-dodge' : 'multiply';
    g.fillStyle = `rgb(${xam}, ${xam}, ${xam})`; // vật cảnh
    g.fillRect(0, 0, SCREEN_W, SCREEN_H);
    g.restore();
  }

  function drawOverlays({ camera: cam, player, hazards = [], time }) {
    const overlayView = {
      camera: cam, player, hazards, time, width: SCREEN_W, height: SCREEN_H, scale: cam.scale(),
      toScreen: cam.toScreen, toWorld: cam.toWorld,
    };
    for (const fn of ctx.render.overlays) {
      g.save();
      try { fn(g, ctx, overlayView); } catch (err) { report(err); }
      g.restore();
    }
  }

  // Tiền cảnh L0 không đè lên hai trạm: mất hẳn trong 24 u quanh trạm, hiện dần tới 32 u.
  const xaTram = (map, v) => {
    const tram = [map?.spawn, ...(map?.landmarks ?? []).filter((m) => m.id === 'LM-CINDER')].filter(Boolean);
    return Math.max(0, Math.min(1, (Math.min(...tram.map((t) => Math.hypot(t.x - v.x, t.z - v.z))) - 24) / 8));
  };

  const covers = (v, p) => p.x > v.left && p.x < v.left + v.w && p.y > v.top && p.y < v.top + v.h;

  ctx.render.sanHinh = () => nong.dangCho() === 0; // GD-184: cảnh quay chờ hình ở điểm đến
  return {
    draw(view) {
      const cam = view.camera;
      const [x, z] = [cam?.x, cam?.z];
      try { this.veKhung(view); } finally { if (cam) Object.assign(cam, { x, z }); }
    },
    veKhung(view) {
      if (dungCu.giuHinh(view.time)) return; // khựng hình sau cú trúng, mô phỏng vẫn chạy
      const started = performance.now();
      ctx.render.stats.cho = false; // đang phủ tối chờ hình, main.mjs ẩn giao diện theo cờ này
      if (view.cheKin) { drawOverlays(view); return; } // splash còn che kín: đừng xin hình của cảnh bên dưới, chúng giành lượt tải với Home
      const { camera: cam, player: pl, hazards = [], time, dt } = view;
      const net = canvas.width / SCREEN_W; // độ nét khung vẽ, core/tu-ha.mjs hạ khi máy chậm
      g.setTransform(net, 0, 0, net, 0, 0);
      P = cam.proj();
      // Đặt hình đúng chỗ, trả false khi chưa có hình.
      const dat = (c2, key, p, state = null, ho = null, sua = null) => {
        const e = findImage([key], { state });
        if (!e || (state && e.state !== state && key === 'PORT-DOCK')) return false;
        const troi = ho && { nhip: { dx: 0, sx: 1, sy: 1, uon: 0, pha: 0, ...dapDenh.cua(ho, `${key}:${state}`, p.x, p.z, time) } };
        const doi = sua?.(e); // hình đã ghép thêm lớp, lật ngang, lệch dáng (tàu ở cảng)
        if (doi && troi) { troi.lat = doi.lat; troi.nhip.xoay += doi.xoay; troi.nhip.dx += doi.dx; }
        const ve = doi?.e ?? e;
        painter.sprite(c2, ve.img, spriteBox(ve, ...basePoint(p.x, p.z, 0, P)), 1, false, troi ?? undefined);
        return true;
      };
      if (ctx.game?.where === 'station') amNoc();
      // Trong trạm: tranh luôn ở góc 45, không theo góc người chơi chỉnh.
      if (ctx.game?.where === 'station' && ctx.tram) {
        P = ctx.tram.cam.proj();
        if (images && imageMode() !== 'khoi' && phuTram(ctx.tram, started, () => [...images.all(`tram:${maCanh(ctx.game, ctx.tram.phong)}`), ...images.all(`tram:${maCanh(ctx.game, null)}`).filter((e) => e.room.lop === 'ngoai')].map((e) => e.img).some(nong.laTrong))) {
          veCho(g, started, giamChuyenDong());
          ctx.render.stats.cho = true;
          ctx.render.stats.drawMs = performance.now() - started;
          return;
        }
        // Phòng đã rời (cửa đóng hẳn, không còn xin trước) thì thả hình của nó sau 1 giây, hình bến đi theo Cửa khí. Kho giữ sàn 20 giây, ôm thừa tới 100 MB (GD-151).
        const tr = ctx.tram;
        if (images && tr.cua) {
          const xa = Object.keys(PHONG).filter((id) => id !== tr.phong && !tr.cua.nap.includes(id) && !(tr.cua[id]?.a > 0));
          const bo = xa.flatMap((id) => images.goc(`tram:${maCanh(ctx.game, id)}`));
          if (xa.includes('cuakhi')) bo.push(...images.all('canh:wake').filter((e) => e.room.id === 'BEN-EMBER').map((e) => e.tho));
          nong.tha(bo, started - 1000);
        }
        drawTram(g, ctx, view, { mo: ctx.render.tramMo, dat, sauCanh: () => { dungCu.veCanh(g, ctx.tram.cam, time); nhanSang(); }, canh: (ma) => (images && imageMode() !== 'khoi' ? images.all(`tram:${ma}`) : []), anhSang });
        chePhim(time);
        drawOverlays(view);
        ctx.render.stats.drawMs = performance.now() - started;
        return;
      }
      // Giờ giao thương: cảnh cảng thay cảnh ngoài trạm, chữ HUD vẫn là các lớp đè.
      if (ctx.game?.where === 'port' && ctx.trade?.layout) {
        sky(cam, time);
        painter.formula = null;
        const san = findImage(['PORT-FLOOR', 'keel:floor'], { types: ['floor'] });
        const vach = findImage(['PORT-WALL'], { box: true, types: ['block'] });
        P = portCamera(cam).proj();
        drawPort(g, cam, ctx, time, {
          canh: images && imageMode() !== 'khoi' && P.yawDeg === 45 && P.pitchDeg === 45 ? images.all(`tram:${CANH_CANG}`) : [],
          anhSang, // tranh vẽ ở góc 45, người chơi xoay góc nhìn thì về khối
          lot: san && ((c2, poly) => painter.floor(c2, san.img, san.pxPerU, poly, 0, poly[3], [1, 0])),
          vach: vach && ((c2, o) => painter.block(c2, vach, o, footprint({ shape: 'box', ...o }), o.h)),
          dat,
          sauCanh: () => { dungCu.veCanh(g, portCamera(cam), time); nhanSang(); },
        });
        chePhim(time);
        drawOverlays(view);
        ctx.render.stats.drawMs = performance.now() - started;
        return;
      }
      giat = dungCu.nhip(time);
      gioVe = time;
      const c = mapCache();
      followAngle(c, cam.dragging);
      rungCanh(cam, time);
      sky(cam, time);

      const k = cam.scale();
      const offX = P.X(cam.x, cam.z);
      const offY = P.Y(cam.x, cam.z);
      const visible = (b) => (b.x1 - offX) * k + SCREEN_W / 2 > -40 && (b.x0 - offX) * k + SCREEN_W / 2 < SCREEN_W + 40
        && (b.y1 - offY) * k + SCREEN_H / 2 > -40 && (b.y0 - offY) * k + SCREEN_H / 2 < SCREEN_H + 40;

      phongNay = isCinder(c.map) && imageMode() !== 'khoi' ? phong.hien(images, c.map, pl, P, ctx.c1?.so?.PowerSocket?.c1) : null;
      canhNay = phongNay ?? (c.map && !isCinder(c.map) && imageMode() !== 'khoi' ? canh.ngoai(images, P) : null);
      raiNay = canhNay && !phongNay ? canh.vung(cam, [...canhNay.nen, ...canhNay.khac], cacVung()) : 1;
      if (canhNay) canh.chon(cam, [...canhNay.nen, ...canhNay.che, ...canhNay.khac], P, visible);
      // Đổi map: chờ một nhịp cho map mới chạm vào hình nó cần, kể cả hình đã nạp sẵn từ trước cửa, rồi thả phần còn lại của map cũ.
      if (doiMap?.map !== c.map) doiMap = { map: c.map, tu: started, luc: doiMap && started };
      if (doiMap.luc && started - doiMap.luc > 300) { nong.thaCu(doiMap.luc); doiMap.luc = null; }
      nhipBoss(time);
      // Vào Cinder thì đợi cả sàn phòng thứ hai, nhưng không quá 1,2 giây: máy rất chậm thì thà hiện dần.
      const thieu = () => !(phongNay && started - doiMap.tu > 1200) && ([...canhNay.nen, ...canhNay.che, ...canhNay.khac].some((m) => visible(m.box) && nong.laTrong(m.entry.img)) || (!!phongNay && canh.thieuSanDau(images)));
      const tungDai = (lam) => Array(caiDat.mayCham() ? SO_DAI : 1).fill(lam);
      const sanNay = () => (phongNay ? [...canh.quanhCinder(images, P), ...phongNay.khac.filter((v) => v.entry.room.lop === 'ngoai'), ...phongNay.nen] : canhNay.nen);
      const soan = [
        () => soanManh(), // hình mảnh trôi phải có trước khi màn sáng (GD-133)
        ...tungDai(() => { painter.night = phongNay ? 0 : nightLevel(ctx); veSan(cam, c.map, sanNay().filter((m) => visible(m.box)), null, time, true); painter.night = 0; }),
        ...(phongNay ? [] : ['L4', 'L3', 'L2'].flatMap((lop) => tungDai(() => canh.sau(cam, canhNay.khac, P, images.version, lop, time, true)))),
        () => { floor(cam, c.map, time); streaks(g, cam, c.map, time, SCREEN_W, SCREEN_H, ctx.rimFlow); },
        () => { dangSoan = true; try { sceneItems(view, c, visible); } finally { dangSoan = false; } choVat ||= started; if (vatCho && started - choVat < 400) return false; choVat = 0; nhapVat = null; return true; }, // quặng, đá, thùng quanh màn đủ hình rồi mới sáng
        () => { drawOverlays(view); }, // sương và bản đồ nhỏ của nơi mới dựng lần đầu tốn hơn 20 ms
        () => veNhap(sceneItems(view, c, visible).items), // vẽ nháp dưới màn tối để lần tô đầu của từng hình không dồn vào khung sáng đầu tiên
      ];
      // Có card thì trong Cinder không phủ, nhưng vẫn phải báo map, không thì lúc ra lại nó tưởng chưa đổi nơi và vẽ cả cảnh trong một khung (GD-130).
      const khoiPhu = phongNay && !caiDat.mayCham();
      if (canhNay && !view.trinhChieu && phuNap(c.map, started, khoiPhu ? () => false : thieu, khoiPhu ? [] : soan)) {
        epTo(); // không thì phần vừa dựng bị ghi nợ tới khung sáng đầu tiên
        veCho(g, started, giamChuyenDong());
        if (ctx.game) ctx.render.stats.cho = true; else drawOverlays(view); // Home đang mở thì cảnh này nằm dưới Home, không ẩn giao diện
        ctx.render.stats.drawMs = performance.now() - started;
        return;
      }
      // Chỉ vẽ hazard ở quanh màn. Đường đi của mảnh trôi nằm giữa điểm đầu và điểm cuối.
      const LE_HZ = 8 * PX_PER_U;
      const hzGan = hazards.filter((h) => {
        const [ax, az, bx, bz] = h.startX === undefined ? [h.x, h.z, h.x, h.z] : [h.startX, h.startZ, h.endX, h.endZ];
        const [x0, y0, x1, y1] = [P.X(ax, az), P.Y(ax, az), P.X(bx, bz), P.Y(bx, bz)];
        return visible({ x0: Math.min(x0, x1) - LE_HZ, x1: Math.max(x0, x1) + LE_HZ, y0: Math.min(y0, y1) - LE_HZ, y1: Math.max(y0, y1) + LE_HZ });
      });
      hinhBong.clear();
      const { items, casters, self, duoiTranh } = c.map ? sceneItems(view, c, visible) : { items: [], casters: [], self: null, duoiTranh: [] };

      painter.formula = images?.formula ?? null;
      const night = nightLevel(ctx);
      const noiSang = view.tatDen || !(phongNay || canhNay) ? null : anhSang.chon(phongNay ? phongSang(c.map, pl ?? cam) : canhNay && c.map?.spawn ? vungSang(c.map, cam) : null, c.map?.scene ?? 'wake', time, { cam, dem: night });
      const layers = {};
      for (const [name, layer] of Object.entries(c.decor)) {
        layers[name] = visibleLayer(name) ? visiblePieces(name, layer, cam, time, night) : [];
      }
      // Bóng: tính trước, vẽ ngay sau lớp nhận.
      const prof = shadowProfile(ctx);
      const ground = c.ground && visibleLayer('L2') ? c.ground : null;
      // Sàn trong hình nằm ngay dưới chân, bóng cũng rơi ở đó.
      if (ground) ground.receiver.piece.h = phongNay ? -0.25 : ground.h;
      const receivers = [['L2', ground ? [ground.receiver] : layers.L2 ?? []], ['L3', layers.L3 ?? []]];
      const coTranh = !phongNay && !!canhNay;
      const manh = coTranh && visibleLayer('L2') ? manhKhung(cam, c.decor.L2?.profile, c.map, time) : [];
      const nhanTranh = raiNay > 0.5 ? [...manh, ...(layers.L2 ?? [])] : manh; // chỗ chưa có tranh còn mảnh tự rải
      // Mặt nạ tính cho chỗ giữa màn, nên con ở rìa màn lệch chừng một hai ô.
      const sanChe = (x, z) => !laHo(P.X(x, z), P.Y(x, z));
      const tauDuoi = (x, z) => laTau(P.X(x, z), P.Y(x, z, -BONG_TAU));
      const cast = prof ? casters.map((s) => {
        const hit = coTranh ? matNhan(s.x, s.z, prof, nhanTranh, sanChe, tauDuoi) : receiverUnder(s.x, s.z, receivers, prof);
        const { state, draws } = blendReceiver(shadowStates.get(s.id), hit, dt, prof.ReceiverTransition);
        shadowStates.set(s.id, state);
        return { ...s, hit, draws };
      }) : [];

      // Vùng đã có tranh thì bỏ xác tàu tự sinh (mảng tối phẳng đè lên tranh), chỉ giữ bóng Driftlife bơi ở lớp sâu.
      const seen = visibleLayer('L2') && c.decor.L2 ? (c.map?.sights ?? []).filter((s) => s.kind === 'Silhouette' || raiNay > 0.5) : [];
      const canhSau = (lop) => { if (canhNay && visibleLayer(lop)) canh.sau(cam, canhNay.khac, P, images.version, lop, time); };
      const rai = (v) => (v.piece.landmark ? 1 : raiNay);
      const nv = ctx.render.bongHinh && pl && pl.mode !== 'exited' ? bongNguoi(hinhNguoi(ctx), cam, pl) : null; // tấm người của khung trước
      // Bóng hình đắt hơn bóng cũ: chỉ người và ba con gần nhất, con khác giữ như cũ (GD-173).
      const xa = (o) => Math.hypot(o.x - (pl?.x ?? cam.x), o.z - (pl?.z ?? cam.z));
      for (const [id] of [...hinhBong].sort((a, b) => xa(a[1]) - xa(b[1])).slice(3)) hinhBong.delete(id);
      if (nv) hinhBong.set('player', nv);
      // Bóng dáng ngoài trời vẽ ở đây (trên đồ của sàn), trong phòng thì anhSang.bong đổ theo đèn.
      const veBong = (lop, he = 1) => { for (const s of cast) for (const d of s.draws) if (d.hit.layer === lop && (he > 0 || s.player || hinhBong.has(s.id)) && !(hinhBong.has(s.id) && phongNay)) { if (s.player && (night || lop === 'TAU')) soiDuoi(cam, s, d, 1, prof); drawShadow(cam, { ...d, id: s.id, weight: d.weight * (s.player || hinhBong.has(s.id) ? 1 : he * (lop === 'SAN' ? 0.29 : 0.45)), x: s.x, z: s.z, width: s.width, cao: s.cao }, prof); } }; // đàn đậm như người thì không tìm ra bóng mình; trên sàn sát chân đàn còn nhạt hơn
      drawPieces(cam, layers.L4 ?? [], rai);
      canhSau('L4');
      const coMau = !!khongGian.nay && !isCinder(c.map);
      if (coMau) khongGian.suong('L4');
      if (canhNay && !phongNay) anhSang.xa(cam, noiSang, 'L4');
      for (const name of ['L3', 'L2']) {
        anhSang.ghi(noiSang, name, () => { drawPieces(cam, layers[name] ?? [], rai); canhSau(name); });
        // Đàn bơi: trên cảnh lớp đó, dưới sương. Sàn, mặt đất và vật đứng vẽ sau nên che đàn, chỉ thấy ở chỗ hở xuống khoảng không.
        if (visibleLayer(name)) songSau.ve(g, cam, name, time, SCREEN_W, SCREEN_H);
        if (name === 'L2' && manh.length) anhSang.ghi(noiSang, name, () => veManh(cam, manh)); // sau đàn: đàn bơi dưới mảnh
        if (name === 'L2' && seen.length) sights.draw(g, cam, seen, c.decor.L2.profile, time, SCREEN_W, SCREEN_H, ctx.creatures ?? []);
        if (coMau) khongGian.suong(name);
        if (canhNay && !phongNay) anhSang.xa(cam, noiSang, name);
        if (ground && name === 'L2') {
          if (!phongNay) drawFloor(g, cam, ground);
          if (phongNay) veSan(cam, c.map, sanNay().filter((m) => visible(m.box)), noiSang, time);
        }
        veBong(name);
      }

      // Đêm: phủ nền trước, dải hành lang và mọi thứ vẽ sau giữ nguyên độ sáng.
      if (coMau) khongGian.phu(cam, time, night);
      else if (night) { g.fillStyle = nightFill(night); g.fillRect(0, 0, SCREEN_W, SCREEN_H); }
      if (seen.length) sights.lamps(g, cam, seen, c.decor.L2.profile, time);
      for (const ve of duoiTranh) ve();
      if (!phongNay && canhNay) {
        painter.night = night;
        anhSang.ghi(noiSang, 'L1', () => veSan(cam, c.map, canhNay.nen.filter((m) => visible(m.box)), noiSang, time));
        painter.night = 0;
      }
      // Bến đã có anhSang.bong đổ bóng theo nắng: bóng sàn của vật khác mờ đi theo để không thành hai bóng. Bóng dưới chân người thì luôn giữ.
      veBong('SAN', 1 - (noiSang?.phan('BEN-EMBER') ?? 0));
      veBong('TAU'); // sau sàn tranh: vẽ trước thì hành lang đè mất bóng
      // Ánh sáng và bóng đổ (GD-120): bóng nằm trên sàn nên vẽ trước mọi vật đứng.
      // Bản khối và bản tắt đèn thì không hỏi, để trình chiếu vẽ nhiều bản trong một khung không kéo nhau tắt sáng.
      // Phao hành lang tự rọi một vũng ấm quanh nó, số của Art (ART-72).
      if (noiSang?.nang) noiSang.den.push(...buoysOf(c.map).filter((b) => Math.hypot(b.x - cam.x, b.z - cam.z) < 16).map((b) => ({ id: b.id, x: b.x, z: b.z, h: 0.6, tam: 2.8, mau: [255, 206, 140], manh: 0.42, bong: 0, k: anhSang.phao(b.id, time), phan: 1 })));
      if (noiSang) {
        const mon = [...(canhNay?.che ?? []), ...(canhNay?.khac ?? [])].filter((m) => m.entry.room.foot && !/PH-/.test(m.entry.name)).map((m) => vatCua(m.entry.room.foot, m.entry.room.h));
        // Ngoài trời chỉ vật đang ở trên sàn tranh mới có bóng này, ra khoảng không mà còn thì thành bóng lơ lửng.
        const trenSan = (id) => phongNay || cast.some((s) => s.id === id && s.hit?.layer === 'SAN');
        const tron = [...(ctx.creatures ?? []).filter((v) => v.part !== 'anchor' && (phongNay || !hinhBong.has(v.id)) && trenSan(v.id) && Math.hypot(v.x - cam.x, v.z - cam.z) < 20).map((v) => ({ ...vatTron(v.x, v.z, v.radius * 0.8, v.radius * 1.4), khoa: v.id, hinh: hinhBong.get(v.id) })), ...(phongNay ? (c.map.solids ?? []).filter((s) => s.shape === 'circle').map((s) => vatTron(s.x, s.z, s.r, 2)) : [])];
        if (phongNay || noiSang.phan('BEN-EMBER')) anhSang.bong(cam, phongNay ? noiSang : { ...noiSang, muc: noiSang.muc * noiSang.phan('BEN-EMBER') }, [...mon, ...tron, ...(pl && (phongNay || !hinhBong.has('player')) && trenSan('player') ? [{ ...vatTron(pl.x, pl.z, 0.2, 1), nguoi: true, khoa: 'player', hinh: hinhBong.get('player') }] : [])], time);
      }
      if (c.map) floor(cam, c.map, time);
      if (c.map) streaks(g, cam, c.map, time, SCREEN_W, SCREEN_H, ctx.rimFlow);
      // Lòng The Keel có cảnh của Art thì thôi lát ô vân đè lên (ART-78). Nóc vẫn vẽ như cũ.
      if (!canhNay?.nen.some((m) => m.entry.room.id === 'KEEL')) ngach.san(cam, c.map, painter, findImage(['keel:floor'], { types: ['floor'] }), SCREEN_W, SCREEN_H);
      ngach.den(g, cam, c.map, time, SCREEN_W, SCREEN_H);
      if (!isCinder(c.map)) troi.bui(g, cam, time, SCREEN_W, SCREEN_H, MAU.dust, coMau ? 0.4 + khongGian.nay.DustMidPercent / 10 : 1, pl);
      if (c.ground) drawPortals(g, cam, c.map.portals);
      voNode.ve(g, cam, time); // dưới người, sinh vật và đồ rơi
      const attacks = ctx.game ? attacksOf(ctx) : [];
      if (ctx.game) trongPhong(cam, ctx.boss, 0, () => drawAttackFill(g, cam, attacks, itNhay() ? 0 : time)); // 0: đậm đều, không nhịp
      dungCu.veDuoi(g, cam, time); // vạch báo đòn và tia điện nằm trên nền vùng báo
      for (const h of hzGan) {
        const kind = hazardKind(h);
        const entry = kind === 'H01' ? null : findImage([h.id, h.type], { types: ['floor'] });
        if (entry) {
          const width = h.width ?? (kind === 'H02' ? 0.5 : 3);
          const poly = stripPoly(h, width);
          const len = Math.hypot(h.endX - h.startX, h.endZ - h.startZ) || 1;
          const along = [(h.endX - h.startX) / len, (h.endZ - h.startZ) / len];
          const origin = [h.startX - along[1] * (width / 2), h.startZ + along[0] * (width / 2)];
          painter.floor(cam, entry.img, entry.pxPerU, poly, 0, origin, along);
        }
        drawHazardFloor(g, cam, h, time, itNhay());
      }
      if (pl && !view.trinhChieu) {
        ring(g, cam, pl.x, pl.z, prof?.PlayerRingRadius ?? pl.radius, { stroke: mauNguoi(), width: 2.5 });
      }

      if (ctx.boss?.state === 'transition') veBongBung(g, cam, ctx.boss.x - raTo(), ctx.boss.z, time - bossCu.luc); // bóng loang trước khi thân đáp (GD-167)
      if (ctx.game) {
        if (!ctx.boss || !findImage(['BS-1'], { state: 'p1' })) drawAnchorChains(g, cam, ctx.boss);
      }

      if (night && ctx.game) {
        for (const cr of ctx.creatures ?? []) {
          if (cr.part !== 'anchor') glow(g, cam, cr.x, cr.z, cr.radius * 2.4, SPECIES[cr.speciesId]?.color ?? MAU.creature);
        }
      }

      const order = sortScene(items, P);
      truocVach(order);
      if (trum3) { const [a, b] = [order.indexOf(self), order.findIndex((o) => o.trum)]; if (b >= 0 && a > b) order.splice(b, 0, ...order.splice(a, 1)); } // mẫu 3D tự đặt lại người theo chiều sâu
      // Chân, thân, đỉnh: bị che nửa dưới cũng tính.
      const doNguoi = self ? [0.1, 0.5, 1].map((h) => cam.toScreen(pl.x, pl.z, h)) : [];
      const hidden = occluders(order, self, cam, doNguoi);
      if (trum3 && self && ctx.boss.state === 'dead') for (const o of order) if (o.trum) hidden[trum3.cheNguoi(cam, pl, doNguoi) ? 'add' : 'delete'](o); // xác 3D trượt khỏi chỗ chết, giáp văng xa: dò theo hình thật
      if (ctx.phim?.dang() || (trum3 && ctx.boss.state !== 'dead' && P.depth(pl.x, pl.z) < P.depth(ctx.boss.x, ctx.boss.z) + 1)) for (const o of [...hidden]) if (o.trum) hidden.delete(o); // người ở phía trước thì không khoét. Đang chạy cảnh quay thì con vật luôn đặc (P3)
      const cheLoi = truCheLoi(order, cam);
      anhSang.ghi(noiSang, 'L1', () => drawScene(order, hidden, cam, pl, dt, noiSang, cheLoi));
      ngach.noc(g, cam, c.map, pl, dt, SCREEN_W, SCREEN_H, painter, findImage(['keel:roof'], { types: ['floor'] }));
      const quangDen = !isCinder(c.map) && !view.tatDen ? lamps(cam, time, night, (x, z) => { const t = khongGian.toi(c.map, x, z); return t ? 1 - (1 - night) * (1 - t) : night; }) : [];
      if (noiSang) {
        const vach = (id) => { const z = phongNay && c.map.zones.find((v) => v.id === id); return z ? [[z.minX, z.minZ], [z.maxX, z.minZ], [z.maxX, z.maxZ], [z.minX, z.maxZ]] : null; };
        anhSang.phu(cam, noiSang, { phong: vach, mu: pl, phat: (canhNay?.khac ?? []).filter((m) => m.entry.room.lop === 'sang' && visible(m.box)), chan: (id) => canh.chanDen(id, canhNay.che, P), bien: noiSang.nang ? { id: 'BEN-EMBER', ...c.map.spawn } : null }, time);
        if (!phongNay) anhSang.vienXa(cam, noiSang);
      }
      if (canhNay && !view.tatDen) giuNguoi(ctx, g, () => canh.sang(cam, canhNay.khac, P, time, canhNay.che), !pl || hidden.size > 0 || !!trum3);
      for (const [x, z, h] of quangDen) glow(g, cam, x, z, 1.8, MAU.wreckLamp, h);
      const towed = pl && isCinder(c.map) ? ctx.tow?.pods.find((p) => p.id === ctx.tow.attachedId) : null;
      if (towed) drawRope(g, cam, pl, towed);

      const maxPct = param(ctx, 'LayerCoverage.outer_belt_near.L0MaxScreenCoveragePercent', 15);
      const l0 = admitL0(layers.L0 ?? [], maxPct);
      const chest = pl ? cam.toScreen(pl.x, pl.z, 0.5) : null;
      if (canhNay) canh.truoc(cam, canhNay.khac, P, chest, time);
      if (coMau) khongGian.truoc(cam, time, chest);
      // Mảnh L0 che người thì mờ đi.
      drawPieces(cam, l0.list, (v) => (chest && covers(v, chest) ? 0.55 : 1) * xaTram(c.map, v) * raiNay, night);
      if (visibleLayer('L0')) songSau.ve(g, cam, 'L0', time, SCREEN_W, SCREEN_H);

      nhanSang();

      const xemPhim = !!ctx.phim?.dang(); // GD-184: đang chạy cảnh quay thì không chữ, không mũi tên
      if (ctx.game && c.map) {
        trongPhong(cam, ctx.boss, 0, () => drawAttackOutline(g, cam, attacks));
        drawNodeWear(g, cam, c.map.nodes ?? [], shapeOf(ctx, 'Node')?.Height ?? 0.8, ctx.gear?.mining?.nodeId);
        if (showCodes(ctx)) for (const drop of dropsHere()) drawDropLabel(g, cam, drop);
        else if (!ctx.debug?.paused && !xemPhim) drawNames(cam, c.map, pl); // tạm dừng thì ẩn chữ và dấu cùng HUD
        const giu = ctx.gear?.beam?.targetId;
        const trongMan = (cr) => { const p = cam.toScreen(cr.x, cr.z, 0.3); return p.x > 60 && p.x < SCREEN_W - 60 && p.y > 60 && p.y < SCREEN_H - 60; };
        if (!ctx.debug?.paused && !xemPhim) captureHud(g, cam, ctx, pl, time);
        dungCu.ve(g, cam, pl, time); // dây Tether nằm trên vòng tiến độ, dưới tên con vật
        if (!ctx.debug?.paused && !xemPhim) drawCreatureMarks(g, cam, ctx.creatures ?? [], giu, tenLoai.cua(ctx.creatures ?? [], { pl, input: ctx.input, giu, time, trongMan }), pl);
      }

      for (const h of hzGan) drawHazardOutline(g, cam, h, time, itNhay());
      const lead = param(ctx, 'HazardMotion.H01.EdgeArrowLeadTime', 1);
      if (!xemPhim) arrows.draw(g, cam, hazards, pl, SCREEN_W, SCREEN_H, lead, dt, ctx.game && !view.trinhChieu ? ctx.creatures : [], () => oHud(ctx.render.canvas),
        ctx.game && !view.trinhChieu ? conDich(ctx.creatures ?? [], ctx.gear?.dich) : null, ctx.game && !view.trinhChieu ? ctx.boss : null, giamChuyenDong());
      if (pl && !view.trinhChieu && (hidden.size || l0.list.some((v) => covers(v, chest)))) playerOutline(cam, pl);
      if (!xemPhim) nhac(g, cam, ctx, !!(ctx.boss && findImage(['BS-1'], { state: 'p1' })));

      drawOverlays(view);

      const stats = ctx.render.stats;
      stats.drawMs = performance.now() - started;
      stats.l0CoverPct = Math.round(l0.cover * 10) / 10;
      stats.occluders = hidden.size;
      stats.items = order.length;
    },
  };
}

const reported = new Set();
function report(err) {
  const text = String(err?.stack ?? err);
  if (reported.has(text)) return;
  reported.add(text);
  console.error(err);
}
