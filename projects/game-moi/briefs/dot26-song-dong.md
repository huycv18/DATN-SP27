# Đợt 26: không gian sống động

GDM viết 2026-12-24 theo góp ý của Lead sau khi chơi Demo. Mọi số là PROPOSED, thử trên bản web trước, Lead chơi rồi mới sửa GDD.

Lead: "Cần cho các sinh vật, item rơi ra và các đối tác cx có yếu tối trôi hay dập dềnh trong không gian vũ trụ [...] tạo ra lớp môi trường rồi áp dụng chung lên các đối tượng rồi tinh chỉnh theo vật đó", "Nhân vật nên có thêm các trạng thái khi bay, khi đứng, khi tấn công", "Làm giảm tốc độ si chuyển của các sinh vật", "Tăng mật độ và số lượng sinh vật hay tài nguyên", "Khi sinh vật bị bắn và trong quá trình kéo thì nó có đi chậm lại ko?"

## Đang có gì (đọc code 2026-12-24)

| Hỏi | Trả lời |
|---|---|
| Bị kéo có chậm lại không | Có, một mức cố định: Driftmoth 0,5, Skitter Ray 0,7, Sting Krill 0,6, Arc Eel 0,6. Skitter Ray lúc bị kéo vẫn 5,5 u/s, gần bằng người (6 u/s), nên nhìn như không chậm |
| Bị bắn có chậm lại không | Không |
| Yếu máu có chậm lại không | Không |
| Vật có dập dềnh không | Chỉ người chơi. Sinh vật, vật rơi, tàu đứng yên cứng |
| Mỗi chuyến có bao nhiêu (trung bình 8 seed, cả map) | 46 đàn, 181 con. 127 điểm tài nguyên |

## A. Lớp môi trường: trôi và dập dềnh

Một hàm chung cho mọi vật, đọc một bảng hồ sơ. Không viết riêng cho từng vật.

- **Chỉ là hình.** Vị trí mô phỏng, va chạm, tầm nhặt, ngắm và mạng giữ nguyên. Bóng dưới vật đứng yên, vật nhấp nhô trên bóng.
- **Một làn sóng chung:** pha tính theo vị trí trên map cộng lệch riêng từng vật, để các vật gần nhau nhấp nhô nối tiếp chứ không đồng loạt.
- **Mạnh theo khu:** Gần 1, Giữa 1,1, Xa 1,3.
- **Giảm chuyển động** trong Cài đặt: còn 0,3.
- **Tối đa 0,2 u.** Lớn hơn thì người chơi ngắm lệch.

| Hồ sơ | Lên xuống (u) | Chu kỳ (giây) | Xoay | Ghi chú |
|---|---|---|---|---|
| Vật nhỏ rơi ra, vật nhặt | 0,10 | 2,6 | Lắc 12 độ | Lúc mới rơi văng ra 1,2 u/s rồi chậm dần trong 1 giây. Đây là trôi thật, dừng hẳn mới cho nhặt bằng bot |
| Mẫu chết | 0,08 | 3,4 | Xoay chậm 8 độ mỗi giây | |
| Hòm, container | 0,05 | 4,5 | Lắc 4 độ | |
| Quặng, băng, mảnh lớn | 0,03 | 6 | Lắc 1,5 độ | Đang khoan thì rung thêm |
| Driftmoth | 0,14 | 1,8 | Lắc 8 độ | Nhịp vỗ cánh: co ngang 12% |
| Skitter Ray | 0,08 | 2,4 | Nghiêng theo hướng rẽ | |
| Sting Krill | 0,06 | 1,2 | Lắc 6 độ | Mỗi con lệch pha, cả đàn lao xao |
| Arc Eel | 0,07 | 3,0 | Lắc 3 độ | |
| Bất kỳ con nào đang Tê liệt | nhân 1,5 | nhân 2 | Xoay chậm | Trôi mất kiểm soát |
| Tàu ở dock (thương nhân) | 0,04 | 5 | Lắc 1 độ | Chỉ thân tàu, thanh đơn đứng yên |
| Phao | 0,05 | 4 | Lắc 5 độ | |

**Đứng yên hẳn:** xác tàu, vách, cọc neo, trụ cửa khí, Recall Beacon, Oxygen Cache, mọi thứ trong trạm. Phải có thứ đứng yên thì mới thấy vật khác đang trôi.

## B. Sinh vật chậm lại

| Loài | Thường (u/s) | Chạy hoặc đuổi (u/s) | Gia tốc |
|---|---|---|---|
| Driftmoth | 1,5 thành 0,9 | 3,0 thành 2,2 | 6 thành 4 |
| Skitter Ray | 2,0 thành 1,3 | 7,8 thành 5,4 | 20 thành 12 |
| Sting Krill | 2,5 thành 1,6 | 4,5 thành 3,4 | 12 thành 8 |
| Arc Eel | 2,0 thành 1,3 | 4,5 thành 3,4 | 8 thành 6 |

Giữ nguyên: tốc độ của chính cú lao, thời gian báo đòn, Scrapmaw. Đòn đã có báo trước, chậm nữa thì hết nguy hiểm. Skitter Ray giờ chậm hơn người, nên bay thẳng đuổi kịp được, cái khó còn lại là giữ ngắm khi nó đổi hướng.

**Bị bắn và bị kéo:**

