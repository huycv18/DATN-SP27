// GD-154: mảnh giao diện điện thoại (anh/ui/dt-*.webp, cỡ và phần cắt ở anh/ui/khai-bao-dt.json) thành biến CSS --dt-*
// trên phần tử có lớp dt-anh. Điện thoại lấy từ gói hình nhẹ tranh-man, không xin file lẻ. PC không gọi nên không tải.
import { urlHinh } from './hinh-vat.mjs';

/** Tên file trong anh/ui, không đuôi. Thêm mảnh mới vào đây, test/dt.test.mjs soát có file. */
export const MANH_DT = [
  'dt-khung-bat', 'dt-khung-ngan', 'dt-khung-hong', 'dt-khung-nap', 'dt-o-co', 'dt-o-chon', 'dt-o-trong', 'dt-nhan', 'dt-chet',
  'dt-dai-ranh', 'dt-dai-nga', 'dt-dai-cam', 'dt-dai-day', 'dt-dai-khoa', 'dt-quai', 'dt-khoa-cai', 'dt-ba-lo', 'dt-ba-lo-rong',
  'dt-nut-thuong', 'dt-nut-bam', 'dt-nut-khoa', 'dt-nut-vai-thuong', 'dt-nut-vai-bam', 'dt-the-chon', 'dt-the-ngang', 'dt-the-ngang-chon',
  'dt-tru-thuong', 'dt-tru-khoa', 'dt-cong-thuong', 'dt-cong-khoa', 'dt-h-tha',
  'sao-dac', 'huy-hieu-can-sua', 'huy-hieu-khoa', 'dau-chon',
  // HUD bay
  'dt-oxy-vo-du', 'dt-oxy-vo-nguy', 'dt-oxy-khi-du', 'dt-oxy-khi-thap', 'dt-oxy-khi-nguy', 'dt-tam', 'dt-tam-tron',
  'dt-de-nghi', 'dt-de-giu', 'dt-num-bay-nghi', 'dt-num-bay-giu', 'dt-num-ngam-nghi', 'dt-num-ngam-giu',
  'dt-dash', 'dt-dash-khoa', 'dt-chay-tat', 'dt-chay-bat', 'dt-nut-tui-thuong', 'dt-nut-tui-day', 'dt-day', 'dt-dai-lung', 'dt-dc-thuong', 'dt-dc-cam', 'dt-dc-trong',
  'dt-h-nhat', 'dt-h-bat', 'dt-h-mo', 'dt-h-keo', 'dt-h-nguon', 'dt-h-ve', 'dt-h-cong',
];

export const DONG_HO_DT = `
.ui-goc.dt-may .ui-tram .ten{position:absolute;left:calc((max(32px,env(safe-area-inset-left)) + 2px)*var(--px));top:calc((env(safe-area-inset-top) - 4px)*var(--px));margin:0}
.ui-goc.dt-may .ui-tram .ten h1{display:none}
.ui-goc.dt-may .dong-ho{--co:calc(1px*var(--px))}
.ui-goc.dt-may .ui-tram .ui-dau{left:0;top:0;height:calc(48px*var(--px));right:calc(max(32px,env(safe-area-inset-right))*var(--px))}
.ui-goc.dt-may .ui-tram .ui-dau .ui-dam{font-size:calc(16px*var(--px))}
`;

let xong = null;
/** Gọi ở lần dùng đầu, lúc đó bảng hình (và gói nhẹ) đã sẵn. */
export function napManhDt(doc = document) {
  xong ??= Promise.all(MANH_DT.map(async (t) => `--${t}:url("${await urlHinh(`ui/${t}.webp`)}")`))
    .then((ds) => doc.head.append(Object.assign(doc.createElement('style'), { textContent: `.dt-anh{${ds.join(';')}}` })));
  return xong;
}
