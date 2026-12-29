// Số đo một chuyến, theo mô tả GD-088 mục 7 và PlaytestThresholds. Không đụng DOM, không dùng giờ thật.
// Chạy sau cùng trong mỗi bước. ctx.metrics.done là các chuyến đã xong, mỗi phần tử là đúng nội dung file xuất.
import { taoLuoi, truongKhoangCach, quangTai } from './duong.mjs';
import { isoX, isoY } from '../core/camera.mjs';
import { veVien } from '../map/ria.mjs';
import { khuTai } from '../map/vien.mjs';

const DT = 1 / 50;
// Thứ tự là vị trí bit trong bản ghi: chỉ thêm vào cuối, để file cũ vẫn đọc được.
const BIT = ['dash', 'interact', 'brake', 'interactHeld', 'recallHeld', 'useOxygenHeld', 'decline'];
const tron = (v, so = 2) => (v === null || v === undefined ? null : Math.round(v * 10 ** so) / 10 ** so);
const xa = (ax, az, bx, bz) => Math.sqrt((ax - bx) ** 2 + (az - bz) ** 2);

export function cachDoan(x, z, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const l2 = dx * dx + dz * dz;
  const u = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
  return xa(x, z, ax + u * dx, az + u * dz);
}

// Khoảng cách tới vùng hazard: đoạn Start-End (đường trôi, tia, luồng) trừ nửa bề rộng hay bán kính.
function cachHazard(h, x, z) {
  const nua = h.radius || (h.width ?? 0) / 2;
  if (h.startX === undefined || h.startX === null) return xa(x, z, h.x, h.z) - nua;
  return cachDoan(x, z, h.startX, h.startZ, h.endX, h.endZ) - nua;
}

// Góc trên màn từ (x, z) tới (tx, tz): 0 là thẳng lên, 90 là sang phải, chạy theo chiều kim đồng hồ.
export function gocManHinh(x, z, tx, tz, proj) {
  const g = (Math.atan2(isoX(tx - x, tz - z, proj), -isoY(tx - x, tz - z, 0, proj)) * 180) / Math.PI;
  return tron((g + 360) % 360, 1);
}

// Mỗi lần che hay mở màn để hỏi hướng trạm (phím H, TH-LOST-1). Người quan sát chỉ cần ghi câu trả lời.
// H không đổi mô phỏng nên nằm riêng, không vào commands. Trong Cinder, "đúng" là hướng về cửa ra.
export function ghiHoiHuong(ctx, covered) {
  const c = ctx.metrics?.current;
  const p = ctx.player;
  if (!c || c.ended || !p) return;
  const cua = ctx.map?.scene === 'cinder' ? ctx.map.portals?.find((o) => o.to === 'wake') : null;
  const [tx, tz] = cua ? [(cua.minX + cua.maxX) / 2, (cua.minZ + cua.maxZ) / 2] : ctx.data.MapBounds.PlayerStart;
  // Hướng tính theo góc nhìn đang dùng. Góc khác mặc định thì ghi lại để phát lại ra cùng số.
  const proj = ctx.camera?.proj?.();
  const xoay = proj && (proj.yawDeg !== 45 || proj.pitchDeg !== 45);
  c.headingChecks.push({
    tick: ctx.tick, t: tron((ctx.tick - c.startTick) * DT), covered: Boolean(covered), x: tron(p.x), z: tron(p.z),
    scene: ctx.map?.scene ?? 'wake', homeDirectionDeg: gocManHinh(p.x, p.z, tx, tz, proj),
    ...(xoay && { camera: { yawDeg: proj.yawDeg, pitchDeg: proj.pitchDeg } }),
  });
}

// Mã người thử là chữ in và số (T01). Không nhận tên thật.
export const laMaNguoiThu = (s) => /^[A-Z]{1,2}\d{1,3}$/.test(s);

