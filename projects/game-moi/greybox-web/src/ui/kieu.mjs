// CSS của bộ khung. Màu và cỡ lấy từ biến trong mau.mjs.
import { bienCss, PHONG, PHONG_HUD } from './mau.mjs';

// Montserrat (Lead chọn 2026-12-24, OFL, giấy phép ở phong/). Một file cho mọi độ đậm, rút gọn bằng tools/rut-phong.py từ tools/phong-goc/.
const NET_SO = 'anh/menu/menu-gach-cam.webp'; // gom.mjs chép cả anh/menu, không qua bảng hình
const NAP_PHONG = '@font-face{font-family:Montserrat;font-weight:100 900;font-display:swap;src:url(phong/montserrat.woff) format("woff")}';

const hinhUi = (ten) => `anh/ui/${ten}.webp`; // gom.mjs thay dòng này để nhúng hình vào bản đóng gói
// Khung kéo giãn của Art (anh/ui/khai-bao-ui*.json). lat: phần cắt, tran: phần hình tràn ra ngoài hộp.
// Viền CSS vẫn dày 2 px nên thay hình không làm xê dịch bố cục. Màu nền lót bên dưới để hình chưa tải xong vẫn đọc được chữ.
const vien = (ten, lat, tran, ruot = true) => {
  const px = String(lat).split(' ').map((v) => `${v}px`).join(' ');
  return `border:2px solid transparent;border-image:url(${hinhUi(ten)}) ${lat}${ruot ? ' fill' : ''}/${px}/${tran}px round`;
};
const nut = (ten) => ['thuong', 'tro', 'bam', 'khoa'].map((t) => vien(`nut-${ten}-${t}`, 24, 10));
const [PHU, PHU_TRO, PHU_BAM, KHOA] = nut('phu');
const [CHINH, CHINH_TRO, CHINH_BAM] = nut('chinh');
const [NGUY, NGUY_TRO, NGUY_BAM] = nut('canh-bao');
export const KHUNG_NUT_PHU = PHU; // nút chạm ở trạm mang cùng khung với nút phụ (ui/cham.mjs)
const TRANG = '--ui-chu:var(--ui-muc);--ui-chu-phu:var(--ui-muc-phu);--ui-nguy:var(--ui-thieu-trang);--ui-dat:var(--ui-dat-trang);color:var(--ui-muc);background-color:var(--ui-trang)';

