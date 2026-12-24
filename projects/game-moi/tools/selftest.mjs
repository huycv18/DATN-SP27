#!/usr/bin/env node
// Selftest mọi tool trong tools/. Chạy: node projects/game-moi/tools/selftest.mjs. Thoát 1 khi một phép kiểm sai.
import { mkdtempSync, writeFileSync, rmSync, readFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { kiem, maDaGo, TU_DA_BO } from './validate-gdd.mjs';
import { trichNhanVat, trichDriftlife, rutGonWiki, dung as dungWiki, choArtifact } from './xuat-wiki.mjs';

// kiem-greybox chạy lâu nên tách thành bốn tiến trình riêng, song song với các phép kiểm dưới, đợi kết quả ở cuối file.
const chayTep = (tep, ...co) => new Promise((xong) => {
  const p = spawn(process.execPath, [fileURLToPath(new URL(tep, import.meta.url)), ...co], { cwd: fileURLToPath(new URL('..', import.meta.url)) });
  let ra = '';
  p.stdout.on('data', (d) => { ra += d; });
  p.stderr.on('data', (d) => { ra += d; });
  p.on('error', (e) => xong({ ma: -1, ra: e.message }));
  p.on('close', (ma) => xong({ ma, ra }));
});
const chayGreybox = (...co) => chayTep('./kiem-greybox.mjs', ...co);
const seedDau = chayTep('./do-seed-dau.mjs', '--kiem');
const bangAnh = chayTep('./gop-anh.mjs', '--kiem');
const hinhDangA = chayTep('./dung-map-dang-a.mjs', '--kiem');
const mapDangA = Promise.all([chayTep('./kiem-map-dang-a.mjs', '--tu-thu'), ...[1, 2].map((i) => chayTep('./kiem-map-dang-a.mjs', '--seed', '40', '--do', '12', '--phan', `${i}/2`))]);
const greybox = Promise.all([chayGreybox(), ...[1, 2, 3].map((i) => chayGreybox('--tu-thu', '--phan', `${i}/3`))]);

let ok = 0;
const t = (ten, fn) => { fn(); ok++; console.log(`ĐẠT  ${ten}`); };

// validate-gdd: bộ file nhỏ, một bản sạch và một bản cài lỗi cố ý.
const SACH = {
  'vat-pham.md': '| Item ID | Tên | Nhãn |\n|---|---|---|\n| RES-101 | Mảnh vỏ / Hull Shard | MVP |\n| STY-101 | Nhật ký / Station Log | Sau MVP |\n',
  'combat-driftlife.md': '| ID | Tên | Nhãn |\n|---|---|---|\n| DL-G01 | Driftmoth | MVP |\n| DL-G02 | Skitter Ray | MVP |\n| BS-2 | Tempest Gulper | Sau MVP |\n| DL-M05 | Gulper | Sau MVP |\n',
  'map.md': '| Mã | Tên | Nhãn |\n|---|---|---|\n| H01 | Mảnh trôi | MVP |\n| N1 | Station Cinder, Ember Anchorage | MVP |\n',
  'cot-truyen.md': '# Cốt truyện\n### Toàn bộ tên riêng\n| Nhóm | Tên |\n|---|---|\n| Trạm con | Station Ember, Station Cinder |\n| Nơi khác (tên vùng do gd-world giữ) | Ember Anchorage |\n| Chủng tộc | The Veyl, The Wardens |\n| Người vớt | Ingrid Halvorsen |\n## 10. Câu hỏi mở\nĐổi tên thành The Scattering?\n',
  'nguoi-choi.md': 'Dùng RES-101, DL-G01 Driftmoth, Tempest Gulper (BS-2), Ingrid Halvorsen ở Station Cinder, The Veyl. Đã bỏ RES-999. [CHỜ gd-economy] giá.\n## Lịch sử thay đổi\n- Đổi Hollower thành The Wardens.\n',
};
const LOI = {
  ...SACH,
  'vat-pham.md': SACH['vat-pham.md'] + '| RES-102 | Dây cáp / Frayed Cable | |\n',
  'nguoi-choi.md': 'Dùng RES-999, DL-G01 Skitter Ray, Ingrid Smith ở Station Cindr, The Hollow. [CHỜ gd-items] số. Hollower. Bếp trưởng.\n',
};
const dung = (files) => {
  const d = mkdtempSync(join(tmpdir(), 'vgdd-'));
  for (const [f, s] of Object.entries(files)) writeFileSync(join(d, f), s);
  try { return kiem(d); } finally { rmSync(d, { recursive: true }); }
};
t('validate-gdd: bộ sạch 0 lỗi', () => assert.deepEqual(dung(SACH).loi, []));
t('validate-gdd: bộ cài lỗi bắt đúng từng loại', () => {
  const kq = dung(LOI).loi.map((e) => `${e.file}|${e.kiem}`).sort();
  assert.deepEqual(kq, [
    'nguoi-choi.md|Còn dấu CHỜ',
    'nguoi-choi.md|ID không có trong file chủ',
    'nguoi-choi.md|Tên cũ đã bỏ', 'nguoi-choi.md|Tên cũ đã bỏ',
    'nguoi-choi.md|Tên loài lệch',
    'nguoi-choi.md|Tên riêng lạ', 'nguoi-choi.md|Tên riêng lạ',
    'nguoi-choi.md|Tên riêng lệch',
    'vat-pham.md|Thiếu nhãn MVP',
  ]);
});
t('validate-gdd: có bảng HC thì mỗi họ sản phẩm CGO thuộc đúng một nhóm, không có bảng thì bỏ qua', () => {
  const kq = dung({
    'vat-pham.md': '| ID | Tên | Nhãn |\n|---|---|---|\n| CGO-101 | A | MVP |\n| CGO-102 | B | MVP |\n| CGO-103 | C | MVP |\n',
    'tram-va-cang.md': '| ID nhóm | Nhóm | ID kiện | Mở |\n|---|---|---|---|\n| HC01 | X | CGO-101, CGO-102 | Chương 1, MVP |\n| HC02 | Y | CGO-102 | Chương 1, MVP |\n',
  }).loi.filter((e) => e.kiem === 'Sản phẩm không thuộc đúng một nhóm').map((e) => e.chiTiet.slice(0, 7)).sort();
  assert.deepEqual(kq, ['CGO-102', 'CGO-103']);
  assert.deepEqual(dung({ 'vat-pham.md': '| ID | Tên | Nhãn |\n|---|---|---|\n| CGO-101 | A | MVP |\n', 'tram-va-cang.md': 'Chọn đều theo loại.\n' }).loi, []);
});
t('validate-gdd: bắt câu trái C10 (rời hoặc mất kết nối mà giữ nguyên đồ), bỏ qua câu đúng luật', () => {
  const them = ['Chủ động rời giữa chuyến thì về an toàn, giữ nguyên túi.', 'Mất kết nối quá 15 giây thì tính thất bại, chỉ giữ 1 món.',
    'Vào lại trong 15 giây sau khi mất kết nối thì giữ nguyên túi.', 'Thoát bằng Recall Beacon thì giữ toàn bộ loot.', 'Chủ động rời thì không giữ túi.'].join('\n');
  const kq = dung({ ...SACH, 'map.md': SACH['map.md'] + them + '\n' }).loi.map((e) => [e.kiem, e.n]);
  assert.deepEqual(kq, [['Trái C10: rời hoặc mất kết nối giữa chuyến là thất bại, chỉ giữ 1 món', 5]]);
});
// Bộ có khung và config bên cạnh, để thử mã đã gỡ, từ đã bỏ, mã quyết định.
const dungGoc = (files, khung, sheet = {}) => {
  const goc = mkdtempSync(join(tmpdir(), 'vgdd-')), ht = join(goc, 'gdd', 'he-thong');
  for (const d of [ht, join(goc, 'gdd', 'sheet'), join(goc, 'config')]) mkdirSync(d, { recursive: true });
  for (const [f, s] of Object.entries(files)) writeFileSync(join(ht, f), s);
  for (const [f, s] of Object.entries(sheet)) writeFileSync(join(goc, 'gdd', 'sheet', f), s);
  writeFileSync(join(goc, 'gdd', '00-khung-game.md'), khung);
  writeFileSync(join(goc, 'config', 'DecisionRegister.csv'), '\uFEFFDecisionID,Status\nD-EXP-01,LOCKED\nD-EXP-41A,LOCKED\nI-C1-02,PROTOTYPE\nP-GDM-07,PROPOSED\nGD-SCOPE-01,LOCKED\nR02-DAY,LOCKED\n');
  writeFileSync(join(goc, 'config', 'TBD-Register.csv'), '\uFEFFTBD_ID,Owner\nTBD-05,x\nTBD-C1-08,x\n');
  try { return kiem(ht); } finally { rmSync(goc, { recursive: true }); }
};
const KHUNG = ['# Khung', '### 8b. Đổi ID', '| Cũ | Mới |', '|---|---|', '| TOL-211 Lao từ | TOL-601 |', '| UPG-RACK-n | Bỏ |', '| UPG-BAG-n | Giữ mã, đổi nghĩa |', '## 10. Không làm',
  `Từ đã bỏ, không dùng trong GDD, UI, chuỗi: ${Object.keys(TU_DA_BO).join(', ')}.`, ''].join('\n');
t('validate-gdd: đọc mã đã gỡ từ khung 8b, bỏ hàng Giữ mã, bắt trong GDD và TSV, cho qua mục Lịch sử', () => {
  assert.deepEqual(maDaGo(KHUNG), ['TOL-211', 'UPG-RACK-n']);
  const kq = dungGoc({ ...SACH, 'map.md': SACH['map.md'] + 'Dùng TOL-211 với UPG-RACK-2 và UPG-BAG-1.\n## Lịch sử thay đổi\n### Đợt 14\n- Bỏ TOL-211, UPG-RACK-n.\n' }, KHUNG,
    { 'Shop.tsv': 'STT\tTên\n1\tTOL-211\n', 'Balance Sheet.tsv': 'STT\tTên\n1\tTOL-211\n' }).loi.filter((e) => e.kiem.startsWith('Mã đã gỡ')).map((e) => `${e.file}|${e.vai}|${e.chiTiet}`).sort();
  assert.deepEqual(kq, ['map.md|gd-world|TOL-211', 'map.md|gd-world|UPG-RACK-2', 'sheet/Shop.tsv|gd-economy|TOL-211']);
});
t('validate-gdd: mỗi từ đã bỏ bắt được câu theo luật cũ', () => {
  const cau = { 'Sơ cứu': 'Giữ phím để Sơ cứu bạn', 'Khối': 'Túi chứa 80 Khối', 'phạt tải': 'Có phạt tải khi đầy', 'bậc đai dụng cụ': 'Mua bậc đai dụng cụ', 'Lao từ': 'Bắn Lao từ', 'Súng lưới': 'Dùng Súng lưới', 'Lồng mẫu': 'Đặt Lồng mẫu',
    'kiện': 'Giá mỗi kiện', 'thùng': 'Người chơi đóng thùng', 'danh mục bán': 'Lập danh mục bán', 'bơm khí': 'Giúp tàu bơm khí', 'đơn đặt trước': 'Nhận đơn đặt trước', 'bảng tàu': 'Mở bảng tàu', 'món mê': 'Đúng món mê',
    'chế qua đêm': 'Đặt chế qua đêm', 'xua boss': 'Cách xua boss', 'vạch đủ về': 'Vạch đủ về' };
  assert.deepEqual(Object.keys(cau).sort(), Object.keys(TU_DA_BO).sort());
  for (const [tu, c] of Object.entries(cau)) {
    const kq = dungGoc({ 'map.md': `${c}.\n` }, KHUNG).loi.map((e) => e.chiTiet);
    assert.ok(kq.some((x) => x.startsWith(`"${tu}"`)), `không bắt "${tu}" ở câu: ${c}`);
  }
});
t('validate-gdd: chữ thường trùng từ đã bỏ và câu phủ định thì cho qua', () => {
  const sach = ['Điều kiện mở khoang, sự kiện Net, linh kiện, phụ kiện.', 'Thùng vỡ trôi trên map, thùng container cũ.', 'Khối đá lớn che tầm nhìn. SLV-103 Khối băng trôi. 2 x Khối nước tinh khiết.', 'Nó lao từ trên xuống.', 'Khối lượng tính bằng kg.',
    'Game không có đơn đặt trước, không có bảng tàu.', 'Không dự báo tàu, danh mục bán hay món mê.', 'Dự trữ còn đủ, về tới trạm thì hồi.', 'Con thú xua đi rồi quay lại.', 'Người chơi ngủ qua đêm.'];
  assert.deepEqual(dungGoc({ 'map.md': sach.join('\n') + '\n### Không làm\n- Lồng mẫu, bơm khí.\n' }, KHUNG).loi, []);
  assert.equal(dungGoc({ 'map.md': 'Không đủ Oxy thì dùng Sơ cứu.\n' }, KHUNG).loi.length, 1); // phủ định của vế khác không cứu câu này
});
t('validate-gdd: từ mới trong khung chưa có luật bắt thì báo gd-tech', () => {
  const kq = dungGoc({ 'map.md': 'x\n' }, KHUNG.replace('món mê', 'món mê, từ lạ')).loi;
  assert.deepEqual(kq.map((e) => [e.vai, e.kiem]), [['gd-tech', 'Từ đã bỏ chưa có luật bắt']]);
});
t('validate-gdd: mã quyết định phải có trong config, số việc GD-030 cho qua', () => {
  const kq = dungGoc({ 'map.md': 'Theo D-EXP-01, D-EXP-41A, I-C1-02, P-GDM-07, GD-SCOPE-01, R02-DAY, TBD-05, TBD-C1-08, việc GD-030.\nSai: D-EXP-99, TBD-77, P-GDM-99, I-CFG-88.\n' }, KHUNG).loi;
  assert.deepEqual(kq.map((e) => `${e.kiem}|${e.chiTiet.split(' ')[0]}`).sort(), ['D-EXP-99', 'I-CFG-88', 'P-GDM-99', 'TBD-77'].map((m) => `Mã quyết định không có trong sổ|${m}`));
});
t('validate-gdd: vật truyện cần ID STY, khe có ở map nhánh, mốc hiện có định nghĩa', () => {
  const ct = SACH['cot-truyen.md'] + '## 2.5 Năm chương\n| Mốc | Nội dung |\n|---|---|\n| C1.3 | Vào Cinder |\n\n| Mã | Là gì | ID vật | Nơi | Hiện từ mốc | Nói gì |\n|---|---|---|---|---|---|\n| MM1.1 | Nhật ký | STY-101 | N1, khe M4 | C1.3 | x |\n| MM1.2 | Bản tin | - | N1, khe M9 | C1.9 | y |\n';
  const mp = SACH['map.md'] + '\n| Mã | Loại | Tên | Nhãn |\n|---|---|---|---|\n| N1 | Map nhánh | Station Cinder (xác Seed Station) | MVP |\n\n| Station Cinder | STY-101 (M1 đến M4) |\n';
  const kq = dung({ ...SACH, 'cot-truyen.md': ct, 'map.md': mp }).loi.filter((e) => e.file === 'cot-truyen.md' && e.n > 0).map((e) => e.kiem).sort();
  assert.deepEqual(kq, ['Khe vật truyện chưa có trên map', 'Mốc hiện vật truyện không có', 'Vật truyện chưa có ID']);
});
t('validate-gdd: bắt ID trùng ở bảng định nghĩa của file chủ và ID lạ của họ N, MM, T-', () => {
  const vp = SACH['vat-pham.md'] + ['RCP-111', 'RCP-111', 'UPG-OXY-1', 'UPG-OXY-1', 'SLV-101', 'SLV-101'].map((id, i) => `| ${id} | x${i} | MVP |`).join('\n') + '\n';
  const tc = '| ID | Tên | Nhãn |\n|---|---|---|\n| KH05 | Kho | MVP |\n| KH05 | Kho phụ | MVP |\n';
  const kq = dung({ ...SACH, 'vat-pham.md': vp, 'tram-va-cang.md': tc, 'map.md': SACH['map.md'] + 'Đi N9, đọc MM9.9, nâng T-XYZ.\n' }).loi.map((e) => `${e.kiem}|${e.chiTiet.split(' ')[0]}`).sort();
  assert.deepEqual(kq, ['ID không có trong file chủ|MM9.9', 'ID không có trong file chủ|N9', 'ID không có trong file chủ|T-XYZ',
    'ID trùng trong bảng|KH05', 'ID trùng trong bảng|RCP-111', 'ID trùng trong bảng|SLV-101', 'ID trùng trong bảng|UPG-OXY-1']);
});
t('validate-gdd: bắt tên The Sundering và chữ chờ GDM, bỏ qua mục lịch sử', () => {
  const them = 'Sau sự kiện Sundering. Luật này chờ GDM duyệt.\n## Lịch sử thay đổi\n- Đổi The Sundering thành The Scattering, hết chờ GDM.\n';
  const kq = dung({ ...SACH, 'map.md': SACH['map.md'] + them }).loi.map((e) => e.kiem).sort();
  assert.deepEqual(kq, ['Còn chờ GDM (ghi vào mục 10 Câu hỏi mở kèm phương án)', 'Tên cũ đã bỏ']);
});
t('validate-gdd: lỗi gán đúng vai giữ file', () => assert.ok(dung(LOI).loi.every((e) => e.vai === (e.file === 'vat-pham.md' ? 'gd-items' : 'gd-character'))));

// Sheet: tách tham số ngoài ngoặc, so bảng nguồn với CSV của tab.
{
  const XE = await import('./xuat-event-tracking.mjs');
  const DC = await import('./doi-chieu-sheet.mjs');
  t('xuat-event-tracking: tách tham số giữ ngoặc, sinh đủ No liên tục từ ky-thuat.md', () => {
    assert.deepEqual(XE.tachThamSo('player_id, result (rejoined, pulled_back), ms'), ['player_id', 'result (rejoined, pulled_back)', 'ms']);
    const { rows, loi } = XE.sinh(readFileSync(new URL('../gdd/he-thong/ky-thuat.md', import.meta.url), 'utf8'));
    assert.deepEqual(loi, []);
    assert.equal(rows.at(-1)[1], 'Ref');
    const tsv = readFileSync(new URL('../gdd/sheet/Event Tracking.tsv', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
    assert.equal(tsv, XE.sangTsv(rows), 'TSV cũ hơn ky-thuat.md, chạy lại xuat-event-tracking.mjs');
    const hong = '| No | Group | Event Name | x |\n|---|---|---|---|\n| 1 | A | a_b | Khi | p, q |  | int | MVP | n |\n| 2 | A | a_b | Khi | p | Hỏi gì | int | Có | n |\n';
    assert.equal(XE.sinh(hong).loi.length, 4); // lệch số kiểu, thiếu câu hỏi, phiên bản sai, tên trùng
  });
  t('doi-chieu-sheet: bắt ô lệch và hàng thừa, bỏ khoảng trắng cuối ô', () => {
    const csv = [['TIÊU ĐỀ'], ['A', 'B'], ['1', 'x '], ['2', 'y'], ['3', 'thừa'], ['']];
    const r = DC.soBang([['A', 'B'], ['1', 'x'], ['2', 'z']], csv, 2);
    assert.deepEqual(r.lech.map((l) => l.o), ['B4']);
    assert.equal(r.thua, 1);
  });
  t('doi-chieu-sheet: đọc ô ngoặc kép nhiều dòng, chuỗi \\n ở ô thường, 14 bằng 14,0', () => {
    const rows = DC.docTsv('A\tB\n"dòng 1\ndòng 2 có ""trích"""\tx\\ny\n14,0\t2\n');
    assert.deepEqual(rows, [['A', 'B'], ['dòng 1\ndòng 2 có "trích"', 'x\ny'], ['14,0', '2']]);
    assert.ok(DC.giongO('14', '14,0') && !DC.giongO('14', '14,5') && !DC.giongO('a', 'b'));
    assert.equal(DC.soBang(rows, [['T'], ['A', 'B'], ['dòng 1\ndòng 2 có "trích"', 'x\ny'], ['14', '2']], 2).lech.length, 0);
  });
}
t('validate-gdd: bắt cụm phản diện cũ ở GDD và TSV Sheet, bỏ qua Điểm tự quyết và Lịch sử', () => {
  const goc = mkdtempSync(join(tmpdir(), 'vgdd-'));
  const ht = join(goc, 'he-thong'), sh = join(goc, 'sheet');
  for (const d of [ht, sh]) mkdirSync(d);
  for (const [f, s] of Object.entries(SACH)) writeFileSync(join(ht, f), s);
  writeFileSync(join(ht, 'map.md'), SACH['map.md'] + 'Họ tham lam hơn loài người.\n## 9. Điểm tự quyết\nBỏ cụm đạo đức giả.\n## Lịch sử thay đổi\n- Bỏ bản khảo sát.\n');
  writeFileSync(join(sh, 'Enemy.tsv'), 'ID\tMô tả\nX\tTheo bản khảo sát\n');
  try {
    const kq = kiem(ht).loi.filter((e) => e.kiem.startsWith('Cụm phản diện')).map((e) => `${e.file}|${e.vai}`).sort();
    assert.deepEqual(kq, ['map.md|gd-world', 'sheet/Enemy.tsv|gd-combat']);
  } finally { rmSync(goc, { recursive: true }); }
});
// Cổng khuôn Doc thiết kế và script gộp (GD-059): file mẫu tạm, không dùng file thật của vai.
{
  const KB = await import('./kiem-book.mjs');
  const GB = await import('./gop-book.mjs');
  const muc = (n, { hong = false } = {}) => {
    const thun = Array.from({ length: 110 }, (_, i) => `Dòng chữ giải thích số ${i + 1} của hệ thống mẫu.`);
    return [
      `## II.${n}. Sample Station`, '', 'Hệ thống mẫu làm một việc trong game và nối với hệ thống khác.', '',
      `### II.${n}.1. Overview`, 'Một vòng chơi của hệ thống mẫu.', '',
      `### II.${n}.${hong ? 3 : 2}. Luật thứ nhất`, ...thun, 'Chi tiết dữ liệu: tab Customer trên Sheet GDD.', '',
      '```mermaid', 'flowchart TD', '  A[Tàu cập] --> B{Có chỗ}', '  B -->|Có| C[Nhận hàng]', '```',
      hong ? '' : `*Hình II.${n}.2 - Giờ giao thương một tàu*`, '',
      '[CHỜ ẢNH: màn cảng từ build]', `*Hình II.${n}.3 - Màn cảng*`, '',
      `### II.${n}.z. Post-MVP`, '- Tàu thứ ba', ...(hong ? ['Có dấu chấm phẩy; và gạch dài — sai, mã STY-501, tab Khong Co'] : []),
    ].join('\n') + '\n';
  };
  t('kiem-book: file đúng khuôn qua cổng, đếm CHỜ ẢNH', () => {
    const r = KB.kiemMuc(muc(6), '06-tram.md');
    assert.deepEqual(r.loi, []);
    assert.equal(r.choAnh, 1);
    assert.equal(r.mermaid, 1);
  });
  t('kiem-book: file sai khuôn bị bắt đủ nhóm lỗi', () => {
    const ten = KB.kiemMuc(muc(6, { hong: true }), '07-tram.md').loi.map((l) => l[1]);
    for (const can of ['Số mục', 'Đánh số không liên tục', 'Sơ đồ thiếu chú thích', 'Dấu chấm phẩy', 'Gạch dài', 'ID nội bộ', 'Tên tab không có trên Sheet'])
      assert.ok(ten.some((x) => x.startsWith(can)), 'thiếu bắt: ' + can);
  });
  t('kiem-book: file ngắn quá bị bắt độ dài', () => {
    assert.ok(KB.kiemMuc('## II.1. A\n\nMở.\n', '01-a.md').loi.some((l) => /^Độ dài/.test(l[1])));
  });
  t('gop-book: 0 file ra mục lục 9 dòng chưa viết, 1 file đánh số hình xuyên suốt', () => {
    const goc = mkdtempSync(join(tmpdir(), 'book-'));
    try {
      const khuon = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `| II.${n} | \`0${n}-x.md\` | HT${n} | nguồn | vai |`).join('\n');
      writeFileSync(join(goc, 'KHUON.md'), khuon);
      assert.equal(GB.gop(goc).md.split('\n').filter((l) => /\(chưa viết\)/.test(l)).length, 9);
      mkdirSync(join(goc, 'phan-2'));
      writeFileSync(join(goc, 'phan-2', '06-x.md'), muc(6));
      const g1 = GB.gop(goc);
      assert.equal(g1.thieu.length, 8);
      assert.ok(/\*Hình 1 - Giờ giao thương/.test(g1.md) && /\*Hình 2 - Màn cảng/.test(g1.md) && !/Hình II\.6/.test(g1.md));
    } finally { rmSync(goc, { recursive: true }); }
  });
}

// sinh-codex: khung nhỏ dựng tay, kiểm lọc MVP, dịch ID, --kiem bắt lỗi.
{
  const SC2 = await import('./sinh-codex.mjs');
  const T = (rows) => rows.map((r) => r.map((c) => c.replace(/\n/g, '\\n')).join('\t')).join('\n') + '\n';
  const H = ['STT', 'Task', 'Sub Task', 'Short Description', 'Ref'];
  const goc = mkdtempSync(join(tmpdir(), 'codex-'));
  mkdirSync(join(goc, 'gdd', 'sheet'), { recursive: true });
  const w = (f, x) => writeFileSync(join(goc, 'gdd', 'sheet', f), typeof x === 'string' ? x : T(x));
  const itemH = ['STT', 'Item name', 'Type', 'Nguồn nhận', 'Nguồn tiêu', 'Note'];
  w('ITEM LIST.tsv', [itemH, ['1', 'Mảnh vỏ', 'Phế liệu', 'Mảnh trôi', 'Ép tấm', 'Hull Shard. Thường, MVP'], ['2', 'Hợp kim', 'Phế liệu', 'Hòm', 'Sửa', 'Fused Alloy. Hiếm, Sau MVP'], ['3', 'Tấm nén', 'Vật liệu chế', 'RCP-101', 'Sửa', 'Thường, MVP']]);
  w('ITEM LIST.json', JSON.stringify([['RES-101', 'Mảnh vỏ', 'Phế liệu', 'SLV-101', 'RCP-101', 'x'], ['RES-201', 'Hợp kim', 'Phế liệu', 'SLV-201', 'x', 'x'], ['COM-101', 'Tấm nén', 'Vật liệu chế', 'RCP-101', 'UPG-OXY-1, UPG-OXY-2, Hầm sâu (SLV-201), Sửa khoang', 'x']]));
  w('Salvage.tsv', [H, ['1', 'Mảnh trôi', 'Type', 'Điểm khai thác, Vành đai ngoài. Nhãn: MVP', 'r'], ['', '', 'Resource Output', '- Mảnh vỏ: trọng số 60', ''], ['', '', 'Spawn Point', 'Vành đai ngoài. Tối đa 25%', ''], ['2', 'Hầm sâu', 'Type', 'Điểm khai thác, Vành đai trong. Nhãn: Sau MVP', 'r']]);
  w('Salvage.json', JSON.stringify([['SLV-101', 'Mảnh trôi', 'Type', 'x', ''], ['RES-101', 'Mảnh vỏ', 'Type', 'x', ''], ['SLV-201', 'Hầm sâu', 'Type', 'x', '']]));
  w('Recipe.tsv', [H, ['1', 'Ép tấm', 'Type', 'Xưởng', 'r'], ['', '', 'Ingredients', '3 x Mảnh vỏ', ''], ['', '', 'Output', '1 x Tấm nén\nThời gian: 10 giây', '']]);
  w('Recipe.json', JSON.stringify([['RCP-101', 'Ép tấm', 'Type', 'Xưởng', ''], ['', '', 'Ingredients', '3 x RES-101 Mảnh vỏ', '']]));
  w('Enemy.tsv', [H, ['1', 'Luật chung', 'Sát thương', '- Mất Oxy', 'r'], ['2', 'Moth', 'Type', '- Vành đai ngoài\n- Nhãn: MVP\n- Rơi khi hạ: Mô', 'r'], ['3', 'Eel', 'Type', '- Vành đai trong\n- Nhãn: Sau MVP', 'r']]);
  w('Customer.tsv', [H, ['1', 'Loose Bolt (Tàu gom)', 'Type', '- Ai: Tikko, thương nhân người Oru\n- Nhãn: MVP', 'r'], ['', '', 'Order', 'Gọi mọi hàng', ''], ['2', 'Tàu xa', 'Type', '- Ai: Vaeth, thương nhân\n- Nhãn: Sau MVP', 'r'], ['3', 'Khoang trạm', 'Luật', '- Sửa khoang', 'r'], ['', '', 'Kho', '- Chức năng: Chỗ chứa\n- Người vớt: Có sẵn\n- Mở ở chương: 1\n- Nhãn: MVP', ''], ['', '', 'Sinh quyển', '- Chức năng: Nuôi\n- Người vớt: Nhà sinh học\n- Mở ở chương: 2\n- Nhãn: Sau MVP', '']]);
  w('Upgrade.tsv', [H, ['1', 'Bình Oxy', 'Loại', 'Chỉ là số', 'r'], ['', '', 'Bậc 1', 'Oxy 330 lên 450. 930 Tally, vật liệu 26 GTĐ. Mở chương 1. MVP', ''], ['', '', 'Bậc 2', 'Oxy 600. 5000 Tally. Mở chương 2. Sau MVP', ''], ['2', 'Túi đồ', 'Loại', 'Chỉ là số', 'r'], ['', '', 'Bậc 2', 'Túi 126. 5000 Tally. Mở chương 2. Sau MVP', '']]);
  w('Player.tsv', [H, ['1', 'Co-op 1 đến 4 người', 'Type', '- MVP chạy 2 người', 'r'], ['2', 'Hồ sơ nhân vật (tóm tắt cho art)', 'Type', '- 4 preset', 'r']]);
  mkdirSync(join(goc, 'gdd', 'he-thong'), { recursive: true });
  writeFileSync(join(goc, 'gdd', 'he-thong', 'vat-pham.md'), '| RES-101 | Mảnh vỏ / Hull Shard Mk1 | Phế liệu |\n');
  try {
    t('sinh-codex: lọc MVP đúng từng tab, bỏ Sau MVP và hàng luật', () => {
      const r = SC2.dung(goc), dem = (tab) => r.muc.filter((m) => m.tab === tab).length;
      assert.deepEqual(TABS_DEM(r, dem), [2, 1, 1, 2, 2, 1]);
      assert.deepEqual(r.canh, []);
    });
    t('sinh-codex: ID thành tên, công thức lấy từ Recipe, khóa không lọt ra tab Codex', () => {
      const r = SC2.dung(goc), tam = r.muc.find((m) => m.khoa === 'COM-101');
      assert.equal(tam.nguon, 'công thức Ép tấm');
      assert.equal(tam.congthuc, '3 x Mảnh vỏ (10 giây)');
      assert.equal(tam.dungcho, 'nâng cấp Bình Oxy bậc 1, Sửa khoang'); // bậc 2 và Hầm sâu (Sau MVP) bị lọc khỏi ô
      assert.equal(r.muc.find((m) => m.khoa === 'RES-101').ten_en, 'Hull Shard Mk1'); // tên Anh lấy từ vat-pham.md
      assert.equal(tam.congthuc, '3 x Mảnh vỏ (10 giây)');
      const tabs = SC2.ghiTab(r.muc, new Map([['RES-101', 'Lời mẫu.']]));
      assert.ok(tabs.every((x) => !/COM-101|RES-101|SLV-101/.test(x.text)));
      assert.ok(tabs[0].text.split('\n')[1].includes('Lời mẫu.'));
      assert.equal(tabs[0].text.split('\n')[0], SC2.COT.join('\t'));
    });
    t('sinh-codex: lọc Sau MVP theo nhãn nguồn, giữ dấu phẩy thập phân', () => {
      const r = SC2.dung(goc), tam = r.muc.find((m) => m.khoa === 'COM-101');
      assert.ok(!/Hầm sâu|bậc 2|SLV-201/.test(tam.nguon + tam.congthuc + tam.dungcho));
      const sau = { re: /(?<![\p{L}\d-])(?:Hầm sâu)(?![\p{L}\d])/u };
      assert.equal(SC2.locSau('dùng 1,5 giây, Hầm sâu, Kho', sau), 'dùng 1,5 giây, Kho');
    });
    t('sinh-codex: --kiem bắt thiếu, thừa, quá dài, chữ số, gạch dài, chấm phẩy', () => {
      const { muc } = SC2.dung(goc), ok1 = new Map(muc.map((m) => [m.khoa, 'Một câu gọn.']));
      assert.deepEqual(SC2.kiem(muc, ok1), []);
      const x = new Map(ok1);
      x.delete('RES-101'); x.set('KHÔNG-CÓ', 'Thừa.'); x.set('COM-101', 'a'.repeat(201)); x.set('Moth', 'Có 3 con.'); x.set('Kho', 'Dài — thật.'); x.set('Tikko', 'Hai ý; một câu.');
      const e = SC2.kiem(muc, x).join('\n');
      for (const can of ['Thiếu lời: Vật phẩm / RES-101', 'Lời thừa', 'quá 200', 'chữ số: Moth', 'gạch dài: Kho', 'chấm phẩy: Tikko']) assert.ok(e.includes(can), 'thiếu bắt: ' + can);
      assert.equal(SC2.kiem(muc, null).length, 1);
    });
  } finally { rmSync(goc, { recursive: true }); }
  function TABS_DEM(r, dem) { return SC2.TABS.map((tab) => dem(tab)); }
}

// xuat-wiki: ghép nhiều bảng vào một nhân vật theo Mã và theo bí danh, tách tên phụ, bắt khuôn thiếu chỗ dữ liệu.
t('xuat-wiki: ghép bảng theo Mã và theo tên, tách tên phụ', () => {
  const hs = '### 2b.2 Người vớt\nGhi chú nhóm.\n\n| Mã | Tên | Màu nhận diện | Nhãn |\n|---|---|---|---|\n| RS-3 | Rafael Ortega (Rafa) | Đỏ `#B8665C` | Sau MVP |\n\n'
    + '| Tên | Chương |\n|---|---|\n| Rafa | 2 |\n\n### 2b.4 The Wardens\n| Mã | Tên | Nhãn |\n|---|---|---|\n| WD-P1 | Daskel, danh xưng First Warden | Sau MVP |\n';
  const l = trichNhanVat(hs, '');
  const g = (ten) => l.nhom.find((x) => x.ten === ten);
  const rs = g('Người vớt').muc[0];
  assert.equal(rs.ten, 'Rafael Ortega'); assert.equal(rs.tenPhu, 'Rafa'); assert.equal(rs.mau, '#B8665C');
  assert.deepEqual(rs.phan.flatMap((p) => p.truong).find(([h]) => h === 'Chương'), ['Chương', '2']);
  assert.deepEqual(g('Người vớt').ghiChu, ['Ghi chú nhóm.']);
  const wd = g('The Wardens').muc[0];
  assert.equal(wd.ma, 'WD-P1'); assert.equal(wd.ten, 'Daskel'); assert.equal(wd.tenPhu, 'danh xưng First Warden');
  assert.match(dungWiki('<script>const D = /*DATA*/null</script>', [l]), /"Rafael Ortega"/);
  assert.throws(() => dungWiki('<html>', [l]), /DATA/);
});
t('xuat-wiki: cột khóa không phải cột đầu, ô nhiều mã, mã lặp thành bảng con, nguồn phụ chỉ ghép', () => {
  const chinh = '### Danh mục\n| ID | Tên | Dải | Nhãn |\n|---|---|---|---|\n| DL-G01 | Driftmoth | Vành đai ngoài | MVP |\n| DL-G03 | Latchjaw | Vành đai ngoài | Sau MVP |\n\n'
    + '### Đòn\n| Loài | Đòn | DMG |\n|---|---|---|\n| DL-G03 | Đớp | 12 |\n| DL-G03 | Cắn | 5 |\n\n'
    + '### Di chuyển\n| Loài | Tốc độ |\n|---|---|\n| DL-G01, DL-G03 (Hiền) | 1,5 |\n';
  const phu = '### Danh sách tham chiếu sinh từ script\n- Loài Driftlife và hệ số (ghi chú). Cột Số\n\n| Số | Mã gd-combat | Hệ số k |\n|---|---|---|\n| 111 | DL-G01 | 0,45 |\n| 115 | DL-M05 | 0,5 |\n';
  const l = trichDriftlife(chinh, phu);
  const ds = l.nhom.flatMap((g) => g.muc);
  assert.deepEqual(ds.map((m) => m.ma), ['DL-G01', 'DL-G03']);
  const [moth, jaw] = ds;
  assert.deepEqual(moth.phan.map((p) => p.ten), ['Danh mục', 'Di chuyển', 'Loài Driftlife và hệ số']);
  assert.deepEqual(jaw.phan.find((p) => p.ten === 'Di chuyển').truong, [['Tốc độ', '1,5']]);
  assert.deepEqual(jaw.bangCon, [{ ten: 'Đòn', head: ['Đòn', 'DMG'], rows: [['Đớp', '12'], ['Cắn', '5']] }]);
  assert.equal(l.nhom[0].ten, 'Vành đai ngoài');
});
t('xuat-wiki: bản tra cứu loại trường nội bộ và giữ mã để dẫn sang mục liên quan', () => {
  const muc = (ma, truong, tenPhu = '') => ({ ma, ten: ma, tenPhu, nhan: 'MVP', anh: '', phan: [{ ten: 'Nguồn', truong }] });
  const loai = (id, ...muc) => ({ id, ten: id, nhom: [{ ten: 'Nhóm', muc, ghiChu: ['Ghi chú nội bộ'] }] });
  const ds = rutGonWiki([
    loai('nhan-vat',
      muc('PC-1', [['Tên, quốc gia', 'Nguyễn Việt, Việt Nam'], ['Tỉ lệ preset', '1,2'], ['3 nét tính cách', 'Nhiệt huyết']]),
      muc('TR-2', [['Chủng', 'Sennari']], 'Tên giả để lộ danh tính')),
    loai('driftlife', muc('DL-G01', [['Sinh lực', '10'], ['Bắt sống', 'Có'], ['Khi bắt hoặc sinh thiết', 'LIV-111']])),
    loai('vat-pham',
      muc('SLV-101', [['Bảng rơi (ID, trọng số, số lượng mỗi lần)', 'RES-101 w60 x1, RES-102 w40 x1'], ['GTĐ kỳ vọng', '1,1']]),
      muc('RES-101', [['Nguồn nhận', 'SLV-101 (gd-world)'], ['Nguồn tiêu', 'Sửa khoang (tram-va-cang.md mục 2.6c)'], ['Khối', '1']])),
  ]).flatMap((l) => l.nhom[0].muc);
  const truong = (m) => m.phan.flatMap((p) => p.truong);
  assert.deepEqual(truong(ds[0]), [['Quốc gia', 'Việt Nam'], ['Tính cách', 'Nhiệt huyết']]);
  assert.equal(ds[1].tenPhu, '');
  assert.deepEqual(truong(ds[2]), [['Bắt sống', 'Có'], ['Khi bắt hoặc sinh thiết', 'LIV-111']]);
  assert.deepEqual(truong(ds[3]), [['Có thể nhận', 'RES-101, RES-102']]);
  assert.deepEqual(truong(ds[4]), [['Cách nhận', 'SLV-101'], ['Dùng để', 'Sửa khoang'], ['Khối', '1']]);
});
t('xuat-wiki: bản Artifact bỏ thẻ khung, body thành div, ảnh về anh/', () => {
  const html = '<!doctype html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="x">\n<title>W</title>\n</head>\n<body class="a b">\n<img src="../../../art/C/05-nhan-vat/demo-pc/pc1.webp">\n</body>\n</html>\n';
  const ra = choArtifact(html);
  assert.ok(ra.startsWith('<title>W</title>'));
  assert.ok(ra.includes('<div class="a b">') && ra.includes('src="anh/pc1.webp"'));
  assert.ok(!/<(html|head|body|meta)\b/i.test(ra));
});

const [greyboxThat, ...greyboxHong] = await greybox;
const anh = await bangAnh;
t('hình Demo web: bảng ảnh khớp khai báo của Art, đủ file, dưới 12 MB', () => assert.equal(anh.ma, 0, anh.ra));
const dau = await seedDau;
t('chuyến đầu của người mới: map chọn sẵn còn đủ phế liệu, quặng, hòm, Driftmoth gần cửa khí', () => assert.equal(dau.ma, 0, dau.ra));
const dangA = await hinhDangA;
t('map dáng A: file của web khớp nguồn của gd-world, bờ kín, mọi ngách tới được', () => assert.equal(dangA.ma, 0, dangA.ra));
const [thuDangA, ...seedDangA] = await mapDangA;
t('map dáng A: 40 seed ghép được, ngách, Beacon, Cache, khe 3 u đều đúng luật', () => seedDangA.forEach((r) => assert.equal(r.ma, 0, r.ra)));
t('map dáng A: cổng bắt đủ các ca làm hỏng cố ý', () => assert.equal(thuDangA.ma, 0, thuDangA.ra));
t('kiem-greybox: dữ liệu map đang dùng 0 lỗi', () => assert.equal(greyboxThat.ma, 0, greyboxThat.ra));
t('kiem-greybox: bắt đủ các ca làm hỏng cố ý', () => greyboxHong.forEach((r) => assert.equal(r.ma, 0, r.ra)));

console.log(`\n${ok} phép kiểm ĐẠT.`);
