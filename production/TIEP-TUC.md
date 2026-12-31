# Tiếp tục công việc ở tài khoản hoặc phiên khác

Cập nhật 2026-12-31. Lead đổi tài khoản Claude, muốn tổ chức chạy y như cũ. Cách mở lại phiên: `production/MO-LAI-PHIEN.md`.

## GDM đọc theo thứ tự

0. `production/BAN-GIAO.md`: đang làm tới đâu, mới nhất.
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
| Bản đang chơi | 164, mã cây `813531e2`, commit gốc gói `8c6428c2`. Link chính: https://huycv18.github.io/DATN-SP27/choi/ . Link Claude thuộc tài khoản cũ | Chờ Lead chơi thử |
| Chuyển sang Unity | **Việc chính từ 2026-12-31.** Bản web dừng ở 164. Kế hoạch: `projects/game-moi/ke-hoach-unity.md` | Phòng làm hết phần code trên nền nhánh của Hào (Lead 2026-12-31). Đang chạy, Lead cho làm hết không cần duyệt từng chặng. Số đo gốc: `production/reports/2026-12-31-unity-so-do-goc.md` |
| Bản 165 | **Hủy**, bản web đã dừng. Ghi chú cũ: chưa bắt đầu. Có sẵn: xem lại phim (GD-219), gộp file, gói đang 499 trên trần 512 (GD-220), dải đen màn 16:10 (GD-222) | Theo góp ý của Lead sau khi chơi 164 |
| Thiết kế | GDD, config, strings đã đổi theo bỏ neo và GD-215, validate 0 lỗi | Dán Google Sheet các tab đã đổi, **xin Lead trước** |

## Chờ Lead trả lời

1. Góp ý sau khi chơi bản 164: phim, màn tải, cửa tròn, kim neon.
2. Vẽ lại bốn món kiểu cũ ENV-26, 27, 29, 31.
3. Thử trên iPhone thật: bản 161 hoặc 162, phim, mức hình Cân bằng (GD-204). Nghe giọng Elonko, Trumbo, VO_EMB_15, VO_EMB_16.
4. Cho người chơi hôm 30/12 thử lại sau các sửa.
5. Wiki: đổi ảnh Scrapmaw, đăng lại wiki.
6. Ràng buộc "Bán đứt" trong `CLAUDE.md` so với lời Lead "không có bán game này đâu", chưa sửa.

## Để sau, chưa làm

Bản đồ nhỏ trong trạm, tự nhắm khi bắn (chờ người chơi thấy khó), kéo tàu trôi, GD-089, co-op boss, giọng NOI_*, GD-117, gd-economy chạy lại `xuat-map-sim` sau GD-215, hai mốc sim LOCKED chưa đạt (GD-179, GD-183). Nhánh `luu/main-cu-2026-12-24` chỉ xóa khi Lead nói.

## Nhịp một việc, làm y như cũ

1. Lead nhắn. GDM ghi lời nguyên văn vào `projects/game-moi/DECISIONS.md`, tạo dòng `GD-###` ở BACKLOG (mã lớn nhất đã cấp: GD-222).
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
