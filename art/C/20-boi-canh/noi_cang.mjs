// ART-76: bản nối thử cảnh KH07-giao-thuong vào render/cang.mjs, chỉ dùng lúc chụp (chup_cang.mjs). Tech Lead lấy làm mẫu khi nối thật.
// Mỗi cặp là [đoạn cũ, đoạn mới]. Đoạn cũ phải có đúng một lần, không thì dừng.
export const VA = [
  ["import { veNguoi, coModel, mauNguoi } from './nguoi.mjs';", `import { veNguoi, coModel, mauNguoi } from './nguoi.mjs';
import { khungHinh } from './canh.mjs';
const canhCang = () => globalThis.greybox?.images?.all?.('tram:KH07-giao-thuong') ?? [];`],
  ['  floor(g, cam, layout.half, lot);', `  const canh = canhCang().map((entry) => ({ entry, box: khungHinh(entry, P), ten: entry.name.split('|').pop() }));
  const co = canh.length > 0;
  const lop = (l) => canh.filter((d) => d.entry.room.lop === l);
  const veMon = ({ entry, box: b }) => { const k = cam.scale(); g.drawImage(entry.img, (b.x0 - P.X(cam.x, cam.z)) * k + 960, (b.y0 - P.Y(cam.x, cam.z)) * k + 540, (b.x1 - b.x0) * k, (b.y1 - b.y0) * k); };
  if (co) for (const d of [...lop('ngoai'), ...lop('san')]) veMon(d); else floor(g, cam, layout.half, lot);`],
  ['  const tuong = (u0, v0, u1, v1, h) => {', '  const tuong = (u0, v0, u1, v1, h) => { if (co) return;'],
  ["    ring(g, cam, d.x, d.z, 0.8, { stroke: stuck ? BAD : GRID, width: stuck ? 5 : 3 });", "    if (!co || stuck) ring(g, cam, d.x, d.z, 0.8, { stroke: stuck ? BAD : GRID, width: stuck ? 5 : 3 });"],
  ["  add(fab, () => dat(", "  if (co) for (const d of lop('L1')) { const f = d.entry.room.foot; const giua = f.reduce((s, p) => [s[0] + p[0] / f.length, s[1] + p[1] / f.length], [0, 0]); items.push({ depth: /^Vách gần|^Trụ góc/.test(d.ten) ? -99 : P.depth(giua[0], giua[1]), draw: () => { veMon(d); if (/^Khay/.test(d.ten) && t.waste > 0) prism(g, cam, box(waste.x - 0.08, waste.z - 0.08, 0.62, 0.62), (0.28 * t.waste) / 100, '#9A8F4A', { y0: 0.02 }); } }); }\n  add(fab, () => co || dat("],
  ["    if (!dat(cam, 'PORT-COUNTER', p))", "    if (!co && !dat(cam, 'PORT-COUNTER', p))"],
  ["  add(stash, () => dat(", "  add(stash, () => co || dat("],
  ["  add(cool, () => dat(", "  add(cool, () => co || dat("],
  ["    if (dat(cam, 'PORT-WASTE', waste, t.waste >= 60 ? 'full' : null)) return;\n    prism(g, cam, box(waste.x, waste.z, 0.9, 0.9), 0.3, '#5A5248');", "    if (!co) { if (dat(cam, 'PORT-WASTE', waste, t.waste >= 60 ? 'full' : null)) return; prism(g, cam, box(waste.x, waste.z, 0.9, 0.9), 0.3, '#5A5248'); }\n    if (co) return;"],
  ["    const ten = ['len', 'phai', 'xuong'][i];", "    if (co) return;\n    const ten = ['len', 'phai', 'xuong'][i];"],
  ["  vachGan();\n", "  vachGan();\n  if (co) { g.save(); g.globalCompositeOperation = 'lighter'; for (const d of lop('sang')) { const m = /cửa neo (\\d)/.exec(d.ten); if (!m || t.docks[m[1] - 1].ship) veMon(d); } g.restore(); }\n"],
];
export const va = (s) => VA.reduce((t, [a, b]) => { if (t.split(a).length !== 2) throw new Error(`cang.mjs đã đổi, không thấy: ${a.slice(0, 60)}`); return t.replace(a, () => b); }, s);
