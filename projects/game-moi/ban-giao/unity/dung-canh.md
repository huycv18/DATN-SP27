# Dựng một cảnh từ hình rời

Mỗi phòng và mỗi vùng là vài chục hình PNG chồng lên nhau. `SceneLayout.csv` ghi mỗi hình đặt ở đâu. Trang này lấy hành lang C2 của Station Cinder làm ví dụ.

Cách làm viết cho một project Unity bất kỳ. Tên file mã trong trang là mã bản web, nằm ở `06_BanWeb/`.

## Kiểm đã làm

C2 và Xưởng đã sửa (KH05) được dựng lại **chỉ từ thư mục này**, rồi so từng điểm ảnh với ảnh chụp trong bản web ở cùng chỗ đứng.

| Cảnh | Điểm ảnh lệch không quá 12/255 | Chỗ còn lệch |
|---|---|---|
| C2 | 99,51% | Recall Beacon giữa phòng: đồ của lối chơi, không thuộc hình cảnh |
| KH05 đã sửa | 100% | Không |

Phép so tắt lớp ánh sáng tính bằng mã, vì lớp đó không nằm trong hình. Cảnh ngoài trời có lớp sâu L2 tới L4 **chưa so**.

| Dựng lại từ gói | Trong game, chỉ hình | Trong game, đủ ánh sáng |
|---|---|---|
| ![C2 dựng lại](KiemDungLai/C2_1_DungLai.png) | ![C2 chỉ hình](KiemDungLai/C2_2_GameChiHinh.png) | ![C2 đủ sáng](KiemDungLai/C2_3_GameDuSang.png) |
| ![KH05 dựng lại](KiemDungLai/KH05-Repaired_1_DungLai.png) | ![KH05 chỉ hình](KiemDungLai/KH05-Repaired_2_GameChiHinh.png) | ![KH05 đủ sáng](KiemDungLai/KH05-Repaired_3_GameDuSang.png) |

Dựng xong ở Unity thì ra được cột thứ hai trước. Khớp rồi mới làm ánh sáng để ra cột thứ ba.

**Chưa dựng thử cảnh nào trong Unity**, phép kiểm trên chạy bằng Python. Việc đầu tiên nên làm: dựng riêng C2 theo mục 1, 2 và 4, camera ngắm vào `(X 30, Z 7,5)`, Size 5,7, mọi cửa đóng như ảnh mẫu (ảnh KH05 ngắm vào `(-2,6, 8,2)`, Size 5,1), so với cột "Trong game, chỉ hình". Khớp rồi mới dựng phòng khác. Lệch thì xem trước Pixels Per Unit, Pivot và Color Space.

## 1. Đặt một hình

1. Import: Sprite, Pixels Per Unit theo cột `PixelsPerUnit`, Pivot để Center, Wrap Mode Clamp. Max Size để 4096, vì có hình rộng hơn 2048.
2. Đặt GameObject ở `(CenterX, 0, CenterZ)`, Rotation `(45, 45, 0)`, Scale 1. Rotation trùng camera nên hình không bị méo.
3. Camera orthographic, Rotation `(45, 45, 0)`. Size lúc bay 5,7. Trong phòng trạm 5,1.

Muốn tự kiểm một hình trên màn cao 1080 px, camera ở `(cx, cz)`, `k = 540 / Size`:

- Ngang, tính từ giữa màn: `0,7071 x ((X - cx) - (Z - cz)) x k`
- Lên trên, tính từ giữa màn: `0,5 x ((X - cx) + (Z - cz)) x k`
- Cỡ hình: `Width / PixelsPerUnit x k`

`PosX, PosZ, PivotX, PivotY` là cách đặt thứ hai (Pivot chọn Custom), ra cùng một chỗ. Pivot kiểu này nằm ngoài 0 tới 1, và 34 file dùng ở nhiều chỗ nên mỗi chỗ một pivot. Dùng `CenterX, CenterZ` thì mỗi file chỉ cần một sprite.

