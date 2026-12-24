# File cảnh PhotoCraft (GD-113, đợt 30)

Người viết: Tech Lead, 2026-12-25. Người đọc: Art Lead, gd-world. Dựng gì ở đâu thì xem `boi-canh-tung-noi.md`.

**Cách làm:** mở `file-craft/PhotoCraft/canh/<mã>.pcraft`, dựng, bấm lưu. Demo đang mở tự đổi hình sau khoảng 1 giây, người chơi đứng nguyên chỗ. Không sửa code.

**Cho Lead, trên máy này:**
- Mở Demo ở `http://127.0.0.1:8797/greybox-web/` (thẳng vào Station Cinder: thêm `?map=cinder`). Để tab đó mở là thấy đổi ngay.
- Lưu đè đúng file đang mở trong `file-craft/PhotoCraft/canh/`, bằng Ctrl+S. Đổi tên hay lưu chỗ khác thì Demo không thấy.

Máy chủ Demo (mục "greybox" trong `.claude/launch.json`) phải đang chạy thì mới tự nạp. Không chạy thì gõ `node tools/canh/xuat.mjs C1` trong `projects/game-moi`.

| Việc | Luật |
|---|---|
| Tỉ lệ | 108 px một u. Người cao 1 u có mẫu trong nhóm Hướng dẫn |
| Một món | Một lớp, hoặc một nhóm con nằm ngay dưới nhóm lớn. Nhóm con được gộp lúc xuất, trong file vẫn giữ đủ lớp |
| Ảnh | Bóng, sáng của món để trong nhóm con của món đó. Hòa trộn giữa hai món khác nhau không ra game, trừ nhóm Ánh sáng luôn cộng sáng |
| Thứ tự | Trong `Sàn` và các lớp sâu, lớp trên che lớp dưới. Trong `L1 Đồ`, game tự xếp trước sau theo chân món |
| Chân món | Tự đoán chân vuông từ khung hình. Món dài hoặc sát vách thì ghi vào tên: `Kệ [3,3x0,7 cao 1,6]`, là dài theo trục X, sâu theo trục Z, cao, tính bằng u |
| Đèn chớp | `Đèn cứu hộ (chớp 3)`: 3 giây một lần, mỗi lần sáng tối đa 1 giây |
| Màn hình, LED đuổi | Nhóm con tên `Màn sơ đồ (chạy 2)`: các lớp trong nhóm hiện lần lượt từ dưới lên, hết một vòng trong 2 giây. Lớp tên bắt đầu bằng `Nền` luôn hiện, dùng cho thân máy |
| Quạt, radar | `(quay 6)`: quay quanh tâm hình, 6 giây một vòng, mặt hướng về người xem. `(quay nằm 6)`: hình nằm trên sàn. Chỉ để phần quay trong lớp đó, trụ đỡ là món khác |
| Bóng trên sàn | Đặt lớp tên `Bóng sàn` trong nhóm con của món. Dời món thì bóng đi theo, và luôn nằm dưới chân người. Tô màu tối với độ đục thấp, chế độ hòa trộn không ra game |
| Giới hạn động | Mỗi khung hình tối đa sáu chỗ động, lấy chỗ gần giữa màn nhất, còn lại đứng yên. Chu kỳ dưới 1 giây tự nâng lên 1 giây. Bật Giảm chuyển động thì mọi thứ đứng yên và đèn sáng đều |
| Nhân bản | Hai món cùng hình dùng chung một file ảnh |
| Lớp tắt | Không xuất |
| Tên `PH-C1_...` | Vách và trụ có sẵn. Giữ nguyên tên để vách chung hai phòng và cửa đóng mở còn chạy đúng |

## Vùng, hẻm, cụm mốc: file thu nhỏ và kho món

Vùng rộng tới 157 u không vừa một file ở 108 px mỗi u. Nên file `VG1` đến `VG8` (18 px mỗi u), `HM1` đến `HM4`, `LM-...` (12 đến 54 px mỗi u, ghi ở tên lớp Mốc) chỉ để **đặt vị trí**.

1. Vẽ món ở 108 px mỗi u, lưu thành `file-craft/PhotoCraft/canh/mon/<mã>.pcraft`, ví dụ `mon/DEC-002-a.pcraft`. Mỗi file một món, để nền trong suốt.
2. Trong file vùng, thả hình của món đó vào đúng nhóm, thu nhỏ theo tỉ lệ file, đặt tên lớp bắt đầu bằng mã: `DEC-002-a`. Nhân bản thì PhotoCraft tự thêm "copy", vẫn chạy.
3. Lưu. Game lấy hình gốc trong kho, đặt đúng tâm và đúng bề ngang của hình thu nhỏ. Sửa file trong kho thì mọi vùng dùng món đó đổi theo.

| Điều cần biết | |
|---|---|
| Phóng to, thu nhỏ | Được. Xoay và bóp méo thì chưa, lệnh xuất sẽ báo |
| Món động trong kho | Chưa được: kho chỉ lấy hình tĩnh. Đèn, màn động thì đặt thẳng trong file vùng |
| Chưa có trong kho | Game tạm dùng hình thu nhỏ, sẽ mờ |
| Ranh màu trong Hướng dẫn | Trắng là ranh vùng ở mặt chơi. Vàng cho `L2 Gần`, cam cho `L3 Giữa`, hồng cho `L4 Xa`. Lớp sâu trôi chậm nên phải đặt trong ranh của lớp mình thì người chơi mới thấy khi đang ở trong vùng |
| Vật cản đỏ | Chụp ở seed 267. Trong cụm mốc thì seed nào cũng vậy, chỗ khác đổi theo seed |

**Cảnh kín:** đường trắng `Phải vẽ kín tới đây` trong nhóm Hướng dẫn là chỗ xa nhất màn hình nhìn tới khi người đi khắp phòng (camera dừng ở đường vàng `Biên camera`). Trong đường trắng không được còn chỗ trống. Phần ngoài vách phòng vẽ vào nhóm `Ngoài vách`, luôn nằm dưới sàn và vách. Chưa vẽ thì game tạm lấp bằng vỏ tàu tối.

**Tự kiểm một cảnh, một lệnh** (đang giữ khóa xuất, chạy trong `projects/game-moi`):

`node tools/canh/kiem-vung.mjs VG1`

Lệnh này xuất, quét chỗ trống ở khoảng 250 chỗ đứng, đo thời gian vẽ, cân dung lượng, in ĐẠT hoặc RỚT từng dòng, rồi lưu ba khung thật 1920 x 1080: chỗ trống nhất và hai chỗ xa nhau nhất. Vừa xuất xong thì thêm `--khong-xuat`. Mất khoảng 15 đến 50 giây. Mã `SLV-...` hiện trong ảnh là chữ của chế độ đo, người chơi không thấy.

**Mép khổ giấy:** ngoài trời, hình chạm mép khổ giấy tự tan dần 1,5 u lúc xuất, trừ nhóm L1.

**Không được bỏ:** lớp `Mốc x;z` trong nhóm Hướng dẫn. Cắt hay nới khổ giấy đều được, vị trí tính theo mốc này.

**Va chạm không đi theo món.** Dời một dãy tủ có va chạm thì khung va chạm vẫn ở chỗ cũ (màu đỏ trong Hướng dẫn). Cần đổi thì báo gd-world và Tech Lead.

Bóng đang vẽ liền vào sàn, ví dụ bóng dãy tủ trong `PH-C1_nen`, không đi theo món. Vẽ lại sàn thì tách thành lớp `Bóng sàn`.
