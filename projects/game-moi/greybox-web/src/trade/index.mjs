// Giờ giao thương (Dev 2): tàu, đơn, Fabricator, giao hàng, bảo trì, dịch vụ, kết toán.
// Luật ở tram-va-cang.md phần B. Kho do game trừ trước khi mở (planMenu), trade chỉ trả kết quả qua trade:end.
import { createRng, hashSeed } from '../core/rng.mjs';
import { SO_TAM, BO_CUC } from './so-tam.mjs';
import { so, parseKey, price, toWorld, toScreen, cangHong } from './menu.mjs';
import { LOAI, taoViec, viTriDiem, thaNap, chonModule } from './dich-vu.mjs';
import { daBo, xoayBo } from '../tram/index.mjs';
import { gheVip, lucGheVip } from '../game/fizzo.mjs';

const states = new WeakMap();
const bump = (map, key, n = 1) => {
  map[key] = (map[key] ?? 0) + n;
  if (!map[key]) delete map[key];
};
const between = (rng, ratio) => 1 + (rng() * 2 - 1) * ratio;

export function makeLayout() {
  const at = ([u, v]) => toWorld(u, v);
  return {
    half: BO_CUC.half, fab: at(BO_CUC.fab), counter: BO_CUC.counter.map(at), stash: at(BO_CUC.stash),
    cooling: at(BO_CUC.cooling), waste: at(BO_CUC.waste), docks: BO_CUC.docks.map(at),
  };
}

// Giờ tới rải đều theo khung, mỗi khung một tàu ở chỗ ngẫu nhiên: có đoạn thưa đoạn dày mà không dồn cục.
function arrivals(ctx, rng) {
  const base = so(ctx, 'DemandProfile', 'BasePotentialCustomers');
  const count = Math.max(so(ctx, 'DemandProfile', 'DemandMinimum'), Math.round(base * between(rng, so(ctx, 'DemandProfile', 'DemandVariation'))));
  const slot = so(ctx, 'TradeSession', 'ArrivalWindowEnd') / count;
  return Array.from({ length: count }, (_, i) => (i + rng() * (i ? 1 : SO_TAM.firstShipRatio)) * slot);
}

function start(ctx, st, { menu = [], stage = 1, fromStock = {} }) {
  st.rng = createRng(hashSeed(ctx.game.saveSeed, `trade:${ctx.game.day}`));
  st.rngViec = st.rng.fork('dich-vu'); // luồng riêng, để số ngẫu nhiên của tàu và đơn không đổi
  st.rngNghe = st.rng.fork('nghe'); // chọn hình tàu không được làm lệch món, giờ tàu hay kiên nhẫn
  st.stage = stage;
  st.tutorial = stage === 'tutorial';
  st.hong = cangHong(stage); // một dock, chỉ giao hàng, không tính RP
  st.shipSeq = 0;
  st.orderSeq = 0;
  st.useLatch = true; // E đang giữ từ màn menu không tính là vừa bấm
  st.times = st.tutorial ? [2] : st.hong ? [] : arrivals(ctx, st.rng); // bán tạm: tàu nối nhau theo dock trống (G82)
  const loaded = {};
  const cap = {};
  for (const { key, qty } of menu) {
    bump(cap, key, qty);
    bump(loaded, key, qty - (fromStock[key] ?? 0));
  }
  const at = toWorld(...BO_CUC.start);
  ctx.trade = {
    state: 'open', stage, time: 0, duration: st.hong ? SO_TAM.tempDuration : so(ctx, 'TradeSession', 'SessionDuration'), layout: makeLayout(),
    player: { x: at.x, z: at.z, vx: 0, vz: 0, faceX: Math.SQRT1_2, faceZ: -Math.SQRT1_2 },
    docks: [0, 1, 2].map((i) => ({ index: i, ship: null, needsReset: false, closed: st.hong && i !== SO_TAM.tempDock })),
    queue: [], orders: [],
    fab: { loaded, job: null, blocked: [] },
    counter: [null, null, null],
    stash: { ...fromStock }, hand: null,
    heat: 0, overheated: false, waste: 0,
    menu: cap, sold: {}, reserved: {},
    hold: null, prompt: null, board: null, report: null, // board: dock đang mở bảng chẩn đoán
    stats: { goods: 0, tips: 0, services: 0, rp: 0, done: 0, taken: 0, queueLeft: 0, disposed: false, cooled: false, delivered: false, heatStop: 0, wasteStop: 0, counterStop: 0 },
  };
  st.lucGhe = st.hong ? undefined : lucGheVip(ctx);
}

