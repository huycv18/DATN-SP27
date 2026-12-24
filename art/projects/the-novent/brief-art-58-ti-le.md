# ART-58: đưa đồ vật về đúng tỉ lệ với người

Art Lead giao 2026-12-24. Lead: "tỉ lệ kích thước đồ vật và người đang lệch nhau hay do người bé đi? ví dụ cái ghế to khổng lồ còn to hơn cả người". **Đi trước FigCraft và mọi hình khác.**

Bảng cỡ chuẩn: `../projects/game-moi/ban-giao/art/ti-le-do-vat.md`. Việt 1,0 u, Niamh 0,80 u. **Người, camera, vách, cửa, sàn giữ nguyên. Chỉ thu đồ đạc.**

## Cách hiểu bảng

- Vật đứng có chân nhỏ (ghế, tủ, Beacon, Cache): theo **chiều cao trên màn.**
- Vật dạng hộp (hòm, kho, buồng, bàn): theo **bề ngang hoặc chiều dài khối.** Trên màn hộp cao hơn số trong bảng vì thấy cả mặt nắp, như vậy là đúng.
- Thu đều hai chiều, không bóp méo hình.
- **GDM xác nhận cách hiểu trên.** Ghế trên màn tối đa khoảng 0,8 u, tính cả mặt ngồi. Trụ cửa khí không thấp hơn 1,5 u, phải nhìn ra là cổng.
- Gặp món ngoài bảng bị lệch thì sửa luôn theo câu hỏi "Việt có dùng được nó không", ghi vào bảng chân đế.

## Art Lead đã đo, trên màn, đơn vị u

| Vật | Ngang x cao đang có | Đích | Hệ số |
|---|---|---|---|
| SLV-104 hòm kỹ thuật vỡ | 1,00 x 0,94 | ngang 0,8 | 0,80 |
| SLV-111 hòm Seed | 1,08 x 1,10 | ngang 0,75 | 0,69 |
| SLV-112 kho Seed gia cố | 1,70 x 1,40 | ngang 1,1 | 0,65 |
| Buồng ngủ đông, ba hình | khối dài 1,6, rộng 0,8 | dài 1,4 | 0,875 |
| Recall Beacon | 1,27 x 1,94 | cao 1,6 | 0,82 |
| Oxygen Cache | 0,79 x 1,11 | cao 0,8 | 0,72 |
| Trụ cửa khí Ember ENV-13 | cao khoảng 2,5 | cao 1,5, chân giữ | cắt bớt đoạn giữa thân |
| Ghế C7, hai cái | cao khoảng 1,5 | cao 0,7 | đo lại |

Chưa đo: tủ đồ C1, bệ nhật ký C3, trụ nguồn C5, bàn máy C6, bàn lái, bệ M3, ổ V1 ở C7, đồ ở cảng, cọc neo, phao. Vật nào lệch quá 15% thì sửa.

## Chia việc

**1. `art-scrapmaw`: đồ trong Station Cinder và buồng ngủ đông.**
- C3 và C7 phần lớn đã là lớp rời, thu nhỏ rồi đặt lại. Tủ đồ C1 và bàn máy C6 còn dính nền thì tách ra.
- Chỗ trống sau khi thu, kể cả bóng đổ vẽ sẵn trên sàn, vá bằng mảng sàn và vách sạch như cách làm phòng C6.
- Giữ chỗ tựa vách. Ghế giữ khoảng cách hợp lý tới bàn lái. Phòng trống hơn thì để trống, không thêm đồ.
- Thêm vào `cinder-trong/ghi-chu.md` và `tram/ghi-chu.md` một dòng: "Đồ đạc trong tranh chưa đúng tỉ lệ với người, xem `ti-le-do-vat.md`". Không vẽ lại tranh.

**2. `art-trang-bi`: ba hòm** SLV-104, 111, 112. Xuất lại theo cỡ mới từ ảnh gốc, nét viền dày bằng các vật khác trên màn. Icon giữ nguyên.

**3. `art-viet`: phần còn lại.** Beacon, Cache, phao, cửa khí và cọc neo ở bến Ember, đồ ở cảng, và hình nền màn kết chương. Kết chương: phóng Việt và Niamh cho khớp phòng, mặt bàn ngang hông Việt. Nhìn không tự nhiên thì bỏ người.

## Giao

- Hình giữ tên file cũ. Khai báo cập nhật `pxPerU`, `anchorUp`, `base`, `foot`, `h`.
- **Bảng chân đế mới:** `C/17-demo-web/chan-de-moi-<nhóm>.md`, mỗi vật: mã, phòng, tâm x và z, dài, rộng, cao, số cũ và số mới. gd-world và Tech Lead sửa va chạm theo bảng này.
- **Tờ kiểm** `C/17-demo-web/to-kiem-ti-le-<nhóm>.png`: Việt đứng sát từng vật ở đúng 83 px mỗi u, hàng trên là cỡ cũ, hàng dưới là cỡ mới. Với phòng thì chụp cả phòng có Việt.
- Tự hỏi với từng vật: Việt ngồi vừa ghế không, với tới mặt bàn không, nằm vừa buồng không, ôm nổi hòm không.

Không sinh ảnh, không mở trình duyệt, không sửa `greybox-web/src/`, không commit. Gửi tờ kiểm cho Art Lead trước.
