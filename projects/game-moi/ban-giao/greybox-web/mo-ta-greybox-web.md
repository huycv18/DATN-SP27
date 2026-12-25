# Greybox web: mô tả cho Dev

GD-088, gd-world viết ngày 2026-12-23. Dữ liệu đi kèm: `greybox-map.json` (`LayoutVersion` 13). Cổng kiểm: `tools/kiem-greybox.mjs`.

## 1. Tóm tắt

Dựng một bản bay thử trên trình duyệt bằng khối thô. Người chơi rời cửa khí, bay vào bãi vỡ, né hazard, rồi về trước khi hết Oxy. Bản này để trả lời ba câu:

1. Map có dễ lạc không?
2. Khoảng cách và lối đi có vừa không?
3. Một chuyến có nhịp không?

| Mốc | Dựng gì | Xong khi |
|---|---|---|
| 1 | Vành đai ngoài theo map dự phòng, 12 x 8 chunk | Bay hết một chuyến, về được, xuất được số đo |
| 2 | Nội thất Station Cinder, 64 x 24 u | Đi từ C1 tới C7, mở D1, D2, D3 bằng phím giả lập |
| 3 | Map ghép theo seed từ kho 16 chunk | Cùng seed ra cùng map, 5 seed mẫu trong JSON khớp từng ô |

Mô tả này chỉ nói về map và chế độ bay thử. Trong chế độ đó Driftlife là khối đứng yên. Phần chơi một mình trọn chương 1 xem `greybox-web/CHOI-MOT-MINH.md`.

Code web là đồ thử, không chuyển sang Unity. Thứ mang sang Unity là file JSON, nên đừng chép số vào code.

Từ dùng trong file này:

| Từ | Nghĩa |
|---|---|
| u | Đơn vị độ dài. 1 u bằng 1 đơn vị Unity. Nhân vật cao 1 u |
| Chunk | Khối map 40 x 24 u dựng sẵn, ghép lại thành map. Người chơi không được nhận ra ranh giữa hai chunk |
| Cổng | Khoảng mở 8 u ở giữa một cạnh chunk |
| Marker | Điểm có thể đặt tài nguyên, Driftlife, hazard hay Beacon |
| Node | Tài nguyên nằm ở một marker |
| Recovery Corridor | Dải dọc rìa tây của map. Vào đó là về được trạm |
| Recall Beacon | Điểm thoát thứ hai, nằm sâu trong map |
| Driftlife | Sinh vật trong bãi vỡ |
| Station Cinder | Trạm chết, có scene riêng. Lối vào nằm ở map ngoài |
| L0 đến L4 | Năm lớp sâu. Chỉ L1 có gameplay |

Nhãn của mọi con số:

| Nhãn | Nghĩa | Dev được làm gì |
|---|---|---|
| LOCKED | Đã chốt | Không đổi |
| PROTOTYPE, REFERENCE | Số để thử, số tham khảo | Cho chỉnh khi chạy, mặc định giữ nguyên |
| PROPOSED | gd-world hoặc vai khác đề xuất, chưa ai chốt | Như trên |
| TBD | Chưa có số | JSON ghi `null`, lấy số tạm ở bảng `TempValues` |

Nhãn của từng trường nằm ở bảng `FieldStatus` trong JSON.

## 2. Hướng kỹ thuật và tọa độ

**Đề xuất:** Canvas 2D, ES module, không bước build, đúng hướng Tech Lead đã chọn ở `greybox-web/KIEN-TRUC.md`. Camera là orthographic cố định góc nên chỉ cần một công thức chiếu, không cần engine 3D. Va chạm chỉ có tròn với tròn và tròn với hộp xoay, tự viết được. Dev đổi hướng cũng được, miễn đọc đúng JSON.

### 2.1 Trục

- Mặt phẳng chơi là XZ. Mọi cặp số trong JSON là `[x, z]`.
- **GDD `map.md` ghi mặt bằng bằng x và y. Cột y ở đó chính là z ở đây.**
- +X là đông, đi xa trạm, lên phải màn hình. +Z là bắc, lên trái màn hình.
- Gốc map: x = 0 ở cửa khí, z = 0 ở rìa nam. Map phủ x từ 0 đến 240, z từ 0 đến 96.
- Gốc chunk là góc có x và z nhỏ nhất. Trong chunk x từ 0 đến 40, z từ 0 đến 24.
- Đổi từ chunk ra map: `X = cột * 40 + x`, `Z = hàng * 24 + z`. Cột 0 sát trạm. Hàng 0 là Nam, 1 là Giữa, 2 là Bắc.
- Góc tính bằng độ. 0 là +X, 90 là +Z, dương là quay từ +X sang +Z.

Ví dụ: cửa khí ở `[0, 36]`. Trong Unity là `(0, 0, 36)`. Marker `G-X01:R1` có `LocalPosition` là `[16, 18.5]`, chunk nằm ở cột 1 hàng 2, vậy trên map nó ở `[56, 66.5]`.

| Nơi dùng | Vị trí | Góc |
|---|---|---|
| Unity | `(x, h, z)` | `eulerAngles.y = -góc` |
| Canvas 2D | Công thức 2.2 | Tính bốn đỉnh hộp trên XZ rồi mới chiếu |
| three.js, nếu dùng | `(x, h, -z)`. Thiếu dấu trừ là map bị lật gương | `rotation.y = góc` đổi ra radian |

### 2.2 Camera

Orthographic, góc xoay `(45, 45, 0)`, size 5. Màn 1920 x 1080 thấy một vùng 17,8 x 14,1 u trên mặt phẳng chơi. Với C là tâm nhìn, h là độ cao:

```
sx = 960 + ((x - Cx) - (z - Cz)) * 76.4
sy = 540 - ((x - Cx) + (z - Cz)) * 54 - h * 76.4
```

Camera bám người chơi bằng SmoothDamp 0,25 giây, vùng chết 1 u (PROPOSED, lấy từ số bám của camera co-op). Số nằm ở bảng `Camera`, chỉnh được khi chạy.

### 2.3 Năm lớp sâu

| Lớp | Độ cao h (u) | Parallax | Sương | Trần độ sáng | Trôi tối đa (u/s) | Đổ gì vào |
|---|---|---|---|---|---|---|
| L0 | 2,5 đến 4 | 1,25 | 0% | 35% | 0 | 0 đến 2 mảnh mỗi màn, che tối đa 15% màn |
| L1 | 0 | 1 | 0% | 100% | 0 | Toàn bộ gameplay |
| L2 | -2,5 đến -1,5 | 0,85 | 15% | 60% | 0,3 | Phủ 4, 8, 12% theo khu Gần, Giữa, Xa. Ember Mooring 25% tính cả sàn bến |
| L3 | -5 đến -4 | 0,65 | 45% | 40% | 0,2 | Phủ 6, 12, 14% theo khu. Ember Mooring 6% |
| L4 | -12 đến -8 | 0,4 | 75% | 25% | 0,1 | 1 đến 2 khối lớn mỗi màn |
| Sky | xa vô cùng | 0,05 | - | - | - | Chấm sao |

Số là PROTOTYPE. Riêng luật chỉ L1 có gameplay là LOCKED: tắt L0, L2, L3, L4 đi thì đường bay và va chạm phải y nguyên.

Công thức parallax, với P là vị trí mảnh, A là tâm chunk chứa nó, C là tâm nhìn, k là hệ số của lớp:

```
vị trí vẽ so với tâm màn = chiếu((P - A) - k * (C - A))
```

Không nhân thẳng C với k. Làm vậy thì mảnh nền ở đầu xa của map lệch khỏi chỗ đặt tới gần trăm u.

Mảnh nền không có trong JSON. Dev tự rải theo seed từ `LayerCoverage`. Hai mảnh bắt buộc nằm ở `LandmarkDecor`: sàn bến ở L2 ngay dưới cửa khí và đèn nháy trên vỏ Cinder.

Cửa khí có hai trụ ở L1, là vật cản, khai ở `Obstacles` của mốc `LM-AIRLOCK`, `Center` tính từ `Position` của mốc (PROPOSED, `map.md` 2.11). Mỗi trụ 0,8 x 0,7 u, cao 0,75 u, tâm ở (0,4, 33,65) và (0,4, 38,35), lòng 4 u. Tâm lệch 0,4 u về phía đông để mặt tây trụ nằm đúng mép Corridor: đặt ở x = 0 thì Corridor chỗ đó còn 5,6 u, dưới 6 u. Trụ không nằm trong chunk nên luật cổng chunk rộng 8 u không áp cho nó, nhưng phép đo map ghép (K9) có tính nó.

**Nền theo khu** (PROPOSED, `do-sau-thi-giac.md` mục 5, số ở `VisualDepth.csv`). `LayerCoverage` có một dòng cho mỗi khu: `outer_belt_near`, `outer_belt_mid`, `outer_belt_far`. Khu tính theo cột ở `ColumnDepthTags`, ô ngoài map lấy khu của cột gần nhất.

| Khu | Cạnh dài mảnh L2 | Cạnh ngắn so với cạnh dài | Số mảnh một cụm |
|---|---|---|---|
| Gần | 2 đến 5 u | 0,4 đến 0,8 | 1 |
| Giữa | 4 đến 12 u | 0,2 đến 0,35, ra dáng thân tàu dài | 1 |
| Xa | 2 đến 8 u | 0,6 đến 0,9 | 3 đến 6 |

Mảnh là đá thì vẽ khối nhiều cạnh, không vẽ hộp. Chừa trống 1,5 u quanh mốc nhìn (mục 8.3).

**Rải L2 để không thành sàn nhà** (cỡ mảnh ở luật 3 giờ chỉ dùng cho Ember Mooring, PROPOSED, GD-095, bảng `LayerScatter`). Bản đầu rải đủ mức phủ (lúc đó 40%) rồi mới đặt thêm sàn bến 160 u2, các mảnh lại được chồng lên nhau, nên khu xuất phát nhìn như một mặt sàn. Sửa bằng bốn luật:

1. Sàn bến giữ nguyên, nhưng **tính vào** 25% của Ember Mooring. Đặt sàn bến trước, rồi rải phần còn thiếu.
2. Các mảnh không chồng nhau, không chồng sàn bến, cách nhau ít nhất 0,4 u tính từ mép tới mép. Khe đó nhìn xuống L3, L4 hoặc vực.
3. Cạnh dài mỗi mảnh: 60% từ 1 đến 1,6 u, 30% từ 1,6 đến 2,4 u, 10% từ 2,4 đến 3 u. Cạnh ngắn bằng 0,5 đến 0,9 cạnh dài, không dưới 0,8 u. Xoay tự do.
4. Đặt hỏng 200 lần liên tiếp thì dừng, chấp nhận thiếu vài phần trăm.

Thử 50 lần mỗi khu với mức phủ cũ 25% và 40%: Vành đai ngoài đạt trung bình 25,0% trên mức 25%, thấp nhất 23,4%. Ember Mooring đạt 40,1% trên mức 40%, thấp nhất 39,6%. Số đo lúc mảnh đứng yên. L2 trôi tối đa 0,3 u/s nên khe có lúc hẹp lại, muốn giữ khe thì cho các mảnh gần nhau trôi cùng hướng và cùng nhịp. Luật bóng không đổi: bóng rơi vào khe thì lấy mặt L3 nếu còn trong 5 u, không có thì bỏ bóng.

