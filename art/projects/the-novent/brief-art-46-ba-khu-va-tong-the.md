# ART-46: Ba khu của vành đai ngoài, ba hazard và tờ tổng thể

Art Lead giao 2026-12-24. GDM duyệt. Nối tiếp ART-44, dùng lại toàn bộ `kit/` và `ghep.py` của phiếu đó. Nhóm 6 trong `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`.

## Đọc trước, chỉ các chỗ này

- `C/16-concept-art-v2/khung-map/README.md` bảng 01 đến 04. Đọc bảng bằng code, không gõ lại số
- `../projects/game-moi/gdd/he-thong/map.md`: mục 2.2 bảng ba khu, mục 2.3 bảng ba hazard, bảng 3.5 dòng H01 đến H03
- `../projects/game-moi/ban-giao/art/object-nen-va-map.md`: dòng ENV-03, 04, 07, 27 đến 32
- `../projects/game-moi/gdd/he-thong/do-sau-thi-giac.md`: bảng lớp

## Việc 1: kit xác tàu và đá (sinh ảnh)

Map có khoảng 150 khối xác, chỉ khác nhau dài, rộng, xoay và ba chiều cao 1,2, 1,6, 2,4 u. Không vẽ từng khối.

| Mảnh | Số hình |
|---|---|
| Mặt trên vỏ tàu mẹ, ô 4 x 4 u nối được | 2 |
| Mặt bên vỏ, nối được theo chiều ngang | 2 |
| Mép gãy gắn lên cạnh khối | 2 |
| Thiên thạch r 1,2 đến 2 u | 3 dáng |

Code cắt và ép mặt lên từng khối theo tọa độ. Hai khối chạm nhau thì liền một thân, không lộ vạch giữa.

## Việc 2: ba hazard, tờ `ba-hazard.png` (sinh ảnh)

| Hazard | Hình | Lúc báo trước | Lúc gây hại |
|---|---|---|---|
| H01 Mảnh trôi | Dùng lại hình đã vẽ ở `cinder-trong/` nếu hợp | Vệt bụi phía trước, mũi tên mép màn | Khối tròn r 1 u trôi thẳng |
| H02 Cáp chập | Hai đầu cáp | Tia lửa nhỏ 1 giây | Tia thẳng rộng 0,5 u, dài 4 đến 8 u |
| H03 Ống xì | Miệng ống | Hơi trắng rỉ 1 giây | Luồng 12 x 3 u, thấy rõ hướng đẩy |

Mỗi hazard ba trạng thái: nghỉ, báo trước, gây hại. Có Việt cỡ thật để so.

## Việc 3: ghép bằng code, không sinh ảnh

| Tờ | Phải có |
|---|---|
| `khu-gan.png`, `khu-giua.png`, `khu-xa.png` | Đủ vật cản, điểm khai thác, hazard đang bật (nét đứt trong khung thì bỏ), Beacon, Oxygen Cache đúng tọa độ. Một ô cỡ thật 108 px mỗi u ở chỗ tiêu biểu của khu |
| `tong-the-chuong-1.png` | Cả map 240 x 96 u, trạm Ember, bốn phần cố định, tên ba khu |

Ba khu phải khác cảm giác: Gần dễ thở, ngoái lại thấy trạm. Giữa đông, nhiều lối vòng. Xa thưa người, thứ quý cạnh thứ nguy hiểm. Trong game không có vạch ranh khu, chỉ tờ tổng thể được ghi tên.

## Luật

- **Ít đổ nát, ít chi tiết, cấu trúc không nổi hơn nhân vật (Lead).** Lối bay sáng hoặc trống hơn khối chắn.
- Vàng và đỏ chỉ cho báo đòn của sinh vật. Hazard dùng trắng, lam nhạt, bụi xám. Không dùng lục acid `#7CFC3A`.
- Lệch tối đa 0,3 u. Rìa bắc và nam là đám mảnh vỡ dày.
- Đây là một map ví dụ, mỗi chuyến ghép khác. Ghi điều đó trên tờ tổng thể.

## Giao

Ghi vào `C/16-concept-art-v2/map-ngoai/`. Tối đa 4 lượt sinh cho kit, 4 lượt cho hazard. Nhãn "Ảnh AI, concept, chưa duyệt". Không sửa GDD, không commit.

Nộp hai chặng: chặng 1 là kit, `ba-hazard.png` và `khu-gan.png`. Art Lead soi đạt thì ghép phần còn lại.
