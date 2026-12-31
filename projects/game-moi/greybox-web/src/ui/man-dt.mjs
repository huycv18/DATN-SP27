// GD-154: Kho, Đã về trạm, Xưởng, Shop trên màn chạm (ux/dien-thoai.md 3c). Một khung chung: đầu khung, lưới ô 56 px,
// cột phải 260 px, nút X góc phải trên và nút chính ở cùng một chỗ trên mọi màn. Dữ liệu và thao tác dùng chung với bản PC.
import { el, giaKe, giaTai } from './bo.mjs';
import { hinhVat, hinhMa } from './hinh-vat.mjs';
import { napManhDt } from './manh-dt.mjs';
import { PHONG } from './mau.mjs';
import { vien, kieuGoc, nutDt, nutSo, chiChamTrenNut, hinhChung } from './tui.mjs';
import { nutX } from './bo.mjs';

export const laDtMay = () => !!globalThis.document?.querySelector?.('.ui-goc.dt-may');

const M = '.ui-man-lop .dt-man';
// Số vị trí ở 962 x 325. --ml --mr --mb: lề an toàn 32 và 16 px.
const KIEU = `
${kieuGoc(M)}
/* kieu.mjs kéo mọi màn vào giữa khung rộng (left: --ria). Màn này tự tính từ mép thật. */
${M}{left:0!important;pointer-events:auto;background:var(--ui-nen-mo);--ml:max(32px,env(safe-area-inset-left));--mr:max(32px,env(safe-area-inset-right));--mb:max(16px,env(safe-area-inset-bottom));font:600 14px/17px ${PHONG}}
${M} .bat{left:var(--ml);right:var(--mr);top:26px;bottom:9px;${vien('dt-khung-bat', 66, '33px', '5px')}}
${M} .nap{left:calc(var(--ml) + 4px);right:calc(var(--mr) + 272px);top:5px;height:36px;${vien('dt-khung-nap', 42, '21px', '5px')};display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 12px;font-size:14px;white-space:nowrap}
${M} .nap *{position:static}
${M} .nap b{font-size:18px;font-weight:800}
${M} .ngan{left:calc(var(--ml) + 9px);right:calc(var(--mr) + 264px);top:46px;bottom:calc(var(--mb) + 69px);${vien('dt-khung-ngan', 42, '21px', '7px')}}
${M} .luoi{left:calc(var(--ml) + 12px);right:calc(var(--mr) + 267px);top:49px;bottom:calc(var(--mb) + 71px);display:grid;grid-template-columns:repeat(auto-fill,56px);grid-auto-rows:56px;gap:6px;justify-content:center;align-content:start;padding:4px 4px 5px;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;overscroll-behavior:contain;pointer-events:auto}
${M} .luoi::-webkit-scrollbar,${M} .giua::-webkit-scrollbar,${M} .ngang::-webkit-scrollbar{width:3px}
${M} .luoi::-webkit-scrollbar-thumb,${M} .giua::-webkit-scrollbar-thumb,${M} .ngang::-webkit-scrollbar-thumb{background:var(--ui-chu-phu);border-radius:2px}
/* Kho 10 cột ở khung 962: ô 56 hở 5. */
${M} .luoi[data-cuon=kho]{column-gap:5px}
/* Thẻ ngang: đệm 5 để khung cuộn không cắt viền. */
${M} .ngang{left:calc(var(--ml) + 12px);right:calc(var(--mr) + 267px);top:49px;bottom:calc(var(--mb) + 64px);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:56px;gap:8px 12px;align-content:start;padding:5px;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;overscroll-behavior:contain;pointer-events:auto}
${M} .ng{position:relative;z-index:0;height:56px;color:var(--ui-muc);text-align:left}
${M} .ng::before{content:'';position:absolute;inset:0;z-index:-1;${vien('dt-the-ngang', 42, '21px', '5px')}}
${M} .ng.chon::before{${vien('dt-the-ngang-chon', 42, '21px', '5px')}}
${M} .ng :is(img,.hinh-chung){left:8px;top:6px;width:44px;height:44px}
${M} .ng.mo :is(img,.hinh-chung){opacity:.45}
/* Mảnh đang chọn lún 2 px, hình và chữ lún theo. */
${M} .ng.chon :is(img,.hinh-chung){top:8px}
${M} .ng.chon .chu{top:2px;bottom:-2px}
${M} .ng .chu{left:58px;right:6px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;font-size:14px;line-height:14px}
${M} .ng .chu *{position:static}
${M} .ng .chu b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;padding-bottom:3px;margin-bottom:-3px;font-weight:700}
${M} .ng .chu span{font-weight:600;white-space:nowrap}
${M} .ng .chu .thieu{color:var(--ui-thieu-trang)}
${M} .luoi .o{position:relative;width:56px;height:56px}
${M} .o::before{content:'';position:absolute;inset:-5px;background:var(--dt-o-co) 0 0/100% 100%}
${M} .o.chon::before{background-image:var(--dt-o-chon)}
${M} .o.trong::before{background-image:var(--dt-o-trong)}
${M} .o img{left:5px;top:3px;width:46px;height:46px}
${M} .o.mo :is(img,.hinh-chung){opacity:.45}
${M} .nhan{position:absolute;right:-1px;top:40px;height:17px;min-width:17px;padding:0 4px;line-height:17px;font-weight:800;text-align:center;white-space:nowrap;color:var(--ui-muc);${vien('dt-nhan', 16, '8px', '2px')}}
${M} .nhan.thieu{color:var(--ui-thieu-trang)}
${M} .sao-dac{top:-3px;width:16px;height:16px;background:var(--sao-dac) center/contain no-repeat}
${M} .chet{left:-3px;top:-3px;width:18px;height:18px;background:var(--dt-chet) 0 0/100% 100%}
${M} .can{left:-2px;top:-2px;width:21px;height:21px;background:var(--huy-hieu-can-sua) center/contain no-repeat}
${M} .khoa-o{right:-2px;top:-2px;width:22px;height:22px;background:var(--huy-hieu-khoa) center/contain no-repeat}
${M} .hang-chip{left:calc(var(--ml) + 12px);right:calc(var(--mr) + 270px);bottom:calc(var(--mb) + 8px);height:54px;display:flex;gap:6px}
${M} .hang-chip button{position:relative;flex:1;max-width:120px;height:54px}
${M} .vai,${M} .chinh{z-index:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:14px;font-weight:700;line-height:16px;padding:0 6px}
${M} .vai{color:var(--ui-chu)}
${M} .vai::before,${M} .chinh::before{content:'';position:absolute;inset:0;z-index:-1;${vien('dt-nut-vai-thuong', 44, '22px', '5px')}}
${M} .vai:active::before{border-image-source:var(--dt-nut-vai-bam)}
/* Thẻ đang mở trông như ô đang chọn: nền kem, viền cam. */
${M} .vai.chon{color:var(--ui-muc);padding-top:4px}
${M} .vai.chon::before{${vien('dt-the-chon', 44, '22px', '5px')}}
${M} .ui-x{right:calc(var(--mr) - 2px);top:14px;width:59px;height:61px;z-index:6}
${M} .cot>:first-child{padding-inline:40px}
${M}.tam-dung .ui-x{right:calc(50% - 170px);top:calc(50% - 148px)}
${M} .chinh{right:calc(var(--mr) + 16px);bottom:calc(var(--mb) + 8px);width:236px;height:54px;font-size:18px;font-weight:800;color:var(--ui-muc)}
${M} .chinh::before{border-image-source:var(--dt-nut-thuong)}
${M} .chinh:active::before{border-image-source:var(--dt-nut-bam)}
${M} .chinh:disabled::before{border-image-source:var(--dt-nut-khoa)}
/* Thụt 8 px bên phải và phía dưới để viền cam của thân túi ôm quanh cả cột phải. */
${M} .hong{right:calc(var(--mr) + 8px);width:252px;top:24px;bottom:max(17px,env(safe-area-inset-bottom));border:0 solid transparent;border-image:var(--dt-khung-hong) 58 50 46 50 fill / 29px 25px 23px 25px / 7px 7px 5px 7px round}
${M} .cot{right:calc(var(--mr) + 18px);width:232px;top:40px;bottom:calc(var(--mb) + 66px);display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;overflow:hidden}
${M} .cot *{position:static;flex:none}
/* Cột phải dài hơn chỗ có thì cuộn, không cắt chữ. */
${M} .cot{overflow-y:auto;pointer-events:auto;touch-action:pan-y;overscroll-behavior:contain}
${M} .cot::-webkit-scrollbar{width:3px}
${M} .cot::-webkit-scrollbar-thumb{background:var(--ui-chu-phu);border-radius:2px}
${M} .cot .ten{font-size:15px;font-weight:800;line-height:18px}
${M} .cot .to{position:relative;width:74px;height:74px}
${M} .cot .to img{position:absolute;inset:0;width:100%;height:100%}
${M} .cot .to .sao-dac{position:absolute;top:-2px}
${M} .cot .mau-chet{display:flex;align-items:center;gap:6px;font-weight:700}
${M} .cot .mau-chet .chet{position:static}
${M} .cot .thieu{color:var(--ui-thieu-trang);font-weight:700}
${M} .cot .dau-ten{display:flex;align-items:center;gap:8px;text-align:left}
${M} .cot .dau-ten .to{width:48px;height:48px}
${M} .cot .nl{display:flex;gap:4px;justify-content:center;width:232px;padding-bottom:4px}
${M} .cot .nl button{position:relative;width:55px;height:55px;color:var(--ui-chu)}
${M} .cot .nl button::before{content:'';position:absolute;inset:-5px;background:var(--dt-o-co) 0 0/100% 100%}
${M} .cot .nl img{position:absolute;left:8px;top:3px;width:39px;height:39px}
${M} .cot .nl .nhan{position:absolute;left:50%;right:auto;top:38px;transform:translateX(-50%)}
${M} .cot .nl .thieu-o{outline:3px solid var(--ui-thieu-trang);border-radius:10px}
${M} .cot .so-hang{display:flex;align-items:center;justify-content:center;gap:14px}
${M} .cot .so-hang button{position:relative;width:48px;height:48px}
${M} .cot .so-hang .so{min-width:40px;font-size:24px;line-height:48px;font-weight:800}
${M} .tru::before,${M} .cong::before{content:'';position:absolute;inset:-5px;background:var(--dt-tru-thuong) 0 0/100% 100%}
${M} .cong::before{background-image:var(--dt-cong-thuong)}
${M} .tru:disabled::before{background-image:var(--dt-tru-khoa)}
${M} .cong:disabled::before{background-image:var(--dt-cong-khoa)}
${M} .giua{left:calc(var(--ml) + 10px);right:calc(var(--mr) + 264px);top:51px;bottom:calc(var(--mb) + 11px);display:flex;flex-wrap:wrap;gap:8px 16px;padding:5px 7px;justify-content:center;align-content:safe center;overflow-x:hidden;overflow-y:auto;touch-action:pan-y;pointer-events:auto}
/* Mảnh thẻ tràn 7 px mỗi bên nên hở 16, khung cuộn đệm 7 để không cắt viền. */
${M} .the{position:relative;width:108px;height:114px;color:var(--ui-muc);border:0 solid transparent;border-image:var(--dt-khung-hong) 58 50 46 50 fill / 20px 17px 16px 17px / 5px round}
/* border-width là 0 nên toạ độ con tính từ mép thẻ. */
${M} .the img{left:6px;top:9px;width:96px;height:64px}
${M} .the .hinh-chung{left:22px;top:10px;width:64px;height:64px}
/* Tên tối đa hai dòng, căn giữa trong ô cao cố định để số lượng không nhảy. */
${M} .the .ten-mon{left:4px;right:4px;top:71px;height:27px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;line-height:13px;font-weight:700;overflow:hidden}
${M} .the .sl{left:0;right:0;top:96px;line-height:17px;text-align:center;font-weight:800;white-space:nowrap}
${M} .the .sao-dac{top:14px}
${M} .the .chet{left:4px;top:14px}
${M} .the.chon::before{content:'';position:absolute;inset:-1px;border:4px solid var(--ui-amber);border-radius:11px;background:color-mix(in srgb,var(--ui-amber) 22%,transparent)}
${M} .trong-chuyen{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--ui-muc);font-size:18px;font-weight:800}
${M} .trong-chuyen i{position:static;width:76px;height:84px;background:var(--dt-ba-lo-rong) 0 0/100% 100%}
${M} .mot-cau{left:calc(var(--ml) + 20px);right:calc(var(--mr) + 20px);top:130px;text-align:center;color:var(--ui-muc);font-size:18px;font-weight:800}
${M} .hoi{left:50%;top:50%;width:460px;height:200px;transform:translate(-50%,-50%);color:var(--ui-muc);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:14px 24px 76px;pointer-events:auto;${vien('dt-khung-bat', 66, '33px', '5px')}}
${M} .hoi>div{position:static}
${M} .hoi .ten{font-size:18px;font-weight:800;line-height:22px}
${M} .hoi button{bottom:14px;height:54px;width:180px;left:30px}
${M} .hoi .chinh{left:auto;right:30px}
${M} .che-man{inset:0;background:var(--ui-nen-mo);pointer-events:auto}
/* Cài đặt (3d): mọi hàng trên một tấm, ngăn bằng nét chỉ khâu. */
${M} .ui-nen-tranh{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
${M} .tam{left:calc(var(--ml) + 14px);right:calc(var(--mr) + 274px);top:46px;bottom:calc(var(--mb) + 67px)}
${M} .tam::before{content:'';position:absolute;inset:0;${vien('dt-khung-nap', 42, '21px', '5px')}}
${M} .cuon{inset:0;overflow-x:hidden;overflow-y:auto;pointer-events:auto;touch-action:pan-y;overscroll-behavior:contain}
${M} .cuon::-webkit-scrollbar{width:3px}
${M} .cuon::-webkit-scrollbar-thumb{background:var(--ui-chu-phu);border-radius:2px}
${M} .hang{position:relative;display:flex;align-items:center;gap:8px;min-height:calc(49px*max(1,var(--co,1)));padding:0 14px 0 26px;pointer-events:auto;color:var(--ui-muc);font-size:calc(14px*var(--co,1))}
${M} .hang+.hang::after{content:'';position:absolute;left:12px;right:12px;top:0;height:1px;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ui-muc) 45%,transparent) 0 5px,transparent 5px 9px)}
${M} .hang.chon::before{content:'';position:absolute;left:6px;top:calc(50% - 9px);width:14px;height:18px;background:var(--dau-chon) center/contain no-repeat}
${M} .hang.chon .ten-hang{font-weight:800}
${M} .hang.mo{opacity:.45}
${M} .hang .ten-hang{position:static;flex:1}
${M} .dk{position:static;display:flex;align-items:center}
${M} .dk button{position:relative;flex:none;width:48px;height:48px}
${M} .dk button.gia{width:150px;font-weight:800}
${M} .dk .buoc{font-size:24px;font-weight:800}
${M} .dk .vai::before{inset:4px}
${M} .dk :is(.tru,.cong)::before{inset:-1px}
${M} .ranh{position:relative;width:120px;height:48px;margin:0 6px;pointer-events:auto;touch-action:pan-y}
@media (min-width:900px){${M} .ranh{width:150px}}
${M} .ranh::before{content:'';position:absolute;left:0;right:0;top:15px;height:18px;${vien('dt-dai-ranh', '22 18', '11px 9px', '2px')}}
${M} .ranh .da{left:0;top:15px;height:18px;width:calc(100%*var(--ti));background:var(--dt-dai-cam) left/48px 18px repeat-x}
${M} .ranh .num{left:calc((100% - 12px)*var(--ti));top:10px;width:12px;height:28px;background:var(--dt-dai-khoa) 0 0/100% 100%}
${M} .dk .so{position:static;min-width:42px;margin-left:8px;text-align:right;font-weight:800}
${M} .cot.giai{padding-top:12px;gap:10px}
${M}.cai-dat .hang-chip .vai{padding:0 10px} /* bốn thẻ trang: tên dài xuống hai dòng, không chạm chỉ khâu */
${M} .md{right:calc(var(--mr) + 16px);bottom:calc(var(--mb) + 8px);width:236px;height:54px;font-size:18px}
/* Đang kéo Độ sáng: mọi thứ mờ đi để thấy cảnh phía sau, trừ hàng đang kéo. */
${M}.soi{background:transparent}
${M}.soi>:not(.tam,.ui-nen-tranh),${M}.soi .tam::before,${M}.soi .hang:not(.dang-keo){opacity:.25}
/* Sổ tay (3e). */
${M}.so-tay{--ds:260px}
@media (max-width:899px){${M}.so-tay{--ds:220px}}
${M}.so-tay .nap{right:calc(var(--mr) + 4px)}
${M}.so-tay .tam{right:auto;width:var(--ds)}
${M}.so-tay button.hang{width:100%;min-height:49px!important;text-align:left}
${M}.so-tay .hang .mon{position:static;width:28px;height:28px;flex:none;object-fit:contain}
${M}.so-tay .dau{position:static;width:24px;height:24px;margin:0}
${M}.so-tay .hang-chip{right:calc(var(--mr) + 140px)}
${M}.so-tay .nap{right:calc(var(--mr) + 44px)}
${M} .trang-so{left:calc(var(--ml) + var(--ds) + 22px);right:calc(var(--mr) + 14px);top:46px;bottom:calc(var(--mb) + 67px);background:var(--ui-trang);border-radius:10px}
${M} .trang-so .cuon{display:flex;flex-direction:column;gap:4px;padding:6px 12px;font-size:14px;line-height:18px}
${M} .trang-so b{position:static;font-size:16px;font-weight:800;line-height:20px}
${M} .trang-so .hinh-so{position:relative;flex:1;min-height:120px}
${M} :is(.hinh-so,.phong-so) img{inset:0;height:100%!important;filter:none}
${M} .phong-so{inset:0;background:var(--ui-trang)}
/* Tạm dừng (3d). */
${M} .khung-dung{left:calc(50% - 160px);width:320px;top:calc(50% - 138px);height:290px;${vien('dt-khung-bat', 66, '33px', '5px')}}
${M} .nap-dung{left:calc(50% - 98px);width:196px;top:calc(50% - 156px);height:36px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;${vien('dt-khung-nap', 42, '21px', '5px')}}
${M} .cot-dung{left:calc(50% - 130px);width:260px;top:calc(50% - 110px);display:flex;flex-direction:column;gap:8px}
${M} .cot-dung button{position:relative;right:auto;bottom:auto;width:260px;height:54px;font-size:18px}
/* Nút đồng ý của hộp hỏi không được nằm đè chỗ nút Về màn mở đầu. */
${M}.tam-dung .hoi{top:calc(50% - 14px)}
/* Màn rất thấp (GD-187, 750 x 260): bốn nút xếp hai cột để khung và chữ Tạm dừng không lọt khỏi màn. */
@media (max-height:300px){
${M} .khung-dung{left:calc(50% - 220px);width:440px;top:calc(50% - 74px);height:164px}
${M}.tam-dung .ui-x{right:calc(50% - 230px);top:calc(50% - 84px)}
${M} .nap-dung{top:calc(50% - 92px)}
${M} .cot-dung{left:calc(50% - 200px);width:400px;top:calc(50% - 46px);flex-direction:row;flex-wrap:wrap}
${M} .cot-dung button{width:196px}
}
/* Điện thoại nhỏ (GD-187): Cài đặt thu cột giải thích để mỗi nhãn một dòng, thẻ Xưởng và Shop hai cột để tên món không bị cắt. */
@media (max-height:300px),(max-width:700px){
${M}.cai-dat .hong{width:172px}
${M}.cai-dat .cot{width:152px}
${M}.cai-dat .tam,${M}.cai-dat .nap{right:calc(var(--mr) + 188px)}
${M}.cai-dat .md{width:156px;font-size:15px}
${M}.cai-dat .hang.ghi-cong span{flex:1;font-size:11px;line-height:1.3;text-align:center}
${M}.cai-dat .dk button.gia{width:122px}
${M} .ngang{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}
}
/* Màn rất thấp: đầu khung và hàng nút đáy mỏng lại để danh sách được ba dòng. Nút vẫn cao 46 px. */
@media (max-height:300px){
${M} .cot{top:38px;bottom:calc(var(--mb) + 58px);gap:1px}
${M} .cot .to{width:48px;height:48px}
/* Có ô nguyên liệu hay số lượng thì bỏ hình to (thẻ đang chọn bên trái đã có hình), để nút - + không lẩn dưới nút chính. */
${M} .cot:has(.nl,.so-hang) .to{display:none}
${M} .cot .nl{padding-bottom:2px}
${M} .cot .nl button{width:46px;height:46px}
${M} .cot .nl img{left:6px;width:34px;height:34px}
${M} .cot .nl .nhan{top:30px}
${M} .md,${M} .chinh{height:46px;bottom:calc(var(--mb) + 5px)}
${M}:is(.cai-dat,.so-tay) .bat{top:20px}
${M}:is(.cai-dat,.so-tay) .nap{top:2px;height:32px}
${M}:is(.cai-dat,.so-tay) .hong{top:18px}
${M}:is(.cai-dat,.so-tay) :is(.tam,.trang-so){top:36px;bottom:calc(var(--mb) + 58px)}
${M}:is(.cai-dat,.so-tay) :is(.hang-chip,.dong){height:46px;bottom:calc(var(--mb) + 5px)}
${M}:is(.cai-dat,.so-tay) .hang-chip button{height:46px}
${M}.cai-dat .hang{min-height:calc(48px*max(1,var(--co,1)))}
${M}.so-tay button.hang{min-height:47px!important}
}
`;

