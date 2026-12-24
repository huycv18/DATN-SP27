// CSS của bộ khung. Màu và cỡ lấy từ biến trong mau.mjs.
import { bienCss, PHONG, PHONG_HUD } from './mau.mjs';

// Montserrat (Lead chọn 2026-12-24, OFL, giấy phép ở phong/). Một file cho mọi độ đậm, rút gọn bằng tools/rut-phong.py từ tools/phong-goc/.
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
const TRANG = '--ui-chu:var(--ui-muc);--ui-chu-phu:var(--ui-muc-phu);--ui-nguy:var(--ui-thieu-trang);--ui-dat:var(--ui-dat-trang);color:var(--ui-muc);background-color:var(--ui-trang)';

export const KIEU = `${NAP_PHONG}
.ui-goc{${bienCss()};position:absolute;left:0;top:0;transform-origin:0 0;z-index:30;pointer-events:none;width:var(--ui-co-rong);height:var(--ui-co-cao);
  color:var(--ui-chu);font:500 var(--ui-co-chu)/1.4 ${PHONG};font-variant-numeric:tabular-nums;text-align:left}
.ui-goc.noi{position:fixed}
.ui-goc *{box-sizing:border-box;margin:0;padding:0}
.ui-hud,.ui-man-lop{position:absolute;inset:0}
.ui-hud{pointer-events:none}
.ui-man-lop{pointer-events:auto}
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
.ui-chi-dan[data-o=man]{bottom:20px}
.ui-chi-dan[data-o=cang]{bottom:54px}
.ui-goc:has(>.ui-chi-dan:not([hidden])) .ui-cang-goi{display:none}
.ui-chi-dan.canh{color:var(--ui-canh-bao)}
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
.ui-hop{position:relative;width:760px;display:flex;flex-direction:column;gap:24px;padding:44px;border-radius:20px}
.ui-hop h2{font-size:var(--ui-co-panel)}
.ui-hop .nut-hop{display:flex;justify-content:flex-end;align-items:flex-start;gap:16px}

.ui-bao{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;max-width:480px;min-height:56px;top:var(--ui-co-le-doc);padding:6px 36px;line-height:1.25;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:none;z-index:6;
  background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('the-ten', '24 34', 8)}}
/* Đang bay: hạ xuống dưới tên khu. Mở Cargo: thêm lệch trái, tránh panel. */
.ui-man-lop:empty~.ui-bao,.ui-man-lop:has([data-bay])~.ui-bao{top:194px}
.ui-man-lop:has([data-bay])~.ui-bao{right:308px}
.ui-man-lop:has(.ui-tram)~.ui-bao{top:120px}
.ui-trong{color:var(--ui-chu-phu);padding:48px;text-align:center}

.ui-che{position:absolute;inset:0;z-index:50;display:grid;place-items:center;pointer-events:auto;background:var(--ui-nen);color:var(--ui-chu);font-size:42px;font-weight:600;transition:opacity .2s}
.ui-che.mo{opacity:0;pointer-events:none}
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
.ui-hud-bao-oxy .hao{color:var(--ui-hud-chu-y);font-weight:600;text-shadow:0 0 8px var(--ui-hud-lot),0 0 4px var(--ui-hud-lot)}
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
.ui-hud-slot .ui-hud-icon{width:64px;height:64px;object-fit:contain}
.ui-hud-slot.trong .ui-hud-icon{visibility:hidden}
.ui-hud-slot.het::after{content:'';position:absolute;left:10%;right:10%;top:50%;height:6px;background:var(--ui-hud-mat);transform:rotate(-40deg)}
.ui-hud-slot .dan{position:absolute;right:10px;bottom:4px;font-weight:700}
.ui-goc .ui-hud-slot kbd{position:absolute;left:-14px;top:-14px;z-index:1}

/* Góc trên: tên khu giữa, khung Minimap và mục tiêu bên phải, dòng kéo buồng bên trái */
.ui-hud-giua{position:absolute;left:660px;right:660px;top:54px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.ui-hud-dong{position:absolute;left:96px;top:54px;max-width:520px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.ui-hud-map{position:absolute;${vien('khung-phu-nho', 28, 12, false)}}
.ui-hud-phai{position:absolute;right:96px;top:378px;width:480px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;text-align:right}
.ui-hud-man:not(.tinh) .nhip{animation:ui-nhip .66s steps(2,jump-none) infinite}
.ui-hud-man:not(.tinh) .nhip.nhanh{animation-duration:.4s}
@keyframes ui-nhip{50%{opacity:.45}}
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
.ui-ban-do .ui-panel{position:absolute;left:1546px;top:184px;width:316px}

/* UI-10 Trạm trên tranh mặt cắt */
.ui-tram,.ui-thoai,.ui-tranh-tram{position:absolute;inset:0}
.ui-tram{isolation:isolate;background:var(--ui-nen-tram)}
/* Dịch tranh xuống một chút cho tấm pin không nằm dưới tên trạm */
.ui-goc .ui-tram>.ui-tranh-tram,.ui-goc .ui-tram>.ui-phong{transform:translateY(24px)}
.ui-tranh-tram{width:100%;height:100%;pointer-events:none;z-index:-1}
.ui-tram .ui-dau{position:absolute;left:58px;right:58px;top:32px;height:64px}
.ui-tram .ui-dau .ui-phai{gap:12px}
.ui-tram .ui-dau .ten{display:flex;align-items:center;gap:24px;margin-left:-22px;padding:4px 26px;${vien('nen-so', 28, 16)}}
.ui-loi-luu{position:absolute;left:58px;top:104px;padding:8px 16px;font-weight:600;background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('dai-canh-bao', 20, 6)}}
.ui-the-muc-tieu{position:absolute;right:58px;top:116px;width:518px;gap:8px;padding:20px 24px;${vien('khung-phu-nho', 28, 6)}}
.ui-the-muc-tieu h2{font-size:26px;line-height:1.25}
.ui-the-muc-tieu .ui-hang{min-height:46px;padding:2px 6px;background:none;border:0;border-image:none;border-top:2px dashed var(--ui-vien);border-radius:0}
.ui-goc .ui-phong{position:absolute;inset:0;width:100%;height:100%;padding:0;background:none;border:0;outline:0;font:inherit;color:var(--ui-chu);pointer-events:none}
.ui-phong>svg{position:absolute;inset:0;width:100%;height:100%}
.ui-phong polygon{fill:transparent;stroke:transparent;stroke-width:5;stroke-linejoin:round;pointer-events:all;cursor:pointer}
.ui-phong.muc-tieu polygon{stroke:var(--ui-chu);stroke-dasharray:16 10}
.ui-phong:hover,.ui-phong:focus{z-index:2}
.ui-phong:hover polygon,.ui-phong:focus polygon{stroke:var(--ui-chu);stroke-dasharray:none;fill:var(--ui-sang)}
.ui-goc .ui-phong:focus::after{content:none}
.ui-phong .o{position:absolute;width:0;height:0;pointer-events:none}
.ui-phong .mui,.ui-phong .huy-hieu{position:absolute;left:-24px;top:-24px;width:48px;height:48px;background:center/contain no-repeat}
.ui-phong .huy-hieu.hong{background-image:url(anh/ui/dau/tram-hong.webp)}
.ui-phong .huy-hieu.duoc{background-image:url(anh/ui/dau/tram-sua-duoc.webp)}
.ui-phong .huy-hieu.khoa{background-image:url(anh/ui/dau/tram-khoa.webp)}
.ui-phong .mui{left:-28px;top:-88px;width:56px;height:56px;background-image:url(anh/ui/dau/tram-muc-tieu.webp);animation:ui-nhun 1.2s ease-in-out infinite}
@keyframes ui-nhun{50%{transform:translateY(-8px)}}
.ui-phong .the{position:absolute;left:0;top:30px;transform:translateX(-50%);display:none;flex-direction:column;align-items:center;width:max-content;max-width:360px;min-height:56px;padding:10px 26px;text-align:center;
  color:var(--ui-chu);background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('khung-phu-nho', 28, 6)}}
.ui-phong .the.tren{top:auto;bottom:92px}
.ui-phong .the b{font-size:26px;line-height:1.2;font-weight:600;white-space:nowrap}
.ui-phong .the small{font-size:var(--ui-co-phu);line-height:1.3;color:var(--ui-chu-phu)}
.ui-phong.muc-tieu .the,.ui-phong:hover .the,.ui-phong:focus .the{display:flex}
@media (prefers-reduced-motion:reduce){.ui-phong .mui{animation:none}}

/* UI-53 Hộp thoại ở đáy màn */
.ui-thoai{isolation:isolate;cursor:pointer}
.ui-thoai .toi{position:absolute;left:0;right:0;bottom:0;height:35%;background:linear-gradient(transparent,var(--ui-nen))}
.ui-thoai .ui-chan-dung{position:absolute;z-index:1;pointer-events:none;left:58px;bottom:0;width:480px;height:660px;object-fit:contain;object-position:bottom;border:0;background:none;border-radius:0}
.ui-thoai .ui-chan-dung.vat{padding:40px 60px;object-position:center}
.ui-thoai .ui-chan-dung.thieu{height:520px;background:var(--ui-vien);clip-path:path('M240 0a120 130 0 0 1 60 243c110 20 170 90 180 277H0c10-187 70-257 180-277A120 130 0 0 1 240 0z')}
.ui-thoai .loi{position:absolute;left:440px;right:58px;top:790px;height:242px;padding:56px 82px 22px 140px;display:flex;flex-direction:column;justify-content:space-between;border-radius:20px;${TRANG};background-clip:padding-box;${vien('khung-chinh', 48, 6)}}
.ui-thoai .loi h2{position:absolute;left:140px;top:-30px;min-width:170px;min-height:56px;padding:8px 44px;text-align:center;font-size:28px;line-height:1.35;font-weight:700;color:var(--ui-trang);background:var(--ui-panel);background-clip:padding-box;border-radius:14px;${vien('the-ten', '24 34', 8)}}
.ui-thoai .loi p{font-size:32px;line-height:1.35;font-weight:500}
.ui-thoai .nut-hop{display:flex;justify-content:flex-end;gap:16px}
.ui-thoai .nut-hop .ui-nut:not(.chinh){background:none;border-image:none;font-weight:500;color:var(--ui-chu-phu)}
.ui-thoai.phai .ui-chan-dung{left:auto;right:58px}
.ui-thoai.phai .loi{left:58px;right:440px;padding:52px 140px 20px 82px}
.ui-thoai.phai .loi h2{left:auto;right:140px}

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
.ui-tab{display:flex;gap:8px;padding-left:10px}
.ui-tab-nut{position:relative;flex:1;min-height:58px;font:inherit;font-size:26px;font-weight:600;cursor:pointer;color:var(--ui-chu);background:none;${vien('tab-thuong', '28 24 8 46', '6 6 0')}}
.ui-tab-nut.dang-chon{color:var(--ui-muc);${vien('tab-chon', '28 24 8 46', '6 6 0')}}
.ui-hinh-lon{width:220px;height:200px;object-fit:contain;align-self:center;flex:none}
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
.ui-tam-dung{position:absolute;inset:0;background:var(--ui-toi)}
.ui-tam-dung .ui-panel{position:absolute;left:96px;top:260px;width:420px;min-height:500px;padding:36px;gap:16px}
.ui-tam-dung .cot{display:flex;flex-direction:column;gap:16px;margin-top:auto}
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
.ui-mo-dau .logo{display:block;width:820px;height:auto}
.ui-mo-dau .nguoi-home{position:absolute;pointer-events:none;animation:ui-dap-denh 5s ease-in-out infinite alternate}
.ui-mo-dau .nguoi-home.viet{left:357px;top:561px;width:210px}
.ui-mo-dau .nguoi-home.niamh{left:1353px;top:610px;width:195px;animation-duration:6s;animation-delay:-3s}
.ui-mo-dau.tinh .nguoi-home{animation:none}
@keyframes ui-dap-denh{from{transform:translateY(-8px)}to{transform:translateY(8px)}}
.ui-mo-dau .cot-giua{position:absolute;left:680px;top:622px;width:560px;display:flex;flex-direction:column;gap:13px}
.the-tiep{position:relative;display:flex;align-items:center;gap:22px;width:100%;min-height:128px;padding:16px 20px;font:inherit;text-align:left;color:var(--ui-muc);background:var(--ui-amber);border:4px solid var(--ui-amber);border-radius:16px}
button.the-tiep{cursor:pointer}
.the-tiep.trong{justify-content:center;text-align:center}
.the-tiep:disabled{color:var(--ui-chu);background:var(--ui-panel);border-color:var(--ui-khoa);cursor:default}
.the-tiep.hong{color:var(--ui-chu);background:var(--ui-panel);border-color:var(--ui-canh-bao)}
.the-tiep .anh-tram{width:140px;height:88px;flex:none;object-fit:cover;border-radius:10px;background:var(--ui-nen)}
.the-tiep .chu{display:flex;flex-direction:column;gap:4px;min-width:0;line-height:1.3}
.the-tiep .chu b{font-size:calc(var(--ui-co-panel) + 6px);line-height:1.2}
.the-tiep .chu>span{font-size:var(--ui-co-phu);font-weight:600}
.the-tiep .canh{display:flex;align-items:center;gap:10px}
.the-tiep .canh i{width:28px;height:28px;flex:none;background:url(anh/ui/huy-hieu-canh-bao.webp) center/contain no-repeat}
.ui-mo-dau .hang-duoi{display:flex;gap:14px}
.nut-home{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60px;padding:4px 16px;font:inherit;font-size:26px;font-weight:700;line-height:1.25;color:var(--ui-chu);background:var(--ui-panel);border:2px solid var(--ui-vien);border-radius:12px;cursor:pointer}
.cot-giua>.nut-home{flex:none}
.nut-home small{font-size:var(--ui-co-phu);font-weight:500;color:var(--ui-chu-phu)}
.nut-home:disabled{color:var(--ui-khoa);cursor:default}
.nut-home:focus{background:var(--ui-o);border-color:var(--ui-chu)}
.ui-goc .nut-home:focus,.ui-goc .the-tiep:focus{outline:4px solid var(--ui-chu);outline-offset:4px}
.ui-goc .nut-home:focus::after{content:none}
.ui-goc .the-tiep:focus::after{content:'▶';position:absolute;left:-44px;top:50%;transform:translateY(-50%);border:0;border-image:none;inset:auto auto auto -44px;font-size:26px;color:var(--ui-chu)}
.ui-mo-dau .hai-the{position:absolute;left:520px;top:200px;width:880px;height:580px;display:flex;gap:40px}
.the-nguoi{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:16px;padding:24px;font:inherit;color:var(--ui-chu);background:var(--ui-panel);border:4px solid var(--ui-vien);border-radius:20px;cursor:pointer}
.the-nguoi .nguoi{flex:1;min-height:0;width:100%;object-fit:contain}
.the-nguoi b{font-size:var(--ui-co-panel)}
.the-nguoi.dang-chon{border-color:var(--ui-amber)}
.the-nguoi.dang-chon::before{content:'';position:absolute;right:16px;top:16px;width:48px;height:48px;background:url(anh/ui/huy-hieu-du.webp) center/contain no-repeat}
.ui-mo-dau .giong{position:absolute;left:520px;width:880px;top:800px;text-align:center}
.ui-mo-dau .di{position:absolute;left:760px;width:400px;top:864px;display:flex;justify-content:center}
.ui-mo-dau .di .ui-nut{width:400px;min-height:72px;font-size:var(--ui-co-panel)}
.ui-mo-dau .giua-phim{position:absolute;left:535px;width:850px;top:176px;display:flex;flex-direction:column;gap:20px;text-align:center}
.ui-mo-dau .giua-phim .ui-panel{flex:none;text-align:left;padding:32px 56px}
.ui-ds-phim{display:flex;flex-direction:column}
.ui-ds-phim .ui-bang-phim{min-height:72px;gap:32px;border-bottom:2px dashed var(--ui-chu-phu)}
.ui-ds-phim .ui-bang-phim>span:first-child{width:250px;flex:none}
.ui-net{display:inline-flex;flex:none;width:30px;height:30px}
.ui-net svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ui-cai-dat header{position:absolute;left:120px;top:56px;width:1680px;height:56px;display:flex;align-items:center;gap:16px}
.ui-cai-dat header .ui-net{width:40px;height:40px}
.ui-cai-dat header h1{font-size:calc(var(--ui-co-ten) + 4px);line-height:56px;font-weight:700;white-space:nowrap}
.ui-cai-dat header>i:not(.ui-net){flex:1;height:4px;margin:0 4px;border-radius:2px;background:var(--ui-vien-nut)}
.ui-cai-dat header .ui-phu{font-size:var(--ui-co-phu);white-space:nowrap}
.ui-cai-dat nav{position:absolute;left:120px;top:152px;width:340px;display:flex;flex-direction:column;gap:12px}
.the-nhom{display:flex;align-items:center;gap:18px;width:100%;min-height:96px;padding:10px 20px;font:inherit;text-align:left;color:var(--ui-chu);background:var(--ui-panel);border:2px solid var(--ui-vien);border-radius:14px;cursor:pointer}
.the-nhom b{display:block;font-size:26px;line-height:1.3}
.the-nhom small{display:block;font-size:calc(var(--ui-co-phu) - 2px);line-height:1.25;color:var(--ui-chu-phu)}
.the-nhom:hover{border-color:var(--ui-chu)}
.the-nhom.dang-chon{color:var(--ui-muc);background:var(--ui-amber);border-color:var(--ui-amber)}
.the-nhom.dang-chon small{color:var(--ui-muc)}
.ui-cai-dat .ui-panel{position:absolute;top:152px;height:832px}
.ui-cai-dat .ui-panel.giua{left:494px;width:877px;padding:16px 10px}
.ui-cai-dat .cuon{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:2px;padding:0 22px;scrollbar-width:thin;scrollbar-color:var(--ui-vien-nut) transparent}
.ui-cai-dat .giua.con-tren .cuon{mask-image:linear-gradient(transparent,black 48px)}
.ui-cai-dat .giua.con-duoi .cuon{mask-image:linear-gradient(black calc(100% - 48px),transparent)}
.ui-cai-dat .giua.con-tren.con-duoi .cuon{mask-image:linear-gradient(transparent,black 48px,black calc(100% - 48px),transparent)}
.ui-cai-dat .giua.con-tren::before{content:'▲';position:absolute;top:0;left:50%;font-size:18px}
.ui-cai-dat .giua.con-duoi::after{content:'▼';position:absolute;bottom:0;left:50%;font-size:18px}
.ui-cai-dat h3{display:flex;flex:none;align-items:center;gap:12px;min-height:36px;font-size:var(--ui-co-phu);color:var(--ui-chu-phu)}
.ui-cai-dat h3::after{content:'';flex:1;border-top:2px dashed var(--ui-chu-phu)}
.ui-cai-dat .ghi{font-size:var(--ui-co-phu);color:var(--ui-chu-phu)}
.ui-cai-dat .ui-ds-phim{flex:none}
.nhan-muc{display:flex;align-items:center;gap:16px;min-width:0}
.nhan-muc b{display:block;font-size:var(--ui-co-chu);line-height:1.3}
.nhan-muc small{display:block;font-size:calc(var(--ui-co-phu) - 2px);font-weight:500;line-height:1.3;color:var(--ui-chu-phu)}
.ui-cai-dat .ui-panel.phai{left:1406px;width:394px;padding:28px 24px;gap:16px;overflow:auto}
.ui-cai-dat .phai>*{flex:none}
.ui-cai-dat .xem-truoc{position:relative;width:100%;height:268px;overflow:hidden;border-radius:10px;background:var(--ui-nen)}
.xem-truoc .nua{position:absolute;inset:0;overflow:hidden}
.xem-truoc .nua img{width:100%;height:100%;object-fit:cover}
.xem-truoc .phai-nua{clip-path:inset(0 0 0 50%);border-left:0}
.xem-truoc::after{content:'';position:absolute;left:calc(50% - 1px);top:0;bottom:0;width:3px;background:var(--ui-trang)}
.xem-truoc .nhan{position:absolute;left:8px;bottom:8px;z-index:1;padding:2px 10px;font-size:var(--ui-co-phu);font-weight:700;border-radius:6px;background:var(--ui-nen)}
.xem-truoc .nhan.cuoi{left:auto;right:8px}
.xem-truoc .xem-goi-y{position:absolute;left:52%;right:8px;top:12px;padding:8px;font-size:var(--ui-co-phu);line-height:1.3;background:var(--ui-nen);border-radius:10px;text-align:center}
.ui-cai-dat dl>div{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;border-top:2px dashed var(--ui-vien);font-size:var(--ui-co-phu)}
.ui-cai-dat dt{color:var(--ui-chu-phu)}
.ui-cai-dat dd{font-weight:700;text-align:right}
.ui-cai-dat .vach{display:flex;gap:6px}
.ui-cai-dat .vach i{width:28px;height:10px;border-radius:5px;background:var(--ui-vien)}
.ui-cai-dat .vach i.co{background:var(--ui-vien-nut)}
.ui-muc-cd{position:relative;flex:none;display:flex;justify-content:space-between;align-items:center;gap:20px;width:100%;min-height:76px;padding:6px 12px;font:inherit;font-weight:600;text-align:left;color:inherit;background:none;border:2px solid transparent;border-bottom:2px dashed var(--ui-chu-phu);cursor:pointer}
.ui-muc-cd:focus,.ui-muc-cd:focus-within{border:2px solid var(--ui-amber);border-radius:8px;background:var(--ui-amber-nhat)}
.ui-goc .ui-muc-cd:focus::after,.ui-goc .ui-muc-cd input:focus::after{content:none}
.ui-muc-cd .gia{display:flex;flex:none;align-items:center;gap:16px}
.ui-muc-cd .gia>b{min-width:72px;text-align:right}
.ui-muc-cd input{width:240px;height:32px;accent-color:var(--ui-amber);cursor:pointer}
.ui-muc-cd .cong-tac{position:relative;width:88px;height:44px;border-radius:22px;background:var(--ui-khoa)}
.ui-muc-cd .cong-tac::after{content:'';position:absolute;left:6px;top:6px;width:32px;height:32px;border-radius:50%;background:var(--ui-trang)}
.ui-muc-cd[aria-checked=true] .cong-tac{background:var(--ui-amber)}
.ui-muc-cd[aria-checked=true] .cong-tac::after{left:50px}
.ui-muc-cd .day-o{display:flex;flex:none;border:2px solid var(--ui-muc);border-radius:8px;overflow:hidden}
.ui-muc-cd .day-o b{padding:6px 14px;white-space:nowrap}
.ui-muc-cd .day-o b+b{border-left:2px solid var(--ui-muc)}
.ui-muc-cd .day-o b.chon{background:var(--ui-muc);color:var(--ui-trang)}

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

/* UI-14 Chuẩn bị bán: một món trong Menu */
.ui-mon{display:flex;align-items:center;gap:16px;min-height:150px;padding:12px 0;border-bottom:2px dashed var(--ui-vien)}
.ui-mon .giua{flex:1;display:flex;flex-direction:column;gap:12px}
.ui-mon .ten{font-size:26px;line-height:1.2;font-weight:600}
.ui-mon .ten small{margin-left:12px;font-size:var(--ui-co-chu)}
.ui-mon .nut-mon{display:flex;gap:14px;align-items:flex-start}
.ui-mon.trong{justify-content:center;color:var(--ui-chu-phu);border:2px dashed var(--ui-vien);border-radius:14px}

/* HUD cảng */
.ui-cang-menu{position:absolute;left:96px;bottom:54px;padding:14px 20px}
.ui-cang-menu .mon{display:flex;align-items:center;gap:12px;min-height:56px}
.ui-cang-menu .mon .ui-icon{width:48px;height:48px}
.ui-cang-menu .mon small{font-size:var(--ui-co-phu)}
.ui-cang-menu .mon b{margin-left:auto;font-size:26px}
.ui-cang-menu .mon.het{opacity:.5}
.ui-cang-gio{position:absolute;left:96px;top:54px}
.ui-cang-tally{position:absolute;right:96px;top:54px;display:flex;align-items:center;gap:20px;white-space:nowrap}
.ui-cang-tally .cho{color:var(--ui-canh-bao);font-weight:600}
.ui-cang-goi{position:absolute;left:50%;bottom:54px;transform:translateX(-50%);max-width:800px;font-size:26px;font-weight:600;text-align:center}
`;
