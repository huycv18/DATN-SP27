# ART-44: Map ngoài, bốn phần cố định

Art Lead giao 2026-12-24. GDM duyệt. Mục tiêu chung: `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`, nhóm 6.

Map ngoài ghép lại mỗi chuyến, chỉ bốn phần này đứng yên. Người chơi dùng chúng để biết mình đang ở đâu, nên mỗi phần phải nhận ra từ xa bằng dáng.

## Đọc trước, chỉ các chỗ này

- `C/16-concept-art-v2/khung-map/README.md`: công thức chiếu, bảng 01 đến 03 (các dòng Ember, Cinder, Recovery, Rạn vụn), khung 01 đến 04
- `../projects/game-moi/gdd/he-thong/map.md`: mục 2.11, bảng 6.4, hai dòng "Vào Recovery Corridor" và "Rạn vụn" ở bảng phản hồi
- `../projects/game-moi/gdd/he-thong/do-sau-thi-giac.md`: bảng lớp và số theo khu
- `C/16-concept-art-v2/vanh-dai/ghi-chu.md`, `to-k20-cac-lop.png`, `C/16-concept-art-v2/tram/ember_hinh.py`
- `C/15-style-citizen-sleeper/style-chung.md`

## Bốn phần

| Tờ | Vùng (u) | Phải có |
|---|---|---|
| `ember-mooring.png` | x 0 đến 40, y 24 đến 48, thấy cả Corridor và mép trạm | Cửa khí Ember ở (0, 36). Bốn vật cản AN-EMBER đúng tọa độ. 6 SLV-101 và 1 Driftmoth. Sàn lớp L2 ngay dưới cửa khí. Bốn phía mở, không hazard |
| `loi-vao-cinder.png` | x 80 đến 120, y 48 đến 72 | Vỏ xác 32 x 16 u, cửa ở cạnh nam tại (100, 56), rộng 4 u, nhìn ra ngay là lối vào. Sáu vật cản AN-CINDER đúng tọa độ. Phía tây, đông, nam mở, phía bắc đóng |
| `recovery-corridor.png` | Dải x -6 đến 0, một đoạn dài khoảng 24 u | Hai hàng đèn dẫn của trạm chạy dọc rìa, khác hẳn đèn xác tàu. Đoạn này nối đuôi lặp lại được |
| `ran-vun.png` | x 240 đến 248, một đoạn dài khoảng 24 u | Tường mảnh vỡ dày 8 u, nhìn là biết không qua được, khác hẳn xác tàu khai thác được. Nối đuôi lặp lại được. Kèm ô nhỏ: khe mở khi sang chương 2 |

## Luật

- **Ít đổ nát, ít chi tiết, vật thể cấu trúc không nổi hơn nhân vật (Lead).** Khoảng trống bay được phải rõ ngay.
- Đặt vật bằng tọa độ của khung, đo lại, lệch tối đa 0,3 u. Sinh từng cụm vật rồi ghép bằng code, không sinh cả cảnh một lần.
- Mỗi tờ có một ô cỡ thật 108 px mỗi u với Việt, Niamh nhìn xiên 45 độ, và một ô mặt bằng có số đo.
- Vỏ Ember và vỏ Cinder dùng lại hình đã duyệt trong `tram/` và `cinder-trong/` nếu khớp góc nhìn.
- Đèn Cinder hổ phách hoặc trắng, không lục. Vàng và đỏ báo đòn không dùng làm mảng lớn. Không dùng lục acid `#7CFC3A`.
- Điểm khai thác lấy PNG ở `icon-vat-pham/` (đang chờ GDM duyệt), cỡ theo tờ `to-diem-khai-thac.png`.
- Cỡ map 240 x 96 u và Corridor 6 u còn PROPOSED: giữ từng cụm là PNG nền trong riêng để dời được.

## Giao

Ghi vào `C/16-concept-art-v2/map-ngoai/`: bốn tờ 1920x1080, `kit/` gồm PNG nền trong từng cụm, prompt, script, `ghi-chu.md`. Tối đa 4 lượt sinh mỗi tờ. Nhãn "Ảnh AI, concept, chưa duyệt". Không sửa GDD, không commit.

Làm `ember-mooring.png` trước, gửi Art Lead soi. Đạt thì làm ba tờ kia rồi báo một lần.