const nutM = (lop, khoa, con, lam, tat) => {
  const b = nutDt(lop, khoa, con);
  b.disabled = !!tat;
  if (lam && !tat) chiChamTrenNut(b, lam);
  return b;
};
const icon = (ten, chet) => hinhVat(ten, 'mon', chet) ?? hinhChung();
const iconMa = (ma, ten) => hinhMa(ma, 'mon') ?? icon(ten);
// Dụng cụ có hình theo bậc, đồ của bộ đồ thì hình theo mã nâng cấp.
const iconNang = (d) => iconMa(/^TOL-/.test(d.dich) ? d.dich : d.id, d.ten);
const hoa = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const sao = (n, x) => Array.from({ length: n ?? 0 }, (_, j) => { const e = el('i', 'sao-dac'); e.style.left = `${x + j * 12}px`; return e; });
const dong = (lam) => nutX(lam);
const chip = (ds) => el('div', 'hang-chip', ds.map((c) => nutM(`vai${c.chon ? ' chon' : ''}`, c.khoa, c.ten, c.lam)));

function goc(con, doc = document) {
  if (!doc.getElementById('dt-man-kieu')) doc.head.append(Object.assign(el('style', null, KIEU), { id: 'dt-man-kieu' }));
  napManhDt(doc);
  return el('div', 'dt-man dt-anh', con);
}
const dau = (ten, phu) => el('div', 'nap', [el('b', null, ten), phu && el('span', null, phu)]);
/** Lưới ô 56 px (đệm dưới 5 px: viền ô tràn 5, đệm 4 là thừa 1 px cuộn). Ô trống chỉ thêm cho đủ phần đang thấy, thêm thừa là hiện thanh cuộn dù không có gì để cuộn. */
function luoi(khoa, ds) {
  const e = el('div', 'luoi', ds);
  e.dataset.cuon = khoa;
  // Chạy trước lần vẽ đầu, lúc lưới đã có cỡ: biết đúng số cột và số hàng của máy này, kể cả lề tai thỏ.
  globalThis.requestAnimationFrame?.(() => {
    if (!e.clientHeight) return;
    const cot = getComputedStyle(e).gridTemplateColumns.split(' ').length;
    const du = Math.max(cot * Math.floor((e.clientHeight - 9 + 6) / 62), Math.ceil(ds.length / cot) * cot);
    for (let i = ds.length; i < du; i++) e.append(el('div', 'o trong'));
  });
  return e;
}
/** Dòng thứ hai của thẻ ngang. */
export function dongShop(d, tally) {
  if (/^Hết/.test(d.phu)) return { chu: 'Hết', thieu: false };
  const gia = /^(\d+) Tally/.exec(d.phu)?.[1];
  return { chu: gia ? `${gia} Tally` : d.phu, thieu: Number(gia) > tally };
}
export function dongXuong(d) {
  if (d.trangThai === 'Tối đa') return { chu: 'Tối đa', thieu: false };
  const thieu = d.muc === 'thieu' || !!d.khoa;
  return { chu: thieu ? 'Thiếu' : d.muc === 'canh' ? 'Đủ nếu tinh chế' : 'Đủ', thieu };
}
// Shop, Xưởng: thẻ ngang có tên, đọc được mà không phải chạm.
const theNgang = (d, dong2, mo, hinh, lam) => nutM(`ng${d.chon ? ' chon' : ''}${mo ? ' mo' : ''}`, d.id, [
  ...hinh, el('div', 'chu', [el('b', null, d.ten), el('span', dong2.thieu ? 'thieu' : null, dong2.chu)]),
], () => lam.chon?.(d.id));
function bangThe(khoa, ds) {
  const e = el('div', 'ngang', ds);
  e.dataset.cuon = khoa;
  return e;
}
const khung = (ten, phu, giua, cot, duoi = [], doc) => goc([
  el('i', 'bat'), dau(ten, phu), giua.className !== 'ngang' && el('i', 'ngan'), giua, el('i', 'hong'), el('div', 'cot', cot), duoi,
], doc);

