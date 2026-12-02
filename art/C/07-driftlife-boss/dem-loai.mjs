// Đếm loài, hoạt ảnh, bộ hình cho art quái và boss, đọc thẳng từ GDD combat.
// Chạy: node art/C/07-driftlife-boss/dem-loai.mjs   (từ gốc repo)
// In bảng markdown để chép vào danh-sach-loai.md. Có assert tự kiểm ở cuối.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const GDD = new URL('../../../projects/game-moi/gdd/he-thong/combat-driftlife.md', import.meta.url);
const dong = readFileSync(GDD, 'utf8').split(/\r?\n/);
const o = (l) => l.split('|').slice(1, -1).map((s) => s.trim());

// 1. Danh mục sơ bộ (đầu file): ID | Tên | Dải | Cỡ | Kiểu | Bắt sống | Nuôi | Rơi | Nhãn
const loai = [];
for (let i = 0; i < dong.length && !dong[i].startsWith('## Tóm tắt'); i++) {
  if (!/^\| (DL|WD|BS)-/.test(dong[i])) continue;
  const c = o(dong[i]);
  if (c.length !== 9) continue; // bỏ bảng điểm sinh, bảng boss chương
  loai.push({ id: c[0], ten: c[1], dai: c[2], co: c[3], kieu: c[4], bat: c[5], nhan: c[8], dong: i + 1 });
}

// 2. Bảng 3.4 (cột Miễn, Ngưỡng choáng) và 3.4b (đòn)
const hang = (tieuDe) => {
  const i = dong.findIndex((l) => l.startsWith(tieuDe));
  assert.ok(i >= 0, 'không thấy bảng ' + tieuDe);
  const r = [];
  for (let j = i + 2; dong[j]?.startsWith('|'); j++) r.push({ c: o(dong[j]), dong: j + 1 });
  return r;
};
const chiSo = Object.fromEntries(hang('| ID | Sinh lực | Ngưỡng choáng | Ngưỡng mê').map(({ c }) => [c[0].split(' ')[0], c]));
const don = hang('| Loài | Đòn | Hình dạng');

// 3. Hoạt ảnh mỗi Driftlife
// GDD mục 7 dòng 636: Trôi, Cảnh giác, Báo trước (mỗi đòn), Đánh, Hồi, Choáng, Ngủ, Bị hạ.
// Bảng trạng thái (dòng 233-244): Cảnh giác chỉ kiểu Giữ lãnh thổ, Săn mồi. Chạy chỉ kiểu Hiền, Chạy trốn.
// Luật 20: Súng lưới (MVP) trúng con cỡ M trở lên thì quấn 2 s, nên cỡ M, L cần Bị lưới quấn.
// Luật 14: Ngủ chỉ có từ chương 2 (Sau MVP).
function hoatAnh(l) {
  const cs = chiSo[l.id] ?? [];
  const mien = (cs[4] ?? '') + ' ' + (cs[2] ?? '');
  const ha = [['Trôi', 'MVP']];
  if (/Hiền|Chạy trốn/.test(l.kieu)) ha.push(['Chạy', 'MVP']);
  if (/Giữ lãnh thổ|Săn mồi/.test(l.kieu)) ha.push(['Cảnh giác', 'MVP']);
  for (const { c } of don.filter(({ c }) => c[0] === l.id)) {
    if (c[2].startsWith('Thân')) continue; // đòn tiếp xúc thụ động, không có hoạt ảnh riêng
    if (c[4] === 'Không') ha.push([c[1], 'MVP']); // đòn không báo trước (Đẻ bầy)
    else ha.push(['Báo trước ' + c[1], 'MVP'], [c[1], 'MVP'], ['Hồi ' + c[1], 'MVP']);
  }
  if (!/Choáng|choáng/.test(mien) && !/Miễn/.test(cs[2] ?? '')) ha.push(['Choáng', 'MVP']);
  if (!/mê|Miễn/.test(cs[4] ?? '') && !/Miễn/.test(cs[3] ?? '')) ha.push(['Ngủ', 'Sau MVP']);
  if (/^(M|L)$/.test(l.co)) ha.push(['Bị lưới quấn', 'MVP']);
  if (!/Không hạ được/.test(l.kieu + (cs[1] ?? ''))) ha.push(['Bị hạ', 'MVP']);
  // nhãn loài Sau MVP thì mọi hoạt ảnh Sau MVP
  return ha.map(([t, n]) => [t, l.nhan.startsWith('MVP') ? n : 'Sau MVP']);
}

// 4. Boss Scrapmaw: liệt kê tay từ mục 3.7 dòng 399 và mục 2.9 dòng 229 (pha 1 một tư thế, không cần hướng)
// [tên, số hướng vẽ, dòng nguồn]
const scrapmaw = [
  ['Pha 1 Cuộn quanh lõi (nghỉ)', 1, 399], ['Pha 1 Báo trước quét xúc tu', 1, 399], ['Pha 1 Quét xúc tu', 1, 399],
  ['Pha 1 Hồi quét', 1, 399], ['Pha 1 Phun Sting Krill', 1, 399], ['Pha 1 Giật khi một Neo đứt', 1, 399],
  ['Pha 1 Choáng 4 s (thân lộ ra)', 1, 399], ['Chuyển pha: rời lõi, gầm, miễn 2 s', 1, 183],
  ['Pha 2 Bơi đuổi', 3, 399], ['Pha 2 Báo trước húc', 3, 399], ['Pha 2 Húc', 3, 399], ['Pha 2 Hồi húc', 3, 399],
  ['Pha 2 Dính phóng điện của lõi', 3, 399], ['Pha 2 Choáng 6 s', 3, 399], ['Bị hạ', 3, 181], ['Bỏ đi (Xua đi)', 3, 181],
];
// Vật dựng của trận, sprite kéo giãn hoặc vật đứng yên, 1 hướng (mục 2.9 dòng 229, mặt bằng 3.7 dòng 447-449)
const scrapmawVat = [
  ['Lõi năng lượng: nghỉ, sáng dần 1,3 s, phóng điện', 3, 447], ['Neo xúc tu (x3 cùng hình): căng, bị Lao từ móc, đứt', 3, 449],
  ['Dây nối: căng đủ 2 đoạn, còn 1 đoạn, đứt đoạn văng ra sàn, gốc có dấu khóa', 4, 448],
];

