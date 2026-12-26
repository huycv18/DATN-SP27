// Sinh ban-giao/unity/loi-thoai.md từ thoại đang chạy trong bản web (GD-141). Đổi thoại thì chạy lại, không sửa tay file kia.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { CANH, NOI, BONG_BONG, THE_CHUONG_1 } from '../greybox-web/src/data/thoai.mjs';
import { NHOM, CACH_NHOM } from '../greybox-web/src/am-thanh/giong.mjs';
import { cauThoai } from './am-thanh/xuat-unity.mjs';

const G = new URL('../', import.meta.url);
const giong = new Set(readdirSync(new URL('am-thanh/goc/giong/', G)).filter((f) => f.endsWith('.wav')).map((f) => f.slice(0, -4)));
const kich = cauThoai();
const anh = new Map(readFileSync(new URL('gdd/he-thong/cot-truyen.md', G), 'utf8').split(/\r?\n/).map((d) => d.split('|').map((o) => o.trim())).filter((o) => /^\d+$/.test(o[1]) && /^VO_/.test(o[3])).map((o) => [o[3], o[6]]));

const LUC = {
  'UI-05': 'Cảnh tỉnh dậy, mở đầu game', 'C1.4': 'Đánh thức Ingrid xong', 'sua-KH05': 'Nộp đủ vật liệu sửa Xưởng', 'C1.6': 'Đánh thức Linh xong',
  'C1.7': 'Lời gọi đầu tiên, khi Phòng Liên lạc và Cảng đã sửa', 'khen-mau': 'Lần đầu mang về trạm một mẫu sống ba sao, khi Ingrid đã tỉnh', 'C1.8': 'Hết phiên bán đầu tiên có giao được hàng', 'C1.9': 'Cảnh đóng chương 1',
};
const LUC_NHOM = {
  oxyThap: 'Oxy xuống 50%', oxyCan: 'Oxy xuống 25%, rồi 10%', monXong: 'Giờ giao thương, món làm xong', quaNong: 'Giờ giao thương, máy quá nóng',
  tauToi: 'Tàu mới tới', sapDi: 'Tàu còn 25% kiên nhẫn, mỗi tàu nhắc một lần', tikkoDung: 'Giao đúng cho Tikko', tikkoCho: 'Tikko còn một nửa kiên nhẫn, mỗi lượt ghé nhắc một lần',
};
const LUC_NOI = {
  NOI_ING_04: 'Đã hạ Scrapmaw, chưa có van tiết lưu', NOI_ING_03: 'Tikko đã kể về lõi (C1.8), chưa hạ Scrapmaw', NOI_ING_02: 'Xưởng đã chạy', NOI_ING_01: 'Xưởng chưa sửa',
  NOI_LIN_04: 'Đã hạ Scrapmaw', NOI_LIN_03: 'Cảng đã sửa, đang là pha Tối', NOI_LIN_02: 'Cảng đã sửa, chưa tới Tối', NOI_LIN_01: 'Chưa sửa Phòng Liên lạc hoặc Cảng',
};
const can = (bang, ma) => { if (!bang[ma]) throw new Error(`Chưa ghi lúc nào hiện của ${ma}`); return bang[ma]; };
const coGiong = (ma) => (giong.has(ma) ? `\`Giong/${ma}.wav\`` : 'chưa có');
const MAT = { met: 'mệt', tap_trung: 'tập trung', buc: 'bực', vui: 'vui', boi_roi: 'bối rối', lo: 'lo', lich_su: 'lịch sự' };
const mat = (m) => { if (m && !MAT[m]) throw new Error(`Chưa dịch nét mặt ${m}`); return m ? `${MAT[m]} (\`${m}\`)` : 'thường'; };

const daGhi = new Set();
const ghi = (ma) => { if (daGhi.has(ma)) throw new Error(`Trùng ${ma}`); daGhi.add(ma); return ma; };
const ra = ['# Lời thoại chương 1', '', 'Đủ mọi câu nhân vật nói trong chương 1, đúng chữ đang chạy ở bản web. File này do script ghi. Cột Giọng trỏ vào `05_AmThanh/`. Chữ trên giao diện nằm ở `strings.tsv`.', '',
  '## 1. Thoại trong cảnh', '', `Hiện từng câu trong khung thoại, có chân dung, bấm để sang câu. Mỗi cảnh chạy một lần, hai cảnh cùng tới thì xếp hàng. Riêng cảnh tỉnh dậy là dòng radio, không chân dung. Sau cảnh đó hiện thẻ "${THE_CHUONG_1}".`, ''];
for (const [k, ds] of Object.entries(CANH)) {
  ra.push(`### ${can(LUC, k)} (\`${k}\`)`, '', '| Mã | Người nói | Câu | Tiếng Anh | Nét mặt | Giọng |', '|---|---|---|---|---|---|',
    ...ds.map((c) => `| ${ghi(c.ma)} | ${c.ten} | ${c.cau} | ${anh.get(c.ma) ?? 'chưa có'} | ${mat(c.mat)} | ${coGiong(c.ma)} |`), '');
}
ra.push('## 2. Bong bóng ở cảng', '', 'Hiện lúc giao xong đơn hướng dẫn của Tikko, không dừng phiên bán.', '', '| Mã | Người nói | Câu | Giọng |', '|---|---|---|---|',
  ...Object.values(BONG_BONG).map((c) => `| ${ghi(c.ma)} | ${c.ten} | ${c.cau} | ${coGiong(c.ma)} |`), '',
  '## 3. Nói chuyện trên trạm', '', 'Người chơi tới gần Ingrid hoặc Linh rồi bấm nói chuyện. Xét từ trên xuống, lấy câu đầu tiên hợp điều kiện và khác câu vừa nói. Không còn câu nào khác thì nói lại câu hợp nhất.', '',
  '| Mã | Người nói | Khi nào | Câu | Giọng |', '|---|---|---|---|---|', ...Object.values(NOI).flat().map((c) => `| ${ghi(c.ma)} | ${c.ten} | ${can(LUC_NOI, c.ma)} | ${c.cau} | ${coGiong(c.ma)} |`), '',
  '## 4. Câu ngắn theo tình huống', '', `Chỉ có tiếng, không có khung thoại. Mỗi lần chọn ngẫu nhiên một câu trong nhóm, không lặp câu vừa nói. Hai câu cùng nhóm cách nhau ${CACH_NHOM} giây. Đang có thoại trong cảnh hoặc giọng khác thì bỏ qua.`, '',
  '| Mã | Người nói | Khi nào | Câu | Giọng |', '|---|---|---|---|---|');
for (const [n, ds] of Object.entries(NHOM)) for (const ma of ds) ra.push(`| ${ghi(ma)} | ${kich.get(ma).nguoi} | ${can(LUC_NHOM, n)} | ${kich.get(ma).loi} | ${coGiong(ma)} |`);
const sot = [...giong].filter((m) => !daGhi.has(m));
if (sot.length) throw new Error(`Có giọng mà không có trong file: ${sot}`);
ra.push('', '## 5. Chưa có', '', `- Giọng cho ${[...daGhi].filter((m) => !giong.has(m)).length} câu ghi "chưa có" ở trên.`, '- Tiếng Anh cho các câu ghi "chưa có" và cho mục 2, 3, 4.', '- Lời thoại chương 2 trở đi. Mạch truyện có ở `cot-truyen.md`.', '');
writeFileSync(new URL('ban-giao/unity/loi-thoai.md', G), ra.join('\n'));
console.log(`${daGhi.size} câu, ${giong.size} có giọng`);
