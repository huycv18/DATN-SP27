# Đợt 71: Scrapmaw 3D trọn bộ (GD-169)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead xem clip Đâm càng và Quật xúc tu rồi chốt: "Đổi sang 3D".

Vẫn để sau công tắc cho tới khi cả bốn chặng đạt, rồi bật một lần cho cả hai phase. Không ra bản nửa 3D nửa 2D. Bản 145, 146 không chờ việc này.

| Chặng | Việc | Ai chấm |
|---|---|---|
| 1 | Hình đứng yên phase 1: vành miệng không bị cổ cắt ở mọi hướng, vệt sáng trên thân, răng cong thành nanh, nét da ngắn và thưa. Xúc tu cong đều lúc quật. Bụi to nhỏ lẫn nhau | Art Lead |
| 2 | Khối và hoa văn phase 2 theo `art/C/33-scrapmaw-3d/pha-2-bon-goc.png`, cỡ 6,5 x 6,8 u của GD-167, ba càng | Art Lead |
| 3 | Động tác: rời tổ (vòng quấn tháo ra thật, liền một con, không đổi hình giữa chừng), rình, cú hãm, cú húc, dội ngược ngửa ngực, mở vỏ, chớp trắng từng bộ phận, đâm càng, quét đuôi, gầm, khép vỏ, lõi rạn bốn nấc, chết và xác | GDM |
| 4 | Vào trận thật: chơi trọn trận ở hai cỡ màn, sức máy, dự phòng 2D khi không có WebGL, "Giảm chuyển động" | gd-qa, GDM |

## Răng và móng phải sắc (Lead 2026-12-29)

"Ở bản 3D răng của nó ko sắc nhọn lắm làm cho nó bớt nguy hiểm đi nhiều quá"

GDM phóng to so hai bản ở ded539d5: răng 3D phình ở giữa như hạt, chĩa về camera nên mất chiều dài, đầu nhọn chìm vào nét viền và họng tối. Răng 2D thì gốc rộng ở lợi, thon thẳng tới mũi, cong vào họng.

| Chỗ | Đích |
|---|---|
| Hình răng | Rộng nhất ở lợi, thon đều tới một điểm. Dài gấp ít nhất 2,5 lần bề ngang gốc. Không phình giữa |
| Hướng | Nằm gần theo mặt miệng và chụm vào họng, để nhìn từ camera thấy trọn chiều dài |
| Vòng ngoài | 10 tới 12 răng, vươn vào tới khoảng 45% bán kính miệng. Dài ngắn không đều, có 3 tới 4 nanh dài hẳn |
| Vòng trong | Mảnh như kim, thấy rõ sau vòng ngoài |
| Mũi răng | Sáng nhất, nét viền mỏng dần và hết ở mũi, không được nuốt mũi răng |
| Cử động | Lấy đà thì răng xòe ra, đánh thì chụm lại |
| Móng càng, gai lưng | Cùng luật: thon tới một điểm, mũi sáng |

Chấm ở cỡ thật trên cả điện thoại: nhìn một cái là thấy nhọn. Áp cho cả hai phase.

## Ràng buộc

- Luật, giờ báo, vùng trúng, độ khó không đổi. Số va chạm phase 2 theo GD-167.
- Cách làm theo `docs/knowledge/indie/dong-tac-3d-7-buoc.md`: bảng góc khớp theo giây trước, phép kiểm trước, rồi mới dựng.
- Sức máy: ở 962x325, máy chậm 4 lần, không quá bản 2D cộng 2 ms ở cả hai phase.
- Trụ lõi, tấm neo, Driftlife vẫn 2D.
- Bật rồi thì bỏ khỏi gói các hình 2D chỉ còn dùng cho bản cũ, chừa bộ dự phòng nhỏ nhất. Gói đang 485 file, trần 512.

## Ai làm

- **gd-combat:** bảng động tác phase 2 theo giây, viết tiếp vào `briefs/dot66-dong-tac-3d.md`.
- **Dev 5:** chặng 1 và 2, rồi 3 khi có bảng.
- **Art Lead:** chấm chặng 1, 2, bù hoa văn khi thiếu.
- **Để sau:** xuất GLB cho Unity, khi hình và động tác đã chốt.
