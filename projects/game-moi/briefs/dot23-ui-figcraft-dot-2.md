# Đợt 23: UI đợt 2 trong FigCraft (GD-111)

GDM, 2026-12-23. Người làm: gd-ux. Lead gửi lại `The-Novent-UI-Clean-Slate-Brief.md` và nói: "Làm UI và Poster cho tôi". Bản Lead gửi giống hệt bản đã có, hướng D-UI-01 "khí cụ cứu hộ" Lead đã duyệt, nên đợt này mở sang các màn còn lại.

## Mục tiêu
Mọi màn MVP có khung sửa được trong FigCraft, cùng một ngôn ngữ với HUD và Cargo đã dựng.

## Đọc trước
- Ngôn ngữ hình: `ban-giao/ui-clean-slate/hud-expedition/ghi-chu.md`. Ảnh đã dựng: `ban-giao/figcraft/*.png`.
- Luật màn: `gdd/he-thong/ux-ui.md` mục 2.4 đến 2.7. Bố cục: 2.14 đợt A, B, C. Chữ: 2.13.
- Giới hạn nguồn: `ban-giao/ui-clean-slate/The-Novent-UI-Clean-Slate-Brief.md` mục 1 và 2. Không mở ảnh UX V2, Figma cũ, wireframe cũ.

## Màu, thay bảng màu tạm ở 2.14
| Ở 2.14 ghi | Đợt này dùng |
|---|---|
| Nút chính Amber đặc, thứ đang chọn | Đảo màu: nền `#EEF1E8`, chữ `#0D1116`, như nút Thả ở Cargo |
| dat (đủ, xong) | Chữ `#EEF1E8` kèm dấu tick. Không thêm màu xanh lá |
| Thiếu | Vàng `#FFD23F` kèm tam giác và số "có a trên cần b" |
| nguy (mất, không lấy lại được) | Đỏ cam `#FF6A5C` kèm chữ |
| khoa | Xám `#AEB8C0` kèm biểu tượng khóa, lý do viết bằng chữ |
| Cyan | Chỉ Oxy của mình, không dùng ở trạm và cảng |

## Ba chặng, xong chặng nào báo chặng đó rồi làm tiếp luôn
| Chặng | Trang FigCraft | Màn |
|---|---|---|
| 2a | `Trạm` | UI-10 trạm, UI-11 cửa khí, UI-12 Kho, UI-13 Xưởng, UI-16 nâng cấp, UI-17 sửa khoang |
| 2b | `Cảng` | UI-38 buổi tối, UI-14 chuẩn bị bán, UI-40 HUD cảng kèm UI-46, UI-43 báo cáo, UI-15 Shop |
| 2c | `Chuyến và menu` | UI-33 World Map, UI-34 ngạt, UI-35 thất bại, UI-36 về tới nơi, UI-37 chờ, UI-39 tổng kết nhóm, UI-50, UI-51, UI-52, UI-54, UI-53, UI-19, UI-44, UI-18, UI-02, UI-04 |

## Cách dựng
- Dựng tiếp trong `ban-giao/figcraft/the-novent-ui.figcraft`, giữ nguyên ba trang đang có. Chép một bản dự phòng ra scratchpad trước khi ghi.
- Dùng lại component ở trang Nền tảng. Thứ lặp từ hai lần là component mới, đặt ở trang đó.
- Mỗi màn một khung 1920 x 1080 trạng thái thường. Thêm khung thứ hai chỉ khi trạng thái đổi bố cục: thiếu vật liệu, khóa, trống, co-op 2 người.
- Mỗi màn một nút chính. Cỡ chữ nhỏ nhất 22 px. Chữ lấy đúng 2.13, thiếu câu nào thì ghi vào báo cáo, không tự đặt.
- Số trong khung là số minh họa, lấy từ config hiện hành khi có.

## Xong khi
1. Mở lại file từ đĩa, ba trang cũ không đổi, mọi khung mới có đủ.
2. `design.audit` không còn lỗi mức cao ở khung mới. Không chữ nào tràn hoặc bị cắt.
3. Sửa component Nút ở trang Nền tảng thì nút ở mọi màn đổi theo (thử trên bản sao).
4. Mỗi khung một PNG 960 x 540 trong `ban-giao/figcraft/`, tên theo mã màn. Mỗi chặng một ảnh ghép `tong-2a.png`, `tong-2b.png`, `tong-2c.png`.
5. Chạy `file-craft/gom.mjs`. Báo "ĐÃ SỬA TAY" thì dừng, hỏi GDM.

## Giới hạn
Không sửa `ux-ui.md`, Sheet, greybox-web, Figma. Không commit, không push. Thấy bố cục 2.14 không hợp ngôn ngữ mới thì dựng theo cách tốt hơn và ghi một dòng lý do. Báo cáo dưới 10 dòng mỗi chặng.