// Khoảng cách ra ngoài viền cuốn (map.rim.edge, đã tính dải bay tự do), 0 khi đang ở trong.
// Map chưa có edge thì đo theo vùng gốc trong dữ liệu.
const ngoaiRia = (e, x, z) => xa(x, z, Math.max(e.minX, Math.min(e.maxX, x)), Math.max(e.minZ, Math.min(e.maxZ, z)));
const vienRia = (ctx) => {
  const b = ctx.data.MapBounds.OpenRim.BaseArea;
  return ctx.map?.rim?.edge ?? { minX: b.Min[0], maxX: b.Max[0], minZ: b.Min[1], maxZ: b.Max[1] };
};

export function init(ctx) {
  const m = (ctx.metrics = { testerId: 'T00', playStyle: 'careful', nextIndex: 1, done: [], current: null });
  const ev = ctx.events;
  // Rìa đang dùng, F4 đổi trong lúc chạy. Dữ liệu không có rìa mở thì file số đo giữ như cũ.
  const oria = ctx.data.MapBounds.OpenRim;
  if (oria) m.ria = oria.Enabled ? 'open' : 'wall';
  // Vị trí sau bước gần nhất, để bước đầu của chuyến cũng được cộng quãng.
  const ghiViTri = () => {
    const [x, z] = ctx.player ? [ctx.player.x, ctx.player.z] : ctx.data.MapBounds.PlayerStart;
    m.viTri = { x, z };
  };
  ghiViTri();
  m.choChuyen = []; // cửa mở giữa lúc làm lại và bước đầu của chuyến mới
  const trongBuoc = () => m.current ?? (m.current = moChuyen(ctx, ctx.tick - 1));
  const dangGhi = () => (m.current && !m.current.ended ? m.current : null);
  const t = (c) => tron((ctx.tick - c.startTick) * DT);

  ev.on('player:collide', () => {
    const c = trongBuoc();
    if (c.ended || c.tocDoTruoc <= ctx.params['Playtest.CollisionMinSpeed']) return;
    if (c.chamTick !== null && (ctx.tick - c.chamTick) * DT < ctx.params['Playtest.CollisionMergeSeconds'] - 1e-9) return;
    c.chamTick = ctx.tick;
    c.collisions++;
  });
  ev.on('hazard:hit', (e) => {
    const c = trongBuoc();
    if (c.ended) return;
    // Luồng H03 chỉ đẩy, không tính là trúng đòn (bảng luật KIEN-TRUC).
    if (ctx.hazards?.find((v) => v.id === e.id)?.pushMode === 'flow') return;
    if (c.buocTrung !== ctx.tick) { c.buocTrung = ctx.tick; c.soTrungTruoc = c.hazardHits.length; }
    const p = ctx.player;
    c.hazardHits.push({ id: e.id, t: t(c), x: tron(p?.x), z: tron(p?.z), oxygenLost: e.oxyLoss ?? 0 });
    c.vuaTrung.add(e.id);
  });
  ev.on('node:done', ({ nodeId }) => {
    const c = trongBuoc();
    if (c.ended) return;
    const n = ctx.map?.nodes?.find((v) => (v.id ?? v.markerId) === nodeId);
    c.nodeXong.add(nodeId);
    c.nodesTaken.push({ markerId: n?.markerId ?? nodeId, contentId: n?.contentId ?? null, t: t(c) });
  });
  ev.on('tester:mark', ({ kind } = {}) => {
    const c = dangGhi();
    if (!c || kind !== 'return' || c.mark || !ctx.player) return;
    const { x, z } = ctx.player;
    // Trong Cinder không có Corridor để đo: mốc quãng để trống tới khi ra ngoài.
    const trong = ctx.map?.scene === 'cinder';
    const l = trong ? null : luoiCua(ctx);
    const con = l && quangTai(l.luoi, l.hanhLang(), x, z);
    c.mark = { t: t(c), x, z, quangLucBam: c.distance, moc: con, dongHo: 0, trongCinder: trong };
    c.commands.push({ tick: ctx.tick, name: 'tester:mark', data: { kind } }); // để phát lại ra cùng số
  });
  ev.on('params:changed', ({ key, from, to }) => {
    const c = dangGhi();
    if (c) c.paramChanges.push({ key, from, to, t: tron((ctx.tick - c.startTick) * DT), tick: ctx.tick });
  });
  // map:request không ghi thành lệnh: map mới là chuyến mới, chọn map nằm ở inputs.map.
  for (const name of ['player:teleport', 'door:open']) {
    ev.on(name, (data) => {
      const c = dangGhi();
      if (!c) {
        if (name === 'door:open' && !m.current) m.choChuyen.push({ name, data: { ...data } });
        return;
      }
      c.commands.push({ tick: ctx.tick, name, data: { ...data } });
      if (name === 'player:teleport') { ghiViTri(); c.truoc = m.viTri; }
    });
  }
  // Đổi cảnh: người nhảy chỗ, không cộng quãng nhảy. Toạ độ lấy từ sự kiện nên không phụ thuộc thứ tự nghe.
  ev.on('scene:changed', ({ to, x, z }) => {
    m.viTri = { x, z };
    const c = dangGhi();
    if (!c) return;
    c.sceneChanges.push({ t: t(c), to });
    c.truoc = m.viTri;
    for (const id of [...c.dangNgang.keys()]) dongLuot(c, id); // hazard của cảnh cũ không còn
    if (c.mark) c.mark.dongHo = 0;
  });
  // Đổi rìa: ghi lệnh để phát lại. Về rìa cũ thì người được đưa vào map, quãng nhảy đó không tính.
  ev.on('rim:set', ({ mode } = {}) => {
    if (!oria || (mode !== 'open' && mode !== 'wall')) return;
    const doi = mode !== m.ria;
    m.ria = mode;
    const c = dangGhi();
    if (!c) return;
    c.commands.push({ tick: ctx.tick, name: 'rim:set', data: { mode } });
    if (doi && c.ria) c.ria.lan = true;
    ghiViTri();
    c.truoc = m.viTri;
  });
  ev.on('trip:end', ({ state } = {}) => {
    const c = dangGhi();
    if (state === 'quit' && c && c.leftTick !== null) ketThuc(ctx, c, 'quit');
  });
  for (const name of ['trip:reset', 'map:loaded']) {
    ev.on(name, () => {
      const c = dangGhi();
      if (name === 'trip:reset' && c && c.leftTick !== null) ketThuc(ctx, c, 'quit');
      // Cả hai đều là chuyến mới. Chuyến đang dở đã được trip:end { quit } chốt ở trên.
      m.current = null;
      m.choChuyen = [];
      ghiViTri();
    });
  }
}

