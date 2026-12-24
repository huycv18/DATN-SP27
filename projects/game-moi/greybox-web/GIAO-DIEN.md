# Giao diện bản web chơi một mình (GD-100)

Người viết: Tech Lead, 2026-12-23. Brief: `../briefs/dot20-ui-greybox-web.md`. File này nói cách code và ai làm.

## Nguồn

Lead, 2026-12-23: "mấy cái ảnh ref về UX/UI toàn là bản cũ rồi nên hãy dựng theo tài liệu md chứ đừng theo ảnh".

1. `../gdd/he-thong/ux-ui.md`. Lệch với nguồn khác thì theo file này.
2. Phần chữ của `../ban-giao/ux-v2/The-Novent-UX-V2.md`: mục tiêu, luồng, nội dung từng màn.
3. Bố cục từng màn, vị trí, cỡ và mã màu: `ux-ui.md` mục 2.14 (gd-ux, PROPOSED). Chưa rõ thì hỏi gd-ux (`local_c54daee8-0cab-4205-a55a-d0e2cc1ad4a7`).

Không dùng làm mẫu: ảnh trong `ban-giao/ux-v2/images/`, file `ux-v2-can-sua.md`, wireframe cũ trên Sheet và Figma.

## Chọn kỹ thuật

| Phần | Vẽ bằng | Vì sao |
|---|---|---|
| Màn, hộp, HUD gắn vào mép màn | DOM, một lớp cỡ thiết kế 1920 x 1080 rồi phóng theo khung game | Chữ, cuộn, nút, focus có sẵn. Chỉ một cỡ để canh |
| Thứ bám theo vật trong cảnh: vòng bắt, vòng giữ, lời nhắc cạnh vật | Canvas, trong phần vẽ | Phải đi theo vật từng khung hình và theo góc camera |
| Minimap, World Map | Canvas như cũ, đặt trong khung DOM | Code đang chạy đúng |

- Không thêm thư viện. Phông Montserrat (OFL, Lead chọn 2026-12-24) nằm ở `phong/montserrat.woff`, khai trong `kieu.mjs`. File này rút từ `../tools/phong-goc/` bằng `../tools/rut-phong.py` (41 KB, đủ chữ Việt), cần thêm ký tự thì chạy lại script. Giao diện dùng ba độ đậm 500, 600, 700.
- Khung, nút, dòng, ô là hình của Art (`anh/ui/khai-bao-ui*.json`), gắn bằng `border-image` qua hàm `vien()` trong `kieu.mjs`. Thay hình cùng tên thì không phải sửa code, đổi `slice` hay `outset` thì sửa ở đó.
- Khung trắng ngà (`panel({ trang: true })`, hộp giữa màn, hộp thoại) dùng cho thứ đang đọc kỹ, mỗi màn tối đa một. Chữ, dấu đủ và thiếu tự đổi màu trong khung trắng.
- Trạm là cảnh đi lại được, vẽ trên canvas ở `src/tram/`: `index.mjs` đi và tìm đường, `ve.mjs` vẽ, `hud.mjs` là HUD. Art đổi mặt nạ sàn, `khoang.json` hay `tram-che.json` thì chạy lại `src/tram/sinh-du-lieu.mjs`.
- Giao diện chỉ đọc `ctx` và phát lệnh qua các hàm đang có. Không đổi mô phỏng, số, bản lưu.
- Phần tính "màn này có gì" (model) tách khỏi phần dựng hình. Model là hàm thuần, test được không cần trình duyệt. Các hàm `moHinh...` đang có giữ nguyên tên và ý nghĩa, chỉ thêm trường.

## Chia việc

| Phần | Chủ | File |
|---|---|---|
| Bộ khung chung, trang xem mẫu | Dev 2 | `src/ui/`, `xem-ui.html`, `test/ui.test.mjs` |
| HUD ngoài không gian (UI-30), thay phần vẽ HUD trong `src/tools/ve.mjs` | Dev 2 | `src/ui/hud.mjs`. Model vẫn ở `src/tools/logic.mjs` của Dev 4 |
| Cargo (UI-31) | Dev 2 | `src/ui/man/` |
| Vẽ cảnh cảng, HUD cảng UI-40, tương tác UI-46, màn UI-38, UI-14, UI-43 | Dev 5 | `src/render/cang.mjs`, `src/ui/man/` |
| Màn đợt A còn lại: UI-01, 10, 11, 12, 13, 17, 19, 33, 35, 36, 44, 50, 54 | Dev 4 | `src/tools/tram.mjs` giữ model, phần dựng chuyển sang `src/ui/man/` |
| UI-15, UI-16 (đợt B), UI-18 (đợt C) | Dev 4 | Như trên |
| HUD-20 đang bắt | Dev 1 | `src/render/bat.mjs` |
| HUD-14 vòng giữ, HUD-10 lời nhắc cạnh vật, phản hồi trên Scrapmaw | Dev 3 | `src/render/nhac.mjs` |
| Dữ liệu cho HUD-20 | Dev 2 | `ctx.gear.feedback`, xem dưới |

