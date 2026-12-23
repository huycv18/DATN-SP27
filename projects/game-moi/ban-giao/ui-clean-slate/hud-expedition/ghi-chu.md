# Concept HUD Expedition: khí cụ cứu hộ (GD-104, chờ Lead duyệt)

Mở `index.html`. Phím H ẩn thanh trạng thái, mũi tên trái phải đổi trạng thái. Mọi số là minh họa, nền không phải Art.
Kiểm lại: mở qua server rồi chạy trong console `await eval(await (await fetch('kiem.js')).text())`.

## Ý tưởng
HUD là thiết bị bắt vít quanh mép mũ bảo hộ, không phải thẻ web. Mỗi thông tin có một hình dạng riêng của dụng cụ đo.

## Thứ tự ưu tiên thông tin
| Bậc | Thông tin | Cách thể hiện |
|---|---|---|
| 1 | Oxy còn lại | Cột bình 20 đốt cao gần nửa màn, số cỡ 100, góc dưới trái |
| 2 | Việc đang xảy ra (bắt, ngạt, báo đòn) | Bám ngay vào đối tượng trong cảnh |
| 3 | Đồng đội | Góc trên trái, chỉ khi co-op |
| 4 | Cargo, Toolbelt | Đáy màn, đứng yên |
| 5 | Minimap, mục tiêu | Góc trên phải, không nhấp nháy |

## Màu
| Màu | Mã | Chỉ dùng cho |
|---|---|---|
| Cyan | #3FE3F0 | Oxy của mình (khớp ux-ui 2.1 luật 8) |
| Cam / hồng tím | #F26B1D / #D6309B | Người chơi 1 và 2, luôn kèm hình |
| Vàng | #FFD23F | Cần chú ý: hazard, lệch, đầy, ngạt |
| Đỏ cam | #FF6A5C | Mất ngay: Oxy 10%, sắp thoát, mẫu chết |
| Trắng xương / xám | #EEF1E8 / #AEB8C0 | Thông tin thường, ô đang cầm (đảo màu) |
| Tấm / lót | #0D1116 / #05070A | Nền đặc của tấm, viền lót cho nét trong cảnh |

## Chữ và hình khối
- Bahnschrift (kiểu DIN của biển thiết bị, chữ số đều cột). Cỡ nhỏ nhất 22 px ở 1080p, khoảng 15 px ở 720p.
- Tấm đặc, góc vát quay vào giữa màn, gờ dày ở cạnh bắt vít. Không bo góc, không trong suốt, không texture.
- Tấm đặc nên tương phản chữ không phụ thuộc cảnh. Nét trong cảnh luôn có lót đen.
- Trạng thái đổi bằng hình: nét liền, nét đứt, nét chấm, ngàm kẹp vỡ. Không chỉ đổi màu.

## Bắt Driftlife (phần chính)
| Trạng thái | Vòng và ngàm | Tia Tether | Chữ |
|---|---|---|---|
| Đang giữ | Liền dày, ngàm vuông khít | Liền | Đang bắt |
| Lệch | Đứt, ngàm nới, rung, cung giờ ân hạn, mũi tên chỉ về con vật | Đứt | Giữ lại! |
| Sắp thoát | Co lại, chấm dày, ngàm thành mũi tên chéo | Chấm | Sắp thoát, tấm đảo màu |
| Thoát | Vòng vỡ thành 8 mảnh | Tắt | Thoát - bắn lại |
| Bắt được | Con vật thu vào khoang lục giác | Tắt | Tên, sao, kg |
| Mẫu chết | Vòng chấm mờ, mắt gạch chéo | Tắt | Mẫu chết, không sao |

## Oxy thấp
50%: thẻ bình vơi nửa. 25%: bốn góc nét đứt vàng, gờ đứt cạnh cột, "OXY THẤP". 10%: khung kín sọc chéo, gờ liền đỏ, "OXY NGUY CẤP" tấm đặc.
Nhấp nháy tối đa 2,5 lần mỗi giây, chỉ viền và tam giác, chữ đứng yên. Theo cài đặt giảm chuyển động của máy.

## Component dùng lại
Tấm vát, gờ, hình slot, thanh đo (cột, thước, thanh nhỏ), vòng giữ, ngàm kẹp, đường tín hiệu có lót, thẻ tên trạng thái, ô phím, lời nhắc, thẻ mẫu, tam giác cảnh báo, chỉ báo mép.

## Điều chưa chắc
- Cột Oxy ở dưới trái chưa được thử liếc dưới 0,5 giây với người chơi thật. Cần thử khi có build, so với đặt cạnh nhân vật.
- Bahnschrift là phông của Windows, không chắc được đóng gói kèm game. Cần chọn phông OFL có đủ dấu tiếng Việt trước khi làm Unity.
- Hai màu slot 3, 4 (○ □) chưa có trong concept.
- Chữ ngoài bảng strings 2.13: "Bạn", "Còn 50%", "MỤC TIÊU" tách dòng, "Thoát - bắn lại", "Sắp có đòn lớn" (lấy từ chú thích âm), "Đã vào Cargo", "giữ 20", "mốc 30".
- Chưa làm: bánh ping, bình Oxy đang dùng, tên khu, Tether không bắt được và tê liệt, người chơi tự ngạt.