### 2.4 Bóng

Mỗi vật ở L1 đổ một bóng thẳng xuống mặt đầu tiên gặp trong 5 u: L2, hoặc L3 nếu bên dưới không có L2. L4 không nhận bóng. Gọi d là khoảng cách từ mặt phẳng chơi tới mặt đó. Số là PROTOTYPE, nằm ở `ShadowVisualProfile`.

| Thông số | Công thức | d = 2 | d = 4,5 | d trên 5 |
|---|---|---|---|---|
| Cỡ so với bề rộng vật | max(0,4, 1 - d / 8) | 75% | 44% | Không có bóng |
| Độ đậm | max(0,12, 0,6 x (1 - d / 6)) | 40% | 15% | Không có bóng |
| Độ nhòe | 1,5 px x d | 3 px | 6,75 px | |
| Lệch vị trí | 0,16 x d theo +X, 0,16 x d theo -Z | 0,32 u | 0,72 u | |

- Quanh người chơi có thêm một vòng màu bán kính 0,4 u ở mặt phẳng chơi và một vạch đứt nối xuống bóng.
- Bên dưới không có mặt nhận thì chỉ còn vòng màu và một dấu mờ hướng xuống.
- Bay từ mặt nhận này sang mặt khác thì chuyển bóng trong 0,2 giây (TBD, số tạm).
- Bóng chỉ là hình, không ảnh hưởng va chạm.

## 3. Khối greybox

Mỗi loại một hình, một màu. Màu và cỡ khối là PROPOSED, đổi được miễn vẫn phân biệt được từng loại. Cỡ và màu của người chơi, node, Driftlife, Beacon, Cache, cửa Cinder nằm ở `GreyboxShape`.

| Thứ | Hình và cỡ | Màu | Va chạm |
|---|---|---|---|
| Người chơi | Trụ bán kính 0,4 u, cao 1 u, có vạch chỉ hướng ngắm khi đang dùng trang bị | Trắng `#FFFFFF` | Có |
| Vật cản `Kind: Wreck` | Hộp theo `Size`, `RotationDeg`, cao `Height` | Xám `#8A8A9A` | Rắn |
| Vật cản `Kind: Asteroid` | Trụ theo `Radius`, cao `Height`. Vài khối là hộp | Nâu xám `#96877A` | Rắn |
| Vỏ trạm Ember | Hộp x từ -40 đến -6, z từ 14 đến 47 | Xanh xám `#4A5A6A` | Rắn |
| Rạn vụn, rìa đông | Hộp x từ 240 đến 248. Rìa mở: z từ -48 đến 144. Rìa cũ: z từ 0 đến 96 | Nâu `#5A4A3A` | Rắn |
| Dòng trôi ở rìa | Vệt mảnh vụn chảy về map, xem mục 5.1 | Nâu xám `#96877A`, trong 40% | Không, chỉ đẩy |
| Tường tàng hình | z = 0, z = 72, x = -6. Chỉ có ở rìa cũ | Không vẽ, chỉ hiện khi bật công cụ | Rắn |
| Recovery Corridor | Dải sàn x từ -6 đến 0, z từ 0 đến 72 | Xanh lá nhạt, trong 25% | Trigger |
| Node | Thoi 0,8 u, có mã SLV cạnh bên | Vàng `#F0D23C` | Không |
| Driftlife | Tròn bán kính 0,3 u, vẽ đủ số con trong 1,5 u quanh marker | Đỏ `#E65A5A` | Không |
| H01 Mảnh trôi | Tròn bán kính 1 u | Cam `#FF8C28` | Trigger |
| H02 Cáp chập | Dải rộng 0,5 u từ `Start` tới `End` | Vàng chanh `#FFE65A` | Trigger khi phóng |
| H03 Ống xì | Dải 12 x 3 u từ `Start` tới `End` | Xanh lơ `#3C96B4`, trong 50% | Trigger khi thổi |
| Recall Beacon | Cột bán kính 0,4 u, cao 1,6 u | Xanh lam `#50DCFF` | Không |
| Oxygen Cache | Trụ bán kính 0,4 u | Xanh lá `#5AE68C` | Không |
| Cửa vào Cinder | Dải 4 x 0,6 u sát cạnh nam vỏ xác, tại `[100, 56]`. Chỉ để nhìn, vùng bấm ở mục 6.3 | Tím `#B478FF` | Trigger |
| Cửa D1, D2, D3 | Hộp theo `Collider` | Tím, mở rồi thì mất | Rắn khi đóng |

Driftlife trong nội dung mẫu:

| Mã | Tên | Số con một nhóm | Tầm phát hiện (u) |
|---|---|---|---|
| DL-G01 | Driftmoth | 6 đến 10 | 4 |
| DL-G02 | Skitter Ray | 2 đến 3 | 6 |
| DL-G04 | Sting Krill | 6 đến 9 | 5 |
| DL-G05 | Arc Eel | 1 | 7 |

Số lấy ở bảng `CreatureToken`. Tầm phát hiện chỉ vẽ thành vòng mờ khi bật công cụ. Khối không đuổi, không đánh.

**`Height` và che khuất.** `Height` là độ cao đỉnh vật so với mặt phẳng chơi. Camera chúc 45 độ, nên vật cao H che dải nền dài H u ở phía sau, về hướng +X +Z. Người cao 1 u bị che hết khi đứng sau vật trong khoảng H - 1 u. Vật cao nhất ở map ngoài là 2,4 u, nên dải che hết dài tối đa 1,4 u. Không node hay Beacon nào nằm trong dải đó, cổng kiểm đã soát. Vách Cinder để cao 1,2 u cho thấy người. Người chơi bị che thì vẽ viền nét đứt.

## 4. Điều khiển, Oxy, đường về

| Phím | Việc |
|---|---|
| WASD | Bay theo màn hình. W là `(0.707, 0.707)`, S `(-0.707, -0.707)`, D `(0.707, -0.707)`, A `(-0.707, 0.707)` theo (x, z) |
| Chuột | Hướng ngắm, độc lập với hướng bay. Thân nhân vật quay theo hướng bay, chỉ quay về con trỏ khi đang dùng trang bị và 0,4 giây sau đó |
| Shift | Dash theo hướng bay, đứng yên thì theo hướng thân đang quay |
| Space | Phanh |
| E | Tương tác: lấy node, mở Oxygen Cache, vào Cinder, xác nhận về trạm |
| F (giữ) | Dùng Recall Beacon |
| G (giữ) | Dùng bình Oxy mang theo |
| M | Mở và đóng World Map |

### 4.1 Bay

| Thông số | Giá trị | Nhãn | Ghi chú |
|---|---|---|---|
| Tốc độ tối đa | 6 u/s | REFERENCE | |
| Gia tốc | 18 u/s2 | REFERENCE | Nhân 1,5 khi đổi hướng ngược lại |
| Hãm khi thả phím | 12 u/s2 | REFERENCE | Trôi 1,5 u, mất 0,5 giây |
| Hãm khi Phanh | 36 u/s2 | REFERENCE | Trôi 0,5 u, mất 0,17 giây |
| Dash | 15 u/s trong 0,22 giây | REFERENCE | Đi khoảng 3,3 u, bất tử 0,2 giây, hồi 1,2 giây tính từ đầu cú Dash, tốn 4 Oxy |
| Dash khi thiếu Oxy | Không Dash | PROPOSED | Oxy phải lớn hơn 4 mới Dash được. Còn đúng 4 cũng không. Bấm thì có tiếng báo, không trừ Oxy |
| Trần lực đẩy ngoài | 12 u/s | PROTOTYPE | Không áp cho Dash |
| Trượt dọc vách | Có | PROTOTYPE | Không dừng khựng khi chạm xiên |
| Nới góc | 0,25 u | PROTOTYPE | Vướng góc dưới mức này thì tự lách qua |
| Kẹt quá 2 giây | Đẩy ra chỗ trống gần nhất | REFERENCE | |
| Mang nặng | Không làm chậm | LOCKED | |

0,2 giây bất tử ở đầu cú Dash (PROPOSED):

| Thứ chạm phải | Có chặn không |
|---|---|
| Mất Oxy vì H01, H02 | Có |
| Cú hất của H01 | Có |
| Choáng của H02 | Có |
| Luồng đẩy của H03 | Không |

Lần chạm bị chặn không tính là trúng. Hết 0,2 giây mà vẫn còn chạm thì tính trúng ngay lúc đó.

### 4.2 Oxy

| Thông số | Giá trị | Nhãn |
|---|---|---|
| Dung lượng | 330 | REFERENCE |
| Hao nền | 1 mỗi giây, cả lúc đứng yên | REFERENCE |
| Tự hồi | Không | LOCKED |
| Cảnh báo | Còn 50%, 25%, 10% | PROTOTYPE |
| Tiếng cảnh báo | 50% kêu một tiếng. 25% bíp mỗi 1,5 giây. 10% bíp mỗi 0,7 giây | PROPOSED |
| Bình mang theo | Giữ G 1,5 giây, hồi 40, tối đa 2 bình mỗi chuyến | REFERENCE |
| Trần hồi từ bình | 25% dung lượng mỗi chuyến, tức 82,5 Oxy | PROTOTYPE |
| Số bình lúc bắt đầu | 0. Bảng chỉnh số đổi được từ 0 đến 2 | PROPOSED |
| Oxygen Cache | Hồi 60, giữ E 2 giây, một cái mỗi chuyến | PROTOTYPE, PROPOSED |
| Về 0 khi chưa thoát | Chuyến thất bại | LOCKED |

Luật dùng bình:

- Hủy khi trúng đòn, thả phím hoặc Dash. Bình chưa mất.
- Oxy đang đầy thì không dùng được.
- Gần đầy hoặc chạm trần 25% thì chỉ hồi phần còn lại, bình vẫn mất.

Oxygen Cache cũng hủy khi trúng đòn, thả phím hoặc ra khỏi tầm 1,5 u, và chưa bị dùng.

Greybox bắt đầu với 0 bình để đo nhịp chuyến gốc trước. Người thử chuyến tính điểm không được cho bình.

Không hiện "Oxy cần để về". Đó là luật LOCKED, để người chơi tự ước lượng.

### 4.3 Hai đường về

| Đường | Cách làm |
|---|---|
| Recovery Corridor | Vào dải x từ -6 đến 0 ở bất kỳ z nào, hiện nút, bấm E là về. Không tự về khi chạm vào. Đầu chuyến người chơi đứng sẵn trong Corridor nên chưa hiện nút. Nút chỉ hiện sau khi đã rời Corridor ít nhất một lần (PROPOSED) |
| Recall Beacon | Hiện trên bản đồ khi tới trong 30 u. Đứng trong 1,5 u và giữ F 5 giây. Ra quá 2,5 u, thả phím hoặc trúng H01, H02 thì hủy, làm lại từ đầu. Luồng H03 chỉ đẩy nên không hủy, trừ khi đẩy người ra quá 2,5 u. Oxy vẫn hao trong lúc giữ. Số là REFERENCE |

Khi nhiều việc xảy ra trong cùng một khung hình (PROPOSED):

