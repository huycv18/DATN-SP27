// ART-84 việc C: chụp từng hiệu ứng của VfxProfile.csv ngay trong cảnh game, mỗi ca một ảnh lúc rõ nhất, ghi kèm hieu-ung.csv.
//   node projects/game-moi/tools/chup-man/hieu-ung.mjs [tên ca hay nơi ...]     chạy từ gốc repo
// Mô phỏng đứng yên, đồng hồ vẽ do script cấp từng 1/60 giây, nên chụp đúng lúc cần. File game trên đĩa không đổi:
// chỉ lúc gửi cho trình duyệt mới thêm một dòng để cầm được bộ phát hiệu ứng (ctx.__vfx).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GB, GIUA, HONG, TRANG, moTrang } from './trang.mjs';

const RA = resolve('goi-unity/_tham-khao/HieuUng');
const chon = process.argv.slice(2);
const [RONG, CAO] = [800, 600];

// ---- Mã trong trang ----
const DO = `window.V = { gio: 0, dich: 0, khung: 0, moi: null, giu: [], t0: 0 };
(() => { const { ctx, renderer } = greybox; Object.defineProperty(ctx.debug, 'paused', { get: () => true, set() {} });
  V.cho = new Map((ctx.creatures ?? []).map((o) => [o.id, [o.x, o.z]]));
  V.gio = V.dich = ctx.tick / 50 + 5; const ve = renderer.draw; const vfx = ctx.__vfx; const veHat = vfx.ve;
  vfx.ve = (g, lop) => { if (lop === 'Under') for (const o of V.giu) vfx.giu(g, ...o, V.dt); return veHat(g, lop); };
  renderer.draw = (v) => { V.dt = V.gio < V.dich ? Math.min(1 / 60, V.dich - V.gio) : 0; V.gio += V.dt; V.khung++;
    if (V.dt) V.moi?.(V.gio - V.t0, V.dt);
    if (V.cam0) Object.assign(v.camera, V.cam0); // hàm chiếu của camera đọc chính nó, nên phải sửa tại chỗ
    return ve.call(renderer, { ...v, player: v.player && { ...v.player, ...ctx.player }, time: V.gio, dt: V.dt }); };
})();
Object.assign(V, {
  o2: Math.SQRT1_2, c: greybox.ctx,
  con(ma, xa = 2.4, them = {}) { const c = V.c; const dich = { x: c.player.x + xa * V.o2, z: c.player.z - xa * V.o2 }; const xaCu = (v) => { const g = V.cho.get(v.id); return !g || Math.hypot(g[0] - dich.x, g[1] - dich.z) > 6; }; // game nội suy từ chỗ cũ nếu gần, nên chỉ lấy con vốn ở xa
    const ds = c.creatures.filter((v) => !v.part && xaCu(v)); const o = ds.find((v) => v.speciesId === ma) ?? ds[0]; if (!o) throw new Error('không có ' + ma); o.speciesId = ma; for (const v of c.creatures) if (v !== o && !v.part && Math.hypot(v.x - c.player.x, v.z - c.player.z) < 14) v.x += 60;
    Object.assign(o, { x: c.player.x + xa * V.o2, z: c.player.z - xa * V.o2, state: 'drift', stasisTime: 0, attack: null, hp: o.maxHp, ...them }); return o; },
  cam(ma, bac = 1) { const g = V.c.gear; g.slots[1] = ma; g.active = 1; V.c.game.equipment[ma] = bac; },
  mat(x = V.o2, z = -V.o2) { Object.assign(V.c.player, { faceX: x, faceZ: z, vx: 0, vz: 0, hold: null, dashing: false, mode: 'flying', aiming: false }); Object.assign(V.c.input, { moveX: 0, moveZ: 0, brake: false }); },
  // Khoảng trống: quanh người 5 u không vật cản, không điểm khai thác, để mái không che con vật.
  async trong() { const { blocked } = await import('${GB}/gear/geometry.mjs'); const m = V.c.map; for (const n of m.nodes) for (const r of [5, 7, 9]) for (let i = 0; i < 12; i++) { const [x, z] = [n.x + Math.cos(i * Math.PI / 6) * r, n.z + Math.sin(i * Math.PI / 6) * r]; if (Array.from({ length: 24 }, (_, k) => k * Math.PI / 12).every((a) => !blocked(m, x, z, Math.cos(a), Math.sin(a), 5) && !blocked(m, x + Math.cos(a) * 5, z + Math.sin(a) * 5, -Math.cos(a), -Math.sin(a), 5)) && m.nodes.every((o) => Math.hypot(o.x - x, o.z - z) > 3)) return { x, z }; } throw new Error('không có khoảng trống'); },
  /** Camera nhìn vào giữa người và vật. */
  ngam(o) { const q = V.c.player; V.cam0 = o ? { x: (q.x + o.x) / 2, z: (q.z + o.z) / 2 } : { x: q.x + q.faceX, z: q.z + q.faceZ }; },
  sach() { V.moi = null; V.giu = []; V.mat(); if (V.goc) T.toi(V.goc.x, V.goc.z); V.nhin = null; const c = V.c; Object.assign(c.gear, { notice: null, beam: { state: 'idle', targetId: null, progress: 0, grace: 0, graceMax: 0 }, mining: { nodeId: null }, feedback: [] }); c.player.oxygen = c.player.oxygenMax * 0.8; for (const o of c.creatures ?? []) { o.attack = null; if (!o.part && Math.hypot(o.x - c.player.x, o.z - c.player.z) < 14) o.x += 60; } }, // con vật của ca trước không lẫn vào ảnh ca sau
  ban(id, hitId, x = V.o2, z = -V.o2) { V.c.events.emit('gear:shot', { id, dirX: x, dirZ: z, hitId }); },
  bao(kind, o) { V.c.gear.tick += 1; V.c.gear.feedback = [{ kind, id: o.id, x: o.x, z: o.z, tick: V.c.gear.tick, by: 'stasis', star: 3, kg: 1, speciesId: o.speciesId }]; },
  p(dx = 0, h = 0.7) { const q = V.c.player; return { x: q.x + dx * V.o2, z: q.z - dx * V.o2, h }; },
  // Chỗ bắn trúng đúng chất: thử các điểm khai thác và tám hướng, lấy chỗ đạn dừng cách 2 tới 3,4 u.
  async banTrung(ket) { const { choTrung } = await import('${GB}/render/dung-cu.mjs'); const c = V.c; const cu = { x: c.player.x, z: c.player.z };
    for (const n of [...c.map.nodes, ...c.map.solids]) for (let r = 1.6; r < 9; r += 1.3) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; Object.assign(c.player, { x: n.x + Math.cos(a) * r, z: n.z + Math.sin(a) * r });
      if ([0, 1, 2, 3, 4, 5].some((k) => { const t = choTrung(c, { id: 'TOL-603', dirX: Math.cos(k), dirZ: Math.sin(k) }); return Math.hypot(t.x - c.player.x, t.z - c.player.z) < 1.2; })) continue;
      for (const [x, z] of [[V.o2, -V.o2], [1, 0], [0, -1], [-V.o2, V.o2], [0, 1], [-1, 0]]) { const t = choTrung(c, { id: 'TOL-603', dirX: x, dirZ: z }); const xa = Math.hypot(t.x - c.player.x, t.z - c.player.z); if (t.ket === ket && xa > 2 && xa < 3.4) { T.toi(c.player.x, c.player.z); V.huong = [x, z]; return [c.player.x, c.player.z]; } } }
    Object.assign(c.player, cu); throw new Error('không tìm được chỗ bắn trúng ' + ket); },
});1`;