export function dungKho(mo, lam = {}) {
  if (mo.rong) return goc([el('i', 'bat'), dau('Kho'), el('div', 'mot-cau', mo.rong), dong(lam.dong)]);
  const ct = mo.chiTiet;
  const o = mo.nhom.flatMap((g) => g.muc).map((m) => {
    const b = nutM(`o${ct?.khoa === m.khoa ? ' chon' : ''}`, m.khoa, [
      icon(m.ten, m.chet), sao(m.sao, -3), m.chet && el('i', 'chet'), m.soLuong !== 'x1' && el('b', 'nhan', m.soLuong.replace('x', '')),
    ], () => lam.chon?.(m.khoa));
    b.setAttribute('aria-label', m.ten);
    return b;
  });
  const loc = [{ id: null, ten: 'Tất cả' }, ...mo.boLoc].map((b) => ({ ten: b.ten, khoa: `loc:${b.id}`, chon: mo.loc === b.id, lam: () => lam.datLoc?.(b.id) }));
  return khung('Kho', null, luoi('kho', o), ct && [
    el('div', 'to', [icon(ct.ten, ct.chet), sao(ct.sao, -6)]), el('div', 'ten', ct.ten), ct.chet && el('div', 'mau-chet', [el('i', 'chet'), 'Mẫu chết']), el('div', null, `Đang có ${ct.soLuong}${ct.kgMoi ? `, mỗi cái ${ct.kgMoi}` : ''}`),
    el('b', null, 'Dùng cho'), ct.dung.length ? ct.dung.slice(0, 3).map((d) => el('div', null, d)) : el('div', null, 'Chưa có công thức nào dùng'),
  ], [chip(loc), dong(lam.dong)]);
}

