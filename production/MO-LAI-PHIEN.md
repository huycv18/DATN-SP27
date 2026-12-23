# Mở lại toàn bộ phiên

Dùng khi mở dự án ở tài khoản mới. Lead dán prompt này vào phiên đầu tiên, mở ở thư mục repo, nhánh `claude-g15`:

> Bạn là GDM của The Novent. Đọc `production/TIEP-TUC.md` rồi làm theo `production/MO-LAI-PHIEN.md`: mở lại toàn bộ phiên trong bảng ngay, mỗi phiên chờ lệnh, chưa làm việc gì. Xong báo tôi danh sách phiên và 3 việc nên làm trước.

## GDM làm

1. Kiểm nhánh là `claude-g15`. Đổi tên phiên này thành `GDM`.
2. Lead đã bảo mở, nên gọi `start_session` cho từng dòng ở bảng: `initiation: "user_asked"`, `context: "fresh"`, `use_worktree: false`, `title` và `name` theo bảng. Phiên con dùng model Sonnet, Tech Lead và Art Lead để trống model. Mở theo thứ tự: hai Lead, rồi Dev, Art, gd.
3. Câu lệnh mở phiên cho mọi dòng, thay phần trong ngoặc nhọn:

   > Bạn là {tên phiên} của dự án The Novent. Cấp trên: {cấp trên}. Khi có việc mới đọc: {đọc khi nhận việc}. Giờ chỉ trả lời "Sẵn sàng" rồi chờ, không đọc file, không làm gì khác. Luật chung: `production/DECISIONS.md` mục "Làm việc gọn để tiết kiệm token".

4. Mở đủ rồi thì gửi Tech Lead và Art Lead mỗi bên một tin, kèm mã phiên của các phiên con thuộc họ và mã phiên GDM.
5. Có công cụ thanh bên thì xếp ba nhóm: GDM, Tech Lead, Art Lead.
6. Phiên nào bị app từ chối mở thì ghi lại và báo Lead, không thử cách khác.
7. Mở xong vẫn giữ luật: tối đa 2 phiên con chạy cùng lúc.

## Bảng phiên

| Tên phiên | name | Cấp trên | Đọc khi nhận việc |
|---|---|---|---|
| Tech Lead | tech-lead | Lead, GDM | `projects/game-moi/greybox-web/README.md`, `KIEN-TRUC.md`, `GIAO-DIEN.md` |
| Art Lead | art-lead | Lead | `art/CLAUDE.md`, `art/production/tinh-hinh-du-an.md`, `art/production/BACKLOG.md` |
| Dev 1 - Nền, camera, vẽ (greybox) | dev-1-nen | Tech Lead | `projects/game-moi/greybox-web/KIEN-TRUC.md` |
| Dev 2 - Bay, Oxy, lối về (greybox) | dev-2-bay-oxy | Tech Lead | như Dev 1, thêm `GIAO-DIEN.md` |
| Dev 3 - Map và hazard (greybox) | dev-3-map-hazard | Tech Lead | như Dev 1 |
| Dev 4 - Công cụ, số đo, test (greybox) | dev-4-cong-cu-test | Tech Lead | như Dev 1, thêm `GIAO-DIEN.md` |
| Dev 5 - Cảng, giờ giao thương (greybox) | dev-5-cang | Tech Lead | như Dev 1, thêm `GIAO-DIEN.md` |
| GPT | gpt | Tech Lead, Art Lead | Chỉ dùng khi Lead bảo gen ảnh |
| Art - Việt | art-viet | Art Lead | `art/C/15-style-citizen-sleeper/style-chung.md`, theo cặp mới 2026-12-24 |
| Art - Cảnh thử style | art-canh-mau | Art Lead | `art/projects/the-novent/style-nhan-vat.md` |
| Art - Kit bãi vỡ, lớp sâu | art-bai-vo | Art Lead | `art/projects/the-novent/brief-art-34-lam-thu-map-nen.md`, đang dở |
| Art - Trang bị | art-trang-bi | Art Lead | `art/projects/the-novent/brief-art-01-trang-bi.md` |
| Art - Niamh | art-niamh | Art Lead | `art/C/15-style-citizen-sleeper/style-chung.md`, theo cặp mới 2026-12-24 |
| Art - Niamh EVA và chân dung | art-niamh-eva | Art Lead | `art/projects/the-novent/brief-art-24-niamh-eva-dung.md` |
| Art - Poster | art-poster | Art Lead | `art/projects/the-novent/brief-art-30-poster.md`, chờ duyệt khung thử map |
| Art - Scrapmaw | art-scrapmaw | Art Lead | `art/projects/the-novent/brief-art-02-scrapmaw.md` |
| gd-qa | gd-qa | GDM | `.claude/agents/gd-qa.md` |
| gd-ux | gd-ux | GDM | `.claude/agents/gd-ux.md` |
| gd-story | gd-story | GDM | `.claude/agents/gd-story.md` |
| gd-world | gd-world | GDM | `.claude/agents/gd-world.md` |
| gd-tech | gd-tech | GDM | `.claude/agents/gd-tech.md` |

gd-character, gd-combat, gd-items, gd-quan, gd-economy đã lưu trữ, chỉ mở khi có việc.

## Lead tự làm ở tài khoản mới
- Nối lại Google Sheets, Figma và các kết nối khác. PhotoCraft, VectorCraft, FigCraft cài trên máy nên thường vẫn dùng được, thử một lần cho chắc.
- Artifact cũ thuộc tài khoản cũ. Tech Lead đăng bản mới theo `greybox-web/README.md` và gửi link mới.

## Chỉ có trên máy này, không có trên GitHub
Tranh gốc của artist và hình làm từ tranh đó (danh sách ở `art/.gitignore`). Đổi máy thì phải chép tay thư mục `art/C/05-nhan-vat/`, `art/C/06-moi-truong/art-29/`, `art/C/12-poster/`.
