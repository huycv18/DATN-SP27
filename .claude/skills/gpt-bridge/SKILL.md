---
name: gpt-bridge
description: Mở một phiên Claude riêng tên "GPT" để làm việc trực quan với GPT (ChatGPT qua Codex app, hạn mức ChatGPT, không cần API key) - kiểm kết nối, mở trang xem ảnh tự cập nhật trong khung Browser, rồi chờ lệnh - vẽ ảnh mới, sửa ảnh theo vòng, hỏi GPT góp ý nhiều lượt giữ mạch, Claude soi ảnh và chốt về thư mục đích. Dùng khi người dùng gõ /gpt-bridge, hoặc muốn "mở phiên GPT", "làm việc cùng GPT", "ngồi vẽ với GPT", "kết nối GPT". Chỉ cần gen một ảnh lẻ trong việc khác thì gọi thẳng `scripts/codex-img.sh`.
---

# gpt-bridge: cầu nối Claude và GPT

Tự đủ, không cần skill khác. Yêu cầu máy: Windows, app Codex (Microsoft Store, gói `OpenAI.Codex`) đã đăng nhập ChatGPT, Git Bash, Python có Pillow. `codex` không có trong PATH; luôn gọi qua script, không dò tay. `S="$(git rev-parse --show-toplevel)"/.claude/skills/gpt-bridge/scripts`.

| Script | Việc |
|---|---|
| `find-codex.sh [--check]` | Tìm codex.exe (gói Appx, `CODEX_CLI_PATH`, tiến trình); `--check` kiểm bản, đăng nhập, `image_generation`, proxy local nếu config có |
| `codex-img.sh -o <đích> [-i ref]... [-e low\|medium] <prompt.txt>` | Sinh một ảnh, lưu prompt và log cạnh ảnh, kiểm ảnh, đích hỏng thì lấy lại bản gốc ở `~/.codex/generated_images/<session>/` |
| `check_image.py` | Báo OK hoặc BAD (thiếu file, quá nhỏ, trong suốt hoàn toàn, một màu) |
| `gpt-img.sh`, `gpt-ask.sh`, `gallery.py` | Vẽ trong phiên, hỏi GPT nối mạch, trang xem |

## Bước 0 - Tạo phiên hay làm tại chỗ

- Đối số có `tai-cho`, hoặc phiên hiện tại tên `GPT`, hoặc không có công cụ `start_session`: làm tại chỗ, sang Bước 1.
- Ngược lại: gọi `mcp__ccd_session__start_session` với `initiation: "user_asked"`, `title: "GPT"`, `name: "gpt"`, `context: "fresh"`, `use_worktree: false`, `prompt: "/gpt-bridge tai-cho <phần đối số còn lại, ví dụ chủ đề>"`. Báo một dòng kèm link phiên rồi dừng. Phiên GPT đã có (xem `list_sessions` linked) thì gửi tin vào phiên đó thay vì tạo mới.

## Bước 1 - Kết nối (một lần, khoảng 1 giây)

```bash
bash "$(git rev-parse --show-toplevel)"/.claude/skills/gpt-bridge/scripts/find-codex.sh --check
```
Lỗi thì báo đúng dòng lỗi, dừng; bảng lỗi ở `references/loi-ket-noi.md`. Không tự cài, không tự sửa config.

## Bước 2 - Thư mục phiên và trang xem

1. `P=<cwd>/.gpt-phien/<YYYY-MM-DD>-<chủ-đề-không-dấu>` (không chủ đề: `<YYYY-MM-DD>-HHMM`). Repo git: thêm `.gpt-phien/` vào `.git/info/exclude` nếu chưa có (không sửa .gitignore).
2. `python -P $S/gallery.py "$P"` tạo `gallery.html`.
3. Chọn cổng trống từ 8777 trở lên (tránh 5173, 8080, 8765), chạy nền: `cd "$P" && python -P -m http.server <cổng> --bind 127.0.0.1`.
4. Mở `http://127.0.0.1:<cổng>/gallery.html` bằng `mcp__Claude_Browser__preview_start` (tham số `url`). Không mở bằng `file://`: khung Browser chỉ hiện ảnh chụp tĩnh, không tự tải lại.
5. Báo một dòng: đã nối GPT (bản Codex, đăng nhập), trang xem đang mở, thư mục phiên. Rồi chờ lệnh.

Trang tự tải lại mỗi 4 giây: ảnh mới nhất ở trên, ảnh đang sinh hiện "GPT đang vẽ...", câu hỏi và trả lời của GPT nằm cùng dòng thời gian.

## Bước 3 - Vòng làm việc

Mỗi tin của người dùng, phân loại rồi làm:

| Loại | Lệnh | Ghi chú |
|---|---|---|
| Vẽ mới | `bash $S/gpt-img.sh "$P" <tên> [-e medium] prompts/<NN-tên>.txt` | Chạy nền, 1,5-3,5 phút/ảnh, tối đa 3 job song song |
| Sửa ảnh | `bash $S/gpt-img.sh "$P" <tên> -i out/<ảnh trước>.png prompts/<...>.txt` | Cùng tên thì tự lưu thành `<tên>-v2`, `-v3`, không ghi đè |
| Hỏi GPT bằng chữ | `bash $S/gpt-ask.sh "$P" [-i ảnh.png] hoi-<NN>.txt` | Nối tiếp mạch hỏi trước; `-n` mở mạch mới. 8 lượt thì mở mạch mới |
| Hỏi Claude | Claude tự trả lời, tự soi ảnh bằng Read | Không tốn hạn mức GPT |

- Prompt và câu hỏi viết bằng Write tool vào `$P/prompts/`, không heredoc. Chuyển đúng ý người dùng sang GPT, không tự thêm phong cách, bảng màu hay hậu xử lý khi người dùng không nói.
- Người dùng nói tiếng Việt; prompt vẽ gửi GPT bằng tiếng Anh (GPT vẽ theo prompt tiếng Anh ổn định hơn), câu hỏi chữ gửi nguyên tiếng Việt và yêu cầu trả lời tiếng Việt.
- Sửa ảnh: luôn đính kèm ảnh vòng trước bằng `-i` (GPT không nhớ ảnh giữa các lần vẽ). Không dùng mạch hỏi (`gpt-ask`) để vẽ: mạch dài tốn token gấp nhiều lần.
- Ảnh xong: Read để soi, báo 1-3 dòng (đạt chưa, lệch gì so với yêu cầu, đề xuất vòng sau). Không dán log.
- Người dùng ở thiết bị khác hoặc muốn giữ ảnh: gửi bằng `SendUserFile` (`display: "render"`).

## Bước 4 - Chốt và đóng

- "Chốt" ảnh nào: chép sang đích người dùng nói (studio: `projects/<slug>/art/inbox/<task>/`), kèm `prompt.md` ghi prompt, ảnh tham chiếu, số vòng. Không chép mặc định vào repo.
- Đóng phiên: dừng server theo PID đang nghe cổng, kiểm cổng trống rồi mới báo đã dừng. Thư mục `.gpt-phien/` giữ lại làm lịch sử; chỉ xóa khi người dùng bảo.

## Bẫy đã gặp

- Mở trang bằng `file://` thì khung Browser chỉ là ảnh chụp tĩnh, cả khi file nằm trong thư mục dự án.
- `python -I` không thấy Pillow (cài ở user site-packages); dùng `python -P`.
- Log Codex luôn có lỗi MCP (cổng 8080, cổng app): là nhiễu, không chặn.