| Lúc | Hệ số tốc độ |
|---|---|
| Trúng một phát | 0,5 rồi hồi dần về 1 trong 0,6 giây. Arc Eel 0,7. Trúng liên tục thì tính lại từ đầu, không cộng dồn |
| Máu dưới 70% | 0,9 |
| Máu dưới 30% | 0,7 |
| Đang bị kéo | Bắt đầu bằng hệ số đang có, giảm đều xuống 0,35 khi thanh bắt đầy |
| Nhân các hệ số | Không thấp hơn 0,25 |

Hình đi kèm: trúng đòn thì thân khựng và lóe, nhịp nhấp nhô chậm theo máu, bị kéo thì thân duỗi về phía luồng và giật nhẹ. Scrapmaw không áp.

## C. Đông hơn

| Mỗi chuyến, trung bình | Đang có | Nhắm tới |
|---|---|---|
| Đàn Driftmoth | 12 | 22 đến 26 |
| Skitter Ray (điểm sinh) | 9 | 15 đến 18 |
| Đàn Sting Krill | 16 | 19 đến 22 |
| Arc Eel | 10 | 12 đến 14 |
| Điểm tài nguyên | 127 | 165 đến 185 |

- Tăng nhiều nhất ở khu Gần và Giữa, nơi đang nhân 0,5. Con hiền tăng nhiều, con dữ tăng ít, để map đông lên mà không khó gấp đôi.
- Khu Gần: không thêm Arc Eel, tối đa 1 đàn Sting Krill mỗi chunk.
- Đa dạng không phải bằng loài mới (bốn loài là D-C1-08, đã khóa). Mỗi con lệch cỡ trong khoảng 0,88 đến 1,12 và lệch sáng nhẹ, đàn có con to con nhỏ. Va chạm giữ nguyên.
- Lớp sâu L2, L3 có bóng đàn sinh vật bơi ngang xa xa, dùng lại hình cũ, theo `do-sau-thi-giac.md` mục 7. Mỗi màn 1 đến 2 bóng.
- **Chặn lệch kinh tế:** Cargo vẫn 30 kg nên không mang về nhiều hơn, nhưng chuyến có thể ngắn lại. Bot đo thời gian hết chương trước và sau. Ngắn hơn quá 10% thì hạ kg mỗi điểm, không hạ số điểm.

## D. Dáng nhân vật

Dựng bằng khớp như `dang.mjs` hiện có, hòa giữa hai dáng 0,1 đến 0,2 giây. Danh sách theo clip trong `ho-so-nhan-vat.md` mục 7.

| Nhóm | Dáng | Phải thấy gì |
|---|---|---|
| Đứng yên ngoài không gian | Lơ lửng (có rồi) | Sau 5 giây thêm cử chỉ riêng: Việt vươn vai nhìn xa, Niamh liếc đồng hồ Oxy ở cổ tay |
| Bay | Lấy đà, bay đều, đổi hướng, phanh | Lấy đà thì gập người đẩy tới. Đổi hướng thì thân nghiêng vào cua. Phanh thì chân đưa ra trước, tay dang |
| Dash | Duỗi thẳng như mũi tên | Tay ép sát người, vòi phụt dài |
| Dùng đồ | Tether, Stasis, Rifle, khoan, cắt | Tether: hai chân đạp, người ngả sau, căng dần theo thanh bắt. Stasis: giật mạnh một nhịp. Rifle: giật ngắn từng phát. Khoan: hai tay, rung nhỏ. Cắt: một tay, tay kia che mặt |
| Tương tác | Nhặt, mở hòm, kéo buồng, gọi Recall | Với tay tới vật. Kéo thì người đổ về trước. Recall thì giơ tay lên cao |
| Bị thương | Trúng đòn, choáng, ngạt | Trúng đòn: gập bụng 0,25 giây, bật ngược hướng đòn |
| Ở cảng | Đứng, đi, bưng thùng, giao hàng | Đứng thì có thở. Bưng thùng thì ngả lưng, bước ngắn |

Mô phỏng, tầm, va chạm và thời gian dùng đồ không đổi. Thời điểm bắn không chờ dáng.

## Chia việc

| Ai | Làm | Sau khi |
|---|---|---|
| Tech Lead | A và B, đăng Artifact. Rồi D, đăng tiếp | Ngay |
| gd-world | C: sửa `SpawnProfile`, `SpawnEntry` trong dữ liệu map, đo 100 seed, báo Tech Lead mã commit | Ngay, song song |
| gd-tech | Sửa `combat-driftlife.md`, `ho-so-nhan-vat.md`, `do-sau-thi-giac.md`, `map.md`, tab Enemy, Zone. Chạy lại sim | Lead chơi và gật |

## Phải đạt

1. Đứng yên nhìn màn hình 5 giây: thấy ít nhất ba thứ đang chuyển động khác nhịp nhau, và ít nhất một thứ đứng yên hẳn.
2. Bắn một phát vào Skitter Ray đang chạy: mắt thường thấy nó khựng.
3. Bot bắt mỗi loài 20 lần: tỉ lệ bắt được tăng, nhưng không loài nào quá 95% trừ Driftmoth.
4. Bot đi trọn chương: không lỗi, thời gian hết chương không ngắn hơn quá 10%.
5. Vẽ khung p95 dưới 10 ms ở chỗ đông nhất. Test và cổng đang có đạt.