| Tình huống | Kết quả |
|---|---|
| Giữ đủ thời gian đúng khung bị trúng đòn | Tính là xong, đòn xử sau. Áp cho Recall, bình, Cache, node |
| Bị trúng khi chưa giữ đủ | Hủy |
| Recall xong đúng khung Oxy về 0 | Đã thoát |
| Bấm về trạm đúng khung Oxy về 0 | Đã thoát. Từ lúc bấm, Oxy ngừng hao và người chơi không nhận sát thương |
| Oxy về 0 khi Recall chưa đủ 5 giây | Thất bại |

### 4.4 Lấy node

Greybox giả lập việc giữ phím để thời lượng chuyến sát thật. Số giây là PROPOSED.

| Mã | Giữ E (giây) | Trung bình (kg) |
|---|---|---|
| SLV-101 | 0, bấm là lấy | 0,92 |
| SLV-102 | 4,5 | 2,4 |
| SLV-103 | 4,5 | 2 |
| SLV-104 | 3 | 1,49 |
| SLV-105 | 6 | 2 |

Node cách người trong 1,5 u thì giữ được (`InventoryRules.PickupInteractionRadius`, TBD, số tạm). Thả phím, trúng đòn hoặc ra khỏi tầm thì hủy, làm lại từ đầu. Lấy hết node mẫu trên map dự phòng mất 75 giây giữ phím và nặng khoảng 40 kg, trong khi người chơi chỉ mang được 30 kg (`CargoStats`). Bộ đếm kg là phần làm thêm. Không có nó thì không đo được chuyến kết thúc vì đầy hàng hay vì hết Oxy.

## 5. Hazard

| | H01 Mảnh trôi | H02 Cáp chập | H03 Ống xì |
|---|---|---|---|
| Hình | Tròn bán kính 1 u | Dải rộng 0,5 u, dài 4 đến 8 u | Dải 12 x 3 u |
| Chạy | Từ `Start` tới `End`, 2 u/s, hết đường thì hiện lại ở `Start` | Phóng 1,5 giây, nghỉ 3,5 giây | Thổi 3 giây, nghỉ 3 giây |
| Báo trước | Vệt bụi trên đường bay trước 1,5 giây, mũi tên ở mép màn trước khi vào khung 1 giây | Tia lửa 1 giây trước khi phóng | Hơi trắng 1 giây trước khi thổi |
| Mất Oxy | 8 | 12, tối đa một lần mỗi lần phóng | 0 |
| Đẩy | Hất một lần 4 u/s ra xa tâm mảnh trôi (PROPOSED) | 0, choáng 0,5 giây | 4 u/s theo hướng `Start` tới `End`, liên tục khi còn trong luồng (PROPOSED) |
| Cách né | Đi vòng một bên, bên trống luôn đủ 3 u | Chờ nhịp nghỉ, hoặc vòng qua đầu cáp | Vòng ngoài luồng, chờ, hoặc cưỡi luồng để đi nhanh |

Oxy là PROTOTYPE, hình và nhịp là REFERENCE. Hai thứ này đang chờ chốt ở TBD-09 nên phải chỉnh được khi chạy. Luật mỗi hazard luôn có lối né là LOCKED.

- H01 hất: đúng lúc trúng, cộng 4 u/s vào vận tốc, hướng từ tâm mảnh trôi tới người chơi. Sau đó giảm tốc 12 u/s2 như thường, văng thêm khoảng 0,7 u. Không cộng lại ở các khung sau dù còn chạm. Hai tâm trùng nhau thì hất theo hướng trôi. Trong JSON là `PushMode: Impulse`, `PushDuration: 0`.
- Vẫn còn chạm H01 sau 2 giây thì tính một lần trúng mới (`HitInterval`, số tạm, PROPOSED). Người đứng yên bị hất rồi mảnh trôi đi qua, chỉ trúng một lần.
- H03 là luồng: `PushMode: Flow`. Còn đứng trong luồng thì còn bị đẩy. Ra khỏi thì hết đẩy, đà còn lại giảm 12 u/s2 như thường.
- H03 đẩy 4 u/s: bay ngược luồng còn 2 u/s, bay xuôi được 10 u/s. Mốc so sánh là 6 u/s, ghi ở `PushSpeedReference`. Ở mức 6, người bay ngược đứng yên một chỗ. Bảng chỉnh số phải đổi qua lại được giữa hai mức.
- Bị H03 đẩy không phải trúng đòn nên không hủy thao tác giữ. Bị đẩy ra ngoài bán kính hủy của thao tác thì vẫn hủy (PROPOSED).
- Choáng: không bay, Phanh, Dash, giữ phím thao tác hay nhặt đồ được. Vẫn trôi theo đà và giảm tốc 12 u/s2 như khi thả phím, vẫn xoay ngắm, vẫn hao Oxy (PROPOSED).
- Báo trước nằm trong pha nghỉ, không cộng thêm vào chu kỳ. H02 có chu kỳ 5 giây, H03 có chu kỳ 6 giây.
- `PhaseOffset` là số giây lệch pha, để hai cáp trong một hẻm không phóng cùng lúc.
- `G-M02` có một marker hazard nhưng hai phương án, `G-M02:H01` hoặc `G-M02:H03`. Mỗi map chỉ bật một. Phương án thứ hai lấy `Start` ở `HazardPlacement`, không lấy `LocalPosition` của marker.
- Map dự phòng bật 5 hazard trong ba chunk, ghi ở `ActiveHazardPlacementIDs`. Cần thêm công tắc "bật tất cả hazard" để soi từng chunk.

### 5.1 Rìa map mở (GD-095)

Lead chỉnh hướng ngày 2026-12-23: cảnh rộng hơn vùng chơi một chút, người chơi tới viền thì bị cuốn vào, không đi ra được. Sau khi bay thử, Lead nói thêm: "Cho map rộng ra thêm". GDM hiểu là nới khoảng bay được phía ngoài 8 u, vùng có nội dung giữ nguyên. **Mọi số ở mục này là PROPOSED**, chốt sau khi Lead bay. Dữ liệu ở `MapBounds.OpenRim`. Chỉ áp cho map ngoài, Station Cinder giữ tường.

| Chỗ đứng | Thấy gì | Luật |
|---|---|---|
| Trong vùng gốc | Map như thường | Không có dòng |
| Dải tự do, 0 đến 8 u ngoài vùng gốc | Mảnh vỡ thưa hẳn, thấy vệt mảnh vụn chảy ở phía trước | Bay tự do, không lực đẩy. Không node, không Driftlife, không hazard |
| Vừa qua mép dải tự do | Vệt mảnh vụn chảy vào map | Dòng bật, mạnh dần từ 0 lên 12 u/s trong 0,5 giây |
| Đang bị cuốn | Như trên | Bay chỉ còn nửa lực, Dash vẫn dùng được |
| Vào sâu 2 u bên trong mép | Vệt dừng ở mép | Dòng tắt, trôi thêm rồi dừng cách mép khoảng 3 u, tức còn ở ngoài vùng gốc 5 u và bay tiếp được |

**Luật tính.** Vùng gốc `BaseArea` là x từ -6 đến 240, z từ 0 đến 96. Vùng bay là vùng gốc nới thêm `CalmWidth` ở tây, nam, bắc: x từ -14 đến 240, z từ -8 đến 104. Đông không nới vì là Rạn vụn. p là tâm người chơi. Dòng có trạng thái bật hoặc tắt, tính lại mỗi bước:

1. p còn trong vùng bay thì ghi b = p. Ra ngoài thì b giữ nguyên, là chỗ vừa bước ra.
2. p ra ngoài thì bật dòng, t = 0, v0 là lực dòng còn dư.
3. Khi dòng bật:
```
T = b kẹp vào vùng bay thu nhỏ TargetDepth ở tây, nam, bắc
n = chuẩn hóa (T - b)
e = p - b, L = phần của e vuông góc với n
k = SideRatio * min(1, |L| / SideDeadZone)
hướng đẩy  = n * sqrt(1 - k * k) - (L / |L|) * k      (L = 0 thì bỏ vế sau)
tốc độ đẩy = max(v0, PushSpeed * min(1, t / RampTime))
lực bay của người chơi nhân InputFactor
```
4. Độ sâu là số nhỏ nhất trong x + 14, z + 8 và 80 - z. Tới `ReleaseDepth` thì tắt dòng, lực còn lại giảm `ReleaseDeceleration` mỗi giây, giữ hướng cuối.

| Trường | Số |
|---|---|
| `CalmWidth` | 8 u. Đổi được bằng thanh kéo ở bảng F8, từ 0 đến 20 |
| `PushSpeed`, `RampTime` | 12 u/s, 0,5 giây |
| `TargetDepth`, `ReleaseDepth`, `ReleaseDeceleration` | 3 u, 2 u, 72 u/s2 |
| `SideRatio`, `SideDeadZone` | 0,9 và 0,2 u |
| `InputFactor` | 0,5 |
| `HardLimitDistance` | 8 u, tính từ mép vùng bay, tức 16 u từ vùng gốc |

- Dùng kiểu `Flow` như H03: cộng cùng các luồng khác, chịu trần lực ngoài 12 u/s.
- `ReleaseDeceleration` là độ giảm riêng của dòng này, không dùng chung số 12 u/s2 của người chơi.
- Không trừ Oxy, không tính trúng đòn, không hủy thao tác giữ. Oxy nền vẫn hao 1 mỗi giây.
- Recovery Corridor vẫn là z từ 0 đến 72. Đứng ngoài khoảng đó không có nút về trạm.
- Về trạm, dịch chuyển hay đổi cảnh thì tắt dòng và đặt lại b.
- Biên cứng tàng hình chỉ để chặn lỗi. Với các tốc độ đã thử, bay thật không chạm tới.
- `Enabled` là công tắc. Tắt thì về rìa cũ: ba tường tàng hình và Rạn vụn dài 96 u.

**Các chỗ khó đã giải**

| Chỗ khó | Cách giải |
|---|---|
| Đoạn vách kín ở mép map, bắc 126 u và nam 80 u trên map mẫu | Vật trong map chỉ thò ra ngoài vùng gốc tối đa khoảng 1 u, nên mép vùng bay luôn trống và dòng không ép ai vào vách. Người chơi vòng ra sau vách được, và luôn có đường về |
| Vòng qua đầu bắc hay nam của Rạn vụn | Rạn vụn kéo dài thêm 48 u mỗi đầu, z từ -48 đến 120 |
| Vòng ra sau vỏ Ember | Biên cứng ở x = -22, vỏ trạm dài tới x = -40 |

**Dòng cuốn**, chạy bằng module bay và va chạm của bản web, bước 1/50 giây. Map mẫu và seed 1, 7.038 lượt cho mỗi ô, mỗi lượt 10 giây. Xuất phát dọc mép vùng bay, cách nhau 3 u, 17 hướng. Ở ngoài thì giữ phím, bay ngang dọc mép, hoặc thả phím.

