# Jonas và Mei: hình và số đo để dựng vào game (GD-144)

Người viết: Art Lead, 2026-12-28. Đặc tả chung vẫn là `greybox-web/NHAN-VAT-3D.md`, file này chỉ ghi phần riêng của hai người.
Tranh của Thơ còn ghi "chưa duyệt" ở góc tờ, bản bốn người số 15 đã được ok (`ghi-chu.md` của nhánh `feature/artist`, 2026-12-28).

## Jonas: đã sẵn sàng

| Thứ | File | Ghi chú |
|---|---|---|
| Tranh bốn góc | `art/C/16-concept-art-v2/nhan-vat/chinh/goc-jonas-ngoai-v1.png`, `goc-jonas-trong-v1.png` | Lấy từ nhánh của Thơ, chỉ đọc |
| Số đo | `tools/nhan-vat-3d/so_do.py` (`JONAS_NGOAI`, `JONAS_TRAM`), đã sinh vào `src/nhan-vat/so-do.mjs` | Việt và Niamh không đổi một byte |
| Hình phủ | `anh/nhan-vat/jonas-ngoai.webp`, `jonas-tram.webp` | Gồm cả ảnh mặt |
| Màn chọn nhân vật | `dung-jonas`, 450 x 620 | Cùng tỷ lệ với Việt (620) và Niamh (583): Jonas cao 583 px trong khung |
| Home | `nen-home-jonas`, 611 x 640 | Hiện rộng 300 px thì cân với Việt rộng 252 px |
| Dấu trên bản đồ | `dau:map-minh-jonas` | Tròn, lam ngọc `#1FB5D6` theo Slot 2 |
| Chân dung thoại | `anh/tam-concept/chan-dung/jonas_binh_thuong.webp` | Một vẻ mặt. Người chơi chưa có lời thoại và chân dung Việt, Niamh cũng chưa khai trong `bang-anh.json`, nên chưa khai Jonas |

### Đoạn cần thêm vào mã

Art đã dựng thử bằng đúng các đoạn này trên bản sao, chưa sửa `src/`.

`mau.mjs`:

```js
  lamJonas: '#1EB4D5', // vật cảnh
  navyJonas: '#424468', // vật cảnh
  navyJonasDam: '#353657', // vật cảnh
  xamTim: '#BEB3C9', // vật cảnh
  daJonas: '#FDCCAD', // vật cảnh
  tocJonas: '#C07A62', // vật cảnh
  kemJonas: '#FEE8DA', // vật cảnh
  longMuJonas: '#8FA9CC', // vật cảnh
```

`dung.mjs`, trong `NGUOI`: `jonas: { cao: 0.94, bu: 1.04 }`. Trong `RIENG`:

```js
  jonas: { // hai bình, dây chéo và nút bấm nằm sẵn trong nét vẽ
    nhan: 'xamTim', long: 'longMuJonas', goc: [392.5, 201, 1195, 537], tam: [392.5, 400, 1196],
    den: { tam: [252, 305, 1137], r: 24, vanh: 'lamJonas' },
    xach: { r: 5, diem: [[253, 280, 1137], [253, 262, 1135], [258, 255, 1131], [270, 254, 1123], [280, 258, 1115], [283, 270, 1112], [284, 288, 1112]] },
    san: { tam: [393, 280, 1210], co: [44, 5, 46] },
    ngua: 14,
    quaiTram: { goc: [392, 182, 1185, 556], mau: 'kemJonas', rong: 21, day: 6, tam: [392, 330, 1180], diem: [[343, 326, 1246], [338, 305, 1236], [335, 284, 1218], [333, 267, 1190], [334, 263, 1165], [336, 270, 1135], [346, 292, 1108], [364, 322, 1090], [392, 362, 1080], [424, 403, 1085], [450, 434, 1093]] },
  },
```

Jonas không có `ongTho`, `quai`, `dayTui`, `bui`, nên `dungModel` phải bỏ qua khi thiếu. Quai đèn `xach` dùng màu `navyJonas`.

### Chỗ Dev phải để ý

| Chỗ | Vì sao |
|---|---|
| Hai vòi xả | Bộ phận tên `voiP` và `voiT`, không phải `voi`. Khí phụt ra ở hai chỗ, `m.voi` hiện chỉ nhận một |
| Đứng và đi | Cần `KIEU.jonas` và `CU_CHI.jonas` (`ho-so-nhan-vat.md`: khoanh tay, đẩy gọng kính). Đùi to nên tay buông cách thân khoảng 0,15 (`xoeTay`), không thì ngón cái chạm đùi. Hai chân đã cách nhau sẵn trong tranh, `rong` để 1 |
| Cỡ | `bu` 1,04 để Jonas ở đồ trạm cao trên màn bằng 0,94 của Việt. Ở đồ ngoài hai bình cao ngang mũ nên cả dáng cao hơn Việt một chút |
| Bề ngang | Rộng khoảng 0,65 chiều cao, tay buông. Kiểm lọt cửa và đứng cạnh máy bằng hình, va chạm giữ 0,4 u |
| Vũ khí | Tay trên rất to. Chưa thử cầm súng, xem tay trái với tới không |
| Màn chọn | Bốn thẻ trong 880 px thì mỗi thẻ hẹp hơn dáng Jonas, `object-fit: contain` sẽ thu Jonas nhỏ hơn người khác. Nới khung hoặc cho hình tràn hai bên |
| Test | `nhan-vat.test.mjs` ghi "hai người", cần thêm Jonas |

