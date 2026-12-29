# Đồng hồ buổi trên HUD trạm (GD-178)

Lead chọn phương án A, ba múi, 2026-12-29. Chỉ hiện trong trạm. Xem trước: `art/C/35-hud-buoi/to-dong-ho.png`. Chỗ đặt và luật theo `ux-ui.md`.

Hình: `greybox-web/anh/ui/dong-ho-buoi.webp`, bảng máy đọc `dong-ho-buoi.json`. Một file sáu ô xếp ngang, mỗi ô 76 px ở 962 x 325, nét gấp 3. Máy tính nhân 1,6. Mặt đồng hồ đường kính 56 px nằm giữa ô.

## Thứ tự vẽ

Các ô chồng đúng lên nhau, cùng tâm.

| Lớp | Ô | Ghi chú |
|---|---|---|
| 1 | `mat` | Vành đinh tán, ba múi đang tắt |
| 2 | `sang`, `chieu` hoặc `toi` | Chỉ vẽ múi của buổi đang ở |
| 3 | `kim` | Xoay quanh tâm ô: Sáng -60 độ, Chiều 60, Tối 180. 0 là chỉ lên, chiều dương theo kim đồng hồ |
| 4 | `bien` | Dời xuống 34 px |
| 5 | Chữ "Ngày {n}" | Cỡ 13, đậm 700, màu `#EAF1FF`, giữa biển |

## Lưu ý

- Kim đứng yên giữa hai lần đổi buổi, không rung, không nhích dần. Nếu không người chơi tưởng thời gian đang chạy.
- Đổi buổi thì xoay kim theo chiều kim đồng hồ, múi cũ tắt, múi mới sáng.
- Biển vừa tới "Ngày 99". Từ ngày 100 thì hạ cỡ chữ còn 12.
- Hình dải ba ô cũ đã gỡ khỏi `anh/ui`, giữ ở `art/C/35-hud-buoi/dai-ba-o/`.
