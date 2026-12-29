// GD-154: mảnh giao diện điện thoại (anh/ui/dt-*.webp, cỡ và phần cắt ở anh/ui/khai-bao-dt.json) thành biến CSS --dt-*
// trên phần tử có lớp dt-anh. Điện thoại lấy từ gói hình nhẹ tranh-man, không xin file lẻ. PC không gọi nên không tải.
import { el } from './bo.mjs';
import { urlHinh } from './hinh-vat.mjs';

/** Tên file trong anh/ui, không đuôi. Thêm mảnh mới vào đây, test/dt.test.mjs soát có file. */
export const MANH_DT = [
  'dt-khung-bat', 'dt-khung-ngan', 'dt-khung-hong', 'dt-khung-nap', 'dt-o-co', 'dt-o-chon', 'dt-o-trong', 'dt-nhan', 'dt-chet',
  'dt-dai-ranh', 'dt-dai-nga', 'dt-dai-cam', 'dt-dai-day', 'dt-dai-khoa', 'dt-quai', 'dt-khoa-cai', 'dt-ba-lo', 'dt-ba-lo-rong',
  'dt-nut-thuong', 'dt-nut-bam', 'dt-nut-khoa', 'dt-nut-vai-thuong', 'dt-nut-vai-bam',
  'dt-tru-thuong', 'dt-tru-khoa', 'dt-cong-thuong', 'dt-cong-khoa', 'dt-h-tha',
  'sao-dac', 'huy-hieu-can-sua', 'huy-hieu-khoa',
];

let xong = null;
/** Gọi ở lần dùng đầu, lúc đó bảng hình (và gói nhẹ) đã sẵn. */
export function napManhDt(doc = document) {
  xong ??= Promise.all(MANH_DT.map(async (t) => `--${t}:url("${await urlHinh(`ui/${t}.webp`)}")`))
    .then((ds) => doc.head.append(el('style', null, `.dt-anh{${ds.join(';')}}`)));
  return xong;
}
