# Đợt 69: Scrapmaw phase 2 to và đáng sợ hơn phase 1 (GD-167)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Vào bản 145. Lead chơi bản 143, 144:

"Boss sang Phase 2 còn bé tý còn không đáng sợ bằng phase 1"

## Đo hình đang có

| | Phase 1 | Phase 2 | Phase 2 so với phase 1 |
|---|---|---|---|
| Rộng x cao trên màn | 5,2 x 5,6 u | 3,9 x 4,1 u | |
| Diện tích hình | 22,2 u2 | 6,7 u2 | 30% |
| Bề ngang miệng | 2,2 u | 1,3 u | 60% |

Tệ hơn, `render.mjs` cho nó co từ 1,66 lần về 1 lúc rời tổ, nên người chơi thấy boss bé lại ngay trước mắt.

## Chốt (PROPOSED)

1. **Phóng phase 2 lên 1,67 lần**, miệng bằng phase 1. Hình ra khoảng 6,5 x 6,8 u, đúng "dài 6 u" GDD đã ghi mà game chưa làm.
2. **Lúc rời tổ phải lớn lên.** Bỏ cú co. Nó bung ra khỏi vòng quấn, vươn quá cỡ khoảng 1,15 lần, gầm vào mặt người chơi, rồi về cỡ thật. Bóng đổ loang to ra trước khi thân đáp xuống. Trụ, tấm neo gãy và đồ trong phòng rung. Không rung màn.
3. **Vùng va chạm to theo, nhưng không theo hết hình.** gd-combat chốt bán kính thân, bề rộng vệt lao, khoảng hãm, khoảng dội, bán kính lõi. Đứng ngoài vệt báo là an toàn, dù hình càng hay đuôi có phủ qua.
4. **Độ khó giữ như sim hiện tại**: người trung bình thắng lần đầu 60 tới 80%, người mới không quá 5 lần ở P50. To hơn thì khó né hơn, bù bằng thời gian báo, không bù bằng thu nhỏ hình.
5. Đáng sợ còn nhờ dáng: lúc rảnh nó rình, thân hạ thấp, đầu luôn bám theo người, càng cào sàn, đuôi dựng. Không trôi lơ lửng hiền lành.
6. Điện thoại: khung 4,6 phải thấy trọn miệng, càng và vệt báo. Không đủ thì gd-combat đề xuất khung riêng cho phase 2.

## Ai làm

| Phiên | Việc |
|---|---|
| gd-combat | Số ở mục 3, 4, 6. Kiểm nó xoay và lao quanh trụ trong phòng 16 x 12 u không kẹt, vẫn dụ được cú húc ở mọi chỗ. Sửa 2.12, config, sim. Gửi số cho Dev 3 và Dev 1 |
| Art Lead | Xuất lại tấm khớp và các hình phase 2 đủ nét cho cỡ mới. Tấm đang có 99 px/u, phóng 1,67 lần chỉ còn 59. Lấy từ tranh gốc, không vẽ lại con vật. Gồm cả xác và dáng mở vỏ |
| Dev 1 | Cỡ hình, cảnh rời tổ, dáng rình. Chớp trắng và tia dội vẫn đúng chỗ ở cỡ mới |
| Dev 3 | Vùng va chạm, vệt lao theo số của gd-combat |
| Dev 5 | Khi làm phase 2 bản 3D thì dùng luôn cỡ này |

## Xong khi

- Ảnh hai phase cạnh nhau, cùng khung, máy tính và điện thoại: phase 2 nhìn không nhỏ hơn phase 1.
- `boss-vach.test` và sim đạt. Không có cảnh thân lún vào vách hay trụ quá 0,3 u ngoài lúc húc.
- Clip cảnh rời tổ và một lượt lao, GDM soi rồi gửi Lead.
