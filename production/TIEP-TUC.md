# Tiếp tục công việc ở tài khoản hoặc phiên khác

Cập nhật 2026-12-31. Lead đổi tài khoản Claude, muốn tổ chức chạy y như cũ. Cách mở lại phiên: `production/MO-LAI-PHIEN.md`.

## GDM đọc theo thứ tự

1. `CLAUDE.md`: vai GDM, bảng vai, thẩm quyền.
2. `docs/knowledge/95-cach-lead-lam-viec.md`, mục 0: Lead nói chuyện thế nào, đã cho quyền gì, gu hình.
3. `docs/process/tiet-kiem-token.md`: đang bật. Có cách chia việc cho Codex và Gemini, lệnh chạy.
4. `docs/ban-giao-tai-khoan/tech-lead.md` mục 4 và `art-lead.md` mục 4: việc đang dở.
5. `projects/game-moi/DECISIONS.md`, các mục từ 2026-12-29 trở đi.
6. `projects/game-moi/greybox-web/tools/dua-len/README.md` khi sắp đưa bản lên.
7. `production/BACKLOG.md`, từ GD-162 trở đi. Nhiều dòng cũ còn ghi `doing` dù đã xong, tin DECISIONS hơn.

## Đang đứng ở đâu

| Mảng | Trạng thái | Bước tiếp |
|---|---|---|
| Bản đang chơi | 161, cây `33077b0b`. Link chính: https://huycv18.github.io/DATN-SP27/choi/ . Link Claude thuộc tài khoản cũ | - |
| Bản 162 | Bỏ neo cả game, cửa tròn, chuyển cảnh và loading ra vào trạm, hết vắt chéo chân, kim neon, bỏ vòng chân, không Driftlife trong 40 u quanh cửa. Code xong, nằm ở bốn nhánh trên máy | **Chờ Lead nhắn "Ghép đi" trong phiên Tech Lead.** Rồi Tech Lead ghép, cắt bản, GDM soi ảnh và đưa lên |
| Bản 163 | Phim mở đầu tám cảnh (Lead duyệt hình và chuyển động), ảnh phòng ngủ đông và lớp xa có tàu mẹ P3-2 (Lead duyệt) | Phim đã chạy trong game ở nhánh `gd207-phim` (1061 test đạt theo Tech Lead, tắt sau cờ), GDM soi ảnh đạt. Còn thiếu tiếng: nhạc cảnh 1 và 2, ù tai cảnh 4, lực đẩy sặc cảnh 6, gió cảnh 7. Làm bằng bộ tạo tiếng có sẵn trong game, rồi Lead xem và nghe trước khi bật |
| Thiết kế | GDD, config, strings đã đổi theo bỏ neo và GD-215, validate 0 lỗi | Dán Google Sheet các tab đã đổi, **xin Lead trước** |

## Chờ Lead trả lời

1. "Ghép đi" cho bản 162 (phiên Tech Lead mới phải hỏi lại, vì lời Lead phải nói thẳng ở phiên đó).
2. Vẽ kỹ trạm bơm Oxy (đang hình tạm), vẽ lại bốn món kiểu cũ ENV-26, 27, 29, 31.
3. Thử trên iPhone thật: bản 161 hoặc 162, phim, mức hình Cân bằng (GD-204). Nghe giọng Elonko, Trumbo, VO_EMB_15, VO_EMB_16.
4. Cho người chơi hôm 30/12 thử lại sau các sửa.
5. Wiki: đổi ảnh Scrapmaw, đăng lại wiki.
6. Ràng buộc "Bán đứt" trong `CLAUDE.md` so với lời Lead "không có bán game này đâu", chưa sửa.

## Để sau, chưa làm

Bản đồ nhỏ trong trạm, tự nhắm khi bắn (chờ người chơi thấy khó), kéo tàu trôi, GD-089, co-op boss, giọng NOI_*, GD-117, gd-economy chạy lại `xuat-map-sim` sau GD-215, hai mốc sim LOCKED chưa đạt (GD-179, GD-183). Nhánh `luu/main-cu-2026-12-24` chỉ xóa khi Lead nói.

## Nhịp một việc, làm y như cũ

1. Lead nhắn. GDM ghi lời nguyên văn vào `projects/game-moi/DECISIONS.md`, tạo dòng `GD-###` ở BACKLOG (mã lớn nhất đã cấp: GD-217).
2. GDM viết đề ngắn cho đúng người: lời Lead, chẩn đoán của GDM ghi rõ là của GDM, điều phải đạt, giới hạn, báo gì khi xong.
3. Hình: Art Lead vẽ, tự soi, báo tên file. GDM soi, chê cụ thể hoặc gửi Lead kèm một đề xuất và chữ để Lead nhắn lại.
4. Code: Tech Lead giao Dev hoặc Codex, soát, test, chụp trước và sau. GDM soi ảnh.
5. Lead duyệt thì ghi LOCKED. Số chưa chơi thử ghi PROTOTYPE, GDM tự chọn ghi PROPOSED.
6. Gom đủ việc mới cắt bản. "Xong hết" thì GDM đưa lên và báo Lead một tin ngắn.

## Bẫy của GDM

- Hai thư mục cùng tên "Tài liệu" khác mã Unicode. Ghi file bằng shell, đường dẫn tương đối, gốc từ `git rev-parse --show-toplevel`. Công cụ Write với đường dẫn gõ tay từng ghi lạc.
- Commit theo đường dẫn từng file, không `git add -A`: cây làm việc có hơn 2 GB ảnh thô không được commit.
- Phiên khác có thể đang commit cùng lúc trên `main`. Xem `git log` trước khi kết luận.
- Dòng ghi tên ở commit theo cấu hình của tài khoản đang dùng.
- Repo công khai: không khóa, email, tranh gốc artist, ảnh tham khảo.
