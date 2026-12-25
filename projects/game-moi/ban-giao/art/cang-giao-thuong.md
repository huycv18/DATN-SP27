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
