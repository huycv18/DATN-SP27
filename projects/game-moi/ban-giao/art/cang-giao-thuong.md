# Cảng giờ giao thương: bàn giao cảnh (GD-123, ART-76)

game-moi. Phòng Art, 2026-12-25. Cảnh `KH07-giao-thuong` trong bảng hình, khóa `tram:KH07-giao-thuong`.

Góc xoay chéo 45 độ theo G54 (Lead chốt 2026-12-24 "Xoay chéo đi nhé"). Tọa độ là u, v của `BO_CUC`, gốc giữa sàn, camera cỡ khung 6,5 đứng yên ở (0; 0). Script vẽ tự dừng nếu `BO_CUC` đổi số.

## Lớp

| Lớp | Có gì | Vẽ lúc nào |
|---|---|---|
| ngoai | Bến, mái Cradle, vách xa, sáu tay neo. Nới 36 px mỗi mép cho rung màn | Đầu tiên |
| san | Sàn, ba ray, ba vòng đậu | Sau ngoai |
| L1 | Máy chế, quầy ba ô, kệ cất, bình làm mát, khay chất thải, sáu trụ cửa neo | Xếp độ sâu cùng người và tàu, theo tâm `foot` |
| L1 tên bắt đầu "Vách gần" hoặc "Trụ góc" | Vách thấp phía gần camera | Sau mọi vật, như `vachGan` hiện tại |
| sang, "Đèn và màn trong phòng" | Đèn vách, màn, vòng quầy | Luôn bật, cộng sáng |
| sang, "Đèn cửa neo 1" tới 3 | Quầng ở trụ và ngưỡng cửa | Chỉ khi dock đó có tàu |

## Cách nối

Bản nối thử chạy được nằm ở `art/C/20-boi-canh/noi_cang.mjs`: 11 cặp đoạn cũ, đoạn mới của `render/cang.mjs`. Chụp thử: `cd projects/game-moi && node ../../art/C/20-boi-canh/chup_cang.mjs <thư mục> noi A:-1.6,0 tau=TA01,TA02,TA01`.

- Có cảnh thì bỏ sàn cũ, `tuong`, vòng dock màu GRID, `PORT-DOCK` và năm vật PORT cũ. Vòng đỏ khi kẹt khóa neo vẫn giữ.
- Hàng trên quầy, tàu, người, thẻ đơn giữ như cũ, không đổi tọa độ.
- Khối chất thải vẽ ngay sau món "Khay chất thải", nhỏ còn 0,62 u để nằm lọt trong khay.
- Máy quá nhiệt trước đây đổi hình `PORT-FAB_hot`. Cảnh mới chưa có hình riêng, đề xuất phủ ánh cam nhấp nháy lên món "Máy chế".

## Tàu

`PORT-TA01`, `PORT-TA02` và bản `_doc` thay hình tại chỗ, cùng khổ, cùng chân đế. TA02 đổi thân xanh lá sang lam như màu nhận diện trong code.

## Ánh sáng

Đã thêm nơi `KH07-giao-thuong` vào `SceneLight.csv` và năm đèn vào `LightSource.csv`. Tranh đã vẽ sẵn ánh sáng nên nền để 0,95, chỉ dùng để người và tàu ăn sáng, đổ bóng. Ba đèn `kh07-giao-thuong-neo-1` tới 3 chỉ bật khi dock có tàu. Phần này chưa thử trong game.

## Khung chân đúng theo BO_CUC

`xuat.mjs` đoán khung chân từ mép dưới của hình. Hình ở cảnh này có ống và đế chìa ra ngoài nên đoán lệch tới 0,6 u. Khung đúng của cả 15 món, tính từ `BO_CUC` bằng chính script dựng khối, cùng dạng với `CHAN_CHEO`:

