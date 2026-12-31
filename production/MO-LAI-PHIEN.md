# Mở lại tổ chức ở tài khoản Claude mới

Lead mở app Claude ở tài khoản mới, tab Code, chọn thư mục repo này, nhánh `main`, rồi dán ba câu, mỗi câu vào đúng phiên của nó. Chờ phiên trước báo xong mới dán câu sau.

**Câu 1, dán vào phiên đầu tiên:**

> Bạn là GDM của The Novent. Kiểm nhánh `main`, `git pull`, rồi đọc `production/TIEP-TUC.md` và làm đúng `production/MO-LAI-PHIEN.md`: đổi tên phiên này thành GDM, mở đủ các phiên của nhóm GDM trong cây tổ chức gồm Tech Lead, Art Lead, chín vai gd-*, Dev 6 và GPT, kiểm đủ skill và đồ nghề theo bảng, bật Ponytail full và chế độ tiết kiệm token. Giữ nguyên cách làm, quyền và gu tôi đã cho ở tài khoản cũ. Xong báo tôi ngắn: phiên nào đã mở, skill hay kết nối nào còn thiếu, việc nào chờ tôi.

**Câu 2, dán vào phiên Tech Lead:**

> Mở đủ năm phiên Dev 1 tới Dev 5 theo cây tổ chức trong `production/MO-LAI-PHIEN.md`, mỗi phiên trả lời Sẵn sàng rồi chờ. Xong báo tôi.

**Câu 3, dán vào phiên Art Lead:**

> Mở đủ tám phiên Art theo cây tổ chức trong `production/MO-LAI-PHIEN.md`, mỗi phiên trả lời Sẵn sàng rồi chờ. Xong báo tôi.

Vì sao ba câu: phiên con chỉ nằm dưới phiên đã mở nó, và app không cho mở phiên khi lệnh đến từ một phiên khác, nên Tech Lead và Art Lead cần nghe thẳng Lead. Ba câu trên là lời Lead cho mở phiên.

## Cây tổ chức

Lead chốt 2026-12-31, kèm ảnh thanh bên của tài khoản cũ: "chuẩn bị bàn giao và tôi muốn có cấu hình tổ chức như vậy". 27 phiên, đúng tên, đúng cấp.

```
GDM
  gd-story, gd-world, gd-ux, gd-tech, gd-quan, gd-character, gd-combat, gd-qa, gd-economy
Tech Lead
  Dev 1, Dev 4, Dev 2, Dev 3, Dev 5
Art Lead
  tám phiên Art
Dev 6
GPT
```

| Tên phiên (title) | name | Ai mở | Model | Đọc khi nhận việc |
|---|---|---|---|---|
| GDM | gdm | Lead | Opus | `CLAUDE.md`, `production/TIEP-TUC.md` |
| gd-story | gd-story | GDM | Sonnet | `.claude/agents/gd-story.md` |
| gd-world | gd-world | GDM | Sonnet | `.claude/agents/gd-world.md` |
| gd-ux | gd-ux | GDM | Sonnet | `.claude/agents/gd-ux.md` |
| gd-tech | gd-tech | GDM | Sonnet | `.claude/agents/gd-tech.md` |
| gd-quan | gd-quan | GDM | Sonnet | `.claude/agents/gd-quan.md` |
| gd-character | gd-character | GDM | Sonnet | `.claude/agents/gd-character.md` |
| gd-combat | gd-combat | GDM | Sonnet | `.claude/agents/gd-combat.md` |
| gd-qa | gd-qa | GDM | Sonnet | `.claude/agents/gd-qa.md` |
| gd-economy | gd-economy | GDM | Sonnet | `.claude/agents/gd-economy.md` |
| Tech Lead | tech-lead | GDM, rồi tách ra cấp ngoài | Opus | `docs/ban-giao-tai-khoan/tech-lead.md`, `projects/game-moi/greybox-web/README.md`, `KIEN-TRUC.md` |
| Dev 1 - Nền, camera, vẽ (greybox) | dev-1-nen | Tech Lead | Sonnet | `projects/game-moi/greybox-web/KIEN-TRUC.md` |
| Dev 2 - Bay, Oxy, lối về (greybox) | dev-2-bay-oxy | Tech Lead | Sonnet | như Dev 1, thêm `GIAO-DIEN.md` |
| Dev 3 - Map và hazard (greybox) | dev-3-map-hazard | Tech Lead | Sonnet | như Dev 1 |
| Dev 4 - Công cụ, số đo, test (greybox) | dev-4-cong-cu-test | Tech Lead | Sonnet | như Dev 2 |
| Dev 5 - Cảng, giờ giao thương (greybox) | dev-5-cang | Tech Lead | Sonnet | như Dev 2 |
| Art Lead | art-lead | GDM, rồi tách ra cấp ngoài | Opus | `docs/ban-giao-tai-khoan/art-lead.md`, `art/CLAUDE.md` |
| Art - 6 trang bị, bóng đen (ART-01) | art-trang-bi | Art Lead | Sonnet | `art/projects/the-novent/brief-art-01-trang-bi.md` |
| Art - Scrapmaw phác (ART-02) | art-scrapmaw | Art Lead | Sonnet | `art/projects/the-novent/brief-art-02-scrapmaw.md` |
| Art - Kit bãi vỡ, lớp sâu (ART-03) | art-bai-vo | Art Lead | Sonnet | `art/projects/the-novent/brief-art-34-lam-thu-map-nen.md` |
| Art - Việt đồ trạm và EVA (ART-18, 20) | art-viet | Art Lead | Sonnet | `art/C/15-style-citizen-sleeper/style-chung.md` |
| Art - Cảnh thử style (ART-15) | art-canh-mau | Art Lead | Sonnet | `art/projects/the-novent/style-nhan-vat.md` |
| Art - Niamh EVA và chân dung (ART-19) | art-niamh-eva | Art Lead | Sonnet | `art/projects/the-novent/brief-art-24-niamh-eva-dung.md` |
| Art - Niamh hoàn thiện (ART-16) | art-niamh | Art Lead | Sonnet | `art/C/15-style-citizen-sleeper/style-chung.md` |
| Art - Poster The Novent 40x60 (ART-30) | art-poster | Art Lead | Sonnet | `art/projects/the-novent/brief-art-30-poster.md` |
| Dev 6 - Gói nhẹ, mở nhanh (GD-135) | dev-6-goi | GDM, rồi tách ra cấp ngoài | Sonnet | như Dev 1, cấp trên là Tech Lead |
| GPT | gpt | GDM, rồi tách ra cấp ngoài | Sonnet | `.claude/skills/gpt-bridge/SKILL.md`, chỉ dùng khi được giao gen ảnh |