/** Bảng cheat (GD-159): khung màn Kho, thẻ ở đáy, mọi nút cao từ 48 px. */
export function dungCheat(mo, lam = {}) {
  if (mo.hoi) {
    const nutHoi = (chinh, khoa, chu, lamNut) => nutM(chinh ? 'chinh' : 'vai', khoa, chu, lamNut);
    return goc([el('i', 'bat'), el('div', 'hoi', [el('div', 'ten', mo.hoi.ten), el('div', null, mo.hoi.heQua),
      nutHoi(false, 'quay', 'Quay lại', lam.quay), nutHoi(true, 'dong-y', mo.hoi.dongY, lam.dongY)])]);
  }
  const o = mo.nut.map((n) => {
    if (n.tin) return el('div', 'cheat-tin', n.chu);
    const b = nutM('vai cheat', n.id, [n.chu, n.lyDo && el('small', null, n.lyDo)], () => lam.bam?.(n.id), !!n.lyDo);
    return b;
  });
  const giua = el('div', 'giua cheat-luoi', o);
  giua.dataset.cuon = `cheat:${mo.the}`;
  const the = mo.cacThe.map((t) => ({ ten: t.ten, khoa: `the:${t.id}`, chon: mo.the === t.id, lam: () => lam.the?.(t.id) }));
  return goc([
    el('i', 'bat'), dau('Cheat', mo.loi), el('i', 'ngan'), giua, el('i', 'hong'),
    el('div', 'cot', mo.giu ? [el('div', 'ten', 'Ván thật đang giữ'), nutM('vai cheat', 've', 'Về ván thật', lam.ve), nutM('vai cheat', 'giu', 'Giữ ván cheat', lam.giu)] : [el('div', null, 'Cheat đầu tiên sẽ giữ lại ván thật trước khi sửa.')]),
    chip(the), dong(lam.dong),
  ]);
}