const unlocked = (st, what) => (what === 'machine' ? !st.hong : st.stage === 2);

// ---- Tàu và đơn ----

const remaining = (t, key) => (t.menu[key] ?? 0) - (t.sold[key] ?? 0) - (t.reserved[key] ?? 0);
const conSuat = (t) => Object.keys(t.menu).some((key) => remaining(t, key) > 0);

// Rút đều giữa các họ còn suất rồi giữa các phẩm cấp của họ đó (G20).
function pickKey(t, rng) {
  const families = new Map();
  for (const key of Object.keys(t.menu)) {
    if (remaining(t, key) <= 0) continue;
    const { productId } = parseKey(key);
    families.set(productId, [...(families.get(productId) ?? []), key]);
  }
  if (!families.size) return null;
  const pick = (list) => list[Math.floor(rng() * list.length)];
  return pick(families.get(pick([...families.keys()])));
}

function placeOrder(ctx, st, ship) {
  const t = ctx.trade;
  const { key } = ship;
  const max = so(ctx, 'PatienceProfile', 'BaseOrderPatience') * between(st.rng, so(ctx, 'PatienceProfile', 'OrderPatienceVariation'));
  const order = { id: ++st.orderSeq, shipId: ship.id, dock: ship.dock, key, patience: max, patienceMax: max };
  t.orders.push(order);
  t.stats.taken += 1;
  ship.state = 'waiting';
  ship.orderId = order.id;
  if (unlocked(st, 'service') && st.rng() < so(ctx, 'ServiceProfile', 'PreDeliveryRequestChance')) ship.service = newService(ctx, st, 'pre');
}

const sauGiao = {
  'CGO-101': 'hull', 'CGO-115': 'hull', 'CGO-116': 'recharge',
  'CGO-161': 'diag', 'CGO-162': 'hull', 'CGO-164': 'recharge',
};

function newService(ctx, st, when, key) {
  const gap = (ctx.game.flags.dichVu ??= {}); // { loại: 'gap' | 'xong' }, theo bản lưu
  const kind = LOAI.find((k) => !gap[k]) ?? (when === 'pre' ? st.rngViec.pick(LOAI) : sauGiao[parseKey(key).productId]);
  if (!kind) return null;
  ctx.events.emit('trade:request', {});
  gap[kind] ??= 'gap';
  return { when, state: 'offered', wait: 0, patience: so(ctx, 'PatienceProfile', 'PostServicePatience'), ...taoViec(st.rngViec, kind) };
}

// Chưa có Linh: hai ô bong bóng của đơn đầu là manh mối đầu tiên, tàu đứng đủ và đồng hồ phiên dừng (GD-166).
const chuaDich = (ctx) => !ctx.game.milestones?.['C1.6'];

function leave(ctx, ship) {
  ship.state = 'undocking';
  ctx.events.emit('trade:leave', { dock: ship.dock });
  ship.timer = so(ctx, 'Ship', 'UndockingDuration');
  ship.service = null;
  if (ctx.trade.board === ship.dock) ctx.trade.board = null;
}

function dropOrder(t, order) {
  t.orders.splice(t.orders.indexOf(order), 1);
  bump(t.reserved, order.key, -1);
}

function failOrder(ctx, st, order) {
  const t = ctx.trade;
  const ship = t.docks[order.dock].ship;
  if (st.tutorial) { order.patience = order.patienceMax; return; } // Tikko đặt lại, không phạt (G51)
  dropOrder(t, order);
  t.stats.rp += so(ctx, 'Reputation', 'OrderFailureRP');
  leave(ctx, ship);
}

