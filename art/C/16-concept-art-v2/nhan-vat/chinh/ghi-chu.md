# Dáng chính Việt và Niamh (2026-12-24)

**Ảnh AI (GPT), concept, chưa duyệt.** Phải khai báo nếu dùng trong game.

## Đang chờ chọn

| Tờ | Nội dung | Nghiêng về |
|---|---|---|
| `phac-dang-viet.png` | Bốn dáng phác tự tin, thoải mái | Dáng 1: ngả người, tay đút túi, cằm hếch. Đường thân nghiêng rõ nhất, đọc ra thoải mái chứ không gồng |
| `phac-dang-niamh.png` | Bốn dáng phác duyên dáng, kín đáo | Dáng 1: vén tóc, giữ khuỷu, chân bắt chéo. Cử chỉ nhỏ và khép, đường cong chữ S đọc được khi tô đen |

Đây là phác để chọn dáng, chưa phải bản hoàn chỉnh.

## Lỗi còn lại

- Vai Việt ở cả bốn dáng còn hẹp hơn hình chốt khi đo mép ngoài trên tờ: dáng 1 khoảng -18%, dáng 2 -8%, dáng 3 -15%, dáng 4 -9%. Một phần do hình chốt chống hông nên khuỷu nới bề ngang. Đã dùng hết 2 lượt. Sửa khi vẽ bản hoàn chỉnh.
- Niamh dáng 2 quay lưng ba phần tư nên hông là khối nổi nhất, dễ đọc thành gợi cảm, trái ý "kín đáo".
- Niamh dáng 3 và dáng 1 tô đen khá giống dáng đứng, ít khác nhau.
- Việt dáng 4 tay gác cằm thay vì gác hẳn khuỷu lên gối như đề.
- Cỡ đầu trên tờ phác mới soi bằng mắt, chưa đo.

## Nguồn và số lượt

| Ảnh | Ref theo thứ tự | Lượt |
|---|---|---|
| `gen/phac-viet-v1-1.png` | `khung/phac-viet.png`, `viet-trong-d5-mau.png`, `../ref/dau-viet-tram.png` | 1 |
| `gen/phac-viet-v2-1.png` (bản trên tờ) | `phac-viet-v1-1.png`, `viet-trong-d5-mau.png`, chỉ mở rộng vai | 1 |
| `gen/phac-niamh-v1-1.png` | `khung/phac-niamh.png`, `niamh-trong-d6-mau.png`, `../ref/dau-niamh-tram.png` | 1 |

Prompt ở `prompt/`. Khung dựng bằng `khung_phac.py`, tờ ghép bằng `ghep_phac.py`.

## Bộ dáng trước, đã thôi dùng

Người dùng: "các dáng dựa theo tính cách chưa hợp lý lắm, thử thêm pose khác xem". `khung-dang.png`, `dang-niamh.png`, `gen/viet-a*`, `viet-b*`, `niamh-a*`, `niamh-b*` và hai script `khung_dang_chinh.py`, `ghep_dang_chinh.py` giữ để tra (`khung_phac.py` còn dùng hàm trong `khung_dang_chinh.py`). Bộ đó sinh 5 lượt: Việt 3, Niamh 2. Không có `dang-viet.png` vì dừng trước khi ghép.
