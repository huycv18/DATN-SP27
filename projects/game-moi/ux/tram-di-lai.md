# Đi lại trong trạm (GD-146, đã làm ở bản 133)

**Trạng thái (2026-12-29): đã làm, bản 133 (commit 4aa19a08), GDM duyệt. Luật hiện hành ở `gdd/he-thong/tram-va-cang.md` A1 và `ux-ui.md` 2.7. File này giữ lại phần phân tích trước khi làm.**

Người viết: gd-ux, 2026-12-28. Đề: `briefs/dot56-am-va-tram.md`. Bản đọc: mã bản 131 (`greybox-web/src/tram/`).

**Kết luận: làm theo hướng GDM (trạm liền mạch, mở nóc tại chỗ, một cỡ camera 5,7), thêm ba chỉnh ở mục 2.**

Cách kiểm: đọc mã, chạy mã trạm không giao diện để đo giây và cửa (đã sửa hết mọi khoang), ghép thử lớp tranh KH05 và Trung tâm bằng script. Chưa đi thử bằng mắt trên cửa sổ game.

## 1. Chỗ rối, theo mức nặng

| # | Mức | Chỗ rối | Bằng chứng |
|---|---|---|---|
| 1 | Nặng | Qua ngưỡng là cả khung đổi sang tranh khác trong 0,3 giây. Nóc phòng mới bật thành phòng, phòng vừa đứng bật thành nóc | `ve.mjs` `drawTram`: cảnh theo `maCanh`, `MO = 0.3`. Nóc các phòng khác nằm sẵn trong lớp `ngoai` của từng cảnh |
| 2 | Nặng | Cùng lúc camera đổi cỡ 5,7 và 5,1 (chênh 12%) trong 0,9 giây, lệch nhịp với đoạn mờ 0,3 giây. Đi từ phòng sang phòng là hai lần phóng thu | `keoKhung`, `RoomCameraSize` 5.1, `RoomCameraSeconds` 0.9 |
| 3 | Nặng | Ngưỡng cửa không có khoảng đệm, đứng mép là đổi qua đổi lại | `phongTai` xét một vòng tường. Đo tuyến Xưởng sang Khoang neo: vào, ra, vào trong 0,3 giây |
| 4 | Vừa | Không biết cửa nào đi đâu. Tên phòng chỉ hiện khi đã ở trong, khi rê chuột, hoặc ở phòng mục tiêu. Trạm không có bản đồ nhỏ, phím M mở bản đồ ngoài không gian | `drawTram` phần `theChu`, `hud.mjs` |
| 5 | Vừa | Dấu mục tiêu nằm ở phòng đích, ra ngoài khung thì ghim mép màn, chỉ xuyên tường, không chỉ cửa phải qua | `drawTram`, `o.mucTieu` |
| 6 | Nhẹ | Người ở phòng vừa rời biến mất ngay trong khi tranh còn đang mờ | `coMat` lọc theo `t.phong` |

## 2. Hướng và ba chỉnh

Đồng ý: trạm liền mạch, phòng vừa rời còn thấy khi đang ở cửa, có khoảng đệm, tên phòng ở cửa, dấu mục tiêu dẫn từng cửa, Cảng đổi cỡ lúc phiên bắt đầu.

| Chỉnh | Vì sao |
|---|---|
| Độ mở nóc không gắn thẳng vào khoảng cách. Khoảng cách chỉ quyết mở hay đóng, còn mờ chạy theo giờ 0,35 giây, đảo chiều được giữa chừng | Gắn thẳng thì đứng yên trước cửa là nóc trong mờ một nửa mãi, hai lớp tranh chồng lên nhau. Đây là suy luận, chưa thử: Dev để một hằng số đổi được hai cách ở cặp phòng đầu |
| "Cửa mở" chỉ làm ở cửa có cánh: KH02, KH05, KH07. Cánh hạ xuống hoặc mờ đi | Năm phòng còn lại chỉ có trụ cửa, không có cánh. Không xin vẽ thêm |
| Đề ghi giữ tốc độ 3,0 u/s. Số đang chạy là đi bộ 1,4 rồi chạy nhẹ 2,3 u/s (GD-124), giữ số đang chạy | `config/chuong-1/ThamSoDon.csv` |

## 3. Luật từng khoảnh khắc ở cửa

Điểm cửa: chỗ đường đi từ Trung tâm tới chỗ E của phòng cắt vòng tường, tính một lần. d: khoảng cách trên sàn từ chân người tới điểm cửa.

Một phòng **mở** khi người đứng trong nó, hoặc d tới cửa của nó nhỏ hơn ngưỡng. Trung tâm cũng là một phòng.

