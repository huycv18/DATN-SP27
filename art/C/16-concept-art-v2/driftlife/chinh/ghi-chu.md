# Phần D bước 1: dáng chính bốn loài - 2026-12-24

**Ảnh AI (GPT), concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Bước 2 chưa làm. Chưa đè hình đã duyệt.

| File | Là gì |
|---|---|
| `dang-bon-loai.png` | Tờ trình 1920x1080: cũ cạnh mới, tô đen, cỡ thật trên trời tối và trên xác tàu, số tương phản |
| `driftmoth.png`, `sting-krill.png`, `skitter-ray.png`, `arc-eel.png` | Dáng nền trong suốt cho bước 2. Arc Eel là bản đang dùng, chỉ 399x136 px |

Dựng lại (đứng ở thư mục này): `python -X utf8 dang.py`. `ref.py` xuất ảnh đầu vào trong `ref/`.

## Ảnh nguồn, 4 trên 4 lượt sinh

| Loài | Đầu vào | Ảnh ra dùng |
|---|---|---|
| Driftmoth | Dáng bình thường ở `../trang-thai/gen/driftmoth-a-1.png` | Thân `driftmoth-v1-1.png`, đầu `driftmoth-v2-1.png`, ghép bằng code |
| Sting Krill | `.../sting-krill-a-1.png` | `sting-krill-v1-1.png` |
| Skitter Ray | `.../skitter-ray-b-1.png` | `skitter-ray-v1-1.png` |
| Arc Eel | `.../arc-eel-a-1.png` | Không sinh, giữ nguyên |

Prompt ở `prompt-*-v*.txt`. Làm bằng code: tách nền, kéo màu thân về đúng bản đang dùng (Skitter Ray `#6B9AD4`), giữ cỡ thân theo hai điểm đo (mút cánh, đầu tới quạt đuôi), ghép đầu bướm và xóa gốc râu thừa.

## Tương phản thân với nền (WCAG, độ sáng trung vị)

| Loài | Trời tối cũ, mới | Xác tàu (ống tím) cũ, mới | Mới kèm viền: trời, xác |
|---|---|---|---|
| Driftmoth | 11,8, 12,9 | 4,9, 5,3 | 12,9, 5,4 |
| Sting Krill | 6,7, 7,4 | 2,7, 2,9 | 10,7, 4,2 |
| Skitter Ray | 6,0, 6,4 | 2,3, 2,4 | 8,0, 3,0 |
| Arc Eel | 2,6 | 1,1 | 3,2, 1,3 |

Cái mới của Skitter Ray là viền sáng 2 px trong game (đang dùng 1 px). Phần code cần đổi theo nếu duyệt.

## Còn lỗi

- Driftmoth đổi nét mặt nhiều: đầu tròn, mắt rất to, dễ thương hơn bản cũ. Đầu ghép từ lượt khác nên hơi giống quả bóng đặt lên thân. Đốm vòng trên cánh nhỏ đi còn một nửa, ở cỡ thật gần như mất.
- Driftmoth, Sting Krill vẫn nhỏ: mắt khoảng 5 px. Đọc được trên tờ, chưa thử khi cả bầy đang chuyển động.
- Sting Krill còn vài đường chỉ may và chấm mà ở cỡ thật không thấy.
- Skitter Ray trên ống tím vẫn thấp (2,4, kèm viền 3,0). Nâng thêm thì phải đổi màu.
- Arc Eel đọc được đầu và thân nhờ bụng be và nét mực, nhưng lưng chàm trên ống tím chỉ 1,1. Giữ nguyên theo đề bài, cần người dùng quyết nếu muốn nâng.
- Các dáng ở bộ sáu trạng thái chưa đổi theo, để bước 2.

## Theo GDD, không tự đổi

Cỡ thân, màu loài giữ nguyên. Không dùng vàng và đỏ. Chừa chỗ quanh mắt cho vết nứt ở bước 2.
