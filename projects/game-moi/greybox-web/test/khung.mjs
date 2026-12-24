// Khung test của greybox web. Mỗi file test/*.test.mjs import file này.
// Chạy một file: ELECTRON_RUN_AS_NODE=1 <Code.exe> test/<tên>.test.mjs. Chạy cả bộ: test/chay.mjs.
//
//   import { test, cho, assert, gan, docJson, napNeuCo, busGia, khoaNgauNhien } from './khung.mjs';
//   test('tên', () => { ... });             // đồng bộ hoặc async, chạy lần lượt theo thứ tự khai
//   cho('tên', 'chờ Dev 1: src/core/');     // chưa kiểm được, KHÔNG tính là đậu
//
// Thoát 0: đậu hết. 1: có phép rớt, treo, hoặc không có phép kiểm nào. 2: không rớt nhưng còn phép CHỜ.
import { writeSync, existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export { assert };
export const GOC = new URL('../', import.meta.url); // greybox-web/

const dem = { dat: 0, rot: 0, cho: 0 };
let conLai = 0;
let tenDang = '';
let chuoi = Promise.resolve();
const ghi = (s) => writeSync(1, `${s}\n`);
const thut = (s) => String(s).split('\n').join('\n      ');

export function test(ten, fn) {
  conLai++;
  chuoi = chuoi.then(async () => {
    tenDang = ten;
    try {
      await fn();
      dem.dat++;
      ghi(`ĐẠT   ${ten}`);
    } catch (e) {
      dem.rot++;
      ghi(`RỚT   ${ten}\n      ${thut((e && e.stack) || e)}`);
    }
    conLai--;
  });
  return chuoi;
}

export function cho(ten, lyDo) {
  dem.cho++;
  ghi(`CHỜ   ${ten}: ${lyDo}`);
}

process.on('exit', (ma) => {
  if (conLai > 0) {
    dem.rot++;
    ghi(`RỚT   ${tenDang}: không kết thúc (promise không bao giờ xong), còn ${conLai} phép chưa chạy xong`);
  }
  ghi(`##KHUNG ${JSON.stringify(dem)}`);
  if (dem.rot > 0 || ma === 1 || dem.dat + dem.cho === 0) process.exitCode = 1;
  else if (dem.cho > 0 && !ma) process.exitCode = 2;
});

// So số có sai số.
export function gan(thuc, mong, saiSo = 1e-9, nhan = '') {
  assert.ok(Number.isFinite(thuc) && Math.abs(thuc - mong) <= saiSo, `${nhan} mong ${mong} ± ${saiSo}, được ${thuc}`);
}

// Đường dẫn tính từ greybox-web/, ví dụ '../ban-giao/greybox-web/greybox-map.json'.
export const docJson = (duong) => JSON.parse(readFileSync(new URL(duong, GOC), 'utf8').replace(/^\uFEFF/, ''));

// Trả null khi file chưa có (dùng với cho()). File có mà import lỗi thì ném lỗi, để thành RỚT.
export async function napNeuCo(duong) {
  const url = new URL(duong, GOC);
  return existsSync(url) ? import(url.href) : null;
}

// events giả cho ctx: emit, on, và log mọi sự kiện đã phát.
export function busGia() {
  const nghe = new Map();
  const log = [];
  return {
    log,
    on(ten, fn) { if (!nghe.has(ten)) nghe.set(ten, []); nghe.get(ten).push(fn); },
    emit(ten, data = {}) { log.push({ ten, data }); for (const fn of nghe.get(ten) ?? []) fn(data); },
  };
}

// Chạy fn trong lúc Math.random và Date.now ném lỗi: bắt mô phỏng dùng ngẫu nhiên hay giờ thật.
export async function khoaNgauNhien(fn) {
  const r = Math.random;
  const n = Date.now;
  Math.random = () => { throw new Error('mô phỏng gọi Math.random'); };
  Date.now = () => { throw new Error('mô phỏng gọi Date.now'); };
  try {
    return await fn();
  } finally {
    Math.random = r;
    Date.now = n;
  }
}

// Dữ liệu thật với bố cục 24 chunk giữ riêng cho test: tạo lại map dự phòng không làm đổi tọa độ trong test.
export function duLieu6x4() {
  const that = docJson('../ban-giao/greybox-web/greybox-map.json');
  // Cỡ khung giữ 5: test phần vẽ đo theo px ở cỡ đó, đổi cỡ khung trong game không làm đổi chỗ đo.
  return { ...that, ...docJson('test/du-lieu/map-6x4.json'), Camera: that.Camera.map((c) => ({ ...c, Size: 5 })) };
}