| Tốc độ bay, hồi Dash | Lố xa nhất, không Dash | Lố xa nhất, Dash liên tục | Lâu nhất từ lúc qua mép tới lúc vào lại | Kẹt |
|---|---|---|---|---|
| 6 u/s, 1,2 giây (hiện tại) | 0,6 u | 3,0 u | 0,84 giây | 0 |
| 6,5 u/s, 1,1 giây | 0,8 u | 3,0 u | 0,84 giây | 0 |
| 7,5 u/s, 0,9 giây | 1,0 u | 3,3 u | 0,94 giây | 0 |
| 8 u/s, 1,2 giây | 1,2 u | 3,2 u | 0,96 giây | 0 |

Lố tính từ mép vùng bay. Vậy ra xa nhất khoảng 11,3 u so với vùng gốc. Vào lại tính khi đã sâu 0,5 u bên trong mép.

**Đường tắt**, đo trên map cũ 160 x 72 u, chưa đo lại ở map 240 x 96 u. Map mẫu và 300 seed, lưới 0,5 u, bán kính người chơi 0,4 u. So đường ngắn nhất khi chỉ bay trong vùng gốc với khi được bay cả dải tự do:

| Đích, từ cửa khí | Dài trung bình | Seed có đường ngoài ngắn hơn | Seed không tới gần Beacon 30 u, trước và sau |
|---|---|---|---|
| Cửa Station Cinder | 104,3 u | 0 | 129 và 129 |
| Recall Beacon | 91,3 u | 0 | |
| Cuối khu Xa, bắc | 161,6 u | 0 | 50 và 50 |
| Cuối khu Xa, giữa | 158,4 u | 0 | 28 và 28 |
| Cuối khu Xa, nam (284 seed) | 162,2 u | 0 | 60 và 60 |

- Bắt né mọi hazard, hoặc né cả hazard lẫn tầm phát hiện của Sting Krill và Arc Eel, thì đường trong map vẫn ngắn nhất ở mọi seed. Đường né trong map chỉ dài thêm trung bình 0,2 đến 1,1 u.
- Vì vậy chưa cần bịt chỗ nào. 16 seed thiếu ở hàng cuối là do điểm đích rơi vào vật cản.

**Giới hạn cần biết**

- Đổi tốc độ, Dash, thời gian hồi hay `CalmWidth` thì phải chạy lại hai phép thử trên.
- Bay ra sau đoạn kín thì đường về có thể dài. Trên map mẫu xa nhất 67 u, khoảng 11 giây. Trong 300 seed, xa nhất 164 u, khoảng 27 giây, ở seed 16 góc đông bắc. Trung bình của chỗ xa nhất mỗi map là 96 u, 16 giây.
- `InputFactor` và `SideRatio` phải đi cùng nhau. Kéo `CalmWidth` về gần 0 mà bỏ `InputFactor` thì ở 7,5 và 8 u/s có lượt giữ phím bị ép đứng yên ở khe hẹp x = 33 biên bắc của seed 1.
- Vách ở mép map vẫn còn vì bố cục không đổi. Đứng trong map ở các đoạn đó thì gặp vách, chưa ra được dải tự do.
- Dải tự do không có gì đe dọa. Máy chỉ chứng minh nó không ngắn hơn, chưa chứng minh người chơi không thích đi đường đó. Cần xem khi Lead bay thử.

**Hình ở vùng ngoài**

| Khoảng cách tới vùng gốc | Phủ L2 | Phủ L3 |
|---|---|---|
| Trong map, để so | 4, 8, 12% theo khu | 6, 12, 14% theo khu |
| 0 đến 8 u | 12% | 14% |
| 8 đến 16 u | 8% | 12% |
| 16 đến 48 u | 4% | 8% |

- Mảnh vỡ thưa dần từ mép map, để người chơi nhìn ra là đang ở ngoài. Khu cạnh đó thưa hơn số trong bảng thì lấy số của khu.
- Camera thấy xa 11,4 u từ tâm. Lớp có Parallax f cần rải tới 16 + 11,4 / f tính từ vùng gốc: L2 29,4 u, L3 33,5 u, L4 44,5 u. `DecorMargin` 48 u đủ cho cả ba.
- Nền trời cần tối đa 3044 x 1876 px (Tech Lead tính). Bản 3176 x 1968 đang đặt vẫn đủ.
- L4 và nền trời giữ như trong map.
- Vệt trôi vẽ ở L1, từ mép vùng bay ra 10 u, dài 0,6 đến 1,5 u, rộng tối đa 0,15 u, khoảng 6 vệt mỗi 100 u2, chạy vào map 6 đến 12 u/s. Vệt luôn chạy kể cả khi chưa ai bị cuốn, để người chơi đọc được trước khi chạm mép. Không đổ bóng, không viền, để không nhầm với vật rắn hay H01.

## 6. Bố cục

### 6.1 Map dự phòng

| Hàng | Cột 0, khu Gần | Cột 1, khu Gần | Cột 2, khu Giữa | Cột 3, khu Giữa | Cột 4, khu Xa | Cột 5, khu Xa |
|---|---|---|---|---|---|---|
| 3, Cực Bắc | G-H02-L | G-X03-L | G-M03-L | G-T01 | G-H03 | G-T02-L |
| 2, Bắc | G-M03 | G-X01 | Lối vào Cinder | G-M04 | G-O02 | G-M05, Beacon dự bị |
| 1, Giữa | Ember Mooring | G-H01 | G-O01 | G-M01 | G-X01-L | G-M04-L, Beacon |
| 0, Nam | G-M02 | G-H02 | G-X03 | G-X02 | G-M02-L | G-M01-L |

Đuôi -L là bản lật bắc nam của chunk cùng tên. JSON chỉ ghi bản gốc, code tự thêm bản lật lúc nạp (`src/map/lat.mjs`, theo `GeneratorSettings.MirrorSuffix`). Khối đặt xoay góc lệch chỉ lật vị trí, giữ nguyên góc xoay để dùng lại đúng sprite. Hazard nào lật xong không còn bám vật cản thì ghi vị trí riêng cho bản lật ở trường `Mirror`. Hiện có luồng H03 của G-M02 và cáp H02 của G-O03 (cả marker của nó).

Quãng ngắn nhất, đo từ cửa khí trên map dự phòng, hazard tắt:

| Tới | Tọa độ `[x, z]` | Quãng (u) | Giây ở 6 u/s | Về Corridor (u) |
|---|---|---|---|---|
| Cửa Station Cinder | 100, 52.9 | 105 | 17 | 101 |
| Beacon ở G-M04-L | 209, 32 | 211 | 35 | 211 |
| Beacon dự bị ở G-M05 | 206.5, 57 | 224 | 37 | 224 |
| Cuối khu Gần | 80, 36 | 80 | 13 | 80 |
| Cuối khu Giữa | 160, 36 | 161 | 27 | 161 |
| Cuối khu Xa | 238, 36 | 240 | 40 | 239 |

Dev có thể dùng bảng này để soát va chạm và tốc độ. Bay thẳng tới cuối khu Xa mà mất khác 40 giây nhiều thì có chỗ sai.

### 6.2 Kho chunk

Cột marker ghi theo thứ tự tài nguyên, Driftlife, hazard, Beacon. Số marker và cổng lấy từ `map.md` 6.4. Bố cục bên trong là PROPOSED, gd-world thiết kế.

| Chunk | Tên | Cổng mở | Marker | Lối chính (u) | Lối né khi hazard bật (u) | Nét nhận ra |
|---|---|---|---|---|---|---|
| AN-EMBER | Ember Mooring | W E N S | 6, 1, 0, 0 | 7,75 | - | Hai cọc neo thấp, sàn bến ở L2 |
| AN-CINDER | Lối vào Station Cinder | W E S | 0 | 6,75 | - | Vỏ xác lớn 32 x 16 u, đèn nháy |
| G-M01 | Vòng đá | W E N S | 8, 2, 1, 1 | 6,44 | 3,75 | Năm tảng đá thành vòng |
| G-M02 | Cánh tàu gãy | W E N | 8, 2, 1, 1 | 6,72 | 6,34 | Cánh tàu dài nằm chéo |
| G-M03 | Hai tháp cụt | W E S | 8, 2, 1, 1 | 7,75 | 4,34 | Hai tháp đâm xuống từ vách bắc |
| G-M04 | Khối máy xì hơi | W E N S | 8, 2, 1, 1 | 7,75 | 4,97 | Khối vuông xoay chéo đứng một mình |
| G-M05 | Vịnh đá | E N S | 8, 2, 1, 1 | 7,75 | 4,34 | Vách tây lõm thành vịnh |
| G-H01 | Hẻm cáp so le | W E | 3, 1, 2, 0 | 7,75 | 3,75 | Hai cáp mọc so le từ hai vách |
| G-H02 | Hai làn quanh dầm | W E | 3, 1, 2, 0 | 7,75 | 3,41 | Dầm dài chia hẻm thành hai làn |
| G-H03 | Giếng giữa hai thân tàu | N S | 3, 1, 1, 0 | 7,75 | 7,75 | Khe dọc, luồng khí thổi lên bắc |
| G-O01 | Lòng chảo vỏ vỡ | W E N | 4, 4, 1, 0 | 7,75 | 4 | Lòng chảo mở lên bắc |
| G-O02 | Tổ trong góc | W N | 4, 4, 0, 0 | 7,75 | - | Hốc góc đông nam, hai tảng đá canh |
| G-O03 | Sườn tàu | W E S | 4, 4, 1, 0 | 7,59 | 7,59 | Bốn xương sườn nghiêng cùng chiều |
| G-X01 | Thân tàu gãy đôi | W E | 10, 1, 1, 1 | 7,75 | 4,63 | Luồn qua chỗ gãy giữa thân tàu |
| G-X02 | Vỏ trụ thủng nóc | W E N | 10, 1, 1, 1 | 7,75 | 6,53 | Vỏ trụ nằm ngang, bay xuyên lòng |
| G-X03 | Khoang hàng móng ngựa | W E S | 10, 1, 1, 1 | 7,25 | 7,25 | Khoang mở miệng về tây |
| G-T01 | Kho lộ sau cáp | W S | 6, 2, 2, 0 | 7,75 | 5,28 | Phòng kho góc đông bắc, cáp chắn miệng |
| G-T02 | Két sau luồng khí | E N | 6, 2, 2, 0 | 7,75 | 7,75 | Ngăn két góc tây nam |

"Lối chính" là bề rộng chỗ hẹp nhất trên lối nối mọi cổng mở, cần 6 u. Khi đo riêng một chunk, cổng kiểm giả định hàng xóm nhô vào 1 u ở hai bên cổng nên số cao nhất là 7,75. "Lối né" đo khi mọi hazard bật cùng lúc, cần 3 u. Lưới đo 0,25 u nên số đọc thấp hơn thật tối đa 0,25 u. Vì vậy lối C2 sang C3 trong Cinder rộng đúng 3 u mà cổng kiểm in 2,75.

Vỏ xác Cinder 32 x 16 u không đặt giữa chunk. Nó ôm sát vách bắc, bụng thắt lại quanh cửa, nên phía nam và hai bên còn lối 6,75 u.

Ba luật để map không lộ ranh chunk, đã đúng sẵn trong JSON:

- Vách đóng nhô qua ranh tối đa 1 u. Đừng cắt phần nhô.
- Không vẽ vạch, gờ hay đổi màu nền ở ranh chunk.
- Hai chunk kề nhau phải cùng mở hoặc cùng đóng ở cạnh chung.

