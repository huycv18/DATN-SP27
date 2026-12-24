# Bộ Concept Art v2: còn gì phải làm (2026-12-24)

**Bộ này đã đủ chín nhóm.** Lead giao GDM duyệt thay, phiên của Lead đã vẽ xong phần lớn các đợt 3, 4, 5 từng ghi ở đây. Bản bàn giao cũ nằm trong lịch sử git của file này, đừng làm theo nữa.

| Muốn xem | Mở |
|---|---|
| Cả bộ trong một trang | `concept-art.html` |
| Nhóm nào đã đủ, việc nào còn | `projects/game-moi/ban-giao/art/muc-tieu-concept-art.md` (gốc repo) |
| Phần của nhánh `feature/artist` | `projects/game-moi/ban-giao/art/ban-giao-nhanh-art.md` (gốc repo) |

## Ai giữ gì

| Nhánh | Thư mục được sửa |
|---|---|
| `feature/artist` | `nhan-vat/` (Việt, Niamh), `nguoi/` (Ingrid, Linh, Daskel, Maro) và `driftlife/` (bốn loài và Scrapmaw) |
| `main`, phiên của Lead | Mọi thư mục còn lại của bộ này. Muốn sửa thì báo Lead trước |

## Việc của nhánh `feature/artist`

**2026-12-24: Huy, qua người dùng, giao thêm Việt và Niamh.** Cách chia phần, thứ tự và đề bài: `de-bai-chinh-nguoi-va-quai.md`. Thư mục `nhan-vat/` chỉ sửa sau khi Huy xác nhận ngừng sửa bên `main`.

Hình đang có đã duyệt ở mức concept, chỉnh trên nền đó, không vẽ lại từ đầu.

| Hình | Chỗ cần chỉnh |
|---|---|
| Niamh, ô "Bình thường" ở `nhan-vat/bieu-cam-hai-nguoi.png` | Mày hơi nhíu, mắt nhìn xuống, theo `nhan-vat/ref/dau-niamh-tram.png` (Lead chốt 2026-12-24) |
| Skitter Ray | Khó thấy nhất trên nền trời tối |
| Driftmoth, Sting Krill | Ở cỡ trong game không đọc được mắt và râu |
| Skitter Ray, Sting Krill lúc nứt vỡ | Vết nứt che một phần mắt |
| Scrapmaw | Neo rạn tô đen gần giống neo nguyên. Miệng nhỏ đi khi sang pha 2 |
| Ingrid | Nhìn thẳng khó nhận ra đai công cụ. Kính bảo hộ che gần hết trán |
| Linh | Góc 3/4 mất nửa số buồng "05-A" |

Chiều cao, màu và luật phải giữ nằm trong tờ bàn giao của nhánh. Xong thì đẩy lên `feature/artist` rồi báo GDM duyệt.

## Ngoài mục tiêu, để sau

- Tikko và tàu Oru, 7 hoạt động ở cảng.
- UI trong `../15-style-citizen-sleeper/ui/` còn dùng nhân vật cũ và ký hiệu slot cũ. Đúng phải là Việt ▽, Jonas ○, Mei □, Niamh ◇. `dung_ui_cs.py` trỏ tới 8 file không có trong git, phải thay bằng hình đã chốt.
- Poster trong `../15-style-citizen-sleeper/poster/`: cánh tay của Việt vẽ theo bản tạm, cần soát với `viet-ngoai-d5-mau.png`. Script dựng chỉ có ở kho lưu trữ trên máy artist.

## Chờ người quyết

| Việc | Ai |
|---|---|
| Logo pop art: mẫu 1, 2 hay 3, và cỡ chấm (`../12-nhan-dien/logo/popart/to-popart-cham-nho.png`) | Artist |
| Nền poster tím hay ấm | Artist |

## Cách làm

Theo mục "Cách làm" ở `ke-hoach.md`. Phiên điều hành commit khi việc xong, hình chưa duyệt giữ nhãn "chưa duyệt". Push chờ người dùng bảo. Skill của dự án: `/gpt-bridge` để vẽ và sửa cùng GPT, `/tach-nen-icon` để tách nền (soi lại vì có thể cắt lẹm vùng gần màu nền), `/vietnamese-hmr` để soát chữ.
