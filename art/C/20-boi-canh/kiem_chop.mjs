// GD-126: đứng yên ở mỗi nơi hỏng thì bao lâu mới thấy một lần chập hay chớp. cd projects/game-moi && node ../../art/C/20-boi-canh/kiem_chop.mjs [giây]
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
const G = (p) => import(pathToFileURL(join(process.cwd(), 'greybox-web', p)).href);
const { createAnhSang } = await G('src/render/anh-sang.mjs'); const { docCsv } = await G('src/data/chuong-1.mjs'); const { readFileSync } = await import('node:fs');
const bang = (t) => docCsv(readFileSync(`config/chuong-1/${t}.csv`, 'utf8')); const c1 = Object.fromEntries(['SceneLight', 'LightSource', 'LightFlicker'].map((t) => [t, bang(t)]));
const lop = new Map(c1.LightSource.map((d) => [d.LightSourceID, d.Layer])); const DAI = Number(process.argv[2] ?? 300); const ra = [];
for (const n of c1.SceneLight) {
  const id = n.SceneLightID; if (/da-sua|EMBER|KEEL|giao-thuong/.test(id)) continue;
  const chinh = c1.LightSource.find((d) => d.SceneLightID === id && d.Note.startsWith('Nguồn chính')); const ngoai = /^VG/.test(id);
  for (const dem of ngoai ? [0, 0.55] : [0]) {
    const px = { L2: 0.85, L3: 0.65, L4: 0.4 }[chinh.Layer] ?? 1; const cho = (v, neo) => (ngoai ? Number(neo) + (Number(v) - Number(neo)) / px : Number(v)); const cam = { x: cho(chinh.X, n.AnchorX), z: cho(chinh.Z, n.AnchorZ) }; const a = createAnhSang({ g: null, ctx: { render: {}, c1 }, makeCanvas: null, itNhay: () => false }); const cu = new Map(); const luc = [0]; let chop = 0; let xa = 0;
    const thay = (d) => { if (!ngoai) return true; const f = { L2: 0.85, L3: 0.65, L4: 0.4 }[lop.get(d.id)] ?? 1; const [x, z] = [d.x - cam.x + (1 - f) * (cam.x - n.AnchorX), d.z - cam.z + (1 - f) * (cam.z - n.AnchorZ)]; return Math.abs((x - z) * 0.7071) < 10.1 && Math.abs((x + z) / 2) < 5.7; }; // không có bảng lớp nên tự tính độ trôi
    for (let t = 0; t < DAI; t += 0.04) {
      const s = a.chon(id, 'x', t, { cam, dem }); const moi = new Map([...s.den, ...s.xa].filter(thay).map((d) => [d.id, d]));
      for (const [ma, d] of moi) { const c = d.kieu === 'Flash' || d.kieu === 'FarFlash'; const k0 = cu.get(ma) ?? (c ? 0 : d.k); if (c ? d.k > k0 + 0.1 : d.k < k0 - 0.11) { if (t - luc.at(-1) > 0.05) luc.push(t); if (c && k0 < 0.05) d.kieu === 'Flash' ? chop++ : xa++; } }
      cu.clear(); for (const [ma, d] of moi) cu.set(ma, d.k);
    }
    const ho = luc.slice(1).map((t, i) => t - luc[i]); const hon5 = ho.filter((v) => v > 5).reduce((x, v) => x + v - 5, 0) / DAI;
    ra.push({ noi: id + (dem ? ' đêm' : ''), 'lần/phút': Math.round((luc.length - 1) * 60 / DAI), 'chớp/phút': +(chop * 60 / DAI).toFixed(1), 'chớp xa/phút': +(xa * 60 / DAI).toFixed(1), 'lặng dài nhất (giây)': +Math.max(...ho).toFixed(1), 'phần lúc chờ quá 5 giây': `${(hon5 * 100).toFixed(0)}%` });
  }
}
console.table(ra);
