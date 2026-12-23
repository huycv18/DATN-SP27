# Số tạm của Driftlife và Scrapmaw (GD-097)

gd-combat, 2026-12-23. GDM duyệt dùng thử, nhãn vẫn là PROPOSED, chỉnh lại sau khi Lead chơi thử. Bản dùng để chạy là CSV ở `config/chuong-1/`, file này để đọc. Sửa số thì sửa CSV trước.

Số không ghi nhãn ở dưới là PROPOSED.

## 1. Bốn loài Driftlife

| Số | Driftmoth | Skitter Ray | Sting Krill | Arc Eel | File |
|---|---|---|---|---|---|
| Bán kính trúng đạn và va chạm (u) | 0,4 | 0,5 | 0,35 | 0,7 | `CreatureStats` |
| Gia tốc, giảm tốc (u/s2) | 6 và 4 | 20 và 12 | 12 và 10 | 8 và 8 | `CreatureMovement` |
| Tốc độ xoay (độ/giây) | 180 | 240 | 240 | 150 | `CreatureMovement` |
| Tốc độ quay về (u/s) | | | 2,5 | 2,0 | `CreatureMovement` |
| Quanh quẩn điểm sinh (u) | 2 | 5 | 4 | 5 | `AIProfile` |
| Xác nhận phát hiện (giây) | 0 | 0,2 | 0 | 0,3 | `AIProfile` |
| Cảnh giác trước khi đánh (giây) | 0 | 0 | 0,3 | 0,6 | `AIProfile` |
| Trễ trước khi bỏ đuổi (giây) | | | 0,5 | 0,5 | `AIProfile` |
| Chọn lại mục tiêu (giây) | 0,5 | 0,5 | 0,5 | 0,5 | `AIProfile` |
| Nhớ người vừa đánh (giây) | | | 3 (REFERENCE) | 3 | `AIProfile` |

| Bám đàn | Driftmoth | Skitter Ray | Sting Krill |
|---|---|---|---|
| Bán kính đàn (u) | 3 | 3 | 3 |
| Giãn cách (u) | 1,0 | 1,5 | 0,8 |
| Hệ số tụ, cùng hướng, tránh nhau | 0,5 và 0,3 và 1 | 0,3 và 0,2 và 1 | 0,8 và 0,8 và 1 |
| Thời gian tụ lại (giây) | 3 | 3 | 2 |
| Tầm báo động đàn (u) | 4 | | 8 |
| Trễ báo động (giây) | 0,1 | | 0,25 mỗi con, con gần con bị đánh phản công trước |

Bám đàn ở `PopulationProfile.csv`. Arc Eel đi một mình.

| Đòn | Bề rộng đường lao (u) | Ra đòn khi cách không quá (u) | Ghi chú |
|---|---|---|---|
| `krill_charge` | 0,6 | 3,5 | |
| `eel_bite` | 0,8 | 4,5 | |
| `eel_electric` | | 2,5 | Hệ số chọn 3, lao cắn là 1 |

## 2. Người chơi trúng đòn

| Nhóm (GDD 3.6) | Mất điều khiển (giây) | Đẩy lùi | Miễn sát thương (giây) | Ngắt |
|---|---|---|---|---|
| Nhẹ, `light` | 0,25 (REFERENCE) | 2 u/s trong 0,15 giây | 0,8 (REFERENCE) | Không |
| Nặng, `heavy` | 0,35 | 6 u/s trong 0,2 giây | 1,0 | Khai thác, tương tác |
| Hất vùng, `area_blast` | 0,5 | 9 u/s trong 0,3 giây | 1,2 | Bắt, khai thác, tương tác, chia Oxy |

## 3. Scrapmaw

| Số | Giá trị | File |
|---|---|---|
| Bán kính neo, bán kính lõi (u) | 0,6 và 1,0 | `ThamSoDon` |
| Quét xúc tu: báo trước, đánh, hồi (giây) | 1,3 và 0,3 và 0,8 | `AttackPattern` |
| Quét xúc tu: nhịp (giây) | 4 | `ThamSoDon` |
| Lao húc: bề rộng (u) | 2,0 | `AttackPattern` |
| Lao húc: ra đòn khi cách không quá (u) | 5, bằng tầm lao. Xa hơn thì bay lại gần, để đứng xa không làm lõi tự mở | `AttackPattern` |
| Lao húc: đánh, hồi (giây) | 0,5 và 2,5. Lao trượt thì lõi mở suốt pha Hồi | `AttackPattern` |
| Lao húc: nhịp (giây) | 6 | `ThamSoDon` |
| Bay giữa hai cú lao | 3,0 u/s, xoay 120 độ/giây, gia tốc và giảm tốc 8 u/s2 | `CreatureMovement` |
| Phòng phóng điện: đánh (giây) | 0,3 | `AttackPattern` |
| Phòng phóng điện: nhịp (giây) | 18 | `ThamSoDon` |
| Phòng phóng điện: cách kích | Đã nạp xong và Scrapmaw ở trong vòng 4 u thì bắt đầu báo trước | Luật, không có trong CSV |

Chưa có trong CSV, bản web đang tự đặt: bán kính thân khi ở tổ và khi rời tổ, độ lùi của neo vào phòng, khoảng cách dừng khi đuổi, thời gian chờ phóng điện lần đầu. Đồ rơi của boss do gd-items ghi.

## 4. Khả năng né

Đây là phép tính, không phải playtest. Người chơi đứng yên, phản ứng sau 0,25 giây, gia tốc 18 u/s2, tốc độ 6 u/s, không Dash, thử 24 hướng. Cả 6 đòn né được ở mọi khoảng cách đã thử.
