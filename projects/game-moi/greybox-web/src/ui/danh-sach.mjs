// Màn có trang xem mẫu và được kiemUi() chạy qua. Thêm màn: thêm một dòng import và tên vào MAN.
// Mỗi module: id, dung(mo, lam), mau { 'tên trạng thái': mô hình }, hud: true nếu vẽ ở lớp HUD.
import * as kho from './man/kho.mjs';
import * as hud from './hud.mjs';
import * as cargo from './man/cargo.mjs';
import * as manMoDau from './man/mo-dau.mjs';
import * as manTram from '../tram/hud.mjs';
import * as manCuaKhi from './man/cua-khi.mjs';
import * as manXuong from './man/xuong.mjs';
import * as manShop from './man/shop.mjs';
import * as manKhoang from './man/khoang.mjs';
import * as manSoTay from './man/so-tay.mjs';
import * as manKetChuyen from './man/ket-chuyen.mjs';
import * as manNgu from './man/ngu.mjs';
import * as manTamDung from './man/tam-dung.mjs';
import * as manBanDo from './man/ban-do.mjs';
import * as manHetChuong from './man/het-chuong.mjs';
import * as manBuoiToi from './man/buoi-toi.mjs';
import * as manChuanBi from './man/chuan-bi-ban.mjs';
import * as manCang from './man/cang.mjs';
import * as manBaoCaoPhien from './man/bao-cao.mjs';
import * as manTinhDay from './man/tinh-day.mjs';
import * as manThoai from './man/thoai.mjs';
import * as manCaiDat from './man/cai-dat.mjs';

export const MAN = [kho, hud, cargo, manMoDau, manTram, manCuaKhi, manXuong, manShop, manKhoang, manSoTay, manKetChuyen, manNgu, manTamDung, manBanDo, manHetChuong, manBuoiToi, manChuanBi, manCang, manBaoCaoPhien, manTinhDay, manThoai, manCaiDat];
