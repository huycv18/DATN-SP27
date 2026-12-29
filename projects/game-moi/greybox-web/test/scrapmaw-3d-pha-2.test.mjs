// Scrapmaw 3D pha 2 (GD-169): động tác chạy theo mô phỏng trùm thật. Phép kiểm theo briefs/dot66-dong-tac-3d.md mục 25.
import { test, assert, docJson } from './khung.mjs';
import * as map from '../src/map/index.mjs';
import * as creature from '../src/creature/index.mjs';
import { createWorld } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { createDongTac2 } from '../src/trum-3d/dong-tac-2.mjs';
import { HUONG_CAM } from '../src/trum-3d/dong-tac.mjs';
import { RAD, goc, CHO_THAN } from '../src/trum-3d/so.mjs';
import { isFree } from '../src/creature/geometry.mjs';
import { daiTrongPhong } from '../src/render/tay.mjs';

const DT = 0.02;
const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const c1 = await napC1();
const PHONG = { minX: 40, maxX: 56, minZ: 0, maxZ: 12 };
const xa3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Đánh pha 2 giay giây. Người né khỏi vệt, đứng khắp phòng, lõi lộ thì bắn. moi(khung, r): gọi mỗi bước. */
async function danh(giay, hat, moi, { ban = true } = {}) {
  const setup = { init: (ctx) => { ctx.game = { where: 'trip', flags: {}, storage: { items: {} }, rooms: {} }; ctx.c1 = c1; } };
  const { ctx, step } = await createWorld(data, { modules: { params: setup, map, creature } });
  const nguoi = (x, z) => { ctx.player = { x: Math.max(40.6, Math.min(55.4, x)), z: Math.max(0.6, Math.min(11.4, z)), radius: 0.4, invulnerable: false }; };
  ctx.events.emit('scene:request', { to: 'cinder' });
  ctx.events.emit('door:open', { id: 'D2' });
  nguoi(41, 2); step({});
  for (const id of ['BS-1:NEO-N', 'BS-1:NEO-S', 'BS-1:NEO-E']) ctx.events.emit('creature:damage', { id, amount: 99, source: 'TOL-601' });
  for (let i = 0; i < 101; i++) step({});
  let s = hat; const ngau = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const d = createDongTac2();
  let [banLuc, dich, cham] = [0, [44, 3], null];
  ctx.events.on('boss:vach', (e) => { cham = e; });
  for (let i = 0; i < giay / DT; i++) {
    const than = ctx.creatures.find((c) => c.id === 'BS-1') ?? null;
    const at = than?.attack ?? null;
    const p = ctx.player;
    if (i % 60 === 0) dich = [41 + 14 * ngau(), 1 + 10 * ngau()];
    if (at?.shape === 'line') { // bước ngang khỏi vệt
      const g = at.dirDeg * RAD; const l = (p.z - ctx.boss.z) * Math.cos(g) - (p.x - ctx.boss.x) * Math.sin(g);
      if (Math.abs(l) < 3.2) { const k = l >= 0 ? 1 : -1; dich = [p.x - Math.sin(g) * k * 3, p.z + Math.cos(g) * k * 3]; }
    }
    const l = Math.hypot(dich[0] - p.x, dich[1] - p.z) || 1;
    const b = Math.min(l, 8 * DT);
    nguoi(p.x + ((dich[0] - p.x) / l) * b, p.z + ((dich[1] - p.z) / l) * b);
    if (ban && ctx.boss.exposed && ctx.boss.exposedTime < 4.4 && i * DT - banLuc > 0.8) { banLuc = i * DT; ctx.events.emit('creature:damage', { id: 'BS-1', amount: 3, source: 'TOL-601' }); }
    cham = null;
    step({});
    const c = ctx.creatures.find((o) => o.id === 'BS-1');
    const boss = ctx.boss;
    const D = (g) => daiTrongPhong(14, PHONG, boss.x, boss.z, g);
    if (boss.state === 'dead') break;
    const r = d.capNhat({ boss, don: c?.attack ?? null, faceDeg: c?.faceDeg ?? 0, mauThan: c?.hp ?? null, player: ctx.player, vach: cham, D, time: 10 + i * DT, dt: DT });
    moi({ i, t: i * DT, boss, don: c?.attack ?? null, cham, player: ctx.player, D }, r);
    if (boss.state === 'dead') break;
  }
}
const TEN = ['C1', 'C2', 'C3'];

