# Quy cách nạp hình (GD-094)

Người viết: Tech Lead, 2026-12-23. GDM duyệt cùng ngày. Người đọc: Art Lead, gd-world. Món nào cần vẽ xem `object-nen-va-map.md`.

**Kết luận:** không vẽ mỗi khối xác tàu một hình. Khối hộp dùng texture phẳng, code tự ghép lên mặt trên và mặt bên, vừa mọi cỡ và mọi góc. Chỉ vật có dáng riêng mới vẽ sprite. Hình nào có thì hiện hình, chưa có thì hiện khối, nên giao từng món một được.

| Đếm trên 18 chunk | Số |
|---|---|
| Khối hộp, thiên thạch tròn | 107 và 19 |
| Tổ hợp cỡ, cao, góc khác nhau | 97. Vẽ từng hình thì không kham nổi |
| Khối hộp có xoay lệch lưới | 10. Cách texture vẫn vừa |
| Chiều cao so với bán kính của thiên thạch | 1,0 đến 1,1. Một hình phóng thu dùng cho mọi cỡ |

## 1. Bốn kiểu hình

| Kiểu | Dùng cho | Art vẽ gì |
|---|---|---|
| **Khối** | Xác tàu, vỏ Ember, vỏ Cinder, Rạn vụn | Hai texture nhìn thẳng góc, không vẽ xiên. Mặt trên 4 x 4 u, lặp được bốn phía. Mặt bên 4 u ngang x 2,5 u cao, lặp được theo chiều ngang, code cắt bớt phía dưới |
| **Sprite** | Thiên thạch, node, container, Beacon, Cache, mảnh trôi H01, mảnh của L0, L2, L3, L4 | Hình đã xiên đúng góc camera, nền trong suốt |
| **Sàn** | Corridor, sàn bến, H02, H03 | Texture vuông nhìn từ trên xuống, code tự ép thành hình thoi. Hình tròn thì vẽ tròn |
| **Mảnh chắp** | Mép rách, ống, dây gắn lên khối hộp để bớt vuông | Sprite nhỏ, ba loại: mép trái, mép phải, góc gần camera. Thuộc đợt 1 (GDM chốt). Cách vẽ ở mục 3b |

## 2. Cỡ file

| Lớp | px mỗi u trong file |
|---|---|
| L0, L1, L2, texture khối và sàn | 216 (gấp đôi cỡ hiện ở 1080p, đủ nét ở 4K) |
| L3 | 108 |
| L4 | 54 |
| Nền trời | Một hình 3176 x 1968, không cần lặp. Ít nhất 3044 x 1876, đủ cho cả map và 16 u ngoài viền (8 u bay tự do, 8 u tới biên cứng), ở 1080p, góc camera mặc định |

- PNG 8 bit, nền trong suốt, sRGB. Hai cạnh chia hết cho 4, cạnh dài tối đa 2048 (trừ nền trời). Chừa mép trong suốt ít nhất 4 px. Texture khối và sàn thì vẽ kín mép, không chừa.
- Cỡ texture khối: mặt trên 864 x 864, mặt bên 864 x 540.
- Code cho mỗi khối bắt đầu texture ở một chỗ khác nhau, cố định theo mã khối, nên 104 khối không giống hệt nhau. Khối dài hơn 4 u vẫn lặp trong chính nó, vì vậy tránh vẽ một chi tiết quá nổi trong texture.
- Texture khối được có nhiều biến thể, code chọn theo từng ô 4 u với tỷ lệ chỉnh được (thử a 60%, b 25%, c 15%). Mọi biến thể phải khớp mép với a: mặt trên khớp bốn phía, mặt bên khớp trái và phải. Chi tiết chính nằm gọn trong khoảng 2 u ở giữa ô, vì khối thường nhỏ hơn 4 u nên ô hay bị cắt. Tên: `ENV-03_top_b.png`, `ENV-03_side_b.png`. Vết rách chỉ nằm trong mặt khối, muốn mép ngoài lởm chởm thì dùng mảnh chắp ENV-04.
- Cỡ sprite ở 216 px mỗi u, tính cả chiều cao h:

