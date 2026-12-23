# Lỗi kết nối và gọi Codex hay gặp

| Triệu chứng | Nguyên nhân | Xử lý |
|---|---|---|
| `which codex` rỗng | App Store không thêm vào PATH; đường dẫn đổi theo bản | `find-codex.sh` (Appx -> `CODEX_CLI_PATH` -> tiến trình). Không hardcode |
| Ảnh đích trong suốt hoàn toàn, Codex vẫn báo đã lưu | Codex tự cắt hoặc đệm | `codex-img.sh` tự lấy bản gốc từ `~/.codex/generated_images/<session>/` |
| Nhiều job song song ghi đè cùng một file | Heredoc không quote làm hỏng `$k` trong đường dẫn | Prompt ghi bằng Write tool; mỗi job một `-o` riêng |
| `You hit your spend cap...`, dừng giữa lô | Hết hạn mức workspace ChatGPT | Dừng, báo người dùng; không thử lại liên tục. Giảm: `-e low`, mỗi ảnh một exec mới |
| Lỗi kết nối proxy local (`127.0.0.1:<cổng>`) hoặc TLS | Config Codex trỏ qua proxy local (ví dụ Headroom) mà proxy đang tắt, hoặc `REQUESTS_CA_BUNDLE` của phần mềm khác làm proxy không tin cert | `find-codex.sh --check` báo; người dùng bật lại proxy. Sửa biến môi trường là việc của người dùng |
| `exec` lỗi gọi `http://127.0.0.1:8080/mcp` | MCP Unity trong config Codex mà Unity đang tắt | Mở Unity, hoặc thêm `-c mcp_servers.<tên>.enabled=false` (chưa thử) |
| Prompt bị cắt, tiếng Việt vỡ trong PowerShell 5.1 | Đối số có ngoặc kép, code page | Luôn truyền prompt qua stdin (script đã làm) |
| Lỗi bị nuốt | `2>$null` | Script ghi đủ stdout và stderr vào `<tên>.log` |
| Codex tưởng mình là vai khác | `AGENTS.md` trong thư mục làm việc là bản sao luật khác | Chạy trong thư mục ảnh riêng (`-o` trỏ ra ngoài repo hoặc `art/inbox/`) |
| Log có `failed to load skill`, `hook: Stop Failed` | Skill, hook của Codex | Nhiễu, không chặn |

Gemini: skill này chưa có đường gọi Gemini.