test('Pha 2 chạy theo trận thật 4 phút: số hữu hạn, móng tựa không trượt, luôn đủ chỗ tựa, không khớp nào nhảy', async () => {
  const dem = { khung: 0, thieu: 0, don: {} };
  let xauNhat = 0; let khepLuc = -9; const thieu = {}; const nhayTo = {};
  for (const hat of [7, 99]) {
    let cu = null; let loLuc = -9; let rgLao = -9;
    await danh(120, hat, (k, r) => {
      dem.khung++;
      const ten = k.don ? `${k.don.name.slice(9)} ${k.don.phase}` : k.boss.exposed ? 'lộ' : 'rình';
      dem.don[ten] = (dem.don[ten] ?? 0) + 1;
      const so = [...r.dang.hang.flat(), ...r.dang.len.flat(), ...Object.values(r.dang.cang).flat(2), r.mat, r.ham, r.xoe, r.vo];
      assert.ok(so.every(Number.isFinite), `${ten} ${k.t.toFixed(2)}`);
      if (k.boss.exposed && !cu?.lo) loLuc = k.t;
      if (cu?.lo && !k.boss.exposed) khepLuc = k.t;
      if (k.don?.phase === 'active' && k.don.name.includes('charge')) rgLao = k.t;
      const canh = (q) => [k.boss.x + q[0], q[1], k.boss.z + q[2]];
      const nay = { hang: r.dang.hang.map(canh), chan: Object.fromEntries(TEN.map((t) => [t, { kieu: r.chan[t].kieu, p: canh(r.dang.cang[t][4]) }])), lo: k.boss.exposed, ten };
      const T = k.don?.phase === 'telegraph' ? k.don.t - k.don.telegraph : 9;
      if (cu) {
        for (const t of TEN) if (nay.chan[t].kieu === 'tua' && cu.chan[t].kieu === 'tua' && !(t === 'C1' && ten.startsWith('stab'))) { const tr = xa3(nay.chan[t].p, cu.chan[t].p); if (tr > xauNhat) xauNhat = tr; assert.ok(tr < 0.05, `${ten}, ${k.t.toFixed(2)}: ${t} trượt ${tr.toFixed(2)}`); }
        const nhay = Math.max(...nay.hang.map((q, j) => xa3(q, cu.hang[j]) * (j < 18 ? 0.6 : 1))); // đuôi quăng thì được đi nhanh hơn
        if (nhay > (nhayTo[ten]?.[0] ?? 0)) nhayTo[ten] = [nhay, k.t, T];
      }
      const ngoi = k.boss.exposed && k.t - loLuc > 0.42 ? 2 : 0;
      const tua = TEN.filter((t) => nay.chan[t].kieu === 'tua').length + ngoi;
      const mien = k.t - khepLuc < 0.4 || k.t - rgLao < 0.12 || (k.boss.exposed && k.t - loLuc < 0.5) || ten.startsWith('tail active') || (ten.startsWith('tail telegraph') && T > -0.1) || (ten.startsWith('tail recover') && k.don.t < 0.3);
      if (tua < 2 && !mien) { thieu[ten] = (thieu[ten] ?? 0) + 1; dem.thieu++; }
      cu = nay;
    });
  }
  console.log(`            ${dem.khung} khung, trượt nhiều nhất ${xauNhat.toFixed(3)} u, thiếu chỗ tựa ${dem.thieu} khung ${JSON.stringify(thieu)}`);
  console.log(`            ${Object.entries(nhayTo).map(([t, v]) => `${t} ${v[0].toFixed(2)}`).join(', ')}`);
  assert.ok(dem.thieu / dem.khung < 0.01, `thiếu chỗ tựa ${dem.thieu}/${dem.khung}: ${JSON.stringify(thieu)}`);
  for (const [t, v] of Object.entries(nhayTo)) assert.ok(v[0] < (t === 'lộ' ? 1.5 : 1.25), `${t}: vòng thân nhảy ${v[0].toFixed(2)} u ở ${v[1].toFixed(2)}`);
});