### 6.3 Station Cinder, mốc 2

Scene riêng, gốc ở góc tây nam. Vách dày 0,4 u, vẽ trong `CinderScene.Walls`.

| Khu | x | z | Có gì |
|---|---|---|---|
| C1 Cửa khí hỏng | 0 đến 8 | 0 đến 12 | Điểm bắt đầu `[1.5, 6]`, cửa ra ở x = 0, Beacon B1 |
| C2 Hành lang trục | 8 đến 40 | 0 đến 12 | Hai đường H01 ở z = 2 và z = 10, Beacon B3, một hòm |
| C3 Khoang ngủ đông trái | 8 đến 24 | 12 đến 24 | Buồng Ingrid, hai manh mối, một hòm |
| C5 Khoang ngủ đông phải | 26 đến 40 | 12 đến 24 | Buồng Linh, một manh mối, một hòm |
| C6 Khoang máy | 40 đến 56 | 0 đến 12 | Lõi năng lượng, ba điểm neo, hai H02, một hòm |
| C7 Khoang lái | 56 đến 64 | 0 đến 24 | Manh mối, vật nhiệm vụ, Beacon B2, một hòm |

C4 là vách sập ở giữa C3 và C5, khối đặc.

| Lối | Chỗ | Rộng (u) | Mở khi | Nhãn |
|---|---|---|---|---|
| Cửa ra | x = 0, z 4 đến 8 | 4 | Luôn mở | PROPOSED |
| C1 sang C2 | x = 8, z 4 đến 8 | 4 | Luôn mở | PROPOSED |
| C2 sang C3 | z = 12, x 10 đến 13 | 3 | Luôn mở | REFERENCE |
| D1, C2 sang C5 | z = 12, x 27 đến 33 | 6 | Phím 1 | Vị trí LOCKED, bề rộng REFERENCE |
| D2, C2 sang C6 | x = 40, z 3 đến 9 | 6 | Phím 2 | Vị trí LOCKED, bề rộng REFERENCE |
| D3, C6 sang C7 | x = 56, z 8,5 đến 11,5 | 3 | Phím 3, giả lập hạ boss | PROPOSED |

Ra vào Cinder, số ở bảng `CinderEntrance`:

| Việc | Chỗ đứng, xét theo tâm người | Thao tác | Hiện ra ở |
|---|---|---|---|
| Vào | Map ngoài, x 98 đến 102, z 54 đến 56 | Giữ E 1 giây | `[1.5, 6]` trong Cinder, mặt về +X |
| Ra | Trong Cinder, vùng `ExitTrigger`: x -1 đến 0,6, z 4 đến 8 | Giữ E 1 giây | `[100, 52.9]` ở map ngoài, mặt về -Z |

- Giữ E 1 giây là REFERENCE, vị trí là PROPOSED. Hiện ra thì vận tốc bằng 0.
- Chỗ hiện ra nằm ngoài vùng vào nên không bị hút lại vào Cinder.
- Người chơi bị vỏ xác chặn ở z = 55,6. Vùng vào phải kéo xuống tới z = 54 thì mới đứng vào được.
- Ra ngoài thì map vẫn là map của chuyến đó: node đã lấy vẫn trống, sương đã mở vẫn mở (PROPOSED).

- B1 luôn bật. B3 chỉ bật khi D2 đã mở. B2 chỉ bật khi D3 đã mở.
- Kéo buồng: tới trong 1,5 u, giữ E 0,4 giây để móc dây 3 u. Khi kéo, tốc độ nhân 0,5, Oxy nhân 1,25, không Dash được. Bấm E lần nữa để thả, buồng nằm lại chỗ thả. Đưa buồng vào trong 3 u quanh B1 là xong. Số là PROTOTYPE.
- Dây coi như không co giãn. Độ cứng và độ hãm của dây còn TBD, greybox chưa cần.
- Đối chiếu, bấm giờ từ lúc móc dây tới lúc buồng vào bán kính 3 u quanh B1 (`TowReference`):

| Buồng | Quãng buồng đi (u) | Giây | Oxy |
|---|---|---|---|
| Ingrid | 13,4 | 5,2 | 6,5 |
| Linh | 33,9 | 12,2 | 15,3 |

Số tính bằng mô phỏng: người kéo bay 3 u/s không nghỉ, dây 3 u không co giãn. `map.md` 6.5 ghi 16,4 u và 36,4 u, vì tính tới tận tâm B1. Đừng so hai bộ số với nhau.

## 7. Công cụ trên màn hình

| Công cụ | Phím gợi ý | Ghi chú |
|---|---|---|
| Ranh chunk và tên chunk | F1 | Tắt mặc định, người thử không được thấy |
| Marker, kể cả marker trống | F2 | Kèm mã và vòng MinSpacing 2 u |
| Bật tắt từng lớp L0, L2, L3, L4 | F3 rồi 0, 2, 3, 4 | |
| Đổi rìa mở và rìa cũ | F4 | Đổi được khi đang bay |
| Vùng Corridor, tường tàng hình, viền vùng gốc và biên cứng 8 u của rìa mở | Bật tắt trong bảng F8 | |
| Bảng chỉnh góc camera | C | |
| Bán kính Beacon 30, 1,5 và 2,5 u, tầm phát hiện Driftlife | F5 | |
| Thước đo | F6, bấm hai điểm | Hiện u và giây ở 6 u/s |
| Hazard: theo map, bật tất cả, tắt tất cả | F7 | |
| Bảng chỉnh số | F8 | Mọi số ở mục 4, 5 và `TempValues`. Có nút trả về mặc định và nút xuất số đã đổi |
| "Bắt đầu về" | B | Người thử bấm khi quyết định quay về. Cần cho ba phép đo lạc |
| Làm lại từ đầu | R | Cùng map, Oxy đầy |
| Chọn bản đồ | Danh sách | Map dự phòng, Cinder, nhập seed |
| Xuất số đo chuyến | Nút | Tải một file JSON |

Các phím F có thể trùng phím trình duyệt. Dev đổi sang phím khác nếu vướng.

### 7.1 Minimap và World Map

| | Minimap | World Map | Nhãn |
|---|---|---|---|
| Hiện khi | Luôn hiện | Bấm M để mở và đóng. Esc cũng đóng | REFERENCE |
| Chỗ trên màn 1920 x 1080 | Góc trên phải, cách mép 96 x 54 px | Giữa màn | PROPOSED |
| Cỡ | 300 x 212 px | 1280 x 900 px | PROPOSED |
| Phạm vi | 20 u quanh người chơi | Cả map | PROPOSED |
| Tỷ lệ ngang, dọc (px mỗi u) | 5,3 và 3,75 | 3,32 và 2,35 | PROPOSED |
| Nền | Đen, đục 60% | Đen, đục 85% | PROPOSED |

**Hướng trùng màn hình.** Dùng lại công thức chiếu 2.2 với h = 0, thay 76.4 và 54 bằng hai tỷ lệ trên. Tâm chiếu là người chơi với Minimap, là `[81, 36]` với World Map. Đông luôn ở lên phải, bắc luôn ở lên trái, map tổng thành hình thoi. Bản đồ không xoay theo hướng ngắm.

**World Map không dừng game.** Người chơi vẫn bay được, Oxy vẫn hao, hazard vẫn chạy. Trúng đòn thì bản đồ vẫn mở.

| Thứ | Hiện khi | Nhãn |
|---|---|---|
| Người chơi | Luôn hiện, mũi tên theo hướng mặt | PROPOSED |
| Recovery Corridor | Luôn hiện, kể cả khi còn sương | LOCKED |
| Viền dải và tên Ember Anchorage | Luôn hiện, chỉ trên World Map. Rìa mở thì viền hiện thêm trên Minimap, không kèm tên | LOCKED, phần thêm trên Minimap là PROPOSED |
| Ember Mooring | Từ đầu chuyến | LOCKED |
| Cửa Station Cinder | Từ đầu chuyến. Luật thật là khi truyện nhắc tới hoặc đã nhìn thấy, greybox coi như truyện đã nhắc | PROPOSED |
| Vật cản có cạnh dài nhất hoặc đường kính từ 3 u | Khi sương ở chỗ đó đã mở, vẽ đúng hình thật | LOCKED, mức 3 u là PROPOSED |
| Recall Beacon | Sau khi tới trong 30 u, giữ tới hết chuyến | LOCKED |

Không bao giờ hiện: node, Driftlife, đường đi, Oxy cần để về (LOCKED). Hazard, Oxygen Cache và ranh chunk cũng không hiện (PROPOSED). Thứ nằm ngoài khung Minimap thì không vẽ, cũng không có mũi tên chỉ hướng ở mép.

**Vùng ngoài rìa trên bản đồ** (PROPOSED, GD-095):

- Viền dải vẽ nét đứt theo `BaseArea`, để không đọc thành tường. Cạnh đông vẽ liền vì Rạn vụn là vật rắn.
- Bên ngoài viền để trống: không vẽ dòng trôi, mảnh nền hay biên cứng. Vỏ Ember và Rạn vụn kéo dài vẫn vẽ theo luật vật cản.
- World Map giữ tỷ lệ cũ. Người chơi ra ngoài khung thì mũi tên ghim ở mép khung, đúng hướng. Minimap luôn có người ở giữa nên không cần ghim.
- Sương vẫn mở quanh người chơi khi ở ngoài rìa.

Sương chỉ phủ trên bản đồ, màn chơi không tối (LOCKED). Mỗi bước mở một hình tròn bán kính 10 u quanh người chơi (TBD, số tạm). Bấm R hay sang chuyến mới thì sương phủ lại. Số và danh sách nằm ở `MapDisplay` và `MapDisplayElement`.

### 7.2 File số đo chuyến

Tất cả PROPOSED:

| Trường | Kiểu | Ghi chú |
|---|---|---|
| `layoutVersion`, `layoutHash`, `seed` | int, string, int hoặc null | null là map dự phòng |
| `testerId`, `tripIndex`, `playStyle` | string, int, string | `careful` hoặc `greedy`. Dùng mã, không ghi tên thật |
| `durationSec`, `distanceU`, `oxygenLeft` | số | |
| `endReason` | string | `corridor`, `beacon`, `oxygen`, `quit` |
| `returnMarkSec`, `returnDistanceU`, `returnShortestU` | số hoặc null | Tính từ lúc bấm B |
| `lostEpisodes`, `collisions`, `stuckCount`, `longestEmptySec` | số | Cách đếm ở `PlaytestThresholds` |
| `hazardHits` | mảng | `{ id, t, x, z, oxygenLost }` |
| `hazardPasses` | mảng | `{ id, passes, hits }` |
| `zoneSeconds` | object | Số giây ở `Near`, `Mid`, `Far`. Ngoài vùng gốc tính vào `Rim`, không tính vào ba khu kia |
| `rimMaxDistanceU`, `rimExits` | số | Khoảng cách xa nhất ngoài rìa, và số lần bị cuốn |
| `startBottles` | int | Số bình Oxy lúc bắt đầu, mặc định 0 |
| `nodesTaken` | mảng | `{ markerId, contentId, t }` |
| `paramChanges` | mảng | Số nào đã chỉnh, từ bao nhiêu sang bao nhiêu |
| `trail` | mảng | `[t, x, z, oxygen]`, lấy mỗi 0,25 giây |