// ---- Các ca ---- [mã ca, dòng VfxProfile, chỗ chụp, giây các khung, chuẩn bị, lúc bắt đầu]   chuẩn bị chạy trước, hình đứng yên rồi mới tính giờ
const BAY = 'Vành đai ngoài, khu Gần';
const C6 = 'Station Cinder, C6';
const BAN = [0.02, 0.09, 0.16, 0.28]; // trúng Driftlife thì hình khựng 0,05 giây đầu
const ca = (ten, dong, cho, giay, truoc, luc, tuy = {}) => ({ ten, dong, cho, giay, truoc, luc, ...tuy });
const ban = (id, ket) => (ket === 'Flesh' ? [`V.cam('${id}');window.o=V.con('DL-G01',2.6)`, `V.ban('${id}',o.id)`]
  : ket === 'Miss' ? [`V.cam('${id}');for(const v of V.c.creatures)v.x+=60`, `V.ban('${id}')`] : [`await V.banTrung('${ket}');V.cam('${id}');V.mat(...V.huong)`, `V.ban('${id}',undefined,...V.huong)`]);
const tia = (lam) => `V.moi=(t)=>{V.c.gear.beam={state:'holding',targetId:o.id,progress:0,grace:1,graceMax:1,...(${lam})(t)}}`;
const khoan = (ma, loai) => ca(`khoan-${ma}`, { 'TOL-604': /^drill_/, 'TOL-605': /^thermal_/, 'TOL-606': /^salvage_/ }[ma], BAY, [0.05, 0.4, 1.05, 1.52],
  `window.n=V.c.map.nodes.find((v)=>v.kind==='Node'&&!v.done&&v.contentId==='${loai}');if(!n)throw new Error('map không có ${loai}');await T.canh(n,1.9);V.cam('${ma}');const L=Math.hypot(n.x-V.c.player.x,n.z-V.c.player.z);V.mat((n.x-V.c.player.x)/L,(n.z-V.c.player.z)/L);n.maxDurability=90;n.durability=90`,
  "V.c.gear.mining={nodeId:n.id};V.c.player.aiming=true;V.nac=0;V.moi=(t)=>{const k=Math.floor(t/.5);if(k>V.nac){V.nac=k;n.durability=Math.max(5,90-k*28);V.c.events.emit('node:damage',{nodeId:n.id,amount:0})}}", { sau: 'n.durability=n.maxDurability' });