export function step(ctx) {
  const p = ctx.player;
  const m = ctx.metrics;
  if (!p) return;
  const c = m.current ?? (m.current = moChuyen(ctx, ctx.tick - 1));
  if (c.ended) return;
  const P = ctx.params;
  const buoc = ctx.tick - c.startTick;
  ghiInput(c, ctx.input);

  // Bấm Dash mà Oxy không đủ: HUD đọc số bước này để báo.
  if (ctx.trip?.state === 'flying' && ctx.input.dash && !p.dashing && !(p.stunTime > 0) && !(p.dashCooldown > 0)
    && p.oxygen <= P['DashProfile.DashOxyCost']) m.dashThieu = ctx.tick;
  // hazard:hit phát trước bước của player: thoát được ngay bước này thì đòn đó không áp.
  if (ctx.trip?.state === 'extracted' && c.buocTrung === ctx.tick) {
    c.hazardHits.length = c.soTrungTruoc;
    c.vuaTrung.clear();
  }

  c.distance += xa(p.x, p.z, c.truoc.x, c.truoc.z);
  c.truoc = m.viTri = { x: p.x, z: p.z };
  const tocDo = xa(0, 0, p.vx ?? 0, p.vz ?? 0);
  c.tocDoTruoc = tocDo;

  const mepTram = ctx.data.MapBounds.RecoveryCorridor.Max[0];
  // Cinder có toạ độ riêng và không có Corridor, không tính vào dải Gần, Giữa, Xa hay quãng trống.
  const trongCinder = ctx.map?.scene === 'cinder';
  // Ngoài viền cuốn hay đang bị cuốn vào: tính riêng vào Rim, không phải Corridor, dải nào hay quãng trống.
  // Bay trong dải tự do thì vẫn tính như trong map.
  const xaRia = c.ria && !trongCinder ? (ctx.map?.rim?.vien ? veVien(ctx.map.rim, p.x, p.z).d : ngoaiRia(vienRia(ctx), p.x, p.z)) : 0;
  const ngoai = xaRia > 0 || (!!c.ria && !trongCinder && !!ctx.rimFlow?.active);
  if (c.ria) {
    c.ria.max = Math.max(c.ria.max, xaRia);
    // Một lần ra là một lần dòng rìa bắt đầu cuốn (ctx.rimFlow do src/map ghi).
    const cuon = !trongCinder && !!ctx.rimFlow?.active;
    if (cuon && !c.ria.cuon) c.ria.lanRa += 1;
    c.ria.cuon = cuon;
    if (ngoai) c.zoneSteps.Rim += 1;
  }
  const hl = ctx.map?.rim?.vien && ctx.map.corridor; // map có hình dáng: Corridor chỉ dài một đoạn
  const trongHanhLang = !trongCinder && !ngoai && p.x <= mepTram && (!hl || (p.z >= hl.minZ && p.z <= hl.maxZ));
  if (!trongHanhLang && c.leftTick === null) c.leftTick = ctx.tick - 1;

  if (!trongHanhLang && !trongCinder && !ngoai && ctx.map?.areas) {
    const khu = khuTai(ctx.map, p.x, p.z)?.id;
    if (khu) c.zoneSteps[khu] += 1;
  } else if (!trongHanhLang && !trongCinder && !ngoai) {
    for (const k of ctx.data.MapBounds.DepthColumns) {
      if (p.x >= k.MinX && (p.x < k.MaxX || (k.MaxX === ctx.data.MapBounds.PlayArea.Max[0] && p.x <= k.MaxX))) c.zoneSteps[k.DepthTag] += 1;
    }
  }

  const giuThaoTac = Boolean(p.hold?.type) || ctx.input.interactHeld || ctx.input.recallHeld || ctx.input.useOxygenHeld;

  // Kẹt: giữ phím bay mà gần như không nhúc nhích.
  const ket = (ctx.input.moveX || ctx.input.moveZ) && tocDo < P['Playtest.StuckSpeed'] && !(p.stunTime > 0) && !giuThaoTac;
  c.ketBuoc = ket ? c.ketBuoc + 1 : 0;
  if (c.ketBuoc === Math.round(P['Playtest.StuckSeconds'] / DT)) c.stuckCount++;

  // Quãng trống: không có gì trong bán kính, không tính trong Corridor.
  if (trongCinder || trongHanhLang || ngoai || coGiGan(ctx, c, p.x, p.z, P['Playtest.EmptyRadius'])) c.trongBuoc = 0;
  else c.trongBuoc += 1;
  c.trongDaiNhat = Math.max(c.trongDaiNhat, c.trongBuoc);

  // Lượt đi ngang hazard.
  const R = P['Playtest.PassRadius'];
  for (const h of ctx.hazards ?? []) {
    const d = cachHazard(h, p.x, p.z);
    const dang = c.dangNgang.get(h.id);
    if (!dang && d <= R) c.dangNgang.set(h.id, { trung: c.vuaTrung.has(h.id) });
    else if (dang) {
      if (c.vuaTrung.has(h.id)) dang.trung = true;
      if (d > R + 0.5) dongLuot(c, h.id);
    }
  }
  c.vuaTrung.clear();

  // Lạc: đang về mà lâu không gần Corridor thêm.
  if (c.mark?.trongCinder && c.mark.moc === null && !trongCinder) {
    const l = luoiCua(ctx);
    c.mark.moc = quangTai(l.luoi, l.hanhLang(), p.x, p.z);
  }
  if (c.mark && c.mark.moc !== null && !giuThaoTac && !trongCinder) {
    const l = luoiCua(ctx);
    const con = quangTai(l.luoi, l.hanhLang(), p.x, p.z);
    c.mark.dongHo += 1;
    if (con !== null && con <= c.mark.moc - P['Playtest.LostGainU']) { c.mark.moc = con; c.mark.dongHo = 0; }
    else if (c.mark.dongHo >= Math.round(P['Playtest.LostSeconds'] / DT)) { c.lostEpisodes++; c.mark.moc = con ?? c.mark.moc; c.mark.dongHo = 0; }
  }

  const nhip = P['Playtest.TrailSeconds'];
  const o = Math.floor((buoc * DT) / nhip + 1e-9);
  if (o !== c.oVet) { c.oVet = o; c.trail.push([tron(buoc * DT), tron(p.x), tron(p.z), tron(p.oxygen)]); }

  const st = ctx.trip?.state;
  if (st === 'extracted' || st === 'failed' || st === 'quit') {
    ketThuc(ctx, c, ctx.trip.exitKind ?? (st === 'failed' ? 'oxygen' : 'quit'));
  }
}

