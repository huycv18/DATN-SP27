// CSS của bộ khung. Màu và cỡ lấy từ biến trong mau.mjs.
import { bienCss, PHONG, PHONG_HUD } from './mau.mjs';

export const KIEU = `
.ui-goc{${bienCss()};position:absolute;left:0;top:0;transform-origin:0 0;z-index:30;pointer-events:none;width:var(--ui-co-rong);height:var(--ui-co-cao);
  color:var(--ui-chu);font:var(--ui-co-chu)/1.4 ${PHONG};text-align:left}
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

.ui-panel{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:16px;padding:var(--ui-co-trong-panel);
  background:var(--ui-panel);border:var(--ui-co-vien) solid var(--ui-vien);border-radius:var(--ui-co-bo)}
.ui-panel h2{font-size:var(--ui-co-panel);line-height:1.3;font-weight:600}
.ui-panel-than{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px;padding:4px;scrollbar-color:var(--ui-vien) transparent}

.ui-nut,.ui-hang-nut,.ui-the-nut{font:inherit;color:var(--ui-chu);cursor:pointer;background:var(--ui-o);
  border:var(--ui-co-vien) solid var(--ui-vien-nut);border-radius:var(--ui-co-bo)}
.ui-nut{min-height:var(--ui-co-nut);padding:8px 24px;display:inline-flex;align-items:center;justify-content:center;gap:12px;font-weight:600}
.ui-nut.chinh{background:var(--ui-amber);border-color:var(--ui-amber);color:var(--ui-nen);font-weight:700}
.ui-nut.dang-chon{border-color:var(--ui-amber);color:var(--ui-amber)}
.ui-nut.nguy{border-color:var(--ui-nguy)}
.ui-nut:disabled{color:var(--ui-khoa);border-color:var(--ui-khoa);border-style:dashed;background:var(--ui-panel);cursor:default}
.ui-nut:disabled::before{content:'';width:16px;height:16px;flex:none;background:currentColor;
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 7V5a4 4 0 018 0v2h1v8H3V7zm2 0h4V5a2 2 0 00-4 0z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 7V5a4 4 0 018 0v2h1v8H3V7zm2 0h4V5a2 2 0 00-4 0z'/%3E%3C/svg%3E") center/contain no-repeat}
.ui-nut-bao{display:inline-flex;flex-direction:column;align-items:flex-start;gap:4px}
.ui-ly-do{font-size:var(--ui-co-phu);color:var(--ui-chu)}
.ui-goc kbd{font:inherit;font-size:var(--ui-co-phu);min-width:32px;padding:0 8px;text-align:center;border:var(--ui-co-vien) solid currentColor;border-radius:8px}
.ui-goc button:focus,.ui-goc input:focus{outline:4px solid var(--ui-chu);outline-offset:2px}

.ui-hang,.ui-hang-nut{display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;min-height:var(--ui-co-nut);
  padding:8px 16px;background:var(--ui-o);border:var(--ui-co-vien) solid var(--ui-vien);border-radius:var(--ui-co-bo);text-align:left}
.ui-hang .gia-tri,.ui-hang-nut .gia-tri{flex:none;font-weight:600}
.ui-hang.dat .gia-tri,.ui-hang-nut.dat .gia-tri{color:var(--ui-dat)}
.ui-hang.thieu .gia-tri,.ui-hang-nut.thieu .gia-tri{color:var(--ui-nguy)}
.ui-hang.dang-chon,.ui-hang-nut.dang-chon{border-color:var(--ui-amber)}

.ui-luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:16px;align-content:start}
.ui-the,.ui-the-nut{display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:12px;min-width:0;text-align:left;
  background:var(--ui-o);border:var(--ui-co-vien) solid var(--ui-vien);border-radius:var(--ui-co-bo)}
.ui-the .hinh,.ui-the-nut .hinh{min-height:104px;display:flex;align-items:center;justify-content:center;padding:8px;text-align:center;
  border-radius:8px;background:var(--ui-vien);overflow-wrap:anywhere}
.ui-the .hinh,.ui-the-nut .hinh{flex-direction:column;gap:4px;background:var(--ui-panel)}
.ui-icon{width:40px;height:40px;object-fit:contain;flex:none}
.ui-icon-to{width:88px;height:88px;object-fit:contain}
.ui-khoang{width:100%;height:104px;object-fit:contain}
.ui-chan-dung.vat{object-fit:contain;object-position:center;padding:24px}
.ui-khoang-to{display:block;max-width:100%;height:300px;margin:0 auto;object-fit:contain}
.ui-chan-dung{width:220px;height:220px;object-fit:cover;object-position:top;border-radius:var(--ui-co-bo);border:var(--ui-co-vien) solid var(--ui-vien-nut);background:var(--ui-o);flex:none}
.ui-loi-noi{display:flex;gap:28px;align-items:center}
.co-tranh>.ui-dau{flex-direction:column;align-items:flex-start;gap:6px}
.ui-nen-tranh{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1}
.co-tranh{isolation:isolate;background:none}
.ui-hop-nen.ben-phai{justify-content:flex-end;padding-right:64px}
.ui-bang-phim{display:grid;grid-template-columns:180px 1fr;gap:12px;align-items:center;min-height:42px}
.ui-bang-phim span:first-child{display:flex;gap:8px}
.ui-chi-dan{position:absolute;left:50%;bottom:236px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;white-space:nowrap;pointer-events:none;
  padding:12px 28px;font-size:30px;font-weight:600;color:var(--ui-chu);background:var(--ui-nen-mo);border:var(--ui-co-vien) solid var(--ui-amber);border-radius:var(--ui-co-bo);z-index:5}
.ui-chi-dan[hidden]{display:none}
.ui-chi-dan[data-o=man]{bottom:20px}
.ui-chi-dan[data-o=cang]{bottom:36px}
.ui-chi-dan kbd{font:inherit;padding:0 14px;border:var(--ui-co-vien) solid currentColor;border-radius:8px}
.ui-chi-dan.canh{border-color:var(--ui-nguy)}
.ui-kem-icon{display:inline-flex;align-items:center;gap:12px}
.ui-the .duoi,.ui-the-nut .duoi{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.ui-the .so,.ui-the-nut .so{font-weight:700}
.ui-the .phu,.ui-the-nut .phu{color:var(--ui-chu-phu);font-size:var(--ui-co-phu)}
.ui-the.hiem,.ui-the-nut.hiem{border-color:var(--ui-hiem)}
.ui-the.hiem .dau-hiem,.ui-the-nut.hiem .dau-hiem{color:var(--ui-hiem)}
.ui-the.chet .hinh,.ui-the-nut.chet .hinh{border:var(--ui-co-vien) dashed var(--ui-nguy)}
.ui-the.dang-chon,.ui-the-nut.dang-chon{border-color:var(--ui-amber)}

.ui-thanh{display:flex;flex-direction:column;gap:4px;min-width:240px}
.ui-thanh .nhan{display:flex;justify-content:space-between;gap:24px}
.ui-thanh .ray{height:16px;border-radius:8px;background:var(--ui-vien);overflow:hidden}
.ui-thanh .day{height:100%;background:var(--ui-chu)}

.ui-o-tb{width:176px;min-height:104px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px;
  text-align:center;background:var(--ui-nen-hud);border:var(--ui-co-vien) solid var(--ui-vien);border-radius:var(--ui-co-bo)}
.ui-o-tb.cam{width:208px;min-height:128px;border-color:var(--ui-amber);border-width:4px}
.ui-o-tb.het{border-style:dashed}
.ui-o-tb.het .ten{text-decoration:line-through}
.ui-o-tb .dan{font-size:var(--ui-co-phu)}

.ui-so{display:inline-flex;align-items:center;gap:8px}
.ui-so .ui-nut{min-width:var(--ui-co-nut);padding:0 16px}
.ui-so .gia-tri{min-width:64px;text-align:center;font-weight:700}

.ui-nhap{font:inherit;color:var(--ui-chu);min-height:var(--ui-co-nut);padding:8px 16px;min-width:360px;
  background:var(--ui-o);border:var(--ui-co-vien) solid var(--ui-vien-nut);border-radius:var(--ui-co-bo)}

.ui-hop-nen{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:var(--ui-nen-mo)}
.ui-hop{width:760px;display:flex;flex-direction:column;gap:24px;padding:40px;background:var(--ui-panel);
  border:var(--ui-co-vien) solid var(--ui-vien);border-radius:var(--ui-co-bo)}
.ui-hop h2{font-size:var(--ui-co-panel)}
.ui-hop .nut-hop{display:flex;justify-content:flex-end;align-items:flex-start;gap:16px}

.ui-bao{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;max-width:440px;top:var(--ui-co-le-doc);padding:8px 24px;text-align:center;pointer-events:none;background:var(--ui-nen-hud);
  border:var(--ui-co-vien) solid var(--ui-vien);border-radius:var(--ui-co-bo)}
/* Đang bay: hạ xuống dưới tên khu. Mở Cargo: thêm lệch trái, tránh panel. */
.ui-man-lop:empty~.ui-bao,.ui-man-lop:has([data-bay])~.ui-bao{top:194px}
.ui-man-lop:has([data-bay])~.ui-bao{right:308px}
.ui-bao.dat{border-color:var(--ui-dat)}
.ui-bao.thieu{border-color:var(--ui-nguy)}
.ui-trong{color:var(--ui-chu-phu);padding:48px;text-align:center}

.ui-goc [hidden]{display:none!important}
.ui-hud-man{position:absolute;inset:0;font-family:${PHONG_HUD};font-variant-numeric:tabular-nums;color:var(--ui-hud-chu)}
/* Tấm khí cụ: nền đặc, góc vát quay vào giữa màn, gờ dày ở cạnh bắt vít. Hai lớp để viền chạy cả cạnh vát. */
.ui-tam{position:relative;isolation:isolate;padding:8px 18px;background:var(--ui-hud-net);--cat:18px;--hinh:polygon(0 0,calc(100% - var(--cat)) 0,100% var(--cat),100% 100%,0 100%);clip-path:var(--hinh)}
.ui-tam::before{content:'';position:absolute;inset:2px;background:var(--ui-hud-tam);clip-path:var(--hinh);z-index:-1}
.ui-tam.tl{--hinh:polygon(var(--cat) 0,100% 0,100% 100%,0 100%,0 var(--cat))}
.ui-tam.bl{--hinh:polygon(0 0,100% 0,100% 100%,var(--cat) 100%,0 calc(100% - var(--cat)))}
.ui-tam.ray-l,.ui-tam.ray-r,.ui-tam.ray-b{--ray:var(--ui-hud-net)}
.ui-tam.ray-l{padding-left:26px}.ui-tam.ray-r{padding-right:26px}
.ui-tam.ray-l::after,.ui-tam.ray-r::after,.ui-tam.ray-b::after{content:'';position:absolute;background:var(--ray)}
.ui-tam.ray-l::after{left:0;top:0;bottom:0;width:8px}.ui-tam.ray-r::after{right:0;top:0;bottom:0;width:8px}.ui-tam.ray-b::after{left:0;right:0;bottom:0;height:8px}
.ui-tam.chu-y{background:var(--ui-hud-chu-y);color:var(--ui-hud-chu-y);--ray:var(--ui-hud-chu-y)}
.ui-tam.mat{background:var(--ui-hud-lot);color:var(--ui-hud-lot);font-weight:700}
.ui-tam.mat::before{background:var(--ui-hud-mat)}
.ui-hud-the.amber{font-weight:600}
.ui-hud-man .thieu{color:var(--ui-hud-mat);font-weight:700;text-shadow:0 0 8px var(--ui-hud-lot),0 0 4px var(--ui-hud-lot)}
.ui-hud-man .phu{color:var(--ui-hud-phu);font-size:var(--ui-co-chu)}
.ui-hud-man .nhan-muc{color:var(--ui-hud-phu);letter-spacing:4px;font-size:24px}

/* Cột Oxy 20 đốt, mỗi đốt 5% */
.ui-hud-cot{position:absolute;left:96px;bottom:54px;width:76px;height:340px;padding:10px 12px;display:flex;flex-direction:column-reverse;gap:3px}
.ui-hud-cot.muc25{background:var(--ui-hud-chu-y)}
.ui-hud-cot.muc10{background:var(--ui-hud-mat)}
.ui-hud-cot.thieu-dash{outline:4px solid var(--ui-hud-mat);outline-offset:3px}
.ui-hud-dot{flex:none;height:13px;position:relative;border:2px solid var(--ui-hud-net)}
.ui-hud-dot i{position:absolute;left:-1px;right:-1px;bottom:-1px;background:var(--ui-hud-oxy)}
.ui-hud-vach{position:absolute;left:178px;color:var(--ui-hud-phu);font-size:var(--ui-co-chu);text-shadow:0 0 6px var(--ui-hud-lot),0 0 3px var(--ui-hud-lot)}
.ui-hud-duoi-trai{position:absolute;left:256px;bottom:54px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.ui-hud-so{width:320px}
.ui-hud-so.ui-tam{--cat:30px}
.ui-hud-so .dau{display:flex;gap:16px;align-items:baseline}
.ui-hud-so .hao{color:var(--ui-hud-chu-y)}
.ui-hud-so .so{display:flex;align-items:baseline;gap:8px}
.ui-hud-so .so b{font-size:100px;line-height:1;font-weight:700;color:var(--ui-hud-oxy)}
.ui-hud-so .so span{font-size:34px;color:var(--ui-hud-phu)}
.ui-hud-binh{width:320px;display:flex;gap:14px;align-items:center}
.ui-hud-icon{display:inline-flex;width:44px;height:40px;flex:none}
.ui-hud-slot img.ui-hud-icon{width:76px;height:60px;object-fit:contain}
.ui-o-tb .ui-icon{width:56px;height:48px}
.ui-hud-icon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:5}
.ui-hud-canh{font-size:30px}
.ui-hud-canh.muc25,.ui-hud-canh.muc10{font-size:36px;font-weight:700;text-transform:uppercase}

/* Cargo: thước cân liền */
.ui-hud-duoi-phai{position:absolute;right:96px;bottom:54px;display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.ui-hud-nhat{display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.ui-hud-cargo{width:416px}
.ui-hud-cargo .dau{display:flex;justify-content:space-between;align-items:baseline}
.ui-hud-cargo .kg b{font-size:50px;line-height:1.1;font-weight:700}
.ui-hud-cargo .kg span{font-size:28px;color:var(--ui-hud-phu)}
.ui-hud-thuoc{height:22px;padding:3px;border:2px solid var(--ui-hud-net)}
.ui-hud-thuoc i{display:block;height:100%;background:var(--ui-hud-chu)}
.ui-hud-cargo.gan .ui-hud-thuoc i{background:var(--ui-hud-chu-y)}
.ui-hud-cargo.day .ui-hud-thuoc i{background:repeating-linear-gradient(45deg,var(--ui-hud-chu-y) 0 8px,var(--ui-hud-lot) 8px 14px)}
.ui-hud-khac{height:10px;margin-top:4px;background:repeating-linear-gradient(90deg,var(--ui-hud-net) 0 2px,transparent 2px calc(100% / 6))}

/* Toolbelt */
.ui-hud-duoi{position:absolute;left:0;right:0;bottom:54px;display:flex;flex-direction:column;align-items:center;gap:12px}
.ui-hud-o{display:flex;align-items:flex-end;gap:10px}
.ui-hud-slot{width:154px;height:128px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;padding:6px;text-align:center;line-height:1.1;font-size:var(--ui-co-chu)}
.ui-hud-slot.cam{width:178px;height:148px;color:var(--ui-hud-lot)}
.ui-hud-slot.cam::before{background:var(--ui-hud-chu)}
.ui-hud-slot.het{color:var(--ui-hud-chu-y)}
.ui-hud-slot.het .ten{text-decoration:line-through}
.ui-hud-slot kbd{position:absolute;left:8px;top:8px;min-width:28px;padding:0;border:0;border-radius:0;background:var(--ui-hud-chu);color:var(--ui-hud-lot);font-weight:700;font-size:var(--ui-co-chu);line-height:28px}
.ui-hud-slot.cam kbd{background:var(--ui-hud-lot);color:var(--ui-hud-chu)}

/* Góc trên: tên khu giữa, khung Minimap và mục tiêu bên phải, dòng kéo buồng bên trái */
.ui-hud-giua{position:absolute;left:660px;right:660px;top:54px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.ui-hud-dong{position:absolute;left:96px;top:54px;max-width:520px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.ui-hud-map{position:absolute;border:2px solid var(--ui-hud-net);border-top-width:8px}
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
/* Mở World Map: khung bản đồ bắt đầu ở x 230, cụm Oxy nằm trọn trong lề trái. */
.ui-hud-man.ban-do .ui-hud-vach{display:none}
.ui-hud-man.ban-do .ui-hud-cot{left:84px}
.ui-hud-man.ban-do .ui-hud-duoi-trai{left:24px;bottom:402px;width:196px;align-items:stretch}
.ui-hud-man.ban-do .ui-hud-so{width:auto;padding-left:14px;padding-right:14px}
.ui-hud-man.ban-do .ui-hud-so .dau{flex-wrap:wrap;gap:0 12px}
.ui-hud-man.ban-do .ui-hud-so .so b{font-size:60px}
.ui-hud-man.ban-do .ui-hud-so .so span{font-size:26px}
.ui-hud-man.ban-do .ui-hud-canh{font-size:28px;padding-left:10px;padding-right:10px;text-align:center}

/* UI-31 Cargo: panel bên phải x 56-95, y 8-92. Phần còn lại của màn vẫn nhận chuột. */
.ui-man-lop:has([data-bay]){pointer-events:none}
.ui-cargo{position:absolute;left:1075px;top:86px;width:749px;height:907px;display:flex;pointer-events:auto}
.ui-cargo .ui-panel{background:var(--ui-panel)}
.ui-cargo-dau{display:flex;justify-content:space-between;align-items:center;gap:24px}
.ui-cargo-tb{display:flex;gap:8px}
.ui-cargo-tb .ui-o-tb,.ui-cargo-tb .ui-o-tb.cam{flex:1;width:auto;min-width:0;min-height:88px}
.ui-cargo .ui-luoi{grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.ui-cargo .ui-the-nut{padding:2px;gap:4px}
.ui-cargo .ui-the-nut .hinh{padding:2px;line-height:1.2}
.ui-cargo .ui-icon-to{width:64px;height:64px}
.ui-cargo .ui-the-nut .duoi{justify-content:center;gap:0 6px}
.ui-cargo-day{display:flex;align-items:center;gap:16px;border-top:var(--ui-co-vien) solid var(--ui-vien);padding-top:16px}
.ui-cargo-day .mon{flex:1;min-width:0}
.ui-cargo-day .mon b{font-size:var(--ui-co-panel);line-height:1.3}

/* Màn cảng, chuẩn bị bán, báo cáo phiên. */
.ui-dam{font-weight:700}
.ui-to{font-size:var(--ui-co-panel);font-weight:700}
.ui-chu-dat{color:var(--ui-dat)}
.ui-chu-nguy{color:var(--ui-nguy)}
.ui-chu-amber{color:var(--ui-amber)}
.ui-canh-phai{text-align:right}
.ui-muc{font-weight:700;margin-top:var(--ui-co-o)}
.ui-hang.tong{font-size:var(--ui-co-panel);border-color:var(--ui-amber)}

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
