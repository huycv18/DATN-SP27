// Không gian đổi theo khoảng cách tới Ember (GD-113, 30.0b).
import { test, assert } from './khung.mjs';
import { tamTrang, vaoTrong, phaVung, createKhongGian } from '../src/render/khong-gian.mjs';
import { docCsv } from '../src/data/chuong-1.mjs';
import { readFileSync } from 'node:fs';

const bang = (t) => docCsv(readFileSync(new URL(`../../config/chuong-1/${t}.csv`, import.meta.url), 'utf8'));
const MOOD = bang('SpaceMood');
const SAC = bang('SpaceZoneTint');
const sang = (hex) => [1, 3, 5].reduce((s, i) => s + parseInt(hex.slice(i, i + 2), 16), 0);

test('tâm trạng: đúng số ở mốc, đổi liền giữa hai mốc, ngoài hai đầu giữ nguyên', () => {
  assert.equal(tamTrang(MOOD, 0).SkyTop.toUpperCase(), '#3A4A9C');
  assert.equal(tamTrang(MOOD, 9999).SkyTop.toUpperCase(), '#182250');
  assert.equal(tamTrang(MOOD, 250).StarPercent, 35);
  assert.equal(tamTrang(MOOD, 155).StarPercent, 67.5);
  let cu = tamTrang(MOOD, 0);
  for (let d = 5; d <= 560; d += 5) {
    const m = tamTrang(MOOD, d);
    assert.ok(sang(m.SkyTop) <= sang(cu.SkyTop) && m.StarPercent <= cu.StarPercent && m.DustBackPercent >= cu.DustBackPercent && m.VignettePercent >= cu.VignettePercent && m.DepthDarkPercent >= cu.DepthDarkPercent, `${d} u`);
    assert.ok(sang(cu.SkyTop) - sang(m.SkyTop) < 14, `nhảy màu ở ${d} u`);
    cu = m;
  }
  assert.ok(tamTrang(MOOD, 9999).NightFactor >= 0.6, 'đêm khu Xa không tối hơn mức ở do-sau-thi-giac.md 5.1');
  assert.ok(MOOD.every((m) => m.DustFrontPercent <= 8), 'bụi trước người không che đòn');
});

test('lớp sâu tối dần: L2 tối một lần, L3, L4 và nền trời tối hai lần, gần nhà không tối', () => {
  const to = [];
  const g = { set fillStyle(v) { this.mau = v; }, get fillStyle() { return this.mau; }, fillRect() { if (/^rgba\(0,0,0,/.test(this.mau)) to.push(this.mau); }, createLinearGradient: () => ({ addColorStop() {} }) };
  const kg = createKhongGian({ g, makeCanvas: () => null, ctx: { c1: { SpaceMood: MOOD } }, calm: () => true, vung: () => [] });
  const map = { scene: 'wake', spawn: { x: 0, z: 0 } };
  const dem = (x) => { to.length = 0; kg.dat({ x, z: 0 }, map); for (const l of ['L4', 'L3', 'L2']) kg.suong(l); return [...to]; };
  assert.deepEqual([dem(0), dem(435)], [[], [0, 0].map(() => `rgba(0,0,0,${MOOD.find((m) => m.SpaceMoodID === 'MOOD-FAR').DepthDarkPercent / 100})`)]);
});

test('màu vùng: đủ tám vùng, đậm dần quanh ranh, ngoài vùng không pha', () => {
  const o = [[0, 0], [200, 0], [200, 200], [0, 200]];
  assert.ok(vaoTrong(o, 100, 100) === 100 && vaoTrong(o, -10, 100) === -10);
  const vung = [{ ten: 'South Hook', vong: [o] }];
  assert.equal(phaVung('#000000', vung, SAC, -30, 100), '#000000');
  const [giua, ranh] = [phaVung('#000000', vung, SAC, 100, 100), phaVung('#000000', vung, SAC, 0, 100)];
  assert.ok(sang(giua) > sang(ranh) && sang(ranh) > 0);
  const ten = JSON.parse(readFileSync(new URL('../anh/ui/tranh/map-vung.json', import.meta.url), 'utf8')).vung.map((v) => v.ten_en).sort();
  assert.deepEqual(SAC.map((s) => s.ZoneName).sort(), ten);
});
