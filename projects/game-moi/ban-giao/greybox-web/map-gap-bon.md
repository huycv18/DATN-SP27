# Vành đai ngoài gấp bốn, chia vùng kiểu Dave the Diver

Lead 2026-12-24: "mở rộng lên gấp 4 lần. Bạn thấy Map của Dave the Diver ko?" GDM hiểu là gấp bốn diện tích vùng chơi hiện tại, và map lớn phải cho cảm giác càng đi xa càng khác, không chỉ rộng thêm. Mọi số dưới đây là PROPOSED. Tờ này thay `map-lon-gap-doi.md`.

## Vì sao gấp bốn diện tích, không gấp bốn mỗi chiều

Tốc độ bay 6 u/s, Oxy đầu game 330 điểm, mỗi giây hao 1 điểm.

| Cỡ | Bay thẳng khứ hồi tới cuối map | Phần Oxy tốn cho đường bay |
|---|---|---|
| 240 x 96 u, đang dùng | 80 giây | 24% |
| 480 x 192 u, gấp bốn diện tích | 160 giây | 48% |
| 960 x 384 u, gấp bốn mỗi chiều | 320 giây | 97%, không còn Oxy để làm gì |

Đây là quãng bay thẳng. Đường thật vòng quanh xác nên dài hơn.

## Lấy gì từ Dave the Diver

Nguồn: `docs/knowledge/indie/06-dave-the-diver-cau-truc.md` mục 1, 2. Chỉ lấy cấu trúc.

| Dave the Diver | The Novent |
|---|---|
| Ba dải độ sâu, mỗi dải có loài riêng | Ba khu Gần, Giữa, Xa (LOCKED D-C1-06) khác nhau rõ về hình khối, loài hay gặp và đồ quý |
| Địa hình đổi mỗi lần lặn | Giữ luật ghép chunk (LOCKED D-EXP-48) |
| Có địa điểm lớn dễ nhớ như Limestone Cave, Cargo Ship | Mỗi khu có cụm mốc lớn ghép từ nhiều chunk, dựng tay từ kit đang có |
| Escape Pod ở mọi khu | Thêm Recall Beacon để đi xa không phải bay hết quãng về |
| Nâng cấp Oxy thì lặn sâu hơn | Khu Xa để tự do, không dùng tường chặn. Oxy 330 vẫn bay tới được nhưng thu ít Tally hơn bay gần. Nâng Oxy lên 450 thì đi xa có lời hơn |

## Số mới

| Thứ | Đang dùng | Mới |
|---|---|---|
| Lưới chunk 40 x 24 u | 6 cột x 4 hàng | 12 cột x 8 hàng |
| Vùng chơi | 240 x 96 u | 480 x 192 u |
| Khu Gần, Giữa, Xa | Cột 1, 2. Cột 3, 4. Cột 5, 6 | Cột 1, 2. Cột 3 đến 7. Cột 8 đến 12 |
| Recovery Corridor | y từ 0 đến 96 | Dọc hết rìa tây của vùng chơi mới |
| Rạn vụn | x từ 240 đến 248 | x từ 480 đến 488, dọc hết rìa đông |
| Ember Mooring, cửa khí, lối vào Cinder | - | Giữ nguyên tọa độ, để quãng kéo buồng của Ingrid và Linh không đổi. Hàng mới thêm ở phía nào do Tech Lead chọn, ưu tiên đặt trạm gần giữa rìa tây |
| Kho chunk | 16 chunk và bản lật bắc nam | 16 chunk, lật bắc nam và đông tây, tối đa 64 bản. Mỗi bản tối đa 2 lần, hai bản cùng gốc không đứng kề nhau |
| Cụm mốc lớn | Chỉ có Cinder | Thêm 1 ở Gần, 2 ở Giữa, 2 ở Xa, mỗi cụm cỡ 2 x 1 hoặc 2 x 2 chunk, đổi chỗ trong khu mỗi chuyến. Dựng từ hình xác tàu và thiên thạch đang có |
| Recall Beacon | 1, ở Xa | 3: một ở nửa xa khu Giữa, hai ở khu Xa |
| Oxygen Cache | 2, một ở Giữa, một ở Xa | 4: hai ở Giữa, hai ở Xa |
| Tổng số điểm khai thác và nhóm Driftlife | Khoảng 35 và 15 | gd-world dò bằng sim. Không nhân bốn. Khu Gần giữ thưa như hiện tại |

Nét riêng từng khu, làm bằng trọng số loại chunk, không cần asset mới:

| Khu | Hình khối | Đọc ra là |
|---|---|---|
| Gần | Thoáng, mảnh nhỏ, xác thấp | Chỗ học, đi qua nhanh |
| Giữa | Xác tàu lớn, hành lang, Station Cinder | Chỗ có đường đi và ngách |
| Xa | Thiên thạch dày xen xác lớn, hazard nhiều, có cụm mốc chứa đồ quý | Chỗ mạo hiểm, đáng công |

## Phải còn đúng

- Chuyến chương 1 dài 4 đến 6 phút (LOCKED D-EXP-66).
- Thất bại dưới 5% khi cẩn thận, 15 đến 40% khi tham (LOCKED D-EXP-68).
- Cả Oxy và Cargo đều là lý do kết thúc chuyến (LOCKED D-EXP-67).
- Khu Gần và Giữa luôn đủ vật liệu sửa Khoang neo và Xưởng (LOCKED D-C1-16).
- Từ mọi chỗ về được Corridor. Khe hở ít nhất 3 u. Dưới 1% số lần sinh phải dùng map dự phòng.
- Hai phép đo quãng bay trống ở P90. "Đáng dừng" (điểm khai thác, Driftlife, hazard, mốc lớn, Beacon): chỉ ghi số, hiện 9,2 giây. "Đáng nhìn" (thêm mốc nhìn không cho vật phẩm): không quá 8 giây, đây là mốc phải đạt.
- Không đặt mốc cho tỷ lệ chuyến tới khu Xa (GDM bỏ 2026-12-24). Số đo ở `gdd/he-thong/map.md` mục 8.

Không đổi Oxy, tốc độ bay và số Cargo. Số nào không đạt sau khi chỉnh mật độ, Beacon và bề rộng từng khu thì dừng, báo GDM kèm số đo.

## Ai làm file nào

| Ai | File |
|---|---|
| gd-world | `gdd/he-thong/map.md`, `sim/chuong-1.mjs`, `config/chuong-1/SpawnEntry.csv`, `config/chuong-1/ThamSoDon.csv`, bản nháp tab Zone trong `gdd/sheet/` |
| Tech Lead | `ban-giao/greybox-web/`, `greybox-web/`, `tools/kiem-greybox*.mjs` |

Thứ tự: gd-world dò số bằng sim và gửi Tech Lead. Tech Lead làm trước bộ ghép lưới 12 x 8, bản lật đông tây và cụm mốc, không cần chờ số mật độ. Tỷ lệ ghép được ở lưới 6 x 4 chỉ là 15,5% mỗi lần thử, nên lưới 12 x 8 phải ghép theo từng khu hoặc cách khác, không thử lại cả map.

Art chưa làm gì. Các tờ map concept đã duyệt giữ làm chuẩn nét vẽ, chỉ sai về cỡ. Khung map cho Art xuất lại sau khi Lead bay thử và chốt cỡ.