// Đòn của sinh vật: báo đòn 0,6 giây, ra đòn 0,3 giây, rồi hồi.
const don = (ten, dong, loai, dang) => ca(`don-${ten}`, dong, BAY, [0.12, 0.5, 0.68, 0.98], `window.o=V.con('${loai}',2.8)`,
  `const at={dirDeg:135,x:o.x,z:o.z,...${dang}};V.moi=(t)=>{const p=t<.6?'telegraph':t<.9?'active':'recover';const T0=V.c.c1.AttackPattern.find((r)=>r.AttackPatternID===at.name)?.TelegraphDuration||1;o.state='attack';o.attack={...at,phase:p,t:p==='telegraph'?t/.6*T0:p==='active'?t-.6:t-.9}}`);
const phat = (ten, dong, cho, giay, truoc, luc, tuy) => ca(ten, dong, cho, giay, truoc, luc, { goi: 'Gọi thẳng mã hiệu ứng', ...tuy });
const LOI = "const q=V.c.boss;window.a=q.anchors[0];window.b={x:q.x+.3,z:q.z-.3,h:.4};window.s={x:q.x,z:q.z,h:.1};window.neo={x:a.x,z:a.z,h:.9};";
const dungTai = (x, z) => `T.toi(${x},${z})`;
const truocLoi = `${LOI}${dungTai('b.x-2.6', 'b.z-2.2')};V.nhin=b;V.mat(V.o2,V.o2)`;
const truocNeo = `${LOI}${dungTai('a.x-1.8', 'a.z+(a.z>6?-2:2)')};V.nhin=a`;
const tu = '{...V.p(0),h:.7}';