```js
const CHAN_CANG = {
  'Máy chế': [[-5.2, -0.6], [-4.0, -0.6], [-4.0, 0.6], [-5.2, 0.6]],
  'Quầy ba ô': [[-3.5, -1.5], [-2.7, -1.5], [-2.7, 1.5], [-3.5, 1.5]],
  'Kệ cất': [[-3.6, -2.8], [-2.6, -2.8], [-2.6, -2.0], [-3.6, -2.0]],
  'Bình làm mát': [[-5.62, 2.68], [-4.78, 2.68], [-4.78, 3.52], [-5.62, 3.52]],
  'Khay chất thải': [[-5.75, -2.15], [-4.85, -2.15], [-4.85, -1.25], [-5.75, -1.25]],
  'Trụ neo 1 trái': [[0.63, 3.87], [1.07, 3.87], [1.07, 4.43], [0.63, 4.43]],
  'Trụ neo 1 phải': [[4.13, 3.87], [4.57, 3.87], [4.57, 4.43], [4.13, 4.43]],
  'Trụ neo 2 trái': [[6.37, 1.53], [6.93, 1.53], [6.93, 1.97], [6.37, 1.97]],
  'Trụ neo 2 phải': [[6.37, -1.97], [6.93, -1.97], [6.93, -1.53], [6.37, -1.53]],
  'Trụ neo 3 trái': [[0.63, -4.43], [1.07, -4.43], [1.07, -3.87], [0.63, -3.87]],
  'Trụ neo 3 phải': [[4.13, -4.43], [4.57, -4.43], [4.57, -3.87], [4.13, -3.87]],
  'Vách gần tây': [[-6.8, -4], [-6.5, -4], [-6.5, 4], [-6.8, 4]],
  'Vách gần nam trái': [[-6.8, -4.3], [0.85, -4.3], [0.85, -4], [-6.8, -4]],
  'Vách gần nam phải': [[4.35, -4.3], [6.8, -4.3], [6.8, -4], [4.35, -4]],
  'Trụ góc nam': [[-6.9, -4.4], [-6.3, -4.4], [-6.3, -3.8], [-6.9, -3.8]],
};
```

| Món | Tâm đang có | Tâm đúng |
|---|---|---|
| Trụ góc nam | -7.01; -4.37 | -6.6; -4.1 |
| Khay chất thải | -5.49; -1.68 | -5.3; -1.7 |
| Vách gần tây | -6.96; -0.21 | -6.65; 0.0 |
| Vách gần nam trái | -3.27; -4.53 | -2.98; -4.15 |
| Vách gần nam phải | 5.54; -4.19 | 5.57; -4.15 |
| Máy chế | -5.16; 0.19 | -4.6; 0.0 |
| Kệ cất | -3.36; -2.44 | -3.1; -2.4 |
| Quầy ba ô | -2.95; -0.19 | -3.1; 0.0 |
| Bình làm mát | -5.53; 2.95 | -5.2; 3.1 |
| Trụ neo 1 trái | 0.64; 4.11 | 0.85; 4.15 |
| Trụ neo 1 phải | 4.19; 4.11 | 4.35; 4.15 |
| Trụ neo 2 trái | 6.55; 1.79 | 6.65; 1.75 |
| Trụ neo 2 phải | 6.46; -1.81 | 6.65; -1.75 |
| Trụ neo 3 trái | 0.4; -4.41 | 0.85; -4.15 |
| Trụ neo 3 phải | 4.02; -4.31 | 4.35; -4.15 |

## Hai mảnh nối cho khung rộng (GD-155, 2026-12-29)

Khung 3:1 rộng 4.212 px ở cỡ gốc, tranh cũ rộng 2.590. Hai mảnh ở `greybox-web/anh/canh/KH07-giao-thuong-rong/` lấp phần thiếu, tranh cũ không đổi file nào.

| Mảnh | Cỡ px | Tải | Khi mở | `anchor` |
|---|---|---|---|---|
| `trai.webp` | 910 x 1498 | 96 KB | 5,5 MB | 2158, 749 |
| `phai.webp` | 910 x 1498 | 52 KB | 5,5 MB | -1248, 749 |

- Bản nhẹ thu nửa cỡ bằng `xuat_nho.py`, hai mảnh cộng lại 2,7 MB khi mở.
- Bảng hình là `bang.json` trong cùng thư mục, khóa `tram:KH07-giao-thuong:rong`, trường `rongHon: 1.78` nghĩa là chỉ nạp khi khung rộng hơn 16:9. Để trong thư mục con vì `tools/gop-anh.mjs` tự nhặt mọi bảng nằm ngay trong `canh/`, lúc đó màn 16:9 cũng phải tải.
- Vẽ ngay sau "Bến và mái Cradle", trước "Sàn Cảng". Mảnh phủ từ mép khung 16:9 (cách tâm 1.248 px), đè lên 47 px viền lật gương cũ mà màn 16:9 không thấy.
- Có hai mảnh rồi thì bỏ `latMep` cho Cảng, nếu không sẽ bị tối thêm một lớp.
- Dựng lại bằng `art/C/20-boi-canh/keo_cang.py`. Bên trái lấy từ tranh bến đã duyệt, bên phải GPT vẽ nối.
