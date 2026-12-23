# Đợt 20 game-moi: dựng UX/UI lên greybox web (GD-100)

Lead, 2026-12-23: "Đưa TechLead dựng UX/UI luôn". GDM hiểu là giao diện cho bản web chơi một mình, chưa phải Unity.
Dựng: Tech Lead và các Dev. Giải đáp luật UI: gd-ux. Chấm: gd-qa.

## Nguồn, theo thứ tự khi lệch nhau
Lead, 2026-12-23: "mấy cái ảnh ref về UX/UI toàn là bản cũ rồi nên hãy dựng theo tài liệu md chứ đừng theo ảnh". **Không dùng ảnh nào làm mẫu**: 20 ảnh UX V2, wireframe cũ trên Sheet và Figma đều bỏ.
1. `gdd/he-thong/ux-ui.md`: luật từng màn (2.4), năm trạng thái (2.5), HUD (2.6), cảng và trạm (2.7), phím (2.9), chữ trên màn (2.13).
2. `ban-giao/ux-v2/The-Novent-UX-V2.md`: phần chữ, dùng cho mục tiêu, luồng và nội dung từng màn.
3. Hai file chưa nói bố cục thì hỏi gd-ux, không tự lấy từ ảnh.

## Làm trước: bộ khung chung
Panel, nút, thẻ vật phẩm, thanh Oxy và kg, ô Toolbelt, hộp xác nhận, dòng báo, ô prompt. Mọi màn dùng lại bộ này. Màu, cỡ chữ, khoảng cách để ở một file.
- Nút chính Amber khung đặc. Cyan chỉ cho thanh Oxy của mình trên HUD. Người chơi theo màu và hình slot.
- Trạng thái luôn có chữ hoặc hình đi kèm màu.
- Thiết kế ở 1920 x 1080, vẫn đọc được ở 1280 x 720. Chữ tiếng Việt lấy từ 2.13.

## Màn cần có

| Đợt | Màn |
|---|---|
| A | UI-01 menu chính, UI-10 trạm dạng menu, UI-11 cửa khí, UI-12 kho, UI-13 xưởng, UI-17 sửa khoang, UI-19 sổ tay, UI-30 HUD, UI-31 Cargo, UI-33 World Map, UI-35 thất bại, UI-36 về tới nơi, UI-44 ngủ, UI-50 menu tạm dừng, UI-54 xác nhận |
| B | UI-38 buổi tối, UI-14 chuẩn bị bán, UI-40 HUD cảng, UI-46 tương tác tại chỗ, UI-43 báo cáo phiên, UI-15 Shop, UI-16 nâng cấp |
| C | UI-18 động cơ, phản hồi trận Scrapmaw trên con boss |

**Quan trọng nhất: phản hồi lúc đang bắt Driftlife** (HUD-20). Đây là hành động lõi, Luật ở `ux-ui.md` 2.6. Năm trạng thái: đang giữ, lệch, sắp thoát, bắt được, mẫu chết.

## Không làm
- Màn co-op: UI-04, UI-34, UI-37, UI-39, HTR-05, thẻ đồng đội.
- UI-02, UI-05, UI-51, UI-52, UI-53: để sau, menu chỉ hiện nút đã chạy được.
- Mũi tên mép màn chỉ Ember và Beacon, bảng phase boss (Lead đã bỏ).
- Hình minh họa trong UI: dùng ô màu kèm tên, chờ Art.

## Thứ tự và giới hạn
- Bộ khung chung làm song song với phần tính năng. Màn của đợt nào thay bảng tạm của đợt đó, không chặn tính năng.
- Chỉ đổi cách hiện, không đổi mô phỏng hay số. Bản lưu cũ vẫn mở được.
- `greybox-web/CHOI-MOT-MINH.md` do Tech Lead cập nhật. Chỗ GDD thiếu hoặc khó hiểu thì hỏi gd-ux (`local_c54daee8-0cab-4205-a55a-d0e2cc1ad4a7`).
- Không commit, không push.

## Xong khi
- Đi từ Chơi mới tới hết đợt đó chỉ bằng giao diện, không cần đọc tài liệu.
- Mỗi màn có đủ các trạng thái ghi ở 2.5 áp dụng cho chơi một mình.
- 1280 x 720 và 1920 x 1080: chữ không tràn, không đè nhau. Test cũ vẫn đạt. gd-qa ĐẠT.
