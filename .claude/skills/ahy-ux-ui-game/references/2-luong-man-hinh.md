# 2. Luồng màn hình và player journey

Dùng khi: bắt đầu UX cho một game hay một tính năng có từ 2 màn trở lên, cần biết có những màn nào, đi giữa chúng thế nào, nút back về đâu. Cũng dùng khi một màn mới chen vào luồng đã có.

Luồng chốt trước, spec từng màn sau. Spec viết khi chưa có luồng thường bị sai lối vào, lối ra và phải viết lại.

## Đọc trước khi vẽ

| Đọc | Ở đâu | Lấy gì |
|---|---|---|
| GDD | `projects/<slug>/gdd/` | Hệ thống nào cần màn riêng, game có save hay không, có online hay không |
| Số đã chốt | `projects/<slug>/so-hien-hanh.md` | Số slot save, số tab, mọi tham số nhìn thấy. Không lấy số từ tin nhắn |
| Luồng cũ | `projects/<slug>/ux/luong.md` | Màn đã có, mã màn đã cấp |
| Brief UX | `1-brief-va-anchor.md` | Nền tảng, input chính, game tham chiếu |

Luồng ghi ở `projects/<slug>/ux/luong.md`. Chưa được Huy duyệt thì đầu file ghi "Đề xuất", và luồng chưa lan sang spec chốt hay Unity.

## Bản đồ luồng có 4 phần

1. **Danh sách màn.** Mỗi màn một mã bất biến (`M01`, `M02`...). Màn bị bỏ thì mã nghỉ luôn, màn mới thêm vào cuối. Spec, wireframe và Unity đều gọi màn theo mã này.
2. **Cạnh chuyển.** Mỗi mũi tên có nhãn sự kiện hoặc điều kiện ("chọn Tiếp tục", "HP = 0", "lỗi tải save"). Mỗi màn có ít nhất một lối vào, một lối ra khi thành công, một lối ra khi lỗi nếu màn có thể lỗi.
3. **Nút back.** Mỗi màn ghi rõ back về đâu. Một màn không có back thì ghi "không có, vì sao".
4. **Loại màn.** Full screen, overlay (đè lên màn dưới, màn dưới vẫn thấy), modal (overlay chặn input, buộc chọn), hay HUD. Overlay và modal được đẩy lên stack; cách stack chạy trong Unity xem `6-so-nen-tang-pc.md`.

Bảng màn mẫu:

| Mã | Màn | Loại | Vào từ | Back về | Ghi chú |
|---|---|---|---|---|---|
| M01 | Title | Full screen | Khởi động | Không có (Esc mở xác nhận thoát) | Nhấn phím bất kỳ để vào |
| M02 | Main menu | Full screen | M01 | Xác nhận thoát game | Tiếp tục nằm đầu nếu có save |
| M03 | Settings | Full screen hoặc overlay | M02, M05 | Màn đã mở nó | Có thay đổi chưa áp dụng thì hỏi |
| M05 | Pause | Overlay | Gameplay | Gameplay | Game dừng hẳn, HUD ẩn |

### Luật back trên PC

| Input | Trong gameplay | Trong menu, overlay | Ở màn gốc (main menu) |
|---|---|---|---|
| Esc | Mở pause | Lùi một tầng stack | Mở xác nhận thoát, không thoát thẳng |
| Nút East tay cầm (B trên Xbox) | Theo binding gameplay | Lùi một tầng stack | Như Esc |
| Start / Menu tay cầm | Mở pause | Đóng pause về gameplay | Không làm gì |
| Chuột phải | Theo binding gameplay | Không làm gì, trừ khi spec ghi khác | Không làm gì |

Esc không bao giờ thoát game từ bên trong một màn. Thoát game luôn đi qua modal xác nhận.

## Vẽ bằng Mermaid

Quy ước để mọi luồng đọc giống nhau:

| Hình | Nghĩa |
|---|---|
| `M02[Main menu]` chữ nhật | Màn full screen |
| `M05([Pause])` bo tròn | Overlay |
| `C1{{Xác nhận thoát}}` lục giác | Modal |
| `D1{Có save?}` thoi | Rẽ nhánh theo điều kiện, không phải màn |
| `-->` liền | Đi tới, nhãn là sự kiện |
| `-.->` đứt | Back hoặc hủy |