function moChuyen(ctx, startTick) {
  const map = ctx.map ?? {};
  const cho = ctx.metrics.choChuyen.splice(0).map((l) => ({ tick: startTick, ...l }));
  const params = { ...ctx.params };
  const macDinh = ctx.debug?.paramDefaults ?? params;
  return {
    startTick, leftTick: null, ended: false, params, startBottles: ctx.player?.bottles ?? 0, buocTrung: null, soTrungTruoc: 0,
    seed: ctx.seed ?? 0,
    // Ghi lúc bắt đầu: tới cuối chuyến ctx.map có thể đã là cảnh khác hay map mới.
    layoutVersion: map.layoutVersion ?? ctx.data.LayoutVersion,
    layoutHash: map.layoutHash ?? ctx.data.LayoutHash,
    mapChon: { layout: map.scene === 'cinder' ? 'cinder' : map.seed != null ? 'seed' : 'fallback', seed: map.seed ?? null, ...(map.phase && { phase: map.phase }) }, // phase: pha đã rải, phát lại cần đúng
    sceneChanges: [],
    headingChecks: [],
    paramChanges: [
      ...Object.keys(params).filter((k) => params[k] !== macDinh[k])
        .map((key) => ({ key, from: macDinh[key], to: params[key], t: 0, tick: startTick })),
      ...((ctx.debug?.hazardMode ?? 'map') === 'map' ? [] : [{ key: 'debug.hazardMode', from: 'map', to: ctx.debug.hazardMode, t: 0, tick: startTick }]),
    ],
    runs: [], commands: cho, truoc: ctx.metrics.viTri, tocDoTruoc: 0, distance: 0,
    collisions: 0, chamTick: null, stuckCount: 0, ketBuoc: 0, trongBuoc: 0, trongDaiNhat: 0,
    hazardHits: [], vuaTrung: new Set(), dangNgang: new Map(), passes: new Map(),
    zoneSteps: { Near: 0, Mid: 0, Far: 0, ...(ctx.metrics.ria && { Rim: 0 }) }, nodeXong: new Set(), nodesTaken: [],
    ria: ctx.metrics.ria ? { dau: ctx.metrics.ria, lan: false, max: 0, lanRa: 0, cuon: false } : null,
    mark: null, lostEpisodes: 0, oVet: -1, trail: [], file: null,
  };
}

