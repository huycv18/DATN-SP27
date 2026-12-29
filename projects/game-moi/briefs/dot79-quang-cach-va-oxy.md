# Đợt 79: quãng cách tới trạm và Oxy hao theo độ xa (GD-179)

Slug: `game-moi`. Lead 2026-12-29: "Dave họ làm là khi lặn rồi thì ko hiển thị đồng hồ nữa, tôi nghĩ đó là một cách hay khi mỗi màn hệ thống UI lại bổ trợ và có tác dụng riêng. Ngoài ra phần Hud khi lặn của Dave cx hiển thị độ sâu, tôi nghĩ là mình cũng nên có để thể hiện rằng đi được bao xa. Khi càng đi xa thì mức giảm của Oxy cx lên càng nhiều".

## A. HUD (gd-ux), làm ngay

1. Đồng hồ buổi (GD-178) chỉ hiện trong trạm. Ra ngoài thì ẩn hẳn, thanh Oxy và dòng mục tiêu giữ chỗ cũ, không phải dời.
2. Lúc bay hiện quãng cách tới trạm: một con số và đơn vị mét, 1 u là 1 m, làm tròn 5 m, đo đường thẳng tới cửa khí. Đặt cạnh Oxy vì hai thứ này đọc cùng nhau. Không mũi tên chỉ đường, không ước lượng Oxy để về (LOCKED HUD-01).
3. Trong Cinder ẩn quãng cách, vì đang ở trong nhà.
4. Chỗ cho phần B: khi hao nhanh hơn mức thường thì thanh Oxy có dấu nhận ra được mà không chỉ dựa vào màu. Vẽ sẵn, chỉ bật khi luật B được chốt.

## B. Oxy hao theo độ xa (gd-world giữ luật, gd-economy đo cả chương), đo trước khi đổi

Đây là đổi K1 (LOCKED D-EXP-03 "Oxy hao đều"). Chưa sửa GDD, config, mã cho tới khi Lead thấy số và gật.

- Hệ số nhân vào hao nền, tăng mượt theo quãng cách tới cửa khí, không nhảy bậc ở ranh khu. Trong Cinder luôn bằng 1, trận Scrapmaw không đổi. Áp cả lúc đi và lúc về.
- Đo ba mức, so với hiện tại (1 ở mọi nơi):

| Mức | Quanh trạm | Giữa khu Giữa | Cuối khu Xa |
|---|---|---|---|
| Nhẹ | 1 | 1,1 | 1,25 |
| Vừa | 1 | 1,2 | 1,5 |
| Mạnh | 1 | 1,35 | 2 |

- Vai được đề xuất đường cong khác nếu cả ba không ổn, ví dụ tăng cỡ bình Oxy ban đầu kèm theo.

Trả lời bằng số:
1. Bình 330 và 450 bay được tới đâu rồi về kịp, tính cả khi không gặp Beacon.
2. Tỷ lệ thất bại, phút mỗi chuyến, kg mang về, theo hồ sơ người mới, trung bình, giỏi, tham, bay gần và nhắm xa.
3. Cả chương 1: phút, số chuyến, có lượt nào kẹt không, việc bắt buộc nào nằm ở khu Xa.
4. Nâng cấp Oxy có đáng mua hơn không. Hiện sim ghi mua Oxy không giúp về đích sớm hơn.
5. Rủi ro người chơi đứng ở khu Xa lúc Oxy tụt mà không hiểu vì sao.

## Tiêu chí

- Người mới bay gần không thất bại nhiều hơn hiện nay quá 2 điểm phần trăm.
- Chương 1 người trung bình vẫn trong 90 tới 120 phút khi mua Oxy.
- Có một đề xuất, không phải ba phương án để ngỏ.

## Giới hạn

Không đổi giá (Lead vừa chốt giữ giá). Không sửa mã game, không dán Sheet, không push. Phần A vào bản 147, phần B sớm nhất là 148.