function serviceDone(ctx, ship) {
  const t = ctx.trade;
  t.stats.services += so(ctx, 'RewardProfile', 'ServiceBaseReward');
  ctx.events.emit('trade:service', { dock: ship.dock });
  t.stats.rp += so(ctx, 'Reputation', 'ServiceSuccessRP');
  ctx.game.flags.dichVu = { ...ctx.game.flags.dichVu, [ship.service.kind]: 'xong' };
  t.board = null;
  if (ship.service.when === 'post') leave(ctx, ship);
  else ship.service = { ...ship.service, state: 'done' };
}

function deliver(ctx, st, dock) {
  const t = ctx.trade;
  const ship = t.docks[dock].ship;
  const order = t.orders.find((o) => o.id === ship?.orderId);
  if (!order || t.hand !== order.key) { // giao sai thì hàng còn trên tay, không phạt (G33)
    if (order && t.hand) ctx.events.emit('trade:wrong', {});
    return false;
  }
  const base = price(ctx, order.key);
  const left = Math.max(0, order.patience / order.patienceMax);
  t.hand = null;
  t.stats.goods += base;
  if (!st.tutorial) t.stats.tips += Math.round(base * so(ctx, 'RewardProfile', 'MaxTipRatio') * left);
  t.stats.done += 1;
  t.stats.delivered = true;
  t.stats.rp += so(ctx, 'Reputation', 'OrderSuccessRP') + (left >= SO_TAM.fastDeliveryRatio ? so(ctx, 'Reputation', 'FastDeliveryBonusRP') : 0);
  dropOrder(t, order);
  bump(t.sold, order.key);
  ship.orderId = null;
  ship.daGiao = true; // Cảng chọn bong bóng chào hay cảm ơn (cang-hud.mjs)
  ship.giaoLuc = t.time;
  ship.state = 'done';
  ctx.events.emit('trade:served', { dock: ship.dock, left });
  // Dịch vụ trước giao đã nhận thì thành dịch vụ sau giao, có đồng hồ riêng.
  if (ship.service?.state === 'accepted') {
    ship.service.when = 'post';
    return true;
  }
  if (unlocked(st, 'service') && st.rng() < so(ctx, 'ServiceProfile', 'PostDeliveryRequestChance')) {
    ship.service = newService(ctx, st, 'post', order.key);
    if (ship.service) return true;
  }
  if (st.tutorial) {
    ship.timer = chuaDich(ctx) ? SO_TAM.tutorialTra + SO_TAM.tutorialHinh : SO_TAM.tutorialStay;
  } else {
    ship.timer = SO_TAM.lanhGiay;
  }
  return true;
}

// G20b: nghề hay thiếu món gì (thiet-ke-hang-ban.md mục 1). Chỉ đổi hình: món đã rút xong.
export const HAY_THIEU = {
  TA01: ['CGO-101', 'CGO-115', 'CGO-161'],
  'keo-xac': ['CGO-101', 'CGO-115', 'CGO-162'],
  'deo-bang': ['CGO-116', 'CGO-162', 'CGO-163', 'CGO-164'],
  'ca-nha': ['CGO-101', 'CGO-161', 'CGO-163'],
  'nhat-vun': ['CGO-115', 'CGO-116', 'CGO-164'],
};

function chonTau(t, st, key, { type }) {
  if (st.hong) return type === 'TA02' ? { type, nghe: 'keo-xac' } : { type }; // G83: hướng dẫn, bán tạm là Tikko mở đầu rồi tàu kéo xác
  const coTikko = t.docks.some((d) => d.ship?.type === 'TA01'); // mỗi lúc một TA01
  const mon = parseKey(key).productId;
  const hop = Object.keys(HAY_THIEU).filter((n) => HAY_THIEU[n].includes(mon)
    && !(n === 'TA01' && coTikko));
  if (!hop.length) return { type: coTikko ? 'TA02' : type };
  const n = st.rngNghe.pick(hop);
  return n === 'TA01' ? { type: 'TA01' } : { type: 'TA02', nghe: n };
}

