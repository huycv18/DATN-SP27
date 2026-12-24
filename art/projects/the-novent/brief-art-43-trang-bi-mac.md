# ART-43: Trang bị mặc trên người, bậc 0 và 1

Art Lead giao 2026-12-24. GDM duyệt. Mục tiêu chung: `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`, nhóm 9.

Người chơi nâng cấp xong phải thấy bộ đồ của mình khác đi, kể cả ở cỡ 108 px trong game.

## Đọc trước, chỉ các chỗ này

- `../projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md`: bảng "Biến thể mảnh bộ đồ", mục 4 dòng "Vỏ bộ đồ cấp cao" và "Bộ đồ nhiều biến thể cùng lúc"
- `C/16-concept-art-v2/nhan-vat/turnaround-viet.png`, `turnaround-niamh.png`, `ghi-chu.md`
- `C/15-style-citizen-sleeper/style-chung.md`

## Tám mảnh, bốn trục

| Trục | Bậc 0 | Bậc 1 |
|---|---|---|
| Bình Oxy | Ba lô đang có trên bộ đồ đã duyệt | Bình lớn hơn rõ, dáng khác ba lô bậc 0 |
| Suit | Bộ đồ vải đang có | Thêm tấm giáp xám ở vai, ngực, đùi. Không đổi màu slot |
| Thruster | Một vòi nhỏ dưới ba lô | Vòi lớn hơn, phụt sáng hơn |
| Cargo | Túi đùi đang có | Túi lớn hơn, buộc bên ngoài |

## Luật

- **Không đổi mặt, dáng, màu và trang phục đã duyệt của Việt và Niamh.** Bậc 0 giữ nguyên hình đã duyệt, bậc 1 chỉ gắn thêm mảnh. Hai hình đã duyệt chưa thấy vòi Thruster, nên vòi bậc 0 vẽ rời và ghép thử, ghi rõ là đề xuất.
- Mảnh vẽ rời một bộ, dùng chung cho hai người, co theo thân bằng code. Màu nhấn theo slot đổi bằng code.
- Bốn mảnh độc lập, không mảnh nào che mảnh khác khi đeo cùng lúc.
- Ký hiệu ▽ của Việt và ◇ của Niamh luôn thấy ở góc trước.
- Phụt sáng không dùng vàng, đỏ (màu báo đòn).

## Giao

Ghi vào `C/16-concept-art-v2/trang-bi-mac/`, bốn tờ 1920x1080:

| Tờ | Gồm |
|---|---|
| `to-manh-roi.png` | Tám mảnh vẽ rời, bậc 0 cạnh bậc 1, so cỡ với Việt |
| `viet-bac-0-1.png` | Việt trước, 3/4, nghiêng, sau, bậc 0 và đủ bốn mảnh bậc 1 |
| `niamh-bac-0-1.png` | Như trên cho Niamh |
| `to-kiem-lap.png` | Từng mảnh bậc 1 đeo riêng, cỡ thật 108 px trên nền game và tô đen |

Kèm PNG nền trong từng mảnh, prompt, script, `ghi-chu.md`. Tối đa 4 lượt sinh mỗi tờ. Nhãn "Ảnh AI, concept, chưa duyệt". Không sửa GDD, không commit.

Làm `to-manh-roi.png` và `viet-bac-0-1.png` trước, gửi Art Lead soi, rồi mới làm Niamh.
