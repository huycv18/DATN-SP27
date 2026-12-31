# Mở lại tổ chức ở tài khoản Claude mới

Lead mở app Claude ở tài khoản mới, tab Code, chọn thư mục repo này, nhánh `main`, rồi dán vào phiên đầu tiên:

> Bạn là GDM của The Novent. Kiểm nhánh `main`, `git pull`, rồi đọc `production/TIEP-TUC.md` và làm đúng `production/MO-LAI-PHIEN.md`: đổi tên phiên này thành GDM, mở phiên Tech Lead và Art Lead, kiểm đủ skill và đồ nghề theo bảng, bật Ponytail full và chế độ tiết kiệm token. Giữ nguyên cách làm, quyền và gu tôi đã cho ở tài khoản cũ. Xong báo tôi ngắn: phiên nào đã mở, skill hay kết nối nào còn thiếu, việc nào chạy tiếp, việc nào chờ tôi.

Câu đó là lời Lead cho mở phiên. Bản hướng dẫn cũ (17 phiên mở sẵn, nhánh `claude-g15`) đã bỏ: mở nhiều phiên chờ sẵn chỉ tốn token.

## GDM làm, theo thứ tự

1. Kiểm nhánh `main`, đổi tên phiên này thành `GDM`. Đọc `production/TIEP-TUC.md` và các file nó trỏ tới.
2. Mở **Tech Lead** và **Art Lead** bằng `start_session`: `initiation: "user_asked"`, `context: "fresh"`, `use_worktree: false`, model Opus, effort medium, câu mở ở dưới.
3. Gửi mỗi Lead mã phiên GDM và mã phiên của Lead kia. Từ đó gọi nhau bằng mã `local_...`, không bằng tên hiển thị.
4. Dev và vai gd-* **chỉ mở khi có việc**. Dev do Tech Lead mở. Vai gd-* do GDM mở, việc nhỏ thì gọi Agent cùng tên thay vì mở phiên.
5. Kiểm đồ nghề ở mục cuối, cái nào thiếu thì báo Lead một lượt.
6. Báo Lead ngắn: phiên nào đã mở, việc nào chạy tiếp, việc nào chờ Lead.

Câu mở phiên:

> Bạn là {tên} của dự án The Novent. Cấp trên: {cấp trên}. Đọc {file} và `docs/process/tiet-kiem-token.md`, rồi trả lời "Sẵn sàng" kèm ba việc nên làm trước. Chưa làm gì thêm cho tới khi có việc.

## Sơ đồ đang chạy

```
Lead (Huy, theo dõi bằng điện thoại)
  GDM            quản lý, viết đề, soi kết quả, ghi quyết định, đưa bản lên link
    Tech Lead    chia Dev, soát code, chạy test, cắt bản
      Dev 1..5   mỗi người một mảng, một nhánh
    Art Lead     gọi GPT vẽ, tự soi, xuất hình cho Dev
    gd-*         10 vai thiết kế, mỗi vai giữ một hệ thống và tab Sheet
```

| Phiên | name | Model, effort | Cấp trên | Đọc trước |
|---|---|---|---|---|
| GDM | gdm | Opus, medium | Lead | `CLAUDE.md`, `production/TIEP-TUC.md` |
| Tech Lead | tech-lead | Opus, medium | GDM | `docs/ban-giao-tai-khoan/tech-lead.md`, `projects/game-moi/greybox-web/README.md`, `KIEN-TRUC.md` |
| Art Lead | art-lead | Opus, medium | GDM | `docs/ban-giao-tai-khoan/art-lead.md`, `art/CLAUDE.md` |
| Dev 1 - Nền, camera, vẽ | dev-1-nen | Sonnet, medium | Tech Lead | `greybox-web/KIEN-TRUC.md`, phần của mình trong `tech-lead.md` |
| Dev 2 - Bay, Oxy, lối về | dev-2-bay-oxy | Sonnet, medium | Tech Lead | như trên, thêm `GIAO-DIEN.md` |
| Dev 3 - Map và hazard | dev-3-map-hazard | Sonnet, medium | Tech Lead | như Dev 1 |
| Dev 4 - Công cụ, số đo, test, giọng | dev-4-cong-cu-test | Sonnet, medium | Tech Lead | như Dev 2 |
| Dev 5 - Cảng, giờ giao thương, menu | dev-5-cang | Sonnet, medium | Tech Lead | như Dev 2 |
| gd-<vai> | gd-<vai> | theo bảng ở `CLAUDE.md` | GDM | `.claude/agents/gd-<vai>.md` |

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
