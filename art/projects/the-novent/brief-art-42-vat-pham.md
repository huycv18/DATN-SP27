# ART-42: 30 vật phẩm MVP còn thiếu và sửa bộ icon cũ

Art Lead giao 2026-12-24. GDM duyệt. Mục tiêu chung: `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`, nhóm 7 và 8.

Người chơi nhận ra món đồ bằng dáng khi icon chỉ to 48 px. Hai món cùng nhóm phải khác dáng, không chỉ khác màu.

## Đọc trước, chỉ các chỗ này

- `C/16-concept-art-v2/icon-vat-pham/ghi-chu.md`, `ghep.py`, `xu_ly.py`, hai tờ `to-k19-*`
- `../projects/game-moi/gdd/he-thong/vat-pham.md`: bảng điểm khai thác, danh mục vật phẩm (chỉ dòng MVP)
- `../projects/game-moi/ban-giao/art/sua-concept-art-v2-dot-2.md` dòng 6 đến 9 và mục 3A
- `C/15-style-citizen-sleeper/style-chung.md`

## Phần A: sửa bộ cũ, ưu tiên code

| Hình | Sửa |
|---|---|
| `trang-bi/gp_plasma_tether.png` | Bỏ bình kính trên lưng súng. Cập nhật hai tờ trong `trang-bi/` |
| Ký hiệu độ hiếm "Đặc biệt" | Đổi ngôi sao sang hình khác, vì sao dùng báo mẫu sống 1 đến 3 sao. Tránh ▽ ○ □ ◇ và ba vạch đứng của The Wardens |
| `ic_liv111_mau_song.png` | Bỏ bình. Con vật màu tươi, đang cử động |
| STY-102 | Bỏ dấu manh mối, vì đây là vật nhiệm vụ phải mang về |
| Chú thích Recall Beacon | "Lối về từ khu Giữa và Xa. Ngoài vành đai đổi chỗ mỗi chuyến, trong Cinder đứng cố định" |

Thêm viền phẩm cấp 1, 2, 3 sao cho mẫu sống và dấu mẫu chết, vẽ bằng code. Mọi mức phải đọc được khi đen trắng.

## Phần B: 30 món mới

| Nhóm | Món | Cách làm |
|---|---|---|
| Tài nguyên thô (4) | RES-102, 103, 105, 106 | Sinh một lượt cả nhóm |
| Vật liệu (3) | COM-101, 102, 104 | Sinh một lượt cả nhóm |
| Mẫu chết (3) | SMP-112, 113, 114 | Cắt khay mẫu từ ô "Chết" của `driftlife/trang-thai/`, không sinh lại |
| Mẫu sống (3) | LIV-112, 113, 114 | Lấy dáng từ `driftlife/trang-thai/`, không sinh lại. Không bình, không lồng |
| Hàng bán (8) | CGO-102, 103, 104, 109, 151 đến 154 | Dùng thùng của CGO-101, đổi món bên trong bằng code |
| Điểm khai thác (7) | SLV-101 đến 105, 111, 112 | Sinh hai lượt. Đây là vật đứng trong màn chơi, nhìn xiên 45 độ từ trên xuống |
| Còn lại (2) | BPR-112, ENG-101 | BPR-112 đổi nét vẽ của BPR-111 sang Plasma Rifle bằng code. ENG-101 sinh chung lượt với vật liệu |

- SLV-102 mạch quặng: vân quặng phải rõ, để không nhầm với đá chỉ để cản đường.
- SLV-104, 111, 112 là ba hòm khác nhau: vỡ, kỹ thuật Seed, gia cố cần Salvage Cutter. Người chơi phải biết cái nào cần dụng cụ mà không đọc chữ.
- SLV-102, 103, 105 thêm trạng thái nứt dần và đã vỡ, phủ bằng code.
- GDD chưa ghi cỡ điểm khai thác. Tự đề xuất, đặt cạnh Việt cùng tỉ lệ và ghi rõ là đề xuất.
- Không dùng vàng, đỏ làm mảng lớn (màu báo đòn), không dùng lục acid `#7CFC3A`.

## Giao

Ghi vào `C/16-concept-art-v2/icon-vat-pham/`, mỗi món một PNG 512x512 nền trong đặt tên như bộ cũ. Ba tờ 1920x1080:

| Tờ | Gồm |
|---|---|
| `to-46-vat-pham.png` | Đủ 46 món theo nhóm, tên tiếng Việt có dấu |
| `to-kiem-46-48px.png` | 46 icon ở 48 px, màu và đen trắng, trên navy |
| `to-diem-khai-thac.png` | Bảy điểm khai thác cỡ thật 108 px mỗi u cạnh Việt, trên nền game, kèm nứt và vỡ |

Chạy cổng asset cho mọi PNG. Tối đa 4 lượt sinh mỗi nhóm. Cập nhật `ghi-chu.md`. Nhãn "Ảnh AI, concept, chưa duyệt". Không sửa GDD, không commit. Gửi Art Lead một lần khi xong cả hai phần.
