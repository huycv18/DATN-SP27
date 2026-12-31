#!/usr/bin/env node
// Ghi lại Tests/EditMode/Gameplay/Map/Golden/maps.json của The-Novent bằng mã web, đọc map và bảng Unity đang nạp (U-106).
//   node projects/game-moi/tools/unity/ghi-map-mau.mjs --den F:/wt/<việc> [--web <thư mục greybox-web/src khác>]
// Danh sách seed lấy từ file đang có. Chép lại map hay bảng sang Unity thì chạy lại.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const doiSo = process.argv.slice(2);
const lay = (co) => { const i = doiSo.indexOf(co); return i < 0 ? undefined : doiSo[i + 1]; };
const den = lay('--den');
if (!den) throw new Error('Thiếu --den <worktree của The-Novent>');
const content = join(den, 'Assets/_Project/Content');
const golden = join(den, 'Assets/_Project/Tests/EditMode/Gameplay/Map/Golden/maps.json');
const doc = (p) => readFileSync(p, 'utf8').replace(/^\uFEFF/, '');

// Bản sao mã web, sửa đúng hai chỗ mà bản Unity khác.
const tam = mkdtempSync(join(tmpdir(), 'ghi-map-'));
cpSync(lay('--web') ?? fileURLToPath(new URL('../../greybox-web/src', import.meta.url)), tam, { recursive: true });
const sua = (file, tu, thanh) => {
  const chu = doc(join(tam, file));
  if (!chu.includes(tu)) throw new Error(`${file} không còn đoạn "${tu}", sửa lại script này`);
  writeFileSync(join(tam, file), chu.replace(tu, thanh));
};
// SolidShape.TouchTolerance: khe dưới 1e-6 tính là chạm.
sua('map/ghep-dang.mjs', 'export function kheHo(a, b) {', 'export function kheHo(a, b) { const k = kheHoGoc(a, b); return k > 1e-6 ? k : 0; }\nfunction kheHoGoc(a, b) {');
// Để ghi được map ví dụ với một seed.
sua('map/dang.mjs', 'seed !== null && (yield*', 'seed !== null && !globalThis.EP_VI_DU && (yield*');

const nap = (file) => import(pathToFileURL(join(tam, file)));
const [{ loadMapData }, { buildShape }, { buildCinder }, { addPlayContent, addBossLoot }, { BANG, taoC1 }, { createRng, hashSeed }] =
  await Promise.all(['map/load.mjs', 'map/dang.mjs', 'map/build.mjs', 'map/loot.mjs', 'data/chuong-1.mjs', 'core/rng.mjs'].map(nap));

const json = (ten) => JSON.parse(doc(join(content, `Maps/${ten}.json`)));
const data = { ...json('BeltAndCinder'), MapShape: json('BeltShape'), MapNames: json('BeltNames') };
const db = Object.assign(loadMapData(data), { MapShape: data.MapShape, MapNames: data.MapNames });
const c1 = taoC1(Object.fromEntries(BANG.map((b) => [b, doc(join(content, `Tables/${b}.csv`))])));
const ctx = () => ({ c1, game: { blueprints: [], storage: { items: {} }, rooms: {}, flags: {} } });

const r3 = (v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 + 0 : v);
const hang = (...o) => o.map(r3);
const loot = (n) => n.loot.map((i) => `${i.itemId}x${i.qty}`).join('+');
const hom = (n) => hang(n.id, n.contentId, n.x, n.z, loot(n));
const hz = (h) => hang(h.id, h.profileId, h.startX, h.startZ, h.endX, h.endZ, h.phaseOffset);
const fnv = (chu) => [...chu].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0, 0x811C9DC5);

function chuyen(seed, phase) {
  const map = buildShape(db, { id: 'seed', seed, phase }, {
    corridorWidth: db.ExtractionProfile[0].CorridorWidth, cacheValue: (c, f) => c[f],
  });
  const scenes = { wake: map, cinder: buildCinder(db, map) };
  const ngu = ctx();
  addPlayContent(ngu, scenes);
  const boxes = scenes.cinder.nodes.map(hom);
  const truoc = scenes.cinder.nodes.length;
  addBossLoot(ngu, scenes.cinder, 50, 5);
  return {
    seed, phase, usedFallback: map.usedFallback, attempts: map.attempts,
    chunks: map.chunks.filter((c) => c.type).map((c) => `${c.col},${c.row}:${c.name}`).join(' '),
    openPockets: map.pockets.filter((p) => p.open).map((p) => p.id).join(' '),
    solidCount: map.solids.length,
    solidIds: fnv(map.solids.map((s) => `${s.id}|${s.kind}|${s.shape}`).join(';')),
    solidSum: r3(map.solids.reduce((a, s) => a + s.x + 2 * s.z + 3 * (s.shape === 'circle' ? s.r : s.w + s.d) + (s.rotDeg ?? 0), 0)),
    nodes: map.nodes.map((n) => hang(n.id, n.contentId, n.x, n.z, n.durability ?? 0, loot(n))),
    creatures: map.creatures.map((c) => hang(c.id, c.contentId, c.x, c.z, c.count)),
    hazards: map.hazardSites.map(hz),
    beacons: map.beacons.map((b) => hang(b.id, b.x, b.z)),
    caches: map.caches.map((c) => hang(c.id, c.x, c.z, c.restoreAmount, c.useDuration)),
    sights: map.sights.map((s) => hang(s.id, s.kind, s.x, s.z, s.w, s.d, s.rotDeg, s.h)),
    boxes,
    bossLoot: scenes.cinder.nodes.slice(truoc).map(hom),
  };
}

const cu = JSON.parse(doc(golden));
const rng = createRng(cu.rng.seed);
const maps = cu.maps.map((m) => chuyen(m.seed, m.phase));
globalThis.EP_VI_DU = true;
const example = { ...chuyen(cu.example.seed, cu.example.phase), usedFallback: true };
const cinder = buildCinder(db, {});
const khoi = (s) => hang(s.id, s.kind, ...(s.shape === 'circle' ? ['C', s.x, s.z, s.r] : ['B', s.x, s.z, s.w, s.d, s.rotDeg]), s.h).join('|');
const moi = {
  rng: { seed: cu.rng.seed, values: Array.from({ length: cu.rng.values.length }, () => rng()), hash: hashSeed(267, 'loot'), fork: rng.fork('TN-001')() },
  maps,
  example,
  cinder: {
    solids: cinder.solids.map(khoi), doors: cinder.doors.map(khoi), hazards: cinder.hazardSites.map(hz),
    beacons: cinder.beacons.map((b) => hang(b.id, b.x, b.z, b.requiresDoor)),
  },
};
writeFileSync(golden, JSON.stringify(moi)
  .replace(/\],\[/g, '],\r\n[')
  .replace(/\{"seed"/g, '{\r\n"seed"')
  .replace(/,"(chunks|solidIds|nodes|creatures|hazards|beacons|caches|sights|boxes|bossLoot|doors)":/g, ',\r\n"$1":'));
rmSync(tam, { recursive: true, force: true });
console.log(`${maps.length} map, 1 map ví dụ, cinder -> ${golden}`);
