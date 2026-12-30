// createWorld: trình duyệt và bộ test dùng chung. Không đụng DOM, không fetch, không đồng hồ thật.
import { createEvents } from './events.mjs';
import { createRng } from './rng.mjs';
import { createCamera, createFollow, truotNgam, truotVeTram, bienCamera, tranhMep, soCham, kepChan, createMuotDash, createCoEm, TRAN_CO, nhinCua } from './camera.mjs';
import { createCanhPhim, giayToiThieu } from './canh-phim.mjs';
import { noiMoi } from './noi-moi.mjs';
import { BASE_SIZE, SCREEN_H } from './camera.mjs';
import { createGongSuc, dichOMep } from './gong-suc.mjs';
import { DT } from './loop.mjs';
import { param } from './params.mjs';
import { weaponStats } from '../gear/c1.mjs';
import { STASIS, RIFLE } from '../gear/so-tam.mjs';
import { giamChuyenDong } from '../data/cai-dat.mjs';
import { choCua } from '../player/cua-tron.mjs';

const PORT_CAMERA_SIZE = 6.5; // cảng giữ cỡ riêng, ba tàu phải vừa một màn

// Trận boss: lùi ra và lệch về giữa người với boss để thấy trọn thân (GD-148). Lệch tối đa BOSS_LECH u, người không ra mép.
const BOSS_CAMERA_SIZE = 6; // PROPOSED
const BOSS_LECH = 4;
const bossDangDanh = (ctx) => (ctx.map?.scene === 'cinder' && ['p1', 'transition', 'p2'].includes(ctx.boss?.state) ? ctx.boss : null);
function truotVeBoss(p, boss, lech = BOSS_LECH) {
  const [dx, dz] = [(boss.x - p.x) / 2, (boss.z - p.z) / 2];
  const k = Math.min(1, lech / (Math.hypot(dx, dz) || 1));
  return { x: dx * k, z: dz * k };
}

// Thứ tự init, cũng là thứ tự step. Input nạp trước, camera chạy sau cùng.
export const MODULE_ORDER = ['params', 'game', 'map', 'hazard', 'gear', 'creature', 'player', 'trade', 'metrics', 'tram'];

// Module nào chạy bước ở từng chỗ. Bay thử (ctx.game = null) tính như đang đi chuyến.
const RUNS = {
  trip: (name) => name !== 'trade' && name !== 'tram',
  port: (name) => name === 'trade' || name === 'metrics',
  station: (name) => name === 'tram',
};

export const emptyInput = () => ({
  moveX: 0, moveZ: 0, aimX: 0, aimZ: 0, aimActive: false, chuot: false, // chuot: điểm ngắm do con trỏ chuột đặt
  dash: false, interact: false, decline: false, // vừa bấm (decline: từ chối dịch vụ ở cảng)
  runHeld: false, interactHeld: false, recallHeld: false, useOxygenHeld: false, // đang giữ
  fire: false, fireHeld: false, // chuột trái: vừa nhấn, đang giữ
  slot: 0, slotStep: 0, // đổi ô trang bị: phím 1 đến 4 (0 là không đổi), con lăn -1, 0, 1
});

