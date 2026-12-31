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
| Bản 162 | Lead đã cho ghép 2026-12-31, ba nhánh đã vào `main`. Có thêm trạm bơm Oxy sơn lại | Tech Lead đang cắt và chơi thử. "Xong hết" thì GDM đưa lên |
| Bản 163 | Phim mở đầu, Lead duyệt trọn bộ (nhánh `gd207-phim`, cờ đang tắt). Đổi "vòi hãm" thành "bộ hãm" (nhánh `gd218-bo-ham`, giọng ở `gd207-giong`). Ảnh phòng ngủ đông và lớp xa có tàu mẹ P3-2 | Sau 162: Lead cho ghép, bật cờ phim, cắt bản. Dòng ghi công The Great Sea phải có trong game |
| Thiết kế | GDD, config, strings đã đổi theo bỏ neo và GD-215, validate 0 lỗi | Dán Google Sheet các tab đã đổi, **xin Lead trước** |

## Chờ Lead trả lời

1. "Ghép đi" cho bản 163, nói trong phiên Tech Lead, sau khi 162 lên link.
2. Vẽ lại bốn món kiểu cũ ENV-26, 27, 29, 31.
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
