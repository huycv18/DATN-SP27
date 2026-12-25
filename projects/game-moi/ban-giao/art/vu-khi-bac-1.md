# Vũ khí bậc 1, dáng mới (ART-69)

Bảy món Lead chốt 2026-12-25. Chỉ có hình vũ khí rời, dáng tay cầm đang hoãn. File này do `art/C/20-vu-khi/dua_vk_vao_game.py` ghi, đừng sửa tay.

Mọi hình 216 px mỗi u, nòng quay trái và chúc xuống 14 độ (Bộ kích nguồn đứng thẳng), giống bộ cũ. **Giữa ảnh là đúng chỗ tay sau nắm**, cả ngang lẫn dọc.

| Món | Cạnh dài cũ (u) | Dài mới (u) | Cao mới (u) | Từ tay sau tới đầu nòng (u) | Tay sau, % rộng / % cao | Tay trước, % rộng / % cao | Tay trước tính từ tay sau, x / y (u) |
|---|---|---|---|---|---|---|---|
| TOL-601 Plasma Tether | 0,4 | 0,98 | 0,55 | 0,768 | 79 / 48 | 48 / 60 | -0,298 / 0,062 |
| TOL-602 Stasis Gun | 0,35 | 1,04 | 0,43 | 0,817 | 79 / 47 | 50 / 62 | -0,298 / 0,062 |
| TOL-603 Plasma Rifle | 0,72 | 1,45 | 0,61 | 1,094 | 75 / 61 | 55 / 71 | -0,298 / 0,062 |
| TOL-604 Mining Drill | 0,45 | 0,62 | 0,38 | 0,508 | 82 / 29 | 57 / 83 | -0,152 / 0,208 |
| TOL-605 Thermal Cutter | 0,45 | 1,13 | 0,36 | 0,9 | 80 / 36 | 54 / 54 | -0,298 / 0,062 |
| TOL-606 Salvage Cutter | 0,45 | 0,93 | 0,55 | 0,746 | 80 / 48 | 61 / 9 | -0,176 / -0,216 |
| TOL-401 Bộ kích nguồn | 0,35 | 0,48 | 0,46 | 0,26 | 54 / 4 | không, xách một tay | không |

- Phần trăm tính trên hình đã cắt sát, gốc góc trên bên trái. x âm là về phía nòng, y dương là xuống dưới.
- Điểm bắt đầu của tia trong `dung-cu.mjs` đang là 0,36 u trước tay. Dáng mới dài hơn nên tia mọc ra giữa thân súng, cần lấy theo cột "tới đầu nòng" cộng 0,1 u code đang đẩy hình ra trước.

## Hình rời

| Hình | Dùng làm gì | Cách đặt |
|---|---|---|
| `TOL-606_dia` | Đĩa cưa đủ vòng, 16 răng, để quay | Tâm đĩa cách tay sau -0,489 u ngang, 0,047 u dọc |
| `TOL-606_than` | Thân cưa không có đĩa, cùng khung với `TOL-606` | Vẽ đĩa trước, đè thân này lên |
| `TOL-602_kim` | Kim bắn ra của Stasis Gun | Tâm ảnh là tâm kim, mũi quay trái, chúc 14 độ |

`TOL-606` vẫn có sẵn đĩa đứng yên, nên chưa làm quay thì không phải sửa gì.

## Icon bậc 2 (ART-75)

Món nào trong `EquipmentLevelStats.csv` đang ở Level 2 thì lấy icon có đuôi `_b2`, Level 1 lấy icon cũ. Chỉ có icon, món trên tay là model 3D. TOL-401 không có bậc 2, luôn dùng icon thường.

| EquipmentID | Level 1 | Level 2 | Khóa trong `icons` của `bang-anh.json` |
|---|---|---|---|
| TOL-601 Plasma Tether | `TOL-601_icon.webp` | `TOL-601_b2_icon.webp` | `TOL-601_b2` |
| TOL-602 Stasis Gun | `TOL-602_icon.webp` | `TOL-602_b2_icon.webp` | `TOL-602_b2` |
| TOL-603 Plasma Rifle | `TOL-603_icon.webp` | `TOL-603_b2_icon.webp` | `TOL-603_b2` |
| TOL-604 Mining Drill | `TOL-604_icon.webp` | `TOL-604_b2_icon.webp` | `TOL-604_b2` |
| TOL-605 Thermal Cutter | `TOL-605_icon.webp` | `TOL-605_b2_icon.webp` | `TOL-605_b2` |
| TOL-606 Salvage Cutter | `TOL-606_icon.webp` | `TOL-606_b2_icon.webp` | `TOL-606_b2` |

Cùng cỡ 128 px và cùng khung với bậc 1, thay thẳng vào chỗ cũ. Dùng ở mọi chỗ hiện món: thanh dụng cụ, Xưởng, Kho.