`gd-items` không có phiên: việc vật phẩm thì GDM gọi Agent `gd-items`. Mã ART và GD trong tên là việc cũ đã xong, giữ tên cho giống, không phải việc phải làm.

## Cách mở, theo thứ tự

1. GDM: kiểm nhánh `main`, đổi tên phiên thành `GDM`, đọc `production/TIEP-TUC.md`.
2. Mở bằng `start_session`: `initiation: "user_asked"`, `context: "fresh"`, `use_worktree: false`, `effort: "medium"`, `title`, `name`, `model` theo bảng. Mỗi lần tối đa 4 phiên, chờ cả 4 trả lời rồi mở tiếp: máy 16 GB RAM.
3. GDM mở Tech Lead và Art Lead trước. Hai phiên này đọc bàn giao của mình rồi báo ba việc nên làm. Sau đó tới chín vai gd-*, Dev 6, GPT.
4. GDM gọi `detach_session` cho Tech Lead, Art Lead, Dev 6, GPT để ra cấp ngoài như cây trên. **Không tách chín vai gd**. Tách xong thì app không tự báo khi bốn phiên đó làm xong, nên họ phải nhắn GDM bằng mã phiên.
5. GDM gửi Tech Lead và Art Lead: mã phiên GDM, mã phiên của nhau, mã Dev 6 và GPT. Từ đó gọi nhau bằng mã `local_...`, không bằng tên. Rồi nhắc Lead dán câu 2 và câu 3.
6. App từ chối mở phiên nào thì ghi lại và báo Lead, không thử cách khác.
7. Kiểm lại bằng `list_sessions`: đủ 27, đúng tên. Kiểm đồ nghề ở mục dưới, thiếu gì báo một lượt.

Câu mở cho phiên con (gd-*, Dev, Art, GPT):

> Bạn là {tên phiên} của dự án The Novent. Cấp trên: {cấp trên}, mã phiên {mã}. Khi có việc mới đọc: {đọc khi nhận việc} và `docs/process/tiet-kiem-token.md`. Giờ chỉ trả lời "Sẵn sàng" rồi chờ, không đọc file, không làm gì khác.

Phiên chờ không tốn thêm token, chỉ tốn lúc mở và lúc nhận việc. Luật chạy vẫn giữ: tối đa 2 Dev Claude cùng lúc.

## Đồ nghề cần nối lại

