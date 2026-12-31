# Nguồn và các chỗ đã chỉnh

Skill dựng ngày 23/11/2026 theo lời Huy: "tổng hợp, tinh chỉnh và tạo ahy-ux-ui-game". Bản 1.0.0.

| Phần | Nguồn | Commit | Giấy phép |
|---|---|---|---|
| Ý và quy trình của `references/1-brief-va-anchor.md`, `4-wireframe.md`, `5-mockup-va-so-anh.md`, một phần `6-so-nen-tang-pc.md`, `9-review.md`; `templates/wireframe-kit.svg`, `scripts/validate_wireframe.py` | github.com/SillyToolValley/game-ux-ui-skill, skill `game-ux-ui-design` | b13b9cb70b1b5a906c0eec6cd7054e2df4a1337b | MIT (`licenses/MIT-SillyToolValley-game-ux-ui-skill.txt`) |
| Ý và quy trình của `references/6-so-nen-tang-pc.md`, `7-input-va-rebind.md` | github.com/gamedev-skills/awesome-gamedev-agent-skills, skill `game-ui-ux`, `input-systems` | c6ca6c41c839b68319ffc08430b99ab768debc32 | Apache-2.0 (`licenses/Apache-2.0-gamedev-skills-awesome-gamedev-agent-skills.txt`, `licenses/NOTICE-gamedev-skills.txt`) |
| Ý và quy trình của `references/2-luong-man-hinh.md`, `3-spec-man-va-hud.md`, `8-accessibility.md`, `9-review.md`; `templates/spec-man.md`, `templates/hud.md` | github.com/Donchitos/Claude-Code-Game-Studios, skill `ux-design`, `ux-review` và các template UX | abc0de79d6ceb0b5d7aa693945849b3937afbe6a | MIT (`licenses/MIT-Donchitos-Claude-Code-Game-Studios.txt`) |
| `SKILL.md`, `scripts/tu_kiem.py`, `templates/anatomy.md`, `templates/chu-thich-wireframe.md` | Viết riêng cho studio | | |

Phần lấy từ bộ Apache-2.0 là bản đã sửa (viết lại bằng tiếng Việt, đổi code Godot sang Unity), không phải nguyên văn. File NOTICE của bộ gốc đi kèm theo điều 4 của giấy phép.

## Không lấy

| Nguồn | Lý do |
|---|---|
| CLI `ui-ref` của SillyToolValley (`anchor add`, `shot`, `compare`, `audit`) và `references/ui-ref-cli.md`, `spec-pipeline.md` | Phải cài gói Python riêng. Vòng anchor làm tay vẫn đủ: một ảnh, một thư mục, file ANATOMY; so ảnh qua Browser pane |
| `build_docx.py`, `build_pdf.py`, `design-pdf.css` của SillyToolValley | Studio bàn giao bằng file Markdown trong repo và Google Docs, Sheet; không cần xuất DOCX hay PDF |
| `art-concept-imagegen.md` của SillyToolValley | Đã có `gen-anh-gpt` qua subagent `art-bridge` |
| `team-ui` và khung CCGS của Donchitos (config, automation mode, workflow mode, director gate, agent ux-designer, ui-programmer, accessibility-specialist) | Trùng kiến trúc Ahy Studio: CPO giao việc, art-ux làm, qa chấm, unity nhận bàn giao |
| Code Godot, Roblox của gamedev-skills | Engine của studio là Unity; mockup là HTML |

## Đã chỉnh so với bản gốc

1. Viết lại bằng tiếng Việt, rút gọn, gộp 5 skill thành một skill 9 mục. Thuật ngữ game giữ tiếng Anh. Bỏ gạch dài ở mọi file `.md` và `.svg`.
2. Đặt nền tảng mục tiêu là PC: khung wireframe 1920x1080, bảng độ phân giải phải quét gồm cả ultrawide và Steam Deck, parity chuột phím và tay cầm.
3. Thêm luật chung của studio: số chỉ đọc từ `so-hien-hanh.md`, đề xuất chưa chốt không lan sang Unity, Huy duyệt phong cách bằng trang so sánh, nhãn bằng chứng cho mọi khẳng định, kết luận CHƯA ĐÁNH GIÁ khi không so được gì.
4. Đầu ra gom về `projects/<slug>/ux/` (anchor, luồng, spec, wireframe, mockup, review). Kết luận review theo mẫu báo cáo của studio.
5. Thêm 5 trạng thái màn và 3 câu hỏi mỗi màn từ playbook art-ux của studio.
6. `validate_wireframe.py` giữ mã gốc, đổi cách gọi thành `python -X utf8 -I` và sửa một dòng ở `text_px`: chữ tiếng Việt dựng sẵn (U+1E00-1EFF) tính rộng như Latin, bản gốc tính như CJK nên báo tràn sai. `wireframe-kit.svg` đổi nhãn mẫu tiếng Hàn sang tiếng Việt. Đã rà: chỉ dùng thư viện chuẩn (`re`, `sys`, `xml.dom.minidom`), chỉ đọc file SVG được truyền vào, không ghi file, không gọi mạng hay tiến trình con.

## Cập nhật khi bản gốc ra bản mới

1. Tải bản mới vào scratchpad. Rà import và lời gọi hệ thống trong script trước khi chạy.
2. `validate_wireframe.py` và `wireframe-kit.svg` thì chép đè, rồi bỏ gạch dài trong file SVG. Các file `references/1-9` thì đọc diff của bản gốc rồi sửa tay, không chép đè.
3. Chạy `python -X utf8 -I scripts/tu_kiem.py`, phải in `OK`.
4. Cập nhật commit ở bảng trên.
