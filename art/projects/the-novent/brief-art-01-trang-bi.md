# Brief ART-01 - 6 trang bị MVP và Bộ kích nguồn (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: art-concept, hoặc Nguyễn Anh Thơ vẽ tay. Thay phần dụng cụ của K16 cũ.

## Mục tiêu
Một tờ concept gồm 6 trang bị cầm tay và Bộ kích nguồn, cùng một bộ, nhìn bóng đen vẫn biết món nào. Đủ rõ để vẽ sprite cầm tay và icon mà không phải thiết kế lại.

## Đọc trước
- `../projects/game-moi/gdd/he-thong/vat-pham.md` mục 2.4 (6 trang bị), `combat-driftlife.md` mục 7 cùng thư mục (hiệu ứng Tether, Tê liệt)
- `C/11-vu-khi-trang-bi/v6-k16/to1-v4-1.png` và `to2-v4-1.png`: lấy dáng khoan, Bộ kích nguồn. Nét viền theo style guide. **Không lấy** Lao từ, Dùi xung, Súng lưới, Lồng mẫu, Lưới cuộn
- `projects/the-novent/style-guide.md`: cách vẽ. Thay bản v6 từ 2026-12-23

## Bảy món

| Mã | Món | Làm gì trong game | Hình phải nói được | Ghi chú |
|---|---|---|---|---|
| TOL-601 | Plasma Tether | Vũ khí mặc định, luôn ở ô 1. Bắn luồng năng lượng, giữ ngắm để bắt, con vật thu vào thiết bị | Đầu phát luồng và chỗ thu mẫu. Không dây, không mũi lao | Món thấy nhiều nhất game, ưu tiên cao nhất. Gọn, cầm được lâu |
| TOL-602 | Stasis Gun | Làm con vật co cứng, không gây sát thương. 6 đạn | Dụng cụ khống chế, không giống súng giết | Có chỗ thấy đạn |
| TOL-603 | Plasma Rifle | Gây sát thương, không bắt được. 24 đạn | Món duy nhất trông là vũ khí. Dài nhất | Vẫn là đồ của người sống sót, không phải súng quân đội |
| TOL-604 | Mining Drill | Khoan khoáng | Mũi khoan | Dùng lại dáng khoan của K16 |
| TOL-605 | Thermal Cutter | Cắt băng bằng nhiệt | Đầu tỏa nhiệt | Chung thân và dáng cầm với khoan |
| TOL-606 | Salvage Cutter | Cắt xác gắn cứng, mở hòm gia cố | Đầu cắt kim loại, kẹp hoặc lưỡi | Chung thân và dáng cầm với khoan |
| TOL-401 | Bộ kích nguồn | Mở cửa khóa nguồn ở Cinder. Không chiếm ô Toolbelt | Hai kẹp kích điện | Giữ thiết kế đã duyệt, chỉ khớp lại tờ |

## Luật hình
- Ba dụng cụ khai thác **chung một thân và một dáng cầm**, chỉ khác đầu công cụ và màu tia (Assets STT 12). Đây là chỗ tiết kiệm công, không vẽ ba thân riêng.
- Mỗi món thêm một chi tiết nhỏ cho cấp 2, không đổi bóng dáng.
- Không dùng làm màu nhận diện: vàng và đỏ (báo đòn), 4 màu slot `#F26B1D` `#1FB5D6` `#D8E21F` `#D6309B`, trắng xương `#EDEBE0` và lục acid `#7CFC3A` (The Wardens).
- Phân biệt bằng hình trước, màu sau.
- Containment Gun là Sau MVP, không vẽ.

## Đầu ra, ghi vào `C/11-vu-khi-trang-bi/art-01/`
1. 3 phác bóng đen cho riêng Plasma Tether, artist chọn 1 rồi mới lên màu. Lên màu chờ ART-15 được duyệt.
2. Tờ bộ 7 món, cùng tỉ lệ, có Việt đứng cạnh để so cỡ.
3. Tờ bóng đen: 6 món cầm trên tay Việt, camera isometric, nhân vật cao 108 px và 72 px.
4. `ghi-chu.md`: chỗ tự đề xuất, chỗ khác GDD, lỗi còn lại. Prompt lưu cạnh ảnh nếu dùng AI.

## Tiêu chí xong
- Người chưa biết game nhìn tờ bóng đen 108 px, phân biệt đủ 6 món. Ba dụng cụ khai thác được phép giống thân nhưng phải khác đầu.
- Chỉ đúng món nào để bắt, món nào để giết.
- `art-critic` chấm: không tiêu chí nào dưới 3, trung bình từ 4. Nguyễn Anh Thơ duyệt.

## Giới hạn
Tối đa 4 lần sinh ảnh. Chưa vẽ sprite, icon, hiệu ứng tia. Không sửa GDD. Không commit, không push.
