# Tranh màn tải game (GD-221)

Ba tranh khung 3:1 (2172x724), GPT vẽ thẳng khung rộng. Xem `to-man-tai.webp`. Chờ Lead chọn.

| Tranh | Ý |
|---|---|
| `goc/a.webp` | Trạm Ember nằm giữa hai cánh tàu mẹ, hai cánh chụm về phía trạm. Art nghiêng về bản này |
| `goc/b.webp` | Trạm nép dưới mép rách của một cánh lớn |
| `goc/c.webp` | Nhìn từ trong xác tàu qua lỗ thủng, thấy hai cánh và trạm ở xa |

Cách đặt: phủ kín cửa sổ (`object-fit: cover`), neo giữa. Logo, thanh tải và câu mẹo giữ chỗ cũ trong khung 16:9. Một lớp tranh, không còn ba lớp trôi.

Còn thiếu: bản nét cho màn 2560 ngang và bản nhẹ cho điện thoại. Chỉ làm cho tranh được chọn. Bản hiện tại phóng 1,26 lần ở 1915x911 và 2 lần ở 2560x1440.

Tờ thử: `python -B -X utf8 to.py <ra.webp> <tranh...>`. Đề GPT ở `goc/*.txt`, ảnh tham chiếu lấy từ `48-tau-me-dia`.
