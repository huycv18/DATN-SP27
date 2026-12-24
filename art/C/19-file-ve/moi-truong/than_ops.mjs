// Lấy đúng các mảng và nét mà game vẽ cho một thân tàu, bằng code của game (greybox-web/src/render/than.mjs), ghi ra JSON cho than_tau_lop.py.
//   node than_ops.mjs --tim          liệt kê thân có đủ đầu gãy và miếng dán
//   node than_ops.mjs <mã thân>      in JSON của thân đó
import { readFileSync } from 'node:fs';
import { createProjection } from '../../../../projects/game-moi/greybox-web/src/core/camera.mjs';
import { textureMatrix } from '../../../../projects/game-moi/greybox-web/src/render/anh.mjs';
import { createRng, hashSeed } from '../../../../projects/game-moi/greybox-web/src/core/rng.mjs';

const GOC = new URL('../../../../projects/game-moi/', import.meta.url);
const doc = (p) => JSON.parse(readFileSync(new URL(p, GOC), 'utf8').replace(/^\uFEFF/, ''));
// Path2D giả: chỉ nhớ các điểm, để biết từng mảng nằm ở đâu
globalThis.Path2D = class { v = []; moveTo(x, y) { this.v.push([[x, y]]); } lineTo(x, y) { this.v.at(-1).push([x, y]); } closePath() {} };
const { createHulls } = await import('../../../../projects/game-moi/greybox-web/src/render/than.mjs');
const bang = doc('greybox-web/anh/bang-anh.json');
const map = doc('ban-giao/greybox-web/map-dang-a.json');
const vat = (o) => ({ id: o.ObstacleID, x: o.Center[0], z: o.Center[1], h: o.Height, nhom: o.Group, ...(o.Shape === 'Circle' ? { shape: 'circle', r: o.Radius } : { shape: 'box', w: o.Size[0], d: o.Size[1], rotDeg: o.RotationDeg }) });
const solids = [...map.Solids, ...map.Example.Solids].map(vat);
const nen = JSON.parse(process.env.NEN ?? '[118,110,137]'); // màu trung bình của nóc, than_tau_lop.py đưa vào
const F = bang.formula.hull;
const hulls = createHulls(null, () => ({ getContext: () => ({ drawImage() {}, getImageData: () => ({ data: [...nen, 255] }) }) }), solids, F, null);
const proj = createProjection();
const entry = { pxPerU: 108, top: 'top', side: 'side' };

// Miếng dán: chép từ decalsOf ở render.mjs, vì hàm đó nằm kín trong bộ vẽ.
const co = (f) => { const b = readFileSync(new URL(`greybox-web/anh/${f}`, GOC)); const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }; // VP8L
const DAN = bang.use['roof:decal'].map((ten) => { const e = bang.images[ten]; const [w, h] = co(e.file); return { ten, w: w / e.pxPerU, d: h / e.pxPerU }; });
function mieng(o, trong) {
  const r = createRng(hashSeed(0, `dan:${o.id}`));
  const a = ((o.rotDeg ?? 0) * Math.PI) / 180;
  const [ux, uz] = [[Math.cos(a), Math.sin(a)], [-Math.sin(a), Math.cos(a)]];
  const [dat, out] = [[], []];
  for (let n = Math.min(7, Math.floor((o.w * o.d) / 34 + r())); n > 0; n--) {
    const e = DAN[r.int(DAN.length)];
    const [ru, rv] = [(o.w - e.w) / 2 - 0.4, (o.d - e.d) / 2 - 0.4];
    if (ru < 0 || rv < 0) continue;
    const [u, v] = [r.range(-ru, ru), r.range(-rv, rv)];
    if (dat.some((q) => Math.abs(q[0] - u) < 3 && Math.abs(q[1] - v) < 2.4)) continue;
    const at = (i, j) => [o.x + (u + (i * e.w) / 2) * ux[0] + (v + (j * e.d) / 2) * uz[0], o.z + (u + (i * e.w) / 2) * ux[1] + (v + (j * e.d) / 2) * uz[1]];
    if (![at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)].every(([x, z]) => trong(x, z))) continue;
    dat.push([u, v]);
    const S = ([x, z]) => [proj.X(x, z), proj.Y(x, z, o.h)];
    out.push({ ten: e.ten, goc: S(at(-1, 1)), u: S(at(1, 1)), v: S(at(-1, -1)) }); // ba góc của ảnh: trên trái, trên phải, dưới trái
  }
  return out;
}
const lay = (o) => {
  const n = hulls.of(o, proj, entry);
  const a = ((o.rotDeg ?? 0) * Math.PI) / 180;
  const S = (x, z, h) => [proj.X(x, z), proj.Y(x, z, h)];
  const at = ([u, v]) => [o.x + u * Math.cos(a) - v * Math.sin(a), o.z + u * Math.sin(a) + v * Math.cos(a)];
  return { ma: o.id, w: o.w, d: o.d, h: o.h, tam: S(o.x, o.z, 0), nhom: o.nhom, F,
    ops: n.ops.map(({ to, net, ...k }) => ({ ...k, to: to?.v, net: net?.v })), dan: mieng(o, n.trong),
    lang: n.lat.lang.map((l) => ({ loai: l.loai, h: l.h, hb: l.hb, vong: l.noc.map((v) => v.map((q) => S(...at(q), l.h))), m: textureMatrix(108, [...at([0, 0]), l.h], [Math.cos(a), Math.sin(a), 0], [Math.sin(a), -Math.cos(a), 0], proj),
      canh: l.vong.map((v) => {
        const [A, B] = [at(v.a), at(v.b)]; const L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; const n = [d[1], -d[0]];
        const day = v.gay ? l.chan ?? 0 : 0;
        return { gay: v.gay, dau: v.dau, cuoi: v.cuoi, truoc: proj.facing(...n), phai: Math.max(0, Math.min(1, (proj.side(...n) * Math.SQRT2 + 1) / 2)), xa: proj.depth((A[0] + B[0]) / 2, (A[1] + B[1]) / 2),
          day: [S(...A, day), S(...B, day)], san: [S(...A, 0), S(...B, 0)], mep: [S(...A, l.hb), S(...B, l.hb)], noc: [S(...at(v.qa), l.h), S(...at(v.qb), l.h)], dauNao: (v.a[0] + v.b[0]) / 2 > 0 ? 1 : 0 };
      }) })),
    ghep: n.lat.ghep.map((g) => ({ noc: g.q.map((q) => S(...at(q), o.h)), xuong: g.xuong.filter(([q, r]) => { const [A, B] = [at(q), at(r)]; return proj.facing(B[0] - A[0], B[1] - A[1]); }).map(([q, r]) => [S(...at(q), o.h), S(...at(r), n.lat.lang.at(-1).hb), S(...at(r), 0)]) })) };
};
if (process.argv[2] === '--tim') {
  for (const o of solids) if (o.shape === 'box' && !['song_tau', 'cum_moc', 'bo_dac', 'bo_lon', 'ember', 'cinder'].includes(o.nhom) && o.h > 2) { const q = lay(o); console.log(o.id, o.nhom, o.w, o.d, o.rotDeg, o.h, q.lang.length > 1 ? `gãy ${q.lang.at(-1).canh.filter((c) => c.gay).length}` : '-', q.dan.map((d) => d.ten.slice(7)).join(' ')); }
} else process.stdout.write(JSON.stringify(lay(solids.find((o) => o.id === process.argv[2]))));
