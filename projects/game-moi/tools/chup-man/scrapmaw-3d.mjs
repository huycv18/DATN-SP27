// GD-163: chụp mẫu Scrapmaw 3D trong Khoang máy thật, cạnh Việt và cạnh bản 2D, ở 962 x 325 và 1920 x 1080, rồi đo thời gian vẽ.
//   node projects/game-moi/tools/chup-man/scrapmaw-3d.mjs <thư mục ra> [pc|dt] [do|do2|dem:<giây>|tam|p2|clip:<đòn>:<2d|3d>|tron:<bỏ qua giây>:<số khung>:<bước>|tran:<bỏ qua giây>:<số khung>[:<số bước mỗi khung, 4>[:<nấc lõi đã rạn sẵn>[:2d]]]]     dem: chạy trận thật pha 2 rồi đếm khung người nằm dưới nút, lõi lộ hay miệng ra ngoài màn (cỡ điện thoại). tran: trận thật từ lúc vỡ neo cuối, 12,5 khung mỗi giây, camera thật, người né vệt, lõi lộ thì áp sát và bắn. tam: đầu quay tám hướng. p2: pha 2, dáng rình tám hướng và dáng mở ngực. do2: như do, ở pha 2. clip: quay một đòn từng khung 30 hình mỗi giây. do: không chụp, đo thời gian khung khi không có trùm, bản 2D, bản 3D, máy thường và giả chậm 4 lần. Mỗi lượt mở một Edge, tự tắt sau 90 giây. Máy đang nặng thì chạy từng cỡ màn
// Bật tắt mẫu bằng ctx.render.trum3D để chụp ảnh dự phòng (2D) và mẫu 3D cùng một chỗ.
// Chế độ anh: chụp lại hai ảnh dự phòng BS-1_p1.webp, BS-1_p2.webp từ mẫu, in anchorUp để chép vào khai-bao-D-scrapmaw.json. Mẫu đổi hình thì chạy lại.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GIUA, TRANG, moTrang } from './trang.mjs';