| Chân đế | Rộng (px) | Cao (px) |
|---|---|---|
| Tròn bán kính r | 432 x r | 305 x r + 153 x h |
| Hộp w x d, cạnh theo lưới | 153 x (w + d) | 108 x (w + d) + 153 x h |
| Vật quay mặt về camera (nhân vật, máy nhỏ) | theo hình | 216 x h |

Thiên thạch vẽ ở cỡ lớn nhất: r = 2 u, h = 2,2 u, tức khoảng 864 x 948 px chưa kể mép. Code chỉ thu nhỏ, không phóng to.

## 3. Điểm neo và chân đế

- Tâm chân đế luôn nằm ở **giữa bề ngang ảnh**. Art chỉ ghi một số: khoảng cách từ mép dưới ảnh lên tâm chân đế, tính bằng px của file.
- L1: tâm chân đế là chỗ vật chạm mặt phẳng chơi. L0, L2, L3, L4: lấy tâm của **mặt trên**, vì bóng rơi lên mặt đó.
- Ghi chân đế thật theo u: `r = 2` hoặc `w = 3, d = 1,4`. Code dùng số này để phóng hình khớp collider. Collider luôn lấy từ JSON, hình không đổi được va chạm.
- Phần chân của hình phải lấp kín chân đế. Phần nhô ra ngoài không quá 0,25 u, tức 54 px (PROTOTYPE), để người chơi không bị chặn bởi chỗ trống.

## 3b. Mảnh chắp

Mảnh bám vào **mép trên** của khối hộp, ở hai mặt nhìn thấy, phủ xuống mặt bên.

| Loại | Mép chạy thế nào trên màn | Độ dài mép mỗi mảnh | Điểm neo, giữa bề ngang ảnh |
|---|---|---|---|
| `left` | Từ góc gần camera đi lên bên trái, mỗi u lệch 153 px ngang, 108 px dọc | 1 u hoặc 2 u | Giữa đoạn mép |
| `right` | Từ góc gần camera đi lên bên phải, cùng độ dốc | 1 u hoặc 2 u | Giữa đoạn mép |
| `corner` | Đỉnh góc gần camera, nơi hai mép gặp nhau | Mỗi bên tối đa 0,5 u | Đúng đỉnh góc |

- Phủ xuống mặt bên tối đa 1 u (153 px), vì khối thấp nhất chỉ cao 1,2 u. Nhô ra ngoài tối đa 0,25 u.
- Mặt trái sáng hơn mặt phải. Không lật mảnh trái thành mảnh phải.
- Code tự rải: khoảng 3 u một mảnh (PROTOTYPE), cùng một khối luôn ra cùng một kiểu. 10 khối hộp xoay lệch lưới không gắn mảnh, vì mép của chúng dốc khác.

## 4. Ai làm gì với ánh sáng

| Việc | Ai |
|---|---|
| Màu thật, mảng sáng tối trên thân vật, sáng từ trên trái | Art |
| Mặt bên của khối hộp: vẽ ánh sáng đều | Art |
| Làm tối mặt bên: trái còn 82%, phải còn 56% so với mặt trên (PROTOTYPE) | Code |
| Nhòe, sương, giảm sáng, giảm bão hòa của L0, L2, L3, L4 | Code, theo `LayerVisualProfile`. **Art giao hình nét, đủ sáng** |
| Bóng rơi của vật L1 xuống lớp dưới, viền 2 px của L1 | Code. Art không vẽ |

Không lật ngang sprite L1 vì sáng sẽ sai phía. L2, L3, L4 được lật.

## 5. Tên file và nơi để

- Tên: `ENV-<số>[_<phần hoặc trạng thái>]_<biến thể>.png`, không dấu, không khoảng trắng. Mã ENV lấy từ `object-nen-va-map.md`.
- Ví dụ: `ENV-07_a.png`, `ENV-07_b.png`, `ENV-03_top_a.png`, `ENV-03_side_a.png`, `ENV-14_floor_a.png`, `ENV-27_used_a.png`, `ENV-04_left_a.png`, `ENV-04_right_a.png`, `ENV-04_corner_a.png`.
- Tech Lead để file ở `projects/game-moi/greybox-web/anh/`, Art giao theo mục 9. File gốc nhiều lớp giữ bên Art.
- Sửa hình thì giữ đúng tên cũ.
- Repo này công khai. Lead cho commit ảnh map do nhóm tự làm trong `anh/` (2026-12-23, GDM hỏi). Không đưa ảnh ref của họa sĩ khác vào. Push vẫn chờ Lead bảo riêng.