## 8. Ghép map theo seed, mốc 3

Bản tham chiếu là hàm `ghep()` trong `tools/kiem-greybox.mjs`. Chạy `tools/kiem-greybox.mjs --seed 7` để in map của một seed.

1. RNG là mulberry32, dùng số nguyên 32 bit không dấu. Mỗi lần gọi trả một số từ 0 tới dưới 1:

```
a = (a + 0x6D2B79F5) >>> 0
t = a
t = imul(t ^ (t >>> 15), t | 1)
t = t ^ (t + imul(t ^ (t >>> 7), t | 61))
trả ((t ^ (t >>> 14)) >>> 0) / 4294967296
```

2. Lần thử thứ n, đếm từ 0, khởi tạo `a = (seed + imul(n, 0x9E3779B9)) >>> 0`.
3. Đặt trước hai chunk neo theo `MapAnchorInstance`: Ember Mooring ở `[0, 1]`, Lối vào Cinder ở `[2, 2]`.
4. Đặt 5 cụm mốc lớn theo thứ tự `Clusters`. Chỗ đặt được là mọi ô gốc trong `CellOrder` mà cả cụm nằm đúng khu, còn trống và không chạm cạnh chunk neo hay cụm khác. Gọi RNG một lần cho mỗi cụm, lấy phần tử `floor(r * số chỗ)`. Không còn chỗ thì hỏng lần thử.
5. Điền các ô còn lại theo `CellOrder`. Ở mỗi ô, lọc `ChunkDefinition` theo đúng thứ tự sau khi thêm bản lật (bản gốc, `-L`, `-D` và `-LD`, rồi lượt dùng thứ hai `-2`). Chunk được giữ khi đạt đủ:
   - `DepthTags` có khu của cột đó, chưa dùng, không phải chunk neo hay ô của cụm.
   - Ở cột 0 thì phải mở phía W.
   - Không ô kề nào là bản khác của cùng một chunk gốc.
   - Với mọi ô kề đã đặt, hai bên cùng mở hoặc cùng đóng.
   - Nối được ít nhất một ô kề đã đặt bằng cổng mở. Cột 0 coi như đã nối với Corridor.
   - Không để hai chunk `RiskTag: High` nối thẳng nhau.
6. Trọng số của chunk là `ZoneTypeWeights` của khu và loại, chia đều cho mọi chunk cùng loại trong kho của khu đó. Gọi RNG một lần, nhân tổng trọng số, trừ dần theo thứ tự, chunk đầu tiên làm số âm là chunk được chọn.
7. Ô nào hết chunk thì lùi một ô: gỡ chunk vừa đặt, bốc tiếp trong các chunk còn lại của ô đó, không lọc lại. Lùi quá `MaxBacktracks` lần thì hỏng lần thử.
8. Đủ ô thì kiểm: cả 96 chunk về được Corridor, có ít nhất một vòng khép kín không tính Corridor.
9. Chọn 3 Beacon, mỗi dải cột trong `BeaconColumns` một cái: làm theo thứ tự dải, gom marker Beacon trong dải theo thứ tự `SpawnMarker`, bỏ marker cách một Beacon đã chọn dưới `BeaconMinColumnGap` (2) cột. Không còn marker thì hỏng lần thử, có thì gọi RNG một lần.
10. Quá 40 lần thử thì dùng map dự phòng.

### 8.1 Rải nội dung

Luật và số dùng chung cho web và Unity. Tất cả là số thử, chờ chốt ở TBD-08. Rải sau bước 9, bằng một RNG riêng để không làm lệch bố cục: cùng thuật toán, khởi tạo `a = (seed + SpawnRules.RngSalt) >>> 0`.

| Thứ tự | Nhóm | Luật |
|---|---|---|
| 1 | Ember Mooring | Luôn có 6 SLV-101 và 1 nhóm Driftmoth, theo `MinCount`. Không thêm gì khác |
| 2 | Hazard | Bỏ trước mọi phương án cách một Beacon dưới 8 u, tính tới mép vùng gây hại hoặc vùng đẩy. Với Mảnh trôi là mép của cả đường trôi. Cụm mốc còn phương án thì luôn bật. Sau đó làm từng khu: số chunk bật là `HazardChunkRatioNear`, `Mid`, `Far` nhân số chunk động của khu, làm tròn. Chunk Thưởng được chọn trước, còn thiếu thì bốc ngẫu nhiên trong chunk còn phương án. Trong chunk được chọn, mỗi marker còn phương án thì bật đúng một phương án |
| 3 | Oxygen Cache | Mỗi mục của `CacheDepthTags` một hộp: hai ở khu Giữa, hai ở khu Xa. Mỗi hộp bốc một chunk động khác nhau, đặt tại `OxygenCachePoint` của chunk đó |
| 4 | Tài nguyên | Mỗi chunk dùng 25% marker, nhân hệ số của khu. Bỏ marker cách Cache dưới 2,5 u. Node thứ hai trở đi ưu tiên marker trong 4 u quanh node đầu, để thành cụm 2 đến 3 |
| 5 | Driftlife | Mỗi khu dùng 35% marker của khu, nhân hệ số của khu. Bốc loài theo trọng số của khu trước, rồi mới bốc marker có tag hợp. Loài hết marker hợp thì bốc lại trong các loài còn lại |

- Vật liệu bắt buộc, chạy sau hàng 5: khu Gần và Giữa, không tính Ember Mooring, có ít nhất 2 SLV-102 và 2 SLV-104 (`SpawnRules.RequiredNodes`). Thiếu thì đổi một node khác trong hai khu, ở chunk ra được loại đó. Không có node nào đổi được thì dời một node dư sang chunk còn trống ra được loại đó. Tổng số node giữ nguyên. Đo 1000 seed: không map nào thiếu.
- Hệ số khu nằm ở `SpawnProfile`: `DensityMultiplierNear` 0,3, `DensityMultiplierMid` 0,3, `DensityMultiplierFar` 1. Ember Mooring không nhân. Năm cụm mốc có nội dung cố định theo `SpawnEntryScope.ClusterID`, không rải thêm.
- Số lẻ khi nhân tỷ lệ: lấy phần nguyên, phần lẻ là xác suất thêm một. Ví dụ 4 marker ở khu Giữa x 25% x 0,3 = 0,3, tức 30% có một node.
- Node bốc theo trọng số của loại chunk. SLV-101 chiếm tối đa 25% số marker của chunk, làm tròn xuống, ít nhất cho phép một.
- Số con mỗi nhóm lấy đều từ `GroupMin` đến `GroupMax` trong `CreatureToken`.
- Đừng bốc marker trước rồi mới bốc loài. Đã đo: làm vậy thì khu Giữa có 24% nhóm là Arc Eel, trong khi trọng số là 8.

Trọng số trong `SpawnEntry`. Phạm vi loại chunk nằm ở `SpawnEntryScope`, khu nằm ở `DepthTags`:

| Loại chunk | SLV-101 | SLV-102 | SLV-103 | SLV-104 | SLV-105 |
|---|---|---|---|---|---|
| Mở (OpenArea) | 25 | 45 | 30 | - | - |
| Hành lang (Corridor) | 25 | - | - | 75 | - |
| Ổ (CreatureNest) | 25 | 75 | - | - | - |
| Xác lớn (LargeWreck) | - | - | - | 40 | 60 |
| Thưởng (RewardArea) | - | 30 | 25 | 35 | 10 |

| Khu, ban ngày | Driftmoth | Skitter Ray | Sting Krill | Arc Eel |
|---|---|---|---|---|
| Gần | 60 | 30 | 8 | 2 |
| Giữa | 32 | 32 | 28 | 8 |
| Xa | 15 | 15 | 40 | 30 |

Đo trên 1000 seed, tính cả cụm mốc, không tính Ember Mooring:

| Số đo | p10 | p50 | p90 |
|---|---|---|---|
| Số node | 102 | 107 | 113 |
| Tổng kg nếu lấy hết | 187,0 | 199,4 | 211,2 |
| Số nhóm Driftlife | 37 | 39 | 41 |

| Trung bình mỗi map | Gần | Giữa | Xa |
|---|---|---|---|
| Số node | 11,8 | 27,0 | 68,4 |
| Tổng kg | 21,3 | 48,7 | 129,0 |
| Số nhóm Driftlife | 3,9 | 8,2 | 26,8 |

Mỗi map có 30 chunk bật hazard, tính cả cụm mốc. Arc Eel ở khu Gần chỉ ra 1,3%, vì ít chunk khu Gần có marker `PoweredWreck`.

Bảng ban đêm (PROPOSED, GD-098) nằm chung bảng `SpawnEntry`, hàng SE-N1 đến SE-N12. `AllowedPhaseIDs` cho biết hàng dùng ở pha nào, trống là mọi pha: ngày là `Morning`, `Afternoon`, đêm là `NightExpedition`. Node, hazard, mật độ và số con mỗi nhóm giữ như ban ngày. Trọng số gốc ở `config/chuong-1/SpawnEntry.csv`.

Chưa có trong dữ liệu: tỷ lệ độ hiếm, số lượng tối thiểu của vật liệu bắt buộc cho truyện, container ở khu Xa nhiều hơn ban đêm.

### 8.2 Kết quả ghép

Bản tham chiếu chạy 1000 seed: đạt ngay lần đầu 33%, trung bình 2,9 lần thử, không seed nào phải dùng map dự phòng. Đo hình học 24 map đầu: khe hẹp nhất 3,06 u, ít nhất 29 vòng khép kín, quãng tới cửa Cinder p10, p50, p90 là 104, 104, 105 u.

Bay bằng phím từ cửa khí tới sát Rạn vụn (`test/bay-het-map.test.mjs`): khoảng 80 giây mỗi chiều, về tới nơi còn khoảng 153 trên 330 Oxy. Bay thẳng, không nhặt đồ, không Dash.

### 8.3 Mốc nhìn và quãng bay trống

`SightMark` là thứ chỉ để ngắm ở chỗ trống (PROPOSED, `map.md` 2.11). Mỗi chunk trong kho có một mốc, tọa độ theo chunk nên bản lật tự đi theo. Chỉ hiện ở khu Gần và Giữa.

- `LitWreck`: tấm vỏ ở L2 kèm đèn hổ phách nháy. `Silhouette`: bóng sáng hơn nền một chút của loài ghi ở `ContentID`, nhòe theo L2, lượn chậm.
- Đặt ở chỗ khối L1 không che quá nửa hình, xét cả tám bản lật. Khối cao đứng phía camera (tây nam) che được mốc nằm sau nó.
- Không va chạm, không tên, không lên bản đồ. Khi mốc ở giữa màn thì nằm đúng tọa độ của nó, lệch dần theo Parallax của L2.
- Cổng K13 mô phỏng đường bay trên 24 map và đo quãng không có gì trong khung hình. Thứ đáng nhìn, tính cả mốc nhìn lộ ra ít nhất nửa hình trong khung: P90 5,0 giây, phải không quá 8. Thứ đáng dừng (node, Driftlife, hazard, cụm mốc, Beacon): P90 9,2 giây, chỉ ghi số.

### 8.4 Map có hình dáng