if (!process.argv[2]) { console.log('Thiếu thư mục ra'); process.exit(1); }
const RA = resolve(process.argv[2]); mkdirSync(RA, { recursive: true });
// Mã của người khác lấy ở bản đã commit: file trên đĩa có thể đang sửa dở.
const doc = (f) => execFileSync('git', ['show', `HEAD:projects/game-moi/greybox-web/${f}`], { encoding: 'utf8', maxBuffer: 1e8 });
const dangSua = execFileSync('git', ['diff', '--name-only', 'HEAD', '--', 'projects/game-moi/greybox-web/src'], { encoding: 'utf8', cwd: execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim() }).split('\n').map((f) => f.replace('projects/game-moi/greybox-web/', '')).filter((f) => f.endsWith('.mjs') && !f.startsWith('src/trum-3d/'));
const daCommit = Object.fromEntries([...dangSua].map((f) => [`/greybox-web/${f}`, () => doc(f)]));
const t = await moTrang({ hanGio: 90, sua: daCommit });
const { e, h, doi, goc } = t;
let ma = 0;
const cho = {}; // chỗ Việt trên ảnh [x, y, bề rộng khung cắt], để cắt ảnh cận cảnh thứ tự che
// Tâm trụ ở (48, 6). Mỗi cảnh: chỗ Việt đứng, tính từ trụ. Đầu trùm luôn nhìn về Việt.
const CANH = { 'nhin-truoc': [-2.6, -2.4], 'nhin-trai': [-3.4, 1.0], 'nhin-phai': [2.0, -3.2], 'nhin-sau': [2.6, 2.6], 'viet-truoc-than': [-1.7, -1.7], 'viet-sau-than': [1.9, 1.5], 'viet-trai-than': [-1.75, 1.75], 'viet-phai-than': [2.1, -1.4], 'viet-giua-than-va-xuc-tu': [-0.55, 2.2], 'viet-sau-xuc-tu': [1.0, -3.0] };
const dat = (dt) => `(async()=>{
  const CAM = await import('./src/core/camera.mjs');
  const c = greybox.ctx;
  const V = window.V = { t3: c.render.trum3D, gio: [], dung: false };
  c.render.trum3D = null;
  const ve = V.t3.ve;
  V.t3.ve = (...a) => { ve(...a); V.gio.push({ ...V.t3.trum.gio }); };
  const than = c.creatures.find((o) => o.speciesId === 'BS-1' && o.part === 'body');
  for (const o of c.creatures.filter((o) => o.speciesId === 'BS-1')) Object.assign(o, { attack: null, state: 'drift' });
  const step0 = greybox.world.step.bind(greybox.world);
  greybox.world.step = () => { if (!V.dung) c.tick++; }; // đứng hình mô phỏng, chỉ đồng hồ chạy. V.dung: cả đồng hồ cũng do công cụ bấm
  // Camera thật của trận sau khi trôi xong (core/world.mjs): cỡ khung và độ lệch về Scrapmaw. V.tam thì đặt tay.
  const that = () => {
    const [p, b, m] = [c.player, c.boss, c.camera];
    m.size = ${dt ? "b.state === 'p2' ? 5.4 : 4.6" : '6'};
    const [dx, dz] = [(b.x - p.x) / 2, (b.z - p.z) / 2];
    const k = Math.min(1, (${dt ? "b.state === 'p2' ? 6 : 4" : '4'}) / (Math.hypot(dx, dz) || 1));
    CAM.createFollow(m).snap(p.x + dx * k, p.z + dz * k, CAM.bienCamera(c.map));
    CAM.tranhMep(m, CAM.bienCamera(c.map)?.mep);
    ${dt ? 'CAM.kepChan(m, p, 173, 240);' : ''}
  };
  V.dat = (x, z) => { const p = c.player; Object.assign(p, { x: 48 + x, z: 6 + z, vx: 0, vz: 0, oxygen: 400 }); if (V.tam) Object.assign(c.camera, { size: V.size, x: 48 + V.tam[0], z: 6 + V.tam[1] }); else that(); };
  // Đặt đòn ở giây T kể từ lúc báo, đúng dạng mô phỏng đưa ra.
  V.datDon = (ten, goc, T, [bao, danh, thu]) => { than.attack = T < 0 || T >= bao + danh + thu ? null : { name: ten, shape: 'line', telegraph: bao, x: 48, z: 6, dirDeg: goc, range: 12, radius: 0.8, ...(T < bao ? { phase: 'telegraph', t: T } : T < bao + danh ? { phase: 'active', t: T - bao } : { phase: 'recover', t: T - bao - danh }) }; };
  V.doNeo = (id) => { const o = c.creatures.find((q) => q.id === 'BS-1:' + id); c.boss.anchors.find((a) => a.id === id).broken = true; const ds = c.creatures.filter((q) => q !== o); Object.defineProperty(c, 'creatures', { get: () => ds, set() {}, configurable: true }); };
  V.pha2 = () => { c.boss.state = 'p2'; for (const a of c.boss.anchors) a.broken = true; Object.assign(than, { x: 44.8, z: 6, radius: 2 }); Object.assign(c.boss, { x: 44.8, z: 6, radius: 2, exposed: false, cracks: 0 }); const ds = c.creatures.filter((q) => q.part !== 'anchor'); Object.defineProperty(c, 'creatures', { get: () => ds, set() {}, configurable: true }); };
  V.quay = (a) => { than.faceDeg = a; const g = a * Math.PI / 180; V.dat(-3.2 + 4.2 * Math.cos(g), 4.2 * Math.sin(g)); };
  // Trận thật chạy từng bước. Người đứng một chỗ, tới pha lao thì né ngang khỏi vệt, lõi lộ hơn một giây thì bắn.
  V.tran = (n) => {
    const p = c.player;
    for (let i = 0; i < n; i++) {
      V.buoc = (V.buoc ?? 0) + 1;
      const b = c.boss; const q = c.creatures.find((o) => o.id === 'BS-1'); const a = q?.attack;
      if (V.buoc === 20) for (const id of ['N', 'E', 'S']) c.events.emit('creature:damage', { id: 'BS-1:NEO-' + id, amount: 99, source: 'TOL-601' });
      V.cho ??= [43.2, 3.4];
      if (V.buoc % 170 === 0) V.cho = [[43.2, 3.4], [44, 9.5], [52.5, 3], [47, 2.2]][(V.buoc / 170) % 4];
      if (V.ran && b.exposed && b.exposedTime < 4.5) { if (V.choChet) Object.assign(q, V.choChet); q.hp -= (q.maxHp / 4) * V.ran; V.ran = 0; }
      let [x, z] = V.cho;
      if (b.exposed || a?.name === 'scrapmaw_tail') [x, z] = [b.x + 2.4, b.z - 1.6];
      if (a?.shape === 'line' && (a.phase !== 'telegraph' || a.t > a.telegraph - 0.4)) { const g = a.dirDeg * Math.PI / 180; const l = (z - a.z) * Math.cos(g) - (x - a.x) * Math.sin(g); if (Math.abs(l) < 3) { const k = (l >= 0 ? 3 : -3) - l; x -= Math.sin(g) * k; z += Math.cos(g) * k; } }
      if (V.choNguoi && !V.ran && b.state !== 'dead') { Object.assign(p, V.choNguoi); [x, z] = [p.x, p.z]; }
      x = Math.max(40.7, Math.min(55.3, x)); z = Math.max(0.7, Math.min(11.3, z));
      if (c.phim?.dang()) { step0({}); continue; } // cảnh quay thì người đứng yên như trong game
      if (V.sauGiap && b.state === 'dead') { const g = b.xac.giap[1]; [x, z] = [g.x + 0.75, g.z + 0.75]; } // đi ra đứng sau cánh giáp bên phải
      const d = Math.hypot(x - p.x, z - p.z) || 1; const s = Math.min(d, 0.18);
      Object.assign(p, { x: p.x + (x - p.x) / d * s, z: p.z + (z - p.z) / d * s, vx: 0, vz: 0, oxygen: 400 });
      if (b.exposed && b.exposedTime < 3.6 && V.buoc - (V.ban ?? 0) > 40) { V.ban = V.buoc; c.events.emit('creature:damage', { id: 'BS-1', amount: 8, source: 'TOL-601' }); }
      step0({});
    }
    const q = c.creatures.find((o) => o.id === 'BS-1'); const a = q?.attack;
    return (V.buoc * 0.02).toFixed(2) + ' ' + c.boss.state + (c.boss.exposed ? ' lộ ' + c.boss.exposedTime.toFixed(1) : '') + (a ? ' ' + a.name.slice(9) + ' ' + a.phase + ' ' + a.t.toFixed(2) : '') + ' rạn ' + c.boss.cracks + (c.boss.state === 'dead' ? ((n) => n ? ' thân ' + [c.boss.x, c.boss.z].map((v) => v.toFixed(1)) + ' lõi ' + [n.x, n.z].map((v) => v.toFixed(1)) + ' người ' + [c.player.x, c.player.z].map((v) => v.toFixed(1)) + ' xác ' + [c.boss.xac.x, c.boss.xac.z, +c.boss.xac.guong, ...c.boss.xac.giap.flatMap((g) => [g.x, g.z])].map((v) => v.toFixed(1)) : '')(c.map.nodes.find((o) => o.id === 'BS-1:LOOT')) : '');
  };
  // Trận trọn vẹn bằng đúng nút của game: đi vào cửa, phá ba neo, né, bắn lõi, nhặt lõi. Oxy cạn thì công cụ tự bơm và đếm số lần.
  const DUONG = { S: [[44.2, 1.9]], E: [[48, 1.7], [52.6, 2.2], [53.4, 3.4]], N: [[54, 8], [52.4, 10.2]] };
  V.trangXoa = () => V.t3.trum?.khoi.goc.traverse((m) => { const u = m.material?.uniforms; if (u?.trang) u.trang = { value: new Float32Array(9).fill(1) }; });
  V.choi = (n) => {
    const p = c.player;
    for (let i = 0; i < n; i++) {
      V.buoc = (V.buoc ?? 0) + 1;
      const b = c.boss; const ds = c.creatures; const q = ds.find((o) => o.id === 'BS-1'); const a = q?.attack;
      if (p.oxygen < 120) { p.oxygen = 330; V.bom = (V.bom ?? 0) + 1; }
      let [dich, ngam, dash, nhat] = [[p.x, p.z], null, false, false];
      const neo = ['S', 'E', 'N'].find((k) => ds.some((o) => o.id === 'BS-1:NEO-' + k && o.hp > 0));
      if (b?.state === 'dead') {
        const l = c.map.nodes.find((o) => o.id === 'BS-1:LOOT');
        if (l && !l.done) { dich = [l.x, l.z]; nhat = Math.hypot(l.x - p.x, l.z - p.z) < 1.1 && V.buoc % 10 === 0; } else V.xong ??= V.buoc;
      } else if (p.x < 41) dich = [42.5, 6];
      else if (b?.state === 'transition') dich = [43.5, 2.6];
      else if (b?.state !== 'p2' && neo) {
        if (V.neo !== neo) { V.neo = neo; V.moc = 0; }
        const m = DUONG[neo]; if (V.moc < m.length - 1 && Math.hypot(m[V.moc][0] - p.x, m[V.moc][1] - p.z) < 0.7) V.moc++;
        dich = m[V.moc];
        const o = ds.find((v) => v.id === 'BS-1:NEO-' + neo); if (V.moc === m.length - 1) ngam = [o.x, o.z];
      } else if (b) {
        const [dx, dz] = [p.x - b.x, p.z - b.z]; const l = Math.hypot(dx, dz) || 1;
        const xa = b.exposed ? 3.2 : V.k.xa;
        const goc = Math.atan2(dz, dx) + (b.exposed ? 0 : V.k.goc);
        dich = [b.x + Math.cos(goc) * xa, b.z + Math.sin(goc) * xa];
        if (b.exposed && b.exposedTime < 4.4) ngam = [b.x, b.z];
      }
      if (a?.shape === 'line') {
        const g = a.dirDeg * Math.PI / 180; const l = (p.z - a.z) * Math.cos(g) - (p.x - a.x) * Math.sin(g); const doc = (p.x - a.x) * Math.cos(g) + (p.z - a.z) * Math.sin(g);
        if (Math.abs(l) < a.radius + 1 && doc > -1 && (a.phase !== 'telegraph' || a.t > 0.35)) {
          let k = l >= 0 ? 1 : -1; const thu = (v) => { const x = p.x - Math.sin(g) * 2 * v; const z = p.z + Math.cos(g) * 2 * v; return x > 40.8 && x < 55.2 && z > 0.8 && z < 11.2 && Math.hypot(x - 48, z - 6) > (b.state === 'p2' ? 1.6 : 3.6); };
          if (!thu(k) && thu(-k)) k = -k;
          dich = [p.x - Math.sin(g) * 3 * k, p.z + Math.cos(g) * 3 * k];
          dash = a.phase === 'telegraph' && a.t > a.telegraph - 0.42 && V.dash !== a.name + a.dirDeg; if (dash) V.dash = a.name + a.dirDeg;
        }
      } else if (a && a.phase !== 'recover' && b.state === 'p2') { const l = Math.hypot(p.x - b.x, p.z - b.z) || 1; dich = [p.x + (p.x - b.x) / l * 3, p.z + (p.z - b.z) / l * 3]; }
      dich = [b && p.x > 41 ? Math.max(b.state === 'p2' ? V.k.bien : 40.8, Math.min(55.2, dich[0])) : dich[0], Math.max(0.8, Math.min(11.2, dich[1]))];
      const [dx, dz] = [dich[0] - p.x, dich[1] - p.z]; const d = Math.hypot(dx, dz);
      const di = d < 0.25 ? 0 : Math.min(1, d);
      step0({ moveX: di * dx / (d || 1), moveZ: di * dz / (d || 1), dash, interact: nhat, aimActive: !!ngam, aimX: ngam?.[0] ?? p.x + dx, aimZ: ngam?.[1] ?? p.z + dz, fire: !!ngam && V.buoc % 5 === 0, fireHeld: !!ngam });
    }
    const b = c.boss; const a = c.creatures.find((o) => o.id === 'BS-1')?.attack;
    return [(V.buoc * 0.02).toFixed(1), b?.state, b?.exposed ? 'lộ' : '', a ? a.name.slice(9) + ' ' + a.phase : '', 'rạn', b?.cracks, 'neo', c.creatures.filter((o) => o.part === 'anchor').map((o) => o.hp.toFixed(0)).join('/'), 'người', p.x.toFixed(1), p.z.toFixed(1), 'oxy', p.oxygen.toFixed(0), 'bơm', V.bom ?? 0, V.xong ? 'NHẶT XONG' : ''].join(' ');
  };
  V.k = { bien: 43, goc: 0.25, xa: 5.2 }; // cách người máy đứng ở pha 2: không sang trái quá bien, lệch goc rad mỗi nhịp, cách trùm xa u
  V.do = () => { // đánh thử nhiều cách đứng, không vẽ, trả giây trùm chết của từng cách
    const ra = [];
    for (const bien of [42, 43, 44]) for (const goc of [-0.3, -0.15, 0.15, 0.3]) for (const xa of [4.4, 5.2, 6]) {
      V.k = { bien, goc, xa }; V.nghi(150);
      while (c.boss.state !== 'dead' && V.buoc < 5000) V.choi(1);
      ra.push([c.boss.state === 'dead' ? V.buoc * 0.02 : 999, V.bom ?? 0, bien, goc, xa]);
    }
    return ra.sort((a, b) => a[0] - b[0]).slice(0, 7);
  };
  V.nghi = (n) => { Object.assign(V, { buoc: 0, bom: 0, xong: null, neo: null, moc: 0, dash: null }); if (c.game?.flags) c.game.flags.bossDown = false; const i0 = c.map.nodes.findIndex((o) => o.id === 'BS-1:LOOT'); if (i0 >= 0) c.map.nodes.splice(i0, 1); c.events.emit('boss:cheat', { lam: 'lai' }); c.events.emit('door:open', { id: 'D2' }); for (let i = 0; i < n; i++) { Object.assign(c.player, { x: 38.4, z: 6, vx: 0, vz: 0, oxygen: 400 }); step0({}); } };
  V.bat = () => { c.render.trum3D = V.t3; };
  V.shader = () => { const { gl } = c.render.nhanVat.doNghe; const x = gl.getContext(); return gl.info.programs.filter((p) => !x.getProgramParameter(p.program, x.LINK_STATUS)).map((p) => p.name + ' ' + x.getShaderInfoLog(p.vertexShader) + x.getShaderInfoLog(p.fragmentShader)); }; // shader hỏng thì lưới biến mất mà không báo
  return 1;
})()`;
try {
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.KHUNG=[];{const r=requestAnimationFrame;window.requestAnimationFrame=(f)=>r((t)=>{const a=performance.now();f(t);const b=performance.now()-a;if(b>.5)KHUNG.push(b)})};window.__loi=[];addEventListener('error',(e)=>__loi.push(e.message));addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason?.stack??e.reason)));const c=console.error;console.error=(...a)=>{__loi.push(a.map(String).join(' ').slice(0,300));c(...a)}" });
  for (const [ten, w, hh, dt] of [['pc', 1920, 1080, 0], ['dt', 962, 325, 1]].filter(([t]) => !process.argv[3] || t === process.argv[3])) {
    await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: hh, deviceScaleFactor: dt ? 2 : 1, mobile: !!dt });
    await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: !!dt, maxTouchPoints: 5 });
    if (process.env.GIAM) await e.lenh('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); // GIAM=1: chụp ở chế độ Giảm chuyển động
    await e.lenh('Page.navigate', { url: `${goc}?choi=1&cham=${dt}` });
    await doi('window.greybox?.ctx?.c1', 'trang'); await h.js(TRANG); await doi('greybox.ctx.render?.nhanVat&&greybox.ctx.render.trum3D', 'mẫu 3D', 40);
    await h.js(`T.bay(${JSON.stringify(GIUA)})`); await h.cho(0.6);
    await h.js("(()=>{const c=greybox.ctx;c.events.emit('scene:request',{to:'cinder'});c.events.emit('door:open',{id:'D2'});T.toi(44.4,4.6);return 1})()"); await h.cho(1.2);
    await h.js(dat(dt)); await h.js(`V.size=${dt ? 4.6 : 5.7};V.dat(${CANH['nhin-truoc']})`); await h.cho(dt ? 7 : 3); // cỡ khung thật trong trận, cầm Plasma Tether
    if (process.argv[4] === 'anh') { // trùm nhìn thẳng camera, không bóng, không xúc tu (tranh neo có sẵn xúc tu). Phase 2 là hai ô: vỏ khép, vỏ mở
      const chup = (pha, mo = false) => h.js(`(async()=>{const c=greybox.ctx,b=c.boss,t=V.t3,k=t.trum.khoi,nv=c.render.nhanVat;
        Object.assign(b,{exposed:${mo},exposedTime:3});Object.assign(c.player,{x:b.x-2.5,z:b.z-2.5});c.creatures.find((o)=>o.id==='BS-1').faceDeg=225;Object.assign(c.camera,{size:5,x:b.x+1.2,z:b.z+1.2});
        const xt=k.datXucTu;k.datXucTu=(id)=>xt(id,null);const cv=Object.assign(document.createElement('canvas'),{width:1920,height:1080});const g=cv.getContext('2d');const hinh=nv.hinh;nv.hinh=null;const vo=b.anchors.map((a)=>a.broken);for(const a of b.anchors)a.broken=true;
        for(let i=0;i<90;i++){g.clearRect(0,0,1920,1080);t.ve(g,c.camera,c.player,V.gioAnh=(V.gioAnh??c.tick*.02)+.02);k.goc.traverse((m)=>{if(m.isMesh&&(m.layers.mask===8||m.layers.mask===16))m.visible=false})}
        nv.hinh=hinh;k.datXucTu=xt;b.anchors.forEach((a,i)=>{a.broken=vo[i]});(V.anh??={})['${pha}${mo ? '-mo' : ''}']=cv;return c.camera.toScreen(b.x,b.z).y})()`);
      const day = await chup('p1'); await h.js('V.tam=[-3,0.2];V.pha2();1'); await chup('p2'); await chup('p2', true);
      for (const [f, ds] of [['BS-1_p1', ['p1']], ['BS-1_p2', ['p2', 'p2-mo']]]) {
        const r = await h.js(`(()=>{const ds=${JSON.stringify(ds)}.map((k)=>V.anh[k]);let [n,y0,y1]=[0,1080,0];for(const c of ds){const d=c.getContext('2d').getImageData(0,0,1920,1080).data;for(let y=0;y<1080;y++)for(let x=0;x<1920;x++)if(d[(y*1920+x)*4+3]>8){n=Math.max(n,Math.abs(x-960)+3);y0=Math.min(y0,y-2);y1=Math.max(y1,y+3)}}
          const o=Object.assign(document.createElement('canvas'),{width:n*2*ds.length,height:y1-y0});const g=o.getContext('2d');ds.forEach((c,i)=>g.drawImage(c,960-n,y0,n*2,y1-y0,i*n*2,0,n*2,y1-y0));return{y1,co:[o.width,o.height],url:o.toDataURL('image/webp',.88)}})()`);
        const b = Buffer.from(r.url.split(',')[1], 'base64'); writeFileSync(join(RA, `${f}.webp`), b);
        console.log(f, r.co, `${b.length} byte, anchorUp ${(r.y1 - day).toFixed(1)}`);
      }
      console.log(await h.js('JSON.stringify([...__loi,...V.shader()].slice(0,3))'));
      continue;
    }
    if (process.argv[4] === 'p2') {
      await h.js(`V.tam=${dt ? 'null' : '[-3,0.2]'};V.pha2();V.quay(225);1`); await h.cho(1);
      const anh = async (f) => writeFileSync(join(RA, `${ten}-p2-${f}.png`), await e.chup());
      await anh('2d'); await h.js('V.bat();1');
      for (let i = 0; i < 8; i++) { await h.js(`V.quay(${(225 + i * 45) % 360});1`); await h.cho(1.1); await anh(`rinh-${i}`); }
      for (const [i, a, nac] of [[0, 225, 0], [1, 190, 1], [2, 260, 2], [3, 225, 3]]) { await h.js(`Object.assign(greybox.ctx.boss,{exposed:true,exposedTime:3,cracks:${nac}});V.quay(${a});1`); await h.cho(1.1); await anh(`mo-${i}`); }
      console.log(ten, 'pha 2', await h.js('JSON.stringify([...__loi,...V.shader()].slice(0,3))'));
      continue;
    }
    if (process.argv[4]?.startsWith('do')) {
      if (process.argv[4] === 'do2') await h.js(`V.tam=${dt ? 'null' : '[-3,0.2]'};V.pha2();1`);
      await h.js("V.phia=(()=>{let i=0;const ds=[[-2.6,-2.4],[-3.4,1],[2,-3.2]];return setInterval(()=>{i+=.02;const c=greybox.ctx.player;c.x=48+3.4*Math.cos(i*.6+3.9);c.z=6+3.4*Math.sin(i*.6+3.9)},16)})();1"); // người đi vòng, đầu trùm quay theo
      for (const cham of [1, 4]) {
        await e.lenh('Emulation.setCPUThrottlingRate', { rate: cham });
        for (const [ban, lenh] of [['không trùm', 'greybox.ctx.render.trum3D={hoatDong:()=>true,truoc:()=>false,ve(){},veTam(){}}'], ['2D', 'greybox.ctx.render.trum3D=null'], ['3D', 'V.bat()'], ['2D lần hai', 'greybox.ctx.render.trum3D=null'], ['3D lần hai', 'V.bat()']]) {
          await h.js(`${lenh};1`); await h.cho(1.2); await h.js('KHUNG.length=0;V.gio=[];1'); await h.cho(2.5);
          console.log(ten, `chậm ${cham}`, ban, await h.js("(()=>{const g=(a,p=.5)=>+[...a].sort((x,y)=>x-y)[Math.floor(a.length*p)]?.toFixed(2);return JSON.stringify({khung:KHUNG.length,giua:g(KHUNG),p95:g(KHUNG,.95),...(V.gio.length&&{dung:g(V.gio.map((o)=>o.dung)),ve:g(V.gio.map((o)=>o.ve)),chep:g(V.gio.map((o)=>o.chep))})})})()"));
        }
      }
      await e.lenh('Emulation.setCPUThrottlingRate', { rate: 1 });
      continue;
    }
    if (process.argv[4]?.startsWith('clip')) {
      const [, don, ban] = process.argv[4].split(':');
      const [ten2, goc, gio, vo] = { dam: ['scrapmaw_stab', 183, [1, 0.25, 0.5], []], quat: ['scrapmaw_whip', 183, [1.1, 0.25, 0.3], ['NEO-N']], neo: ['scrapmaw_tail', 0, [0, 0, 0], []] }[don];
      await h.js(`V.tam=${don === 'neo' ? '[0.2,1.6]' : '[-2.4,0.2]'};V.size=${dt ? 4.6 : 5.7};${vo.map((id) => `V.doNeo('${id}');`).join('')}V.dat(-3.6,-2.2);${ban === '3d' ? 'V.bat();' : ''}1`);
      await h.cho(1.6);
      await h.js(`V.dung=true;1`);
      const n = don === 'neo' ? 105 : 84;
      const trung = { 15: 1, 38: 1, 62: 2 }; // khung nào thì trúng đạn, khung nào thì đứt
      for (let i = 0; i < n; i++) {
        const T = i / 30 - 0.2;
        await h.js(`(async()=>{const c=greybox.ctx;c.tick+=50/30;V.datDon('${ten2}',${goc},${T},${JSON.stringify(gio)});${don === 'neo' && trung[i] ? (trung[i] === 1 ? "c.creatures.find((o)=>o.id==='BS-1:NEO-N').hp-=3;" : "V.doNeo('NEO-N');") : ''}for(let k=0;k<2;k++)await new Promise((r)=>requestAnimationFrame(r));return 1})()`);
        writeFileSync(join(RA, `${ten}-${don}-${ban}-${String(i).padStart(3, '0')}.png`), await e.chup());
      }
      console.log(ten, process.argv[4], n, 'khung', await h.js('JSON.stringify([...__loi,...V.shader()].slice(0,3))'));
      continue;
    }
    if (process.argv[4]?.startsWith('dem')) {
      const giay = Number(process.argv[4].split(':')[1]);
      await h.js('V.dung=true;greybox.world.step=()=>{};V.bat();T.toi(43.2,3.4);1'); await h.cho(0.6);
      const NUT = [[365, 255, 595, 310], [680, 240, 736, 302], [743, 190, 806, 246], [35, 178, 150, 292], [812, 178, 925, 292], [30, 5, 245, 78], [818, 8, 946, 60]]; // px ở 962 x 325: ô trang bị, túi, Dash, hai cần gạt, thanh Oxy, tạm dừng và bản đồ
      await h.js(`V.kq={khung:0,nguoiDuoiNut:0,nguoiNgoai:0,loLoi:0,loiNgoai:0,loiDuoiNut:0,rinh:0,miengCat:0,baoDon:0,vetChoNguoiNgoai:0};1`);
      for (let k = 0; k < giay; k++) await h.js(`(async()=>{const c=greybox.ctx,Q=V.kq,NUT=${JSON.stringify(NUT)};
        const w=document.querySelector('canvas');const t=325/1080;const man=(x,z,cao)=>{const p=c.camera.toScreen(x,z,cao);return[p.x*t,p.y*t]};
        const ngoai=([x,y],r=0)=>x-r<0||x+r>962||y-r<0||y+r>325;const duoi=([x,y])=>NUT.some(([a,b,d,e])=>x>a&&x<d&&y>b&&y<e);
        for(let i=0;i<10;i++){V.tran(5);await new Promise((r)=>requestAnimationFrame(r));const b=c.boss;if(b?.state!=='p2')continue;Q.khung++;
          const n=man(c.player.x,c.player.z,0.5);if(ngoai(n))Q.nguoiNgoai++;else if(duoi(n))Q.nguoiDuoiNut++;
          const l=V.t3.loi;if(b.exposed&&l){Q.loLoi++;const p=man(l.x,l.z,l.h);if(ngoai(p,6))Q.loiNgoai++;else if(duoi(p))Q.loiDuoiNut++}
          const d=V.t3.trum.dang?.dang?.dau;if(!b.exposed&&d){Q.rinh++;const p=man(b.x+d[0],b.z+d[2],d[1]);if(ngoai(p,1.18*108*c.camera.scale()*t))Q.miengCat++}
          Q.co=[Math.min(Q.co?.[0]??9,c.camera.size),Math.max(Q.co?.[1]??0,c.camera.size)].map((v)=>+v.toFixed(2));
          const a=c.creatures.find((o)=>o.id==='BS-1')?.attack;if(a&&a.phase==='telegraph'){Q.baoDon++;const g=a.dirDeg*Math.PI/180,toi=[],het=[];
            if(a.shape==='line'){const nguoi=Math.hypot(c.player.x-a.x,c.player.z-a.z);for(let d=0;d<=a.range;d+=0.5){const x=a.x+Math.cos(g)*d,z=a.z+Math.sin(g)*d;if(x<40||x>56||z<0||z>12)break;const q=man(x,z,0);het.push(q);if(d<=nguoi)toi.push(q)}}
            else for(let u=0;u<6.28;u+=0.4){const q=man(Math.max(40,Math.min(56,a.x+Math.cos(u)*a.radius)),Math.max(0,Math.min(12,a.z+Math.sin(u)*a.radius)),0);het.push(q);toi.push(q)}
            const ten=a.name.slice(9),R=((Q.don??={})[ten]??={bao:0,toiNguoiNgoai:0,caVungNgoai:0});R.bao++;if(toi.some((v)=>ngoai(v))){R.toiNguoiNgoai++;Q.vetChoNguoiNgoai++}if(het.some((v)=>ngoai(v)))R.caVungNgoai++}}
        return 1})()`);
      console.log(ten, 'đếm', await h.js('JSON.stringify({...V.kq,loi:[...__loi,...V.shader()].slice(0,3)})'));
      continue;
    }
    if (process.argv[4]?.startsWith('tron')) { // tron:<bỏ qua giây>:<số khung>:<bước mỗi khung>, số khung 0 là chỉ in diễn biến từng giây
      const [, boQua, n, moi = 4] = process.argv[4].split(':').map(Number);
      await h.js("V.dung=true;greybox.world.step=()=>{};V.bat();T.toi(38.4,6);greybox.ctx.player.oxygen=400;V.nghi(150);1"); await h.cho(0.6); // trận làm lại từ đầu và đứng yên 3 giây ngoài cửa, để lần chạy nào cũng y hệt, chụp từng đoạn rồi ghép được
      if (process.argv[4] === 'tron:do') { console.log(await h.js('JSON.stringify(V.do())')); continue; }
      if (process.env.K) await h.js(`V.k=${process.env.K};1`); // cách đứng chọn từ tron:do
      const nhat = [];
      for (let i = 0; i < boQua * 5; i++) { const s = await h.js('(async()=>{const s=V.choi(10);await new Promise((r)=>requestAnimationFrame(r));return s})()'); if (!n && i % 5 === 4) console.log(s); if (!n && s.endsWith('XONG')) { console.log(s); break; } }
      for (let i = 0; i < n; i++) {
        nhat.push(await h.js(`(async()=>{let s;for(let k=0;k<${moi};k++){s=V.choi(1);if(k%2)await new Promise((r)=>requestAnimationFrame(r))}return s})()`));
        writeFileSync(join(RA, `${ten}-tron-${String(boQua * 50 / moi + i).padStart(4, '0')}.jpg`), Buffer.from((await e.lenh('Page.captureScreenshot', { format: 'jpeg', quality: 82 })).data, 'base64'));
        if (nhat.at(-1).endsWith('XONG') && (nhat.xong = (nhat.xong ?? 0) + 1) > 30) break;
      }
      console.log(ten, 'trọn trận', nhat.length, 'khung', nhat.at(-1), await h.js('JSON.stringify([...__loi,...V.shader()].slice(0,2))'));
      continue;
    }
    if (process.argv[4]?.startsWith('tran')) {
      const [, boQua, n, moi = 4, ran = 0] = process.argv[4].split(':').map(Number);
      await h.js(`V.dung=true;greybox.world.step=()=>{};${process.argv[4].endsWith(':2d') ? '' : 'V.bat();'}T.toi(43.2,3.4);V.ran=${ran};V.choChet=${process.env.CHET ?? 'null'};V.choNguoi=${process.env.NGUOI ?? 'null'};V.sauGiap=${!!process.env.SAUGIAP};1`); await h.cho(0.6); // CHET='{x:51,z:9.6}': dời trùm tới đó rồi hạ, NGUOI tương tự cho người. SAUGIAP=1: hạ xong người ra đứng sau cánh giáp
      if (process.env.DEN) await h.js("V.den=1;1"); // DEN=1: cả con vật trắng xóa, để cắt lấy bóng dáng
      const nhat = [];
      if (boQua) for (let i = 0; i < boQua * 5; i++) await h.js('(async()=>{V.tran(10);await new Promise((r)=>requestAnimationFrame(r));return 1})()'); // vẫn vẽ để động tác chạy theo
      for (let i = 0; i < n; i++) {
        nhat.push(await h.js('(async()=>{const s=[];for(let k=0;k<' + moi + ';k++){s[0]=V.tran(1);if(V.den)V.trangXoa();await new Promise((r)=>requestAnimationFrame(r))}return s[0]})()'));
        writeFileSync(join(RA, `${ten}-tran-${String(i).padStart(3, '0')}.png`), await e.chup());
        writeFileSync(join(RA, `${ten}-tran.txt`), nhat.join('\n'));
      }
      console.log(ten, 'trận', n, 'khung', await h.js('JSON.stringify([...__loi,...V.shader()].slice(0,3))'));
      continue;
    }
    if (process.argv[4] === 'tam') {
      await h.js(`V.tam=${dt ? 'null' : '[0.3,0.3]'};V.bat();V.dat(${CANH['nhin-truoc']});1`); await h.cho(0.6);
      for (let i = 0; i < 8; i++) { const a = ((225 + i * 45) * Math.PI) / 180; await h.js(`V.dat(${(4.2 * Math.cos(a)).toFixed(2)},${(4.2 * Math.sin(a)).toFixed(2)});1`); await h.cho(1.5); writeFileSync(join(RA, `${ten}-tam-${i}.png`), await e.chup()); if (dt) { await h.js('greybox.ctx.render.trum3D=null;1'); await h.cho(0.3); writeFileSync(join(RA, `${ten}-tam2d-${i}.png`), await e.chup()); await h.js('V.bat();1'); } }
      console.log(ten, 'tám hướng', await h.js('JSON.stringify([...__loi,...V.shader()].slice(0,3))'));
      continue;
    }
    const chup = async (f) => writeFileSync(join(RA, `${ten}-${f}.png`), await e.chup());
    for (const f of ['nhin-truoc', 'nhin-trai', 'nhin-phai', 'nhin-sau']) { await h.js(`V.dat(${CANH[f]});1`); await h.cho(0.8); await chup(`2d-${f}`); }
    await h.js(`V.dat(${CANH['nhin-truoc']});1`); await h.cho(0.2); await h.js('V.bat();1'); // thân bắt đầu từ dáng nghỉ await h.cho(0.8);
    for (const [f, o] of Object.entries(CANH)) {
      await h.js(`V.dat(${o});1`); await h.cho(1.1); await chup(f);
      if (f.startsWith('viet')) (cho[ten] ??= {})[f] = (await h.js('(()=>{const c=greybox.ctx,q=c.camera.toScreen(c.player.x,c.player.z,0.5),k=document.querySelector("canvas").getBoundingClientRect().height*devicePixelRatio/1080;return [q.x*k,q.y*k,640*k].map(Math.round)})()'));
    }
  }
  if (Object.keys(cho).length) writeFileSync(join(RA, `cho-${Object.keys(cho).join('-')}.json`), JSON.stringify(cho));
} catch (l) { console.log('LỖI', l.message, await h.js('JSON.stringify(window.__loi)').catch(() => '')); ma = 1; } finally { await t.dong(); }
process.exit(ma);
