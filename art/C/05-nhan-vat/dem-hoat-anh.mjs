// Đếm tải hoạt ảnh nhân vật từ GDD và in bảng markdown cho brief-ve-nhan-vat-chinh.md.
// Chạy: node art/C/05-nhan-vat/dem-hoat-anh.mjs (từ gốc repo hoặc bất kỳ đâu)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const goc = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const hoSo = readFileSync(join(goc, 'projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md'), 'utf8').split(/\r?\n/);
const assets = readFileSync(join(goc, 'projects/game-moi/gdd/sheet/Assets.tsv'), 'utf8').split(/\r?\n/);

// Bảng markdown ngay sau dòng có `moc`: trả mảng hàng (mảng ô) kèm số dòng trong file.
function bangSau(moc) {
  const i = hoSo.findIndex(l => l.startsWith(moc));
  assert.ok(i >= 0, `không thấy mốc: ${moc}`);
  const hang = [];
  for (let j = i + 1; j < hoSo.length; j++) {
    const l = hoSo[j];
    if (!l.startsWith('|')) { if (hang.length) break; else continue; }
    if (/^\|[-| ]+\|$/.test(l)) continue;
    hang.push({ dong: j + 1, o: l.split('|').slice(1, -1).map(s => s.trim()) });
  }
  return hang.slice(1); // bỏ hàng tiêu đề
}

const ngoai = bangSau('Clip nhân vật người chơi ngoài không gian').map(h => ({ dong: h.dong, ten: h.o[1], giay: h.o[2], nhan: h.o[4] }));
const tram = bangSau('Clip trong trạm').map(h => ({ dong: h.dong, ten: h.o[1], giay: h.o[2], nhan: h.o[4] }));
const npc = bangSau('Clip riêng NPC MVP').map(h => ({ dong: h.dong, ten: h.o[0], so: +h.o[2] }));
const manh = bangSau('Biến thể mảnh bộ đồ').map(h => ({ dong: h.dong, truc: h.o[0], so: +h.o[1], mvp: h.o[3] }));

const HUONG = 3; // lên, xuống, ngang (ho-so-nhan-vat.md dòng 193)
const mvp = a => a.filter(c => c.nhan === 'MVP');

// Kiểm khớp số GDD đã ghi (ho-so-nhan-vat.md dòng 193, 261, 262, Assets.tsv dòng 7, 8, 9)
assert.equal(ngoai.length, 17);
assert.equal(mvp(tram).length, 8);
assert.equal(npc.reduce((s, n) => s + n.so, 0), 14);
assert.equal(manh.reduce((s, m) => s + m.so, 0), 21);
assert.ok(assets[6].includes('17 clip x 3 hướng vẽ = 51 bộ'));
assert.ok(assets[7].includes('8 clip x 3 hướng vẽ = 24 bộ'));

// Số bậc MVP mỗi trục: đếm số chữ số bậc/cấp trong cột "MVP cần"
const manhMvp = m => (m.mvp.split('(')[0].match(/\d/g) || []).length; // bỏ phần ghi chú trong ngoặc
const tongManhMvp = manh.reduce((s, m) => s + manhMvp(m), 0);
assert.equal(tongManhMvp, 9);

const in_ = s => console.log(s);
const bang = (dau, rows) => { in_(`| ${dau.join(' | ')} |`); in_(`|${dau.map(() => '---').join('|')}|`); rows.forEach(r => in_(`| ${r.join(' | ')} |`)); in_(''); };

// 1. GDD hiện hành
const boNgoai = ngoai.length * HUONG, boTram = mvp(tram).length * HUONG;
in_('### A. GDD hiện hành (đếm lại từ bảng mục 7 của ho-so-nhan-vat.md)\n');
bang(['Nhóm', 'Số clip', 'Bộ hình (x 3 hướng)', 'Dòng nguồn'], [
  ['Ngoài không gian, MVP', ngoai.length, boNgoai, `${ngoai[0].dong} tới ${ngoai.at(-1).dong}`],
  ['Trong trạm, MVP', mvp(tram).length, boTram, `${tram[0].dong} tới ${mvp(tram).at(-1).dong}`],
  ['Trong trạm, Sau MVP', tram.length - mvp(tram).length, (tram.length - mvp(tram).length) * HUONG, `${tram.at(-1).dong}`],
  ['Cộng người chơi MVP (dùng chung 4 skin)', ngoai.length + mvp(tram).length, boNgoai + boTram, ''],
  ['NPC MVP (Ingrid, Linh, Tikko)', 14, 'GDD chưa ghi số hướng', `${npc[0].dong} tới ${npc.at(-1).dong}`],
  ['Mảnh bộ đồ, cả game / MVP', `${manh.reduce((s, m) => s + m.so, 0)} / ${tongManhMvp} biến thể`, `${manh.reduce((s, m) => s + m.so, 0) * HUONG} / ${tongManhMvp * HUONG}`, `${manh[0].dong} tới ${manh.at(-1).dong}`],
]);

