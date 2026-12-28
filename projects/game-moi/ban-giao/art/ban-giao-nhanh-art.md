# Bàn giao cho nhánh Art: NPC, phản diện, Driftlife

Lead 2026-12-24: "Bên nhánh Art trên git sẽ đảm nhận việc chỉnh sửa và chăm chút cho 2 NPC, 2 Phản diện và các Drifflife". Nhánh Art là `feature/artist`.

## Ai giữ file nào

Hình nằm ở `art/C/16-concept-art-v2/`. Mỗi thư mục chỉ một nhánh sửa.

| Nhánh | Giữ |
|---|---|
| `feature/artist` | `nhan-vat/` (Việt, Niamh, giao thêm 2026-12-24), `nguoi/` (Ingrid, Linh, Daskel, Maro) và `driftlife/` (Driftmoth, Skitter Ray, Sting Krill, Arc Eel, Scrapmaw) |
| `main` (Laptop G15) | Mọi thư mục còn lại: `trang-bi/`, `trang-bi-mac/`, `icon-vat-pham/`, `map-ngoai/`, `cinder-trong/`, `tram/`, `ember-canh/`, `vanh-dai/`, `khung-map/` |

Việt và Niamh đã gắn xong vòi đẩy nhỏ ở commit `f7285de`, có trên `main`. Sửa hình ở `nhan-vat/` xong thì báo GDM, vì trang bị mặc, tranh Vành đai ngoài, các tờ map và `concept-art.html` đang ghép hình từ đó.

Scrapmaw tính vào Driftlife vì GDD xếp nó là Driftlife và hình nằm chung thư mục.

## Bắt đầu

Nhánh `feature/artist` chưa có các hình mới. Gộp `origin/main` vào trước khi sửa. Lúc viết tờ này `feature/artist` không có commit riêng nào nên gộp không xung đột.

Bản đang có đều đã duyệt ở mức concept, dùng làm nền để chỉnh, không phải vẽ lại từ đầu.

| Nhóm | Hình chính |
|---|---|
| NPC | `nguoi/turnaround-ingrid.png`, `turnaround-linh.png`, `bieu-cam-ingrid.png`, `bieu-cam-linh.png`, `nam-buong-ingrid-linh.png` |
| Phản diện | `nguoi/chinh/turnaround-daskel-v5.png`, `turnaround-maro-cai-trang-v4.png`, `turnaround-maro-lo-mat-v5.png`, `bieu-cam-daskel-v5.png`, `bieu-cam-maro-v6.png` |
| So cỡ | `nguoi/so-co.png` |
| Driftlife | `driftlife/trang-thai/`: mỗi loài một tờ sáu trạng thái, `muc-thuong-tich.png`, hai tờ Scrapmaw |

## Nên chỉnh trước

| Hình | Chỗ yếu |
|---|---|
| Niamh, ô "Bình thường" ở `nhan-vat/bieu-cam-hai-nguoi.png` | Lead chốt 2026-12-24: **mày hơi nhíu, mắt nhìn xuống**, theo mặt ở `nhan-vat/ref/dau-niamh-tram.png`. Chỉ sửa ô này, bảy biểu cảm khác giữ nguyên. Sửa luôn hai dòng "mày ngang" ở `nhan-vat/ghi-chu.md` và dòng cùng việc ở `art/production/DECISIONS.md` |
| Việt, tám biểu cảm | Tranh cắt ngay trên áo nên nhìn như cởi trần. Bản mới vẽ xuống tới ngực để thấy áo ba lỗ. Chân dung trong Demo đang phải thu khung quanh mặt |
| Biểu cảm của Việt, Niamh, Ingrid, Linh và Tikko | Vẽ nửa người, cao từ 660 px, nền trong hoặc nền phẳng, cùng cỡ đầu và cùng góc giữa các biểu cảm. Hộp thoại mới dùng chân dung lớn, hình hiện có chỉ tới vai |
| Skitter Ray | Khó thấy nhất trên nền trời tối, đang nhờ vạch trắng |
| Driftmoth, Sting Krill | Ở cỡ trong game chỉ rộng 40 đến 55 px, không đọc được mắt và râu |
| Skitter Ray, Sting Krill lúc nứt vỡ | Vết nứt che một phần mắt |
| Scrapmaw | Neo rạn tô đen gần giống neo nguyên. Miệng nhỏ đi khi chuyển từ pha 1 sang pha 2 |
| Ingrid | Nhìn thẳng thì đai công cụ khó nhận ra. Kính bảo hộ che gần hết trán |
| Linh | Góc 3/4 mất nửa số buồng "05-A" |

## Làm thêm khi rảnh

Tikko (TR-1), thương nhân đầu tiên của chương 1, chưa có hình nào. Demo web cần một chân dung bình thường, sau đó mới tới turnaround và biểu cảm. Hồ sơ: `gdd/he-thong/ho-so-nhan-vat.md` dòng TR-1. Đây là nhân vật mới nên phác hai, ba hướng rồi trình trước khi vẽ kỹ.

## Giữ đúng khi chỉnh

- Chiều cao: Ingrid 0,95 u, Linh 1,05 u, Maro cải trang 1,7 u, Maro lộ mặt và Daskel 2,0 u. Việt 1,0 u làm mốc.
- Ngoại hình, màu và tính cách: `gdd/he-thong/ho-so-nhan-vat.md` mục 2b.2 và 2b.4.
- Driftlife và Scrapmaw: `gdd/he-thong/combat-driftlife.md`. Vàng và đỏ chỉ hiện khi báo đòn. Skitter Ray dùng `#6B9AD4`, đầu và đuôi phải phân biệt được vì bắt từ phía sau.
- Style: `art/C/15-style-citizen-sleeper/style-chung.md` và bốn hình Việt, Niamh chuẩn. Vật trong game nhìn xiên 45 độ.
- Muốn đổi thứ gì ở mục này thì báo GDM trước, để sửa GDD cùng lúc.

## Khi xong

Đẩy lên `feature/artist` rồi báo GDM. GDM duyệt theo năm câu hỏi ở [muc-tieu-concept-art.md](muc-tieu-concept-art.md) rồi gộp về. Repo công khai: không đưa lên ảnh tham chiếu của bên khác.