Mỗi file trong `src/ui/man/` có một chủ. Cần thêm thứ vào bộ khung thì nhắn Dev 2, không tự chép riêng một bản.

## Thứ tự

1. **HUD-20** (Dev 2 đưa dữ liệu, Dev 1 vẽ). Không chờ bộ khung.
2. **Bộ khung chung** (Dev 2), kèm Kho UI-12 làm màn mẫu để Dev 4 chép cách dùng.
3. HUD (Dev 2) và màn đợt A (Dev 4).
4. Màn đợt B (Dev 5, làm song song), rồi đợt C.

Rìa map mở và lỗi tính năng của đợt A luôn đi trước. Bảng tạm giữ tới khi màn mới chạy được, rồi xóa hẳn, không để hai bản cùng sống.

## Bảng màu và cỡ

Tất cả nằm ở `src/ui/mau.mjs`, xuất ra cả hằng JS (cho canvas) và biến CSS. Không viết mã màu ở file khác trong `src/ui/`.

Mã màu và chỗ dùng theo bảng "Bảng màu giao diện" ở `ux-ui.md` 2.14, giữ đúng tên trong bảng đó. Bảng số tạm cũ của Tech Lead đã bỏ.

| Thứ | Ở 1920 x 1080 |
|---|---|
| Tên màn, tên panel, chữ thường, chữ phụ | 42, 30, 22, 20 px. Không chữ nào dưới 20 px |
| Lề an toàn | HUD và thứ bám theo vật 5% (96 ngang, 54 dọc). Màn đầy và hộp 3% (58 ngang, 32 dọc). Chữ và nút không ra ngoài lề này |
| Khoảng cách | Bội số của 8. Giữa panel 32, trong panel 24. Số tạm của Tech Lead |
| Bo góc, viền | 12 px, 2 px |
| Nút | Cao ít nhất 56 px |

## Bộ khung (`src/ui/bo.mjs`)

Mỗi hàm trả một phần tử DOM.

| Hàm | Việc |
|---|---|
| `man({ ten, phu, phai, than, chan })` | Khung màn: đầu, thân, chân. Phím ghi ngay trên nút, không có dòng phím riêng |
| `panel({ ten, phu, con, rong })` | Panel |
| `nut({ chu, phim, chinh, tat, lyDo, lam })` | Nút. `chinh` là Amber khung đặc, mỗi màn một nút. Nút tắt luôn hiện `lyDo` bằng chữ |
| `hang({ nhan, phu, ma, giaTri, muc, chon, lam })` | Một hàng nhãn và giá trị, `ma` để lấy icon. `muc`: `dat`, `thieu`, trống |
| `theLon`, `tab`, `oDeo`, `soLon` | Thẻ tranh lớn, tab, ô dụng cụ ở Cửa khí, số lớn |
| `doiGiaTri({ nhan, ds, i, doi })` | Dòng cài đặt, trái phải đổi giá trị |
| `theVat({ ten, phu, soLuong, sao, hiem, chet, chon, lam })` | Thẻ vật phẩm. Có icon theo mã, thiếu icon thì là ô màu kèm tên |
| `thanh({ nhan, giaTri, toiDa, mau, chu })` | Thanh Oxy, kg, kiên nhẫn, nhiệt |
| `oTrangBi({ phim, ten, dan, dangCam })` | Ô Toolbelt |
| `chinhSo({ giaTri, min, max, doi })` | Bộ - số + |
| `xacNhan({ ten, heQua, dongY, quayLai })` | Hộp xác nhận, focus sẵn ở "Quay lại", hệ quả nêu bằng số |
| `baoDong(chu, muc)` | Dòng báo, tự ẩn |