function ghiInput(c, i) {
  let bit = 0;
  BIT.forEach((ten, n) => { if (i[ten]) bit |= 1 << n; });
  const moi = [1, i.moveX, i.moveZ, i.aimX, i.aimZ, i.aimActive ? 1 : 0, bit];
  const cuoi = c.runs.at(-1);
  if (cuoi && moi.every((v, k) => k === 0 || v === cuoi[k])) cuoi[0]++;
  else c.runs.push(moi);
}

// Ngược với ghiInput, dùng khi phát lại.
export function giaiInput(run) {
  const [, moveX, moveZ, aimX, aimZ, aimActive, bit] = run;
  const o = { moveX, moveZ, aimX, aimZ, aimActive: Boolean(aimActive) };
  BIT.forEach((ten, n) => { o[ten] = Boolean(bit & (1 << n)); });
  return o;
}

function coGiGan(ctx, c, x, z, r) {
  const map = ctx.map;
  if (!map) return false;
  const gan = (v) => xa(x, z, v.x, v.z) <= r;
  return (map.nodes ?? []).some((n) => !c.nodeXong.has(n.id ?? n.markerId) && gan(n))
    || (map.creatures ?? []).some(gan)
    || (map.landmarks ?? []).some(gan)
    || (ctx.hazards ?? []).some((h) => xa(x, z, h.x, h.z) - (h.radius ?? 0) <= r || (h.startX !== undefined && h.startX !== null && h.type !== 'H01' && cachHazard(h, x, z) <= r));
}