Từ 2026-12-24 bản web bay trên map dáng A (`map.md` 2.14, 3.11). Mục 8 tới 8.3 ở trên là map chữ nhật, web không dùng nữa.

File `map-dang-a.json` sinh bằng `node tools/dung-map-dang-a.mjs`, gồm viền, khoảng đặc, khu, tên vùng, mười ngách, lòng Bụng Tàu, vật cố định, lối phải để trống và map ví dụ (`Example`). Map ví dụ cũng là map dự phòng. Các thứ thêm so với hình của gd-world:

| Thêm | Vì sao |
|---|---|
| Khối chèn dọc bốn khoảng đặc | Các khối bờ trong hình còn hở, người chơi chui được vào trong |
| Đá chắn trên đường cách đều giữa hai nhánh gần nhau | Không có thì bay vòng ngoài viền, lách tắt tới 173 u ở ngách 9 |
| Khối nối sau lưng Khoang Kẹt | Chỗ đó hở 3,5 u thông sang khu Gần, trong khi ngách này là ngõ cụt |
| Thân Sống Tàu xẻ thành lát dày 2 u | Để khoét được lòng mà va chạm vẫn là hộp |
| `Neck` của từng ngách | Chỗ hẹp nhất của cổ ngách và dãy vật bịt khi ngách đóng |

**Ghép theo seed** (`src/map/ghep-dang.mjs`, PROPOSED). Cùng seed, cùng pha thì ra cùng map. Mỗi lần thử:

1. Chọn 7 ngách mở: Bụng Tàu, 1 ở Gần, 2 ở Giữa, 3 ở Xa. Ngách đóng thì đặt dãy vật bịt ở cổ, kéo ra hết dải bay tự do hai bên.
2. Mỗi ô ghép bốc một chunk theo `ZoneTypeWeights`, đặt nghiêng 8 đến 24 độ sang trái hoặc phải. Hai ô kề nhau không cùng gốc.
3. Vật cản nào chạm vùng phải để trống, đè lên cụm mốc, hay để khe dưới 3 u với vật khác thì bỏ. Vùng để trống: hai đường chính và bốn hẻm rộng 5,5 u, lối 4 u tới từng ngách và từng vùng, 20 u quanh cửa khí, khoảng thoáng trước Cinder, miệng và phòng ngách.
4. Thêm cụm đá lẻ: 1 ở Gần, 5 ở Giữa, 40 ở Xa.
5. Loang trên lưới 1 u với người bán kính 1,5 u. Ngách nào đang mở mà không tới được thì thử lại, tối đa 20 lần, hết thì dùng map ví dụ.
6. Đặt Beacon, hazard, Oxygen Cache, tài nguyên, Driftlife, mốc nhìn. Marker lấy từ chunk, ô dựng tay dùng các điểm trống của ô. Chỉ dùng điểm tới được. Thưởng trong ngách trừ vào phần của khu. Hazard chặn mất lối thì bỏ.

Không dùng luật khớp cổng: chunk đã nằm nghiêng nên cổng không còn thẳng nhau, phép loang ở bước 5 thay cho nó.

Đo bằng `node tools/kiem-map-dang-a.mjs`, 500 seed: không seed nào phải dùng map dự phòng, đạt ngay lần thử đầu.

| Khu | Node, hệ số 0,3 | Node, hệ số 0,5 đang dùng | Kg ở 0,5 | Nhóm Driftlife ở 0,5 | Đá mỗi 1000 u2 |
|---|---|---|---|---|---|
| Gần, không tính Ember Mooring | 14,1 | 19,8 | 37 | 6,5 | 1,1 |
| Giữa | 29,4 | 41,7 | 77 | 13,9 | 0,5 |
| Xa | 73,9 | 73,7 | 140 | 26,2 | 4,4 |

| Quãng bay trống, 60 map | Hệ số 0,3 | Hệ số 0,5 |
|---|---|---|
| "Đáng dừng", P90 cả map | 11,8 giây | 9,8 giây |
| "Đáng dừng", P90 Gần, Giữa, Xa | 11,8, 13,6, 5,5 | 10,8, 9,7, 5,1 |
| "Đáng nhìn", P90 cả map, tối đa 8 | 7,3 giây | 7,0 giây |

Bay ra ngoài viền thì tới ngách, vùng hay cụm mốc nhanh hơn được nhiều nhất khoảng 35 u, do cắt góc mũi đất trong dải bay tự do. Cổng chặn ở 40 u.

Công tắc "Camera lùi ở Vực Trống" nằm trong F8, mặc định tắt: trong 40 u quanh giữa vùng thì khung lớn thêm 2, ra tới 75 u thì về cỡ thường.

**Số đang thử sau khi Lead bay lần đầu** (PROPOSED, `DECISIONS.md` 2026-12-24). Các mục 2, 4 và 5.1 ở trên cùng GDD vẫn ghi số cũ, đợi Lead chốt rồi sửa một lượt.

| Thứ | Trước | Đang thử |
|---|---|---|
| `Camera.Size` | 5 | 6,5 |
| `CalmWidth`, bay tự do ngoài viền | 8 u | 4 u |
| `PushSpeed` | 12 u/s | 18 u/s, đi ngoài trần `ExternalForceSpeedCap` |
| `RampTime` | 0,5 giây | 0,3 giây |
| `TargetDepth`, `ReleaseDepth` | 3 và 2 u | 8 và 6 u, trôi thêm khoảng 2 u khi dòng tắt |

Đích sâu hơn thì có thể nằm sau một khối. Người chơi đã qua viền cuốn mà gần như không nhích quá 0,2 giây thì dòng nhả. Trong hẻm hay ngách hẹp, qua đường giữa lối là dừng. Đo ở 41 điểm khắp viền: ra xa nhất 4,3 u, bị đưa vào tới 4,3 u bên trong viền, mất 0,8 giây. Hai bảng quãng trống và lách tắt ở trên đo ở số cũ. Đo lại ở khung 6,5, 40 map: "đáng dừng" P90 8,1 giây, "đáng nhìn" P90 5,4 giây.

Đứng yên ngoài không gian thì nhân vật thả lơ lửng: dập dềnh 0,08 u mỗi 3 giây, nghiêng 4 độ lệch nhịp, tay dang, chân co lệch nhau, 2 đến 4 giây vòi đẩy xì nhẹ một lần. Thả phím thì còn ngả theo đà rồi mới về thế này. Bụi và sao trôi rất chậm. Bật Giảm chuyển động thì giữ thế mà không động.

**Chế độ thử:** Bay thử, F1 tới F9 và hộp tin cập nhật chỉ hiện khi địa chỉ có `?dev=1` hoặc sau khi bấm Ctrl + Alt + D. Máy nhớ lựa chọn này.

## 9. Định dạng JSON

File gốc là một object, có `Meta` ghi quy ước đơn vị, trục và góc. Tên bảng, tên trường và enum theo `config/FieldRegistry.csv`. Khóa mở rộng chưa có trong FieldRegistry được liệt kê ở `Meta.ExtensionKeys`, nhãn PROPOSED.

| Khóa | Là gì |
|---|---|
| `schemaVersion` | Chỉ tăng khi đổi tên hoặc kiểu trường |
| `LayoutVersion` | Tăng 1 mỗi lần đổi bố cục. Ghi số này vào file số đo |
| `LayoutHash` | Mã của phần bố cục. Bố cục đổi mà mã chưa đổi thì cổng kiểm báo lỗi |
| `MapLayout`, `MapBounds`, `MapAnchorInstance`, `Landmark` | Lưới, biên, hai chunk neo, mốc cố định |
| `MapBounds.OpenRim` | Rìa map mở, công tắc và số của dòng đẩy, mục 5.1 |
| `LayerScatter` | Cỡ mảnh và khe hở khi rải L2, mục 2.3 |
| `ZoneDefinition`, `EnvironmentProfile`, `NavigationProfile` | Dải map, môi trường, luật bản đồ |
| `ChunkDefinition`, `Connector`, `SpawnMarker` | Kho chunk, cổng, marker |
| `HazardProfile`, `HazardMotion`, `HazardPlacement` | Loại hazard, cách chạy, vị trí |
| `FallbackLayout` | Map dự phòng, hazard bật sẵn, nội dung mẫu, chỗ lệch GDD |
| `GeneratorSettings` | Tham số ghép và 5 seed mẫu |
| `CinderScene`, `CinderEntrance`, `TowReference` | Toàn bộ Station Cinder, chỗ ra vào, số đối chiếu khi kéo buồng |
| `SpawnProfile`, `SpawnEntry`, `SpawnEntryScope`, `SpawnRules`, `OxygenCachePoint` | Rải nội dung trên map ghép theo seed |
| `PlayerMovement`, `DashProfile`, `PlayerExtra` | Bay |
| `GreyboxRules` | Luật riêng của greybox: số bình đầu chuyến, khi nào hiện nút về, Dash chặn gì, nhịp bíp |
| `GddOverrides` | Chỗ greybox cố ý khác luật game. `ApplyToUnity` là false thì không mang sang Unity |
| `OxygenConsumable`, `CargoStats`, `InventoryRules` | Bình Oxy, sức chứa kg, tầm nhặt |
| `OxygenProfile`, `OxyWarningProfile`, `OxygenCache`, `ExtractionProfile`, `TowProfile`, `NodeInteraction` | Oxy, đường về, kéo buồng, giữ phím ở node |
| `LayerVisualProfile`, `LayerCoverage`, `LandmarkDecor`, `ShadowVisualProfile` | Lớp sâu và bóng |
| `SightMark` | Mốc nhìn, mục 8.3 |
| `Camera`, `GreyboxShape`, `CreatureToken` | Camera, cỡ và màu khối, Driftlife |
| `MapDisplay`, `MapDisplayElement` | Minimap và World Map |
| `PlaytestThresholds` | Ngưỡng đạt và cách đo |
| `TempValues` | Số tạm cho trường đang là `null` |
| `FieldStatus` | Nhãn và nguồn của từng trường |

`null` nghĩa là TBD hoặc không áp dụng. Gặp `null` thì tìm trong `TempValues` theo `Table`, `RowID`, `Field`. `RowID` là `*` thì áp cho mọi hàng. Không có thì bỏ qua trường đó.

Các trường hay dùng nhất:

