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
- Tóc trên đỉnh là một chỏm trơn, không có ngọn tóc tua.
- Dây đeo và viền xanh nhòe một chút ở chỗ mặt trước chuyển sang mặt nghiêng.
