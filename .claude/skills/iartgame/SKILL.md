---
name: iartgame
description: iArtGame - dựng phòng Art cho game. Art Leader chia việc cho 8 vai (concept, 2d, 3d, ui, motion, marketing, tech, critic), quy trình 9 bước từ brief tới bàn giao Dev, rubric 5 tiêu chí, vòng học từ lỗi, tri thức art và cổng kiểm asset Python. Chép khung vào thư mục đang mở, hỏi tên PO, cấu hình, commit. Chạy trên Claude Code và Codex. Dùng khi gõ /iartgame, /iartstudio, hoặc muốn "dựng phòng Art", "setup team art", "Art Leader".
---

# iArtGame: dựng phòng Art

Bộ khung ở `assets/template/`: `CLAUDE.md` của Art Leader, 8 agent và giao thức chung, tri thức `docs/knowledge/`, rubric và vòng học `docs/nang-luc.md`, bài học, mẫu brief, style guide, `gate.json`, cổng kiểm `tools/asset_gate.py` kèm test, DECISIONS và review log rỗng.

```
PO (người dùng)   - giao việc, duyệt style trên trang so sánh
  Art Leader      - phiên chính mở ở thư mục phòng; chia việc, ghép, giữ chất lượng
    8 vai         - subagent trong .claude/agents/ (concept, critic dùng opus; còn lại sonnet)
```

Khác istudio: không có phiên vai riêng. Vai là subagent, Art Leader gọi bằng `Agent` với `subagent_type` là tên vai.

## Bước 0 - Kiểm

`grep -l "Phòng Art (phiên chính là Art Leader)" CLAUDE.md` trong thư mục làm việc.
- Có: phòng đã dựng. Chỉ làm bước 3 khi `grep -rl '{{[A-Z_]*}}' CLAUDE.md production` còn kết quả, rồi sang bước 4.
- Không, nhưng có `CLAUDE.md` khác: dừng, báo người dùng, không ghi đè; hỏi có dựng vào thư mục con `art/` không.

## Bước 1 - Chép khung (pha 1)

```bash
bash "$(git rev-parse --show-toplevel)"/.claude/skills/iartgame/scripts/setup.sh "<cwd>"
```
Windows chạy trong Git Bash. Chép khoảng 30 file, giữ nguyên `{{...}}`, không ghi đè file có sẵn, `git init` nếu chưa có repo, không commit.

## Bước 2 - Hỏi người dùng (một lượt)

Tên phòng lấy theo tên thư mục hiện tại, không hỏi. Một lần `AskUserQuestion`, 3 câu, phương án nghiêng về đặt đầu:
1. **Tên PO:** tên đã biết từ CLAUDE.md toàn cục hoặc memory; không có thì người dùng gõ.
2. **Cổng kiểm:** "Dựng venv `tools/.venv` (pip cài Pillow và numpy) cho cổng kiểm asset không?" `Có (Đề xuất)` / `Để sau`.
3. **Art Leader:** `Mở phiên Art Leader ngay (Đề xuất)` / `Để tôi tự mở`.

## Bước 3 - Cấu hình (pha 2), venv, commit

```bash
bash "$(git rev-parse --show-toplevel)"/.claude/skills/iartgame/scripts/setup.sh "<cwd>" "<tên thư mục>" "<Tên PO>"
```
Không còn dòng "CHÚ Ý: còn chỗ giữ chỗ".

Chọn dựng venv thì chạy, rồi test cổng kiểm phải ra 0 lỗi:
```bash
python -m venv tools/.venv
tools/.venv/Scripts/python -m pip install pillow numpy      # macOS, Linux: tools/.venv/bin/python
tools/.venv/Scripts/python -I tools/test_asset_gate.py
```
Không có Python 3: bỏ qua, ghi lại để báo ở bước 5. Phòng vẫn chạy, chỉ các vai chưa tự kiểm asset bằng máy được.

Rồi `git add -A && git commit -m "Dựng phòng Art"` theo luật commit của người dùng (tên tác giả, có hay không dòng Co-Authored-By). Không push.

## Bước 4 - Mở phiên Art Leader

Agent và `CLAUDE.md` vừa chép chỉ nạp ở phiên mở mới trong thư mục phòng, nên phiên đang chạy không dùng được 8 vai.

Người dùng chọn mở ngay: gọi `mcp__ccd_session__start_session` (nạp bằng `ToolSearch` nếu đang ở dạng deferred) với `initiation: "user_asked"`, `title: "Art Leader"`, `name: "art-leader"`, `context: "fresh"`, `use_worktree: false`, `prompt`: "Đọc CLAUDE.md. Trình diện một dòng là Art Leader của phòng, nêu 8 vai đã nạp, rồi chờ việc." Phiên đang làm việc ở thư mục khác thì truyền thêm `cwd` là thư mục phòng.

Bị từ chối, hoặc không có công cụ: báo người dùng mở phiên mới ở thư mục phòng. Kiểm vai đã nạp bằng cách gọi `Agent` với `subagent_type: "art-critic"`, `model: "opus"`, hỏi một câu.

## Bước 5 - Báo PO

Ngắn: thư mục phòng, số file đã chép, venv và kết quả test cổng kiểm (hoặc lý do bỏ qua), commit, phiên Art Leader đã mở hay người dùng tự mở. Có game cần art thì gửi brief cho Art Leader; mẫu ở `templates/brief.md`.

## Chạy trên Codex (GPT)

Cài: giải nén thư mục `iartgame/` vào `~/.codex/skills/` (Windows: `%USERPROFILE%\.codex\skills\`). Bước 0-3 và 5 giữ nguyên; `setup.sh` chạy bằng Git Bash. Khung có sẵn `AGENTS.md` trỏ Codex sang `CLAUDE.md`.

| Ở Claude Code | Ở Codex |
|---|---|
| `AskUserQuestion` | Hỏi thẳng trong chat, một câu kèm phương án nghiêng về |
| Bước 4, mở phiên Art Leader bằng `start_session` | Báo người dùng mở phiên Codex mới trong thư mục phòng |
| Gọi vai bằng `Agent` với `subagent_type` | Đọc `.claude/agents/<vai>.md` và `_art-protocol.md` rồi làm theo vai đó, hoặc `codex exec` với nội dung file vai làm prompt |
| Skill `gen-anh-gpt` | Công cụ `image_gen` có sẵn của Codex |

ChatGPT web (Project hoặc GPT tùy chỉnh) không chạy được `setup.sh`: tải lên `SKILL.md` và các file trong `assets/template/` làm tài liệu tham khảo, dùng như bộ luật và mẫu.

## Bảo trì bộ khung

Nguồn chuẩn là phòng Art gốc (`D:\iArtGame`); bản đóng gói nằm ở `skills/iartgame/` của repo studio gốc. Phòng gốc đổi luật chung (agent, tri thức, rubric, cổng kiểm) thì chạy ở repo studio gốc:

```bash
python -I skills/iartgame/scripts/dong-khung.py [thư-mục-nguồn]
```

Script chép đúng 11 mục trong bảng `MAP`, thay tên PO bằng `{{PO_NAME}}` và tên phòng bằng `{{STUDIO_NAME}}`, bỏ tên game nội bộ. Còn rò rỉ (tên người, tên game, đường dẫn máy, mã task) thì dừng và không ghi gì. `production/` và `projects/` của khung viết tay, script không đụng. Xong thì chép lại cả thư mục vào `~/.claude/skills/iartgame/`.