/**
 * Cài đặt (ux/dien-thoai.md 3d). Hàng sửa tại chỗ, không vẽ lại: thay phần tử giữa lúc kéo thì đứt cú kéo.
 * muc: các mục của trang đang mở (id, ten, ta, gia(), dat(v), ds hay keo, md, mo()). he: cỡ chữ đang đặt.
 */
export function dungCaiDat({ muc, trang, cacTrang, nen, he, ghiCong }, lam = {}) {
  const tenMuc = el('div', 'ten'); const ta = el('div');
  let dang; let goiCaiDat;
  const hang = muc.map((m) => {
    const ten = el('span', 'ten-hang', m.ten);
    if (m.chiGiaiThich?.()) {
      ten.style.flex = 'none';
      const h = el('div', 'hang', [ten, el('span', null, m.ta)]);
      return { h };
    }
    let h; let chu; let ray;
    const chon = () => {
      dang = { m, h };
      for (const x of hang) x.h.classList.toggle('chon', x.h === h);
      tenMuc.textContent = m.ten;
      ta.textContent = m.ta;
    };
    const capNhat = () => {
      const v = m.gia();
      chu.textContent = m.keo ? m.keo.chu(v) : m.ds.find(([k]) => k === v)?.[1] ?? '';
      if (dang?.m === m) ta.textContent = m.ta;
      ray?.style.setProperty('--ti', (v - m.keo.min) / (m.keo.max - m.keo.min));
      h.classList.toggle('mo', !!m.mo?.());
      goiCaiDat.style.setProperty('--co', he());
    };
    const dat = (v) => { chon(); if (v !== m.gia()) { m.dat(v); lam.doi?.(); } capNhat(); };
    const buoc = (n) => dat(giaKe(m, m.gia(), n));
    const nutB = (lop, duoi, con, n, tenDoc) => {
      const b = m.id === 'toan' ? nutDt(lop, `${m.id}${duoi}`, con, () => buoc(n))
        : nutM(lop, `${m.id}${duoi}`, con, () => buoc(n));
      b.doiSo = buoc; // phím trái phải, tay cầm
      if (tenDoc) b.setAttribute('aria-label', `${tenDoc} ${m.ten}`);
      return b;
    };
    let dk;
    if (m.keo) {
      chu = el('b', 'so');
      ray = el('div', 'ranh', [el('i', 'da'), el('i', 'num')]);
      // Kéo ngang quá 6 px mới là chỉnh, kéo dọc thì trình duyệt cuộn và hủy con trỏ. Chạm một cái thì nhảy tới chỗ chạm.
      let x0 = null; let keo = false;
      const toi = (x) => { const r = ray.getBoundingClientRect(); dat(giaTai(m.keo, (x - r.left) / r.width)); };
      const soi = (bat) => { if (m.id !== 'sang') return; goiCaiDat.classList.toggle('soi', bat); h.classList.toggle('dang-keo', bat); };
      const nha = () => { x0 = null; soi(false); };
      ray.addEventListener('pointerdown', (e) => { x0 = e.clientX; keo = false; });
      ray.addEventListener('pointermove', (e) => {
        if (x0 === null || (!keo && Math.abs(e.clientX - x0) < 6)) return;
        if (!keo) { keo = true; ray.setPointerCapture?.(e.pointerId); soi(true); }
        toi(e.clientX);
      });
      ray.addEventListener('pointerup', (e) => { if (x0 !== null) toi(e.clientX); nha(); });
      ray.addEventListener('pointercancel', nha);
      dk = [nutB('tru', ':lui', [], -1, 'Giảm'), ray, nutB('cong', ':toi', [], 1, 'Tăng'), chu];
    } else {
      const giua = nutB('gia', '', [], 1);
      chu = giua;
      dk = [nutB('vai buoc', ':lui', '‹', -1, 'Giá trị trước của'), giua, nutB('vai buoc', ':toi', '›', 1, 'Giá trị sau của')];
    }
    h = el('div', 'hang', [ten, el('div', 'dk', dk)]);
    h.addEventListener('pointerdown', chon); // không nghe click: cú click của lần chạm mở màn rơi vào hàng nằm đúng chỗ đó
    h.capNhat = capNhat;
    return { m, h, chon, capNhat };
  });
  const cuon = el('div', 'cuon', [ghiCong && el('div', 'hang ghi-cong', [el('span', null, ghiCong)]), ...hang.map((x) => x.h)]); // đầu danh sách: thấy đủ cả dòng mà không phải vuốt
  cuon.dataset.cuon = `cai-dat:${trang}`;
  const md = nutM('vai md', 've-md', 'Về mặc định', () => { dang.m.dat(dang.m.md); lam.doi?.(); for (const x of hang) x.capNhat?.(); });
  goiCaiDat = goc([
    nen, el('i', 'bat'), dau('Cài đặt'), el('div', 'tam', cuon), el('i', 'hong'), el('div', 'cot giai', [tenMuc, ta]), md,
    chip(cacTrang.map((t, i) => ({ ten: t, khoa: `trang:${i}`, chon: i === trang, lam: () => lam.trang?.(i) }))), dong(lam.dong),
  ]);
  goiCaiDat.classList.add('cai-dat');
  for (const x of hang) x.capNhat?.();
  hang.find((x) => x.chon)?.chon();
  // Toàn màn hình đổi xong mới có sự kiện.
  const theoManHinh = () => {
    if (!goiCaiDat.isConnected) { document.removeEventListener('fullscreenchange', theoManHinh); return; }
    for (const x of hang) x.capNhat?.();
    ta.textContent = dang.m.ta;
  };
  globalThis.document?.addEventListener?.('fullscreenchange', theoManHinh);
  return goiCaiDat;
}

