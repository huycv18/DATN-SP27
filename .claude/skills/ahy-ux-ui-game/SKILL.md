---
name: ahy-ux-ui-game
description: Bộ phương pháp UX/UI cho game PC ở Ahy Studio (chuột, bàn phím, tay cầm; màn 16:9, ultrawide, Steam Deck). Gồm 9 việc - brief và chọn anchor từ màn của game đã phát hành, bản đồ luồng màn, spec từng màn và HUD, wireframe SVG có chú thích khung 1920x1080 kèm script kiểm, mockup HTML độ trung thực cao so theo vòng với anchor, số sàn nền tảng PC (độ phân giải, UI scale, cỡ chữ, trạng thái control, focus, screen stack), input và rebind, accessibility theo mức, chấm review. Dùng khi làm UX, UI, wireframe, mockup, HUD, main menu, pause, settings, inventory, shop, màn kết quả, luồng màn hình, user flow, spec UI, tay cầm, gamepad, phím tắt, rebind, keybinding, ultrawide, độ phân giải, UI scale, accessibility, review UI cho game PC hoặc console. Không dùng cho luồng UX game puzzle mobile dọc (game-ux-wireframe-html), UI web hay app không phải game (ui-ux-pro-max), dựng UI trong Unity (unity:ui-uitk, unity:ui-ugui).
---

# ahy-ux-ui-game

Gom từ 3 bộ skill trên GitHub (2 bộ MIT, 1 bộ Apache-2.0), viết lại bằng tiếng Việt và chỉnh theo luật của studio. Nguồn, giấy phép và các chỗ đã chỉnh ghi ở [TINH-CHINH.md](TINH-CHINH.md).

Ý chính lấy từ nguồn: một màn dựng từ một anchor mạnh của game đã phát hành thắng một màn trộn từ nhiều tham chiếu và một spec dài. Spec ghi lại quyết định, không ra quyết định. Muốn màn đẹp thì đi vòng anchor, không viết thêm spec.

## Luật chung, thắng mọi mục bên dưới

1. Số đã chốt (độ phân giải tham chiếu, cỡ chữ sàn, mức accessibility, tham số nhìn thấy) chỉ đọc ở `projects/<slug>/so-hien-hanh.md`. Số trong skill là mặc định khi sản phẩm chưa chốt. Phong cách art và UI do art-ux đề xuất, Huy duyệt bằng trang so sánh. Spec và wireframe chưa chốt là đề xuất, không lan sang Unity.
2. Bắt đầu từ luồng, không từ màn. Mỗi màn trả lời 3 câu: đang ở đâu, làm được gì, quay lại thế nào. Mỗi màn một hành động chính.
3. Mỗi màn đủ 5 trạng thái: rỗng, đang tải, lỗi, bình thường, đầy hoặc tràn. Mỗi control đủ normal, hover, focus, pressed, selected, disabled. Màn nào cũng đi hết được bằng chuột và phím, và bằng riêng tay cầm.
4. Dùng nội dung thật: tên item thật, số ở độ rộng lớn nhất, chuỗi dài nhất sau khi dịch. Bản mockup không có lorem ipsum hay hộp xám.
5. Mỗi khẳng định gắn một nhãn: Đã đo, Có nguồn, Suy ra, Giả định, Chưa biết. Trong skill còn hai nhãn phụ: Thứ cấp (có nguồn nhưng chưa mở trang gốc, đọc lại trước khi chốt) và Quy ước (thói quen ngành, không có cơ quan nào ra số; khi chấm coi như Giả định). Máy kiểm đạt (`validate_wireframe.py`, quét độ phân giải) chỉ là sàn, vẫn phải soi mắt ở độ phân giải mục tiêu. Không có gì để so thì kết luận CHƯA ĐÁNH GIÁ, không phải ĐẠT.
6. Anchor để học, không để chép. Ghi nguồn cho mỗi ảnh chụp. Không dùng asset, logo, font, nhân vật của game khác. Không làm màn giống tới mức người xem nhầm với game gốc. Không fetch Game UI Database; Huy tự duyệt trang đó rồi tự chụp.
7. Trình bày: kết luận trước, số liệu trong bảng, tối đa một câu hỏi kèm phương án nghiêng về. Tiếng Việt có dấu, thuật ngữ giữ tiếng Anh, không gạch dài, không emoji.