// 2. Sửa cách đếm: Đi ngang chỉ có hướng ngang, Đi lên và đi xuống chỉ có 2 hướng
const huongThat = c => /^Đi ngang/.test(c.ten) ? 1 : /^Đi lên và đi xuống/.test(c.ten) ? 2 : HUONG;
const boTramThat = mvp(tram).reduce((s, c) => s + huongThat(c), 0);
in_('### B. Sửa cách đếm (không cắt gì)\n');
bang(['Clip', 'GDD đếm', 'Thực cần', 'Lý do'], [
  ['Đi ngang + Đi lên và đi xuống', `2 clip x 3 = 6 bộ`, `3 bộ`, 'Hai clip là một chu kỳ đi chia theo hướng, mỗi hướng chỉ vẽ một lần'],
  ['Cộng trong trạm MVP', `${boTram} bộ`, `${boTramThat} bộ`, ''],
  ['Emote Vẫy, Ngón cái (dòng 61)', '0 (không có trong bảng clip)', '2 clip', 'GDD ghi là emote MVP nhưng không đưa vào 17 + 8 clip'],
]);

// 3. Đề xuất gộp (đề xuất, chưa đổi GDD)
const GOP = [
  { bo: ['Dùng dụng cụ hạ', 'Dùng dụng cụ bắt'], thanh: 'Dùng dụng cụ', ly: 'Cùng tư thế giơ dụng cụ về hướng ngắm, khác nhau ở đạo cụ trên xương tay và VFX. Đã có trong `art/de-xuat-toi-uu-art.md` mục 2' },
  { bo: ['Kéo vật', 'Chia Oxy'], thanh: 'Giữ dây', ly: 'Cùng tư thế tay đưa về phía mục tiêu, giữ loop 0,8 giây. Khác nhau ở dây: dây kéo hay dây sáng Oxy (VFX)' },
  { bo: ['Hãm'], thanh: 'một đầu của blend Bay', ly: 'Bay đã có 4 nghiêng theo hướng. Hãm là nghiêng ngược hướng trôi, cộng phụt bộ đẩy (VFX)' },
  { bo: ['Nhặt'], thanh: 'bỏ clip, dùng VFX hút cong và âm tick', ly: 'Nhặt là tự động trong bán kính 1,2 u (Player.tsv dòng 7), người chơi không bấm. Clip 0,2 giây gần như không thấy' },
  { bo: ['Bị kéo về'], thanh: 'tư thế Ngạt + VFX dây kéo và mờ dần', ly: 'GDD tả hình là dây kéo về hướng trạm, bình mờ dần (nguoi-choi.md mục 7). Thân giữ tư thế co của Ngạt' },
  { bo: ['Ping chỉ tay'], thanh: 'lớp tay chồng lên clip đang chạy', ly: 'Chỉ cần xương tay, không cần cả thân. Dev xác nhận Animator layer có mask xương' },
];
const GOP_TRAM = [
  { bo: ['Mang thùng (đi)'], thanh: 'Đi + lớp tay bê thùng', ly: 'Chân và thân giống chu kỳ đi, chỉ khác tay. Dev xác nhận Animator layer có mask xương' },
];
const MOT_HUONG = ['Mặc bộ đồ', 'Thức dậy từ buồng ngủ đông']; // cảnh đứng yên, camera cố định

const timClip = (ds, ten) => { const c = ds.find(x => x.ten.startsWith(ten)); assert.ok(c, `không thấy clip ${ten}`); return c; };
const boDiNgoai = new Set(GOP.flatMap(g => g.bo).map(t => timClip(ngoai, t).ten));
const boDiTram = new Set(GOP_TRAM.flatMap(g => g.bo).map(t => timClip(tram, t).ten));
// Mỗi nhóm gộp nhiều clip thành 1 thì giữ lại 1 clip, nhóm 1 clip thì bỏ hẳn clip toàn thân
const giuLaiNgoai = GOP.filter(g => g.bo.length > 1).length;
const ngoaiSau = ngoai.length - boDiNgoai.size + giuLaiNgoai;
const tramSauDs = mvp(tram).filter(c => !boDiTram.has(c.ten));
const boTramSau = tramSauDs.reduce((s, c) => s + (MOT_HUONG.some(t => c.ten.startsWith(t)) ? 1 : huongThat(c)), 0);
const lopTay = 2; // Ping, Mang thùng: lớp tay 3 hướng, tính riêng

