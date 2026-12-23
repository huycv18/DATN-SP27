# Đợt 18 game-moi: rìa map mở, thử trên greybox (GD-095)

Lead, 2026-12-23: "đối với các Map có bối cảnh là ngoài không gian thì điều gì giới hạn phạm vi di chuyển ? vì nếu giới hạn bao quanh nhân vật như hiện tại thì ko khác gì nhân vật trong bên trong 1 không gian nào cả". GDM đề xuất bỏ tường tàng hình, thay bằng khoảng không mở có dòng trôi đẩy ngược. Lead: "Duyệt, thử ngay".
Luật và số: gd-world. Dựng lên bản web: Tech Lead. Chấm: gd-qa, rồi Lead bay.

## Mục tiêu
Bay ra rìa map ngoài không gian thì thấy khoảng không, rồi bị dòng mảnh vỡ đưa về. Không bao giờ đụng một bức tường không nhìn thấy.

## Hướng đã duyệt (số là số thử, PROPOSED)
| Vùng tính từ rìa map cũ ra ngoài | Thấy gì | Luật |
|---|---|---|
| 0 đến 12 u | Mảnh vỡ thưa dần, nhìn ra vực và vành tàu mẹ | Bay tự do, không có gì để nhặt, không hazard |
| 12 đến 30 u | Bụi và mảnh vụn chảy ngược về map | Đẩy về map, tăng dần tới khoảng 9 u/s. Bay 6 u/s và Dash liên tục đều không vượt được. Dòng đẩy không trừ Oxy |

- Bắc, nam, và phía tây ở hai bên trạm: rìa mở. Vỏ Ember giữ rắn.
- Phía đông: giữ Rạn vụn, vì nó chặn dải của chương 2.
- Station Cinder: giữ tường, vì ở trong xác trạm.
- Recovery Corridor, hai lối về, tốc độ, Oxy: không đổi.

## gd-world làm
1. Luật và số trong `ban-giao/greybox-web/mo-ta-greybox-web.md`, dữ liệu trong `greybox-map.json`. Dùng lại kiểu lực `flow` của H03 nếu hợp.
2. Chứng minh bằng script: với tốc độ 6 u/s, Dash 15 u/s trong 0,22 giây, hồi 1,2 giây, thử mọi hướng và cả bay chéo, không qua được mép ngoài. In quãng ra xa nhất và số giây bị đưa về.
3. Giải các chỗ hở: vòng qua đầu bắc hay nam của Rạn vụn để sang dải sau, vòng ra sau vỏ Ember, góc nơi hai dòng gặp nhau, đứng kẹt giữa dòng đẩy và một vật rắn, vào lại map gần vật cản.
4. Ghi rõ minimap và World Map vẽ gì ở vùng ngoài rìa.
5. Mảng lớp L2 ở khu xuất phát đang nhìn như sàn nhà. Đề xuất cách rải mảnh nhỏ hơn, tách rời, chừa khe thấy vực, vẫn đúng độ phủ và luật bóng của `do-sau-thi-giac.md`. Sàn bến ngay dưới cửa khí giữ lại.

## Tech Lead làm
1. Dựng rìa mở lên bản web, có một công tắc đổi giữa rìa cũ và rìa mới để Lead so ngay khi bay.
2. Rải mảnh nền ra ngoài rìa đủ xa để camera không thấy mép.
3. Sửa cổng `kiem-greybox.mjs` và `kiem-greybox-so.mjs` theo dữ liệu mới, kèm test.
4. Xếp việc giữa phần này và mốc 2, 3. Lead bảo thử ngay nên phần này đi trước nếu phải chọn.

## Giới hạn
- Không sửa `map.md`, config, TSV, Sheet cho tới khi Lead bay thử và chốt.
- Không đổi bố cục bên trong map cũ, không đổi node, hazard, Beacon.
- gd-world không sửa code. Dev không tự đổi số, chỉ báo gd-world. Đổi JSON thì tăng `LayoutVersion`, tính lại `LayoutHash`, báo Tech Lead trước khi ghi vì Dev đang đọc file đó.
- Không commit, không push. Tiếng Việt có dấu, kết luận trước, câu ngắn, không emoji, không gạch dài, không dấu chấm phẩy.
- Ghi file trong Git Bash bằng đường dẫn tương đối.

## Xong khi
- Bay ra bắc, nam, tây đều thấy khoảng không và bị đưa về, không có va chạm vô hình.
- Không có cách nào ra khỏi vùng cho phép hay sang dải sau.
- Công tắc cũ và mới chạy, cổng kiểm 0 lỗi, gd-qa ĐẠT.

## Cập nhật 2026-12-23, thay bảng "Hướng đã duyệt"
Lead: "map thì nên rộng hơn vùng chơi chút khi người đi tới viền thì bị cuốn vào chứ ko đi ra được". Bỏ vùng bay tự do 12 u. Dòng cuốn bắt đầu ngay ở viền vùng chơi, đưa người vào trong map 2 đến 3 u rồi mới tắt, ra xa nhất nhắm 6 đến 8 u. Cảnh vẽ vẫn kéo dài ra ngoài viền. Các mục khác giữ nguyên.
