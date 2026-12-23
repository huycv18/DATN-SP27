# Brief ART-34 - Làm thử background và vật thể map theo style nhân vật (slug: the-novent)

Người giao: Art Leader, 2026-12-23. **Đang chạy.** Lead chốt màu Niamh, style theo bản đó. Lead gật bản thử thì mới làm hàng loạt, rồi tới poster.

## Style rút từ nhân vật
Mẫu: `C/05-nhan-vat/art-31/niamh.png`, và `C/05-nhan-vat/art-33/viet.png` khi xong.

| Mục | Nhân vật | Vật thể và nền |
|---|---|---|
| Nét | Xanh đen `#0A0D22`, viền ngoài dày, nét trong mảnh, đậm nhạt trong một nét | Cùng màu, cùng kiểu, nhưng mảnh hơn. Nền xa không nét |
| Mảng | Một màu nền, một bóng mép cứng lớn, không gradient | Như nhân vật, tương phản thấp hơn |
| Sáng | Vệt `#FFE7A3` thon nhọn, ít | Chỉ một mép sáng trên khối va chạm, màu lạnh, không dùng vàng này |
| Hình | Cong lớn, gãy góc ở chỗ đổi hướng | Khối lớn liền, góc vát rõ |
| Màu | Hồng tím, cam bão hòa cao | Chàm, xám xanh trầm. Không dùng hồng tím `#D6309B` và cam `#F26B1D` |

Độ chi tiết và độ nổi bật của cấu trúc theo `huong-style-moi.md`, mục "Vật thể cấu trúc trong game": Lead muốn giảm đổ nát, giảm chi tiết, giảm nổi bật.

## Món làm thử

| Món | File | Người làm | File gốc |
|---|---|---|---|
| ENV-01 Nền trời, 3176 x 1968. Lớp: màu nền, sao, tinh vân, vành tàu xa | `ENV-01_a.png` | `art-bai-vo` | `.pcraft`, `.psd` |
| ENV-03 Vỏ xác tàu, mặt trên 864 x 864 lặp bốn phía, mặt bên 864 x 540 lặp ngang | `ENV-03_top_a.png`, `ENV-03_side_a.png` | `art-trang-bi` | `.vectorcraft` |
| ENV-07 Thiên thạch, r = 2 u, cao 2,2 u, sprite xiên, sáng từ trên trái | `ENV-07_a.png` | `art-trang-bi` | `.vectorcraft` |

Tả hình từng món: `../projects/game-moi/ban-giao/art/object-nen-va-map.md`. Cỡ, điểm neo, tên: `quy-cach-nap-hinh.md` cùng thư mục. File sửa được: `quy-cach-file-giao.md`. Không dùng ảnh GPT làm hình giao.

## Đầu ra, `C/06-moi-truong/art-34/`
PNG trong `giao/`, file gốc trong `nguon/`, và `ghep-thu.png`: nền trời, một khối xác tàu, một thiên thạch, Niamh và Việt ở cỡ 108 px, trong khung 1920 x 1080 góc isometric. `art-trang-bi` ghép.

## Đạt khi
- Nhìn `ghep-thu.png` thấy người trước, cấu trúc sau. Vẫn biết đâu là khối chặn đường.
- Texture ghép 3 x 3 không thấy đường nối.
- File gốc qua bốn bước kiểm ở `quy-cach-file-giao.md`.

Lead gật thì giao Tech Lead gắn thử, chụp trước và sau. Sau đó làm đợt 1 theo nhịp 1A, 1B, 1C. Không commit, không push, không xóa file.
