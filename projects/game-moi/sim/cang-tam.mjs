#!/usr/bin/env node
// Sim Cảng chạy tạm (GD-166, tram-va-cang.md B12b): một dock, chỉ CGO-101, chỉ Giao hàng, bán hết suất thì đóng.
// Dùng nguyên hàm phien() của chuong-1.mjs, chỉ đè số trong bộ nhớ. Chạy: node projects/game-moi/sim/cang-tam.mjs [--theo-gio]
// --theo-gio: phương án đã bỏ, 6 tàu tới theo giờ trong 120 giây như phiên thường.
import assert from 'node:assert/strict';
import { BANG, phien, rng, phan } from './chuong-1.mjs';

const dat = (bang, truong, v) => { const r = BANG.ThamSoDon.find(x => x.Table === bang && x.Field === truong); assert(r, `thiếu ${bang}.${truong}`); r.Value = v; };
const HS = Object.fromEntries(BANG.PlayerBehavior.map(r => [r.PlayerBehaviorID, r])), LAN = 300, TRAN = 180;

function chay(suat, hoSo, giay, nguoi) {
  dat('PortLayout', 'DockCount', 1); dat('TradeCoopProfile', 'CustomerDemandMultiplier', 1);
  dat('DemandProfile', 'BasePotentialCustomers', 30); dat('DemandProfile', 'OuterQueueCapacity', 99); dat('DemandProfile', 'OutsideQueueTimeout', 999); // luôn có tàu nối vào
  dat('TradeSession', 'ArrivalWindowEnd', 0.01); dat('TradeSession', 'SessionDuration', giay); dat('TradeSession', 'LateOrderAcceptanceCutoff', giay);
  const R = rng(166); return Array.from({ length: LAN }, () => phien(R, HS[hoSo], { 'CGO-101': [suat] }, { nguoi, giaiDoan: 0 }));
}
// phien() không trả giờ giao xong, nên tìm thời lượng ngắn nhất mà mọi lượt đều bán hết.
export function tam(suat, hoSo = 'tb_can_than', nguoi = 1) {
  for (let giay = 5; giay <= TRAN; giay++) {
    const k = chay(suat, hoSo, giay, nguoi);
    if (k.every(x => x.giao === suat)) return { giay: giay + 2, tien: phan(k.map(x => x.tien), .5), hong: k.reduce((a, x) => a + x.hong, 0), dv: k.reduce((a, x) => a + x.dvMoi, 0) }; // +2 giây tàu cuối rời
  }
  throw Error(`${suat} suất không bán hết trong ${TRAN} giây`);
}
if (process.argv.includes('--theo-gio')) {
  dat('PortLayout', 'DockCount', 1); dat('DemandProfile', 'BasePotentialCustomers', 6);
  dat('TradeSession', 'SessionDuration', 120); dat('TradeSession', 'ArrivalWindowEnd', 90); dat('TradeSession', 'LateOrderAcceptanceCutoff', 90);
  const R = rng(166), k = Array.from({ length: 1000 }, () => phien(R, HS.tb_can_than, { 'CGO-101': [6] }, { giaiDoan: 0 })), tb = f => (k.reduce((a, x) => a + f(x), 0) / 1000).toFixed(2);
  console.log(`Tàu bỏ đi ${tb(x => x.boDi)}, suất thừa ${tb(x => x.chuaDung)}, rảnh ${tb(x => x.ranh)}, Tally ${tb(x => x.tien)}`); process.exit(0);
}
console.log(`| Số người | Hồ sơ | Suất | Giây tới khi tàu cuối rời | Tally P50, gồm tip |\n|---|---|---|---|---|`);
for (const [n, h, s] of [[1, 'moi_can_than', 1], ...['moi_can_than', 'tb_can_than', 'gioi_can_bang'].map(h => [1, h, 5]), [1, 'tb_can_than', 3], [1, 'tb_can_than', 4], [1, 'tb_can_than', 6], [2, 'tb_can_than', 5]]) {
  const r = tam(s, h, n); assert.equal(r.dv, 0); assert(r.giay < TRAN);
  console.log(`| ${n} | ${h} | ${s} | ${r.giay} | ${r.tien} |`);
}