`src/ui/lop.mjs` lo lớp phủ: phóng theo khung game, một màn mở một lúc, giữ chỗ cuộn và focus khi vẽ lại, phím.

- Mũi tên và Tab đi tới mọi nút, Enter bấm, Esc lùi một lớp. Focus nhìn thấy rõ. Mở màn thì focus ở hành động chính.
- Cargo và World Map mở lúc đang bay thì mô phỏng vẫn chạy. Phím bay không được bấm nhầm nút: E, Space, Shift không kích hoạt nút, Tab đóng Cargo chứ không đổi focus.
- Lớp HUD không nhận chuột, để ngắm và bắn không bị chặn.
- Chỉ dựng lại phần tử khi model đổi. HUD cập nhật chữ và bề rộng thanh, không dựng lại mỗi khung.

## Phản hồi lúc bắt (HUD-20)

Luật ở `ux-ui.md` 2.6, bảng "Trạng thái phản hồi khi đang bắt". `ctx.gear.beam` đã có `state`, `targetId`, `progress`, `grace`. Dev 2 thêm:

- `beam.graceMax`: thời gian lệch tối đa của lần bắt này.
- `gear.feedback`: danh sách `{ kind, id, speciesId, x, z, star, kg, tick }`, `kind` là `captured, escaped, dead, immune`. Giữ 2 giây rồi bỏ, tính theo bước mô phỏng.

| Trạng thái | Điều kiện trong code |
|---|---|
| Đang giữ | `holding` |
| Lệch | `slipping` |
| Sắp thoát | `slipping` và `grace` còn dưới 40% `graceMax` (số tạm) |
| Thoát, Bắt được, Mẫu chết, Không bắt được | `feedback.kind` là `escaped`, `captured`, `dead`, `immune` |
| Tê liệt | `creatures[].state` là `stasis` |

Hình, chữ, cỡ và thời gian hiện của từng trạng thái theo `ux-ui.md` 2.14, phần HUD-20.

- Vòng không hiện số sao trước. Thanh tiến độ ở đáy màn hiện nay bỏ đi.
- Vòng là HUD nên không dùng cyan, dùng trắng và amber. Tia Tether trong cảnh giữ cyan.
- Chữ luôn đứng thẳng và đọc được khi con vật ở mép màn hay sau vật che.

## Trang xem mẫu và cổng kiểm

`xem-ui.html` hiện từng màn với dữ liệu giả, đủ các trạng thái ở `ux-ui.md` 2.5 áp dụng cho chơi một mình. Chọn màn, trạng thái và cỡ 1280 x 720 hay 1920 x 1080. Không cần chơi tới đó mới xem được.

`window.kiemUi()` trên trang này chạy hết mọi màn, mọi trạng thái, cả hai cỡ, rồi trả danh sách lỗi:

1. Chữ tràn khỏi ô hoặc bị cắt.
2. Hai phần tử có chữ đè nhau.
3. Màn có nhiều hơn một nút chính, hoặc nút tắt không có lý do.
4. Chữ dưới 20 px ở cỡ thiết kế.
5. Thanh chỉ dẫn đè lên hộp hay chữ khác, thử với mọi câu có thể hiện ở màn đó.
6. Mã nội bộ lộ ra màn: `RES-`, `SMP-`, `TOL-`, `KH0`, `UI-`, `HUD-`.

`test/ui.test.mjs` kiểm phần không cần trình duyệt: model đủ trạng thái, mã màu chỉ có trong `mau.mjs`, `oxy` chỉ dùng ở thanh Oxy của HUD.

## Để sau (GDM 2026-12-25)

- Chữ 125%: dòng báo giữa màn đè lên khung ở Kho, Shop, Xưởng, Sổ tay, Báo cáo, Kết chuyến, Buổi tối, Chuẩn bị bán. Đo lại bằng `apCoGiaoDien(1.25)` rồi `kiemUi()`.
- Tay cầm mới dùng được ở các màn giao diện (`src/ui/tay-cam.mjs`). Lúc bay, đi trong trạm và ở cảng chưa lái được, chỉ có Start mở Tạm dừng.

## Xong khi

- `kiemUi()` trả danh sách rỗng và cả bộ test đạt.
- Đi từ Chơi mới tới hết đợt chỉ bằng giao diện, không đọc tài liệu, không dùng công cụ thử.
- Bảng tạm của các màn đã thay thì không còn trong code.