| Bảng | Trường | Kiểu, đơn vị | Nghĩa |
|---|---|---|---|
| ChunkDefinition | `ChunkDefinitionID` | id | Mã chunk |
| | `Weight` | số | Trọng số bốc khi ghép |
| | `DepthTags` | mảng `Near`, `Mid`, `Far` | Khu được đặt |
| | `RiskTag` | `Low`, `Medium`, `High` | |
| | `IsAnchor` | bool | Chunk neo, không bốc ngẫu nhiên |
| | `Obstacles` | mảng | Vật cản |
| Obstacles | `Shape` | `Box`, `Circle` | |
| | `Center` | `[x, z]`, u | Tâm, theo gốc chunk |
| | `Size` | `[dài, rộng]`, u hoặc null | Cỡ hộp trước khi xoay, theo X và Z |
| | `Radius` | u hoặc null | Cho hình tròn |
| | `RotationDeg` | độ | Xoay quanh tâm |
| | `Height` | u | Đỉnh so với mặt phẳng chơi |
| | `Role` | `ClosedSide`, `CornerMass`, `Interior` | Vách đóng, khối góc, vật bên trong. Chỉ để đọc |
| | `Kind` | `Wreck`, `Asteroid` | Chọn màu |
| Connector | `Position`, `Facing`, `PassageWidth` | `[x, z]`, độ, u | Tâm cổng, hướng ra ngoài, bề rộng |
| SpawnMarker | `LocalPosition` | `[x, z]`, u | Theo gốc chunk |
| | `MarkerType` | `Resource`, `Creature`, `Hazard`, `Beacon` | |
| | `HabitatTags` | mảng | `SmallDebris`, `PoweredWreck` |
| HazardPlacement | `Start`, `End` | `[x, z]`, u | Hai đầu đường trôi, tia hoặc luồng |
| | `PhaseOffset` | giây | Lệch pha |
| HazardMotion | `PushMode` | `Impulse`, `Flow`, `None` | Hất một lần, đẩy liên tục, không đẩy |
| | `PushDirection` | `AwayFromHazardCenter`, `StartToEnd` hoặc null | Hướng đẩy |
| | `PushDuration` | giây hoặc null | 0 là cộng vận tốc đúng một lần. null là không áp dụng |

Ví dụ một chunk, đã bỏ bớt trường:

```json
{
  "ChunkDefinitionID": "G-X01",
  "ChunkName": "Thân tàu gãy đôi",
  "ChunkType": "LargeWreck",
  "Weight": 6.667,
  "DepthTags": ["Near", "Mid", "Far"],
  "RiskTag": "Medium",
  "ConnectorIDs": ["G-X01:W", "G-X01:E"],
  "Obstacles": [
    { "ObstacleID": "V9", "Shape": "Box", "Center": [14.8, 4.6], "Size": [1.6, 6], "Radius": null,
      "RotationDeg": 0, "Height": 1.6, "Role": "Interior", "Kind": "Wreck" }
  ]
}
```

Marker và hazard của nó nằm ở bảng riêng, nối bằng `ChunkID` và `SpawnMarkerID`:

```json
{ "SpawnMarkerID": "G-X01:R1", "ChunkID": "G-X01", "LocalPosition": [16, 18.5], "MarkerType": "Resource" }
{ "HazardPlacementID": "G-X01:H02", "SpawnMarkerID": "G-X01:H1", "HazardProfileID": "H02",
  "Start": [24.2, 16.6], "End": [24.2, 12.1], "PhaseOffset": 0 }
```

## 10. Việc theo thứ tự

### Mốc 1

| Số | Việc | Xong khi |
|---|---|---|
| 1 | Đọc JSON, đổi tọa độ chunk ra map, vẽ map dự phòng | Bật ranh chunk thấy đủ 24 chunk đúng bảng 6.1. Lối vào Cinder ở phía trên, trạm ở dưới trái |
| 2 | Bay, Phanh, Dash, camera | Từ đứng yên đạt 6 u/s sau 0,33 giây. Thả phím trôi 1,5 u, Phanh trôi 0,5 u, sai số 0,1 u. Còn 4 Oxy thì bấm Dash không lao |
| 3 | Va chạm | Bay dọc mọi vách một phút không lọt, không kẹt. Tốc độ 15 u/s cũng không xuyên hộp mỏng nhất 1,3 u |
| 4 | Oxy, thất bại, làm lại | Đứng yên hết Oxy sau 330 giây. Ba mức cảnh báo hiện ở giây 165, 247,5 và 297 |
| 5 | Corridor và Beacon | Về được bằng cả hai đường. Vừa vào chuyến không thấy nút về, ra khỏi Corridor rồi quay lại mới thấy. Thả F ở giây thứ 4 thì hủy, giữ lại phải đủ 5 giây |
| 6 | Ba loại hazard | Bấm giờ 10 chu kỳ khớp bảng mục 5. Mỗi hazard né được ít nhất một lần mà không mất Oxy. Đứng yên cho H01 chạm: mất 8 Oxy một lần, văng 0,6 đến 0,8 u. Dash xuyên H02 lúc phóng thì không mất Oxy, không choáng |
| 7 | Node, Driftlife, Oxygen Cache theo nội dung mẫu | Đủ 43 node, 15 nhóm Driftlife, 2 Cache |
| 8 | Năm lớp sâu và bóng | Ghi lại một đoạn phím, chạy với lớp bật và tắt, người chơi dừng cùng một tọa độ. Cỡ và độ đậm bóng ở d = 2 và d = 4,5 khớp bảng 2.4 |
| 9 | Công cụ, bản đồ, xuất số đo | Bay một chuyến, tải file, mọi trường ở 7.2 có mặt. Mở World Map 10 giây thì Oxy giảm 10. Bay lên phải thì mũi tên trên Minimap cũng lên phải |

### Mốc 2

| Số | Việc | Xong khi |
|---|---|---|
| 1 | Dựng `CinderScene`, vào từ map ngoài bằng giữ E 1 giây | Vào ra được, hiện đúng chỗ ở bảng ra vào 6.3. Oxy giữ nguyên lúc chuyển cảnh, vào trong thì hao tiếp, không đầy lại |
| 2 | Ba cửa và ba Beacon | Chưa bấm phím nào thì chỉ tới được C1, C2, C3. Bấm 1 thêm C5, bấm 2 thêm C6, bấm 3 thêm C7 |
| 3 | Hazard | Bay giữa C2 ở z từ 3 đến 9 không trúng H01 lần nào |
| 4 | Kéo buồng | Số giây lệch bảng đối chiếu ở 6.3 dưới 15%. Bấm E giữa đường thì buồng nằm lại, móc lại được |

### Mốc 3

| Số | Việc | Xong khi |
|---|---|---|
| 1 | Ghép theo mục 8 | 5 seed mẫu khớp từng ô, đúng số lần thử, đúng Beacon |
| 2 | Kiểm map ghép | 1000 seed, 0 map sai luật, dưới 1% dùng map dự phòng |
| 3 | Rải nội dung | Cùng seed hai lần ra cùng nội dung. Hai seed khác nhau ra map khác nhau. Chạy 1000 seed thì p50 lệch bảng 8.1 không quá 1 node, 1 nhóm, và 0 map có dưới 3 chunk bật hazard |

Sau mỗi lần đổi JSON, chạy lại cổng kiểm. Trong Git Bash, từ gốc repo:

```
cd "$(git rev-parse --show-toplevel)/projects/game-moi"
ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" tools/kiem-greybox.mjs
```

Máy có node thì chạy `node tools/kiem-greybox.mjs`. Thêm `--tu-thu` để cổng tự làm hỏng dữ liệu trong bộ nhớ và chứng minh nó bắt được.

## 11. Kịch bản cho người thử

Ít nhất 5 người, mỗi người 5 chuyến trên map dự phòng. Chuyến 1 để làm quen, không tính. Chuyến 2 và 3 dặn "chơi cẩn thận". Chuyến 4 và 5 dặn "ở lại lâu nhất có thể". Tắt mọi công cụ. Không nhắc tới chunk, phòng hay ô.

| Câu hỏi | Đo gì | Đạt khi | Nhãn |
|---|---|---|---|
| Dễ lạc không | Ở điểm xa nhất, che bản đồ, hỏi trạm ở hướng nào | 80% lượt chỉ sai không quá 45 độ | PROPOSED |
| | Quãng về thật chia quãng ngắn nhất | Trung vị tối đa 1,5 lần | PROPOSED |
| | Số lần lạc: 15 giây đang về mà không gần thêm 6 u | 80% chuyến có 0 lần | PROPOSED |
| Lối đi vừa không | Số lần va vật rắn mỗi phút | Trung vị tối đa 4 | PROPOSED |
| | Số lần kẹt: giữ phím 1,5 giây mà dưới 0,5 u/s | 95% chuyến có 0 lần | PROPOSED |
| | Tỷ lệ đi ngang hazard mà không trúng | Trung vị ít nhất 70% | PROPOSED |
| Chuyến có nhịp không | Thời lượng chuyến | 4 đến 6 phút | LOCKED |
| | Quãng trống dài nhất: 7 u quanh người không có gì | Trung vị tối đa 20 giây | PROPOSED |
| | Tỷ lệ chuyến có vào khu Xa | 40% đến 80% | PROPOSED |
| | Thất bại khi chơi cẩn thận | Dưới 5% | LOCKED |
| | Thất bại khi chơi tham | 15% đến 40% | LOCKED |
| Có thấy chunk không | Hỏi "bạn thấy map gồm những gì" | Không ai nói phòng, ô vuông hay cửa | PROPOSED |

Nguyên tắc người chơi không được thấy chunk là LOCKED. Cách hỏi và ngưỡng ở hàng cuối là của gd-world.

Với 5 người chỉ có 10 chuyến mỗi kiểu, tỷ lệ thất bại mới là dấu hiệu, chưa phải kết luận. Cách đo đầy đủ nằm ở `PlaytestThresholds`.

## 12. Còn mở và số tạm

**Ngoại lệ chỉ có ở greybox, không mang sang Unity:** nút về trạm chỉ hiện sau khi người chơi rời Corridor một lần (`CorridorPromptRequiresExit` là true). Luật của game là về được ngay lúc xuất phát, để kết thúc sớm pha Sáng (LOCKED P-GDM-11). Greybox không có pha ngày, nên chuyến về ngay chỉ làm bẩn số đo. Ngoại lệ khai ở khóa gốc `GddOverrides`.

| Việc | Số tạm trong JSON | Chờ |
|---|---|---|
| Bề rộng Recovery Corridor | 6 u. Dash rồi thả phím trôi khoảng 4,8 u, nên 6 u vừa đủ để không bay lố | TBD-07 |
| Vỏ trạm Ember đè lên Corridor | `map.md` để vỏ trạm tới x = 0, trong khi Corridor cũng nằm phía tây x = 0. Tạm cắt vỏ trạm lùi về x = -6 | TBD-07 |
| Thời gian chuyển cảnh khi về | 1 giây | TBD-07 |
| Khu Xa rộng một hay nhiều cột | Hai cột (24/12, PROPOSED). Cuối khu Xa cách cửa khí 40 giây, bằng 12% bình Oxy một chiều. Xem số `FarZoneVisitRatio` rồi mới chốt | TBD-07 |
| Bán kính mở sương, cỡ và phạm vi Minimap | 10 u, 300 x 212 px, 20 u | TBD-10 |
| Tầm nhặt và khai thác | 1,5 u | TBD trong FieldRegistry |
| Thời gian chuyển bóng giữa hai mặt nhận | 0,2 giây | TBD-MAP-01 |
| Oxy mất và nhịp hazard | Theo mục 5 | TBD-09 |
| Tốc độ xoay thân | 720 độ mỗi giây | TBD-03 |
| Mật độ tài nguyên và Driftlife | 25% và 35% marker | TBD-08 |
| Rìa map mở và cách rải L2 | Mục 5.1 và 2.3 | Lead bay thử, GD-095 |
| Hai ô của map dự phòng | Đã đổi ở cả `map.md` 6.4 | GDM chốt khi hết greybox |

Bố cục trong chunk đã qua kiểm hình học bằng máy, chưa ai bay thử. Thời lượng chuyến trên bố cục này chưa đo.
