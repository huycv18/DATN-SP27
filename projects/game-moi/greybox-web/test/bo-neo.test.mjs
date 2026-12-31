// GD-212: trạm Ember không còn "neo" trong chữ người chơi thấy. Giữ: neo của Scrapmaw và id, tên lớp, tên tệp.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from './khung.mjs';

const doc = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const NEO = /(?<![\p{L}\-_:./])neo(?![\p{L}\-_./])|Anchorage|Mooring/iu; // "neo" đứng riêng, không dính id hay đường dẫn
const BOSS = ['NOI_ING_03', 'NOI_ING_05'];
// Chuỗi trong mã: bỏ chú thích rồi lấy từng đoạn trong nháy. Một chữ liền (id màn 'neo', 'EmberMooring') không phải chữ hiện ra.
const chuoi = (s) => s.split('\n').filter((l) => !/^\s*(\/\/|\/?\*)/.test(l) && !BOSS.some((m) => l.includes(m)))
  .flatMap((l) => [...l.replace(/(^|\s)\/\/.*$/, '').matchAll(/(['"`])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2]))
  .filter((c) => c.includes(' '));

test('GD-212: chữ trong mã, strings.tsv và tên trên bản đồ không còn neo của trạm', () => {
  const ma = readdirSync(new URL('../src/', import.meta.url), { recursive: true }).filter((f) => f.endsWith('.mjs'));
  assert.deepEqual(ma.filter((f) => doc(`../src/${f.replaceAll('\\', '/')}`).includes('⚓')), [], 'còn ký hiệu mỏ neo');
  const sot = readdirSync(new URL('../src/', import.meta.url), { recursive: true }).filter((f) => f.endsWith('.mjs'))
    .flatMap((f) => chuoi(doc(`../src/${f.replaceAll('\\', '/')}`)).filter((c) => NEO.test(c)).map((c) => `${f}: ${c.slice(0, 80)}`));
  sot.push(...doc('../../strings/strings.tsv').split(/\r?\n/).filter((l) => !BOSS.some((m) => l.startsWith(`${m}\t`)) && NEO.test(l.split('\t')[1] ?? '')));
  const ten = [...JSON.parse(doc('../../ban-giao/art/map-dang-a-ten.json')).flatMap((o) => [o.ten_en, o.mo_ta]),
    ...JSON.parse(doc('../anh/ui/tranh/map-vung.json')).vung.map((v) => v.ten_en)];
  sot.push(...ten.filter((c) => NEO.test(c ?? '')));
  assert.deepEqual(sot, []);
});
