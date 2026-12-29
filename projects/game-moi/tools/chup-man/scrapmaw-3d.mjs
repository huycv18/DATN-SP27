// GD-163: chụp mẫu Scrapmaw 3D trong Khoang máy thật, cạnh Việt và cạnh bản 2D, ở 962 x 325 và 1920 x 1080, rồi đo thời gian vẽ.
//   node projects/game-moi/tools/chup-man/scrapmaw-3d.mjs <thư mục ra> [pc|dt]     mỗi lượt mở một Edge, tự tắt sau 90 giây. Máy đang nặng thì chạy từng cỡ màn
// Bản 3D chưa nối vào render: lúc gửi render.mjs cho trang thì chèn chỗ gọi, file trên đĩa giữ nguyên. Con vật vẽ đúng lượt nên ăn đèn phòng như bản 2D.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GIUA, TRANG, moTrang } from './trang.mjs';

if (!process.argv[2]) { console.log('Thiếu thư mục ra'); process.exit(1); }
const RA = resolve(process.argv[2]); mkdirSync(RA, { recursive: true });
// Mã của người khác lấy ở bản đã commit: file trên đĩa có thể đang sửa dở.
const doc = (f) => execFileSync('git', ['show', `HEAD:projects/game-moi/greybox-web/${f}`], { encoding: 'utf8', maxBuffer: 1e8 });
const dangSua = execFileSync('git', ['diff', '--name-only', 'HEAD', '--', 'projects/game-moi/greybox-web/src'], { encoding: 'utf8', cwd: execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim() }).split('\n').map((f) => f.replace('projects/game-moi/greybox-web/', '')).filter((f) => f.endsWith('.mjs') && !f.startsWith('src/trum-3d/'));
const daCommit = Object.fromEntries([...new Set([...dangSua, 'src/render/render.mjs'])].map((f) => [`/greybox-web/${f}`, () => doc(f)]));
const NOI = [
  ['const addCreature = (goc, tam, alpha = 1) => {', "if (globalThis.TRUM3D && goc.part === 'anchor') return;"],
  ["const than = cr.part === 'body' && look.image ? ", "globalThis.TRUM3D ? () => globalThis.TRUM3D(g, cam, ctx.boss, pl) : "],
  ['      truocVach(order);', "\n      if (globalThis.TRUM3D) { const [a, b] = [order.findIndex((o) => o.sang === 'nguoi'), order.findIndex((o) => o.trum)]; if (a > b && b >= 0) order.splice(b, 0, ...order.splice(a, 1)); }"], // người vẽ trước, mẫu tự đặt lại người
  ['const hidden = occluders(order, self, cam, pl);', "\n      if (globalThis.TRUM3D && pl && P.depth(pl.x, pl.z) < P.depth(ctx.boss.x, ctx.boss.z) + 1) for (const o of [...hidden]) if (o.trum) hidden.delete(o);"],
  ["!pl || hidden.size > 0", " || !!globalThis.TRUM3D"],
];
const renderGoc = daCommit['/greybox-web/src/render/render.mjs'];
daCommit['/greybox-web/src/render/render.mjs'] = () => NOI.reduce((chu, [cho, them]) => { if (chu.split(cho).length !== 2) throw new Error(`render.mjs đổi rồi, không thấy: ${cho}`); return chu.replace(cho, () => cho + them); }, renderGoc());
const t = await moTrang({ hanGio: 90, sua: daCommit });
const { e, h, doi, goc } = t;
let ma = 0;
const cho = {}; // chỗ Việt trên ảnh [x, y, bề rộng khung cắt], để cắt ảnh cận cảnh thứ tự che
// Tâm trụ ở (48, 6). Mỗi cảnh: chỗ Việt đứng, tính từ trụ. Đầu trùm luôn nhìn về Việt.
const CANH = { 'nhin-truoc': [-2.6, -2.4], 'nhin-trai': [-3.4, 1.0], 'nhin-phai': [2.0, -3.2], 'nhin-sau': [2.6, 2.6], 'viet-truoc-than': [-1.7, -1.7], 'viet-sau-than': [1.9, 1.5], 'viet-trai-than': [-1.75, 1.75], 'viet-phai-than': [2.1, -1.4], 'viet-giua-than-va-xuc-tu': [-0.55, 2.2], 'viet-sau-xuc-tu': [1.0, -3.0] };
const DAT = `(async()=>{
  const { taoScrapmaw } = await import('/greybox-web/src/trum-3d/scrapmaw.mjs');
  const c = greybox.ctx, nv = c.render.nhanVat;
  const tai = async (f) => { const im = new Image(); im.src = '/greybox-web/anh/' + f; await im.decode(); return im; };
  const lt = await tai('tam-concept/D/CORE_phong_p1.webp');
  const neo = Object.fromEntries(await Promise.all(['N', 'E', 'S'].map(async (t) => ['NEO-' + t, { im: await tai('tam-concept/D/BS-1_NEO-' + t + '_tam.webp'), len: t === 'S' ? 9.7 : 1.7 }])));
  const hv = Object.fromEntries(await Promise.all(['da', 'vo', 'loi', 'rang'].map(async (t) => [t, await tai('trum-3d/hv-' + t + '.webp')])));
  const V = window.V = { trum: taoScrapmaw(nv.doNghe, (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), hv), ms: [] };
  for (const o of c.creatures.filter((o) => o.speciesId === 'BS-1')) Object.assign(o, { attack: null, state: 'drift' });
  greybox.world.step = () => { c.tick++; }; // đứng hình mô phỏng, chỉ đồng hồ chạy
  c.map.props = c.map.props.filter((p) => p.type !== 'BossAnchor');
  V.dat = (x, z) => { const p = c.player; Object.assign(p, { x: 48 + x, z: 6 + z, vx: 0, vz: 0, oxygen: p.maxOxygen ?? 400 }); Object.assign(c.camera, { size: V.size, x: 48 + x * 0.35 + 0.4, z: 6 + z * 0.35 + 0.4 }); };
  V.bat = () => { globalThis.TRUM3D = (g, cam, b, p) => {
    const hinh = nv.hinh, q = nv.doNghe.gl.getContext(), xa = () => q.readPixels(0, 0, 1, 1, q.RGBA, q.UNSIGNED_BYTE, new Uint8Array(4)); // chờ card vẽ xong
    if (V.do) xa();
    const t0 = performance.now();
    V.trum.ve(g, cam, b, { nhin: Math.atan2(p.z - b.z, p.x - b.x), tho: V.tho ?? null, tru: (k) => { const z = cam.toScreen(b.x, b.z, 0), t = 108 * cam.scale() / 162; k.drawImage(lt, z.x - lt.width * t / 2, z.y + 111.7 * t - lt.height * t, lt.width * t, lt.height * t); }, tam: (k, n) => { const z = cam.toScreen(n.x, n.z, 0), t = cam.scale(), { im, len } = neo[n.id]; k.drawImage(im, z.x - im.width * t / 2, z.y + (len - im.height) * t, im.width * t, im.height * t); }, nguoi: { x: p.x, z: p.z, hinh } });
    if (V.do) { const js = performance.now() - t0; xa(); V.ms.push([performance.now() - t0, js]); }
  }; };
  return 1;
})()`;;;
try {
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: "window.__loi=[];addEventListener('error',(e)=>__loi.push(e.message));addEventListener('unhandledrejection',(e)=>__loi.push(String(e.reason?.stack??e.reason)));const c=console.error;console.error=(...a)=>{__loi.push(a.map(String).join(' ').slice(0,300));c(...a)}" });
  for (const [ten, w, hh, dt] of [['pc', 1920, 1080, 0], ['dt', 962, 325, 1]].filter(([t]) => !process.argv[3] || t === process.argv[3])) {
    await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: hh, deviceScaleFactor: dt ? 2 : 1, mobile: !!dt });
    await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: !!dt, maxTouchPoints: 5 });
    await e.lenh('Page.navigate', { url: `${goc}?choi=1&cham=${dt}` });
    await doi('window.greybox?.ctx?.c1', 'trang'); await h.js(TRANG); await doi('greybox.ctx.render?.nhanVat', 'nhân vật 3D', 40);
    await h.js(`T.bay(${JSON.stringify(GIUA)})`); await h.cho(0.6);
    await h.js("(()=>{const c=greybox.ctx;c.events.emit('scene:request',{to:'cinder'});c.events.emit('door:open',{id:'D2'});T.toi(44.4,4.6);return 1})()"); await h.cho(1.2);
    await h.js(DAT); await h.js(`V.size=${dt ? 3.6 : 5.7};V.dat(${CANH['nhin-truoc']})`); await h.cho(dt ? 7 : 3); // cỡ khung thật trong trận, cầm Plasma Tether
    const chup = async (f) => writeFileSync(join(RA, `${ten}-${f}.png`), await e.chup());
    for (const f of ['nhin-truoc', 'nhin-trai', 'nhin-phai', 'nhin-sau']) { await h.js(`V.dat(${CANH[f]});1`); await h.cho(0.8); await chup(`2d-${f}`); }
    await h.js(`V.dat(${CANH['nhin-truoc']});1`); await h.cho(0.2); await h.js('V.bat();1'); // thân bắt đầu từ dáng nghỉ await h.cho(0.8);
    for (const [f, o] of Object.entries(CANH)) {
      await h.js(`V.dat(${o});1`); await h.cho(0.45); await chup(f);
      if (f.startsWith('viet')) (cho[ten] ??= {})[f] = (await h.js('(()=>{const c=greybox.ctx,q=c.camera.toScreen(c.player.x,c.player.z,0.5),k=document.querySelector("canvas").getBoundingClientRect().height*devicePixelRatio/1080;return [q.x*k,q.y*k,640*k].map(Math.round)})()'));
    }
    await h.js('V.ms=[];V.do=1;V.tho=0;V.dong=setInterval(()=>{V.tho+=0.016},16);1'); await h.cho(2); // đo lúc đang thở, mọi đỉnh tính lại mỗi khung
    console.log(ten, await h.js("(()=>{const a=V.ms.map((v)=>v[0]).sort((x,y)=>x-y),js=V.ms.map((v)=>v[1]).sort((x,y)=>x-y);const gl=greybox.ctx.render.nhanVat.doNghe.gl;return JSON.stringify({khung:a.length,js:+js[js.length>>1]?.toFixed(2),giua:+a[a.length>>1]?.toFixed(1),p95:+a[Math.floor(a.length*.95)]?.toFixed(1),tamGiac:V.trum.khoi.tamGiac(),khungGL:[gl.domElement.width,gl.domElement.height],size:greybox.ctx.camera.size,canvas:[document.querySelector('canvas').width,document.querySelector('canvas').height],may:(()=>{const q=gl.getContext(),x=q.getExtension('WEBGL_debug_renderer_info');return x&&q.getParameter(x.UNMASKED_RENDERER_WEBGL)})(),loi:__loi.slice(0,3)})})()"));
  }
  writeFileSync(join(RA, `cho-${Object.keys(cho).join('-')}.json`), JSON.stringify(cho));
} catch (l) { console.log('LỖI', l.message, await h.js('JSON.stringify(window.__loi)').catch(() => '')); ma = 1; } finally { await t.dong(); }
process.exit(ma);