export function dungSoTay(mo, lam, hinh) {
  const muc = mo.muc.map((m) => ({ ...m, khoa: `muc:${m.id}`, lam: () => lam.chonMuc?.(m.id) }));
  const ds = el('div', 'cuon', mo.ds.map((d) => nutM(`hang${d.chon ? ' chon' : ''}`, `dong:${d.id}`, [
    hinhVat(d.ten, 'mon'), el('span', 'ten-hang', d.ten), d.xong && el('i', 'dau dat'), // hình vật phẩm ở đầu dòng như bản máy tính (dien-thoai.md 3e)
  ], () => lam.chonDong?.(d.id))));
  ds.dataset.cuon = `so-tay:${muc.find((m) => m.chon)?.id}`;
  const chon = mo.ds.find((d) => d.chon);
  const trang = el('div', 'cuon', [el('b', null, chon?.ten), mo.noiDung.map((c) => el('p', null, c))]);
  trang.dataset.cuon = `noi-dung:${chon?.id}`;
  const e = goc([el('i', 'bat'), dau('Sổ tay'), el('div', 'tam', ds), el('div', 'trang-so', trang), chip(muc), dong(lam.dong)]);
  e.classList.add('so-tay');
  if (hinh) {
    const phong = () => {
      const to = nutM('phong-so', 'thu-hinh', hinh.cloneNode(), () => { to.remove(); nut.focus(); });
      to.dataset.xacNhan = '1';
      to.dataset.lui = '1';
      to.setAttribute('aria-label', 'Thu hình');
      e.append(to);
      to.focus();
    };
    const nut = nutM('hinh-so', 'phong-hinh', hinh, phong);
    nut.setAttribute('aria-label', 'Phóng to hình');
    trang.append(nut);
  }
  return e;
}

