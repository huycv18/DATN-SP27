# Tranh màn tải game (GD-221)

**Lead chọn C ngày 2026-12-31.** Ba tranh khung 3:1, GPT vẽ thẳng khung rộng, xem `to-man-tai.webp`.

| Tranh | Ý |
|---|---|
| `goc/a.webp` | Trạm Ember nằm giữa hai cánh tàu mẹ, hai cánh chụm về phía trạm. |
| `goc/b.webp` | Trạm nép dưới mép rách của một cánh lớn |
| `goc/c.webp` | Nhìn từ trong xác tàu qua lỗ thủng, thấy hai cánh và trạm ở xa |

Cách đặt: phủ kín cửa sổ (`object-fit: cover`), neo giữa. Logo, thanh tải và câu mẹo giữ chỗ cũ trong khung 16:9. Một lớp tranh, không còn ba lớp trôi.

| Hình xuất | Cỡ | Dùng cho |
|---|---|---|
| `xuat/man-tai.webp` | 4344x1448 | PC, đủ nét tới 2560x1440 |
| `xuat/man-tai-nhe.webp` | 2250x750 | Điện thoại, đủ 750x260 mật độ 3 |
| `xuat/man-tai-mo.webp` | 96x32 | Bản mờ hiện trước |

Làm lại: `python -B -X utf8 xuat.py`. `net.py` phóng 2 lần và kéo gọn nét mực. Trạm Ember được GPT vẽ kỹ riêng (`goc/c-tram.webp`) rồi ghép vào chỗ cũ.

Tờ thử: `python -B -X utf8 to.py <ra.webp> <tranh...>`. Đề GPT ở `goc/*.txt`, ảnh tham chiếu lấy từ `48-tau-me-dia`.
