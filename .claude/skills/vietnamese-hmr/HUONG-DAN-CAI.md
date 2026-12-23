# Cài vietnamese-hmr

Skill viết, sửa, dịch và soi văn bản tiếng Việt, tiếng Anh cho người làm game mobile. Gộp từ viet-nhu-nguoi, vietnamese-tech-writing (trussary) và humanizer, đã chỉnh theo luật văn của Huy. Nguồn và giấy phép MIT: `TINH-CHINH.md`, thư mục `licenses/`.

## Claude Code

1. Giải nén để có thư mục `~/.claude/skills/vietnamese-hmr/`. Trên Windows là `%USERPROFILE%\.claude\skills\vietnamese-hmr\`. Bên trong phải có `SKILL.md`.
2. Mở phiên mới. Skill tự bật khi nhờ viết hoặc sửa văn bản; gọi thẳng bằng `/vietnamese-hmr`.
3. Kiểm cài đúng: từ thư mục skill chạy `python -X utf8 -I scripts/kiem_skill.py`, phải ra "OK".

Muốn Claude luôn nhớ gọi skill, thêm hook vào `~/.claude/settings.json` (mỗi tin tốn thêm khoảng 60 token):

```json
"hooks": {
  "UserPromptSubmit": [
    { "hooks": [ { "type": "command", "command": "python -X utf8 -I ~/.claude/skills/vietnamese-hmr/scripts/nhac-van.py", "timeout": 10 } ] }
  ]
}
```

## claude.ai

Settings, Capabilities, Skills, tải file zip lên. Script Python chỉ chạy được khi bật code execution.

## Dùng cho người khác Huy

`references/huy.md` là giọng và mẫu báo cáo của Huy. Người khác dùng thì sửa file này: tên, vai, người đọc, thuật ngữ, mẫu báo cáo, mẫu giọng của mình. Luật cứng trong `SKILL.md` (không gạch dài, không emoji, số liệu vào bảng) giữ hay bỏ tùy người dùng.
