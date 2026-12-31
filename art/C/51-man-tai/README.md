# Tranh màn tải game (GD-221)

**Lead chọn C ngày 2026-12-31, "C nhưng sáng lên chút".** `xuat/` là bản đã sáng hơn, trạm to hơn 25%. Ba tranh khung 3:1, GPT vẽ thẳng khung rộng, xem `to-man-tai.webp`.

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

Cho Dev, phần trăm theo cả hình 3:1: neo cắt ở giữa (50% 50%). Tâm trạm Ember 50,1% ngang, 51,0% dọc, rộng 8,3%. Ở mọi cỡ cắt, logo nằm trong 5% tới 14% chiều cao khung 16:9, thanh tải và câu mẹo trong 86% tới 97%, đều ở giữa.

| Độ sáng trung bình (0 tới 255) | C đầu tiên | Bản này |
|---|---|---|
| Cả hình 3:1 | 12,1 | 18,3 |
| Cắt 16:9 | 10,3 | 14,0 |
| Khoảng trống giữa | 6,9 | 6,5 |

Làm lại: `python -B -X utf8 xuat.py`. `net.py` phóng 2 lần và kéo gọn nét mực, không thêm chi tiết mới. Riêng trạm Ember được GPT vẽ kỹ (`goc/c-tram.webp`). Đã thử cho GPT vẽ kỹ cả tranh theo sáu ô: kim loại thành vân gỗ và mất sương, nên bỏ.

Tờ thử: `python -B -X utf8 to.py <ra.webp> <tranh...>`. Đề GPT ở `goc/*.txt`, ảnh tham chiếu lấy từ `48-tau-me-dia`.