```mermaid
flowchart LR
  BOOT[Khởi động] --> D0{Lần đầu chạy?}
  D0 -- có --> M00[Chọn ngôn ngữ, độ sáng]
  D0 -- không --> M01[Title]
  M00 --> M01
  M01 -- phím bất kỳ --> M02[Main menu]
  M02 -- Tiếp tục --> G[Gameplay]
  M02 -- Chơi mới --> D1{Đã có save?}
  D1 -- có --> C2{{Ghi đè save?}}
  D1 -- không --> G
  C2 -- đồng ý --> G
  C2 -. hủy .-> M02
  M02 -- Tải game --> M04[Save/Load]
  M02 -- Settings --> M03[Settings]
  M02 -- Thoát --> C1{{Xác nhận thoát}}
  G -- Esc --> M05([Pause])
  M05 -. Esc .-> G
  M05 -- Settings --> M03
  M05 -- Về menu --> C3{{Mất tiến trình chưa lưu?}}
  C3 -- đồng ý --> M02
  M03 -. back .-> M02
```

Luồng trên 15 màn thì tách: một sơ đồ tổng chỉ gồm màn cấp 1, mỗi nhánh lớn một sơ đồ riêng. Sơ đồ phải khớp bảng màn; khác nhau thì bảng thắng và sửa sơ đồ.

## Player journey rút gọn

Không viết bản đồ hành trình dài. Chỉ cần biết người chơi cần gì ở từng giai đoạn để luồng phục vụ đúng lúc. Game PC premium: người chơi đã trả tiền, không có daily login hay ép quay lại; cái giữ họ là việc dở và nội dung kế tiếp.

| Giai đoạn | Người chơi cần | Màn hay UX chạm tới | Rủi ro nếu sai |
|---|---|---|---|
| Lần mở đầu (0-5 phút) | Game chạy đúng độ phân giải, âm lượng vừa, vào chơi nhanh | Title, chọn ngôn ngữ, độ sáng, settings | Mở settings trước khi chơi mà không tìm thấy tùy chọn quen, refund |
| Định hướng (5-30 phút) | Hiểu điều khiển, hiểu HUD, biết game lưu thế nào | HUD, prompt input, tutorial, chỉ báo autosave | Không biết đang được lưu, sợ thoát |
| Thành thạo đầu (30 phút-2 giờ) | Rebind phím, chỉnh độ khó, xem lại hướng dẫn | Settings điều khiển, pause, codex | Không rebind được, prompt hiện sai thiết bị |
| Đào sâu (2-10 giờ) | Quản lý nhiều hệ thống, so sánh, lên kế hoạch | Inventory, map, màn nâng cấp | Menu sâu quá 3 tầng, mất chỗ đang đứng khi back |
| Phiên thứ N | Vào lại đúng chỗ, nhớ mình đang làm gì | Tiếp tục ở main menu, tóm tắt "lần trước" | Phải tìm save, quên mục tiêu, bỏ game |

Thêm 3-6 khoảnh khắc then chốt mà luồng phải giao đúng (lần chết đầu, lần lưu đầu, lần mở hệ thống mới, màn kết). Mỗi khoảnh khắc một dòng: giai đoạn, cảm giác muốn có, chuyện xảy ra nếu hỏng. Phần cảm giác và nhịp lấy từ designer; dùng lăng kính C, E của skill `ahy-game-designer` để soi.

## Trạng thái của luồng

Luồng không chỉ có đường thuận. Mỗi tình huống dưới đây cần một cạnh hoặc một modal trong sơ đồ.

| Tình huống | Màn bị ảnh hưởng | Hành vi đề xuất | Lối thoát |
|---|---|---|---|
| Lần đầu chạy, chưa có save | Main menu | Ẩn Tiếp tục và Tải game, Chơi mới được focus | Chơi mới |
| Save hỏng hoặc phiên bản cũ | Save/Load, Tiếp tục | Báo rõ slot nào hỏng, không xóa tự động | Chọn slot khác, Chơi mới |
| Ghi đè save | Chơi mới, Lưu | Modal ghi tên slot và thời điểm bị ghi đè | Đồng ý, Hủy (focus mặc định ở Hủy) |
| Thoát khi còn tiến trình chưa lưu | Pause, Main menu | Modal nói rõ mất gì từ lúc nào | Lưu rồi thoát, Thoát, Hủy |
| Settings có thay đổi chưa áp dụng | Settings | Back thì hỏi Áp dụng, Bỏ, Ở lại | Ba nút đó |
| Đổi độ phân giải, chế độ màn | Settings đồ họa | Giữ thay đổi sau một khoảng đếm ngược, không xác nhận thì trả về cũ | Giữ, Trả lại |
| Mất mạng (game có online, cloud save) | Màn đang mở | Báo một dòng, cho chơi offline nếu luật cho phép | Thử lại, Chơi offline |
| Rút tay cầm giữa trận | Gameplay | Tự mở pause, chờ cắm lại | Cắm lại, đổi sang bàn phím |
| Mất focus cửa sổ (Alt+Tab) | Gameplay | Pause nếu là game thời gian thực, ghi trong spec | Quay lại cửa sổ |