function stepShips(ctx, st, dt) {
  const t = ctx.trade;
  while (st.times.length && st.times[0] <= t.time) {
    st.times.shift();
    if (t.queue.length >= so(ctx, 'DemandProfile', 'OuterQueueCapacity')) { t.stats.queueLeft += 1; continue; }
    const id = ++st.shipSeq;
    // Loại trong hàng chờ chỉ quyết ở hướng dẫn và bán tạm. Đủ ba dock thì chonTau chọn theo món lúc vào dock.
    t.queue.push({ id, type: st.tutorial ? SO_TAM.tutorialShip : id % 4 === 1 ? SO_TAM.tutorialShip : 'TA02', wait: 0 });
  }
  const dockTam = t.docks[SO_TAM.tempDock];
  const conGoi = t.time < so(ctx, 'TradeSession', 'LateOrderAcceptanceCutoff');
  if (conGoi && st.stage === 'tam' && !dockTam.ship && !t.queue.length && conSuat(t)) {
    const id = ++st.shipSeq;
    t.queue.push({ id, type: id === 1 ? SO_TAM.tutorialShip : 'TA02', wait: 0 }); // G83
  }
  for (const dock of t.docks) {
    if (conGoi && !dock.closed && !dock.ship && !dock.needsReset && t.queue.length) {
      const key = pickKey(t, st.rng);
      if (!key) break;
      bump(t.reserved, key);
      const tau = t.queue.shift();
      dock.ship = { id: tau.id, ...chonTau(t, st, key, tau), key, dock: dock.index, state: 'docking', timer: so(ctx, 'Ship', 'DockingDuration'), orderId: null, service: null };
    }
  }
  for (const ship of [...t.queue]) {
    ship.wait += dt;
    if (ship.wait < so(ctx, 'DemandProfile', 'OutsideQueueTimeout')) continue;
    t.queue.splice(t.queue.indexOf(ship), 1);
    t.stats.queueLeft += 1;
  }
  for (const dock of t.docks) {
    const ship = dock.ship;
    if (!ship) continue;
    if (ship.service?.wait > 0) ship.service.wait -= dt;
    if (ship.state === 'docking' && (ship.timer -= dt) <= 1e-9) placeOrder(ctx, st, ship);
    else if (ship.state === 'waiting') {
      const order = t.orders.find((o) => o.id === ship.orderId);
      order.patience -= dt;
      if (order.patience <= 1e-9) failOrder(ctx, st, order);
    } else if (ship.state === 'done' && !ship.service) {
      if ((ship.timer -= dt) <= 1e-9) leave(ctx, ship); // tàu hướng dẫn đậu thêm cho kịp đọc lời Tikko
    } else if (ship.state === 'done') {
      ship.service.patience -= dt;
      if (ship.service.patience <= 1e-9) {
        if (ship.service.state === 'accepted') t.stats.rp += so(ctx, 'Reputation', 'ServiceFailureRP');
        leave(ctx, ship);
      }
    } else if (ship.state === 'undocking' && (ship.timer -= dt) <= 1e-9) {
      dock.ship = null;
      // Khóa neo kẹt khi tàu rời (B9.4).
      if (unlocked(st, 'reset') && st.rng() < so(ctx, 'DockReset', 'DefaultResetChance')) { dock.needsReset = true; ctx.events.emit('trade:stuck', {}); }
    }
  }
}

// ---- Fabricator ----