| Thứ | Ở đâu | Sang tài khoản mới |
|---|---|---|
| Skill của phòng | `.claude/skills/`, danh sách ở `README.md` trong đó | Có sẵn theo repo, bảng kiểm ở mục dưới |
| Vai agent | `.claude/agents/` | Có sẵn theo repo |
| Ponytail | Plugin cài trên máy, nguồn github.com/dietrichgebert/ponytail | Cùng máy thì thường còn. Mất thì cài lại plugin, gõ `/ponytail full` |
| Codex (GPT vẽ và code) | App Codex trên máy, đăng nhập ChatGPT riêng | Không phụ thuộc tài khoản Claude. Kiểm: `bash .claude/skills/gpt-bridge/scripts/find-codex.sh --check` |
| Gemini | Antigravity CLI trên máy | Không phụ thuộc tài khoản Claude. Kiểm: `agy login --status` |
| GitHub | Git trên máy | Không phụ thuộc tài khoản Claude |
| Google Sheets, Drive, Figma | Connector của tài khoản Claude | **Lead nối lại** trong phần Connectors. GDD Sheet cần Google Sheets |
| Claude in Chrome | Tiện ích trình duyệt | Lead đăng nhập lại bằng tài khoản mới |
| Remote Control | Cài đặt app Claude | Lead bật lại để theo dõi bằng điện thoại |
| Link Claude của game (Artifact) | Thuộc tài khoản cũ | Không cập nhật được từ tài khoản mới. Dùng trang GitHub làm link chính, cần thì tạo Artifact mới |

Quyền chạy lệnh, hộp xin phép và chế độ tự động là do Lead đặt ở app, phiên không tự đổi.

## Kiểm đủ skill

Đếm trong mọi phiên cũ của dự án, tổ chức đã thật sự dùng những skill này. Thiếu cái nào thì báo Lead ngay lúc mở.

| Skill | Dùng để | Nằm ở | Ai dùng |
|---|---|---|---|
| `gpt-bridge` | Gọi GPT vẽ, sửa ảnh, hỏi góp ý qua Codex | Repo | Art Lead, GDM |
| `vietnamese-hmr` | Viết và soát tiếng Việt, tiếng Anh | Repo | Mọi phiên |
| `gdd-review`, `gdd-sheet-sync` | Soát GDD, dán và đối chiếu Google Sheet | Repo | gd-qa, vai giữ tab |
| `iartgame`, `tach-nen-icon` | Khung phòng Art, tách nền | Repo | Art Lead |
| `gd-department`, `kickoff-game`, `gdd-v1`, `gdd-v05`, `playtest`, `retro`, `level-forge` | Vận hành phòng, `gdd-v05` và `level-forge` không dùng cho game này | Repo | GDM |
| `ahy-ux-ui-game` | UX, UI game PC | Repo, thêm 2026-12-31 | gd-ux, Art Lead |
| `istudio` | Bộ máy studio, Lead chọn không dựng, giữ để tra | `~/.claude/skills` trên máy, chép 2026-12-31 | GDM |
| `ponytail` | Làm gọn code, đang bật mức full | Plugin trên máy `~/.claude/plugins` | Mọi phiên code |
| `computer-use`, điều khiển trình duyệt | Thao tác app và web trên máy | Có sẵn của app Claude | GDM, khi Lead cho |

Các plugin khác của tài khoản cũ (Unity, Meshy, Spine, Figma và những cái chưa dùng) cất đủ ở `~/claude-skill-du-phong/` trên máy, mỗi thư mục một plugin. Cần cái nào thì cài lại plugin ở tài khoản mới, hoặc chép thư mục `skills/<tên>` của nó vào `~/.claude/skills/`. Không chép hết vào vì mỗi skill đều tốn token mỗi phiên. Không đưa thư mục này lên repo công khai.


## Chỉ có trên máy này, không có trên GitHub

- Tranh gốc của artist và hình làm từ tranh đó: danh sách ở `art/.gitignore`. Đổi máy thì chép tay `art/C/05-nhan-vat/`, `art/C/06-moi-truong/art-29/`, `art/C/12-poster/`.
- File cảnh PhotoCraft trong `file-craft/` (1,7 GB) và ảnh thô ở `art/C/20-boi-canh/` (2,2 GB). Đổi máy thì chép tay.
- `C:/Users/AHy/the-novent-luu-tru/`: gói bản 162 và 163 để so bản sau, nhạc gốc The Great Sea, tiếng, mẫu giọng, video đã duyệt (`tech-lead/DANH-SACH.md`), đề GPT và ảnh tham chiếu (`art/`). Khoảng 1,4 GB. Đổi máy thì chép tay.
- `C:/Users/AHy/claude-skill-du-phong/`: plugin của tài khoản cũ.
- Mọi nhánh của bản 162 và 163 đã ghép vào `main`. Còn `gd207-mo-dau` (khung phim cũ, bỏ được) và `luu/main-cu-2026-12-24` (bản lưu cũ, chỉ xóa khi Lead nói).
- Khóa ElevenLabs nếu có là do Lead tự đặt trên máy, không nằm trong repo.