test('Húc: giây 0 trán sát vách. Ngồi lộ lõi: ngực lệch camera không quá 50 độ, vỏ mở hết, lõi nhịp nhanh dần', async () => {
  let so = 0; let vach = null; const khe = [];
  for (const hat of [3, 41]) {
    let luc = -9;
    await danh(100, hat, (k, r) => {
      if (k.cham) { luc = k.t; so++; vach = { ...k.cham, bx: k.boss.x, bz: k.boss.z }; }
      if (!k.boss.exposed) return;
      const h = k.t - luc;
      const g = k.boss.exposedTime;
      if (h > 0.05 && h < 0.07) {
        const m = r.dang.dau; // tâm miệng, vành lợi nhô thêm chừng 0,36 u
        const v = [vach.x - vach.bx, vach.z - vach.bz]; const l = Math.hypot(...v);
        const toi = ((vach.x - k.boss.x - m[0]) * v[0] + (vach.z - k.boss.z - m[2]) * v[1]) / l;
        khe.push(toi);
        assert.ok(toi > 0.3 && toi < 0.65, `miệng cách vách ${toi.toFixed(2)}`);
      }
      if (h > 0.4 && g > 0.5) {
        const lech = Math.abs(goc(r.huong - HUONG_CAM)) / RAD;
        assert.ok(lech <= 50, `ngực lệch camera ${lech.toFixed(0)}`);
        assert.ok(r.vo > 0.98 && r.mo > 0.95, `vỏ ${r.vo}, ngồi ${r.mo}`);
      }
    }, { ban: false });
  }
  assert.ok(so >= 4, `mới có ${so} cú húc`);
  console.log(`            ${so} cú húc, tâm miệng cách vách ${Math.min(...khe).toFixed(2)} tới ${Math.max(...khe).toFixed(2)} u`);
});

test('Cú hãm: đầu cách vách ít nhất 1 u lúc dừng. Đâm càng: tay hoặc đường nứt phủ hết vệt. Quét đuôi: đuôi, càng và đầu đi đủ vòng', async () => {
  let [ham, dam, quet] = [0, 0, 0];
  let cu = null; let o = null;
  await danh(200, 12, (k, r) => {
    const a = k.don;
    if (a?.name.startsWith('scrapmaw_charge') && a.name !== 'scrapmaw_charge_wall' && a.phase === 'recover' && cu?.phase === 'active') {
      ham++;
      const f = a.dirDeg * RAD; const m = r.dang.dau;
      const conLai = k.D(f) - (m[0] * Math.cos(f) + m[2] * Math.sin(f));
      assert.ok(conLai > 0.6, `đầu cách vách ${conLai.toFixed(2)}`);
    }
    if (a?.name === 'scrapmaw_stab' && a.phase === 'active' && a.t > 0.02 && a.t < 0.1) {
      dam++;
      assert.ok(r.vet && Math.abs(r.vet.den - Math.min(14, k.D(a.dirDeg * RAD))) < 0.05 && r.vet.tu <= 10.7 + 1e-6, JSON.stringify(r.vet));
      const M = r.dang.cang.C1[4]; const f = a.dirDeg * RAD;
      const [d, n] = [M[0] * Math.cos(f) + M[2] * Math.sin(f), M[2] * Math.cos(f) - M[0] * Math.sin(f)];
      assert.ok(Math.abs(d - r.vet.tu) < 0.6 && Math.abs(n) < 0.45, `móng ở ${d.toFixed(2)}, lệch ${n.toFixed(2)}, cần ${r.vet.tu.toFixed(2)}`);
    }
    if (a?.name === 'scrapmaw_tail') {
      const T = a.t + (a.phase === 'telegraph' ? 1 - a.telegraph : a.phase === 'active' ? 1 : 1.3);
      if (T > 0.9 && T < 1.2) {
        o ??= new Set();
        const xet = (q) => { const l = Math.hypot(q[0], q[2]); if (l > 2.4) for (let v = -12; v <= 12; v += 4) o.add(Math.floor((((Math.atan2(q[2], q[0]) / RAD + v) % 360) + 360) % 360 / 10)); };
        r.dang.hang.forEach(xet); xet(r.dang.cang.C1[4]); xet(r.dang.dau);
      } else if (o && T >= 1.2) { quet++; assert.ok(o.size >= 34, `${k.t.toFixed(2)}, ${a.phase} ${a.t.toFixed(2)}: phủ ${o.size}/36 múi`); o = null; }
    }
    cu = a && { phase: a.phase };
  });
  console.log(`            ${ham} cú hãm, ${dam} khung đâm, ${quet} cú quét`);
  assert.ok(ham >= 3 && dam >= 3 && quet >= 1);
});