// Che đơn theo thứ tự đặt (G25): hàng trên quầy, trên tay, đang chế, rồi ô cất, cuối cùng mới chế.
function stepFab(ctx, st, dt) {
  const t = ctx.trade;
  const fab = t.fab;
  const have = {};
  for (const item of [...t.counter, t.hand]) if (item) bump(have, item);
  if (fab.job) bump(have, fab.job.key);
  let next = null;
  for (const order of t.orders) {
    const { key } = order;
    if (have[key]) { bump(have, key, -1); continue; }
    const free = t.counter.findIndex((item, i) => item === null && fab.job?.slot !== i); // chỗ máy đã giữ thì chừa
    if (t.stash[key] && free >= 0) {
      bump(t.stash, key, -1);
      t.counter[free] = key;
      continue;
    }
    if (!next && fab.loaded[key]) next = key;
  }

  fab.blocked = [];
  if (!fab.job && next) {
    const slot = t.counter.indexOf(null);
    if (slot < 0) fab.blocked.push('quầy đầy');
    if (unlocked(st, 'machine') && t.waste + SO_TAM.wastePerProduct > so(ctx, 'Waste', 'WasteCapacity')) fab.blocked.push('khay chất thải đầy');
    if (!fab.blocked.length) {
      bump(fab.loaded, next, -1);
      const { productId } = parseKey(next);
      const seconds = Number(ctx.c1.TradeProduct.find((p) => p.TradeProductID === productId).ProductionDuration);
      fab.job = { key: next, progress: 0, seconds, slot };
    }
    if (fab.blocked.includes('quầy đầy')) t.stats.counterStop += dt;
    if (fab.blocked.includes('khay chất thải đầy')) t.stats.wasteStop += dt;
  }

  const hot = unlocked(st, 'machine');
  if (hot && t.overheated && t.heat <= so(ctx, 'Cooling', 'ResumeHeatThreshold')) t.overheated = false;
  const running = !!fab.job && !t.overheated;
  if (fab.job && t.overheated) { fab.blocked.push('quá nhiệt'); t.stats.heatStop += dt; }
  if (running) {
    const speed = hot && t.heat >= so(ctx, 'Cooling', 'HeatWarningThreshold') ? SO_TAM.heatSlowFactor : 1;
    fab.job.progress += (dt * speed) / fab.job.seconds;
    if (fab.job.progress >= 1 - 1e-9) {
      const free = t.counter[fab.job.slot] === null ? fab.job.slot : t.counter.indexOf(null);
      if (free >= 0) t.counter[free] = fab.job.key;
      else bump(t.stash, fab.job.key);
      if (hot) t.waste = Math.min(so(ctx, 'Waste', 'WasteCapacity'), t.waste + SO_TAM.wastePerProduct);
      fab.job = null;
    }
  }
  if (hot) {
    const rate = running ? so(ctx, 'Cooling', 'DefaultHeatGainPerActiveSecond') : -so(ctx, 'Cooling', 'PassiveCoolingRate');
    t.heat = Math.max(0, Math.min(so(ctx, 'Cooling', 'MaxHeat'), t.heat + rate * dt));
    if (t.heat >= so(ctx, 'Cooling', 'OverheatThreshold') - 1e-9) t.overheated = true;
  }
}

// ---- Người trong cảng ----

// Đẩy người ra khỏi khối chặn theo đường ngắn nhất, nên đi chéo vào cạnh thì trượt dọc cạnh. Nằm lọt trong khối thì ra phía lối đi.
export function tranhKhoi(p, r = SO_TAM.playerRadius) {
  let { u, v } = p;
  for (let lan = 0; lan < 2; lan++) for (const [cu, cv, hu, hv] of BO_CUC.chan) {
    const [du, dv] = [u - cu, v - cv];
    const [xa, ya] = [du - Math.max(-hu, Math.min(hu, du)), dv - Math.max(-hv, Math.min(hv, dv))];
    const d = Math.hypot(xa, ya);
    if (d >= r) continue;
    if (d > 1e-9) { u += (xa / d) * (r - d); v += (ya / d) * (r - d); } else u = cu + hu + r;
  }
  return { u, v };
}

function movePlayer(ctx, dt) {
  const me = ctx.trade.player;
  let { moveX = 0, moveZ = 0 } = ctx.input;
  const len = Math.hypot(moveX, moveZ);
  if (len > 1) { moveX /= len; moveZ /= len; }
  const speed = so(ctx, 'StationMovement', 'PortMoveSpeed') * (ctx.trade.hand ? so(ctx, 'StationMovement', 'CarrySpeedRatio') : 1);
  daBo(ctx, me, moveX * speed, moveZ * speed, dt);
  const at = toScreen(me.x + me.vx * dt, me.z + me.vz * dt);
  const clampTo = (value, half) => Math.max(-half + SO_TAM.playerRadius, Math.min(half - SO_TAM.playerRadius, value));
  const ra = tranhKhoi(at);
  const to = toWorld(clampTo(ra.u, BO_CUC.half.u), clampTo(ra.v, BO_CUC.half.v));
  // Chạm khối thì mất phần vận tốc bị chặn. Bị đẩy ra khỏi khối thì không tính thành đà.
  const that = { x: (to.x - me.x) / dt, z: (to.z - me.z) / dt };
  if (Math.hypot(that.x, that.z) <= Math.hypot(me.vx, me.vz) + 1e-6) Object.assign(me, { vx: that.x, vz: that.z });
  Object.assign(me, to);
  if (len > 1e-6) xoayBo(ctx, me, moveX, moveZ, dt);
}

