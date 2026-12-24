// CSS của bộ khung. Màu và cỡ lấy từ biến trong mau.mjs.
import { bienCss, PHONG, PHONG_HUD } from './mau.mjs';

// Montserrat (Lead chọn 2026-12-24, OFL, giấy phép ở phong/). Một file cho mọi độ đậm.
const NAP_PHONG = '@font-face{font-family:Montserrat;font-weight:100 900;font-display:swap;src:url(phong/montserrat-wght.ttf) format("truetype")}';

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
.ui-dau{display:flex;align-items:center;gap:32px}
.ui-dau h1{font-size:var(--ui-co-ten);line-height:1.2;font-weight:700}
.ui-phu{color:var(--ui-chu-phu)}
.ui-phai{margin-left:auto;display:flex;align-items:center;gap:24px}
.ui-than{flex:1;min-height:0;display:flex;gap:var(--ui-co-giua-panel)}
.ui-chan{display:flex;gap:32px;color:var(--ui-chu-phu);font-size:var(--ui-co-phu)}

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
.ui-goc input:focus{border-color:var(--ui-chu)}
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
.ui-man.dau-doc>.ui-dau{flex-direction:column;align-items:flex-start;gap:6px}
.ui-nen-tranh{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1}
.co-tranh{isolation:isolate;background:none}
.ui-hop-nen.ben-phai{justify-content:flex-end;padding-right:64px}
.ui-bang-phim{display:grid;grid-template-columns:180px 1fr;gap:12px;align-items:center;min-height:42px}
.ui-bang-phim span:first-child{display:flex;gap:8px}
.ui-chi-dan{position:absolute;left:50%;bottom:236px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;white-space:nowrap;pointer-events:none;
  padding:10px 40px;font-size:26px;font-weight:600;color:var(--ui-chu);background:var(--ui-panel);background-clip:padding-box;border-radius:14px;z-index:5;${vien('the-ten', '24 34', 8)}}
.ui-chi-dan[hidden]{display:none}
.ui-chi-dan[data-o=man]{bottom:20px}
.ui-chi-dan[data-o=cang]{bottom:36px}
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
.ui-so .ui-nut{min-width:var(--ui-co-nut);padding:0 16px}
.ui-so .gia-tri{min-width:64px;text-align:center;font-weight:700}

.ui-nhap{font:inherit;color:var(--ui-chu);min-height:var(--ui-co-nut);padding:8px 16px;min-width:360px;
  background:var(--ui-o);border:3px solid var(--ui-vien-nut);border-radius:10px}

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
.ui-tram{isolation:isolate}
.ui-tranh-tram{width:100%;height:100%;pointer-events:none;z-index:-1}
.ui-tram .ui-dau{position:absolute;left:58px;right:58px;top:32px;height:64px}
.ui-tram .ui-dau .ui-phai{gap:12px}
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
.ui-cargo{position:absolute;left:1152px;top:96px;width:672px;height:888px;display:flex;pointer-events:auto}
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
.ui-mon{display:flex;flex-direction:column;gap:var(--ui-co-o);padding:12px 0;border-bottom:var(--ui-co-vien) solid var(--ui-vien)}
.ui-mon .ten{font-weight:600}
.ui-mon .nut-mon{display:flex;gap:var(--ui-co-o);align-items:flex-start;flex-wrap:wrap}

/* HUD cảng */
.ui-cang-menu{position:absolute;left:96px;top:54px;width:360px}
.ui-cang-menu .ds{display:flex;flex-direction:column;gap:4px}
.ui-cang-menu .ui-hang{min-height:0;padding:4px 8px}
.ui-cang-menu .ui-hang.het{color:var(--ui-chu-phu)}
.ui-cang-gio{position:absolute;left:768px;width:384px;top:54px;display:flex;justify-content:center;text-align:center}
.ui-cang-tally{position:absolute;right:96px;top:54px;text-align:right}
.ui-cang-tally .cho{color:var(--ui-amber);font-weight:600}
.ui-cang-duoi{position:absolute;left:96px;bottom:54px;display:flex;flex-direction:column;align-items:flex-start;gap:var(--ui-co-o)}
.ui-cang-phim{color:var(--ui-chu-phu);font-size:var(--ui-co-phu);white-space:pre}
`;
