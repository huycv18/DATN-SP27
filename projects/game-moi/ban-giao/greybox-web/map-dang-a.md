# Dựng map dáng A trên bản web

gd-world gửi Tech Lead, 2026-12-24. Luật ở `gdd/he-thong/map.md` mục 2.14 và 3.11. Tờ này thay phần hình dáng của `map-gap-bon.md`. Mật độ, tỷ lệ loại chunk, hazard và kho chunk giữ như cũ. Mọi số là PROPOSED.

## Dữ liệu có sẵn

| File | Dùng làm gì |
|---|---|
| `ban-giao/art/map-dang-a.json` | Đỉnh viền, khoảng đặc, thân tàu, đá, ngách, đường bay của một map ví dụ. Quy ước trục và góc nằm ở đầu file |
| `sim/dang-a.json` | Lưới ô: ô nào ghép chunk, ô nào dựng tay, khu của từng ô, lỗ mở giữa hai ô |

Hai file cùng một hình. Ô (cột, hàng) trong `sim/dang-a.json` đếm hàng từ 0 ở y = -120, nên trừ 5 là ra số hàng của `greybox-map.json`.

## Phải sửa gì

| Phần | Việc | Cỡ việc |
|---|---|---|
| `ghep.mjs`, danh sách ô | `CellOrder` chỉ gồm 67 ô ghép chunk. 61 ô dựng tay, gồm mọi ô có phòng ngách, 14 ô cụm mốc và 2 ô neo đặt trước | Nhỏ |
| `ghep.mjs`, khu | Đọc khu theo ô, thay `ColumnDepthTags` theo cột. Trường `khu` trong `sim/dang-a.json`, tính theo vùng chứ không theo x | Nhỏ |
| `ghep.mjs`, cụm mốc | Vị trí cố định, bỏ bước bốc chỗ trong `placeClusters` | Nhỏ |
| `ghep.mjs`, khớp cổng | Cạnh chung có lỗ mở phủ đúng cổng giữa ô thì giữ luật khớp cổng. Lỗ mở lệch khỏi cổng giữa thì không xét khớp cổng. Ô dựng tay chỉ có tối đa 3 cạnh mở thì ô ghép bên cạnh phải mở về phía nó. Ô (5, 7) theo số hàng của `greybox-map.json` phải mở phía nam, không thì cả nhánh ngách 6 bị cắt rời | Vừa |
| `ghep.mjs`, thứ tự điền | Điền ô còn ít chunk hợp nhất trước. Điền theo thứ tự cố định gần như không ghép nổi hình này | Vừa |
| `ghep.mjs`, cột sát hành lang | Chỉ ba ô cột 0, hàng 0 tới 2 phải mở phía tây | Nhỏ |
| Beacon | Một ở khu Giữa từ cột 6 trở đi, một ở khu Xa tới cột 10, một ở khu Xa cột 11 và 12. Luật cách 2 cột giữ nguyên | Nhỏ |
| Nội dung ở ô mép | Marker và vật cản nằm ngoài viền thì bỏ. Ô dựng tay có marker, không có hazard, trừ ngách | Vừa |
| Ngách | Mở 7 trên 10 theo seed, theo `map.md` 2.14 ý 12. Ngách đóng có vật bịt miệng. Thưởng dời từ phần của khu | Vừa |
| `ria.mjs` | Tính trong, ngoài và độ sâu theo khoảng cách tới đường viền, thay cho hình chữ nhật `BaseArea`. Luật đưa về chỗ vừa ra và các số dòng cuốn giữ nguyên | Vừa |
| `build.mjs`, minimap, World Map, `metrics`, bảng F8 | Đọc đường viền, thay cho `PlayArea` | Vừa |
| 16 chunk | Xoay chéo thân tàu trong chunk để hết cảnh xếp song song, rồi chạy lại phép kiểm khe 3 u và lối né. `RotationDeg` đã có sẵn | Vừa |
| Bờ đặc | Lấy từ JSON, gộp được thành khối lớn hơn. Phần không gộp vẫn phải kín theo viền | Vừa |
| Bụng Tàu | Thân Sống Tàu khoét lòng theo `ngach` số 4, trường `long`. Vỏ phía trên mờ đi khi người chơi ở trong | Nhỏ |
| Cổng kiểm, bảng 6.4 | Bỏ phép so khung chữ nhật, tạo lại map dự phòng. Gửi bảng cho gd-world chép vào `map.md` cùng lúc với bản web | Vừa |

## Đã thử tới đâu

Tôi vá một bản sao của `ghep.mjs` theo sáu dòng đầu của bảng, chưa có Beacon và nội dung, rồi chạy 3000 seed: cả 3000 ghép được, P50 thử 1 lần, nhiều nhất 6 lần. Bản vá nằm ở thư mục ghi chú chung của các phiên, `gd-world-kiem/thu-ghep-a.mjs`, chỉ để tham khảo.

Phép ghép đó chỉ xét cổng nối. Khe 3 u giữa vật cản của chunk và viền chưa kiểm.

## Phải đạt

- Dưới 1% số lần sinh phải dùng map dự phòng.
- Từ mọi chỗ về được Corridor, mọi ngách đang mở tới được, khe ít nhất 3 u.
- Không lách tắt được qua bờ đặc hay viền mở. Bay thử dòng cuốn ở góc lõm và ở mũi nhô.
- Trước lối vào Cinder trống 24 u.
- Đo lại quãng bay trống ở hệ số 0,3 và 0,5 cho khu Gần và Giữa, gửi gd-world. Sim ở `map.md` 8.1 cho thấy 0,5 hợp hơn trên hình này.
- Thêm mức camera lùi size 5 tới 7 ở Vực Trống vào bảng F8, mặc định tắt.