const diemHo = (dock) => (dock.ship?.service?.kind === 'hull' && dock.ship.service.state === 'accepted'
  ? dock.ship.service.diem.flatMap((d, diem) => (d.xong ? [] : [{ kind: 'dock', i: dock.index, diem, ...viTriDiem(dock.index, d.lech) }])) : []);

// Chỗ gần nhất trong tầm với. Điểm hở nằm sát dock nên được xét trước dock.
function nearSpot(t) {
  const { layout, player } = t;
  const spots = [
    ...layout.counter.map((p, i) => ({ kind: 'counter', i, ...p })),
    { kind: 'stash', ...layout.stash }, { kind: 'cooling', ...layout.cooling }, { kind: 'waste', ...layout.waste },
    ...layout.docks.map((p, i) => ({ kind: 'dock', i, ...p })),
  ];
  const gan = (ds) => {
    let best = null;
    let bestD = SO_TAM.interactRange;
    for (const s of ds) {
      const d = Math.hypot(s.x - player.x, s.z - player.z);
      if (d <= bestD) { best = s; bestD = d; }
    }
    return best;
  };
  return gan(t.docks.flatMap(diemHo)) ?? gan(spots);
}

// Việc làm được tại chỗ: { type, i, text }. type 'take', 'put', 'stash', 'deliver', 'accept' là bấm, còn lại là giữ.
function actionAt(ctx, st, spot) {
  const t = ctx.trade;
  if (!spot) return null;
  if (spot.kind === 'counter') {
    if (!t.hand && t.counter[spot.i]) return { type: 'take', i: spot.i };
    if (t.hand && !t.counter[spot.i] && t.fab.job?.slot !== spot.i) return { type: 'put', i: spot.i };
    return null;
  }
  if (spot.kind === 'stash') return t.hand ? { type: 'stash' } : null;
  if (spot.kind === 'waste') return unlocked(st, 'machine') && t.waste > 0 ? { type: 'dispose' } : null;
  if (spot.kind === 'cooling') return unlocked(st, 'machine') && t.heat > 0 ? { type: 'cool' } : null;
  const dock = t.docks[spot.i];
  if (dock.needsReset) return { type: 'reset', i: spot.i };
  const ship = dock.ship;
  if (!ship) return null;
  const order = t.orders.find((o) => o.id === ship.orderId);
  if (order && t.hand === order.key) return { type: 'deliver', i: spot.i };
  if (ship.service?.state === 'offered') return { type: 'accept', i: spot.i };
  if (ship.service?.state === 'accepted') {
    const { kind } = ship.service;
    if (kind === 'hull') return spot.diem === undefined ? null : { type: 'service', i: spot.i, kind, diem: spot.diem };
    return { type: 'service', i: spot.i, kind };
  }
  return null;
}

const PHAI_GIU = ['dispose', 'cool', 'reset', 'service'];
const phaiGiu = (action) => PHAI_GIU.includes(action.type) && action.kind !== 'diag'; // chẩn đoán là bấm và chọn

