# Quyết định chung phòng Art

| Ngày | Quyết định | Nguồn |
|---|---|---|
| 2026-12-02 | Dựng phòng Art The Novent bằng skill iartgame: Art Leader (phiên chính) và 8 vai subagent: concept, 2d, 3d, ui, motion, marketing, tech, critic | Nguyễn Anh Thơ |
| 2026-12-02 | Model: concept và critic dùng opus, còn lại sonnet | Khung phòng |
| 2026-12-02 | Luật nền từ `docs/knowledge/`: nút từ 44 px ở 1920x1080, sprite rời cạnh bội 4, atlas lũy thừa 2 tối đa 2048, tương phản quân dưới 3:1 là chặn | Khung phòng |
| 2026-12-02 | Cổng kiểm asset `tools/asset_gate.py` (20 kiểm, chỉ Pillow và numpy trong venv `tools/.venv`); mọi vai chạy trước khi báo xong. [GIẢ ĐỊNH] ngưỡng hiệu chỉnh khi có bộ asset đầu tiên được duyệt | Khung phòng |
| 2026-12-02 | Commit theo luật git trong `CLAUDE.md` ở gốc repo. Không `git add -A`, chỉ thêm file của việc đang làm vì nhiều phiên dùng chung thư mục. Không push khi chưa được bảo | Luật repo và khung phòng |
| 2026-12-02 | Dựng phòng trong `art/`, chỉnh khung sang PC và style The Novent. Thay đề xuất không dựng bộ 8 vai ở `ke-hoach-to-chuc.md` mục 1. Chỉ gọi vai cần cho việc | Nguyễn Anh Thơ |
| 2026-12-02 | Mỗi vai có một phiên riêng `art-<vai>` (8 phiên), thay cách chỉ dùng subagent của khung. Art Leader giao việc bằng SendMessage. Phiên vai chờ việc, không tự làm. `art-3d` vẫn không nhận việc khi Lead chưa mở lại luật 3D | Nguyễn Anh Thơ |
| 2026-12-02 | Nhân vật theo GDD: PC-1 là Nguyễn Việt, Jonas, Mei, Niamh cùng bộ, gồm cả ngoại hình và tính cách (`471e7a4` và các chỉnh sửa sau). Noor, Tariq và Jonas bản 22 tuổi chỉ lưu trữ | Nguyễn Anh Thơ |
| 2026-12-02 | Duyệt `ke-hoach-concept-art.md`, bắt đầu đợt 0. Mỗi concept có 3 phương án đen trắng, Nguyễn Anh Thơ chọn 1 rồi mới lên màu | Nguyễn Anh Thơ |
| 2026-12-02 | Tạm dừng K01 và mọi việc vẽ. Không lấy ảnh hay bản nháp cũ làm ref. Chỉ vẽ lại khi người dùng cho phép và chỉ rõ ref. Không tự xóa tranh cũ | Người dùng, nhắn ở phiên `art-concept`. Art Leader áp dụng cho mọi vai |
| 2026-12-02 | Chốt scope Concept Art đợt 1: 2 nhân vật (nam Nguyễn Việt, nữ Niamh Doyle), trạm Ember và Cinder, vũ khí (dụng cụ), vật phẩm, Driftlife, bối cảnh. Ước tính 33,7 ngày công họa sĩ. Thay scope cũ và K01. Vẫn dừng vẽ. Chi tiết, việc dang dở: `ke-hoach-concept-art.md` | Người dùng |
| 2026-12-02 | Dọn 300 ảnh cũ trong `C/` vào Thùng rác. Không khôi phục. Ảnh còn lại chỉ được làm ref khi người dùng xác nhận | Người dùng, duyệt ở phiên `art-concept` |
