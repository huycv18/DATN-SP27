# Nguồn và các chỗ đã chỉnh

Skill gộp riêng cho Huy, dựng ngày 23/11/2026. Ba skill gốc đã chuyển sang `~/.claude/skills-backup/2026-11-23-truoc-gop/`.

| Phần | Nguồn | Bản | Giấy phép |
|---|---|---|---|
| `references/viet/`, `scripts/scan.py`, `check_facts.py`, `patterns.py`, `slides.py` | github.com/anhnx000/viet-nhu-nguoi, commit bb39606 | 2.13.0 | MIT (`licenses/viet-nhu-nguoi-MIT.txt`) |
| `references/tech/`, `scripts/validate_copy.py`, `rules_tech.py`, `check_font_coverage.py`, `assets/` | github.com/trussary/vietnamese-language-skill, commit 9ab8443, skill `vietnamese-tech-writing` | 1.0.0 | MIT |
| `references/en/humanizer.md` | humanizer của Siqi Chen, đã cài sẵn trên máy | 4.0.0 | MIT |
| `SKILL.md`, `references/huy.md`, `scripts/kiem_skill.py` | Viết riêng cho Huy | 1.0.0 | |

## Đã chỉnh so với bản gốc

1. `SKILL.md` viết mới: luật cứng của Huy, bảng nhận loại văn bản (A văn đứng tên Huy, B tài liệu sản phẩm, C tiếng Anh, D chỉ soi), bảng chế độ, bảng lệnh kiểm, cách trả kết quả.
2. `references/tech/quy-trinh.md` là phần thân `SKILL.md` gốc của vietnamese-tech-writing. Link `references/` đổi thành link cùng thư mục. Đã thêm luật 9-11 của Huy, luật 3 cho commit tiếng Việt.
3. Gạch dài đổi thành "-" trong các reference tech không bị parse. Giữ nguyên trong `glossary.md`, `banned-phrases.md`, `register-matrix.md` vì `validate_copy.py` dùng "—" làm dấu ô trống.
4. `scripts/rules_tech.py`: thêm `HUY001` (bắt gạch dài mọi lần chạy), bỏ "commit" khỏi `ASCII_ONLY`.
5. `references/tech/glossary.md`: thêm 9 calque thuật ngữ game.
6. `scripts/validate_copy.py`: `REF_DIR` trỏ `references/tech`. `scripts/patterns.py`: `CATALOG` trỏ `references/viet/patterns.md`.
7. Mọi lệnh `python3 -I` đổi thành `python -X utf8 -I`.
8. `references/viet/voice.md` và `references/en/humanizer.md`: bỏ chỗ cho phép giữ gạch dài theo mẫu giọng; humanizer có ghi chú đầu file trỏ về luật cứng.
9. `references/tech/examples.md`: link CONTRIBUTING của repo gốc đổi thành tên repo.

## Cập nhật khi bản gốc ra bản mới

1. Tải bản mới, chép đè vào đúng thư mục con (`references/viet`, `references/tech`, `scripts`), không đè `SKILL.md`, `huy.md`, `kiem_skill.py`, `quy-trinh.md`.
2. Làm lại các mục 2-9 ở trên cho phần vừa chép.
3. Chạy `python -X utf8 -I scripts/kiem_skill.py`, phải ra "OK".
