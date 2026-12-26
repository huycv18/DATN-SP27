# ART-83: Ingrid và Linh đứng trong trạm (GD-136)

Art Lead viết 2026-12-26. Đề gốc: `projects/game-moi/briefs/dot52-noi-dung-chuong-1.md`, mục GD-136. Hai phiên làm song song: `art-trang-bi` làm Ingrid, `art-viet` làm Linh và ảnh ghép.

**Đích:** vào Xưởng thấy Ingrid, vào Khoang liên lạc thấy Linh, đúng người trong tranh đã duyệt, đứng cạnh Việt không lệch cỡ, không lạc nét.

## Nguồn

Bốn tờ trong `art/C/16-concept-art-v2/nguoi/chinh/`: `turnaround-ingrid-v6.png`, `turnaround-linh-v6.png`, `dang-ingrid-v6.png`, `dang-linh-v6.png`. Chỉ đọc. Mọi thứ mới để ở `art/C/29-nguoi-tram/`.

| Hướng | Lấy từ đâu |
|---|---|
| 3/4 trước | Cắt thẳng hình "3/4" trong tờ xoay. Không qua GPT |
| 3/4 sau | Tờ xoay chỉ có góc sau thẳng. GPT dựng góc này, mẫu là hình "Sau", "Nghiêng" và "3/4" của đúng người đó |

- Góc 3/4 sau là chỗ duy nhất được dùng GPT, GDM cho phép riêng việc này. Mặt gần như không thấy. Đi qua `art/tools/gpt-hang-doi/chay.sh`, `LUOT=1` mỗi phiên, tối đa hai lượt mỗi người.
- Prompt không ghi tên game, tên người. Chỉ đưa hình cắt từ bốn tờ trên.
- Sau hai lượt vẫn sai tóc, đồ, màu hay tỉ lệ thì dừng, dùng hình "Sau" đã duyệt và báo tôi.
- Quay cùng phía: 3/4 trước nhìn về trái dưới như tờ xoay, 3/4 sau nhìn về trái trên. Dev lật ngang để có hai phía còn lại.
- Lật ngang thì chữ trên biển tên ngược. Ở cỡ game không đọc được, chấp nhận.

## Động tác

Cắt lớp từ hình đã duyệt rồi xoay ở khớp, vá phần lộ ra. Không cho GPT vẽ động tác.

| Người | 3/4 trước | 3/4 sau |
|---|---|---|
| Ingrid | Cờ lê lớn (0,80 u, có sẵn ở tờ xoay) dựng cạnh người, đuôi chạm sàn, tay gần nắm cán. Nhấc lên hai nấc | Cũng cờ lê đó, nhấc lên hai nấc |
| Linh | Tay không cầm máy bảng đưa lên chạm tai nghe, đầu nghiêng 3 tới 5 độ. Cẳng tay và bàn tay lấy từ tờ dáng | Đầu nghiêng, tay đưa lên tai nghe nếu cắt được sạch. Không sạch thì chỉ nghiêng đầu |

- Mỗi động tác ba khung: bắt đầu, giữa chừng, tới nơi. Dev chạy xuôi rồi ngược.
- Tay phải thật sự nắm cán cờ lê, ngón nằm trước cán. Bàn tay Linh chạm vành tai nghe, không che mặt.

## File giao

Một file webp mỗi người: `xuat/ingrid-tram.webp`, `xuat/linh-tram.webp`.

| Số | Giá trị |
|---|---|
| Ô | 288 x 288 px, 216 px mỗi u (gấp đôi cỡ game) |
| Điểm chân | x 144, y 270 trong mọi ô, là chính giữa hai bàn chân trên sàn |
| Chiều cao người | Ingrid 205 px, Linh 227 px, đo từ đỉnh tóc hay tai nghe tới chân thấp nhất. Cờ lê không tính |
| Hàng | 0 là 3/4 trước, 1 là 3/4 sau |
| Cột | 0 thân dưới, 1 thân trên lúc nghỉ, 2 tới 4 thân trên ba khung động tác |
| Tổng hai file | Dưới 400 KB, mở ra dưới 10 MB (2 x 1440 x 576 là 6,6 MB) |