test('Chết: húc hướng nào thì ngực rỗng cũng quay về camera, thân nằm trên sàn, xác đứng yên sau 1,5 giây', () => {
  const cam = [Math.cos(HUONG_CAM) * Math.SQRT1_2, Math.SQRT1_2, Math.sin(HUONG_CAM) * Math.SQRT1_2];
  const i = CHO_THAN.findIndex(([v]) => v > 0.76);
  for (let g = -180; g < 180; g += 30) {
    const d = createDongTac2();
    const b = { x: 44, z: 6, cracks: 3, core: { x: 48, z: 6 } };
    let r; let cu = null;
    for (let t = 0; t < 5; t += DT) {
      Object.assign(b, { exposed: t > 0.5 && t < 2.5, exposedTime: 5.5 - t, state: t < 2.5 ? 'p2' : 'dead' });
      r = d.capNhat({ boss: b, faceDeg: g, mauThan: 10, player: { x: 46, z: 4 }, D: () => 6, time: t, dt: DT });
      if (t > 4.3 && cu) assert.ok(Math.max(...r.dang.hang.map((q, j) => xa3(q, cu[j]))) < 0.01, 'xác còn động đậy');
      cu = r.dang.hang;
    }
    const L = r.dang.len[i];
    const lech = Math.acos(-(L[0] * cam[0] + L[1] * cam[1] + L[2] * cam[2])) / RAD;
    assert.ok(lech < 58, `hướng ${g}: ngực lệch mắt người chơi ${lech.toFixed(0)} độ`);
    assert.ok(r.dang.hang[i][1] < 1.5 && r.dang.dau[1] < 1.1, `ngực còn cao ${r.dang.hang[i][1].toFixed(1)}, miệng ${r.dang.dau[1].toFixed(1)}`);
    assert.ok(r.xac === 1 && r.dang.dau[1] >= 0.9, 'đầu lún sàn hoặc da chưa xỉn');
  }
});

test('Hạ Scrapmaw ở nhiều chỗ trong phòng: lõi rơi ra sàn, cách tâm xác 3,7 u, trong phòng và không dính trụ', async () => {
  for (const [x, z] of [42, 44, 46, 48, 50, 52, 54].flatMap((a) => [2, 4, 6, 8, 10].map((b) => [a, b])).filter(([a, b]) => Math.hypot(a - 48, b - 6) > 2.9)) {
    const setup = { init: (ctx) => { ctx.game = { where: 'trip', flags: {}, storage: { items: {} }, rooms: {} }; ctx.c1 = c1; } };
    const { ctx, step } = await createWorld(data, { modules: { params: setup, map, creature } });
    ctx.events.emit('scene:request', { to: 'cinder' });
    ctx.events.emit('door:open', { id: 'D2' });
    ctx.player = { x: 48, z: 3, radius: 0.4, invulnerable: true };
    step({});
    for (const id of ['BS-1:NEO-N', 'BS-1:NEO-S', 'BS-1:NEO-E']) ctx.events.emit('creature:damage', { id, amount: 99, source: 'TOL-601' });
    for (let i = 0; i < 101; i++) step({});
    Object.assign(ctx.creatures.find((c) => c.id === 'BS-1'), { x, z });
    ctx.events.emit('boss:cheat', { lam: 'ha' });
    const n = ctx.map.nodes.find((o) => o.id === 'BS-1:LOOT');
    const xac = ctx.boss.xac;
    assert.ok(Math.abs(Math.hypot(n.x - xac.x, n.z - xac.z) - 3.7) < 0.01, `chết ở ${x}, ${z}: lõi ở ${n.x.toFixed(1)}, ${n.z.toFixed(1)}`);
    const d = createDongTac2();
    let r;
    for (let t = 0; t < 4; t += DT) r = d.capNhat({ boss: t < 1 ? { ...ctx.boss, state: 'p2', cracks: 3 } : ctx.boss, faceDeg: 45, mauThan: 10, player: ctx.player, D: () => 6, time: t, dt: DT });
    for (const q of [...r.dang.hang, [...r.dang.dau, 1.1]]) assert.ok(x + q[0] - q[3] > 39.9 && x + q[0] + q[3] < 56.1 && z + q[2] - q[3] > -0.1 && z + q[2] + q[3] < 12.1, `chết ở ${x}, ${z}: xác chui vách ở ${(x + q[0]).toFixed(1)}, ${(z + q[2]).toFixed(1)}`);
    assert.ok(n.x > 40.5 && n.x < 55.5 && n.z > 0.5 && n.z < 11.5 && Math.hypot(n.x - 48, n.z - 6) > 1.7, `chết ở ${x}, ${z}: lõi dính trụ hay ra mép`);
    assert.ok(isFree(ctx.map, n.x, n.z, 0.4), `chết ở ${x}, ${z}: người không đứng được chỗ lõi`);
  }
});