export const KIEU = `${NAP_PHONG}
.ui-goc{${bienCss()};position:absolute;left:0;top:0;transform-origin:0 0;z-index:30;pointer-events:none;width:var(--ui-co-rong);height:var(--ui-co-cao);
  color:var(--ui-chu);font:500 var(--ui-co-chu)/1.4 ${PHONG};font-variant-numeric:tabular-nums;text-align:left}
.ui-goc.noi{position:fixed}
.ui-goc *{box-sizing:border-box;margin:0;padding:0}
.ui-hud,.ui-man-lop{position:absolute;inset:0}
.ui-hud{pointer-events:none}
.ui-man-lop{pointer-events:auto}
/* Nút X (GD-205, hình Art 43-chi-duong): 59 x 61 px màn thật thì phần thấy được đúng 48. .ui-man được kéo vào giữa trên màn rộng nên trừ --ria để bám mép. */
/* Ba lớp .ui-x để thắng luật button{background:none} của màn điện thoại (man-dt, tui, cham). */
.ui-x.ui-x.ui-x{border:0;padding:0;background:url(anh/ui/nut-dong-thuong.webp) center/100% 100% no-repeat;cursor:pointer;pointer-events:auto;touch-action:manipulation}
.ui-x.ui-x.ui-x:hover{background-image:url(anh/ui/nut-dong-tro.webp)}.ui-x.ui-x.ui-x:active{background-image:url(anh/ui/nut-dong-bam.webp)}
.ui-goc .ui-x{position:absolute;z-index:6;width:calc(59px*var(--px,1));height:calc(61px*var(--px,1));top:calc(max(4px,env(safe-area-inset-top))*var(--px,1));right:calc(max(4px,env(safe-area-inset-right))*var(--px,1) - var(--ria,0px))}
/* Hộp nhỏ: tâm nút lùi 20 px vào từ góc hộp. */
.ui-goc .ui-hop .ui-x{top:calc(-10px*var(--px,1));right:calc(-10px*var(--px,1))}
.ui-goc .ui-hop:has(.ui-x){padding-right:calc(52px*var(--px,1))}
.ui-man:has(>.ui-dau .ui-x) .ui-phai{margin-right:max(0px,calc(66px*var(--px,1) - var(--ria,0px)))}
.ui-man-lop:empty{display:none}

.ui-man{position:absolute;inset:0;display:flex;flex-direction:column;gap:var(--ui-co-giua-panel);padding:var(--ui-co-le-doc) var(--ui-co-le-ngang);background:var(--ui-nen-mo)}
.ui-dau{display:flex;align-items:center;gap:32px;min-height:64px}
.ui-dau h1{font-size:var(--ui-co-ten);line-height:1.2;font-weight:700}
.ui-phu{color:var(--ui-chu-phu)}
.ui-phai{margin-left:auto;display:flex;align-items:center;gap:24px}
.ui-than{flex:1;min-height:0;display:flex;gap:var(--ui-co-giua-panel)}
.ui-chan{display:flex;justify-content:flex-end;min-height:80px}
.ui-chan .ui-nut{width:418px;min-height:72px;font-size:26px}
.ui-chan .ui-nut-bao{flex-direction:row-reverse;align-items:center;gap:24px}
.ui-chan .ui-ly-do{font-size:var(--ui-co-chu)}

.ui-panel{position:relative;flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:16px;padding:var(--ui-co-trong-panel);
  background:var(--ui-panel);background-clip:padding-box;border-radius:20px;${vien('khung-phu', 48, 6)}}
.ui-panel.trang,.ui-hop{${TRANG};background-clip:padding-box;${vien('khung-chinh', 48, 6)}}
.ui-panel h2{font-size:var(--ui-co-panel);line-height:1.3;font-weight:600}
.ui-panel-than{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;margin:0 -14px;padding:14px;scrollbar-color:var(--ui-vien-nut) transparent}

.ui-nut,.ui-hang-nut,.ui-the-nut{position:relative;font:inherit;cursor:pointer}
.ui-nut{min-height:var(--ui-co-nut);padding:8px 24px;display:inline-flex;align-items:center;justify-content:center;gap:12px;font-weight:600;
  color:var(--ui-muc);background:var(--ui-trang);background-clip:padding-box;border-radius:10px;${PHU}}
.ui-nut:hover{${PHU_TRO};transform:translateY(-4px)}
.ui-nut:active{${PHU_BAM};transform:none}
.ui-nut:active>*{transform:translateY(3px)}
.ui-nut.chinh{background-color:var(--ui-amber);font-weight:700;${CHINH}}
.ui-nut.chinh:hover{${CHINH_TRO}}
.ui-nut.chinh:active{${CHINH_BAM}}
.ui-nut.nguy{${NGUY}}
.ui-nut.nguy:hover{${NGUY_TRO}}
.ui-nut.nguy:active{${NGUY_BAM}}
.ui-nut.dang-chon{background-color:var(--ui-amber);${CHINH}}
.ui-nut:disabled{background-color:var(--ui-chu-phu);cursor:default;transform:none;${KHOA}}
.ui-nut:disabled>*{transform:none}
.ui-nut:disabled::before{content:'';width:28px;height:28px;flex:none;background:url(anh/ui/huy-hieu-khoa.webp) center/contain no-repeat}
.ui-nut-bao{display:inline-flex;flex-direction:column;align-items:flex-start;gap:8px}
.ui-ly-do{font-size:var(--ui-co-phu);color:var(--ui-chu)}
.ui-goc kbd{font:inherit;font-size:var(--ui-co-phu);line-height:1;font-weight:700;display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:38px;padding:0 9px 5px;color:var(--ui-muc);
  background:var(--ui-trang);background-clip:padding-box;border-radius:9px;${vien('phim-dai', 16, 4)}}
.ui-goc button:focus,.ui-goc input:focus{outline:0}
.ui-goc button:focus::after{content:'';position:absolute;inset:-2px;pointer-events:none;border:2px solid transparent;border-image:url(anh/ui/focus.webp) 40/40px/12px stretch}
.ui-goc .dau{display:inline-block;width:32px;height:32px;margin:-6px 8px -6px 0;vertical-align:middle;background:url(anh/ui/huy-hieu-du.webp) center/contain no-repeat}
.ui-goc .dau.thieu{background-image:url(anh/ui/huy-hieu-thieu-navy.webp)}
.ui-goc .trang .dau.thieu,.ui-goc .ui-hop .dau.thieu{background-image:url(anh/ui/huy-hieu-thieu.webp)}

.ui-hang,.ui-hang-nut{position:relative;display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;min-height:60px;
  padding:8px 18px;color:var(--ui-chu);background:var(--ui-o);background-clip:padding-box;border-radius:10px;text-align:left;${vien('dong-thuong', 24, 4)}}
.ui-hang-nut:hover{${vien('dong-tro', 24, 4)}}
.ui-hang .gia-tri,.ui-hang-nut .gia-tri{flex:none;font-weight:600}
.ui-hang.dat .gia-tri,.ui-hang-nut.dat .gia-tri{color:var(--ui-dat)}
.ui-hang.thieu .gia-tri,.ui-hang-nut.thieu .gia-tri{color:var(--ui-nguy)}
.ui-hang.dang-chon,.ui-hang-nut.dang-chon{--ui-dat:var(--ui-dat-trang);--ui-nguy:var(--ui-thieu-trang);color:var(--ui-muc);background-color:var(--ui-trang);${vien('dong-chon', 24, 4)}}
.dang-chon.ui-hang::before,.dang-chon.ui-hang-nut::before{content:'';position:absolute;left:-11px;top:50%;width:24px;height:30px;margin-top:-15px;background:url(anh/ui/dau-chon.webp)}
/* Trên khung trắng không dùng dòng navy: chỉ một đường may ngăn dòng. */
.trang .ui-hang,.ui-hop .ui-hang{background:none;border:0;border-image:none;border-bottom:2px dashed var(--ui-chu-phu);border-radius:0;min-height:52px;padding:6px 4px}

.ui-luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:20px 16px;align-content:start}
.ui-the,.ui-the-nut{display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:12px;min-width:0;text-align:left;
  color:var(--ui-chu);background:var(--ui-o);background-clip:padding-box;border-radius:10px;${vien('o-vat-pham-co', 26, 10)}}
.ui-the .hinh,.ui-the-nut .hinh{min-height:104px;display:flex;flex-direction:column;gap:4px;align-items:center;justify-content:center;padding:8px;text-align:center;overflow-wrap:anywhere}
.ui-icon{width:40px;height:40px;object-fit:contain;flex:none}
.ui-icon-to{width:88px;height:88px;object-fit:contain}
.ui-khoang{width:100%;height:104px;object-fit:contain}
.ui-chan-dung.vat{object-fit:contain;object-position:center;padding:24px}
.ui-khoang-to{display:block;max-width:100%;height:300px;margin:0 auto;object-fit:contain}
.ui-chan-dung{width:220px;height:220px;object-fit:cover;object-position:top;border-radius:var(--ui-co-bo);border:var(--ui-co-vien) solid var(--ui-vien-nut);background:var(--ui-o);flex:none}
.ui-nen-tranh{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1}
.ui-bang-phim{display:flex;gap:14px;align-items:center;min-height:42px}
.ui-bang-phim span:first-child{display:flex;gap:8px}
.ui-chi-dan{position:absolute;left:50%;bottom:236px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;white-space:nowrap;pointer-events:none;
  padding:10px 40px;font-size:26px;font-weight:600;color:var(--ui-chu);background:var(--ui-panel);background-clip:padding-box;border-radius:14px;z-index:5;${vien('the-ten', '24 34', 8)}}
.ui-chi-dan[hidden]{display:none}
.ui-goc:has(>.ui-chi-dan:not([hidden])) .ui-hud-ten{visibility:hidden}
.ui-goc:has(>.ui-chi-dan:not([hidden])) .ui-hud-duoi>.ui-hud-the{margin-bottom:138px}
.ui-sao{display:inline-flex;gap:2px;vertical-align:-3px}
.ui-sao i{width:22px;height:22px;background:url(anh/ui/sao-dac.webp) center/contain no-repeat}
.ui-sao i.rong{background-image:url(anh/ui/sao-rong.webp)}
.ui-chi-dan[data-o=man],.ui-chi-dan[data-o=tram]{bottom:20px}
.ui-chi-dan[data-o=cang]{bottom:54px;left:calc(1310px + var(--ria,0px))} /* giữa phần còn lại bên phải bảng Fabricator (canvas, render/cang-hud.mjs BANG), câu dài không đè số trên bảng */
.ui-goc:has(>.ui-chi-dan:not([hidden])) .ui-cang-goi{display:none}
.ui-chi-dan.canh{color:var(--ui-canh-bao)}
/* Màn chạm: 14 px thật (--px ở lop.mjs). Lúc bay đứng trên cả tam giác của ô dụng cụ đang cầm (ui/cham.mjs .dt-o). */
/* Cảng trên điện thoại (GD-190): menu còn lại là một hàng ngang sát đáy bên phải vùng cần trái, câu chỉ dẫn đứng bên phải hàng đó. */
html.cham .ui-goc.dt-may .ui-cang>*,html.cham .ui-goc.dt-may .ui-cang .dau-bang{font-size:calc(14px*var(--px))}
html.cham .ui-goc.dt-may .ui-cang-menu{left:calc((128px + max(32px,env(safe-area-inset-left)))*var(--px) - var(--ria,0px));bottom:calc(max(8px,env(safe-area-inset-bottom))*var(--px));padding:0 calc(2px*var(--px))}
html.cham .ui-goc.dt-may .ui-cang-menu .ds{display:flex;gap:calc(4px*var(--px))}
html.cham .ui-goc.dt-may .ui-cang-menu .mon{position:relative;min-height:calc(28px*var(--px));gap:calc(2px*var(--px));white-space:nowrap}
html.cham .ui-goc.dt-may .ui-cang-menu .mon .ui-icon{width:calc(24px*var(--px));height:calc(24px*var(--px))}
html.cham .ui-goc.dt-may .ui-cang-menu .mon b{font-size:inherit;margin-left:0}
html.cham .ui-goc.dt-may .ui-cang-menu .mon b.het{display:inline}
/* Tên món bỏ, còn sao và dấu mẫu chết nằm đè chân hình. */
html.cham .ui-goc.dt-may .ui-cang-menu .mon .ten{position:absolute;left:0;bottom:0}
html.cham .ui-goc.dt-may .ui-cang-menu .mon .ten>span:first-child,html.cham .ui-goc.dt-may .ui-cang-menu .mon .ten small:not(.sao){display:none}
html.cham .ui-goc.dt-may .ui-cang-menu .mon small.sao{font-size:calc(8px*var(--px))}
html.cham .ui-goc.dt-may .ui-cang-menu .mon.chet .ten::after{content:'✕';font-size:calc(12px*var(--px));color:var(--ui-nguy)}
/* 352: cần trái 128, hàng menu 216, khe 8. Câu dồn mép phải để không đè nhãn Ô cất, hẹp thì xuống hai dòng. */
html.cham .ui-goc.dt-may .ui-cang-goi,html.cham .ui-goc.dt-may>.ui-chi-dan[data-o=cang]{left:calc((352px + max(32px,env(safe-area-inset-left)))*var(--px) - var(--ria,0px));right:calc(max(32px,env(safe-area-inset-right))*var(--px) - var(--ria,0px));bottom:calc(max(8px,env(safe-area-inset-bottom))*var(--px));transform:none;width:fit-content;max-width:calc(270px*var(--px));margin-left:auto;white-space:normal;text-align:center}
html.cham .ui-goc.dt-may>.ui-chi-dan[data-o=cang]{left:calc((352px + max(32px,env(safe-area-inset-left)))*var(--px));right:calc(max(32px,env(safe-area-inset-right))*var(--px))}
/* Đồng hồ phiên (kéo theo bảng máy) và ô Tally tránh tai thỏ. */
html.cham .ui-goc.dt-may .ui-cang-gio{margin-left:calc(env(safe-area-inset-left)*var(--px))}
html.cham .ui-goc.dt-may .ui-cang-tally{margin-right:calc(env(safe-area-inset-right)*var(--px))}
html.cham .ui-chi-dan{font-size:calc(14px*var(--px))}
/* Báo cáo phiên trên điện thoại (GD-166): chữ 14 px thật, khung Kiếm được rộng gấp đôi để bóng Tikko đứng cạnh nút. */
.ui-bong-oxy{flex:none;width:240px;height:132px}
.ui-tong{display:flex;flex-direction:column;gap:10px}
html.cham .ui-goc.dt-may .ui-bao-cao{font-size:calc(14px*var(--px));gap:calc(6px*var(--px));padding:calc(6px*var(--px)) calc(32px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-dau{min-height:0}
html.cham .ui-goc.dt-may .ui-bao-cao h1{font-size:calc(17px*var(--px));line-height:1.2}
/* Khung Kiếm được chiếm trọn cột trái, "về kho" và "Mất" chồng nhau ở cột phải: ba cột ngang thì nút mua Oxy tụt dưới mép. */
html.cham .ui-goc.dt-may .ui-bao-cao .ui-than{gap:calc(8px*var(--px));flex-flow:column wrap;align-content:flex-start}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-panel{padding:calc(8px*var(--px));gap:calc(4px*var(--px));flex:1 1 0;width:calc(34% - 4px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-panel.trang{flex:0 0 100%;width:calc(66% - 4px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-panel.trang:only-child{width:100%}
html.cham .ui-goc.dt-may .ui-bao-cao :is(h2,.ui-muc){font-size:calc(15px*var(--px));line-height:1.2}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-so-chinh{font-size:calc(22px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-panel-than{gap:calc(2px*var(--px));padding-block:0;touch-action:pan-y}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-panel-than>*{flex:none}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-tong{flex-direction:row;align-items:baseline;gap:calc(10px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-hang{min-height:calc(20px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao .ui-muc{min-height:0;margin:0;padding:0}
html.cham .ui-goc.dt-may .ui-bao-cao :is(.ui-phu,.ui-ly-do,.ui-chan .ui-nut){font-size:calc(14px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao :is(.ui-chan,.ui-chan .ui-nut){min-height:calc(48px*var(--px))}
html.cham .ui-goc.dt-may .ui-bao-cao [data-bong]{width:calc(124px*var(--px));height:calc(68.2px*var(--px))}
html.cham .ui-chi-dan kbd{all:unset;font-weight:800;color:var(--ui-amber)}
/* Trạm: nằm giữa cần trái và hàng bốn nút (ui/cham.mjs .dt-tram), câu dài thì xuống dòng. */
html.cham .ui-chi-dan[data-o=tram]{display:block;white-space:normal;text-align:center;transform:none;width:fit-content;margin:0 auto;padding:calc(6px*var(--px)) calc(14px*var(--px));
  left:calc((150px + env(safe-area-inset-left))*var(--px));right:calc((300px + env(safe-area-inset-right))*var(--px))}
html.cham .ui-chi-dan[data-o=bay]{bottom:calc((74px + max(16px,env(safe-area-inset-bottom)))*var(--px))}
/* Đánh Scrapmaw: camera kẹp người xuống thấp, thanh ở đáy đè lên chân nên đưa lên dưới nhãn tên khu. */
html.cham .ui-chi-dan[data-o=tran]{top:calc((56px + env(safe-area-inset-top))*var(--px));bottom:auto} /* dưới ô Oxy Cell */
.ui-kem-icon{display:inline-flex;align-items:center;gap:12px}
.ui-the .duoi,.ui-the-nut .duoi{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.ui-the .so,.ui-the-nut .so{font-weight:700}
.ui-the .phu,.ui-the-nut .phu{color:var(--ui-chu-phu);font-size:var(--ui-co-phu)}
.ui-the.hiem .dau-hiem,.ui-the-nut.hiem .dau-hiem{color:var(--ui-hiem)}
.ui-the.chet .hinh,.ui-the-nut.chet .hinh{border-radius:8px;outline:2px dashed var(--ui-nguy);outline-offset:-4px}
.ui-the.dang-chon,.ui-the-nut.dang-chon{--ui-chu-phu:var(--ui-muc-phu);--ui-hiem:var(--ui-muc);color:var(--ui-muc);background-color:var(--ui-trang);${vien('o-vat-pham-chon', '48 26 26 26', 10)}}

.ui-thanh{display:flex;flex-direction:column;gap:4px;min-width:240px}
.ui-thanh .nhan{display:flex;justify-content:space-between;gap:24px}
.ui-thanh .ray{height:32px;padding:4px;background:var(--ui-nen);background-clip:padding-box;border-radius:10px;${vien('cargo-vo', '14 16', 4)}}
.ui-thanh .day{height:100%;border-radius:4px;background:var(--ui-chu)}

.ui-o-tb{width:176px;min-height:104px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px;
  text-align:center;background:var(--ui-o);background-clip:padding-box;border-radius:10px;${vien('o-vat-pham-co', 26, 10)}}
.ui-o-tb.cam{width:208px;min-height:128px;color:var(--ui-muc);background-color:var(--ui-trang);${vien('o-vat-pham-chon', '48 26 26 26', 10)}}
.ui-o-tb.het .ten{text-decoration:line-through}
.ui-o-tb .dan{font-size:var(--ui-co-phu)}

.ui-so{display:inline-flex;align-items:center;gap:8px}
.ui-nut-so{position:relative;width:56px;height:56px;padding:0;border:0;background:center/76px no-repeat;cursor:pointer}
.ui-nut-so:disabled{cursor:default}
.ui-nut-so.tru{background-image:url(anh/ui/nut-tru-thuong.webp)}.ui-nut-so.tru:hover{background-image:url(anh/ui/nut-tru-tro.webp)}.ui-nut-so.tru:active{background-image:url(anh/ui/nut-tru-bam.webp)}.ui-nut-so.tru:disabled{background-image:url(anh/ui/nut-tru-khoa.webp)}
.ui-nut-so.cong{background-image:url(anh/ui/nut-cong-thuong.webp)}.ui-nut-so.cong:hover{background-image:url(anh/ui/nut-cong-tro.webp)}.ui-nut-so.cong:active{background-image:url(anh/ui/nut-cong-bam.webp)}.ui-nut-so.cong:disabled{background-image:url(anh/ui/nut-cong-khoa.webp)}
.ui-so .gia-tri{min-width:64px;text-align:center;font-weight:700}

.ui-hop-nen{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:var(--ui-nen-mo)}
.ui-mo-dau>.ui-hop-nen{isolation:isolate;z-index:1}
.ui-hop{position:relative;width:760px;display:flex;flex-direction:column;gap:24px;padding:44px;border-radius:20px}
.ui-hop h2{font-size:var(--ui-co-panel)}
.ui-hop .nut-hop{display:flex;justify-content:flex-end;align-items:flex-start;gap:16px}

.ui-bao{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;max-width:22em;min-height:56px;top:var(--ui-co-le-doc);padding:6px 36px;line-height:1.25;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:none;z-index:6;
  background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('the-ten', '24 34', 8)}}
/* Đang bay: hạ xuống dưới tên khu. Mở Cargo: thêm lệch trái, tránh panel. */
.ui-man-lop:empty~.ui-bao,.ui-man-lop:has([data-bay])~.ui-bao{top:194px}
.ui-man-lop:has([data-bay])~.ui-bao{right:308px}
.ui-goc:has(.ui-tram:not([hidden])) .ui-bao{top:120px}
.ui-trong{color:var(--ui-chu-phu);padding:48px;text-align:center}

/* GD-152: khung rộng hơn 16:9. HUD bám mép khung thật. Màn đầy, Cảng và bản đồ giữ bố cục 16:9 ở giữa, chỉ nền phủ ra hai bên. */
.ui-goc.rong{--ria:calc((var(--ui-co-rong) - 1920px) / 2)}
.ui-goc.rong .ui-cang-gio{left:calc(96px - var(--ria))}
.ui-goc.rong .ui-cang-tally{right:calc(96px - var(--ria))}
.ui-goc.rong .ui-man-lop>:not([data-bay]),.ui-goc.rong .ui-cang,.ui-goc.rong .ui-hud-man.ban-do{left:var(--ria);right:var(--ria)}
.ui-goc.rong .ui-man-lop>:not([data-bay]){isolation:isolate}
.ui-goc.rong .ui-man,.ui-goc.rong .ui-hop-nen,.ui-goc.rong .ui-man-lop>.ui-tam-dung,.ui-goc.rong .ui-man-lop>.ui-mo-dau{background:none}
.ui-goc.rong .ui-man::before,.ui-goc.rong .ui-hop-nen::before,.ui-goc.rong .ui-tam-dung::before,.ui-goc.rong .ui-mo-dau::before{content:'';position:absolute;inset:0 calc(-1 * var(--ria));z-index:-1;background:var(--ui-nen-mo)}
.ui-goc.rong .ui-mo-dau::before{background:var(--ui-nen);z-index:-2}
.ui-goc.rong .ui-tam-dung::before{background:radial-gradient(34% 70% at 50% 50%,color-mix(in srgb,var(--ui-hud-lot) 85%,transparent),color-mix(in srgb,var(--ui-hud-lot) 60%,transparent) 70%,color-mix(in srgb,var(--ui-hud-lot) 30%,transparent))}
.ui-goc.rong .ui-man-lop .phu-toi,.ui-goc.rong .ui-man-lop .toi,.ui-goc.rong .ui-cai-dat::after{left:calc(-1 * var(--ria));right:calc(-1 * var(--ria))}
.ui-goc.rong .ui-thanh-day{left:calc(-1 * var(--ria));right:calc(-1 * var(--ria));padding-inline:calc(120px + var(--ria))}
/* Tranh 16:9 phủ theo chiều cao, hai bên tối dần. */
.ui-goc.rong .ui-man-lop .ui-nen-tranh,.ui-goc.rong .ui-man-lop .ui-tranh-tram{-webkit-mask-image:linear-gradient(90deg,transparent,var(--ui-muc) 9%,var(--ui-muc) 91%,transparent);mask-image:linear-gradient(90deg,transparent,var(--ui-muc) 9%,var(--ui-muc) 91%,transparent)}
.ui-goc.rong .ui-cargo{left:calc(1204px + 2 * var(--ria))}
.ui-goc .ui-dong-chinh.mo{opacity:.5}

.ui-che{position:absolute;inset:0;z-index:50;display:grid;place-items:center;pointer-events:auto;background:var(--ui-nen);color:var(--ui-chu);font-size:42px;font-weight:600;transition:opacity .2s}
.ui-che.mo{opacity:0;pointer-events:none}
.ui-qua-ngay{position:absolute;inset:0;z-index:50;display:grid;place-content:center;justify-items:center;gap:28px;pointer-events:auto;background:var(--ui-nen);color:var(--ui-chu);transition:opacity .8s;animation:ui-toi-dan .6s}
.ui-qua-ngay.mo{opacity:0;pointer-events:none}
.ui-qua-ngay.voi{transition-duration:.2s}
.ui-qua-ngay .so{display:grid;font-size:96px;font-weight:700;line-height:1.2;perspective:600px;animation:ui-toi-dan .25s .45s backwards}
.ui-qua-ngay .so span{grid-area:1/1;text-align:center;transition:transform .35s ease-in,opacity .35s}
.ui-qua-ngay .moi{transform:rotateX(-90deg);opacity:0}
.ui-qua-ngay.lat .cu{transform:rotateX(90deg);opacity:0}
.ui-qua-ngay.lat .moi{transform:none;opacity:1;transition:transform .35s ease-out .35s,opacity .35s .35s}
.ui-qua-ngay.tinh .cu{display:none}
.ui-qua-ngay.tinh .moi{transform:none;opacity:1;transition:none}
.ui-qua-ngay .luu{min-height:100px;text-align:center;font-size:30px;font-weight:600}
.ui-dai-pha{position:absolute;left:0;right:0;top:50%;z-index:50;transform:translateY(-50%);text-align:center;pointer-events:none;color:var(--ui-chu);font-size:42px;font-weight:700;text-shadow:0 0 8px var(--ui-hud-lot)}
html.cham .ui-dai-pha{font-size:calc(22px*var(--px))}
@keyframes ui-toi-dan{from{opacity:0}}
.ui-goc.cho-hinh{opacity:0;pointer-events:none}
.ui-goc [hidden]{display:none!important}
.ui-hud-man{position:absolute;inset:0;font-family:${PHONG_HUD};font-variant-numeric:tabular-nums;color:var(--ui-hud-chu)}
/* Thẻ trên cảnh: khung navy nhỏ của Art. */
.ui-tam{position:relative;min-height:52px;padding:10px 24px;background:var(--ui-hud-tam);background-clip:padding-box;border-radius:14px;${vien('khung-phu-nho', 28, 6)}}
.ui-tam.chu-y{color:var(--ui-hud-chu-y)}
.ui-hud-the.amber{font-weight:600}
.ui-hud-man .thieu{color:var(--ui-hud-mat);font-weight:700;text-shadow:0 0 8px var(--ui-hud-lot),0 0 4px var(--ui-hud-lot)}
.ui-hud-man .phu{color:var(--ui-hud-phu);font-size:var(--ui-co-chu)}
.ui-hud-man .nhan-muc{color:var(--ui-hud-phu)}
.ui-hud-the.co{font-size:28px;line-height:1.1;color:var(--ui-hud-chu-y)}

/* Cột Oxy (khai-bao-ui-2.json): vỏ, khí cắt từ dưới lên theo bội 16 px, kính. Khí đổi hình ở 50% và 10%, vỏ ở 25% và 10%. */
.ui-hud-cot{position:absolute;left:96px;bottom:54px;width:80px;height:366px}
.ui-hud-cot::before{content:'';position:absolute;inset:-16px;background:url(anh/ui/oxy-vo-du.webp)}
.ui-hud-cot i{position:absolute;left:14px;top:24px;width:40px;height:320px;background:url(anh/ui/oxy-khi-du.webp)}
.ui-hud-cot i+i{background-image:url(anh/ui/oxy-kinh.webp)}
.ui-hud-cot.muc50 i:not(i+i),.ui-hud-cot.muc25 i:not(i+i){background-image:url(anh/ui/oxy-khi-thap.webp)}
.ui-hud-cot.muc10 i:not(i+i){background-image:url(anh/ui/oxy-khi-nguy.webp)}
.ui-hud-cot.muc25::before{background-image:url(anh/ui/oxy-vo-thap.webp)}
.ui-hud-cot.muc10::before{background-image:url(anh/ui/oxy-vo-nguy.webp)}
.ui-hud-cot.thieu-dash{outline:4px solid var(--ui-hud-mat);outline-offset:14px;border-radius:12px}
.ui-hud-bao-oxy{position:absolute;left:96px;bottom:444px;display:flex;flex-direction:column-reverse;align-items:flex-start;gap:12px}
.ui-hud-met{position:relative;font-size:45px;line-height:1.1;font-weight:700}
/* Một miếng nền cho cả số Oxy và Cargo, để không lẫn với vật phía sau. */
.ui-hud-duoi-trai{position:absolute;left:184px;bottom:50px;width:276px;min-height:164px;padding:10px 14px 6px 22px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;${vien('nen-so', 28, 16)}}
.ui-hud-so{display:flex;align-items:baseline;gap:8px}
.ui-hud-so b{font-size:56px;line-height:1.15;font-weight:700;color:var(--ui-hud-oxy)}
.ui-hud-so span{font-size:22px;color:var(--ui-hud-phu)}
.ui-hud-cot.muc10~.ui-hud-duoi-trai .ui-hud-so b{font-size:67px;line-height:.96;color:var(--ui-hud-chu)}
.ui-hud-binh{display:flex;gap:14px;align-items:center}
.ui-hud-icon{display:inline-flex;width:44px;height:40px;flex:none}
.ui-o-tb .ui-icon{width:56px;height:48px}
.ui-hud-icon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:5}
.ui-hud-canh{display:flex;align-items:center;gap:12px;font-size:26px;font-weight:600}
.ui-hud-canh i{width:32px;height:32px;flex:none;background:url(anh/ui/huy-hieu-canh-bao.webp) center/contain}
.ui-hud-canh.tron{padding:0;min-height:0;background:none;border:0;border-image:none}
.ui-hud-canh.muc25,.ui-hud-canh.muc10{font-size:28px}

/* Cargo: thu gọn một dòng, kg vừa đổi thì mở thêm thanh */
.ui-hud-nhat{position:absolute;right:96px;bottom:200px;display:flex;flex-direction:column;align-items:flex-end;gap:12px}
.ui-hud-cargo .dau-cargo{display:flex;align-items:center;gap:10px}
.ui-hud-cargo .ui-hud-icon{width:32px;height:30px}
.ui-hud-cargo .kg b{font-size:26px;font-weight:700}
.ui-hud-cargo .kg span{color:var(--ui-hud-phu)}
.ui-hud-cargo.gan .dau-cargo>b,.ui-hud-cargo.day .dau-cargo>b{font-size:var(--ui-co-phu);color:var(--ui-hud-chu-y)}
.ui-hud-thuoc{width:224px;height:30px;margin:6px 0 2px;padding:5px 6px;${vien('cargo-vo', '14 16', 4)}}
.ui-hud-thuoc i{display:block;height:100%;background:url(anh/ui/cargo-day.webp) 0/auto 100% repeat-x}
.ui-hud-cargo.day .ui-hud-thuoc i{background-image:url(anh/ui/cargo-qua-tai.webp)}

/* Toolbelt: ô đang cầm nhô lên, lâu không dùng thì cả dải mờ. Tên chỉ hiện lúc vừa đổi ô. */
.ui-hud-duoi{position:absolute;left:0;right:0;bottom:54px;display:flex;flex-direction:column;align-items:center;gap:26px}
.ui-hud-duoi>.ui-hud-the{margin-bottom:74px}
.ui-hud-ten{margin-bottom:-6px;font-weight:600;text-shadow:0 0 8px var(--ui-hud-lot),0 0 4px var(--ui-hud-lot)}
.ui-hud-o{display:flex;align-items:flex-end;gap:8px;transition:opacity .3s}
.ui-hud-o.nghi{opacity:.6}
.ui-hud-slot{position:relative;width:96px;height:96px;display:flex;align-items:center;justify-content:center;isolation:isolate}
.ui-hud-slot::before{content:'';position:absolute;inset:-14px;z-index:-1;background:url(anh/ui/o-dung-cu-thuong.webp)}
.ui-hud-slot.cam{width:112px;height:112px;margin-bottom:8px;color:var(--ui-muc)}
.ui-hud-slot.cam::before{background-image:url(anh/ui/o-dung-cu-cam.webp)}
.ui-hud-slot.trong::before{background-image:url(anh/ui/o-dung-cu-trong.webp)}
.ui-hud-slot .ui-hud-icon{width:100%;height:100%;object-fit:contain}
.ui-hud-slot.trong .ui-hud-icon{visibility:hidden}
.ui-hud-slot.het::after{content:'';position:absolute;left:10%;right:10%;top:50%;height:6px;background:var(--ui-hud-mat);transform:rotate(-40deg)}
.ui-hud-slot .dan{--vien:var(--ui-hud-lot);position:absolute;right:10px;bottom:4px;font-weight:700;text-shadow:2px 0 var(--vien),-2px 0 var(--vien),0 2px var(--vien),0 -2px var(--vien),0 0 6px var(--vien),0 0 6px var(--vien)}
.ui-hud-slot.cam .dan{--vien:var(--ui-chu)}
.ui-goc .ui-hud-slot kbd{position:absolute;left:-14px;top:-14px;z-index:1}

/* Góc trên: tên khu giữa, khung Minimap và mục tiêu bên phải, dòng kéo buồng bên trái */
.ui-hud-giua{position:absolute;left:660px;right:660px;top:54px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.ui-hud-dong{position:absolute;left:96px;top:54px;max-width:520px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.ui-hud-map{position:absolute;${vien('khung-phu-nho', 28, 12, false)}}
.ui-hud-phai{position:absolute;right:96px;top:378px;width:480px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;text-align:right}
.ui-hud-man:not(.tinh) .nhip{animation:ui-nhip .66s steps(2,jump-none) infinite}
.ui-hud-man:not(.tinh) .nhip.nhanh{animation-duration:.4s}
@keyframes ui-nhip{50%{opacity:.45}}
/* GD-181: dấu hiệu thay câu dạy, nút cần bấm nhấp nháy và viền cam */
html[data-goiy~="tut.t03"] [data-khoa=di],
html[data-goiy~="tut.t12"] [data-khoa=sua],
html[data-goiy~="tut.t21"] [data-khoa=hoi-mo],
html[data-goiy~="tut.t04"] .dt .dt-can:not(.phai),
html[data-goiy~="tut.t07"] .dt .viec,
html[data-goiy~="tut.t38"] .dt .viec,
html[data-goiy~="tut.t09"] .dt .viec,
html[data-goiy~="tut.t11"] .dt .kg,
html[data-goiy~="tut.t11"] .ui-hud-cargo .dau-cargo,
html[data-goiy~="demo.run"] .ui-chi-dan kbd,
html[data-goiy~="demo.drill"][data-goiy-o="1"] .ui-hud-o>:nth-child(1),
html[data-goiy~="demo.drill"][data-goiy-o="2"] .ui-hud-o>:nth-child(2),
html[data-goiy~="demo.drill"][data-goiy-o="3"] .ui-hud-o>:nth-child(3),
html[data-goiy~="demo.drill"][data-goiy-o="4"] .ui-hud-o>:nth-child(4),
html[data-goiy~="demo.run"] .dt .chay,
html[data-goiy~="demo.drill"][data-goiy-o="1"] .dt .dt-o button:nth-child(1),
html[data-goiy~="demo.drill"][data-goiy-o="2"] .dt .dt-o button:nth-child(2),
html[data-goiy~="demo.drill"][data-goiy-o="3"] .dt .dt-o button:nth-child(3),
html[data-goiy~="demo.drill"][data-goiy-o="4"] .dt .dt-o button:nth-child(4){outline:3px solid var(--ui-amber);outline-offset:2px;animation:var(--goiy-nhip,ui-nhip 1s infinite)}
html[data-goiy~="tut.t04"] .dt .dt-can:not(.phai){border-radius:50%}
/* T02 ô mục tiêu, T31 đoạn Oxy vừa mất, T65 tờ hình bay vào nút Sổ tay. Giảm chuyển động: đứng yên, vẫn thấy. */
html[data-goiy~="tut.t02"] .ui-hud-phai>.bl,
html[data-goiy~="tut.t02"] .dt .dt-muc>span{outline:3px solid var(--ui-amber);outline-offset:2px;animation:var(--goiy-nhip,ui-nhip 1s infinite)}
html[data-goiy~="tut.t31"] .ui-hud-cot::after{content:'';position:absolute;left:14px;width:40px;bottom:calc(22px + var(--goiy-oxy)*320px);height:calc(var(--goiy-mat)*320px);background:var(--ui-hud-mat);animation:var(--goiy-nhip,ui-nhip .5s infinite)}
html[data-goiy~="tut.t31"] .dt .oxy::after{content:'';position:absolute;top:24.6px;height:8px;left:calc(44px + var(--goiy-oxy)*140px);width:calc(var(--goiy-mat)*140px);background:var(--ui-hud-mat);animation:var(--goiy-nhip,ui-nhip .5s infinite)}
html[data-goiy~="demo.drill"] .ui-hud-o.nghi{opacity:1}
html[data-goiy~="tut.t31"] .dt .oxy::after{box-shadow:0 0 0 2px var(--ui-chu),0 0 8px 4px var(--ui-hud-mat)}
html[data-goiy~="tut.t65"] [data-khoa="Sổ tay"]{position:relative}
html[data-goiy~="tut.t65"]:not([data-goiy-cau="1"]) [data-khoa="Sổ tay"],
html[data-goiy~="tut.t65"]:not([data-goiy-cau="1"]) .dt .dt-tram button:nth-child(1){outline:3px solid var(--ui-amber);outline-offset:2px}
html[data-goiy~="tut.t65"] [data-goiy-bay="1"]::after{content:var(--goiy-bay,'');position:absolute;z-index:1;width:72px;height:72px;left:calc(50% - 36px);background:center/contain no-repeat var(--hinh-tikko);pointer-events:none;animation:ui-bay-hinh 1.2s ease-out forwards}
html[data-goiy~="tut.t65"] [data-khoa="Sổ tay"]::after{top:calc(100% + 8px);--bay-tu:translate(-40vw,40vh)}
html[data-goiy~="tut.t65"] .dt .dt-tram button:nth-child(1)::after{bottom:calc(100% + 8px);--bay-tu:translate(-30vw,-35vh)}
@keyframes ui-bay-hinh{0%{transform:var(--bay-tu) scale(2);opacity:0}10%{opacity:1}80%{transform:none;opacity:1}100%{transform:scale(.5);opacity:0}}
html[data-goiy-tinh="1"]{--goiy-nhip:none;--goiy-bay:none}
html[data-goiy~="tut.t68"] .ui-hud-met::after,html[data-goiy~="tut.t68"] .dt .met::after{content:attr(data-so);color:transparent;white-space:nowrap;position:absolute;left:50%;bottom:.15em;transform:translateX(-50%);padding:0 12px;line-height:.5em;pointer-events:none;background:url(${NET_SO}) center/100% 100% no-repeat;animation:quet-gach .25s ease-out}
@keyframes quet-gach{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@media (prefers-reduced-motion:reduce){html[data-goiy]{--goiy-bay:none}html[data-goiy] button,html[data-goiy] .dt-can{animation:none!important}}
/* Viền màn: chớp khi trúng đòn hay qua ngưỡng, bốn góc đứt ở 25%, khung sọc mảnh ở 10% */
.ui-hud-vien{position:absolute;inset:0;border:12px solid var(--ui-hud-chu-y)}
.ui-hud-vien.gap{border:0;background:repeating-linear-gradient(45deg,var(--ui-hud-mat) 0 22px,var(--ui-hud-lot) 22px 44px);
  clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,15px 15px,15px calc(100% - 15px),calc(100% - 15px) calc(100% - 15px),calc(100% - 15px) 15px,15px 15px)}
.ui-hud-goc{position:absolute;inset:14px}
.ui-hud-goc i{position:absolute;width:316px;height:176px;border:0 dashed var(--ui-hud-chu-y)}
.ui-hud-goc i:nth-child(1){left:0;top:0;border-left-width:10px;border-top-width:10px}
.ui-hud-goc i:nth-child(2){right:0;top:0;border-right-width:10px;border-top-width:10px}
.ui-hud-goc i:nth-child(3){right:0;bottom:0;border-right-width:10px;border-bottom-width:10px}
.ui-hud-goc i:nth-child(4){left:0;bottom:0;border-left-width:10px;border-bottom-width:10px}
.ui-hud-ket{position:absolute;left:0;right:0;top:440px;display:flex;flex-direction:column;align-items:center;gap:16px;padding:32px;background:var(--ui-hud-tam)}
.ui-hud-ket h2{font-size:var(--ui-co-ten)}
/* Mở World Map: chỉ còn số Oxy và cảnh báo, ở góc trên phải ngoài khung tranh. */
.ui-hud-man.ban-do .ui-hud-cot{display:none}
.ui-hud-man.ban-do .ui-hud-duoi-trai{left:1546px;top:28px;bottom:auto;width:316px;min-height:0;padding:0 14px;border-image:none}
.ui-hud-man.ban-do .ui-hud-so b{font-size:52px;line-height:1.2}
.ui-hud-man.ban-do .ui-hud-bao-oxy{left:1546px;top:112px;bottom:auto;flex-direction:row;align-items:center}
.ui-hud-man.ban-do .ui-hud-canh{font-size:24px}

/* UI-33 World Map: khung tranh x 58-1522, y 112-1022 do ve.mjs vẽ. */
.ui-ban-do{position:absolute;inset:0;pointer-events:none}
.ui-ban-do h1{position:absolute;left:58px;top:32px;font-size:var(--ui-co-ten);line-height:64px;font-weight:700}
.ui-ban-do .khung{position:absolute;${vien('khung-tranh', 36, 6, false)}}
.ui-ban-do .dong-giai{display:flex;align-items:center;gap:14px;min-height:48px}
.ui-ban-do .dau-map{width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;object-fit:contain}
.ui-ban-do .dong{position:absolute;left:300px;top:32px;line-height:64px}
.ui-ban-do .chan{position:absolute;bottom:4px;display:flex;gap:28px;padding:4px 16px;background:var(--ui-panel);border-radius:12px}
.ui-ban-do .ui-panel{position:absolute;left:1546px;top:184px;width:316px}
.ui-ban-do .nut-map{position:absolute;pointer-events:auto;touch-action:manipulation;width:var(--nut-cham);height:var(--nut-cham);font:700 calc(var(--nut-cham)*.5)/1 ${PHONG};
  color:var(--ui-muc);background:var(--ui-trang);background-clip:padding-box;border-radius:24px;${PHU}}
.ui-ban-do .nut-map.chu{font-size:calc(var(--nut-cham)*.28)}
.ui-ban-do .nut-map:active{background-color:var(--ui-amber)}
.ui-goc.dt-may .ui-ban-do :is(.chan,.ui-panel,.ui-panel *){font-size:calc(var(--nut-cham)*.28)}
.ui-goc.dt-may .ui-ban-do .ui-panel{width:420px;gap:8px}

/* UI-10 HUD khi đi trong trạm */
.ui-tram,.ui-thoai,.ui-tranh-tram{position:absolute;inset:0}
.ui-tram{pointer-events:none}
.ui-tram button{pointer-events:auto}
.ui-tranh-tram{width:100%;height:100%;pointer-events:none;z-index:-1}
.ui-tram .ui-dau{position:absolute;left:58px;right:58px;top:32px;height:64px}
.ui-tram .ui-dau .ui-phai{gap:12px}
.ui-tram .ui-dau .ui-phai>.ui-dam{display:flex;align-items:center;align-self:stretch;padding:0 20px;background:var(--ui-panel);border:2px solid var(--ui-vien);border-radius:12px;white-space:nowrap}
.ui-tram .ui-dau .ten{display:flex;align-items:center;gap:12px;margin-left:-44.8px}
.dong-ho{--co:1.6px;position:relative;width:calc(76*var(--co));height:calc(76*var(--co))}
.dong-ho i{position:absolute;inset:0;background:var(--hinh) 0 0/600% 100% no-repeat}
.dong-ho .mui{background-position:var(--mui) 0}
.dong-ho .kim{background-position:80% 0}
.dong-ho .bien{background-position:100% 0;top:calc(34*var(--co));bottom:calc(-34*var(--co))}
.dong-ho b{position:absolute;top:calc(62*var(--co));width:100%;text-align:center;color:var(--ui-hud-chu);font-size:calc(13*var(--co));line-height:calc(20*var(--co));font-weight:700}
.dong-ho b.dai{font-size:calc(12*var(--co))}
.ui-goc:has(.chi-dong-ho:not([hidden])) .dong-ho::after{content:'↑';position:absolute;top:calc(84*var(--co));width:100%;text-align:center;color:var(--ui-amber);font-size:calc(24*var(--co));line-height:1}
.ui-loi-luu{position:absolute;left:58px;top:104px;padding:8px 16px;font-weight:600;background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('dai-canh-bao', 20, 6)}}
.ui-the-muc-tieu{position:absolute;right:58px;top:116px;width:518px;gap:8px;padding:20px 24px;${vien('khung-phu-nho', 28, 6)}}
.ui-the-muc-tieu h2{font-size:26px;line-height:1.25;display:flex;align-items:center;gap:12px}
.ui-the-muc-tieu{pointer-events:auto;cursor:pointer}
.ui-the-muc-tieu h2 img{width:56px;height:56px;flex:none;object-fit:contain}
.ui-the-muc-tieu:not(.mo) .cach{display:none}
/* Mở ra thì hình kèm số thay cho các dòng chữ, để thẻ không đè hàng nút đáy. */
.ui-the-muc-tieu.mo:has(.cach figure)>.ui-hang{display:none}
.ui-the-muc-tieu .cach .hinh{display:flex;align-items:center;gap:10px}
.ui-the-muc-tieu .cach figure{margin:0;display:flex;flex-direction:column;align-items:center;line-height:1.1}
.ui-the-muc-tieu .cach img{width:72px;height:72px;object-fit:contain}
.ui-the-muc-tieu .cach img.phong{width:110px;height:80px}
.ui-the-muc-tieu .cach p{margin:4px 0 0}
.ui-the-muc-tieu .ui-hang{min-height:46px;padding:2px 6px;background:none;border:0;border-image:none;border-top:2px dashed var(--ui-vien);border-radius:0}

/* UI-53 Hộp thoại ở đáy màn */
.ui-thoai{isolation:isolate;cursor:pointer}
.ui-thoai .toi{position:absolute;inset:0;background:var(--ui-nen);opacity:.15}
.ui-thoai .ui-chan-dung{position:absolute;z-index:1;pointer-events:none;left:58px;bottom:0;width:480px;height:660px;object-fit:contain;object-position:bottom;border:0;background:none;border-radius:0;clip-path:inset(0 0 48px 0)}
.ui-thoai .ui-chan-dung.vat{padding:40px 60px;object-position:center}
.ui-thoai .ui-chan-dung.thieu{bottom:48px;height:520px;background:var(--ui-vien);clip-path:path('M240 0a120 130 0 0 1 60 243c110 20 170 90 180 277H0c10-187 70-257 180-277A120 130 0 0 1 240 0z')}
.ui-thoai .loi{position:absolute;left:440px;right:58px;top:790px;height:242px;padding:56px 82px 22px 140px;display:flex;flex-direction:column;justify-content:space-between;border-radius:20px;${TRANG};background-clip:padding-box;${vien('khung-chinh', 48, 6)}}
.ui-thoai .loi h2{position:absolute;left:140px;top:-30px;min-width:170px;min-height:56px;padding:8px 44px;text-align:center;font-size:28px;line-height:1.35;font-weight:700;color:var(--ui-trang);background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('the-ten', '24 34', 8)}}
.ui-thoai .loi p{font-size:32px;line-height:1.35;font-weight:500}
.ui-thoai .nut-hop{display:flex;justify-content:flex-end;gap:16px}
.ui-thoai .nut-hop .ui-nut:not(.chinh){background:none;border-image:none;font-weight:500;color:var(--ui-chu-phu)}
.ui-thoai.phai .ui-chan-dung{left:auto;right:58px}
.ui-thoai.phai .loi{left:58px;right:440px;padding:52px 140px 20px 82px}
.ui-thoai.phai .loi h2{left:auto;right:140px}
/* GD-185: khung thoại trên điện thoại (ux-ui.md "Khung thoại trên điện thoại"), số là px màn thật. Khung rộng không kéo màn này vào giữa. */
html.cham .ui-goc.dt-may .ui-man-lop>.ui-thoai{left:0;right:0;--le:max(32px,env(safe-area-inset-left),env(safe-area-inset-right))}
html.cham .ui-goc.dt-may .ui-thoai .loi{left:calc(var(--le)*var(--px));right:calc(var(--le)*var(--px));top:auto;bottom:calc(8px*var(--px));height:calc(116px*var(--px));padding:0;display:block;border-width:0;border-image-width:calc(16px*var(--px));border-image-outset:calc(2px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai .loi p{position:absolute;left:calc(160px*var(--px));right:calc(20px*var(--px));top:calc(34px*var(--px));font-size:calc(17px*var(--px));line-height:calc(24px*var(--px));text-wrap:balance}
html.cham .ui-goc.dt-may .ui-thoai .loi h2{left:calc(160px*var(--px));right:auto;top:calc(-14px*var(--px));min-width:0;min-height:0;height:calc(28px*var(--px));display:flex;align-items:center;padding:0 calc(14px*var(--px));font-size:calc(15px*var(--px));border-radius:calc(9px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai.phai .loi p{left:calc(20px*var(--px));right:calc(160px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai.phai .loi h2{left:auto;right:calc(160px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai.khong-mat .loi :is(p,h2){left:calc(20px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai.khong-mat .loi p{right:calc(20px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai.khong-mat.phai .loi h2{left:auto;right:calc(20px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai .nut-hop,html.cham .ui-goc.dt-may .ui-thoai .ui-chan-dung.thieu{display:none}
html.cham .ui-goc.dt-may .ui-thoai .ui-chan-dung{left:calc(var(--le)*var(--px));right:auto;bottom:0;width:calc(148px*var(--px));height:calc(190px*var(--px));clip-path:none}
html.cham .ui-goc.dt-may .ui-thoai.phai .ui-chan-dung{left:auto;right:calc(var(--le)*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai .ui-chan-dung.vat{bottom:calc(8px*var(--px));height:calc(116px*var(--px));padding:calc(20px*var(--px))}
html.cham .ui-goc.dt-may .ui-thoai>.ui-nut{position:absolute;top:calc(max(8px,env(safe-area-inset-top))*var(--px));right:calc(var(--le)*var(--px));width:calc(88px*var(--px));height:calc(44px*var(--px));min-height:0;padding:0;justify-content:center;font-size:calc(14px*var(--px))}
html.cham .ui-goc.dt-may .ui-tinh-day .ui-nut{min-width:calc(88px*var(--px));min-height:calc(44px*var(--px));padding:0 calc(12px*var(--px));font-size:calc(14px*var(--px))}
.dau-tiep{position:absolute;right:calc(20px*var(--px));bottom:calc(8px*var(--px));width:calc(14px*var(--px));height:calc(9px*var(--px));background:var(--ui-amber);clip-path:polygon(0 0,100% 0,50% 100%);opacity:0;animation:ui-thoai-nhay 1s .4s infinite}
.ui-thoai .dau-tiep{bottom:calc(11px*var(--px))}
.ui-thoai.phai:not(.khong-mat) .dau-tiep{right:calc(160px*var(--px))}
.ui-tinh-day .dau-tiep{right:calc(max(32px,env(safe-area-inset-right))*var(--px))}
.dau-tiep.tinh{animation:ui-thoai-hien 0s .4s forwards}
@keyframes ui-thoai-nhay{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes ui-thoai-hien{to{opacity:1}}

/* UI-31 Cargo: panel bên phải x 56-95, y 8-92. Phần còn lại của màn vẫn nhận chuột. */
.ui-man-lop:has([data-bay]){pointer-events:none}
.ui-cargo{position:absolute;left:1204px;top:96px;width:620px;height:888px;display:flex;pointer-events:auto}
.ui-cargo .ui-panel{gap:12px;padding:24px 32px}
.ui-cargo-dau{display:flex;justify-content:space-between;align-items:center;gap:24px}
.ui-cargo-so{font-size:56px;line-height:1.1;font-weight:700}
.ui-cargo .ui-thanh .nhan{justify-content:flex-end}
.ui-cargo .ui-thanh.day-kg .day{background:url(anh/ui/cargo-qua-tai.webp) 0/auto 100% repeat-x!important}
.ui-cargo .ui-panel-than{gap:10px}
.ui-dong{flex:none;height:72px;gap:16px;padding:6px 20px 6px 14px}
.ui-dong .ui-icon{width:56px;height:56px}
.ui-dong .ten{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15;font-weight:600}
.ui-dong .ten small{font-size:var(--ui-co-phu);font-weight:500;opacity:.85}
.ui-dong .ghim{width:32px;height:32px;flex:none;background:url(anh/ui/ghim.webp) center/contain}
.ui-dong .so{font-weight:700}
.ui-dong .kg{min-width:88px;text-align:right}
.ui-cargo-day{display:flex;align-items:center;gap:16px;border-top:2px dashed var(--ui-vien);padding-top:16px}
.ui-cargo-day .mon{flex:1;min-width:0}
.ui-cargo-day .mon b{font-size:26px;line-height:1.25}

/* Phần ghép của các màn U2 */
.ui-goc .dau.khoa{background-image:url(anh/ui/huy-hieu-khoa.webp);margin-left:auto}
.ui-goc .dau.canh{background-image:url(anh/ui/huy-hieu-canh-bao.webp);flex:none}
.hai-dong{display:flex;flex-direction:column;line-height:1.2}
.hai-dong small{font-size:var(--ui-co-phu);opacity:.85}
.ui-hang-nut.het{${vien('dong-het', 24, 4)}}
.ui-hang-nut.het .hai-dong,.ui-hang-nut.het>.ui-kem-icon{opacity:.6}
.ui-panel-than>.ui-hang-nut{flex:none}
html.cham .ui-goc.dt-may .ui-neo .ui-nut{font-size:calc(16px*var(--px))}
html.cham .ui-goc.dt-may :is(.ui-neo,.ui-thoai,.ui-tinh-day) .ui-nut{z-index:0;background:none;border:0;border-image:none}
html.cham .ui-goc.dt-may :is(.ui-neo,.ui-thoai,.ui-tinh-day) .ui-nut::before{content:'';position:absolute;z-index:-1;inset:0;border:0 solid transparent;border-image:var(--dt-nut-thuong) 44 fill / calc(22px*var(--px)) / calc(5px*var(--px)) round}
html.cham .ui-goc.dt-may :is(.ui-neo,.ui-thoai,.ui-tinh-day) .ui-nut:active::before{border-image-source:var(--dt-nut-bam)}
html.cham .ui-goc.dt-may .ui-nut.khung-dt{z-index:0;background:none;border:0;border-image:none;box-shadow:none;color:var(--ui-muc)}
html.cham .ui-goc.dt-may .ui-nut.khung-dt::before{content:'';position:absolute;z-index:-1;inset:0;border:0 solid transparent;border-image:var(--dt-nut-thuong) 44 fill / calc(22px*var(--px)) / calc(5px*var(--px)) round;border-radius:calc(12px*var(--px));background:var(--ui-lot-cam)} /* màu lót: mảnh khung rơi vào px lẻ thì không hở nền */
html.cham .ui-goc.dt-may .ui-nut.khung-dt:active::before{border-image-source:var(--dt-nut-bam);background:var(--ui-lot-cam-bam)}
html.cham .ui-goc.dt-may .ui-nut.khung-dt:disabled::before{width:auto;height:auto;background:none;border-image-source:var(--dt-nut-khoa)}
html.cham .ui-goc.dt-may .ui-nut.khung-dt.phu{color:var(--ui-trang)}
html.cham .ui-goc.dt-may .ui-nut.khung-dt.phu::before{border-image-source:var(--dt-nut-vai-thuong);background:var(--ui-lot-phu)}
html.cham .ui-goc.dt-may .ui-nut.khung-dt.phu:active::before{border-image-source:var(--dt-nut-vai-bam);background:var(--ui-lot-phu-bam)}
/* Bỏ qua, Tắt gợi ý là nút phụ: khung như nút Đóng của màn điện thoại, không tranh chú ý với lời. */
html.cham .ui-goc.dt-may :is(.ui-thoai,.ui-tinh-day) .ui-nut{color:var(--ui-trang)}
html.cham .ui-goc.dt-may :is(.ui-thoai,.ui-tinh-day) .ui-nut::before{border-image-source:var(--dt-nut-vai-thuong)}
html.cham .ui-goc.dt-may :is(.ui-thoai,.ui-tinh-day) .ui-nut:active::before{border-image-source:var(--dt-nut-vai-bam)}
.ui-tab{display:flex;gap:8px;padding-left:10px}
.ui-tab-nut{position:relative;flex:1;min-height:58px;font:inherit;font-size:26px;font-weight:600;cursor:pointer;color:var(--ui-chu);background:none;${vien('tab-thuong', '28 24 8 46', '6 6 0')}}
.ui-tab-nut.dang-chon{color:var(--ui-muc);${vien('tab-chon', '28 24 8 46', '6 6 0')}}
.ui-hinh-lon{width:220px;height:200px;object-fit:contain;align-self:center;flex:none}
.ui-hai-bac{display:flex;align-items:center;justify-content:center;gap:20px;align-self:center;flex:none}
.ui-hai-bac>div{display:flex;flex-direction:column;align-items:center;gap:4px}
.ui-hai-bac .ui-hinh-lon{width:180px;height:164px}
.ui-hai-bac b{font-size:40px}
.ui-hieu-ung{font-size:30px;font-weight:700}
.ui-doc{max-width:720px;font-size:26px;line-height:1.5}
.ui-chon-so{display:flex;flex-direction:column;gap:10px;padding-bottom:12px}
.ui-rong{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:32px;font-size:26px}
.ui-rong img{width:480px}
.ui-so-chinh{font-size:56px;line-height:1.15;font-weight:700}
.ui-dai-canh{display:flex;align-items:center;gap:8px;font-weight:600}
.ui-the-lon{position:relative;flex:0 0 420px;height:560px;align-self:center;display:flex;flex-direction:column;gap:10px;padding:16px;font:inherit;text-align:left;cursor:pointer;color:var(--ui-chu);
  background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('the-lon-thuong', 28, 10)}}
.ui-the-lon:hover{transform:translateY(-4px);${vien('the-lon-tro', 28, 10)}}
.ui-the-lon.dang-chon{color:var(--ui-muc);background-color:var(--ui-trang);${vien('the-lon-chon', 28, 10)}}
.ui-the-lon:disabled{cursor:default;transform:none;${vien('the-lon-khoa', 28, 10)}}
.ui-the-lon .tranh{height:292px;overflow:hidden;border-radius:10px}
.ui-the-lon .tranh img{width:100%;height:100%;object-fit:cover}
.ui-the-lon:disabled .tranh img{opacity:.45}
.ui-the-lon b{font-size:30px;line-height:1.2}
.ui-than:has(>.ui-the-lon){justify-content:center;gap:40px}
/* Cửa khí: người đứng giữa, bốn ô quanh người */
.ui-nguoi-deo{position:relative;flex:1}
.ui-nguoi-deo .nguoi{position:absolute;left:50%;bottom:24px;height:620px;transform:translateX(-50%)}
.ui-o-deo{position:absolute;width:112px;height:112px;padding:0;font:inherit;color:var(--ui-chu);background:url(anh/ui/o-dung-cu-thuong.webp) center/140px;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center}
.ui-o-deo.trong{background-image:url(anh/ui/o-dung-cu-trong.webp)}
/* Ô đang chọn để đổi đồ: bốn góc, không dùng nền trắng vì đó là dấu món đang cầm */
.ui-o-deo.cam::after{content:'';position:absolute;inset:-14px;pointer-events:none;border:2px solid transparent;border-image:url(anh/ui/focus.webp) 40/40px/0 stretch}
.ui-o-deo:disabled{cursor:default}
.ui-o-deo.so-1{left:40px;top:120px}.ui-o-deo.so-2{right:40px;top:120px}.ui-o-deo.so-3{left:40px;top:440px}.ui-o-deo.so-4{right:40px;top:440px}
.ui-o-deo .ui-hud-icon{width:72px;height:72px;object-fit:contain}
.ui-goc .ui-o-deo kbd{position:absolute;left:-14px;top:-14px;z-index:1}
.ui-o-deo .ten{position:absolute;top:calc(100% + 14px);left:50%;transform:translateX(-50%);width:200px;line-height:1.2;font-weight:600}
.ui-o-deo .ten small{display:block;font-size:var(--ui-co-phu);font-weight:500;color:var(--ui-chu-phu)}
/* Động cơ: ba điều kiện ngang hàng */
/* UI-50 Tạm dừng, UI-51 Cài đặt */
.ui-tam-dung{background:radial-gradient(48% 70% at 50% 50%,color-mix(in srgb,var(--ui-hud-lot) 85%,transparent),color-mix(in srgb,var(--ui-hud-lot) 60%,transparent) 70%,color-mix(in srgb,var(--ui-hud-lot) 50%,transparent))}
.ui-tam-dung.ui-k4>h1{left:0;right:0;top:275px;text-align:center;font-size:calc(var(--ui-co-ten) + 16px)}
.ui-tam-dung .cot-giua{position:absolute;left:680px;top:387px;width:560px;display:flex;flex-direction:column;gap:14px}
.ui-tam-dung .the-tiep{min-height:92px;padding:8px 20px;font-size:calc(var(--ui-co-panel) + 6px)}
.ui-tam-dung .nut-home{min-height:68px;font-size:28px}
.ui-tam-dung .ui-thanh-day,.ui-cai-dat .ui-thanh-day{justify-content:center;height:80px;border:0;background:linear-gradient(transparent,var(--ui-hud-lot) 45%)}
.ui-tam-dung .ui-thanh-day>div,.ui-cai-dat .ui-thanh-day>div{gap:48px}
/* Khung K4 toàn màn hình có thanh đáy: Home, Thế giới mới, Cách chơi, Cài đặt. */
.ui-k4{position:absolute;inset:0;isolation:isolate}
.ui-k4>h1{position:absolute;left:120px;top:56px;line-height:64px;font-size:var(--ui-co-ten);font-weight:700}
.ui-k4>.phu-toi{position:absolute;inset:0;z-index:-1;background:var(--ui-phu-toi)}
/* Mở từ Home mà tranh chưa có thì vẫn không được lộ cảnh bay phía sau. */
.ui-k4.ui-mo-dau,.ui-k4>.phu-toi.dac:first-child{background:var(--ui-nen)}
.ui-fps{position:absolute;right:16px;top:8px;z-index:50;padding:2px 10px;font-size:var(--ui-co-phu);font-weight:700;background:var(--ui-nen-hud);border-radius:6px;pointer-events:none}
.ui-thanh-day{position:absolute;left:0;right:0;bottom:0;height:84px;display:flex;align-items:center;justify-content:space-between;padding:0 120px;background:var(--ui-phu-toi);border-top:2px dashed var(--ui-vien)}
.ui-thanh-day>div{display:flex;align-items:center;gap:40px}
.ui-phim-day,.ui-thanh-day .nhom-phim{display:flex;align-items:center;gap:10px}
.ui-phim-day{position:relative;font:inherit;color:var(--ui-chu);background:none;border:0}
button.ui-phim-day{cursor:pointer;min-height:48px}
.ui-muc{position:relative;display:flex;flex-direction:column;justify-content:center;width:100%;min-height:70px;padding:4px 24px;font:inherit;font-size:var(--ui-co-panel);font-weight:700;line-height:1.25;text-align:left;color:var(--ui-chu);background:none;border:0;border-left:6px solid transparent;cursor:pointer}
.ui-muc small{font-size:var(--ui-co-phu);font-weight:500;color:var(--ui-chu-phu)}
.ui-muc:disabled{color:var(--ui-khoa);cursor:default}
.ui-muc:focus,.ui-muc.dang-chon{border-left-color:var(--ui-amber);background:linear-gradient(90deg,var(--ui-amber-nhat),transparent)}
.ui-goc .ui-muc:focus::after{content:none}
.ui-mo-dau>h1{position:absolute;left:550px;top:58px;width:820px;text-align:center;font-size:var(--ui-co-ten)}
.ui-mo-dau .bao-cham{position:absolute;left:50%;bottom:0;height:84px;z-index:1;transform:translateX(-50%);display:flex;flex-direction:column;justify-content:center;gap:2px;width:max-content;text-align:center;font-size:var(--ui-co-phu)}
/* GD-194: menu bản 6 của Thơ. Số theo art/C/40-menu-chinh: --u là 1 px khung 1920, điện thoại là 1 px CSS. --k: tỉ lệ các hình nét. */
.ui-mo-dau,.ui-cai-dat{--u:1px;--k:1}
.ui-mo-dau{--x:calc(var(--u)*250 - var(--ria,0px)*.3)}
.ui-k4.ui-mo-dau:has(.cot-menu),.ui-goc.rong .ui-mo-dau:has(.cot-menu)::before{background:var(--ui-menu-nen)}
.ui-nen-menu{position:absolute;top:0;left:calc(-1 * var(--ria,0px));width:calc(100% + 2 * var(--ria,0px));height:100%;object-fit:cover;object-position:100% 60%;z-index:-1;pointer-events:none}
.ui-mo-dau>h1.menu-logo{left:var(--x);top:calc(var(--u)*305);width:calc(var(--u)*560);margin:0}
.menu-logo .logo{display:block;width:100%;height:auto}
.ui-nen-dong{position:absolute;z-index:-1;pointer-events:none}
.menu-net{position:absolute;left:calc(var(--x) - var(--u)*27);top:calc(var(--u)*364);width:calc(var(--u)*617);height:calc(var(--u)*50);pointer-events:none}
.cot-menu{position:absolute;left:var(--x);top:calc(var(--u)*462);display:flex;flex-direction:column;align-items:flex-start;--kk:calc(var(--u)*var(--k))}
.nut-menu{--giua:calc(var(--u)*29);position:relative;display:flex;align-items:center;width:calc(var(--u)*520);min-height:calc(var(--u)*58);padding:0;font:inherit;font-size:calc(var(--u)*31);font-weight:500;line-height:1.25;text-align:left;color:var(--ui-trang);background:none;border:0;cursor:pointer}
.nut-menu .chu{display:flex;flex-direction:column;align-items:flex-start;white-space:nowrap}
.nut-menu b{position:relative;font-weight:inherit}
.nut-menu small{font-size:calc(var(--u)*22);font-weight:500;color:var(--ui-menu-phu)}
.nut-menu.muc-dau{--giua:calc(var(--u)*26);min-height:calc(var(--u)*92);align-items:flex-start;font-size:calc(var(--u)*45);font-weight:700;margin-bottom:calc(var(--u)*28)}
.nut-menu[data-khoa=thoat]{margin-top:calc(var(--u)*26)}
.nut-menu.muc-dau b{line-height:calc(var(--u)*52)}
.nut-menu.muc-dau small{margin-top:calc(var(--u)*14);line-height:calc(var(--u)*24)}
.nut-menu small .canh{display:flex;align-items:center;gap:.4em}
.nut-menu small i{width:1.2em;height:1.2em;flex:none;background:url(anh/ui/huy-hieu-canh-bao.webp) center/contain no-repeat}
.nut-menu .vet,.nut-menu .mui,.nut-menu .gach{display:none;position:absolute;pointer-events:none;max-width:none}
.nut-menu .vet{left:calc(var(--kk)*-76);top:calc(var(--giua) - var(--kk)*35);width:calc(var(--kk)*450);height:calc(var(--kk)*70);z-index:-1}
.nut-menu .mui{left:calc(var(--kk)*-44);top:calc(var(--giua) - var(--kk)*16);width:calc(var(--kk)*34);height:calc(var(--kk)*31)}
.nut-menu .gach{left:calc(var(--kk)*-8);top:calc(50% + .35em);width:calc(100% + var(--kk)*20);height:calc(var(--kk)*30)}
.cot-menu .dang-chon{color:var(--ui-menu-chon);font-weight:700}
.cot-menu .dang-chon .vet,.cot-menu .dang-chon .mui,.cot-menu .dang-chon .gach{display:block}
.nut-menu:disabled{color:var(--ui-khoa);cursor:default}
.ui-goc .nut-menu:focus,.ui-goc .nut-bay:focus{outline:0}
.ui-goc .nut-menu:focus::after{content:none}
.nut-bay{position:fixed;right:24px;top:24px;padding:8px 20px;font:inherit;font-size:var(--ui-co-phu);color:var(--ui-menu-phu);background:none;border:2px solid currentColor;border-radius:12px;cursor:pointer}
.nut-bay.dang-chon{color:var(--ui-menu-chon)}
.da-thoat{position:absolute;top:0;bottom:0;left:calc(-1 * var(--ria,0px));right:calc(-1 * var(--ria,0px));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;background:var(--ui-menu-nen);color:var(--ui-trang);font-size:calc(var(--u)*30)}
.da-thoat p{margin:0}
html.cham .ui-goc.dt-may :is(.ui-mo-dau,.ui-cai-dat){--u:calc(var(--px)*1px);--k:.62}
html.cham .ui-goc.dt-may .ui-mo-dau{--x:calc(max(var(--u)*84, env(safe-area-inset-left)*var(--px) + var(--u)*24) - var(--ria,0px))}
html.cham .ui-goc.dt-may .ui-mo-dau>h1.menu-logo{left:var(--x);top:calc(var(--u)*46);width:calc(var(--u)*270)}
html.cham .ui-goc.dt-may .menu-net{left:calc(var(--x) - var(--u)*13);top:calc(var(--u)*75);width:calc(var(--u)*297);height:calc(var(--u)*28)}
html.cham .ui-goc.dt-may .cot-menu{left:var(--x);top:calc(var(--u)*107)}
html.cham .ui-goc.dt-may .nut-menu{--giua:calc(var(--u)*22);width:calc(var(--u)*350);min-height:calc(var(--u)*44)!important;font-size:calc(var(--u)*18);margin:0}
html.cham .ui-goc.dt-may .nut-menu small{font-size:calc(var(--u)*14)}
html.cham .ui-goc.dt-may .nut-menu.muc-dau{--giua:calc(var(--u)*18);min-height:calc(var(--u)*57)!important;font-size:calc(var(--u)*25);margin-bottom:calc(var(--u)*8)}
html.cham .ui-goc.dt-may .nut-menu.muc-dau b{line-height:calc(var(--u)*36)}
html.cham .ui-goc.dt-may .nut-menu.muc-dau small{margin:calc(var(--u)*3) 0 0;line-height:calc(var(--u)*18);font-size:calc(var(--u)*14);white-space:normal}
html.cham .ui-goc.dt-may .nut-bay{right:calc(env(safe-area-inset-right) + 12px);top:8px;font-size:14px}
/* Màn thấp (750x260): năm dòng (44 và 39 px, GD-200) vẫn đứng trên vạch Home. */
@media (max-height:360px){
html.cham .ui-goc.dt-may :is(.ui-mo-dau,.ui-cai-dat){--k:.55}
html.cham .ui-goc.dt-may .ui-mo-dau{--x:calc(max(var(--u)*76, env(safe-area-inset-left)*var(--px) + var(--u)*24) - var(--ria,0px))}
html.cham .ui-goc.dt-may .ui-mo-dau>h1.menu-logo{top:calc(var(--u)*9);width:calc(var(--u)*190)}
html.cham .ui-goc.dt-may .menu-net{left:calc(var(--x) - var(--u)*9);top:calc(var(--u)*25);width:calc(var(--u)*209);height:calc(var(--u)*19)}
html.cham .ui-goc.dt-may .cot-menu{top:calc(var(--u)*39)}
html.cham .ui-goc.dt-may .nut-menu{--giua:calc(var(--u)*20);min-height:calc(var(--u)*40)!important;font-size:calc(var(--u)*17)}
html.cham .ui-goc.dt-may .nut-menu small{font-size:calc(var(--u)*13)}
html.cham .ui-goc.dt-may .nut-menu.muc-dau{--giua:calc(var(--u)*20);min-height:calc(var(--u)*40)!important;font-size:calc(var(--u)*21);margin-bottom:0}
html.cham .ui-goc.dt-may .nut-menu.muc-dau b{line-height:calc(var(--u)*40)}
html.cham .ui-goc.dt-may .muc-dau .chu{flex-direction:row;align-items:center;gap:calc(var(--u)*16);max-width:100%}
html.cham .ui-goc.dt-may .nut-menu.muc-dau small{font-size:calc(var(--u)*13);line-height:calc(var(--u)*17);margin:0;min-width:0;white-space:normal;text-wrap:balance}
}
/* GD-196: Thế giới mới và Cách chơi trên điện thoại, cỡ theo px thật. Neo đỉnh và đáy nên đủ chỗ ở mọi chiều cao. */
html.cham .ui-goc.dt-may .ui-mo-dau>h1:not(.menu-logo){top:calc(var(--u)*4);left:0;width:100%;text-align:center;line-height:1.5;font-size:calc(var(--u)*18)}
html.cham .ui-goc.dt-may .ui-mo-dau .cac-the{top:calc(var(--u)*36);height:auto;bottom:calc(env(safe-area-inset-bottom)*var(--px) + var(--u)*78);gap:calc(var(--u)*8)}
html.cham .ui-goc.dt-may .ui-mo-dau .cac-the{left:calc(var(--u)*24 + env(safe-area-inset-left)*var(--px) - var(--ria,0px));right:calc(var(--u)*24 + env(safe-area-inset-right)*var(--px) - var(--ria,0px));width:auto}
html.cham .ui-goc.dt-may .the-nguoi{border-width:calc(var(--u)*2)}
html.cham .ui-goc.dt-may .the-nguoi.dang-chon{border-width:calc(var(--u)*2);box-shadow:0 0 0 calc(var(--u)*1.5) var(--mau),0 0 calc(var(--u)*6) calc(var(--u)*2) var(--mau)}
html.cham .ui-goc.dt-may .the-nguoi.dang-chon::after{box-shadow:0 0 calc(var(--u)*10) calc(var(--u)*3) var(--mau)}
html.cham .ui-goc.dt-may .the-nguoi b{bottom:0;padding:calc(var(--u)*16) 0 calc(var(--u)*3);background:linear-gradient(transparent,var(--ui-nen) 70%);border-radius:0 0 calc(var(--u)*8) calc(var(--u)*8)}
@media (max-height:360px){html.cham .ui-goc.dt-may .the-nguoi .nguoi{object-position:50% 18%}}
html.cham .ui-goc.dt-may .the-nguoi.dang-chon{transform:translateY(calc(var(--u)*-3))}
html.cham .ui-goc.dt-may .the-nguoi b{font-size:calc(var(--u)*14)}
html.cham .ui-goc.dt-may .ui-mo-dau .giong{left:0;width:100%;top:auto;margin:0;bottom:calc(env(safe-area-inset-bottom)*var(--px) + var(--u)*56);line-height:1.4;font-size:calc(var(--u)*13)}
html.cham .ui-goc.dt-may .ui-mo-dau .di{top:auto;bottom:calc(env(safe-area-inset-bottom)*var(--px) + var(--u)*3)}
html.cham .ui-goc.dt-may .ui-mo-dau .di .ui-nut{min-height:calc(var(--u)*48)!important;flex:none;width:max(400px,calc(var(--u)*126));padding-block:0;font-size:calc(var(--u)*20)}
html.cham .ui-goc.dt-may .ui-mo-dau .giua-phim.dt-cach{top:calc(var(--u)*36);max-height:none;bottom:calc(env(safe-area-inset-bottom)*var(--px) + var(--u)*3)}
html.cham .ui-goc.dt-may .ui-mo-dau .ui-thanh-day{bottom:calc(env(safe-area-inset-bottom)*var(--px) + var(--u)*3);height:auto;padding-inline:calc(env(safe-area-inset-right)*var(--px) + var(--u)*8)}
html.cham .ui-goc.dt-may .ui-mo-dau .ui-thanh-day button{min-height:calc(var(--u)*48)!important;min-width:calc(var(--u)*64);justify-content:center;font-size:calc(var(--u)*14)}
@keyframes ui-dap-denh{from{transform:translateY(-8px)}to{transform:translateY(8px)}}
.the-tiep{position:relative;display:flex;align-items:center;gap:22px;width:100%;min-height:128px;padding:16px 20px;font:inherit;text-align:left;color:var(--ui-chu);background:var(--ui-panel);border:4px solid var(--ui-amber);border-radius:16px}
button.the-tiep{cursor:pointer}
.the-tiep.trong{justify-content:center;text-align:center}
.the-tiep:disabled{color:var(--ui-chu);background:var(--ui-panel);border-color:var(--ui-khoa);cursor:default}
.nut-home{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60px;padding:4px 16px;font:inherit;font-size:26px;font-weight:700;line-height:1.25;color:var(--ui-chu);background:var(--ui-panel);border:2px solid var(--ui-vien);border-radius:12px;cursor:pointer}
.cot-giua>.nut-home{flex:none}
.nut-home small{font-size:var(--ui-co-phu);font-weight:500;color:var(--ui-chu-phu)}
.nut-home:disabled{color:var(--ui-khoa);cursor:default}
/* Nút đang chọn ở Home và Tạm dừng: tô cam, viền sáng, quầng cam như mẫu. */
.cot-giua .dang-chon{color:var(--ui-muc);background:var(--ui-amber);border-color:color-mix(in srgb,var(--ui-amber) 50%,var(--ui-trang));box-shadow:0 0 0 5px var(--ui-muc),0 0 44px color-mix(in srgb,var(--ui-amber) 45%,transparent)}
.cot-giua .dang-chon small{color:var(--ui-muc)}
.ui-goc .nut-home:focus,.ui-goc .the-tiep:focus{outline:0}
.ui-goc .nut-home:focus::after,.ui-goc .the-tiep:focus::after{content:none}
/* GD-201: thẻ là poster đầy khung, tên nằm ở vùng tối đáy tranh. Thẻ đang chọn sáng, nhích lên, có viền neon và khe sáng thở. */
.ui-mo-dau .cac-the{position:absolute;left:70px;top:150px;width:1780px;height:640px;display:flex;gap:24px}
.the-nguoi{position:relative;flex:1;min-width:0;padding:0;font:inherit;color:var(--ui-trang);background:none;border:4px solid var(--ui-vien);border-radius:20px;cursor:pointer;transition:transform .2s}
.the-nguoi .nguoi{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 25%;border-radius:16px;filter:brightness(.75);transition:filter .2s}
.the-nguoi b{position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:calc(var(--ui-co-panel)*1.25)}
.the-nguoi b i{font-style:normal}
.the-nguoi[data-khoa=mei] b i{font-size:1.9em;line-height:0} /* ô vuông của chữ vẽ nhỏ hơn hẳn ba ký hiệu kia */
.the-nguoi::after{content:'';position:absolute;inset:-4px;z-index:-1;border-radius:20px;opacity:0}
.the-nguoi.dang-chon{border:4px solid color-mix(in srgb,var(--mau) 25%,var(--ui-trang));transform:translateY(-14px);box-shadow:0 0 0 4px var(--mau),0 0 16px 6px var(--mau),0 0 36px 10px color-mix(in srgb,var(--mau) 50%,transparent);animation:neon-bat .2s ease-out}
@keyframes neon-bat{0%{box-shadow:0 0 0 0 transparent;border-color:var(--ui-vien)}40%{box-shadow:0 0 0 4px var(--mau),0 0 4px 2px var(--mau),0 0 8px 2px transparent}100%{}}
.ui-mo-dau.tinh .the-nguoi.dang-chon{animation:none}
.ui-goc .the-nguoi:focus{outline:0}
.ui-goc .the-nguoi.dang-chon:focus::after{content:'';inset:-4px;border:0;border-image:none}
.the-nguoi.dang-chon .nguoi{filter:none}
.the-nguoi.dang-chon::after{box-shadow:0 0 44px 14px var(--mau);animation:khe-tho 4s .2s ease-in-out infinite;opacity:.45}
@keyframes khe-tho{0%,100%{opacity:.3}50%{opacity:.8}}
.ui-mo-dau.tinh .the-nguoi,.ui-mo-dau.tinh .the-nguoi .nguoi{transition:none}
.ui-mo-dau.tinh .the-nguoi.dang-chon::after{animation:none}
.ui-mo-dau .giong{position:absolute;left:520px;width:880px;top:808px;text-align:center}
.ui-mo-dau .di{position:absolute;left:760px;width:400px;top:864px;display:flex;justify-content:center}
.ui-mo-dau .di .ui-nut{width:400px;min-height:72px;font-size:var(--ui-co-panel)}
.ui-mo-dau .giua-phim{position:absolute;left:535px;width:850px;top:176px;display:flex;flex-direction:column;gap:20px;text-align:center}
.ui-mo-dau .giua-phim .ui-panel{flex:none;text-align:left;padding:32px 56px}
.ui-ds-phim{display:flex;flex-direction:column}
.ui-ds-phim .ui-bang-phim{min-height:72px;gap:32px;border-bottom:2px dashed var(--ui-chu-phu)}
.ui-ds-phim .ui-bang-phim>span:first-child{width:250px;flex:none}
.ui-mo-dau .giua-phim.dt-cach{left:160px;width:1600px;top:150px;max-height:800px;overflow-y:auto;touch-action:pan-y}
.ui-mo-dau .dt-cach .ui-panel{padding:24px 56px;font-size:calc(var(--nut-cham)*.27);line-height:1.35}
.ui-mo-dau .dt-cach p{margin:0 0 8px;text-align:center;font-weight:700}
.ui-mo-dau .dt-cach .ui-bang-phim{gap:32px;align-items:baseline;min-height:0;padding:6px 0;border-bottom:2px dashed var(--ui-chu-phu)}
.ui-mo-dau .dt-cach b{flex:none;width:420px}
.ui-cai-dat::after{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(46% 74% at 50% 42%,var(--ui-hud-lot) 62%,color-mix(in srgb,var(--ui-hud-lot) 60%,transparent) 88%,color-mix(in srgb,var(--ui-hud-lot) 40%,transparent))} /* trên tranh Home, dưới chữ */
.ui-cai-dat .ui-nen-tranh{z-index:-1}
.ui-cai-dat .cot{position:absolute;inset:0 0 80px;display:flex;flex-direction:column;align-items:center;padding-top:150px}
.ui-cai-dat h1{font-size:calc(var(--ui-co-ten) + 16px);line-height:64px;font-weight:800}
.ui-cai-dat nav{display:flex;align-items:center;gap:52px;height:62px;margin:14px 0 16px}
.ui-cai-dat nav button{position:relative;height:62px;font:inherit;font-size:calc(var(--ui-co-chu) + 5px);font-weight:700;color:var(--ui-chu-phu);background:none;border:0;cursor:pointer}
.ui-cai-dat nav button:hover{color:var(--ui-chu)}
.ui-cai-dat nav .dang-chon{color:var(--ui-chu)}
.ui-cai-dat nav .dang-chon::before{content:'';position:absolute;left:0;right:0;bottom:4px;height:5px;background:var(--ui-amber)}
.ui-cai-dat .khung{width:1000px;padding:14px;display:flex;flex-direction:column;gap:4px;background:color-mix(in srgb,var(--ui-panel) 90%,transparent);border:2px solid var(--ui-vien);border-radius:18px}
.ui-dong-chinh{display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;min-height:84px;padding:4px 30px;font:inherit;font-size:calc(var(--ui-co-chu) + 6px);font-weight:600;line-height:1.25;text-align:left;color:var(--ui-chu);background:none;border:0;border-radius:12px;cursor:default}
.ui-dong-chinh.dang-chon{font-weight:800;color:var(--ui-muc);background:var(--ui-amber)}
.ui-goc .ui-dong-chinh:focus{outline:0}
.ui-goc .ui-dong-chinh:focus::after{content:none}
.o-gia{flex:none;display:flex;align-items:center;justify-content:space-between;width:400px;margin-right:-10px}
.o-gia b{flex:1;font-weight:700;text-align:center;white-space:nowrap}
.o-gia u{width:46px;line-height:60px;font-size:30px;text-align:center;text-decoration:none;opacity:.45;cursor:pointer}
.ui-dong-chinh.dang-chon u,.o-gia u:hover{opacity:1}
.o-gia.keo{width:384px;margin-right:0;padding:18px 0;cursor:pointer;touch-action:none}
.o-gia.keo b{flex:none;min-width:72px;text-align:right}
.o-gia .ray{position:relative;flex:1;height:12px;margin:0 28px 0 10px;border-radius:6px;background:linear-gradient(var(--ui-vien-nut),var(--ui-vien-nut)) 0/calc(var(--ti)*100%) 100% no-repeat var(--ui-vien)}
.o-gia .ray::after{content:'';box-sizing:border-box;position:absolute;left:calc(var(--ti)*100%);top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;background:var(--ui-chu);border:5px solid var(--ui-muc)}
.dang-chon .o-gia .ray{background:linear-gradient(var(--ui-muc),var(--ui-muc)) 0/calc(var(--ti)*100%) 100% no-repeat color-mix(in srgb,var(--ui-muc) 33%,transparent)}
.ui-cai-dat .bang-hai-cot{display:grid;grid-template-columns:1fr 1fr;gap:0 34px;margin-top:6px;padding:16px 30px 0;border-top:2px solid var(--ui-vien)}
.bang-hai-cot>div{display:flex;align-items:center;gap:14px;min-height:62px;font-size:calc(var(--ui-co-phu) + 3px);line-height:1.2}
.bang-hai-cot kbd{flex:none;white-space:nowrap}
.ui-cai-dat .giai{min-height:64px;display:flex;align-items:center;font-size:calc(var(--ui-co-phu) + 2px);text-align:center}

/* Kết chương */
.ui-ket-chuong{position:absolute;inset:0;isolation:isolate}
.ui-ket-chuong .toi{position:absolute;inset:0;background:var(--ui-nen);opacity:.55}
.ui-ket-chuong .dong-co{position:absolute;left:90px;top:640px;width:590px;height:400px}
.ui-ket-chuong section{position:absolute;left:760px;right:96px;top:150px;padding:44px 52px;display:flex;flex-direction:column;gap:18px;font-size:26px;background:var(--ui-panel);background-clip:padding-box;border-radius:20px;${vien('khung-phu', 48, 6)}}
.ui-ket-chuong h1{font-size:56px;line-height:1.2}
.ui-ket-chuong .ba-so{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;padding:20px 0}
.ui-so-lon{display:flex;flex-direction:column}
.ui-so-lon b{font-size:42px;line-height:1.2;font-weight:700}
.ui-so-lon span{font-size:22px;line-height:1.3;color:var(--ui-chu-phu)}
.ui-ket-chuong .nut-hop{display:flex;gap:16px;margin-top:20px}

/* Màn cảng, chuẩn bị bán, báo cáo phiên. */
.ui-dam{font-weight:700}
.ui-to{font-size:var(--ui-co-panel);font-weight:700}
.ui-chu-dat{color:var(--ui-dat)}
.ui-chu-nguy{color:var(--ui-nguy)}
.ui-chu-amber{color:var(--ui-amber)}
.ui-canh-phai{text-align:right}
.ui-muc{font-weight:700;margin-top:var(--ui-co-o)}
.ui-hang.tong{font-size:var(--ui-co-panel)}

/* UI-14 Chuẩn bị bán (ux-ui.md "Món hai nguyên liệu"). Thẻ và ô nguyên liệu là khung trắng ngà. */
.ui-cb-the{display:flex;flex:none;align-items:center;gap:16px;width:100%;min-height:96px;padding:8px 14px;font:inherit;text-align:left;background:var(--ui-trang);color:var(--ui-muc);border:3px solid var(--ui-chu-phu);border-radius:14px}
button.ui-cb-the{cursor:pointer}
button.ui-cb-the:disabled{cursor:default}
.ui-cb-the.chon{border-color:var(--ui-amber)}
.ui-cb-the.mo .ui-cb-mon img{opacity:.35}
.ui-cb-the.trong{justify-content:center;min-height:138px;background:none;border-style:dashed;border-color:var(--ui-vien);color:var(--ui-chu-phu)}
.ui-cb-mon{position:relative;display:flex;flex-direction:column;align-items:center;flex:none}
.ui-cb-mon .ui-icon-to{width:72px;height:72px}
.ui-cb-mon .ton{position:absolute;right:-10px;top:-6px;min-width:30px;border-radius:15px;background:var(--ui-muc);color:var(--ui-trang);font-style:normal;font-weight:700;font-size:var(--ui-co-phu);text-align:center}
.ui-cb-the .giua{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.ui-cb-the .ten{font-size:26px;line-height:1.2;font-weight:700}
.ui-cb-the .ds-nl{display:flex;gap:10px}
.ui-cb-the .gia,.ui-cb-the .co-dinh{flex:none;font-weight:700}
.ui-cb-the .gia{display:flex;flex-direction:column;align-items:center;gap:4px}
.ui-cb-khoa{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:var(--ui-co-phu);font-weight:700;text-align:center}
.ui-goc .ui-cb-khoa .dau{margin:0}
.ui-cb-the .ui-ly-do{display:none}
.ui-cb-nl{display:inline-flex;align-items:center;gap:8px;min-width:96px;padding:2px 10px;border:2px solid var(--ui-chu-phu);border-radius:10px}
.ui-cb-hinh{display:inline-flex;flex-direction:column;align-items:center;flex:none}
.ui-cb-sao{display:flex;margin-top:-10px}
.ui-cb-sao i{width:16px;height:16px;background:url(anh/ui/sao-dac.webp) center/contain no-repeat}
.ui-cb-chet{font-size:14px;line-height:1;font-weight:700;white-space:nowrap}
.ui-cb-nl.het{background:var(--ui-chu-phu);border-color:var(--ui-muc)}
.ui-cb-nl.thieu,.ui-cb-o.thieu{position:relative;border-color:var(--ui-thieu-trang);color:var(--ui-thieu-trang)}
.ui-cb-nl.thieu::after,.ui-cb-o.thieu::after{content:'!';position:absolute;right:-9px;bottom:-9px;width:22px;height:22px;border-radius:11px;background:var(--ui-thieu-trang);color:var(--ui-trang);font:700 16px/22px inherit;text-align:center}
.ui-cb-nap{display:flex;flex-direction:column;gap:12px}
.ui-cb-o{display:flex;flex:none;align-items:center;gap:14px;min-height:72px;padding:6px 14px;font-size:26px;border:2px solid var(--ui-chu-phu);border-radius:12px}
.ui-cb-o small{margin-left:auto;font-size:var(--ui-co-phu);line-height:1.2;text-align:right}
.ui-cb .nhay{animation:ui-cb-nhay .6s ease-out}
.ui-cb.tinh .nhay{animation:ui-cb-dung 1s step-end}
@keyframes ui-cb-nhay{0%,60%{box-shadow:0 0 0 6px var(--ui-amber)}100%{box-shadow:0 0 0 6px transparent}}
@keyframes ui-cb-dung{0%{box-shadow:0 0 0 6px var(--ui-amber)}100%{box-shadow:none}}
html .ui-goc .ui-man-lop .ui-cb.gon{left:0;right:0;font-size:calc(14px*var(--px));gap:calc(5px*var(--px));padding:calc(5px*var(--px)) max(calc(32px*var(--px)),calc(env(safe-area-inset-right)*var(--px))) calc(6px*var(--px)) max(calc(32px*var(--px)),calc(env(safe-area-inset-left)*var(--px)))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-dau{min-height:calc(38px*var(--px));align-items:center;justify-content:space-between;padding:0 calc(10px*var(--px));background:var(--ui-trang);color:var(--ui-muc);border-radius:calc(10px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon h1{font-size:calc(18px*var(--px));line-height:1.2}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-dau .ui-phu{flex:1;display:flex;justify-content:space-between;margin-left:calc(80px*var(--px));color:inherit;font-size:calc(14px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-than{gap:calc(8px*var(--px))}
/* Màn này phủ từ mép thật (không kéo vào giữa) nên X không trừ --ria, đầu màn chừa chỗ cho X. */
html .ui-goc .ui-man-lop .ui-cb.gon>.ui-x{right:calc(max(6px,env(safe-area-inset-right))*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon>.ui-dau{margin-right:calc(30px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-trai{flex:1;min-width:0;display:flex;flex-direction:column;gap:calc(5px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-luoi{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(284px*var(--px)),1fr));grid-auto-rows:calc(61px*var(--px));gap:calc(5px*var(--px)) calc(8px*var(--px));align-content:start;touch-action:pan-y}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-trai>.ui-nut{align-self:flex-end;min-width:calc(113px*var(--px));min-height:calc(48px*var(--px));font-size:calc(14px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-the{min-height:0;height:calc(61px*var(--px));gap:calc(6px*var(--px));padding:0 calc(5px*var(--px));border-width:calc(1.5px*var(--px));border-radius:calc(8px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-mon{width:calc(40px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-mon .ui-icon-to{width:calc(38px*var(--px));height:calc(38px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-mon b{line-height:1;font-size:calc(14px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-mon .ton{right:calc(-4px*var(--px));top:calc(-2px*var(--px));min-width:calc(16px*var(--px));line-height:calc(16px*var(--px));border-radius:calc(8px*var(--px));font-size:calc(13px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-the .giua{gap:calc(2px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-the .ten{font-size:calc(14px*var(--px));white-space:nowrap}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-the .ds-nl{gap:calc(4px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-nl{gap:calc(3px*var(--px));min-width:calc(50px*var(--px));height:calc(28px*var(--px));padding:0 calc(3px*var(--px));border-width:calc(1px*var(--px));border-radius:calc(6px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-icon{width:calc(22px*var(--px));height:calc(22px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-sao{margin-top:calc(-5px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-sao i{width:calc(8px*var(--px));height:calc(8px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-chet{font-size:calc(9px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-so{gap:calc(1px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-so .gia-tri{min-width:calc(18px*var(--px));font-size:calc(16px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-nut-so{width:var(--nut-cham);background-size:contain}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-the:not(.chon) .ui-so>:not(:last-child){visibility:hidden}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-phai{flex:0 0 calc(256px*var(--px));min-height:0;display:flex;flex-direction:column;gap:calc(4px*var(--px));padding:calc(6px*var(--px)) calc(10px*var(--px)) calc(8px*var(--px));background:var(--ui-trang);color:var(--ui-muc);border-radius:calc(12px*var(--px));--ui-chu:var(--ui-muc);--ui-chu-phu:var(--ui-muc-phu)}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-phai h2{font-size:calc(15px*var(--px));line-height:1.2}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-nap{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-flow:row dense;grid-auto-rows:calc(36px*var(--px));gap:calc(6px*var(--px));align-content:start;padding:calc(2px*var(--px));touch-action:pan-y}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-o{min-height:0;gap:calc(5px*var(--px));padding:0 calc(5px*var(--px));font-size:calc(15px*var(--px));border-width:calc(1px*var(--px));border-radius:calc(7px*var(--px));border-color:var(--ui-vien-nut)}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-o.thieu{border-color:var(--ui-thieu-trang)}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-o.dong-co{grid-column:1/-1}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-o small{font-size:calc(13px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-nl.thieu::after{right:calc(-4px*var(--px));bottom:calc(-4px*var(--px));width:calc(12px*var(--px));height:calc(12px*var(--px));border-radius:calc(6px*var(--px));font-size:calc(9px*var(--px));line-height:calc(12px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon p{margin:0;font-size:calc(13px*var(--px));line-height:1.25;text-align:center}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-phai>.ui-nut,html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-phai>.ui-nut-bao .ui-nut{flex:none;width:100%;min-height:calc(50px*var(--px));font-size:calc(16px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-phai .ui-nut-bao{flex-direction:column;align-items:center;gap:calc(2px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-ly-do{font-size:calc(13px*var(--px))}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-khoa{min-width:calc(92px*var(--px));gap:calc(2px*var(--px));font-size:calc(13px*var(--px));line-height:1.2}
html .ui-goc .ui-man-lop .ui-cb.gon .ui-cb-khoa .dau{width:calc(20px*var(--px));height:calc(20px*var(--px))}
/* Bong bóng hướng dẫn đứng bên trái, chừa nút Quay lại. */
html .ui-goc.dt-may:has(.ui-cb.gon)>.ui-chi-dan{left:calc(max(32px,env(safe-area-inset-left))*var(--px));transform:none;bottom:calc(10px*var(--px));max-width:calc(100% - (max(32px,env(safe-area-inset-left)) + max(32px,env(safe-area-inset-right)) + 385px)*var(--px));white-space:normal;text-align:center} /* 385: cột Sẽ nạp và nút Quay lại */
/* Hộp "Mở bán?" trên điện thoại: chữ theo px thật, không theo khung 1920. */
html .ui-goc.dt-may:is(:has(.ui-cb.gon),:has(.ui-mo-dau)) .ui-hop{width:calc(360px*var(--px));gap:calc(8px*var(--px));padding:calc(14px*var(--px));font-size:calc(14px*var(--px))}
html .ui-goc.dt-may:is(:has(.ui-cb.gon),:has(.ui-mo-dau)) .ui-hop h2{font-size:calc(17px*var(--px))}
html .ui-goc.dt-may:is(:has(.ui-cb.gon),:has(.ui-mo-dau)) .ui-hop .ui-nut{min-width:calc(120px*var(--px));min-height:calc(48px*var(--px));font-size:calc(14px*var(--px))}
/* GD-205: điện thoại, chữ tính theo px thật (soi bằng tools/soi-chu.mjs). */
html .ui-goc.dt-may .ui-hop{width:calc(500px*var(--px));max-width:none;gap:calc(6px*var(--px));padding:calc(12px*var(--px)) calc(16px*var(--px));font-size:calc(14px*var(--px));line-height:1.25}
html .ui-goc.dt-may .ui-hop.rong{width:min(calc(690px*var(--px)),calc(100% - 28px*var(--px)))}
html .ui-goc.dt-may .ui-hop h2{font-size:calc(18px*var(--px))}
html .ui-goc.dt-may .ui-hop h3,html .ui-goc.dt-may .ui-hop .ui-to,html .ui-goc.dt-may .ui-hop .ui-so-chinh{font-size:calc(16px*var(--px));margin:0}
html .ui-goc.dt-may .ui-hop .ui-phu,html .ui-goc.dt-may .ui-hop .ui-ly-do,html .ui-goc.dt-may .ui-hop .ui-hang,html .ui-goc.dt-may .ui-hop .ui-hang *{font-size:calc(14px*var(--px))}
html .ui-goc.dt-may .ui-hop .ui-hang{min-height:calc(24px*var(--px));padding:0 calc(6px*var(--px))}
html .ui-goc.dt-may .ui-hop .ui-hang img{width:calc(20px*var(--px));height:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-hop .ui-khoang-to{position:absolute;top:calc(6px*var(--px));right:calc(64px*var(--px));height:calc(48px*var(--px));margin:0}
/* Động cơ: mỗi món một dòng, nơi kiếm đứng cùng dòng, dài quá thì cuộn */
html .ui-goc.dt-may .ui-hop .ui-ba-o{display:block;max-height:calc(150px*var(--px));overflow-y:auto}
html .ui-goc.dt-may .ui-hop .ui-ba-o .o{display:grid;grid-template-columns:minmax(0,1fr) calc(134px*var(--px));align-items:center;padding:0;border:0;background:none}
html .ui-goc.dt-may .ui-hop .ui-ba-o h3{display:none}
html .ui-goc.dt-may .ui-hop .ui-ba-o .ui-hang{grid-column:1;min-height:calc(26px*var(--px))}
html .ui-goc.dt-may .ui-hop .ui-ba-o .ui-phu{grid-column:2;grid-row:1;padding-left:calc(12px*var(--px))}
html .ui-goc.dt-may .ui-hop .ui-nut{min-width:calc(120px*var(--px));min-height:calc(48px*var(--px));font-size:calc(15px*var(--px))}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)){left:0!important;right:0!important;gap:calc(8px*var(--px));padding:calc(6px*var(--px)) max(calc(16px*var(--px)),calc(env(safe-area-inset-right)*var(--px)))}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-dau{min-height:calc(48px*var(--px));gap:calc(10px*var(--px));align-items:center}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-dau h1{font-size:calc(19px*var(--px))}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-dau .ui-phu,html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-dau .ui-phu *{font-size:calc(13px*var(--px))}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-phai{gap:calc(8px*var(--px));margin-right:calc(62px*var(--px))}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-nut{min-height:calc(48px*var(--px));min-width:calc(96px*var(--px));font-size:calc(15px*var(--px));padding:0 calc(12px*var(--px))}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-nut kbd{display:none}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-ly-do{font-size:calc(13px*var(--px))}
html .ui-goc.dt-may .ui-man .ui-than:has(>.ui-the-lon){gap:calc(12px*var(--px));align-items:center}
html .ui-goc.dt-may .ui-man .ui-the-lon{flex:0 1 calc(210px*var(--px));height:calc(186px*var(--px));gap:calc(4px*var(--px));padding:calc(8px*var(--px))}
html .ui-goc.dt-may .ui-man .ui-the-lon .tranh{height:calc(84px*var(--px));flex:none}
html .ui-goc.dt-may .ui-man .ui-the-lon b{font-size:calc(15px*var(--px))}
html .ui-goc.dt-may .ui-man .ui-the-lon .chu{font-size:calc(13px*var(--px));line-height:1.2}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-than{gap:calc(8px*var(--px));position:relative;min-height:0}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-panel{flex:0 0 calc(190px*var(--px))!important;gap:calc(4px*var(--px));padding:calc(8px*var(--px)) calc(10px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-panel:last-child{margin-bottom:calc(56px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-panel h2{font-size:calc(15px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-panel-than{gap:calc(4px*var(--px));margin:0;padding:calc(2px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-panel-than *{font-size:calc(13px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-hang{min-height:calc(26px*var(--px));padding:0 calc(6px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-luoi{grid-template-columns:1fr;gap:calc(6px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-the-nut{gap:calc(2px*var(--px));padding:calc(6px*var(--px));min-height:calc(48px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-the-nut .hinh{min-height:0;padding:0}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-the-nut .hinh img{height:calc(30px*var(--px));width:auto}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-nguoi-deo .nguoi{height:72%;bottom:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo{width:calc(52px*var(--px));height:calc(52px*var(--px));background-size:calc(64px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo .ui-hud-icon{width:calc(32px*var(--px));height:calc(32px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo kbd{display:none}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo .ten{top:calc(100% + calc(1px*var(--px)));width:calc(92px*var(--px));font-size:calc(13px*var(--px));line-height:1.1}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo .ten small{font-size:calc(13px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-1{top:calc(4px*var(--px));left:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-2{top:calc(4px*var(--px));right:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-3{top:calc(96px*var(--px));left:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-4{top:calc(96px*var(--px));right:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-chan{position:absolute;right:max(calc(16px*var(--px)),calc(env(safe-area-inset-right)*var(--px)));bottom:calc(8px*var(--px));min-height:0;width:calc(190px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-chan .ui-nut-bao{flex-direction:column;align-items:stretch;gap:calc(2px*var(--px));width:100%}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-chan .ui-nut{width:100%}
html .ui-goc .ui-man-lop .ui-cb.gon :is(.ui-cb-chet,.ui-ly-do,.ton,small){font-size:calc(13px*var(--px))}
html .ui-goc.dt-may .ui-loi-luu{font-size:calc(13px*var(--px));padding:calc(4px*var(--px)) calc(10px*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong section{left:calc(20px*var(--px));right:calc(20px*var(--px));top:calc(8px*var(--px));padding:calc(10px*var(--px)) calc(18px*var(--px));gap:calc(5px*var(--px));font-size:calc(14px*var(--px));line-height:1.25}
html .ui-goc.dt-may .ui-ket-chuong h1{font-size:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong :is(p,.ui-phu){margin:0;font-size:calc(13px*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong .ba-so{gap:calc(8px*var(--px));padding:calc(2px*var(--px)) 0}
html .ui-goc.dt-may .ui-ket-chuong .ba-so b{font-size:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong .ba-so *{font-size:calc(13px*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong .ba-so b{font-size:calc(20px*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong .nut-hop{gap:calc(10px*var(--px));margin-top:0}
html .ui-goc.dt-may .ui-ket-chuong .ui-nut{min-height:calc(48px*var(--px));min-width:calc(140px*var(--px));font-size:calc(15px*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong .dong-co{display:none}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo .ten{width:calc(120px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo .ten small{display:none}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-1,html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-3{left:calc(34px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-2,html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo) .ui-o-deo.so-4{right:calc(34px*var(--px))}
html .ui-goc.dt-may .ui-man:has(.ui-nguoi-deo):has(.ui-chan .ui-ly-do) .ui-panel:last-child{margin-bottom:calc(90px*var(--px))}
/* Thế giới mới: hàng bốn thẻ chừa chỗ cho nút X. */
html.cham .ui-goc.dt-may .ui-mo-dau:has(.ui-x) .cac-the{left:calc(calc(68px*var(--px)) - var(--ria,0px));right:calc(calc(68px*var(--px)) - var(--ria,0px))}
html .ui-goc.dt-may .ui-man-lop .ui-man:is(:has(.ui-the-lon),:has(.ui-nguoi-deo)) .ui-x{right:calc(max(4px,env(safe-area-inset-right))*var(--px))}
html .ui-goc.dt-may .ui-ket-chuong{left:0!important;right:0!important}
html .ui-goc.dt-may .ui-the-muc-tieu .cach small{font-size:calc(13px*var(--px))}

/* HUD cảng */
.ui-cang-menu{position:absolute;left:96px;bottom:54px;padding:14px 16px}
.ui-cang-menu .mon{display:flex;align-items:center;gap:8px;min-height:68px;white-space:nowrap}
.ui-cang-menu .mon .ui-icon{width:64px;height:64px}
.ui-cang-menu .mon small{font-size:var(--ui-co-phu)}
.ui-cang-menu .mon small.sao{color:var(--ui-amber)}
.ui-cang-menu .mon .ten{display:flex;flex-direction:column;line-height:1.1}
.ui-cang-menu .mon .duoi{display:flex;gap:8px}
.ui-cang-menu .mon b{margin-left:auto;font-size:26px}
.ui-cang-menu .mon b.het{display:none}
.ui-cang-menu .mon.het{opacity:.5}
.ui-cang-gio{position:absolute;left:96px;top:54px}
.ui-cang-tally{position:absolute;right:96px;top:54px;display:flex;align-items:center;gap:20px;white-space:nowrap}
.ui-tien.ui-tien.ui-tien{display:inline-block;position:static;flex:none;margin:0 .1em 0 .2em;padding:0;width:1.2em;height:1.1em;overflow:hidden;white-space:nowrap;text-indent:2em;vertical-align:-.2em;background:center/contain no-repeat}
.ui-cang .dong-tien{position:absolute;left:0;top:0;width:44px;pointer-events:none;z-index:2}
html.cham .ui-cang .dong-tien{width:84px}
.ui-cang-tally .cho{color:var(--ui-canh-bao);font-weight:600}
.ui-cang-goi{position:absolute;left:1310px;bottom:54px;transform:translateX(-50%);max-width:800px;font-size:26px;font-weight:600;text-align:center}
.ui-cang-bang{position:absolute;left:620px;bottom:130px;width:max-content;max-width:900px;display:flex;flex-direction:column;gap:14px;padding:20px 26px;pointer-events:auto}
.ui-cang-bang .dau-bang{display:flex;justify-content:space-between;gap:32px;font-size:26px;font-weight:700}
.ui-cang-bang .luoi{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.ui-cang-bang .ui-nut{min-height:84px;padding:8px 18px}
.ui-cang-bang svg{display:block;width:128px;height:48px;fill:none;stroke:currentColor;stroke-width:5;stroke-linejoin:round;stroke-linecap:round}
.ui-cang-bang .ui-nut:not(.sang) .song{opacity:.3}
.ui-cang-bang .dong{text-align:center;font-weight:600}
`;
