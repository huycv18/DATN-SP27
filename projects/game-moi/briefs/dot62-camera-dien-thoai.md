# Đợt 62: camera gần hơn trên điện thoại (GD-156)

Slug: `game-moi`. Giao: Tech Lead, Dev 1 làm. gd-combat soát trận Scrapmaw.

Lead 2026-12-29, sau khi chơi bản 138 trên điện thoại: "Nhân vật bị nhỏ quá hãy chỉnh lại tỉ lệ cam và gameplay."

## Vì sao nhỏ

Camera size 5,7 chốt cho màn máy tính. Trên máy Lead (962 x 325) nhân vật chỉ còn 28,5 px, khoảng 9% chiều cao của một vùng chơi vốn đã thấp.

| Size | Nhân vật ở 962 x 325 | To hơn | Nhìn lên, xuống | Nhìn sang hai bên |
|---|---|---|---|---|
| 5,7 (đang dùng) | 28,5 px | | 8,1 u | 16,9 u |
| 4,8 | 33,9 px | 19% | 6,8 u | 14,2 u |
| **4,2 (chọn)** | **38,7 px** | **36%** | **5,9 u** | **12,4 u** |

## GDM chốt (PROPOSED, Lead xem trên máy)

Chỉ áp cho màn chạm. Máy tính giữ size 5,7.

1. **Ngoài không gian và Cinder: size 4,2. Trong trạm Ember: size 4,8** (GDM chốt theo ảnh của Dev 1: ở 4,2 thì cửa phòng phía dưới Trung tâm ra ngoài màn). Mọi phòng trong trạm cùng một cỡ, qua cửa không đổi cỡ (GD-146).
2. **Camera nhìn trước theo hướng bay.** Bay đều hết tốc thì tâm nhìn phải nằm TRƯỚC người 1,2 u. Hiện camera đang tụt sau 2,15 u (gd-combat đo), nên phải bù cả phần tụt, đo kết quả cuối chứ không chỉ cộng thêm 1,2. vào ra chậm trong khoảng 0,6 giây, thả cần thì về giữa. Như vậy phía trước vẫn thấy 7,1 u theo chiều dọc, đủ mức tối thiểu 7 u ở `ky-thuat.md`. Dash không làm camera giật. Bật Giảm chuyển động thì nhìn trước 0,6 u.
3. **Ngắm món nào thì thấy hết tầm món đó.** Luật 35 trượt camera khi cầm súng tầm trên 10 u, trên màn chạm áp cho mọi súng: Tether 7 và 8 u, Stasis 8 và 9 u, Rifle 11 u. Trượt vừa đủ để cuối tầm cộng 0,7 u nằm trong khung. Mức trần trên màn chạm là 3,5 u (GDM chốt lại 2026-12-29 theo số của gd-combat, commit 477defb9: trượt xa hơn thì bị đánh từ sau lưng mà không thấy vệt báo). Hệ quả chấp nhận: Rifle ngắm thẳng lên hoặc xuống chỉ thấy tới 9,4 u. Ngắm và bay cùng lúc thì ngắm thắng, không cộng dồn hai kiểu dời.
4. **Trận Scrapmaw: size 5** (máy tính 6). Đòn dài 12 tới 14 u nên cần rộng hơn lúc thường. gd-combat xác nhận bằng sim hoặc ảnh là mọi vùng báo đòn chạm tới người chơi đều nhìn thấy được trước khi trúng.
5. **Cảng lúc bán: nhỏ nhất mà vẫn đủ ba tàu và thẻ đơn**, thử từ 5,4 lên. Hai bên đã rộng sẵn nên chỉ vướng chiều cao.
6. **Số gameplay giữ nguyên**: tốc độ, tầm, sát thương, Oxy, khoảng cách map tính bằng u, dùng chung với máy tính. Camera gần làm cảm giác bay nhanh hơn, đó là lý do cần nhìn trước.
7. Nhãn trong cảnh, mũi tên mép màn, vòng ngắm, thẻ giữ cỡ px như cũ, không phóng theo camera.
8. Không thêm mục chỉnh khoảng nhìn trong Cài đặt (Lead đã bỏ 2026-12-25).

## Kiểm

- Ba ảnh cùng một chỗ ở 962 x 325: size 5,7, 4,8, 4,2, có nhân vật, một Driftlife và một khối quặng. Gửi GDM trước tiên, GDM chuyển Lead.
- Arc Eel phát hiện từ 7 u, xa hơn mép trên dưới khi đứng yên. Nó chỉ ra đòn từ 4,5 u nên vẫn trong màn. Mũi tên mép màn cho đòn của Driftlife (`combat-driftlife.md`, MVP) chưa có trong bản web: làm sau 140, có rồi mới xét nâng trần trượt.
- Hình nhẹ xuất 54 px mỗi u, ở size 4,2 bị phóng to. Chụp ở độ nét thật của máy (gấp 2 tới 2,75), nhòe rõ thì báo số MB cần thêm, chưa xuất lại.
- Nhịp khung bay đêm không thấp hơn 138. Vùng nhìn nhỏ lại nên đáng ra phải nhẹ hơn.
- Phép kiểm: mô phỏng cùng ván cùng phím ra kết quả như nhau ở hai size, trừ luật 37c.
- Đi trong trạm: vẫn thấy cửa phòng kế từ giữa phòng, hoặc có mũi tên dẫn.

## Bản nào

Kịp thì vào 139, không kịp thì 140. Không giữ 139 lại để chờ.