| Khoảnh khắc | Hình và âm |
|---|---|
| Còn xa (d trên 2,5 u) | Nóc đóng, cửa đóng, không chữ |
| Thấy tên (d tới 2,5 u) | Bảng tên phòng bên kia ngay trên cửa. Phòng hỏng thêm dấu hỏng đang dùng |
| Tới gần (d tới 1,8 u) | Cửa mở, tiếng cửa, nóc phòng bên mờ đi trong 0,35 giây, đồ và người trong đó hiện cùng nhịp |
| Đứng giữa ngưỡng | Cả hai phòng cùng mở. Không có gì đổi |
| Vào | Không sự kiện hình nào. Bảng tên cửa ẩn, tên phòng đang đứng giữ như nay |
| Rời xa (d trên 2,4 u) | Phòng phía sau đóng nóc trong 0,35 giây, tiếng cửa đóng |
| Quay lại giữa chừng | Mờ đảo chiều từ độ đang có, không chạy lại từ đầu |

- Đệm: mở ở 1,8 u, đóng ở 2,4 u. Trong khoảng giữa giữ trạng thái cũ.
- Hai cửa gần nhau cùng trong ngưỡng thì mở cả hai. Bảng tên chỉ hiện ở cửa gần nhất.
- Đang hiện lời nhắc E thì ẩn bảng tên cửa, tránh chồng chữ.
- Phím E, lời thoại, vùng đi được giữ nguyên. Chỉ đổi hình.
- Giảm chuyển động: mở đóng đổi ngay, không mờ.
- Cảng ngoài giờ bán như mọi phòng. Trong giờ bán giữ 6,5, đổi cỡ ở lúc phiên bắt đầu.

## 4. Số khởi điểm

| Tham số | Số | Nhãn |
|---|---|---|
| Cỡ camera trong trạm | 5,7 (bỏ 5,1) | PROPOSED |
| Hiện tên cửa | d tới 2,5 u | PROPOSED |
| Mở cửa và nóc | d tới 1,8 u | PROPOSED |
| Đóng lại | d trên 2,4 u | PROPOSED |
| Thời gian mờ nóc | 0,35 giây | PROPOSED |
| Nạp trước cảnh phòng bên | d tới 3,5 u | PROPOSED |
| Bộ nhớ một cảnh phòng đã giải nén | 27 tới 62 MB | đo từ file |
| Đi theo người | giữ `createFollow` đang dùng | đang chạy |

## 5. Dấu chỉ đường

| Đang đứng | Dấu mục tiêu đặt ở |
|---|---|
| Phòng khác phòng đích | Cửa ra Trung tâm, kèm chữ "Tới: <tên phòng>" |
| Trung tâm | Cửa của phòng đích |
| Phòng đích | Chỗ E như nay |

- Một dấu một lúc, dùng hình `tram-muc-tieu` đang có. Ngoài khung thì ghim mép màn về phía cửa đó.
- Giữ rê chuột lên nóc để xem tên và bấm để tự đi.

## 6. Năm lối đi hay dùng

Chọn theo vòng một ngày (giả định, chưa có số đo người chơi). Đo từ chỗ E tới chỗ E.

| Lối đi | Giây | Quãng (u) | Cửa qua | Đổi cả màn hiện nay | Đổi cả màn sau khi sửa |
|---|---|---|---|---|---|
| Buồng ngủ sang Cửa khí (đầu ngày) | 7,2 | 15,4 | 2 | 2 | 0 |
| Cửa khí sang Kho (về trạm) | 5,7 | 12,0 | 2 | 2 | 0 |
| Cửa khí sang Xưởng (về trạm) | 5,8 | 12,1 | 2 | 2 | 0 |
| Xưởng sang Cảng (mở bán) | 7,1 | 15,1 | 1, chỗ E của Cảng nằm trước cửa | 1 | 0 |
| Cảng sang Buồng ngủ (hết ngày) | 7,5 | 16,0 | 1 như trên | 1 | 0 |

Sửa này không rút giây đi, chỉ bỏ đổi cảnh. Lead còn thấy lâu thì đó là việc riêng (tốc độ hoặc nút đi nhanh).

## 7. Rủi ro cho cặp phòng đầu (Trung tâm và Xưởng)

- Nóc nằm trong lớp `ngoai` của cảnh đang đứng, không tắt riêng được. Cách thử: vẽ lớp `san`, `L1`, `sang` của phòng bên đè lên, cắt theo `nocPhong` nới rộng. Phòng phía sau nóc cao 2 u, mép cắt dễ lộ.
- Lớp đèn và bóng đang tính theo một cảnh, mở hai phòng phải gộp hai bộ đèn.
- Ghép thử cảnh Trung tâm đã sửa thấy một mảng nâu phẳng chỗ cửa lên Xưởng (ghép bằng script, bỏ lớp `sang`). Chưa rõ trong game có thấy không, Dev nhìn lại khi quay clip "trước".

## 8. Nghiệm thu clip

Đi Trung tâm sang Xưởng rồi về, thêm một lần đứng giữa cửa và nhúc nhích: không khung nào đổi cả màn, không nhấp nháy, cỡ camera không đổi, đọc được tên Xưởng trước khi vào.
