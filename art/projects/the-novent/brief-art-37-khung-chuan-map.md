# Brief ART-37 - Khung chuẩn map 1920 x 1080 (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Phiên `art-bai-vo`, một mình vẽ cả khung. GD-108. Lead: "Chốt được style của nhân vật rồi, giờ chúng ta sẽ dựa vào style này để bắt đầu làm map, bối cảnh".

**Mục tiêu:** một khung đúng góc và cỡ trong game, nhìn ra cùng một người vẽ với Việt và Niamh, mà người vẫn nổi trước cảnh. Lead gật khung này thì mới vẽ hàng loạt.

**Đọc trước:**
- `../projects/game-moi/briefs/dot22-map-boi-canh.md`
- `huong-style-moi.md` mục Vật thể cấu trúc, `luat-di-net.md` tám luật, `style-guide.md` mục 3 (màu để dành), `quy-cach-file-giao.md`
- `../projects/game-moi/ban-giao/art/quy-cach-nap-hinh.md` và dòng ENV-01, 03, 04, 07, 08, 09, 24 ở `object-nen-va-map.md` cùng thư mục
- `../tools/ve-bang-artcraft.md`

**Xem:** `C/05-nhan-vat/art-35/cap-manga.png` (mẫu nét), `C/06-moi-truong/art-34/ghep-thu.png` (khung cũ, Lead chưa duyệt), `C/06-moi-truong/art-37/ref-art34-trong-game.png` (hình cũ chạy trong game: vỏ tàu vẫn giống cái thùng).

## Giữ và sửa so với khung cũ

| Phần | Làm gì |
|---|---|
| ENV-01 nền trời | Dùng bản b, tắt nhóm vành tàu vì trong game bị các lớp trên che hết. Chỉ giữ mảng màu lớn và sao |
| ENV-03 vỏ tàu | Vẽ lại hai texture. Khung cũ giống tòa nhà vì đường chia zíc zắc đều và nắp vuông lặp mỗi ô. Thay bằng tấm vỏ lớn lệch cỡ, đường ghép cong dài như thân tàu, 1 đến 3 đường mỗi mặt, trống ít nhất 70% |
| ENV-04 mép rách, mới | Một mảnh trái hoặc phải 2 u gắn vào khối: vết gãy lớn 2 đến 3 cạnh thẳng, lòng tối, mép sáng hơn một bậc. Không răng cưa, dây, khung. Cả khối chỉ một chỗ này |
| ENV-07 thiên thạch | Đọc tốt trong game, giữ dáng, đi lại nét. Đá ngả tím, vỏ tàu ngả lam thép. Điểm neo `anchorUp` là 320, ghi vào `ghi-chu.md` |
| ENV-08 vành tàu mẹ, mới | Hình duy nhất cho biết đây là tàu mẹ, nên dáng cong của vành và ba xương sườn phải nhận ra được sau khi nhòe, phủ sương ở L4. Mảng khối to, không nét |
| ENV-09 tấm vỏ rách, mới | Trong game lớp này đang là khối xám dày đặc, tranh chỗ với L1. Vẽ mảng to, gần như không nét, tương phản trong hình thấp. File giao vẫn đủ sáng theo quy cách, phần tối do code. Trong khung đặt 3 đến 5 mảnh ở L2, L3, chừa khoảng trống lớn quanh người. Trên khung phải tối hơn L1 rõ, chưa đủ thì ghi trần sáng L2 đề nghị |
| ENV-24 hòm kỹ thuật vỡ, mới | Một cái ở L1, cỡ đúng 1 x 0,7 x 0,6 u. Sáng hơn vỏ tàu rõ rệt, không dùng màu để dành |
| Nhân vật | Việt, Niamh mặc EVA, cao 108 px, lấy ở `C/05-nhan-vat/art-38/`. Chưa có bản hoàn thiện thì dùng mẫu đồ Lead đã gật |

## Nét cho đồ cứng
- Mực `#0A0D22`, viền ngoài 1, nét trong 1/2 đến 1/3. Mỗi nét có chỗ dày chỗ thót, mép hơi gai, góc hơi lố hoặc hở như tay kẻ. Không dùng nét đều.
- Ở cỡ 1920 x 1080, viền khối mảnh hơn viền nhân vật.
- Luật 7: đường ghép tấm là nét đôi đứt quãng. Luật 8: vài vết xước chéo ở một góc. Không gạch bóng, không rải nét cho đều.
- L2 rất ít nét, L3, L4 và nền trời không nét.

## Ánh sáng khi ghép
Texture khối vẽ đều sáng, sprite sáng từ trên trái. Khi ghép thì giả lập phần của code: mặt trái 82%, mặt phải 56%, sương, nhòe, trần sáng, bão hòa từng lớp theo `../projects/game-moi/gdd/he-thong/do-sau-thi-giac.md` mục 3. Bóng người và bóng khối rơi xuống mảnh L2.
Đáy và mặt phải khối phải đọc được tới đâu là hết. Sửa bằng màu texture và mép sáng trước. Không đủ thì ghi tỉ lệ mặt phải đề nghị vào báo cáo, không tự đổi số của code. Số mảnh L2, L3 trong khung cũng ghi vào báo cáo để Tech Lead chỉnh mật độ.

## Đầu ra, `C/06-moi-truong/art-37/`
| File | Là gì |
|---|---|
| `khung-chuan.png` | 1920 x 1080 |
| `so-sanh.png` | Khung cũ và khung mới cạnh nhau, cùng cỡ |
| `thu-480-xam.png` | Khung mới thu về 480 px, chuyển xám |
| `khung-chuan.pcraft`, `.psd` | File gốc, mỗi món và mỗi lớp L một nhóm có tên |
| `giao/`, `nguon/` | PNG từng món đúng tên và cỡ theo quy cách, file `.vectorcraft` của món đó |
| `ghi-chu.md` | Bảng mã màu, điểm neo, số đo, dưới 40 dòng |

## Đạt khi
1. Ở `thu-480-xam.png`, thứ thấy đầu tiên là người, rồi hòm ENV-24, rồi mới tới cấu trúc. Kèm số chênh độ sáng của từng thứ với vùng quanh nó.
2. Nhìn một lần biết khối chặn tới đâu, và khối là vỏ tàu.
3. Texture lặp 3 x 3 không thấy đường nối.
4. File gốc qua bốn bước ở `quy-cach-file-giao.md`.

**Giới hạn:** vẽ bằng VectorCraft, PhotoCraft bản dòng lệnh. Không ảnh gen. Tự soi một lần. Không sửa file ở `art-34`, `art-35`, `art-36`, không ghi vào `greybox-web/`, không commit, không push. Vướng luật thì hỏi Art Leader một lần, gộp câu.