/** Tạm dừng (3d): một cột bốn nút giữa màn, hỏi bỏ chuyến dùng hộp hỏi chung. */
export function dungTamDung(mo, lam = {}) {
  let e;
  if (mo.hoi) {
    e = goc([el('i', 'bat'), el('div', 'hoi', [el('div', 'ten', mo.hoi.ten), ...mo.hoi.heQua.map((c) => el('div', null, c)),
      nutM('vai', 'quay', 'Quay lại', lam.thoiBo), nutM('chinh', 'dong-y', mo.hoi.dongY, lam.boVeMoDau)])]);
  } else {
    const tiep = nutM('chinh', 'tiep', 'Tiếp tục', lam.tiepTuc);
    e = goc([el('i', 'khung-dung'), el('div', 'nap-dung', 'Tạm dừng'), el('div', 'cot-dung', [
      tiep, nutM('vai', 'sotay', 'Sổ tay', lam.soTay), nutM('vai', 'caidat', 'Cài đặt', lam.caiDat), nutM('vai', 'vemodau', 'Về màn mở đầu', lam.veMoDau),
    ])]);
    e.append(nutX(lam.tiepTuc));
  }
  e.classList.add('tam-dung');
  return e;
}

export function dungShop(mo, lam = {}) {
  if (!mo.ds.length) return goc([el('i', 'bat'), dau('Shop', `${mo.tally} Tally`), el('div', 'mot-cau', 'Hôm nay không có hàng'), dong(lam.dong)]);
  const ct = mo.chiTiet;
  const chon = mo.ds.find((d) => d.chon);
  const o = mo.ds.map((d) => theNgang(d, dongShop(d, mo.tally), /^Hết/.test(d.phu), [icon(d.ten), d.tienTrinh && el('i', 'can')], lam));
  return khung('Shop', `${mo.tally} Tally`, bangThe('shop', o), ct && [
    el('div', 'to', icon(chon?.ten ?? ct.ten)), el('div', 'ten', ct.ten), el('div', null, `Trong kho đang có ${ct.coSan}`),
    el('div', ct.sau < 0 ? 'thieu' : null, ct.sau < 0 ? `Còn thiếu ${-ct.sau} Tally` : `Có ${mo.tally}, mua xong còn ${ct.sau}`),
    ct.lyDo && !ct.ok && ct.sau >= 0 && el('div', 'thieu', hoa(ct.lyDo)),
  ], [dong(lam.dong), ct && nutM('chinh', 'mua', `Mua - ${ct.gia} Tally`, lam.mua, !ct.ok)]);
}

// Ô vật liệu: chạm thì hiện tên ngay dưới hàng ô.
function vatLieu(ds) {
  const ten = el('div', null, '');
  const o = ds.slice(0, 4).map((v) => {
    const thieu = v.co < v.can;
    const b = nutM(thieu ? 'thieu-o' : '', `nl:${v.ten}`, [icon(v.ten), el('b', `nhan${thieu ? ' thieu' : ''}`, `${v.co}/${v.can}`)], () => { ten.textContent = v.ten; });
    b.setAttribute('aria-label', v.ten);
    return b;
  });
  return [el('div', 'nl', o), ten];
}

