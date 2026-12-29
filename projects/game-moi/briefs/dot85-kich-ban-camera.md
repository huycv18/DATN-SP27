# Đợt 85: kịch bản camera, đợt đầu bốn tình huống (GD-184)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Vào bản 149.

Lead 2026-12-29 (nhắn ở phiên Art Lead): "Hệ thống camera cần có kịch bản như khi nào thì zoom in khi nào zoom out".

Đọc trước: `ban-giao/art/kich-ban-camera.md` (đề xuất, PROPOSED). Hướng duyệt: lùi ra khi cần nhìn nhiều thứ, lại gần khi chỉ còn một việc quan trọng, không đổi khung theo hướng ngắm hay hướng bay.

## CẬP NHẬT 2026-12-29: thêm cảnh quay kiểu phim

Lead nhắn thêm ở phiên Art Lead: "Cam di chuyển kiểu phim nữa". Bảng đã sửa tốc độ ở 39bad4fe, 031f0859, có thêm mục "Camera di chuyển kiểu phim" với chín cảnh P1 tới P9.

| Bản | Làm |
|---|---|
| 149 | Đổi khung: nói chuyện. Dòng lộ lõi **bỏ**, xem dưới. Cảnh phim: P3 hạ Scrapmaw, P4 lần đầu thấy một nơi. Sửa hai chỗ điện thoại đang vượt trần tốc độ |
| Cùng lúc bật boss 3D | P1 vào trận, P2 rời tổ, vì hai cảnh này quay cận thân và răng Scrapmaw |
| Cùng lúc bật NPC 3D | P5 Ingrid và Linh tỉnh dậy, vì cảnh quay cận người |
| Sau đó | P6 tới P9, khi Lead xem đợt đầu và gật |

P3, P4 thay cho dòng hạ Scrapmaw và dòng nơi mới ở lần đầu, lần sau dùng bảng đổi khung.

Luật thêm cho cảnh phim:
- Bỏ qua chỉ nhận cú chạm hay bấm **mới**. Ngón đang giữ cần lái, nút bắn hay Dash từ trước không tính. P3 xảy ra lúc người chơi đang bấm dồn dập, nên một giây đầu chưa nhận bỏ qua.
- Hết cảnh hay bỏ qua: mọi nút đang giữ được đọc lại từ đầu, nhân vật không tự lao đi.
- P4 không chạy khi còn con vật đang đuổi trong 8 u hay Oxy dưới mức báo thấp, để dành tới lúc yên.
- Tắt app giữa cảnh P3 thì mở lại vẫn tính đã hạ boss và còn lõi.

Mục "Chỗ phải sửa trong bảng" số 1 đã xong. Ba clip nghiệm thu là: nói chuyện, P3, P4.

**Bỏ dòng lộ lõi (gd-combat, 2026-12-29):** lúc lộ lõi an toàn (43 lần lộ trên mã thật, 0 đòn) nhưng khoảng lộ hay khép sớm, Rifle cấp 2 có 82% số lần dưới 1,5 giây, camera sẽ vào ra liên tục. Vỏ khép là đòn khép báo sau 1 giây, trùng lúc camera đang lùi. Trên điện thoại lại gần còn cắt bớt tay và đuôi. Dấu lõi sáng đang có đủ để báo.

P3: mã đang tự thu khung từ 5,4 về 3,6 khi hết trận, khoảng 3,6 cỡ mỗi giây, vượt trần. P3 thay đoạn đó, giữ phần camera lệch về thân tới hết cảnh. Không vào gần hơn 4,4 trên điện thoại để thấy trọn thân.

## Làm

| Việc | Ai |
|---|---|
| Sửa bảng cho hết tự mâu thuẫn (mục dưới) | Art Lead |
| Soát dòng lộ lõi và hạ Scrapmaw theo sim trận | gd-combat |
| Dựng bốn tình huống của bản 149 ở mục CẬP NHẬT | Dev 1 |
| Ghi luật vào `ux-ui.md` khi clip đạt | gd-ux |

## Chỗ phải sửa trong bảng trước khi dựng

1. Trần tốc độ là 1 cỡ mỗi giây trên điện thoại, 1,5 trên máy tính, mà nhiều dòng vượt. Điện thoại: hạ Scrapmaw 5,4 xuống 3,8 trong 0,5 giây là 3,2. Nơi mới 3,6 lên 5,4 trong 1 giây là 1,8. Nói chuyện 4,2 xuống 3,4 trong 0,6 giây là 1,3. Kéo dài thời gian hoặc bớt cỡ, giữ trần.
2. Lộ lõi nằm trong trận, mà nguyên tắc 3 cấm lại gần khi còn con vật tấn công trong 8 u. Hoặc ghi ngoại lệ kèm bằng chứng lúc đó Scrapmaw không ra đòn, hoặc bỏ dòng này.
3. Lộ lõi lại gần không được làm mất mũi tên báo đòn, tay hay đuôi Scrapmaw khỏi khung điện thoại. Lead từng chê phase 2 quá bé, cũng từng chóng mặt vì khung đổi.

## Giới hạn

- Không đổi tốc độ, tầm bắn, tầm nhìn. Bật Giảm chuyển động thì bỏ hết bốn tình huống.
- Bốn dòng còn lại của bảng chờ Lead chơi xong đợt đầu.

## Xong khi

- Ba clip (nói chuyện, P3, P4), điện thoại 962 x 325 và máy tính 1920 x 1080, mỗi clip có trước và sau.
- Phép đo lắc GD-160 dưới 45 px, tốc độ đổi cỡ không vượt trần, có test.
- Trong lúc camera lại gần không đòn nào tới từ ngoài khung mà thiếu mũi tên báo.
- GDM xem clip rồi trình Lead. Số giữ PROTOTYPE tới khi Lead chơi.
