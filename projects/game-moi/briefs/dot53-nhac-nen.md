# Đợt 53: hệ thống nhạc nền (GD-139, 2026-12-26)

Lead: "Nhạc bản A oke nhé, nhưng mà nghiên cứu về hệ thống nhạc nền nha, tôi muốn game có chiều sâu hơn về nhạc nữa". Thiết kế: `gdd/he-thong/am-nhac.md`. Số trong đó là PROPOSED.

Ba chặng, chặng nào xong Lead nghe được chặng đó. Người làm: Dev 1, giữ `src/am-thanh/` và `tools/am-thanh/`.

| Chặng | Làm gì | Xong khi |
|---|---|---|
| 1. Bản A vào game | Nhạc trạm và nhạc ngoài không gian, ba lớp theo khu, chuyển qua cửa khí, khoảng lặng ở mục 2.3, thanh Nhạc trong Cài đặt có tác dụng | Chơi một ngày nghe liền mạch. Tắt nhạc thì không tốn bộ nhớ |
| 2. Nhạc biết chuyện | Lớp Nhà, lớp Nguy hiểm, Oxy thấp, dàn nhạc trạm lớn dần theo khoang đã sửa, sáu loại câu nhấn | Năm phép kiểm ở mục 7 có cách thử trong trang nghe |
| 3. Đủ bài | Cinder, Scrapmaw, Cảng, menu | Làm nghe thử trên trang trước, Lead chọn rồi mới vào game |

- **Trước chặng 1, thử nhanh cách chơi từ nốt** (mục 6): xuất danh sách nốt và nốt mẫu từ `nhac.py`, chơi lại bằng Web Audio, so với bản A. Nghe giống thì dùng cho mọi chặng. Không giống trong một buổi thì chặng 1 dùng file từng lớp, chỉ mở lớp đang cần.
- Trang nghe thử thêm bảng điều khiển: chọn khu, khoảng cách tới Ember, mức Oxy, có địch, khoang đã sửa, và nút cho từng câu nhấn. Lead thử được cả hệ thống mà không cần chơi tới đúng chỗ.
- Nhạc nhỏ hơn SFX và âm nền thép. Lead vừa đòi lại tiếng thép, nhạc không được che.
- Bài mới ở chặng 3 phải dùng chủ đề Rê, La, Mi, Đô theo mục 2.1.
