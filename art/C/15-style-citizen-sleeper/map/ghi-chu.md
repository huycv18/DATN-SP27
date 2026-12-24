# Map vùng bay theo cách vẽ nhân vật Citizen Sleeper (2026-12-23)

**Ảnh AI (GPT), bản concept, chưa duyệt, chưa qua art-critic. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau. Luật vẽ: `../style-chung.md`. Không gắn ảnh Citizen Sleeper vào prompt.

Camera: vẽ isometric theo hướng artist, Lead chốt top-down 45 độ không xoay.

## Bản đang trình

Xem `so-sanh-1920x1080.png` trước (hàng trên là ảnh mốc, hàng dưới là bản mới).

| File 1920x1080 | Khu | Màu chủ đạo | Bản gốc GPT, sửa bằng code |
|---|---|---|---|
| `01-ember-mooring-1920.png` | Ô đầu tiên ngoài cửa khí | Trắng ngà và cam Ember, xác tàu xám xanh | `01-ember-mooring-v2-1.png` |
| `02-bai-vo-1920.png` | Bãi vỡ, Vành đai ngoài | Xanh thép | `02-bai-vo-v3-1.png`, ghép thêm Cinder ở xa |
| `06-cua-khi-1920.png` | Cửa khí | Vàng đất | `06-cua-khi-v3-1.png`, xóa vết giống chữ, dìm hậu cảnh |
| `07-xac-lon-1920.png` | Xác lớn | Tím mận | `07-xac-lon-v1-1.png` |
| `08-thien-thach-bang-1920.png` | Thiên thạch và băng | Đá xám xanh, băng nhạt | `08-thien-thach-bang-v2-1.png`, xóa khe gió vẽ nhầm lên đá |
| `09-may-khi-1920.png` | Mây khí | Xanh rêu nhạt | `09-may-khi-v2-1.png` |
| `10-cinder-1920.png` | Cinder | Đỏ gạch và tro | `10-cinder-v2-1.png`, dìm tinh vân ở góc |

`ghep-viet-<khu>.png` là map có Việt cao 108 px. Hình Việt dùng tạm `viet-ngoai-d1-1.png`, dáng chưa chốt.

## Đổi gì so với ảnh mốc

Ảnh mốc là hình của chính phòng Art, đợt style1v1 (2026-12-07 tới 12-10): `C/02-style-frame/style1v1/full/` cho khu 02, `C/06-moi-truong/style1v1-10-full/` cho các khu khác, theo `sinh.sh`. Không phải ảnh của bên khác.

| Khu | Giữ | Đổi |
|---|---|---|
| Ember Mooring | Mọi mảnh, góc nhìn, khung cắt | Chỉ nét và màu |
| 02, 06, 07, 09, 10 | Góc nhìn, vị trí và dáng ngoài của mảnh, vật chính | Sàn gạch thành lòng tàu rỗng, cầu nối thành khúc dầm gãy, bỏ thùng máy, sinh vật, tia lửa, phần lớn cây. Lý do: nhân vật bay, không vẽ sàn hay đường đi (`../../06-moi-truong/style-cs-v1/ghi-chu.md`) |
| 08 | Góc nhìn, vị trí và dáng ngoài của khối đá | Phòng kim loại trên đá thành thiên thạch đặc, chỉ còn 3 mẩu tường |

## Số đo

Nét đúng chỗ: phần nét của ảnh mốc còn nằm trong 6 px ở bản mới. Cột trùng ngẫu nhiên để biết mức nền. Trừ Ember Mooring, số thấp hơn vì đã cố ý bỏ sàn, cây và đồ trên sàn.

| Khu | Nét đúng chỗ | Trùng ngẫu nhiên | Việt với khoảng trống quanh người |
|---|---|---|---|
| Ember Mooring | 98% | 48% | 6,9:1 |
| Bãi vỡ | 74% | 32% | 7,1:1 |
| Cửa khí | 70% | 37% | 7,0:1 |
| Xác lớn | 63% | 33% | 7,1:1 |
| Thiên thạch và băng | 54% | 33% | 7,0:1 |
| Mây khí | 55% | 31% | 6,9:1 |
| Cinder | 63% | 34% | 7,0:1 |

Tương phản đo ở 1 điểm mỗi map (Ember Mooring 2 điểm), đều trên khoảng trống. Chưa đo khi Việt bay sát trước mảnh sáng.

## Lỗi còn lại

- Mây khí: mặt trên tường sáng ngang bộ đồ trắng của Việt. Bay sát tường thì 21% vùng quanh người sáng hơn người, là chỗ dễ lẫn nhất. Tường cũng còn hơi giống bê tông.
- Băng ở khu 08 sáng hơn Việt. Đặt điểm chơi thật thì tránh bay trước băng hoặc hạ băng xuống.
- Bãi vỡ: vành dưới của vỏ Ember còn mặt trên phẳng, hơi giống hiên đứng được.
- Ember Mooring: cuộn cáp, hộp ở 3 cụm giữa là vật nhặt có sẵn trong ảnh mốc, đang vẽ dính vào nền. Khi dựng thật phải tách thành sprite riêng.
- Tiền cảnh mới có ở mép Ember Mooring, Cửa khí, Xác lớn. Các map là một ảnh liền, chưa tách lớp parallax.
- 1920x1080 là phóng từ khoảng 1672x941, nét hơi mềm.

## Các bản thử và bài học prompt

| Bản | Vì sao bỏ hoặc sửa |
|---|---|
| `01 v1` | Nét đứt chạy quanh mọi mảnh, kim loại giống vải khâu. Khối style viết cho quần áo, vẽ đồ cứng phải thêm câu "METAL, NOT CLOTH" |
| `02 v1` | Mép vỡ thành bậc thang, có bóng đổ xuống khoảng không |
| `02 v2`, `06 v1` | Xin mép kim loại cong thì ra móc và sừng, nhìn như sáp chảy. Câu đúng: tường giữ mép thẳng, mỗi mảnh một chỗ rách, đầu cắt cụt |
| `06 v2` | Màu cát cộng vết nứt thành tường đá. Phải ghi là thép sơn, có đường ghép tấm và khe gió |
| `08 v1` | Câu bỏ sàn làm thiên thạch rỗng thành cái bát |
| `09 v1` | Mép nhọn như sừng, chấm trên xương tàu giống chữ số |
| `10 v1` | Màu gạch nhạt nhìn như đất nung |

## Dựng lại

Prompt đầy đủ của mỗi ảnh là `prompt-<tên>.txt`. Ref 1 là ảnh mốc, ref 2 là `viet-ngoai-v3a-1.png` cho Ember Mooring và `01-ember-mooring-v2-1.png` cho các khu còn lại.

| Việc | Lệnh |
|---|---|
| Sinh lại, chạy từ `art/` | `bash C/15-style-citizen-sleeper/map/sinh.sh 07-xac-lon:v2` (cần `p-07-xac-lon-v2.txt`) |
| Sửa lỗi nhỏ bằng code | `python -X utf8 -I lam_sach.py` |
| Đo nét, ghép Việt, phóng 1920, tờ so sánh | `python -X utf8 -I map.py net`, `viet`, `xuat`, `to` |
