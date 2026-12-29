# Đợt 77: map đổi theo ngày, bớt Driftlife gần trạm (GD-176, GD-177)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead:

"Về Map, Map sẽ làm mới sau 1 ngày chứ không phải là phiên. Giảm Drifflife ở gần nơi xuất phát đi"

## A. GD-176: cả ngày dùng một map

Hiện seed lấy từ thế giới, ngày và **thứ tự chuyến** (`seedChuyen` ở `game/index.mjs`), nên sáng và chiều là hai map khác nhau.

| Thứ | Luật mới |
|---|---|
| Địa hình, xác tàu, ngách, hazard, Recall Beacon | Giống nhau ở mọi chuyến trong ngày, kể cả chuyến đêm. Ngủ sang ngày mới thì đổi |
| Quặng, container, phế liệu, Oxygen Cache | Đã lấy thì hết tới cuối ngày. Chưa lấy thì vẫn ở đó |
| Driftlife ban ngày | Đã bắt hay đã hạ thì buổi chiều không có lại |
| Driftlife ban đêm | Đổi đàn theo phân bố đêm (giữ D-C1-07), trên cùng địa hình |
| Thứ đã thấy: container, quặng, Beacon | Còn trên bản đồ tới hết ngày, vì không đổi chỗ nữa. Sửa phần này của GD-170 |
| Station Cinder | Tài nguyên và Driftlife thường trong đó cũng theo ngày. Cửa, boss, buồng, vật truyện nhớ mãi như cũ |

1. **Chỉ tính là đã lấy khi về được trạm.** Thua chuyến, bỏ chuyến hay tải lại trang giữa chuyến thì map về như lúc xuất phát, vì đồ cũng mất rồi. Vùng đã mở trên bản đồ vẫn giữ.
2. **Khi Khoang neo còn hỏng** giữ luật cũ: luôn map chuyến đầu với đủ đồ bảo đảm, không cạn.
3. Trạng thái trong ngày lưu trong ván, gọn, dưới 10 KB. Ngủ thì xóa. Ván cũ mở được.
4. Vật liệu bắt buộc cho truyện (mức `MinCount`) phải đủ cho cả ngày, không chỉ một chuyến. Không để người chơi kẹt.
5. Sáng ra có một dòng ngắn: "Bãi vỡ đã trôi khác đi qua đêm." để người chơi hiểu vì sao map đổi.

Thay "đổi địa hình giữa các chuyến" của D-EXP-48 bằng đổi giữa các ngày. Mốc cố định giữ nguyên.

## B. GD-177: bớt Driftlife gần chỗ xuất phát

GD-125 tăng số con khoảng 2,2 lần ở mọi khu vì Lead chê ít. Giờ gần trạm thành đông quá.

| Vùng | Đích |
|---|---|
| Quanh Ember, trong 40 u | Nhiều nhất hai nhóm nhỏ Driftmoth. Không Skitter Ray, Sting Krill, Arc Eel |
| Phần còn lại của khu Gần | Còn khoảng 40% số con hiện tại. Gần như chỉ loài hiền |
| Khu Giữa, Xa | Giữ nguyên |
| Đêm | Cùng cách, vùng quanh Ember vẫn thoáng |

- Chỉ giảm Driftlife, không giảm quặng và container.
- Bỏ điều kiện "70% khung hình thấy một nhóm" cho khu Gần, hai khu kia giữ.
- Vẫn phải gặp được một Driftmoth để học bắt ngay chuyến sau khi sửa neo.
- Chuyển từ thưa sang đông phải dốc dần theo quãng bay, không đổi đột ngột ở ranh khu.

## Ai làm

| Phiên | Việc |
|---|---|
| gd-world | Luật vào `map.md`, số vào config (hệ số riêng cho Driftlife theo quãng cách trạm), `MinCount` theo ngày, đo lại trên nhiều seed |
| gd-economy | Sim lại chương 1 với map theo ngày: thời gian, Tally, có ngày nào cạn vật liệu bắt buộc không |
| Tech Lead | Giao Dev sau khi gd-world gửi luật. Phần A chạm `game/index.mjs` và `map/`, Codex làm được phần seed và test |
| gd-qa | Chấm: sáng, chiều, đêm cùng ngày, thua chuyến, tải lại, ngủ, ván cũ |

## Lên bản

GD-177 chỉ đổi số nên vào bản 146. GD-176 vào bản 146 nếu xong trước khi gom, không thì 147. Không giữ bản 145.