Thời gian đếm ngược, số slot save, việc có cloud save hay không là tham số do Huy chốt; chưa chốt thì ghi "Giả định" trong luồng.

## Luồng chuẩn của game PC

Bộ màn mà người chơi PC mặc định là có. Thiếu màn nào thì ghi lý do trong `luong.md`.

| Màn | Bắt buộc | Nội dung tối thiểu | Ghi chú PC |
|---|---|---|---|
| Title | Có | Logo, "nhấn phím bất kỳ" hoặc vào thẳng main menu | Bỏ được bằng một phím, không chặn quá vài giây |
| Main menu | Có | Tiếp tục, Chơi mới, Tải game, Settings, Credits, Thoát | Tiếp tục đứng đầu và được focus khi có save |
| Settings | Có | Các tab ở bảng dưới | Mở được từ main menu và pause, cùng một màn |
| Pause | Có | Tiếp tục, Settings, Lưu (nếu lưu tay), Về menu, Thoát game | Game dừng hẳn, overlay đè gameplay |
| Save/Load | Khi có save tay hoặc nhiều slot | Slot có ảnh, thời điểm, thời gian chơi, vị trí | Chỉ báo autosave trên HUD khi đang ghi |
| Xác nhận | Có | Câu hỏi nói rõ hậu quả, 2-3 nút | Focus mặc định ở lựa chọn an toàn |
| Credits | Có | Danh sách, bỏ qua được | Esc thoát ngay |

Các tab settings:

| Tab | Mục tối thiểu | Chi tiết ở |
|---|---|---|
| Đồ họa | Độ phân giải, chế độ màn (fullscreen, borderless, windowed), VSync, giới hạn FPS, preset chất lượng, độ sáng, FOV nếu có camera 3D | `6-so-nen-tang-pc.md` |
| Âm thanh | Master, nhạc, hiệu ứng, thoại, tắt khi mất focus | - |
| Điều khiển | Rebind bàn phím chuột và tay cầm, độ nhạy, đảo trục, chọn kiểu prompt | `7-input-va-rebind.md` |
| Accessibility | Cỡ chữ, phụ đề, chế độ mù màu, giảm chuyển động, giữ hay bấm | `8-accessibility.md` |
| Gameplay | Độ khó, ngôn ngữ, gợi ý, HUD bật tắt từng phần | Mục HUD ở `3-spec-man-va-hud.md` |

## Đầu ra và bàn giao

- `projects/<slug>/ux/luong.md` gồm: bảng màn, bảng back nếu khác luật chung, sơ đồ Mermaid, bảng trạng thái luồng, bảng journey rút gọn. Mọi khẳng định gắn nhãn Đã đo / Có nguồn / Suy ra / Giả định / Chưa biết.
- Gặp chỗ hai cách hiểu dẫn tới luồng khác hẳn (ví dụ có save tay hay chỉ autosave) thì hỏi Huy một câu kèm phương án nghiêng về, rồi chờ.
- Luồng được duyệt thì mỗi màn mở một spec theo `3-spec-man-va-hud.md`. Lối vào, lối ra trong spec phải khớp `luong.md`.

## Lỗi hay gặp

- Vẽ đường thuận, quên lỗi save, quên thoát khi chưa lưu.
- Pause và main menu có hai màn settings khác nhau. Phải là một màn, mở từ hai chỗ.
- Back không nhất quán: chỗ thì Esc lùi một tầng, chỗ thì về thẳng main menu.
- Modal xác nhận để focus mặc định ở nút phá hủy.
- Menu lồng quá 3 tầng mà không có đường tắt về gameplay.