function stepPlayer(ctx, st, dt) {
  const t = ctx.trade;
  movePlayer(ctx, dt);
  const held = !!ctx.input.interactHeld;
  const pressed = !!ctx.input.interact && !st.useLatch;
  if (!held && !ctx.input.interact) st.useLatch = false;
  let action = actionAt(ctx, st, nearSpot(t));

  const spot = nearSpot(t);
  if (ctx.input.decline && spot?.kind === 'dock') {
    const ship = t.docks[spot.i].ship;
    if (ship?.service?.state === 'offered') {
      if (ship.service.when === 'post') leave(ctx, ship);
      else ship.service = { ...ship.service, state: 'declined' };
      action = actionAt(ctx, st, spot);
    }
  }

  // Bước ra khỏi dock là đóng bảng chẩn đoán, dịch vụ vẫn còn đó.
  if (t.board !== null && (action?.kind !== 'diag' || action.i !== t.board)) t.board = null;
  if (t.board !== null && ctx.input.slot) { pick(ctx, ctx.input.slot); action = actionAt(ctx, st, nearSpot(t)); }

  // Việc phải giữ không đóng chốt: phím thật gửi interact ở bước đầu rồi mới tới interactHeld.
  if (pressed && action && !phaiGiu(action)) {
    if (action.type === 'take') { t.hand = t.counter[action.i]; t.counter[action.i] = null; ctx.events.emit('trade:take', {}); }
    else if (action.type === 'put') { t.counter[action.i] = t.hand; t.hand = null; }
    else if (action.type === 'stash') { bump(t.stash, t.hand); t.hand = null; }
    else if (action.type === 'deliver') deliver(ctx, st, action.i);
    else if (action.type === 'accept' || action.type === 'service') {
      const { service } = t.docks[action.i].ship;
      service.state = 'accepted';
      if (service.kind === 'diag') t.board = action.i;
    }
    st.useLatch = true; // nhả E rồi mới làm việc kế
  }

  const kind = held && !st.useLatch && action && phaiGiu(action) ? action.type : null;
  if (t.hold && (t.hold.type !== kind || t.hold.i !== action.i || t.hold.diem !== action.diem)) { // thả giữa chừng thì làm lại từ đầu
    const ship = t.docks[t.hold.i]?.ship;
    if (t.hold.type === 'service' && ship?.service?.kind === 'recharge' && ship.service.muc > 0) {
      if (action?.type !== 'service' || action.i !== t.hold.i) ship.service.muc = 0; // bước ra giữa chừng, không tính là thả sai
      else if (thaNap(ship.service, st.rngViec)) serviceDone(ctx, ship);
      else ctx.events.emit('trade:slip', {});
    }
    t.hold = null;
  }
  if (kind) work(ctx, st, action, dt);
  t.prompt = actionAt(ctx, st, nearSpot(t));
}

function pick(ctx, n) {
  const { ship } = ctx.trade.docks[ctx.trade.board];
  const dangNghi = ship.service.wait > 0;
  if (chonModule(ship.service, n)) serviceDone(ctx, ship);
  else if (!dangNghi) ctx.events.emit('trade:diag-wrong', {});
}

function work(ctx, st, action, dt) {
  const t = ctx.trade;
  if (action.type === 'cool') {
    t.heat = Math.max(0, t.heat - so(ctx, 'Cooling', 'ManualCoolingRate') * dt);
    t.stats.cooled = true;
    t.hold = { type: 'cool', progress: 1 - t.heat / so(ctx, 'Cooling', 'MaxHeat') };
    return;
  }
  const ship = action.type === 'service' ? t.docks[action.i].ship : null;
  if (action.kind === 'recharge') { // thanh dâng tới khi thả, thaNap mới xét trúng hay trượt
    const { service } = ship;
    if (service.wait <= 0) service.muc = Math.min(1, service.muc + SO_TAM.dichVu.napTocDo * dt);
    t.hold = { type: 'service', i: action.i, progress: service.muc };
    return;
  }
  const seconds = ship ? SO_TAM.dichVu.vaGiay : action.type === 'dispose' ? so(ctx, 'Waste', 'DisposalDuration') : so(ctx, 'DockReset', 'ResetInteractionDuration');
  t.hold ??= { type: action.type, i: action.i, diem: action.diem, progress: 0 };
  t.hold.progress += dt / seconds;
  if (t.hold.progress < 1 - 1e-9) return;
  if (ship) {
    ship.service.diem[action.diem].xong = true;
    if (ship.service.diem.every((d) => d.xong)) serviceDone(ctx, ship);
  } else if (action.type === 'dispose') { t.waste = Math.max(0, t.waste - SO_TAM.wasteRemoved); t.stats.disposed = true; }
  else { t.docks[action.i].needsReset = false; ctx.events.emit('trade:reset', {}); }
  t.hold = null;
  st.useLatch = true;
}

