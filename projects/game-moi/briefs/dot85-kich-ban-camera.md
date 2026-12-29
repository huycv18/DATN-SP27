# Đợt 85: kịch bản camera, đợt đầu bốn tình huống (GD-184)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Vào bản 149.

Lead 2026-12-29 (nhắn ở phiên Art Lead): "Hệ thống camera cần có kịch bản như khi nào thì zoom in khi nào zoom out".

Đọc trước: `ban-giao/art/kich-ban-camera.md` (đề xuất, PROPOSED). Hướng duyệt: lùi ra khi cần nhìn nhiều thứ, lại gần khi chỉ còn một việc quan trọng, không đổi khung theo hướng ngắm hay hướng bay.

## Làm

| Việc | Ai |
|---|---|
| Sửa bảng cho hết tự mâu thuẫn (mục dưới) | Art Lead |
| Soát dòng lộ lõi và hạ Scrapmaw theo sim trận | gd-combat |
| Dựng bốn tình huống: nói chuyện, lần đầu thấy nơi mới, hạ Scrapmaw, lộ lõi | Dev 1 |
| Ghi luật vào `ux-ui.md` khi clip đạt | gd-ux |

## Chỗ phải sửa trong bảng trước khi dựng

1. Trần tốc độ là 1 cỡ mỗi giây trên điện thoại, 1,5 trên máy tính, mà nhiều dòng vượt. Điện thoại: hạ Scrapmaw 5,4 xuống 3,8 trong 0,5 giây là 3,2. Nơi mới 3,6 lên 5,4 trong 1 giây là 1,8. Nói chuyện 4,2 xuống 3,4 trong 0,6 giây là 1,3. Kéo dài thời gian hoặc bớt cỡ, giữ trần.
2. Lộ lõi nằm trong trận, mà nguyên tắc 3 cấm lại gần khi còn con vật tấn công trong 8 u. Hoặc ghi ngoại lệ kèm bằng chứng lúc đó Scrapmaw không ra đòn, hoặc bỏ dòng này.
3. Lộ lõi lại gần không được làm mất mũi tên báo đòn, tay hay đuôi Scrapmaw khỏi khung điện thoại. Lead từng chê phase 2 quá bé, cũng từng chóng mặt vì khung đổi.

## Giới hạn

- Không đổi tốc độ, tầm bắn, tầm nhìn. Bật Giảm chuyển động thì bỏ hết bốn tình huống.
- Bốn dòng còn lại của bảng chờ Lead chơi xong đợt đầu.

## Xong khi

- Bốn clip điện thoại 962 x 325 và máy tính 1920 x 1080, mỗi clip có trước và sau.
- Phép đo lắc GD-160 dưới 45 px, tốc độ đổi cỡ không vượt trần, có test.
- Trong lúc camera lại gần không đòn nào tới từ ngoài khung mà thiếu mũi tên báo.
- GDM xem clip rồi trình Lead. Số giữ PROTOTYPE tới khi Lead chơi.