Hình lớn đã cắt thành ô 1024, đặt đúng cột là liền nhau.

## 2. Vẽ theo thứ tự

| Thứ tự | Layer | Là gì | Cách xếp |
|---|---|---|---|
| 1 | `L4`, `L3`, `L2` | Lớp sâu ngoài trời | Theo `DrawOrder`, trôi theo camera (mục 7) |
| 2 | `Outside` | Vỏ, nóc quanh phòng | Theo `DrawOrder` |
| 3 | `Floor` | Sàn | Theo `DrawOrder` |
| 4 | Bóng | Tính bằng mã | Mục 5 |
| 5 | `L1` | Vách, máy, thùng, cùng người, quái, đồ nhặt | Theo chân (mục 3) |
| 6 | Tối và đèn | Tính bằng mã | Mục 6 |
| 7 | `Light` | Đèn và màn hình vẽ sẵn, `Blend` là `Add` | Vật liệu cộng sáng, `Blend SrcAlpha One` |
| 8 | `L0` | Tiền cảnh | Phủ lên người thì còn 55% |

Mỗi dòng của bảng là một Sorting Layer, theo đúng thứ tự đó. Trong một Sorting Layer thì Order in Layer bằng `DrawOrder`, số nhỏ vẽ trước. Riêng `L1` phải tính Order in Layer lúc chạy (mục 3).

Lót phía dưới: Cinder dùng `Floor` của `CINDER-OUTSIDE`, phòng trong trạm dùng `Outside` của `HUB-Broken` hay `HUB-Repaired`.

**Không gian màu:** bản web trộn màu thẳng trên giá trị sRGB. Project để Color Space là Linear thì chỗ nửa trong suốt và đèn cộng sẽ ra khác ảnh mẫu. Để Gamma thì khớp công thức ở đây. Chọn Linear thì phải chỉnh lại độ mạnh của đèn bằng mắt.

Nguồn: `src/render/render.mjs` (hàm `draw`), `canh.mjs` (`chiaLop`), `src/tram/ve.mjs` (`drawTram`).

## 3. Ai che ai

`Footprint` là chân của món trên sàn, đơn vị u. So hai món bằng chân, không bằng tâm hình:

1. Tìm một trục tách rời hai chân (trục X, trục Z, và pháp tuyến của từng cạnh). Món ở phía xa camera theo trục đó vẽ trước. Có nhiều trục thì lấy trục hướng thẳng về camera nhất.
2. Không tách được thì món có `X + Z` của tâm chân lớn hơn vẽ trước.

Người là một vòng tròn nhỏ quanh chân. Vách dài nên chỉ so tâm là sai. Nguồn: `src/render/hinh.mjs` (`order`, `sortScene`).

**Vật che người:** ở ngoài trời và Cinder, vật cao hơn 0,5 u che người thì khoét một lỗ mờ bầu dục 270 x 189 px quanh người (px ở size 5), giữa lỗ vật còn 25%. Trong trạm thì vẽ lại người ở 45% đè lên vật.

## 4. Vách và cửa của Cinder

Vách chung của hai phòng có hai bản, mỗi lúc chỉ hiện một bản:

| Cột | Giá trị | Hiện khi |
|---|---|---|
| `Show` | `own` | Người đang ở phòng `Scene`, hoặc phòng `SharedWith` đang ẩn |
| `Show` | `unless-shared` | Người không ở phòng `SharedWith` |
| `Door` | `D1`, `D2` | Cửa đó còn đóng. Đang mở thì hai nửa trượt sang hai bên, chờ 0,8 giây rồi trượt 0,4 giây |
| `LightOf` | `DrawOrder` của một món | Món đó đang hiện. Món ẩn thì đèn của nó cũng ẩn |