in_('### C. Đề xuất gộp (chưa đổi GDD, gd-character quyết)\n');
bang(['Clip GDD', 'Gộp thành', 'Lý do'], [
  ...GOP.map(g => [g.bo.join(' + '), g.thanh, g.ly]),
  ...GOP_TRAM.map(g => [g.bo.join(' + '), g.thanh, g.ly]),
  [MOT_HUONG.join(', '), 'vẽ 1 hướng (xuống) thay 3', 'Cảnh đứng yên trước tủ đồ và buồng ngủ đông, camera cố định, người chơi không đổi hướng giữa clip'],
]);
bang(['Kịch bản', 'Clip toàn thân người chơi', 'Bộ hình toàn thân', 'Lớp tay (x 3 hướng)', 'Giảm so với GDD'], [
  ['GDD hiện hành', ngoai.length + mvp(tram).length, boNgoai + boTram, 0, ''],
  ['Chỉ sửa cách đếm (B)', ngoai.length + mvp(tram).length, boNgoai + boTramThat, 0, `${boNgoai + boTram - (boNgoai + boTramThat)} bộ`],
  ['Gộp theo bảng trên (C)', ngoaiSau + tramSauDs.length, ngoaiSau * HUONG + boTramSau, `${lopTay} lớp, ${lopTay * HUONG} bộ`, `${boNgoai + boTram - (ngoaiSau * HUONG + boTramSau)} bộ toàn thân (${Math.round(100 * (1 - (ngoaiSau * HUONG + boTramSau) / (boNgoai + boTram)))}%)`],
]);

// 4. Phần bản 6 thêm vào (không dùng chung được giữa 4 skin)
const RIENG = [
  ['Idle riêng từng người (bản 6 mục 5)', 1, 'mỗi người'],
  ['Vẫy tay riêng (Noor gật, Jonas vẫy hai tay, Mei vẫy nhỏ, Tariq giơ nắm đấm)', 1, 'mỗi người'],
  ['Nét ngược (Noor 2, Jonas 2, Mei 1, Tariq 1, bản 6 mục 4)', null, 'theo người'],
  ['Emote theo cặp (6 cặp, bản 6 mục 3)', null, 'theo cặp'],
];
const netNguoc = { Noor: 2, Jonas: 2, Mei: 1, Tariq: 1 };
const nguoi4 = Object.keys(netNguoc), nguoi2 = ['Noor', 'Jonas'];
const capCua = ds => ds.length * (ds.length - 1) / 2;
const dem = ds => ({ idle: ds.length, vay: ds.length, nn: ds.reduce((s, n) => s + netNguoc[n], 0), cap: capCua(ds) });
const d4 = dem(nguoi4), d2 = dem(nguoi2);
const tong = d => d.idle + d.vay + d.nn + d.cap;
in_('### D. Clip riêng bản 6 đề xuất thêm (mỗi clip chỉ dùng cho 1 người hoặc 1 cặp)\n');
bang(['Loại', '4 người', 'MVP 2 người (Noor, Jonas)'], [
  [RIENG[0][0], d4.idle, d2.idle],
  [RIENG[1][0], d4.vay, d2.vay],
  [RIENG[2][0], d4.nn, d2.nn],
  [RIENG[3][0], d4.cap, d2.cap],
  ['Cộng clip', tong(d4), tong(d2)],
  ['Bộ hình nếu vẽ 1 hướng (xuống)', tong(d4), tong(d2)],
  ['Bộ hình nếu vẽ 3 hướng', tong(d4) * HUONG, tong(d2) * HUONG],
]);

// 5. Biểu cảm: hướng lên là lưng, không thấy mặt
const BIEU_CAM = 8, HUONG_MAT = 2;
in_('### E. Biểu cảm người chơi (hướng lên là lưng, không thấy mặt)\n');
bang(['Biểu cảm người chơi', '4 người', 'MVP 2 người'], [
  [`${BIEU_CAM} biểu cảm x ${HUONG_MAT} hướng thấy mặt (xuống, ngang)`, BIEU_CAM * HUONG_MAT * 4, BIEU_CAM * HUONG_MAT * 2],
  [`Nếu vẽ đủ 3 hướng`, BIEU_CAM * HUONG * 4, BIEU_CAM * HUONG * 2],
]);

