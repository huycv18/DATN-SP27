# Brief ART-32 - Logo The Novent (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-poster`, một mình. Lời Lead: "tham khảo ref này để làm logo game".

**Ref, chỉ xem, không chép vào repo:** `C:/Users/AHy/AppData/Local/Temp/claude/e885776741d11211/752153ab-fa52-4783-999a-e3ce7fd28d77/images/5.png`.

## Giữ từ ref
- Chữ in hoa rất đậm, bè ngang, đầu nét ngang phẳng, chân chữ vát góc dưới bên trái.
- N, O, V, E dính thành một khối nét ngang trên liền nhau. N thiếu nét dọc phải, nét chéo thành chân.
- Vàng cam ngả cam đậm xuống dưới. Rỉ lấm tấm, thưa ở trên, dày ở chân. Nền xanh chàm.

## Đổi so với ref
- Tách THE và NOVENT, vì ref viết liền đọc ra "THENOVENT".
- Chữ N thứ hai và T cuối phải đọc ra NT, không thành một nét lạ.
- Khe chữ E và lòng O đủ rộng để không bít ở cỡ nhỏ.
- Bỏ khung mảnh thừa ở góc chữ trong ref.

## Làm
Vẽ từng chữ bằng path trong VectorCraft trên một lưới chung (cùng bề dày nét, cùng góc vát), không gõ phông rồi giữ nguyên, không dò tự động từ ref. Hướng dẫn `tools/ve-bang-artcraft.md`. Không dùng công cụ tạo ảnh.

| Phương án | Bố cục |
|---|---|
| 1 | Một dòng ngang, THE và NOVENT cách nhau rõ |
| 2 | THE nhỏ nằm trên NOVENT, canh theo một mép chữ |

Mỗi phương án: bản đầy đủ (chuyển màu và rỉ) và bản phẳng một màu không rỉ. Rỉ là lỗ thủng thật để thấy nền phía sau.

## Đầu ra, vào `C/08-ui-art/logo/`
`logo-1.svg`, `logo-1.png`, `logo-1-phang.svg`, `logo-1-phang.png`, tương tự `logo-2`, PNG ngang 2048 px nền trong, nguồn `.vectorcraft`, và `xem-logo.png`: hai phương án trên nền chàm, kèm bản phẳng ở bề ngang 200 px trên nền tối và nền sáng.

## Kiểm
Đọc ra "THE NOVENT" ngay ở 200 px. Bề dày nét và khoảng cách chữ đều. SVG không còn chữ dạng text, không ảnh nhúng. Mở lại file SVG thấy đúng.
Không commit, không push. Một lượt làm, xong nhắn Art Leader đường dẫn `xem-logo.png` rồi chờ.
