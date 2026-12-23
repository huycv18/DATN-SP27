// CSS của bộ khung. Màu và cỡ lấy từ biến trong mau.mjs.
import { bienCss, PHONG } from './mau.mjs';

export const KIEU = `
.ui-goc{${bienCss()};position:absolute;width:var(--ui-co-rong);height:var(--ui-co-cao);
  color:var(--ui-chu);font:var(--ui-co-chu)/1.4 ${PHONG};text-align:left}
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
.ui-hud-man{position:absolute;inset:0}
.ui-hud-the{padding:8px 16px;background:var(--ui-nen-hud);border:var(--ui-co-vien) solid var(--ui-vien);border-radius:var(--ui-co-bo)}
.ui-hud-the.amber{color:var(--ui-amber);font-weight:600}
.ui-hud-man .thieu{color:var(--ui-nguy);font-weight:700;text-shadow:0 0 8px var(--ui-nen),0 0 4px var(--ui-nen)}
.ui-hud-man .phu{color:var(--ui-chu-phu)}
.ui-hud-canh{position:absolute;left:96px;top:54px}
.ui-hud-binh{position:absolute;left:557px;top:97px}
.ui-hud-trai{position:absolute;left:96px;top:97px;width:442px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.ui-hud-trai>.ui-hud-the{width:100%;padding:4px 12px 8px}
.ui-hud-trai>.ui-hud-the.kg{width:326px}
.ui-hud-the.kg .ray{height:10px}
.ui-hud-dong{display:flex;flex-direction:column;gap:8px}
.ui-hud-the.canh-bao{padding:0 12px;color:var(--ui-canh-bao);border-color:var(--ui-canh-bao);font-weight:700}
.ui-hud-the.canh-bao.gap{color:var(--ui-nguy);border-color:var(--ui-nguy);border-width:4px}
.ui-thanh.thieu-dash .ray{outline:4px solid var(--ui-nguy);outline-offset:2px}
.ui-hud-phai{position:absolute;right:96px;top:378px;width:480px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;text-align:right}
.ui-hud-giua{position:absolute;left:660px;right:660px;top:54px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.ui-hud-duoi{position:absolute;left:0;right:0;bottom:54px;display:flex;flex-direction:column;align-items:center;gap:12px}
.ui-hud-o{display:flex;align-items:flex-end;gap:12px}
.ui-hud-nhat{position:absolute;right:96px;top:594px;display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.ui-hud-vien{position:absolute;inset:0;border:12px solid var(--ui-canh-bao)}
.ui-hud-vien.gap{border-width:28px;border-color:var(--ui-nguy)}
.ui-hud-ket{position:absolute;left:0;right:0;top:440px;display:flex;flex-direction:column;align-items:center;gap:16px;padding:32px;background:var(--ui-nen-hud)}
.ui-hud-ket h2{font-size:var(--ui-co-ten)}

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
.ui-cargo .ui-the-nut .duoi{justify-content:center;gap:0 6px}
.ui-cargo-day{display:flex;align-items:center;gap:16px;border-top:var(--ui-co-vien) solid var(--ui-vien);padding-top:16px}
.ui-cargo-day .mon{flex:1;min-width:0}
.ui-cargo-day .mon b{font-size:var(--ui-co-panel);line-height:1.3}
`;