### Khác tranh

- Khăn vai kết thúc ngang, trong tranh võng xuống ở giữa.
- Tóc là một chỏm trơn cộng 11 ngọn nhọn (`ngon-toc0` tới `ngon-toc10`), ít ngọn hơn tranh.
- Dây đeo và viền xanh nhòe một chút ở chỗ mặt trước chuyển sang mặt nghiêng.

### Sửa sau khi GDM soi (2026-12-29)

- `quaiTram`: hai quai yếm của đồ trạm là dải rời, dựng bằng `k.quai`, bên kia lấy đối xứng quanh `goc[0]`. Nét vẽ phần trên khuy đã xóa khỏi hình phủ, nên thiếu đoạn này thì Jonas không có quai.
- Khăn vai nới rộng theo góc sau của tranh, phủ hết đầu vai.
- `nguaTram` (Mei): ngửa đầu 14 độ ở đồ trạm để thấy mặt. Lúc ngửa phải xoay cùng nhau mọi bộ phận tên bắt đầu bằng `dau`, `chom-toc`, `ngon-toc`, `duoi-toc`, áp cho cả hai người và cả hai bộ đồ. Đồ trạm không có mũ nên trục xoay là khớp `dau`.
- `duoi-toc0` tới `duoi-toc6` (Mei): đuôi tóc vểnh, tách rời để gắn xương nảy.
- Bốn người cạnh nhau ở cỡ trong game: `art/C/17-demo-web/to-kiem-bon-nguoi.png`.

## Mei: đã sẵn sàng

| Thứ | File | Ghi chú |
|---|---|---|
| Tranh bốn góc | `goc-mei-ngoai-v1.png`, `goc-mei-trong-v1.png`, cùng thư mục với Jonas | Chỉ đọc |
| Số đo, hình phủ | `MEI_NGOAI`, `MEI_TRAM` trong `so_do.py`, `anh/nhan-vat/mei-ngoai.webp`, `mei-tram.webp` | |
| Màn chọn nhân vật | `dung-mei`, 271 x 620 | Mei cao 508 px trong khung |
| Home | `nen-home-mei`, 434 x 560 | Hiện rộng 215 px |
| Dấu trên bản đồ | `dau:map-minh-mei` | Vuông, vàng chanh `#D8E21F` theo Slot 3 |
| Chân dung thoại | `mei_binh_thuong.webp` | Một vẻ mặt, chưa khai, như Jonas |

`mau.mjs`:

```js
  limeMei: '#D6E013', // vật cảnh
  navyMei: '#454772', // vật cảnh
  xamMei: '#DACBD0', // vật cảnh
  kemMei: '#FEE9DC', // vật cảnh
  daMei: '#FDDBC6', // vật cảnh
  tocMei: '#85595F', // vật cảnh
  tocMeiSang: '#8F5D66', // vật cảnh
  longMuMei: '#C4C8DE', // vật cảnh
```

`dung.mjs`: `mei: { cao: 0.82, bu: 1.09 }` trong `NGUOI`. Trong `RIENG`:

```js
  mei: { // hai bình, tai gấu và váy nằm trong số đo
    nhan: 'limeMei', long: 'longMuMei', goc: [390, 182, 1218, 556], tam: [390, 320, 1228],
    ongTho: { mau: 'kemMei', r: 5, gan: 10, diem: [[381, 334, 1262], [379, 346, 1262], [372, 357, 1256], [364, 360, 1249], [357, 355, 1240], [354, 344, 1232]] },
    den: { tam: [284, 338, 1186], r: 29, vanh: 'limeMei' },
    xach: { r: 3.2, diem: [[276, 312, 1180], [276, 292, 1180], [280, 286, 1183], [292, 286, 1194], [296, 292, 1197], [296, 312, 1197]] },
    san: { tam: [390.5, 254, 1223], co: [34, 4, 36] },
    ngua: 16, nguaTram: 14,
  },
```

Mei có `ongTho` nhưng không có `quai`, `dayTui`, `bui`. Quai đèn dùng màu `navyMei`.

| Chỗ Dev phải để ý | Vì sao |
|---|---|
| Váy gắn vào thân, không có khớp | Hông gập khoảng 0,4 rad thì chân chưa đâm qua váy (đã thử). Chạy hay co chân gập hơn thế phải xem lại, cần thì cho váy nghiêng theo chân trước |
| Hai vòi xả | `voiP`, `voiT` như Jonas |
| Đứng, đi, cử chỉ | Cần `KIEU.mei`, `CU_CHI.mei` (`ho-so-nhan-vat.md`: vỗ balo hai cái, nhún rồi xoay nhìn quanh) |

Khác tranh: nhìn nghiêng mặt chỉ hiện một dải hẹp phía trước, đế giày phẳng không có răng, móc khóa gấu bông in trên váy chứ không treo rời.