function dongLuot(c, id) {
  const luot = c.dangNgang.get(id);
  c.dangNgang.delete(id);
  const s = c.passes.get(id) ?? { id, passes: 0, hits: 0 };
  s.passes++;
  if (luot.trung) s.hits++;
  c.passes.set(id, s);
}

// Lưới quãng đường, dựng một lần cho mỗi map (đổi map hay mở cửa thì dựng lại).
const nho = new WeakMap();
function luoiCua(ctx) {
  const solids = ctx.map?.solids ?? [];
  const cu = nho.get(ctx);
  if (cu && cu.solids === solids && cu.n === solids.length) return cu;
  const b = ctx.data.MapBounds;
  // Rìa mở thì người bay được ra ngoài PlayArea: lưới phủ tới biên cứng.
  const mo = ctx.map?.rim?.mode === 'open' && ctx.map.bounds;
  const luoi = taoLuoi({
    solids,
    ...(mo || { minX: ctx.map?.bounds?.minX ?? b.RecoveryCorridor.Min[0], maxX: b.PlayArea.Max[0], minZ: b.PlayArea.Min[1], maxZ: b.PlayArea.Max[1] }),
    banKinh: ctx.params['PlayerExtra.BodyRadius'],
    ...(ctx.map?.rim?.vien && { vien: ctx.map.rim.vien, xaVien: ctx.map.rim.base.minX - ctx.map.rim.edge.minX }),
  });
  let truong = null;
  const hl = ctx.map?.rim?.vien && ctx.map.corridor
    ? { Min: [ctx.map.corridor.minX, ctx.map.corridor.minZ], Max: [ctx.map.corridor.maxX, ctx.map.corridor.maxZ] } : b.RecoveryCorridor;
  const trongHl = (x, z) => x <= hl.Max[0] && z >= hl.Min[1] && z <= hl.Max[1];
  const l = { solids, n: solids.length, luoi, hanhLang: () => (truong ??= truongKhoangCach(luoi, trongHl)) };
  nho.set(ctx, l);
  return l;
}

function ketThuc(ctx, c, endReason) {
  c.ended = true;
  for (const id of [...c.dangNgang.keys()]) dongLuot(c, id);
  c.file = dungFile(ctx, c, endReason);
  if (ctx.game?.flags.cheat) return; // ván đã cheat không tính vào số đo người chơi (GD-159)
  ctx.metrics.done.push(c.file);
  ctx.metrics.nextIndex++;
}