Phòng sau cửa đóng thì ẩn cả phòng: D1 giấu C5, D2 giấu C6 và C7, D3 giấu C7. Ví dụ đứng ở C2 thì thấy vách bắc thấp đầy máy của C2 (`own`), bước lên C3 thì vách đó đổi sang bản của C3.

Khi `Light` của phòng này bị món của phòng khác đứng trước che thì xóa đèn ở chỗ che, kẻo sáng xuyên vách. Nguồn: `src/render/phong.mjs` (`lopHien`), `canh.mjs` (`chanDen`).

## 5. Bóng

Bóng vẽ trên sàn, trước mọi vật đứng. Số ở `SceneLight.csv` và `LightSource.csv`.

| Phần | Công thức |
|---|---|
| Món nào đổ bóng | Món có `Footprint`, người, quái. Trong trạm trừ vách, trụ, ống vòng, holo. Ở Cinder trừ món tên bắt đầu bằng `PH-` |
| Dài | `min(3,8, ShadowPerHeight x WorldHeight)`, nhân `0,6 + 0,6 x d / Radius`. Người tính là 1 u |
| Đậm | `ShadowStrength x (1 - (d / Radius)²)`, d là khoảng cách tới đèn. Người lấy ít nhất 0,25 rồi nhân `PlayerShadow` |
| Số bóng | Tối đa hai, từ hai đèn đậm nhất có `ShadowStrength` lớn hơn 0 |
| Ngoài trời | Một hướng nắng `SunDirDeg`, đậm `SunShadow`, dài tối đa 2,2 u |
| Màu | `rgb(8, 8, 30)`, nhân lên sàn, nhạt dần về đuôi qua 5 nấc |

Mọi món còn có một vệt tối ôm sát chân, nới 0,1 và 0,22 u. Nguồn: `src/render/anh-sang.mjs` (`bongCua`, `bong`).

## 6. Tối, đèn, ngày và đêm

Vẽ một bản đồ sáng cỡ 1/4 màn rồi **nhân** lên cảnh, sau vật đứng và trước lớp `Light`:

1. Trong nhà: tô cả màn bằng `AmbientColor x OutsideAmbient`, rồi trong đa giác phòng (kéo cao 2,4 u) tô `AmbientColor x Ambient`. Viền chân vách tối thêm theo `CornerDark`. Ngoài trời: tô `Ambient + SunStrength`. Riêng bến tô `Ambient`, thêm một vũng nắng bán kính `SunRadius`. `AmbientColor` chỉ lấy sắc: chia cho kênh lớn nhất của nó trước khi nhân.
2. Mỗi đèn cộng hai vũng. Vũng trên sàn hình bầu dục, cao bằng 0,707 lần rộng, bán kính `Radius`, mạnh `Strength`. Vũng tròn ở độ cao `Height`, bán kính `0,55 x Radius`, mạnh `0,7 x Strength`. Đèn trong phòng cắt theo phòng, trừ đèn có mã kết thúc bằng `-loi-ra`.
3. **Sáng theo khoảng cách:** `(1 - (d / Radius)²)²`.
4. `Strength` lớn hơn 1 thì phần dư đi vào bản đồ thứ hai, trộn kiểu Color Dodge.
5. Người, quái, đồ nhặt và chỗ có hình `Light` giữ nguyên độ sáng. Khoét chúng ra khỏi bản đồ bằng chính hình của chúng.
6. Người có đèn mũ: ba vũng trắng ngà phía trước, cách 0,9, 2 và 3,3 u.

**Làm trong Unity:** bản đồ sáng là một RenderTexture, phủ lên cảnh bằng một quad có `Blend DstColor Zero`. Cách này chạy ở cả Built-in và URP. Color Dodge ở bước 4 phải đọc màu nền: Built-in dùng `GrabPass`, URP dùng Renderer Feature. Light 2D chỉ có ở URP với 2D Renderer, và độ tắt dần của nó khác công thức ở bước 3, dùng thì phải chỉnh lại số.

