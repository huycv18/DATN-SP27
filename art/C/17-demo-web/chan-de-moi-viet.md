# Bảng chân đế mới, phần của art-viet (ART-58)

Đơn vị u. "Trên màn" là ngang x cao đo trên hình. Dáng đứng của Việt cao 1,0 u. Tờ kiểm: `to-kiem-ti-le-viet.png`, chạy lại bằng `to_ti_le.py`.

## Đã đổi hình

| Mã | Chỗ | Tâm x, z | Trên màn, cũ | Trên màn, mới | `anchorUp` cũ | `anchorUp` mới | Chân đế trong dữ liệu |
|---|---|---|---|---|---|---|---|
| ENV-26_a, ENV-26_on_a, Recall Beacon | Vành đai ngoài, Cinder | theo map | 1,28 x 1,94 | 1,05 x 1,61 | 101 | 84 | Tròn r 0,4, không va chạm. Đề nghị `Height` 2 thành 1,6 |
| ENV-27_a, ENV-27_used_a, Oxygen Cache | Vành đai ngoài | theo map | 0,81 x 1,11 | 0,58 x 0,81 | 64 | 47 | Tròn r 0,4, không va chạm. Đề nghị `Height` 1 thành 0,8 |
| ENV-13_bac, trụ bắc kèm ngưỡng (EMBER-005) | Bến Ember | 0,4, 38,35 | trụ cao 2,49 | trụ cao 1,49 | 421,4 | 417,4 | Hộp 0,8 x 0,7, cao 0,75. Giữ nguyên |
| ENV-13_nam, trụ nam (EMBER-006) | Bến Ember | 0,4, 33,65 | 0,93 x 2,49 | 0,94 x 1,49 | 193 | 193 | Hộp 0,8 x 0,7, cao 0,75. Giữ nguyên |
| ENV-16_a, phao Recovery Corridor và đèn ngách | Hành lang, miệng ngách | theo map | 0,54 x 0,89 | 0,37 x 0,61 | 45 | 32 | Không va chạm |
| ENV-15_a, ENV-15_b, cọc neo (EMBER-001, 002) | Bến Ember | 11, 41,5 và 11, 30,5 | 2,80 x 2,64 | 1,95 x 1,86 | 114,4 | 114,8 (px mỗi u 154) | **Hộp 3 x 1,4 x 1,2 đổi thành 2,1 x 1,0 x 0,85**, tâm giữ nguyên |

- **`base` trong khai báo phải luôn bằng số trong `GreyboxShape`.** Code phóng hình theo tỉ số hai số đó. Nếu gd-world đổi `Radius` của Beacon hay Cache thì đổi `base.r` cho bằng, không thì hình lại to nhỏ sai.
- **Cọc neo chỉ nhỏ lại sau khi đổi khối va chạm** trong `map-dang-a.json`, do `dung-map-dang-a.mjs` sinh ra (gd-world). `base` mới đã khai là 2,1 x 1, nên trước lúc đó code vẫn phóng hình cho vừa khối cũ. Hình và va chạm vì thế không lệch nhau lúc nào.
- **Trụ cửa khí: chân và ngưỡng đứng yên trên sàn bến** (Art Lead chốt), đỉnh hạ xuống 1 u trên màn. Khối va chạm vẫn ở mặt phẳng bay (cao 0 đến 0,75 u), còn đỉnh trụ giờ ở khoảng -0,66 u, tức nằm ngay dưới khối đó.

## Cảng: đo rồi, giữ nguyên

| Mã | Khối, dài x rộng x cao | Đích trong bảng chuẩn | Lệch |
|---|---|---|---|
| PORT-FAB | 1,2 x 1,2 x 1,2 | ngang 1,4, cao 1,3 | 14% và 8% |
| PORT-COUNTER | 0,8 x 0,8 x 0,5 | cao 0,55 | 9% |
| PORT-STASH, ô cất | 1,0 x 0,8 x 0,5 | không có trong bảng, ngang hông Việt | - |
| PORT-COOL, bình làm mát | tròn r 0,45, cao khoảng 0,9 | không có trong bảng, van ngang ngực Việt | - |
| PORT-WASTE, khay chất thải | 0,9 x 0,9 x 0,3 | không có trong bảng, thấp hơn gối | - |
| PORT-TA01, TA02, tàu Oru | 2,4 x 1,2 x 0,9 | không có trong bảng, buồng lái dài 0,68 | - |

Món hàng trên tay và trên quầy do code vẽ cỡ 0,75 u (`goods` trong `src/render/cang.mjs`), gần bằng Niamh. Đề xuất 0,5 u.

## Cảng xoay 45 độ (ART-59)

Hình ở `anh/tam-concept/E/45/`, khai báo `45/khai-bao-E.json`. Tờ kiểm `to-kiem-E-45.png`. Dựng lại: `cang_roi.py --xoay 45 --ra 45`. Đưa vào game: `cang_roi.py --xoay 45`, ghi đè tên cũ. Cỡ mọi món giữ như bảng trên, chỉ đổi hướng.

**Trục:** u là +X (lên phải màn), v là +Z (lên trái màn), tức `x = u, z = v`. Khối dự phòng đổi `rotDeg` từ -45 thành 0. w chạy theo X, d chạy theo Z.

| Mã | Tâm x, z | w x d x cao | `anchorUp` | Mặt trước |
|---|---|---|---|---|
| PORT-FAB, PORT-FAB_hot | -5,2, 0 | 1,2 x 1,2 x 1,2 | 69 | -Z, xuống phải |
| PORT-COUNTER, ba ô | -3,6, rồi 1,1, 0, -1,1 | 0,8 x 0,8 x 0,5 | 46 | -Z |
| PORT-STASH | -3,6, -2,4 | 1,0 x 0,8 x 0,5 | 49 | -Z |
| PORT-COOL | -5,6, 2,6 | tròn r 0,45 | 39 | Van ngả về -Z |
| PORT-WASTE, PORT-WASTE_full | -5,6, -2,6 | 0,9 x 0,9 x 0,3 | 51 | -Z |
| PORT-TA01, TA02, dock 1 và 3 | 2,6, 5,2 và 2,6, -5,2 | 2,4 x 1,2 | 62 và 45 | Mũi về -X, xuống trái |
| PORT-TA01, TA02 `doc`, dock 2 | 7,6, 0 | 1,2 x 2,4 | 62 và 45 | Mũi về -Z, xuống phải |
| PORT-DOCK `len`, `xuong` | 2,6, 5,2 và 2,6, -5,2 | 3,5 x 1,85 | xem khai báo | Hướng ra +Z và -Z |
| PORT-DOCK `phai` | 7,6, 0 | 1,85 x 3,5 | xem khai báo | Hướng ra +X |

**Cả ba dock giờ có hai lớp.** Thêm hai trạng thái `len_truoc` và `xuong_truoc`, cùng kiểu với `phai_truoc` đã có. Thứ tự vẽ mỗi dock: `len`, tàu, `len_truoc`. Hình không có `_truoc` gồm trụ xa và bậc cửa, hình `_truoc` là trụ gần camera.

**Thứ tự vẽ cả phòng:** dock 1, dock 2 và tàu của chúng, sàn, vách +Z và +X, đồ và người theo x + z giảm dần, vách -X và -Z, cuối cùng dock 3 và tàu của nó.