// Quãng ngắn nhất từ chỗ bấm B tới đúng nơi đã thoát. Thất bại hay bỏ dở thì không có nơi đó.
function quangNganNhat(ctx, c, endReason) {
  // Quãng ngắn nhất chỉ đo được ở map ngoài.
  if (!c.mark || !ctx.player || c.mark.trongCinder || ctx.map?.scene === 'cinder') return null;
  const l = luoiCua(ctx);
  let truong = null;
  if (endReason === 'corridor') truong = l.hanhLang();
  if (endReason === 'beacon') {
    const { x, z } = ctx.player;
    const b = [...(ctx.map?.beacons ?? [])].sort((p, q) => xa(x, z, p.x, p.z) - xa(x, z, q.x, q.z))[0];
    if (!b) return null;
    const r = ctx.params['ExtractionProfile.RecallActivationRange'];
    truong = truongKhoangCach(l.luoi, (px, pz) => xa(px, pz, b.x, b.z) <= r);
  }
  return truong && tron(quangTai(l.luoi, truong, c.mark.x, c.mark.z), 1);
}

function dungFile(ctx, c, endReason) {
  const m = ctx.metrics;
  return {
    layoutVersion: c.layoutVersion,
    layoutHash: c.layoutHash,
    seed: c.mapChon.seed,
    testerId: m.testerId,
    tripIndex: m.nextIndex,
    playStyle: m.playStyle,
    durationSec: c.leftTick === null ? 0 : tron((ctx.tick - c.leftTick) * DT),
    distanceU: tron(c.distance),
    oxygenLeft: tron(ctx.player?.oxygen),
    endReason,
    returnMarkSec: c.mark?.t ?? null,
    returnDistanceU: c.mark ? tron(c.distance - c.mark.quangLucBam) : null,
    returnShortestU: quangNganNhat(ctx, c, endReason),
    lostEpisodes: c.lostEpisodes,
    collisions: c.collisions,
    stuckCount: c.stuckCount,
    longestEmptySec: tron(c.trongDaiNhat * DT),
    hazardHits: c.hazardHits,
    hazardPasses: [...c.passes.values()].sort((a, b) => String(a.id).localeCompare(String(b.id))),
    zoneSeconds: Object.fromEntries(Object.entries(c.zoneSteps).map(([k, v]) => [k, tron(v * DT)])),
    startBottles: c.startBottles,
    // 'mixed': chuyến có đổi rìa giữa chừng.
    ...(c.ria && { rimMode: c.ria.lan ? 'mixed' : c.ria.dau, rimMaxDistanceU: tron(c.ria.max), rimExits: c.ria.lanRa }),
    sceneChanges: [...c.sceneChanges],
    nodesTaken: c.nodesTaken,
    headingChecks: [...c.headingChecks],
    paramChanges: c.paramChanges,
    trail: c.trail,
    params: c.params,
    inputs: { startTick: c.startTick, seed: c.seed, map: c.mapChon, ...(c.ria && { rim: c.ria.dau }), runs: c.runs, commands: c.commands },
  };
}

// Nội dung file để tải: chuyến đã xong gần nhất, hoặc chuyến đang bay (ghi là quit). Chưa bay thì null.
export function xuatChuyen(ctx) {
  const c = ctx.metrics.current;
  if (c && !c.ended && c.leftTick !== null) {
    const tam = { ...c, dangNgang: new Map(c.dangNgang), passes: new Map([...c.passes].map(([k, v]) => [k, { ...v }])) };
    for (const id of [...tam.dangNgang.keys()]) dongLuot(tam, id);
    return dungFile(ctx, tam, 'quit');
  }
  return ctx.metrics.done.at(-1) ?? null;
}

export const tenFile = (f) => `chuyen-${f.testerId}-${String(f.tripIndex).padStart(2, '0')}-v${f.layoutVersion}-${f.layoutHash}.json`;