// ---- Đóng phiên ----

const over = (ctx, st) => {
  const t = ctx.trade;
  if (t.docks.some((d) => d.ship)) return false;
  const noMore = (st.stage !== 'tam' && !st.times.length && !t.queue.length) || t.time >= so(ctx, 'TradeSession', 'LateOrderAcceptanceCutoff');
  return noMore || !conSuat(t);
};

// Đơn chưa giao là thất bại, job đang chế tính là xong, thành phẩm về kho, nguyên liệu còn lại mất (B14).
function close(ctx, st) {
  const t = ctx.trade;
  for (const order of [...t.orders]) {
    dropOrder(t, order);
    t.stats.rp += so(ctx, 'Reputation', 'OrderFailureRP');
  }
  const leftover = { ...t.stash };
  for (const item of [...t.counter, t.hand, t.fab.job?.key]) if (item) bump(leftover, item);
  const lost = { ...t.fab.loaded };
  const { stats } = t;
  const causes = [['Máy dừng vì quá nhiệt', stats.heatStop], ['Máy dừng vì khay chất thải đầy', stats.wasteStop], ['Máy dừng vì quầy đầy', stats.counterStop]]
    .sort((a, b) => b[1] - a[1]);
  t.report = {
    goods: stats.goods, tips: stats.tips, services: stats.services, done: stats.done, taken: stats.taken, queueLeft: stats.queueLeft,
    lost, leftover, disposed: stats.disposed, cooled: stats.cooled, delivered: stats.delivered,
    cause: causes[0][1] >= 1 ? `${causes[0][0]} ${Math.round(causes[0][1])} giây` : null,
    ...(st.hong && { tam: true }), // báo cáo bỏ Dịch vụ và Uy tín, Tikko bán Oxy (G84, G86)
  };
  Object.assign(t, { state: 'report', counter: [null, null, null], stash: {}, hand: null, hold: null, prompt: null, board: null, orders: [], queue: [] });
  t.fab = { loaded: {}, job: null, blocked: [] };
  for (const dock of t.docks) {
    if (dock.ship?.state === 'docking') bump(t.reserved, dock.ship.key, -1);
    Object.assign(dock, { ship: null, needsReset: false });
  }
  ctx.events.emit('trade:end', { tally: stats.goods + stats.tips + stats.services, rp: st.hong ? 0 : stats.rp, sold: { ...t.sold }, leftover, report: t.report });
}

export function init(ctx) {
  const st = {};
  states.set(ctx, st);
  ctx.trade = null;
  ctx.events.on('trade:start', (data) => { if (ctx.game) start(ctx, st, data ?? {}); });
  // Giao diện bấm chuột vào module, hoặc đóng bảng: { pick: 1..6 } | { dong: true }
  ctx.events.on('trade:board', ({ pick: n, dong }) => {
    if (ctx.trade?.state !== 'open' || ctx.trade.board === null) return;
    if (dong) ctx.trade.board = null;
    else pick(ctx, n);
  });
}

export function step(ctx, dt) {
  if (!ctx.game) { ctx.trade = null; return; }
  const t = ctx.trade;
  if (t?.state !== 'open') return;
  const st = states.get(ctx);
  if (!(st.tutorial && chuaDich(ctx) && t.docks.some((d) => d.ship?.state === 'done'))) t.time += dt;
  if (t.time >= t.duration - 1e-9) { close(ctx, st); return; }
  stepPlayer(ctx, st, dt);
  stepShips(ctx, st, dt);
  stepFab(ctx, st, dt);
  if (over(ctx, st)) close(ctx, st);
  else if (t.gheVip) {
    if (t.time >= t.gheVip.den) delete t.gheVip;
  } else if (t.time >= st.lucGhe && !['accept', 'service'].includes(t.prompt?.type)) { // đang lo dịch vụ thì khách chờ: nút trên điện thoại chiếm chỗ của bong bóng
    st.lucGhe = undefined;
    gheVip(ctx);
  }
}
