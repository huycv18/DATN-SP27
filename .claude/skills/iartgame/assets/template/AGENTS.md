# {{STUDIO_NAME}} - hướng dẫn cho Codex và agent khác

Luật của phòng nằm ở `CLAUDE.md`: đọc và làm theo y như Claude Code. Phiên mở ở thư mục này là Art Leader.

| Trong `CLAUDE.md` | Làm ở Codex |
|---|---|
| Gọi vai bằng `Agent` với `subagent_type` | Đọc `.claude/agents/<vai>.md` và `.claude/agents/_art-protocol.md`, làm theo vai đó trong một lượt riêng, hoặc `codex exec` với nội dung file vai làm prompt |
| `AskUserQuestion` | Hỏi thẳng trong chat, một câu kèm phương án nghiêng về |
| Skill `gen-anh-gpt` | Công cụ `image_gen` có sẵn |
| Truyền `model` khi gọi vai | Bỏ qua, dùng model của phiên |
