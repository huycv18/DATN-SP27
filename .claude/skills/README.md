# Skill của dự án

Mở repo ở máy hay tài khoản nào thì Claude Code cũng thấy các skill này. Gọi bằng `/<tên>`.

| Skill | Dùng để | Nguồn |
|---|---|---|
| `gd-department` | Kiểm, cập nhật khung phòng Game Designer, bật vai | Phòng |
| `kickoff-game` | Mở hoặc nhận một game | Phòng |
| `gdd-v1`, `gdd-v05` | Viết GDD. Với The Novent chỉ dùng `/gdd-v1 he-thong` | Phòng |
| `gdd-review` | Review GDD độc lập | Phòng |
| `gdd-sheet-sync` | Dán và đối chiếu tab Google Sheet | Phòng |
| `playtest` | Playtest khi có build | Phòng |
| `retro` | Rút bài học thành sửa file | Phòng |
| `level-forge` | Tool level cho puzzle, không dùng cho The Novent | Phòng |
| `gpt-bridge` | Mở phiên GPT để vẽ, sửa ảnh, hỏi góp ý. Cần app Codex đã đăng nhập ChatGPT và Python có Pillow | Chép từ plugin 2026-12-24 |
| `tach-nen-icon` | Tách nền icon. Cần Python có scipy, Pillow | Chép từ plugin 2026-12-24 |
| `vietnamese-hmr` | Viết, sửa, soi văn tiếng Việt và tiếng Anh. Script kiểm cần Python | Chép từ plugin 2026-12-24, giấy phép MIT ở `licenses/` |
| `iartgame` | Dựng phòng Art. Đã dùng để tạo `art/`, giữ lại để tra và dựng lại | Chép từ plugin 2026-12-24 |
| `ahy-ux-ui-game` | UX, UI cho game PC: luồng màn, spec, wireframe, mockup, rebind, accessibility, chấm review | Lead gửi 2026-12-31, giấy phép MIT và Apache-2.0 ở `licenses/` |

Năm skill cuối là bản chép, không tự cập nhật theo plugin. Khác bản gốc: đường dẫn script trỏ vào repo này, bỏ tên đầy đủ và nơi làm việc của người viết trong `vietnamese-hmr` vì repo công khai. Máy có cài plugin thì hiện cả hai bản, bản trong dự án là tên không có dấu hai chấm.

Không chép: nhóm `unity:*` là plugin của Unity, cần thì cài plugin. `istudio` đã mở nhưng Lead chọn giữ bộ máy GDM.