const NOI = {
  bay: { luu: { ...GIUA, equipment: { ...GIUA.equipment } }, vao: `await T.bay(${JSON.stringify(GIUA)});await new Promise((r)=>setTimeout(r,1500));const n=V0();T.toi(n.x,n.z)`, ca: [
    ...[['Flesh', /^rifle_(gather|flash|ring|bullet|vent|flesh_.*)$|^hold_struck$/], ['Metal', /^rifle_metal_/], ['Rock', /^rifle_rock_/], ['Miss', /^rifle_bullet_miss$/]].map(([k, d]) => ca(`rifle-${k}`, d, BAY, BAN, ...ban('TOL-603', k))),
    ca('het-dan', /^dry_/, BAY, [0.03, 0.1, 0.25], "V.cam('TOL-603')", "V.c.gear.notice='hết đạn'"),
    ca('tether-Flesh', /^tether_(gather|throw|sting)$/, BAY, [0.02, 0.07, 0.14, 0.22], ...ban('TOL-601', 'Flesh')),
    ca('tether-Miss', /^tether_throw_miss$/, BAY, [0.04, 0.1, 0.18], ...ban('TOL-601', 'Miss')),
    ca('tether-giu', /^tether_(hold|drain)$/, BAY, [0.1, 0.7, 1.4], "V.cam('TOL-601');window.o=V.con('DL-G01',2.6);o.state='held'", tia('(t)=>({progress:Math.min(.95,t/1.5)})')),
    ca('tether-sap-tuot', /^tether_slip$/, BAY, [0.1, 0.4, 0.8], "V.cam('TOL-601');window.o=V.con('DL-G01',2.6);o.state='held'", tia("(t)=>({state:'slipping',progress:.5,grace:Math.max(.05,1-t)})")),
    ca('tether-bat-duoc', /^tether_caught/, BAY, [0.03, 0.12, 0.22, 0.3], "V.cam('TOL-601');window.o=V.con('DL-G01',2.6);o.state='held';V.c.gear.beam={state:'holding',targetId:o.id,progress:.95,grace:1,graceMax:1}", "V.c.gear.beam={state:'idle'};V.bao('captured',o);o.x+=60"),
    ca('tether-thoat', /^tether_snap/, BAY, [0.03, 0.12, 0.26], "V.cam('TOL-601');window.o=V.con('DL-G01',2.6);o.state='held';V.c.gear.beam={state:'slipping',targetId:o.id,progress:.6,grace:.1,graceMax:1}", "V.c.gear.beam={state:'idle'};V.bao('escaped',o);o.state='flee'"),
    ca('bat-tay', /^hand_caught$/, BAY, [0.03, 0.12, 0.22], "window.o=V.con('DL-G01',1.3)", "V.bao('captured',o);o.x+=60"),
    ca('stasis-Flesh', /^stasis_(vent_left|vent_right|puff|dart|prick|hex|motes|break)$/, BAY, [0.05, 0.3, 1.2, 1.68], ...((x) => [x[0], `${x[1]};V.moi=(t)=>{const con=1.6-t;Object.assign(o,con>0?{state:'stasis',stasisTime:con}:{state:'drift',stasisTime:0})}`])(ban('TOL-602', 'Flesh'))),
    ca('stasis-Miss', /^stasis_dart_miss$/, BAY, [0.04, 0.1, 0.2], ...ban('TOL-602', 'Miss')),
    ca('khong-tac-dung', /^immune_/, BAY, [0.03, 0.1, 0.2], "V.cam('TOL-602');window.o=V.con('DL-G01',2.6)", "V.bao('immune',o)"),
    khoan('TOL-604', 'SLV-102'), khoan('TOL-605', 'SLV-103'), khoan('TOL-606', 'SLV-105'),
    ca('khi-day', /^thrust_jet$/, BAY, [0.06, 0.4, 0.9], '', "V.moi=()=>{Object.assign(V.c.input,{moveX:V.o2,moveZ:-V.o2});Object.assign(V.c.player,{vx:5.5*V.o2,vz:-5.5*V.o2,mode:'flying'})}"),
    ca('phanh', /^thrust_brake$/, BAY, [0.08, 0.25, 0.5], '', "V.moi=(t)=>{const v=Math.max(1,6-t*9);V.c.input.brake=true;Object.assign(V.c.player,{vx:v*V.o2,vz:-v*V.o2,mode:'braking'})}"),
    ca('dash', /^dash_/, BAY, [0.03, 0.12, 0.28], '', "V.c.events.emit('player:dash',{});const q={x:V.c.player.x,z:V.c.player.z};V.moi=(t)=>{const d=Math.min(1,t/.2)*2.6;Object.assign(V.c.player,{x:q.x+d*V.o2,z:q.z-d*V.o2,vx:12*V.o2,vz:-12*V.o2,dashing:t<.2,mode:t<.2?'dashing':'flying'})}"),
    ca('trung-don', /^(hit_|leak_jet$)/, BAY, [0.04, 0.14, 0.5, 1], '', "V.c.player.invulnerable=false;V.c.events.emit('creature:hit',{oxyLoss:20,pushX:-V.o2,pushZ:V.o2})"),
    ca('oxy-25', /^breath_(fog_critical|critical|vent)$/, BAY, [0.1, 0.35, 0.6], 'V.mat(-V.o2,-V.o2)', 'V.c.player.oxygen=V.c.player.oxygenMax*.24'),
    ca('oxy-10', /^breath_(fog_emergency|emergency)$/, BAY, [0.1, 0.35, 0.6], 'V.mat(-V.o2,-V.o2)', 'V.c.player.oxygen=V.c.player.oxygenMax*.08'),
    ca('nhat-do', /^pickup_/, BAY, [0.08, 0.25, 0.42, 0.52], '', "const n={id:'thu-nhat',kind:'Loose',x:V.p(1.8).x,z:V.p(1.8).z,loot:[{itemId:'RES-101',qty:1}],done:true};V.c.map.nodes.push(n);for(const f of [1])V.c.events.emit('node:done',{nodeId:n.id});V.c.map.nodes.pop()"),
    phat('tha-do', /^drop_puff$/, BAY, [0.05, 0.18, 0.33], '', `V.c.__vfx.phat('item:drop',null,null,${tu},V.p(1.1,.3))`),
    ca('nap-oxy', /^oxy_feed$/, BAY, [0.15, 0.5, 1], '', "V.moi=(t)=>{V.c.player.hold={type:'bottle',progress:Math.min(1,t/1.2)}}"),
    ca('nhan-oxy', /^oxy_gain$/, BAY, [0.05, 0.25, 0.55], '', "V.c.events.emit('oxygen:restore',{amount:0.01,source:'bottle'})"),
    don('Line', /^(mark_narrow|charge_narrow|lunge_.*|recover_puff)$/, 'DL-G04', "{shape:'line',range:3.4,radius:.5,coneDeg:0,name:'thu'}"),
    don('ConeShort', /^slash_narrow$/, 'DL-G05', "{shape:'cone',range:2.4,radius:.5,coneDeg:90,name:'thu'}"),
    don('Circle', /^(mark_area|charge_area|charge_bolt|discharge_.*)$/, 'DL-G05', "{shape:'circle',range:2.6,radius:.5,name:'thu'}"),
    don('Cone', /^slash_area$/, 'DL-G05', "{shape:'cone',range:3.4,radius:.5,coneDeg:100,name:'thu'}"),
    ca('bi-thuong', /^(wound_|bleed_)/, BAY, [0.06, 0.3, 0.7], "window.o=V.con('DL-G02',2)", 'o.hp=o.maxHp*.25', { sau: 'o.hp=o.maxHp' }),
    ca('dam-vat-can', /^bump_/, BAY, [0.05, 0.2, 0.45], "window.o=V.con('DL-G04',2)", "V.c.events.emit('creature:bump',{...o,dirX:-V.o2,dirZ:V.o2})"),
    ca('chet', /^died_/, BAY, [0.08, 0.3, 0.65], "window.o=V.con('DL-G02',2)", "const q={...o};o.x+=60;V.c.__song=q;V.c.__vfx.phat('creature:died',q.speciesId,null,{x:q.x,z:q.z,h:.5})", { goi: 'Gọi thẳng mã hiệu ứng' }),
    phat('lap-lanh', /^node_glint$/, BAY, [0.06, 0.17, 0.29], "window.n=V.c.map.nodes.find((v)=>v.kind==='Node'&&v.contentId==='SLV-102');await T.canh(n,1.9)", "V.c.__vfx.phat('node:glint',null,null,{x:n.x+.1,z:n.z-.1,h:.6})"),
    phat('beacon-do-song', /^beacon_ping/, BAY, [0.15, 0.5, 0.95], 'window.n=V.c.map.beacons[0];await T.canh(n,2.2);V.nhin=n', "V.c.__vfx.phat('beacon:ping',null,null,{x:n.x,z:n.z,h:.05})"),
    ca('beacon-thay', /^beacon_found/, BAY, [0.08, 0.3, 0.55], 'window.n=V.c.map.beacons[0];await T.canh(n,2.2);V.nhin=n', "V.c.events.emit('beacon:found',{beaconId:n.id})"),
    ca('goi-ve', /^recall_hold$/, BAY, [0.1, 0.6, 1.2], 'window.n=V.c.map.beacons[0];await T.canh(n,2.2);V.nhin=n', "V.moi=(t)=>{V.c.player.hold={type:'recall',targetId:n.id,progress:Math.min(1,t/1.4)}}"),
    ca('goi-ve-bo-do', /^recall_cancel$/, BAY, [0.05, 0.2, 0.38], 'window.n=V.c.map.beacons[0];await T.canh(n,2.2);V.nhin=n', "V.c.events.emit('recall:cancel',{beaconId:n.id})"),
    phat('cua-khi-xi', /^airlock_/, 'Bến kéo của Station Ember', [0.1, 0.35, 0.8], 'T.toi(V.c.map.spawn.x,V.c.map.spawn.z);V.mat(V.o2,V.o2)', "for(const b of [-1,1]){const q=V.c.player,[nx,nz]=[-q.faceZ*b,q.faceX*b];V.c.__vfx.phat('airlock:vent',null,null,{x:q.x+nx*2,z:q.z+nz*2,h:.3},{x:q.x+nx*3,z:q.z+nz*3,h:.3},{dam:.6})}"),
  ] },
  cinder: { vao: `await T.bay(${JSON.stringify(GIUA)});V.c.events.emit('scene:request',{to:'cinder'});await new Promise((r)=>setTimeout(r,1500));const z=V.c.data.CinderScene.Zones.find((v)=>v.ZoneID==='C6');T.toi(...z.Probe)`, ca: [
    ca('cam-nguon', /^power_touch$/, 'Station Cinder, C2, cửa D1', [0.1, 0.5, 1], "window.d=V.c.map.doors.find((v)=>v.id==='D1');T.toi(d.socket.x,d.socket.z-1.6);V.mat(0,1);V.nhin=d.socket", "V.moi=(t)=>{V.c.player.hold={type:'socket',targetId:'D1',progress:Math.min(1,t)}}"),
    ca('mo-cua-nguon', /^power_(?!touch)/, 'Station Cinder, C2, cửa D1', [0.1, 0.4, 0.75, 1.15], "window.d=V.c.map.doors.find((v)=>v.id==='D1');T.toi((d.socket.x+d.x)/2,d.z-2);V.mat(0,1);V.nhin=d", "V.c.events.emit('door:open',{id:'D1',by:'socket'})"),
    phat('den-chap', /^lamp_spark$/, 'Station Cinder, C2', [0.08, 0.25, 0.48], "const z=V.c.data.CinderScene.Zones.find((v)=>v.ZoneID==='C2');T.toi(...z.Probe)", "V.c.events.emit('light:spark',{...V.p(1.2,1.9)})", { goi: '' }),
    phat('boss-neo-trung', /^boss_hurt_anchor$/, C6, [0.05, 0.2, 0.38], truocNeo, `V.c.__vfx.phat('boss:hurt','BS-1','Anchor',{...neo,x:V.c.player.x,z:V.c.player.z},neo)`),
    phat('boss-neo-nut', /^boss_crack_/, C6, [0.06, 0.25, 0.48], truocNeo, "V.c.__vfx.phat('boss:crack','BS-1','Anchor',{...neo,x:V.c.player.x,z:V.c.player.z},neo)"),
    phat('boss-neo-vo', /^(boss_break_|boss_recoil$|hold_break$)/, C6, [0.12, 0.35, 0.7, 1.05], `${truocNeo}`, "V.c.__vfx.phat('boss:break','BS-1','Anchor',{...neo,x:V.c.player.x,z:V.c.player.z},neo);V.c.__vfx.phat('boss:recoil','BS-1',null,s)"),
    phat('boss-neo-hoi', /^boss_regrow$/, C6, [0.1, 0.45, 0.8], truocNeo, "V.c.__vfx.phat('boss:regrow','BS-1','Anchor',neo)"),
    phat('boss-chan-dan', /^boss_deflect_/, C6, [0.04, 0.12, 0.24], truocLoi, "V.c.__vfx.phat('boss:deflect','BS-1','Core',{...b,x:V.c.player.x,z:V.c.player.z},b)"),
    phat('boss-doi-pha', /^(boss_roar.*|phase_.*|shake_phase)$/, C6, [0.1, 0.4, 0.8, 1.3], truocLoi, "V.giu=[['boss:roar','BS-1',null,s,s]];V.c.__vfx.phat('boss:phase','BS-1','Roar',s)"),
    phat('boss-lo-loi', /^(boss_open_|boss_exposed$|boss_beat$)/, C6, [0.08, 0.3, 0.75, 1.15], truocLoi, "V.c.__vfx.phat('boss:open','BS-1',null,b);V.giu=[['boss:exposed','BS-1',null,b,b]];V.nac=0;V.moi=(t)=>{const k=Math.floor(t);if(k>V.nac){V.nac=k;V.c.__vfx.phat('boss:beat','BS-1',null,b)}}"),
    phat('boss-loi-trung', /^boss_hurt_(core|ring)$/, C6, [0.04, 0.14, 0.38], truocLoi, "V.c.__vfx.phat('boss:hurt','BS-1','Core',{...b,x:V.c.player.x,z:V.c.player.z},b)"),
    phat('boss-khep-vo', /^boss_close_puff$/, C6, [0.06, 0.2, 0.38], truocLoi, "V.c.__vfx.phat('boss:close','BS-1',null,b)"),
    phat('boss-chet', /^(boss_death_|hold_death$)/, C6, [0.12, 0.35, 0.8, 1.3], truocLoi, "V.c.__vfx.phat('boss:death','BS-1','Core',{...b,x:V.c.player.x,z:V.c.player.z},b)"),
  ] },
  tram: { vao: `await T.g(${JSON.stringify({ ...HONG, milestones: { 'C1.1': 1, 'C1.4': 2 } })});await new Promise((r)=>setTimeout(r,500));await T.dung('KH05');V.c.tram.phong='KH05'`, ca: [
    ca('sua-phong', /^(machine_|room_)/, 'Station Ember, Xưởng', [0.12, 0.5, 0.9, 1.3], "await T.dung('KH05');V.c.tram.phong='KH05';V.c.tram.prompt=null", 'V.c.game.rooms.KH05=true', { cho: 'Station Ember, Xưởng' }),
  ] },
  cang: { vao: `await T.g(${JSON.stringify({ ...GIUA, phase: 'evening' })});const G=await import('${GB}/game/index.mjs');const {products,planMenu}=await import('${GB}/trade/menu.mjs');const menu=[];for(const p of products(V.c)){const thu=[...menu,{key:p.key,qty:2}];if(menu.length<3&&planMenu(V.c,thu).ok)menu.push({key:p.key,qty:2});}const r=G.moPhien(V.c,menu);if(!r.ok)throw new Error(r.lyDo);let n=0;while(!V.c.trade.docks.some((d)=>d.ship?.state==='docking')&&n++<4000)greybox.world.step({});window.k=V.c.trade.docks.findIndex((d)=>d.ship);const L=V.c.trade.layout.docks[k];Object.assign(V.c.trade.player,{x:L.x*.7,z:L.z*.7});`, ca: [
    ca('tau-ham', /^ship_retro$/, 'Station Ember, Cảng', [0.2, 0.6, 1], '', 'V.t1=V.c.trade.time;V.moi=(t)=>{V.c.trade.time=V.t1+t}', { ngam: '{x:V.c.trade.layout.docks[k].x+[0,1,0][k]*1.5,z:V.c.trade.layout.docks[k].z+[1,0,-1][k]*1.5}' }),
    ca('tau-cap', /^ship_(clamp|settle_.*)$/, 'Station Ember, Cảng', [0.05, 0.25, 0.6], '', "V.c.trade.docks[k].ship.state='waiting'", { ngam: '{x:V.c.trade.layout.docks[k].x+[0,1,0][k]*1.5,z:V.c.trade.layout.docks[k].z+[1,0,-1][k]*1.5}' }),
    ca('tau-roi', /^ship_leave$/, 'Station Ember, Cảng', [0.08, 0.3, 0.6], '', "Object.assign(V.c.trade.docks[k].ship,{state:'undocking',timer:1.5})", { ngam: '{x:V.c.trade.layout.docks[k].x+[0,1,0][k]*1.5,z:V.c.trade.layout.docks[k].z+[1,0,-1][k]*1.5}' }),
  ] },
};
// Không chụp được: không phải hình.
const BO = { shake_heavy: 'Rung màn, một ảnh tĩnh không thấy. Số ở VfxProfile.csv, cột Size là biên độ theo u', shake_phase: 'Rung màn, một ảnh tĩnh không thấy. Bụi và sóng cùng lúc xem ở boss-doi-pha',
  hold_struck: 'Khựng hình 0,05 giây, một ảnh tĩnh không thấy. Xem cú trúng ở rifle-Flesh', hold_break: 'Khựng hình 0,084 giây, một ảnh tĩnh không thấy. Xem ở boss-neo-vo', hold_death: 'Khựng hình 0,1 giây, một ảnh tĩnh không thấy. Xem ở boss-chet' };