Hai cột phụ: `Desaturate` làm sàn quanh đèn xám bớt trước khi nhân sáng, `DustBeam` là luồng bụi sáng từ đèn chính.

**Đèn chập:** `FlickerKind` ở `LightSource.csv` trỏ tới dòng cùng tên ở `LightFlicker.csv`. Cả màn không quá 3 lần sáng tối đột ngột mỗi giây, đây là giới hạn an toàn cho người nhạy sáng. Bật "giảm chuyển động" thì mọi đèn đứng yên.

**Đổi nơi:** hai bộ số trộn dần trong 0,9 giây. Ngoài trời, bến nhường dần cho vùng đang bay trong khoảng 6 tới 22 u tính từ bến.

**Ban đêm** (mức N là 0,55, chỉ ngoài trời):

| Phần | Đổi |
|---|---|
| Nền trời, lớp sâu | Phủ `#00122A`, mức `(1 - NightFactor) x N / 0,55`, `NightFactor` ở `SpaceMood.csv` |
| Sàn ngoài trời | Phủ `#00122A` mức N |
| Vật đứng | Phủ `#131116` mức `min(N, 0,45)`, thêm vệt sáng ở mép trên |
| `Ambient` | Nhân `1 - 0,22 x N` ở nơi có nắng |
| Đèn | Mạnh thêm `0,15 x N` ở nơi có nắng |

Nguồn: `anh-sang.mjs` (`phu`, `mucSong`, `chon`), `dem.mjs`, `dan.mjs` (`phaDem`).

## 7. Lớp sâu trôi theo camera

`DriftX, DriftZ` là chỗ camera đứng mà hình nằm đúng vị trí. Mỗi khung cộng thêm vào vị trí:

`(1 - Parallax) x (camera - Drift)` trên X và Z.

| Lớp | Parallax | Sáng | Bão hòa | Mờ (px ở 108 px mỗi u) |
|---|---|---|---|---|
| `L0` | 1,25 | Giữ nguyên | Giữ nguyên | 0 |
| `L2` | 0,85 | 60% | 55% | 1,5 |
| `L3` | 0,65 | 40% | 35% | 3 |
| `L4` | 0,4 | 25% | 20% | 6 |

Hình L2 tới L4 trong gói **chưa** làm tối và mờ. Làm một lần lúc nạp, đừng làm mỗi khung. Sau mỗi lớp phủ một lớp sương màu nền trời, đậm theo `FogL2Percent`, `FogL3Percent`, `FogL4Percent` ở `SpaceMood.csv`, càng xa trạm càng đậm.

Hình của vùng `VG1` tới `VG8` chỉ hiện khi camera ở trong vùng, tắt dần từ 4 tới 8 u ngoài ranh. Nguồn: `canh.mjs` (`doanTroi`, `theoVung`), `config/VisualDepth.csv`.

## 8. Hình động

| Cột | Cách chạy |
|---|---|
| `Frames`, `FrameIndex`, `CycleSeconds` | Mỗi khung một file. Hiện file có `FrameIndex = floor((t mod Cycle) / Cycle x Frames)` |
| `BlinkSeconds` | Mỗi chu kỳ sáng `min(1, Blink / 2)` giây rồi tắt |
| `SpinSeconds`, `SpinOnFloor` | Quay một vòng. Hiện chưa hình nào dùng |

Mỗi lúc chỉ 6 món gần giữa màn được động, nhiều hơn thì rối mắt. Các hàng cùng `Scene` và cùng `Item` là một món.

## Chưa rõ

| Chỗ | Ghi chú |
|---|---|
| Lớp ánh sáng tốn bao nhiêu thời gian mỗi khung trong Unity | Chưa đo |
| Đa giác từng phòng trong trạm để tô `Ambient` | Không có trong gói hình. Bản web tính ở `src/tram/ve.mjs` (`nocPhong`) |