// 6. Mảnh bộ đồ khi 4 dáng người khác nhau: mảnh ôm thân (Vỏ, Đai) phải vẽ theo dáng
const OM_THAN = ['Vỏ bộ đồ', 'Đai dụng cụ'];
in_('### F. Mảnh bộ đồ khi 4 dáng người khác nhau (đề xuất)\n');
const chung = manh.filter(m => !OM_THAN.includes(m.truc)), om = manh.filter(m => OM_THAN.includes(m.truc));
const s = (ds, f) => ds.reduce((a, m) => a + f(m), 0);
bang(['Mảnh bộ đồ', 'Cả game', 'MVP (2 người)'], [
  ['GDD: mỗi biến thể vẽ 1 lần cho 4 skin', s(manh, m => m.so), tongManhMvp],
  [`Mảnh sau lưng dùng chung (${chung.map(m => m.truc).join(', ')})`, s(chung, m => m.so), s(chung, manhMvp)],
  [`Mảnh ôm thân vẽ theo dáng (${om.map(m => m.truc).join(', ')}) x số người`, `${s(om, m => m.so)} x 4 = ${s(om, m => m.so) * 4}`, `${s(om, manhMvp)} x 2 = ${s(om, manhMvp) * 2}`],
  ['Cộng khi 4 dáng khác nhau', s(chung, m => m.so) + s(om, m => m.so) * 4, s(chung, manhMvp) + s(om, manhMvp) * 2],
  ['Bộ hình (x 3 hướng)', (s(chung, m => m.so) + s(om, m => m.so) * 4) * HUONG, (s(chung, manhMvp) + s(om, manhMvp) * 2) * HUONG],
]);

// 7. Cỡ hiển thị theo bản 6 (ho-so-nhan-vat.md dòng 33, ky-thuat.md dòng 266 tới 267)
in_('### G. Cỡ hiển thị 4 nhân vật chính\n');
const CAO = { Noor: 1.00, Jonas: 1.05, Mei: 0.90, Tariq: 1.08 };
const pxU = { '1080p Zmin': 108, '720p Zmin': 72, '1080p Zmax': 1080 / 18, '720p Zmax': 720 / 18, 'Nguồn vẽ (x4)': 432 };
bang(['Người', 'Cao (u)', ...Object.keys(pxU).map(k => `${k} (${pxU[k]} px/u)`)],
  Object.entries(CAO).map(([n, u]) => [n, u.toFixed(2).replace('.', ','), ...Object.values(pxU).map(p => Math.round(u * p))]));

// 7b. NPC: chiều cao, cỡ hiển thị, số biểu cảm (HS mục 2b.2 tới 2b.5, cột Chiều cao ở ô thứ 4)
in_('### H. NPC: chiều cao và biểu cảm theo HS\n');
const so = t => +((t.match(/\d+(,\d+)?/) || ['0'])[0].replace(',', '.'));
const NHOM = [['### 2b.2', 'Biểu cảm cần có'], ['### 2b.3', 'Biểu cảm cần có'], ['### 2b.4', 'Biểu cảm cần có'], ['### 2b.5', 'Biểu cảm tối thiểu']];
const tieuDe = moc => { const i = hoSo.findIndex(l => l.startsWith(moc)); const j = hoSo.findIndex((l, k) => k > i && l.startsWith('|')); return hoSo[j].split('|').slice(1, -1).map(s => s.trim()); };
const dongNpc = NHOM.flatMap(([moc, cotBc]) => { const td = tieuDe(moc); const iBc = td.indexOf(cotBc), iNhan = td.indexOf('Nhãn'); assert.ok(iBc > 0 && iNhan > 0); return bangSau(moc).map(h => ({ dong: h.dong, ma: h.o[0], ten: h.o[1].split(' (')[0].split(',')[0], u: so(h.o[3]), bc: h.o[iBc].split(',').length, nhan: h.o[iNhan] })); });
assert.equal(dongNpc.length, 5 + 5 + 2 + 5);
bang(['Mã', 'Tên', 'Cao (u)', 'Quy ra m (1 u = 1m67)', 'px ở 108 px/u', 'Số biểu cảm GDD', 'Nhãn', 'Dòng HS'],
  dongNpc.map(n => [n.ma, n.ten, n.u.toFixed(2).replace('.', ','), (n.u * 1.67).toFixed(2).replace('.', ','), Math.round(n.u * 108), n.bc, n.nhan, n.dong]));

// 8. Bão hòa slot (S của HSV), luật 3 đòi từ 70%
in_('### I. Bão hòa màu slot\n');
const SLOT = { 'Noor cam': 'F26B1D', 'Jonas lam ngọc': '1FB5D6', 'Mei vàng chanh': 'D8E21F', 'Tariq hồng tím': 'D6309B' };
const hsv = h => { const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return { S: Math.round(100 * (mx - mn) / mx), V: Math.round(100 * mx) }; };
bang(['Slot', 'Hex', 'S (%)', 'V (%)', 'Đạt từ 70%'], Object.entries(SLOT).map(([n, h]) => { const x = hsv(h); assert.ok(x.S >= 70); return [n, `#${h}`, x.S, x.V, 'Đạt']; }));