// ---------- In ----------
const HUONG = 3; // quy ước tối thiểu 3 hướng vẽ, mục 2.9 dòng 221
const dl = loai.filter((l) => l.id.startsWith('DL-'));
const wd = loai.filter((l) => l.id.startsWith('WD-'));
const bs = loai.filter((l) => l.id.startsWith('BS-'));
const mvp = (l) => l.nhan.startsWith('MVP');

console.log('## Đếm loài\n\n| Nhóm | Cả game | MVP | Sau MVP |\n|---|---|---|---|');
for (const [t, g] of [['Driftlife', dl], ['Đơn vị The Wardens', wd], ['Boss', bs]])
  console.log(`| ${t} | ${g.length} | ${g.filter(mvp).length} | ${g.filter((l) => !mvp(l)).length} |`);

console.log('\n## Hoạt ảnh từng Driftlife\n\n| ID | Tên | Nhãn loài | Dòng GDD | Hoạt ảnh MVP | Số MVP | Hoạt ảnh Sau MVP | Số Sau MVP |\n|---|---|---|---|---|---|---|---|');
let tong = { mvp: 0, sau: 0 };
for (const l of dl) {
  const ha = hoatAnh(l);
  const a = ha.filter(([, n]) => n === 'MVP').map(([t]) => t);
  const b = ha.filter(([, n]) => n !== 'MVP').map(([t]) => t);
  tong.mvp += a.length; tong.sau += b.length;
  console.log(`| ${l.id} | ${l.ten} | ${l.nhan} | ${l.dong} | ${a.join(', ') || 'Không'} | ${a.length} | ${b.join(', ') || 'Không'} | ${b.length} |`);
}

const bsHa = scrapmaw.length, bsBo = scrapmaw.reduce((s, [, h]) => s + h, 0);
const vatBo = scrapmawVat.reduce((s, [, n]) => s + n, 0);
console.log('\n## Boss Scrapmaw (BS-1, MVP)\n\n| Hoạt ảnh | Số hướng vẽ | Dòng GDD |\n|---|---|---|');
for (const [t, h, d] of scrapmaw) console.log(`| ${t} | ${h} | ${d} |`);
console.log('\n| Vật dựng trận | Số trạng thái | Dòng GDD |\n|---|---|---|');
for (const [t, n, d] of scrapmawVat) console.log(`| ${t} | ${n} | ${d} |`);

const dlMvp = dl.filter(mvp);
const haMvp = dlMvp.reduce((s, l) => s + hoatAnh(l).filter(([, n]) => n === 'MVP').length, 0);
console.log('\n## Tổng bộ hình MVP (mỗi hoạt ảnh x số hướng vẽ)\n\n| Phần | Hoạt ảnh | Bộ hình |\n|---|---|---|');
console.log(`| 4 Driftlife MVP | ${haMvp} | ${haMvp * HUONG} |`);
console.log(`| Scrapmaw | ${bsHa} | ${bsBo} |`);
console.log(`| Vật dựng trận Scrapmaw (trạng thái) | ${vatBo} | ${vatBo} |`);
console.log(`| Cộng MVP | ${haMvp + bsHa} | ${haMvp * HUONG + bsBo + vatBo} |`);
console.log(`\nSau MVP, 11 Driftlife còn lại cộng phần Ngủ của loài MVP: ${tong.sau} hoạt ảnh, ${tong.sau * HUONG} bộ hình (chưa tính The Wardens và 4 boss Sau MVP, GDD chưa có danh sách hoạt ảnh cho các nhóm này).`);

// ---------- Tự kiểm: khớp tóm tắt GDD dòng 97 và tiêu chí nghiệm thu 7 dòng 673 ----------
assert.equal(dl.length, 15, '15 loài Driftlife');
assert.equal(wd.length, 4, '4 đơn vị The Wardens');
assert.equal(bs.length, 5, '5 boss');
assert.deepEqual(dlMvp.map((l) => l.ten), ['Driftmoth', 'Skitter Ray', 'Sting Krill', 'Arc Eel'], '4 loài MVP');
assert.deepEqual(bs.filter(mvp).map((l) => l.ten), ['Scrapmaw'], '1 boss MVP');
assert.ok(!hoatAnh(dl.find((l) => l.ten === 'Arc Eel')).some(([t]) => t === 'Choáng'), 'Arc Eel miễn choáng');
assert.ok(hoatAnh(dl.find((l) => l.ten === 'Driftmoth')).every(([t]) => !t.startsWith('Báo trước')), 'Driftmoth không đòn');
console.log('\nTự kiểm: ĐẠT');