Mỗi lần giao, Art gửi kèm bảng này. Tech Lead khai vào `anh/bang-anh.json`, Art không cần viết code.

| File | Kiểu | Tâm chân đế cách mép dưới (px) | Chân đế (u) | Dùng cho |
|---|---|---|---|---|
| `ENV-07_a.png` | Sprite | 310 | r = 2 | Mọi thiên thạch tròn |
| `ENV-03_top_a.png` | Khối, mặt trên | | | Mọi xác tàu |
| `ENV-04_left_a.png` | Mảnh chắp trái | 180 | mép 2 | Mọi xác tàu |

## 6. Dùng lại cho Unity

Cùng file PNG, không xuất lại. Pixels Per Unit bằng số px mỗi u ở mục 2. Pivot đặt theo điểm neo ở mục 3. Texture khối và sàn đặt Wrap Mode là Repeat nên không gộp atlas. Phần này theo luật 36 đến 38 của `gdd/he-thong/ky-thuat.md`, chưa thử trong Unity.

## 7. Thử trước khi vẽ nhiều

Giao trước **ba file**: một thiên thạch, một mặt trên, một mặt bên. Ghép vào bản web, Lead nhìn thật rồi mới vẽ tiếp. Ba file này đủ thay hình cho 104 khối xác tàu và 19 thiên thạch. Còn ba khối đá hình hộp ở G-M05 cần texture đá riêng.

## 8. Trạng thái

| Phần | Trạng thái 2026-12-23 |
|---|---|
| Khối, sprite, sàn, mảnh chắp, nền trời | Code đã chạy, có test. Thiếu hình hay hình hỏng thì vẽ khối |
| Hình đang gắn | `ENV-07_a` (thiên thạch), `ENV-03` a, b, c (xác tàu). Sẽ thay theo góp ý của Lead: giảm đổ nát, giảm chi tiết và độ nổi bật |
| Ban đêm | Code tự pha tối và lạnh nền, vật rắn. Art không vẽ bản đêm riêng |
| Hoạt ảnh | Chưa có. Mỗi hình là một ảnh tĩnh |
| Driftlife khi chơi, tàu ở cảng, UI, icon | Code chưa nhận hình. Driftlife giao Dev 1 làm chỗ gắn. UI chờ concept mới được duyệt |
| Nhân vật | Không theo quy cách này. Có bản vẽ 2D được duyệt thì dựng 3D, xem `greybox-web/NHAN-VAT-3D.md` |
| Số 82%, 56%, 0,25 u | PROTOTYPE, GDM duyệt 2026-12-23, chỉnh khi thấy hình thật |

## 9. Bàn giao từ Art tới bản web

Lead chốt 2026-12-23: Art vẽ bằng PhotoCraft hoặc VectorCraft, rồi giao thẳng cho Tech Lead gắn vào game. Không giao hình gen thẳng. "Vào game" lúc này là bản greybox web, chưa phải Unity.

1. Art tự soát: đúng tên, đúng cỡ, nền trong suốt, mép lặp khớp nhau, không có chữ hay logo.
2. Art để PNG vào thư mục giao của mình bên `art/`, gửi Tech Lead đường dẫn và bảng ở mục 5. Không ghi đè thẳng vào `greybox-web/anh/`, vì hình đang chạy ở đó.
3. Tech Lead kiểm file, chép vào `anh/`, khai `bang-anh.json`, chụp cùng một chỗ trước và sau, soi F9 xem hình có lệch va chạm không.
4. Lệch va chạm hay che tín hiệu chơi (báo đòn, hazard, vật nhặt, lối về) thì báo GDM. Sai cỡ hay sai điểm neo thì trả Art kèm ảnh chụp.
5. Đạt đủ test thì cập nhật Artifact.