export function dungXuong(mo, lam = {}) {
  const che = mo.the === 'che';
  const ct = mo.chiTiet;
  const o = mo.ds.map((d) => theNgang(d, dongXuong(d), d.muc === 'thieu' || d.khoa, [che ? icon(d.ten) : iconNang(d), d.khoa && el('i', 'khoa-o')], lam));
  const cot = ct && [
    el('div', 'dau-ten', [el('div', 'to', che ? icon(ct.ten) : iconNang(ct)), el('div', 'ten', ct.ten)]),
    el('div', null, che ? `Trong kho đang có ${ct.coSan}` : ct.hieuUng),
    !ct.xong && vatLieu(ct.vatLieu),
    !che && !ct.xong && el('div', ct.coTally < ct.tally ? 'thieu' : null, `Đang có ${ct.coTally} Tally`),
    ct.xong ? el('div', 'ten', 'Tối đa') : !ct.ok && ct.lyDo && el('div', 'thieu', hoa(ct.lyDo)),
    che && ct.max > 1 && el('div', 'so-hang', [nutSo('tru', -1, ct.n, ct.max, (n) => lam.soLuong?.(n)), el('div', 'so', String(ct.n)), nutSo('cong', 1, ct.n, ct.max, (n) => lam.soLuong?.(n))]),
  ];
  // Thiếu vật liệu mà tinh chế bù được thì nút chính đổi thành làm phần thiếu.
  const chinh = ct && !ct.xong && (ct.cheThieu && !ct.ok
    ? nutM('chinh', che ? 'che' : 'nang', che ? 'Chế phần thiếu' : 'Tinh chế phần thiếu', lam.hoiCheThieu)
    : nutM('chinh', che ? 'che' : 'nang', che ? 'Chế' : `Nâng cấp - ${ct.tally} Tally`, () => (che ? lam.che?.() : lam.nang?.()), !ct.ok));
  const the = [['che', 'Chế'], ['nang', 'Nâng cấp']].map(([id, ten]) => ({ ten, khoa: ten, chon: mo.the === id, lam: () => lam.the?.(id) }));
  const e = khung('Xưởng', null, bangThe(`ds-${mo.the}`, o), cot, [chip(the), dong(lam.dong), chinh]);
  if (mo.hoi) {
    const thoi = nutM('vai', 'thoi', 'Thôi', lam.thoiCheThieu);
    thoi.dataset.lui = '1';
    e.querySelector('[data-khoa="dong"]').removeAttribute('data-lui'); // Esc đóng hộp hỏi trước
    e.append(el('div', 'che-man'), el('div', 'hoi', [
      el('div', 'ten', mo.hoi.cau), el('div', null, `Tinh chế trước: ${mo.hoi.tinhChe}`), el('div', null, `Bị trừ: ${mo.hoi.tru}`),
      thoi, nutM('chinh', 'dong-y', mo.hoi.chu, lam.cheThieu),
    ]));
  }
  return e;
}

const theMon = (m, lam) => {
  const con = [icon(m.ten, m.chet), sao(m.sao, 6), m.chet && el('i', 'chet'), el('div', 'ten-mon', m.ten), el('div', 'sl', m.soLuong)];
  const b = lam ? nutM(`the${m.chon ? ' chon' : ''}`, `loot:${m.i}`, con, lam) : el('div', 'the', con);
  b.setAttribute('aria-label', m.ten);
  return b;
};

/** Đã về trạm và chuyến hỏng (chọn một món giữ lại). Không có nút Đóng, chỉ một nút chính. */
export function dungKetChuyen(mo, lam = {}) {
  const giu = mo.kieu === 'giu';
  const giua = el('div', 'giua', mo.loot.length
    ? mo.loot.map((m) => theMon(m, giu ? () => lam.chonGiu?.(m.i) : null))
    : el('div', 'trong-chuyen', [el('i'), mo.rong]));
  giua.dataset.cuon = 'mang-ve';
  const chinh = nutM('chinh', giu ? 'Giữ món này' : 'Tiếp tục', giu ? 'Giữ món này' : 'Tiếp tục', giu ? lam.giu : lam.tiepTuc);
  chinh.dataset.focus = '1';
  if (!giu) chinh.dataset.phim = 'Enter';
  const chon = giu && mo.loot.find((m) => m.chon);
  const cot = giu
    ? [el('div', 'ten', 'Giữ lại'), chon && el('div', 'to', icon(chon.ten, chon.chet)), el('b', null, mo.giu),
      el('div', mo.mat.length ? 'thieu' : null, mo.mat.length ? 'Các món còn lại sẽ mất' : 'Không mất món nào khác'), mo.nhiemVu && el('div', null, 'Vật nhiệm vụ không mất')]
    : [mo.viec && el('div', null, 'Giờ làm được gì'), mo.viec && el('div', 'ten', mo.viec), mo.baoMoc && el('div', null, mo.baoMoc),
      mo.nhiemVu && el('div', null, 'Vật nhiệm vụ không mất'), mo.giuLai && el('div', null, `Giữ lại được: ${mo.giuLai}`), mo.dongVien && el('div', null, mo.dongVien)];
  const ten = giu ? 'Chọn 1 món giữ lại' : [mo.tieuDe, mo.phu].filter(Boolean).join(' - ');
  return goc([el('i', 'bat'), dau(ten, !giu && mo.loot.length && mo.nhan), giua, el('i', 'hong'), el('div', 'cot', cot), chinh]);
}
