#!/usr/bin/env node
// Xuất map ban ngày từ đúng bộ sinh map của game sang sim/map-that.json, để sim/chuong-1.mjs bốc map thật thay vì tự rải (GD-183).
// Chạy lại mỗi khi đổi số rải đồ hay luật ghép map: cd projects/game-moi && node tools/xuat-map-sim.mjs [--so 150] [--quang 0 --ra <file>]
// --quang: thử hệ số thêm Quặng khác config, phải kèm --ra để không đè bảng chính.
// sim tự báo lỗi khi bảng cũ hơn dữ liệu map, xem dauMap.
import { writeFileSync } from 'node:fs';
import { nap, dungMap } from './kiem-map-dang-a.mjs';
import { dauMap } from '../sim/dau-map.mjs';

const co = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined; }, SO = +(co('--so') ?? 150), QUANG = co('--quang'), RA = co('--ra'); if (!(SO > 0)) throw Error('--so cần số map');
if (QUANG !== undefined && !RA) throw Error('--quang phải kèm --ra');
const db = nap(), ma = [], stt = (id) => (ma.includes(id) ? ma.indexOf(id) : ma.push(id) - 1), so = (v) => Math.round(v * 10) / 10;
if (QUANG !== undefined) Object.assign(db.SpawnProfile[0], { OreBonusNear: +QUANG, OreBonusMid: +QUANG });
const map = Array.from({ length: SO }, (_, k) => {
  const seed = 1000 + k * 7919, m = dungMap(db, seed);
  return { seed, node: m.nodes.map((n) => [stt(n.contentId), so(n.x), so(n.z)]), con: m.creatures.map((c) => [stt(c.contentId), so(c.x), so(c.z), c.count]), haz: m.hazardSites.map((h) => [so((h.startX + h.endX) / 2), so((h.startZ + h.endZ) / 2)]), beacon: m.beacons.map((b) => [so(b.x), so(b.z)]), cache: m.caches.map((b) => [so(b.x), so(b.z)]), mo: m.pockets.filter((p) => p.open).map((p) => +p.id.split('-')[1]) };
});
writeFileSync(RA ?? new URL('../sim/map-that.json', import.meta.url), `{"ghi_chu":"Sinh bằng tools/xuat-map-sim.mjs, không sửa tay","dau":"${dauMap()}","ma":${JSON.stringify(ma)},"map":[\n${map.map((m) => JSON.stringify(m)).join(',\n')}\n]}\n`);
console.log(`Đã xuất ${SO} map, trung bình ${(map.reduce((a, m) => a + m.node.length, 0) / SO).toFixed(1)} node và ${(map.reduce((a, m) => a + m.con.length, 0) / SO).toFixed(1)} nhóm Driftlife.`);