// Nạp các module đang có. Module chưa viết thì bỏ qua, module có lỗi thì báo lỗi.
export async function loadModules(names = MODULE_ORDER) {
  const found = {};
  for (const name of names) {
    const url = new URL(`../${name}/index.mjs`, import.meta.url);
    try {
      found[name] = await import(url.href);
    } catch (err) {
      // Chỉ bỏ qua khi thiếu chính file index.mjs. Module có mà import hỏng thì phải báo.
      const head = String(err.message).split(' imported from ')[0].replace(/['"]$/, '').replace(/\\/g, '/');
      const missing = err.code === 'ERR_MODULE_NOT_FOUND' && head.endsWith(`/src/${name}/index.mjs`);
      if (!missing) throw err;
    }
  }
  return found;
}

// data: nội dung greybox-map.json. modules: các tên trong MODULE_ORDER, mỗi cái
// { init(ctx), step(ctx, dt) }, thiếu cái nào cũng chạy được. Bỏ trống modules thì tự nạp.
// Lùi camera ở Vực Trống (công tắc trong F8, mặc định tắt): càng vào giữa vùng càng lùi, ra khỏi vùng thì về cỡ thường.
const wideBy = (wide, p) => (wide && p ? wide.extra * Math.max(0, Math.min(1, (wide.outer - Math.hypot(p.x - wide.x, p.z - wide.z)) / (wide.outer - wide.inner))) : 0);

export async function createWorld(data, { seed = 0, modules } = {}) {
  const mods = modules ?? await loadModules();
  const camera = createCamera();
  const overlays = [];
  const ctx = {
    data,
    tick: 0,
    seed: seed >>> 0,
    rng: createRng(seed),
    events: createEvents(),
    input: emptyInput(),
    camera,
    render: {
      stats: {},
      overlays,
      // fn(g, ctx, view) gọi sau khi vẽ xong cảnh, mỗi khung. Trả về hàm gỡ.
      addOverlay(fn) {
        overlays.push(fn);
        return () => { const i = overlays.indexOf(fn); if (i >= 0) overlays.splice(i, 1); };
      },
    },
  };
  const present = MODULE_ORDER.filter((n) => mods[n]);
  for (const name of present) {
    if (mods[name].init) await mods[name].init(ctx);
  }

  const follow = createFollow(camera);
  const gong = createGongSuc();
  ctx.events.on('creature:captured', ({ id }) => gong.batDuoc(id));
  let xaHon = null; // màn chạm: 0 là khung thường, 1 là khung súng xa. null thì lấy thẳng theo món đang cầm
  let [lx, lz] = [0, 0]; // màn chạm: phần đang lệch về Scrapmaw
  const muotDash = createMuotDash();
  const coEm = createCoEm(); // GD-184: màn chạm, vào và ra trận boss không đổi khung quá trần
  const snapToPlayer = () => {
    xaHon = null;
    lx = lz = 0;
    muotDash.xoa();
    const p = ctx.player;
    if (p) { follow.snap(p.x, p.z, bienCamera(ctx.map)); tranhMep(camera, bienCamera(ctx.map)?.mep); }
    else {
      const start = data?.MapBounds?.PlayerStart;
      if (start) follow.snap(start[0], start[1]);
    }
  };
  snapToPlayer();
  // Nhảy vị trí thì camera nhảy theo. Phần nghe đăng ký sau player nên chạy sau khi player đã đổi chỗ.
  let jumped = false;
  for (const name of ['player:teleport', 'trip:reset', 'map:loaded', 'scene:changed']) {
    ctx.events.on(name, () => { jumped = true; });
  }

  const applyCameraParams = () => {
    camera.size = camera.userSize ?? (soCham(ctx, 'Size') ?? param(ctx, 'Camera.Size', 5)) + (ctx.debug?.wideView ? wideBy(ctx.map?.wide, ctx.player) : 0);
    camera.smoothTime = soCham(ctx, 'SmoothTime') ?? param(ctx, 'Camera.SmoothTime', 0.25);
    camera.deadZone = soCham(ctx, 'DeadZone') ?? param(ctx, 'Camera.DeadZone', 1);
  };
  applyCameraParams();
  let dauTruong = 0; // 0 là khung thường, 1 là khung trận boss, chuyển dần
  let lui = 0; // màn chạm: 0 khung pha 1, 1 khung pha 2 (2.10), lùi trong 2 giây sau khi Scrapmaw đáp xuống

  // ---- Cảnh quay kiểu phim (GD-184) ----
  const phim = createCanhPhim();
  ctx.phim = phim;
  let trumTruoc = null;
  /** Cỡ khung lúc chơi thường, theo món đang cầm. */
  const coThuong = () => {
    const sung = ctx.gear?.slots?.[ctx.gear.active];
    return camera.userSize ?? (soCham(ctx, 'SizeFar') !== null && (sung === STASIS || sung === RIFLE) ? soCham(ctx, 'SizeFar') : camera.size);
  };
  /** Khung lúc trả tay lái: đúng trên người. */
  const veNguoi = () => {
    const b = bienCamera(ctx.map);
    const kep = (v, a = -Infinity, c = Infinity) => Math.max(a, Math.min(c, v));
    return { x: kep(ctx.player.x, b?.minX, b?.maxX), z: kep(ctx.player.z, b?.minZ, b?.maxZ), size: coThuong() };
  };
  // P4 lần đầu thấy một nơi: lia về phía mốc, lùi ra, giữ 2 giây, về. Xin hình ở điểm đến trước ít nhất 1 giây.
  const CACH_PHIM = 60; // s, hai cảnh cách nhau ít nhất chừng này
  let choNoi = null; // { id, giay } đang chờ hình
  let phimLuc = -Infinity;
  const thuNoiMoi = () => {
    const n = camera.userSize || giamChuyenDong() || ctx.tick * DT - phimLuc < CACH_PHIM ? null : noiMoi(ctx);
    ctx.render.xin = null;
    if (!n) { choNoi = null; return; }
    if (choNoi?.id !== n.id) choNoi = { id: n.id, giay: 0 };
    const cham = soCham(ctx, 'BossSize') !== null;
    const giay = cham ? 1.8 : 1.4;
    const tu = { x: camera.x, z: camera.z, size: camera.size };
    const size = Math.max(coThuong(), cham ? 4.8 : 7);
    // Mốc xa quá thì lia một phần đường, không kéo dài cảnh: khung lùi ra đã thấy phần còn lại.
    const k = Math.min(1, giay / giayToiThieu(tu, { x: n.x, z: n.z, size }, camera.proj(), cham));
    const toi = { x: tu.x + (n.x - tu.x) * k, z: tu.z + (n.z - tu.z) * k, size };
    // Người lưng chừng mép (dải đen cắt mất nửa thân) thì kéo khung về phía họ cho lọt trọn. Tính theo phần chiều cao màn từ giữa.
    const dy = camera.proj().Y(ctx.player.x - toi.x, ctx.player.z - toi.z) * BASE_SIZE / size / SCREEN_H;
    const mep = dy < 0 ? 0.31 : 0.39; // trên chừa thêm chiều cao người
    if (Math.abs(dy) > mep && Math.abs(dy) < mep + 0.15) { const a = 1 - mep / Math.abs(dy); toi.x += (ctx.player.x - toi.x) * a; toi.z += (ctx.player.z - toi.z) * a; }
    ctx.render.xin = toi;
    choNoi.giay += DT;
    if (choNoi.giay < 1 || ctx.render.sanHinh?.() === false) return;
    (ctx.game.flags.daQuay ??= {})[n.id] = 1;
    choNoi = ctx.render.xin = null;
    phim.mo('P4', { tu, P: camera.proj(), cham, doan: [{ toi, giay, giu: 2, ten: n.ten }, { toi: veNguoi(), giay }] });
  };
  // P3 hạ Scrapmaw: đẩy vào thân đang đổ (lõi rơi ngay đó), giữ 1,5 giây, về lại người chơi.
  const moHaBoss = (boss) => {
    const cham = soCham(ctx, 'BossSize') !== null;
    const size = cham ? 4.6 : 4.8;
    const than = boss.xac ?? boss; // xác trượt khỏi chỗ chết
    // Trùm đứng cao: nhắm lên 0,8 u cho đầu có lề trên (Art xin 0,5 u, đỉnh đầu vẫn chạm mép). Chỗ chết cao hơn xác trên màn thì bù một nửa (bù đủ là xác tụt sát mép dưới).
    const P = camera.proj();
    const [sx, sz] = [P.depth(1, 0), P.depth(0, 1)];
    const t = (P.Y(0, 0, 0.8) - Math.max(0, P.Y(than.x, than.z) - P.Y(boss.x, boss.z)) / 2) / P.Y(sx, sz);
    const cao = { x: sx * t, z: sz * t };
    phim.mo('P3', {
      tu: { x: camera.x, z: camera.z, size: truocCo }, P: camera.proj(), cham, khongBoQua: 1, chamLai: { giay: 0.6, con: 0.4 },
      doan: [
        { toi: { x: than.x + cao.x, z: than.z + cao.z, size }, giay: 1.2, giu: 2 },
        { toi: veNguoi(), giay: cham ? 1.5 : 1.2 },
      ],
    });
  };
  let truocCo = camera.size; // cỡ khung của bước trước, cả phần lùi ra của trận boss
  /** Một bước đang chạy cảnh: mô phỏng đứng, chỉ camera đi. */
  const buocPhim = () => {
    if (ctx.input.dash || ctx.input.interact || ctx.input.fire || ctx.input.decline) phim.boQua(); // cú bấm mới, giữ sẵn thì không tính
    const r = phim.buoc(DT);
    Object.assign(camera, { x: r.x, z: r.z, size: r.size });
    truocCo = r.size;
    if (!r.xong) return;
    phimLuc = ctx.tick * DT;
    // Trả lại camera lúc chơi: đứng đúng trên người, hết lệch và hết khung trận.
    follow.snap(ctx.player.x, ctx.player.z, bienCamera(ctx.map));
    lx = lz = dauTruong = lui = 0;
    xaHon = null;
    coEm.xoa();
    coEm.buoc(0, DT, 1);
    gong.xoa();
    // Bỏ qua: bước này vẫn vẽ khung đang xem, từ bước sau mô phỏng chạy và khung trôi về (troVe).
    if (r.bo) Object.assign(camera, { x: r.x, z: r.z });
    ctx.events.emit('phim:xong', { boQua: !!r.bo });
  };

  const step = (input) => {
    Object.assign(ctx.input, emptyInput(), input);
    ctx.tick++;
    if (phim.dang()) {
      // Trùm được đánh lại giữa cảnh (nút thử) hay đã rời chuyến bay thì bỏ cảnh.
      if ((ctx.game?.where ?? 'trip') === 'trip' && ctx.player && (phim.dang() !== 'P3' || ctx.boss?.state === 'dead')) { buocPhim(); return ctx; }
      phim.xoa();
    }
    // GD-208: cảnh ra vào. Đứng mô phỏng lúc còn chiếu cảnh, bấm mới thì bỏ qua.
    const cc = ctx.chuyenCanh;
    if (cc?.dang()) {
      if (ctx.input.dash || ctx.input.interact || ctx.input.fire || ctx.input.decline) cc.boQua();
      if (cc.dung()) {
        cc.buoc(DT);
        if (jumped) { jumped = false; gong.xoa(); phim.huyVe(); snapToPlayer(); }
        return ctx;
      }
      if (cc.khoa()) Object.assign(ctx.input, emptyInput());
    }
    applyCameraParams();
    const where = ctx.game?.where ?? 'trip';
    const runs = RUNS[where] ?? RUNS.trip;
    for (const name of MODULE_ORDER) {
      if (runs(name) && mods[name]?.step) mods[name].step(ctx, DT);
    }
    if (cc?.dang()) cc.buoc(DT); // sau các module: cánh cửa dưới chân theo cảnh, không theo luật cửa
    const trum = ctx.map?.scene === 'cinder' ? ctx.boss?.state ?? null : null;
    const vuaHa = trum === 'dead' && ['p1', 'transition', 'p2'].includes(trumTruoc);
    trumTruoc = trum;
    if (vuaHa && where === 'trip' && ctx.player && !camera.userSize && !giamChuyenDong()) {
      moHaBoss(ctx.boss);
      Object.assign(camera, { size: truocCo });
      return ctx;
    }
    // GD-160: màn chạm lấy cỡ khung theo món đang cầm, không theo việc ngắm.
    const xaCo = soCham(ctx, 'SizeFar'); // null là máy tính
    if (xaCo !== null && where === 'trip' && !camera.userSize) {
      const sung = ctx.gear?.slots?.[ctx.gear.active];
      const dich = sung === STASIS || sung === RIFLE ? 1 : 0;
      const buoc = DT / soCham(ctx, 'SizeSwap');
      xaHon = xaHon === null ? dich : xaHon + Math.max(-buoc, Math.min(buoc, dich - xaHon));
      camera.size += (xaCo - camera.size) * xaHon * xaHon * (3 - 2 * xaHon);
    }
    // Cảng: camera đứng giữa sàn và lùi ra, để cả sàn 15 x 10 u cùng tàu nằm lọt giữa các dòng HUD.
    if ((ctx.game?.where ?? where) === 'port') {
      camera.size = Math.max(camera.size, soCham(ctx, 'PortSize') ?? PORT_CAMERA_SIZE);
      follow.snap(0, 0);
    }
    else if (jumped) { jumped = false; gong.xoa(); phim.huyVe(); snapToPlayer(); }
    else if (ctx.player && where === 'trip') {
      const sung = ctx.gear?.slots?.[ctx.gear.active];
      const tam = sung && !giamChuyenDong() ? weaponStats(ctx, sung)?.EffectiveRange : 0;
      const boss = bossDangDanh(ctx);
      // Hết trận thì giữ lui để khung thu về một mạch theo dauTruong, thu xong mới xóa.
      if (boss) lui = Math.max(0, Math.min(1, lui + (boss.state === 'p2' ? DT : -DT) / 2));
      else if (dauTruong < 0.01) lui = 0;
      const khung1 = soCham(ctx, 'BossSize'); // null là máy tính
      const khung = khung1 === null ? BOSS_CAMERA_SIZE : khung1 + (soCham(ctx, 'BossSize2') - khung1) * lui * lui * (3 - 2 * lui);
      // Máy tính chỉ đổi 0,3 cỡ nên giữ nhịp 0,5 giây. Màn chạm đổi tới 1,8 cỡ: đi êm, đổi ra đơn vị của dauTruong cho khỏi quá trần.
      if (khung1 === null) dauTruong += ((boss ? 1 : 0) - dauTruong) * Math.min(1, DT / 0.5);
      else dauTruong = coEm.buoc(boss ? 1 : 0, DT, TRAN_CO.cham / Math.max(0.3, khung - camera.size));
      if (!camera.userSize) camera.size += Math.max(0, khung - camera.size) * dauTruong;
      let truot;
      if (xaCo === null) truot = boss ? truotVeBoss(ctx.player, boss) : truotNgam(camera, ctx.player, ctx.input, Number(tam)) ?? truotVeTram(ctx.map, ctx.player);
      else {
        // GD-160: chỉ còn lệch về Scrapmaw và về cửa trạm, cả hai đổi chậm. Lệch boss đi có trần tốc độ, kể cả lúc hết trận.
        // Pha 2 đứng quanh lõi phòng thì bớt lệch, để thấy đường ra khỏi vùng phóng điện. Lõi Scrapmaw lộ thì phòng không phóng.
        const p2 = boss?.state === 'p2';
        const gan = p2 && !boss.exposed && Math.hypot(ctx.player.x - boss.core.x, ctx.player.z - boss.core.z) <= soCham(ctx, 'BossCoreRadius');
        const dich = boss ? truotVeBoss(ctx.player, boss, gan ? soCham(ctx, 'BossCoreLean') : p2 ? soCham(ctx, 'BossLean2') : BOSS_LECH) : { x: 0, z: 0 };
        const [ex, ez] = [dich.x - lx, dich.z - lz];
        const P = camera.proj();
        const xa = Math.hypot(P.X(ex, ez), P.Y(ex, ez)) * camera.scale(); // px ảo
        const k = xa ? Math.min(1, (soCham(ctx, 'BossDrift') * DT) / xa) : 0;
        lx += ex * k;
        lz += ez * k;
        const ve = truotVeTram(ctx.map, ctx.player, camera.size / param(ctx, 'Camera.Size', 5.7)); // khung gần thì phần lệch nhỏ theo
        truot = { x: lx + (ve?.x ?? 0), z: lz + (ve?.z ?? 0) };
      }
      follow.update(ctx.player.x, ctx.player.z, DT, truot, bienCamera(ctx.map));
      if (xaCo !== null) muotDash.them(camera, ctx.player, DT, soCham(ctx, 'DashSmooth'));
      // GD-208, màn chạm: đang về gần cửa thì khung dời về phía cửa, ô trên và ô dưới không che miệng giếng.
      const cua = xaCo !== null && ctx.cua?.nghieng ? choCua(ctx) : null;
      if (cua) nhinCua(camera, cua, ctx.player, (ten) => ctx.params[`ExtractionProfile.${ten}`], ctx.cua.nghieng);
      // Người bị hạ thì trang bị ngừng cập nhật, luồng cũ còn nguyên: chỉ tính lúc còn đang bay.
      const tia = ctx.game && ctx.trip?.state === 'flying' && ctx.gear?.beam?.state !== 'idle' ? ctx.gear?.beam : null;
      const con = tia && ctx.creatures?.find((c) => c.id === tia.targetId);
      gong.buoc(DT, { tia, con, pl: ctx.player, coDich: !!con && dichOMep(camera, ctx.creatures, con.id) });
      gong.dat(camera, { pl: ctx.player, con, bien: bienCamera(ctx.map), giam: giamChuyenDong(), giuTam: xaCo !== null });
      tranhMep(camera, bienCamera(ctx.map)?.mep);
      if ((boss || lx || lz) && xaCo !== null) kepChan(camera, ctx.player, soCham(ctx, 'BossFootUp'), soCham(ctx, 'BossFootDown')); // chân không chui xuống dãy ô dụng cụ
    }
    if (where !== 'trip') { gong.xoa(); phim.huyVe(); }
    const ve = ctx.player && phim.troVe(camera, DT, ctx.player);
    if (ve) Object.assign(camera, ve);
    truocCo = camera.size;
    if (where === 'trip' && ctx.player) thuNoiMoi();
    return ctx;
  };

  return { ctx, step, modules: present };
}
