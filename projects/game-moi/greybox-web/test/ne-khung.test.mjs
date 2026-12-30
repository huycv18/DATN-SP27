import { test } from './khung.mjs';
import assert from 'node:assert/strict';
import { neKhung, neSat, duoiChi, vungAn } from '../src/render/nhan.mjs';
import { SCREEN_W, SCREEN_H } from '../src/core/camera.mjs';

// Máy giả 960 x 540 (1 px thật = 2 px khung), tai thỏ 47 px cả hai bên.
const may = { innerWidth: SCREEN_W / 2, innerHeight: SCREEN_H / 2, document: { querySelector: () => ({}) }, getComputedStyle: () => ({ paddingLeft: '47px', paddingRight: '47px', paddingTop: '0px', paddingBottom: '21px' }) };
const trong = (p, v) => p.x >= v.l && p.x + p.w <= v.r && p.y >= v.t && p.y + p.h <= v.b;
const de = (p, c) => p.x < c.r && p.x + p.w > c.l && p.y < c.b && p.y + p.h > c.t;

test('tai thỏ hai bên: popup ở hai mép bị đẩy vào trong vùng an toàn', () => {
  const v = vungAn(may);
  assert.deepEqual(v, { l: 94, t: 16, r: SCREEN_W - 94, b: SCREEN_H - 42 });
  for (const x of [-200, 0, SCREEN_W - 100, SCREEN_W + 300]) assert.ok(trong(neKhung({ x, y: 0, w: 300, h: 180 }, v), v));
});

test('popup dính ô HUD thì né sang chỗ gần nhất, không che tàu, không dính ô nào', () => {
  const v = vungAn(may);
  const hud = [{ l: SCREEN_W - 500, t: 40, r: SCREEN_W - 94, b: 140 }];
  const tau = { l: SCREEN_W - 440, t: 80, r: SCREEN_W - 140, b: 220 };
  const p = neKhung({ x: SCREEN_W - 470, y: 0, w: 330, h: 180 }, v, hud, [tau]);
  assert.ok(trong(p, v) && !de(p, hud[0]) && !de(p, tau), JSON.stringify(p));
  const tuDo = neKhung({ x: 400, y: 400, w: 300, h: 180 }, v, hud, [tau]);
  assert.deepEqual([tuDo.x, tuDo.y], [400, 400]);
});

test('bong bóng bám quanh tàu, né ô HUD mà không rời tàu, đuôi chỉ về tàu', () => {
  const v = vungAn(may);
  const tau = { l: SCREEN_W - 420, t: 40, r: SCREEN_W - 180, b: 200 };
  const hud = [{ l: SCREEN_W - 500, t: 20, r: SCREEN_W - 94, b: 40 }]; // đè lên chỗ phía trên tàu
  const p = neSat(300, 165, tau, v, hud, 8);
  assert.ok(trong(p, v) && !de(p, hud[0]) && !de(p, tau), JSON.stringify(p));
  assert.equal(Math.max(tau.l - p.x - p.w, p.x - tau.r, tau.t - p.y - p.h, p.y - tau.b), 8, JSON.stringify(p));
  assert.equal(neSat(300, 165, tau, v, [{ l: 0, t: 0, r: SCREEN_W, b: SCREEN_H }]), null);
  const than = { l: 4, t: 3, r: 236, b: 108 };
  for (const [a, ngoai] of [[{ x: 320, y: 60 }, (c) => c.x > than.r], [{ x: -80, y: 60 }, (c) => c.x < than.l], [{ x: 120, y: 200 }, (c) => c.y > than.b], [{ x: 120, y: -80 }, (c) => c.y < than.t]]) {
    const d = duoiChi(than, a);
    assert.ok(ngoai(d.chot), JSON.stringify([a, d]));
    assert.ok(Math.hypot(a.x - d.chot.x, a.y - d.chot.y) < Math.hypot(a.x - d.chan[0].x, a.y - d.chan[0].y));
  }
});

test('popup theo thứ tự cạnh: phải trước, hết chỗ bên phải thì xuống dưới', () => {
  const v = { l: 0, t: 0, r: 1000, b: 600 };
  const phaiTruoc = (l) => neSat(200, 100, { l, t: 200, r: l + 100, b: 300 }, v, [], 8, [2, 3, 0, 1]);
  assert.equal(phaiTruoc(400).x, 508);
  assert.equal(phaiTruoc(850).y, 308);
});