// Giây chụp của mỗi ca: lúc hiệu ứng rõ nhất. Hai, ba mốc khi các pha khác hẳn nhau (báo đòn rồi ra đòn).
const HONG_CA = {}; // ca chụp hỏng hai lần: lý do
const RO = {
  'rifle-Flesh': [0.02], 'rifle-Metal': [0.12], 'rifle-Rock': [0.16], 'rifle-Miss': [0.04], 'het-dan': [0.06], 'tether-Flesh': [0.05], 'tether-Miss': [0.1], 'tether-giu': [0.7], 'tether-sap-tuot': [0.4], 'tether-bat-duoc': [0.12],
  'tether-thoat': [0.12], 'bat-tay': [0.12], 'stasis-Flesh': [0.05, 0.6, 1.68], 'stasis-Miss': [0.08], 'khong-tac-dung': [0.07], 'khoan-TOL-604': [1.05], 'khoan-TOL-605': [1.05], 'khoan-TOL-606': [1.05], 'khi-day': [0.5], 'phanh': [0.25],
  'dash': [0.12], 'trung-don': [0.16], 'oxy-25': [0.35], 'oxy-10': [0.35], 'nhat-do': [0.25, 0.48], 'tha-do': [0.15], 'nap-oxy': [0.6], 'nhan-oxy': [0.25], 'don-Line': [0.5, 0.75], 'don-ConeShort': [0.5, 0.72], 'don-Circle': [0.5, 0.68], 'don-Cone': [0.5, 0.72],
  'bi-thuong': [0.2], 'dam-vat-can': [0.15], 'chet': [0.2], 'lap-lanh': [0.17], 'beacon-do-song': [0.5], 'beacon-thay': [0.25], 'goi-ve': [0.6], 'goi-ve-bo-do': [0.15], 'cua-khi-xi': [0.35], 'cam-nguon': [0.5], 'mo-cua-nguon': [0.2, 0.6, 1.05], 'den-chap': [0.1],
  'boss-neo-trung': [0.15], 'boss-neo-nut': [0.2], 'boss-neo-vo': [0.35], 'boss-neo-hoi': [0.45], 'boss-chan-dan': [0.1], 'boss-doi-pha': [0.5], 'boss-lo-loi': [0.15], 'boss-loi-trung': [0.12], 'boss-khep-vo': [0.2], 'boss-chet': [0.35],
  'sua-phong': [0.6], 'tau-ham': [0.6], 'tau-cap': [0.2], 'tau-roi': [0.35],
};
for (const n of Object.values(NOI)) for (const c of n.ca) { c.giay = RO[c.ten]; if (!c.giay) throw new Error(`ca ${c.ten} chưa có mốc giây`); }

