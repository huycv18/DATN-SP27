# Bàn giao giao diện mới cho Demo web (D5)

Art Lead viết 2026-12-24. **Chưa xem trên trình duyệt.** Khung đã kiểm kéo giãn bằng ảnh. Bố cục và phím theo `../../../projects/game-moi/ban-giao/ui-concept/ux-tung-man.md`.

## Đã có

| Thứ | File, trong `greybox-web/anh/ui/` |
|---|---|
| Bốn khung kéo giãn | `khung-chinh`, `khung-phu`, `khung-chinh-nho`, `khung-phu-nho`, số ở `khai-bao-ui.json` |
| Tranh trạm và vùng bấm | `tranh/tram-hong`, `tranh/tram-da-sua`, `tranh/khoang.json` |
| World Map và ranh vùng | `tranh/map-khong-chu`, `tranh/map-vung.json` |
| Nút, focus, tab, ô, thanh Cargo, cột Oxy, nhãn phím, thẻ tên, huy hiệu nhỏ | `khai-bao-ui-2.json` |
| Huy hiệu trên tranh trạm, dấu World Map, sương | `dau/khai-bao-dau.json` |

Mẫu CSS của khung ở `thu-co-gian.html`. Hình mẫu để so: `to-thanh-phan.png`, `to-kiem-dau.png`.

**Cách ghép, dễ sai nhất:**

- Cột Oxy xếp vỏ, khí, kính. Khí cắt từ dưới lên, làm tròn lên bội 16 px, mỗi vạch 5%. Khí đổi hình ở 50% và 10%, vỏ đổi ở 25% và 10%.
- Nút trỏ: dời cả nút lên 4 px. Nút bấm: chỉ dời chữ xuống 3 px. Số ở trường `dich`.
- Dấu mình trên World Map có hai lớp cùng tâm: ▽ hoặc ◇ đứng yên, chỉ mũi hướng xoay.
- Sương phủ cả khung tranh, chừa vùng đã mở và một vòng quanh Station Ember. Năm bước ghép ở `khai-bao-dau.json`.
- Lối vào Cinder ở (100, 56), Station Ember tính theo cửa khí (0, 36), đổi sang px bằng công thức trong `map-vung.json`.

## Màn nào dùng khung nào

| Khung | Dùng cho |
|---|---|
| Khung chính, trắng ngà | Hộp lời thoại, chi tiết món đang chọn, đơn hàng, hộp xác nhận. Mỗi màn tối đa một khung trắng lớn |
| Khung phụ, navy | HUD, danh sách, bảng dài, thẻ mục tiêu, chú giải World Map |
| Bản nhỏ | Khối thấp hơn 276 px: thẻ, dòng nhắc, thẻ tên |

Cách gắn: `border-image` với `slice` trong khai báo, `border-image-repeat: round`, chừa `outset` 6 px. Không phóng khung bằng `transform`.

## Màu

| Dùng cho | Mã | Tương phản |
|---|---|---|
| Nền khung chính, chữ trên đó | `#F3EFE6`, chữ `#1D2045` | 13,6 |
| Chữ phụ trên khung chính | `#565A80` | 5,8 |
| Nền khung phụ, chữ trên đó | `#1B2050`, chữ `#EAF1FF` | 13,5 |
| Chữ phụ trên khung phụ | `#AAB6DC` | 7,6 |
| Nút chính | Cam `#F26B1D`, **chữ navy `#1D2045`** | 5,1. Chữ trắng chỉ được 3,0 nên không dùng |
| Oxy, chỉ dùng cho Oxy | `#62DDEB` | 9,5 trên navy |
| Oxy thấp, Oxy nguy | `#FFF08A`, `#FF6B6B`, luôn kèm đổi hình | 13,2 và 5,5 trên navy |
| Báo thiếu trên khung trắng | `#B3261E`, luôn kèm dấu | 5,7 |
| Slot, chỉ dùng cho hình, không làm màu chữ | Việt ▽ `#F26B1D`, Niamh ◇ `#D6309B`, luôn kèm hình. Trên khung trắng ▽ phải có viền navy | Cam trên trắng ngà 2,7. Hồng tím trên navy 3,5 |

## Chữ

Montserrat (Lead chọn 2026-12-24), file `projects/game-moi/greybox-web/phong/montserrat-wght.ttf`, một file đủ mọi độ đậm.

| Cấp | Cỡ ở 1080p | Độ đậm |
|---|---|---|
| Số chính của màn | 56 | 700 |
| Tên màn | 40 | 700 |
| Câu nói | 32 | 500 |
| Tiêu đề khối, nút | 26 | 600 |
| Nội dung | 22 | 500 |
| Nhỏ nhất | 20 | 500 |

Mỗi màn chỉ một thứ ở cỡ 56 hoặc 40. Số trong bảng dùng `font-variant-numeric: tabular-nums`.

## Soi khi chụp ảnh

1. Mạch lặp ở cạnh và lòng khung, cỡ 1600 x 900 và cỡ nhỏ nhất.
2. Khung trắng có chói trên nền trời tối không. Chói thì hạ sáng nền sau, không hạ khung.
3. Nét viền ở 1280 x 720 còn liền.

## Thêm cho các màn U2

| Thứ | Khai báo, trong `greybox-web/anh/ui/` | Hình mẫu |
|---|---|---|
| Dòng danh sách, thẻ, nút 56, chấm cấp, sao, ghim, cảnh báo, thanh cuộn, đồ HUD cảng, miếng nền HUD | `khai-bao-ui-3.json` | `to-thanh-phan-u2.png` |
| Ba tranh buổi tối, Việt và Niamh đứng, kệ trống, khoang, icon nhóm, động cơ sáng | `tranh/khai-bao-tranh.json` | `to-kiem-tranh-u2.png` |

- **Miếng nền HUD** `nen-so`: x 184 đến 440, y 866 đến 1030, vẽ trước cột Oxy.
- **Dòng danh sách** chỉ đặt trên khung navy.
- **Dòng, thẻ đang chọn:** tam giác là hình rời `dau-chon`, đặt giữa cạnh trái.
- **Việt và Niamh** đều cao 620. Đứng cạnh nhau thì thu Niamh còn 0,8.
- **Kết chương:** `tram-da-sua` hạ tối 55%, đắp `dong-co-sang` lên.
- **Thanh nhiệt:** cảnh báo từ 60, dừng máy ở 100. **Chất thải:** cảnh báo từ 70%. Số ở `config/chuong-1/ThamSoDon.csv`, đọc từ đó.
- **Thanh kiên nhẫn** đổi hình ở 50% và 25% (GDM chốt 2026-12-24, PROPOSED), ghi ở `tram-va-cang.md`.