- Chồng cột 0 rồi cột 1 phải ra đúng hình đứng nghỉ. Dev nhấc thân trên lên xuống 1 tới 2 px để thở, nên thân dưới vẽ lấn lên trên đường cắt ít nhất 8 px. Cắt ở thắt lưng.
- Cờ lê thuộc thân trên. Lúc nghỉ đuôi cờ lê chạm sàn, thở lên 2 px không được thấy hở.
- Không vẽ bóng đổ dưới chân, Dev dùng bóng như Việt. Tách nền sạch, không viền sáng của giấy.
- Trong Xưởng có đèn cam, nên không nướng thêm ánh sáng vào hình. Giữ màu tranh duyệt.

## Ảnh cho GDM duyệt

`to-duyet.png`, phiên `art-viet` ghép: hai khung 16:9 cạnh nhau.

1. Xưởng KH05 đã sửa: Ingrid cạnh bàn máy, Việt cách khoảng 1 u.
2. Khoang liên lạc KH06 đã sửa: Linh cạnh bàn điện đài, Việt cách khoảng 1 u.

Nền là cảnh thật trong game (`projects/game-moi/greybox-web/anh/canh/KH05-da-sua`, `KH06-da-sua`), Việt là hình thật trong game (`anh/nhan-vat/viet-tram-2d.webp`, 101 px mỗi u, hàng 0). Đúng cỡ camera trong phòng, có bóng dưới chân. Người không che nút hay lối đi. Thêm một dải nhỏ bên dưới: mỗi người hai hướng, đủ khung động tác, phóng to.

Mỗi phiên làm thêm `so-<người>.png`: tờ xoay đã duyệt đặt cạnh hình cắt, cùng chiều cao, để soi sai khác.

## Đạt khi

- Nhìn `so-*.png` không thấy khác người: tóc, kính, tạp dề hai quai chéo, cuộn dây của Ingrid. Tai nghe, khăn có dải sóng, áo chần, máy bảng của Linh.
- Thu về cỡ game vẫn đọc ra ai là ai và động tác gì.
- Phép kiểm nhỏ đọc lại hai file: cỡ ô, điểm chân, chiều cao, cột 0 chồng cột 1 không hở khi nhấc 2 px, dung lượng.

Không đụng `greybox-web/`, `tools/`. Không commit, báo tôi soi trước. Lệnh nặng quá một phút thì chia nhỏ.

## Bàn giao Dev (Art Lead soi đạt 2026-12-26, GDM duyệt cùng ngày)

- Hình: `art/C/29-nguoi-tram/xuat/ingrid-tram.webp` (101 KB), `linh-tram.webp` (49 KB). Khuôn ô như bảng ở mục File giao. Kiểm lại: `python -B -X utf8 kiem.py xuat/ingrid-tram.webp xuat/linh-tram.webp`, đứng ở `art/C/29-nguoi-tram/`.
- **Viền ngoài vẽ bằng mã, không có sẵn trong hình.** Chồng thân dưới và thân trên vào một canvas trước, rồi làm viền từ bóng của cả người, như hàm `chup` trong `src/nhan-vat/index.mjs`: 12 bản dời 2,2 px màn hình, màu `VIEN` `#1F2238`. Làm viền riêng từng lớp sẽ thành vạch đen ngang bụng. Ảnh `to-duyet.png` đã có viền này.
- Động tác chạy cột 2, 3, 4 rồi về 3, 2, 1, mỗi khung khoảng 0,12 giây, giữ cột 4 khoảng 1 giây (GDM). Linh từ cột 2 sang cột 3 tay đi khá xa, nhìn giật thì bỏ cột 2.
- Cờ lê của Ingrid cần chỗ rộng, không để đâm vào bàn máy. Lật ngang thì cờ lê đổi bên.
- Chỗ đứng trong ảnh duyệt: Ingrid x -1,21 z 9,45 (lật ngang), Linh x -0,55 z -6,35.
- Còn thấy: Việt là model nhìn từ trên xuống, hai người này là tranh nhìn ngang tầm mắt. Đứng cạnh nhau hơi khác góc, chấp nhận vì nhân vật phụ là 2D.