const dongBang = readFileSync('projects/game-moi/config/chuong-1/VfxProfile.csv', 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).slice(1).filter(Boolean).map((l) => l.split(',')).map(([id, event]) => ({ id, event }));
for (const n of Object.values(NOI)) for (const c of n.ca) {
  c.ma = dongBang.filter((d) => c.dong.test(d.id) && !BO[d.id]).map((d) => d.id);
  if (!c.ma.length) throw new Error(`ca ${c.ten} không khớp dòng nào`);
}
const co = new Set(Object.values(NOI).flatMap((n) => n.ca.flatMap((c) => c.ma)));
const sot = dongBang.filter((d) => !co.has(d.id) && !BO[d.id]).map((d) => d.id);
if (sot.length) throw new Error(`dòng chưa có ca chụp: ${sot.join(', ')}`);
if (chon[0] === 'kiem') { console.log(dongBang.length, 'dòng,', Object.values(NOI).flatMap((n) => n.ca).length, 'ca, đủ'); process.exit(0); }

mkdirSync(RA, { recursive: true });
const loi = [];
const { e, h, doi, duHinh, goc, dong } = await moTrang({ sua: { '/render/dung-cu.mjs': (s) => { const m = 'const vfx = createVfx(ctx, { calm, makeCanvas });'; if (!s.includes(m)) throw new Error('dung-cu.mjs đã đổi, sửa lại chỗ cầm vfx'); return s.replace(m, `${m} ctx.__vfx = vfx;`); } } });
const file = (c, i) => `${c.ten}${c.giay.length > 1 ? `_${i + 1}` : ''}.png`;
try {
  for (const [noi, n] of Object.entries(NOI)) {
    const lam = n.ca.filter((c) => !chon.length || chon.includes(c.ten) || chon.includes(noi));
    if (!lam.length) continue;
    try {
      await e.toi(`${goc}anh/bang-anh.json`);
      await e.chay("localStorage.clear();localStorage.setItem('novent.caidat',JSON.stringify({chatLuong:'dep',chatTay:true,amTong:0,giamChuyenDong:false,goiY:false}))");
      await e.toi(`${goc}?choi=1`);
      await doi("window.greybox&&!document.getElementById('tai')&&greybox.ctx.game?.where==='station'&&greybox.ctx.tram&&greybox.ctx.render.nhanVat", 'mở game');
      await e.chay(TRANG);
      await e.chay("window.V0=()=>{const c=greybox.ctx;const n=c.map.nodes.find((v)=>v.kind==='Node');return{x:n.x+2.5,z:n.z+2.5}};1");
      const vao = n.vao.replaceAll('V.c', 'greybox.ctx');
      await e.chay(`(async()=>{${vao};return 1})()`);
      await e.ngu(1200);
      await e.chay(DO);
      if (noi === 'bay') await e.chay('(async()=>{V.goc=await V.trong();return 1})()');
      if (noi === 'tram' || noi === 'cang') await e.chay('V.sach=()=>{V.moi=null;V.giu=[]};V.ngam=()=>{};1');
      for (const c of lam) for (let lan = 1; lan <= 2; lan++) {
        try {
          await e.chay(`(async()=>{V.sach();${c.truoc};if(!${!!c.dung})V.ngam(V.nhin);V.dich=V.gio+1.7;return 1})()`);
          await e.ngu(300);
          await duHinh();
          await doi('V.gio>=V.dich', 'cảnh yên', 30).catch(async (l) => { throw new Error(`${l.message} ${await e.chay('JSON.stringify([V.gio,V.dich,V.khung,document.getElementById("loi")?.textContent,greybox.ctx.game?.where,greybox.ctx.trip?.state,document.querySelector(".ui-man-lop")?.textContent.slice(0,60)])')}`); });
          await e.chay(`(async()=>{V.t0=V.gio;${c.luc};return 1})()`);
          for (let i = 0; i < c.giay.length; i++) {
            await e.chay(`V.dich=V.t0+${c.giay[i]},1`);
            await doi('V.gio>=V.dich-1e-6', `${c.ten} tới ${c.giay[i]} giây`, 20);
            const k = await e.chay('V.khung');
            await doi(`V.khung>${k}+1`, 'vẽ thêm khung', 10);
            const [x, y] = await e.chay(c.ngam ? `(()=>{const r=greybox.ctx.render;const o=${c.ngam};const m=(r.camera??greybox.ctx.camera).toScreen(o.x,o.z);return [m.x,m.y]})()` : '[960,520]');
            const clip = { x: Math.max(0, Math.min(1920 - RONG, x - RONG / 2)), y: Math.max(0, Math.min(1080 - CAO, y - CAO / 2)), width: RONG, height: CAO, scale: 1 };
            writeFileSync(join(RA, file(c, i)), Buffer.from((await e.lenh('Page.captureScreenshot', { format: 'png', clip })).data, 'base64'));
          }
          if (c.sau) await e.chay(`${c.sau},1`);
          console.log('chụp', c.ten, c.ma.length, 'dòng, hạt còn', await e.chay('V.c.__vfx.dem()'));
          break;
        } catch (l) { console.log('LỖI', c.ten, 'lần', lan, l.message.split('\n')[0]); if (lan === 2) { loi.push(`${c.ten}: ${l.message.split('\n')[0]}`); HONG_CA[c.ten] = `Chụp hỏng hai lần: ${l.message.split('\n')[0]}`; } }
      }
    } catch (l) { loi.push(`nơi ${noi}: ${l.message.split('\n')[0]}`); console.log('LỖI', loi.at(-1)); }
  }
} finally { await dong(); }
const o = (v) => `"${String(v).replaceAll('"', '""')}"`;
const su = Object.fromEntries(dongBang.map((d) => [d.id, d.event]));
const hang = [['VfxProfileID', 'Event', 'Image', 'Captured', 'Place', 'How', 'Note']];
for (const c of Object.values(NOI).flatMap((n) => n.ca)) c.giay.forEach((g, i) => {
  const co = existsSync(join(RA, file(c, i)));
  hang.push([c.ma.join('|'), [...new Set(c.ma.map((m) => su[m]))].join('|'), co ? `HieuUng/${file(c, i)}` : '', co ? 'Yes' : 'No', c.cho, c.goi || 'Dựng trạng thái game rồi để game tự phát', co ? (/^boss-(neo-vo|lo-loi|loi-trung|khep-vo|chet)/.test(c.ten) ? 'Chỉ xem hiệu ứng. Hình con boss trong ảnh là dáng pha 1, còn trong game hiệu ứng này đi với dáng khác, xem hoat-anh-can-ve.md' : '') : HONG_CA[c.ten] ?? 'Chưa chụp kịp trong lượt này']);
});
for (const [id, ly] of Object.entries(BO)) hang.push([id, su[id], '', 'No', '', '', ly]);
writeFileSync(join(RA, 'hieu-ung.csv'), `\uFEFF${hang.map((r) => r.map(o).join(',')).join('\n')}\n`);
console.log(`${hang.length - 1} hàng, ${loi.length} lỗi`, loi);
process.exit(loi.length ? 1 : 0);
