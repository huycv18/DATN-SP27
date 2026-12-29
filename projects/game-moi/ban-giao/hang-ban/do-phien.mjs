#!/usr/bin/env node
// Số đo cho thiet-ke-hang-ban.md (GD-183). Dùng nguyên hàm phien() của sim/chuong-1.mjs, chỉ đè món, giá thử và dịch vụ trong bộ nhớ.
// Chạy: node projects/game-moi/ban-giao/hang-ban/do-phien.mjs
import assert from 'node:assert/strict';
import { BANG, PROD, phien, rng } from '../../sim/chuong-1.mjs';

const LAN = 400, SEED = 183;
const HS = Object.fromEntries(BANG.PlayerBehavior.map(r => [r.PlayerBehaviorID, r]));
const dat = (bang, truong, v) => { const r = BANG.ThamSoDon.find(x => x.Table === bang && x.Field === truong); assert(r, `thiếu ${bang}.${truong}`); r.Value = v; };
// [giây chế, giá thử]. Món có Driftlife tính 2 sao.
const MON = { 'Bộ vá': [7, 35], 'Cáp': [8, 65], 'Lọc khí': [8, 80], 'Chắn nhiệt': [12, 120], 'Hòm': [12, 110], 'Bình đẩy': [10, 75], 'Thuốc tê': [10, 100], 'Pin': [16, 275] };
// Nghề nào có thể mang món nào, mục 1 của tài liệu.
const NGHE = { 'Tikko': ['Hòm', 'Cáp', 'Lọc khí', 'Bộ vá'], 'Kéo xác': ['Cáp', 'Bộ vá', 'Chắn nhiệt'], 'Đẽo băng': ['Bình đẩy', 'Chắn nhiệt', 'Thuốc tê', 'Pin'], 'Chở cả nhà': ['Lọc khí', 'Thuốc tê', 'Bộ vá'], 'Nhặt vụn': ['Pin', 'Bình đẩy', 'Cáp'] };
const G0 = PROD['CGO-101'];
const CU = { 'Hiện nay: phế liệu, cáp, quặng, Driftmoth': { 'CGO-101': [6], 'CGO-102': [6], 'CGO-103': [5], 'CGO-151': [0, 0, 5, 0] }, 'Hiện nay: đồ Trái Đất, Skitter Ray, Sting Krill, Arc Eel': { 'CGO-109': [6], 'CGO-152': [0, 0, 6, 0], 'CGO-153': [0, 0, 5, 0], 'CGO-154': [0, 0, 5, 0] } };
for (const [k, [g, p]] of Object.entries(MON)) PROD[k] = { ...G0, TradeProductID: k, ProductionDuration: g, PriceBase: p };
const menu = ds => Object.fromEntries(ds.map((k, i) => [k, [i < 2 ? 6 : 5]]));
const MENU = [['Bộ vá', 'Cáp', 'Lọc khí', 'Chắn nhiệt'], ['Chắn nhiệt', 'Lọc khí', 'Cáp', 'Hòm'], ['Thuốc tê', 'Bình đẩy', 'Chắn nhiệt', 'Bộ vá'], ['Pin', 'Hòm', 'Chắn nhiệt', 'Thuốc tê']];

function chay(o, h = 'tb_can_than', nguoi = 1) {
  const R = rng(SEED), k = Array.from({ length: LAN }, () => phien(R, HS[h], o, { nguoi })), tb = f => k.reduce((a, x) => a + f(x), 0) / LAN;
  return { giao: tb(x => x.giao), hong: tb(x => x.hong), boDi: tb(x => x.boDi), may: tb(x => x.may), tien: tb(x => x.tien), dv: tb(x => x.dvXong) };
}
const s1 = v => v.toFixed(1).replace('.', ','), pt = v => Math.round(v * 100) + '%', so = v => Math.round(v).toLocaleString('de-DE');
const hang = (ten, n, r) => console.log(`| ${ten} | ${n} | ${s1(r.giao)} | ${s1(r.hong)} | ${s1(r.boDi)} | ${pt(r.may)} | ${so(r.tien)} |`);

console.log('| Menu | Người | Giao | Đơn hỏng | Tàu bỏ đi | Máy chạy | Tally, giá thử |\n|---|---|---|---|---|---|---|');
for (const [t, o] of Object.entries(CU)) hang(t, '1', chay(o));
dat('Ship', 'UndockingDuration', 3); // thêm 1 giây chữa tàu
for (const m of MENU) hang(m.join(', '), '1', chay(menu(m)));
const nang = MENU[3];
hang(nang.join(', '), '1, người mới', chay(menu(nang), 'moi_can_than')); hang(nang.join(', '), '2', chay(menu(nang), 'tb_can_than', 2));

console.log('\n| Dịch vụ | Người mới, đơn giao | Trung bình, đơn giao | Hai người, đơn giao | Người mới, Tally | Hai người, Tally |\n|---|---|---|---|---|---|');
for (const [t, a, b] of [['Không bao giờ', 0, 0], ['Như nay: 15% trước, 25% sau', 0.15, 0.25], ['Mọi tàu sau khi giao', 0.15, 1]]) {
  dat('ServiceProfile', 'PreDeliveryRequestChance', a); dat('ServiceProfile', 'PostDeliveryRequestChance', b);
  const o = menu(MENU[0]), m = chay(o, 'moi_can_than'), v = chay(o), h = chay(o, 'tb_can_than', 2);
  console.log(`| ${t} | ${s1(m.giao)} | ${s1(v.giao)} | ${s1(h.giao)} | ${so(m.tien)} | ${so(h.tien)} |`);
}

// Rút món đều trong menu, rồi rút đều một nghề hợp món. Người chơi đoán món hay gặp nhất của nghề đó.
const chon = (a, k) => k === 0 ? [[]] : a.flatMap((x, i) => chon(a.slice(i + 1), k - 1).map(r => [x, ...r])), trung = [];
for (const q of chon(Object.keys(MON), 4)) {
  const P = {}; for (const x of q) { const n = Object.keys(NGHE).filter(k => NGHE[k].includes(x)); assert(n.length, `${x} không có nghề nào`); for (const k of n) (P[k] ??= {})[x] = 1 / 4 / n.length; }
  trung.push(Object.values(P).reduce((a, r) => a + Math.max(...Object.values(r)), 0));
}
console.log(`\nĐoán món theo nghề: trung bình ${pt(trung.reduce((a, b) => a + b) / trung.length)}, thấp nhất ${pt(Math.min(...trung))}, cao nhất ${pt(Math.max(...trung))}, ${trung.length} menu.`);