## Chọn việc

| Lời nhờ | Đọc | Đầu ra ở `projects/<slug>/ux/` |
|---|---|---|
| Bắt đầu một màn hay HUD mới; Huy gửi ảnh game tham chiếu | [1-brief-va-anchor](references/1-brief-va-anchor.md) | `anchor/<man>/ANATOMY.md` |
| Luồng màn, user flow, game cần những màn nào, settings gồm gì | [2-luong-man-hinh](references/2-luong-man-hinh.md) | `luong.md` |
| Spec một màn hoặc HUD để bàn giao | [3-spec-man-va-hud](references/3-spec-man-va-hud.md), khuôn [spec-man](templates/spec-man.md), [hud](templates/hud.md) | `spec/<man>.md` |
| Wireframe | [4-wireframe](references/4-wireframe.md), kit [wireframe-kit.svg](templates/wireframe-kit.svg) | `wireframe/<man>.svg` kèm bảng chú thích |
| Mockup độ trung thực cao, làm đẹp, restyle, so với game tham chiếu | [5-mockup-va-so-anh](references/5-mockup-va-so-anh.md) | `mockup/<man>.html` |
| Độ phân giải, ultrawide, UI scale, cỡ chữ, focus, screen stack, HUD chạy theo event | [6-so-nen-tang-pc](references/6-so-nen-tang-pc.md) | |
| Tay cầm, phím tắt, rebind, glyph nút | [7-input-va-rebind](references/7-input-va-rebind.md) | |
| Accessibility, chọn mức cho sản phẩm | [8-accessibility](references/8-accessibility.md) | mức ghi vào `so-hien-hanh.md` sau khi Huy chốt |
| Chấm spec, wireframe hay mockup | [9-review](references/9-review.md) | `review/<man>-<YYYY-MM-DD>.md` |

Đường mặc định cho một màn mới: 1, rồi 2 nếu sản phẩm chưa có luồng, rồi 4, 5, 9. Mở 3 khi màn cần bàn giao cho unity. Mục 6, 7, 8 là sổ tra, chỉ mở đúng phần cần số. Sửa một màn có sẵn thì chạy 9 trước, rồi quay lại bước sinh ra lỗi.

## Vai nào dùng phần nào

| Vai | Phần chính |
|---|---|
| art-ux | 1, 2, 3, 4, 5, 8 (đề xuất mức) |
| designer | 2 (luồng khớp luật và GDD), đọc 3 khi duyệt spec |
| unity | 3 (phần bàn giao), 6, 7 |
| qa | 9, checklist input ở 7, quét độ phân giải ở 6 |

## Chạy script

Chạy từ thư mục skill này, luôn dùng `python -X utf8 -I`, chỉ cần thư viện chuẩn của Python.

| Khi nào | Lệnh |
|---|---|
| Mỗi wireframe SVG trước khi gửi | `python -X utf8 -I scripts/validate_wireframe.py <file.svg>` |
| Sau khi sửa skill | `python -X utf8 -I scripts/tu_kiem.py`, phải in `OK` |

## Bàn giao sang skill khác

| Cần | Dùng |
|---|---|
| Luồng UX hi-fi game puzzle mobile dọc, event Team, Pass, Race kiểu Royal Match | `game-ux-wireframe-html` |
| Hệ style, palette, font pairing chung | `ui-ux-pro-max` |
| Ảnh concept UI, icon, key art | `gen-anh-gpt` qua subagent `art-bridge` |
| Dựng UI trong Unity | `unity:ui-uitk`, `unity:ui-ugui` |
| Chữ trong UI, tooltip, strings | `vietnamese-hmr` (dòng B) |
| Soi FTUE, flow, peak-end về mặt trải nghiệm | `ahy-game-designer` mục 3 |
