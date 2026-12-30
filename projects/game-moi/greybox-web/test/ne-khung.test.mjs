import { test } from './khung.mjs';
import assert from 'node:assert/strict';
import { neKhung, vungAn } from '../src/render/nhan.mjs';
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
