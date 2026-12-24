# ART-81 - Sáu tiểu cảnh làm nét - 2026-12-25

Ảnh AI, chưa duyệt. Mỗi cụm một lượt sinh, không dùng lượt bù. Chạy lại: `python -X utf8 -I gen/sinh.py` rồi `gen/tach.py`.

| File | Là gì |
|---|---|
| `1..6-*.png` | Nền trắng ngà, khoảng 1200-1330 px |
| `1..6-*-trong.png` | Nền trong suốt |
| `so-mau.png` | Mẫu, bản mới, bản tách nền đặt trên nền tối |

- `-trong.png`: xuất từ mặt nạ vật (`psd/lop.py`), vật đục hoàn toàn, tháp mờ đục hẳn.
- Không làm `@2x`.

## Phần 2 bản nhanh

`psd/<cảnh>.psd` sáu file, mỗi vật một nhóm hai lớp `Nét` và `Màu` (hiệu ứng và tháp mờ chỉ có `Màu`). Ảnh soi `psd/soi-lop.png`. Chạy lại: `python -X utf8 -I psd/lop.py`. Không sinh thêm ảnh.

- Gộp PSD so hình gốc (psd-tools): lệch trung bình 0.6 tới 1.5 mức, 0.3 tới 1.8% điểm lệch quá 12. Chưa mở bằng Photoshop.
- Không vẽ bù: dời hay ẩn một vật thì phía sau trống.
- Đa giác khoanh tay: mép giữa hai vật có chỗ lệch vài px hoặc dính mảnh của vật bên.
- Tháp mờ trên nền tối: đỉnh và chân răng cưa, mất phần sương nhạt dần.
- Cảnh 5: vòng sáng trên nền tối đứt nét ở vài chỗ, hai chấm đen nhỏ ở chân tia sáng.

`psd/sau-canh.psd`: sáu cảnh trong một file, mỗi cảnh một artboard cùng tên (ghép bằng Photoshop 2020). Trong artboard có thêm một nhóm cùng tên bọc ngoài. Dựng lại sáu file lẻ thì phải ghép lại file này.

## Phần 3, sửa theo bản người dùng (2026-12-25)

psd/sau-canh-sua.psd (sáu nhóm cảnh, cùng khung 4500 x 2880, mỗi vật một nhóm Nét và Màu), <cảnh>-gon.png, psd/soi-gon.png. Chạy lại: python -X utf8 -I psd/gon/lay.py rồi psd/gon/ghep.py. Mỗi cảnh một lượt sinh.

- Giữ điểm ảnh gốc ở ruột vật, lấy hình vẽ bù ở mép và chỗ hỏng. Riêng bốn màn hình cảnh 2 lấy trọn hình vẽ bù.
- Cảnh 5: đáy bệ là một vành gạch tròn vẽ mới.
- Không mở trong Photoshop, không đụng sau-canh.psd.

## Phần 4, đưa nhân vật vào cảnh (2026-12-25)

psd/sau-canh-nhan-vat.psd, <cảnh>-nhan-vat.png, tờ sau-canh-nhan-vat.png. Chạy lại: python -X utf8 -I psd/gon/nhanvat.py. Không sinh ảnh, chỉ đọc file nhân vật.

- Niamh, Linh, Ingrid, Việt, Daskel, Maro theo cảnh 1 tới 6, 1 u = 420 px. Mỗi người một nhóm giữ nguyên nhóm bộ phận và lớp Màu, Nét, thêm lớp Bóng đổ.
- Đống đá cảnh 1 và các lớp sàn chuyển xuống dưới người để chân không bị che.
- Chưa mở trong Photoshop.

## Thay đầu mới (ART-82)

- File: psd/sau-canh-mat-moi.psd, <cảnh>-mat-moi.png, sau-canh-mat-moi.png. Bản -nhan-vat (đầu cũ) giữ nguyên. Chạy lại: python -X utf8 -I psd/gon/nhanvat.py
- Đầu lấy từ nguoi/chinh/than-mat-moi-<tên>.png theo mặt nạ của mat4_gan.py (cảnh 6 dùng maro-lo-mat). Cỡ, chỗ đứng, cảnh không đổi. Daskel không đổi.
- Hạn chế: quanh búi tóc Việt còn vài điểm sáng giữa các sợi tóc rời, chỉ thấy khi phóng to. Chưa mở thử bằng Photoshop.

## Phần 5: tỉ lệ (cùng bộ mat-moi)

- Hệ số bối cảnh cảnh 1-4: 0,78 0,80 0,90 0,78 (cảnh 1 chỉnh từ 0,72 để đống đá cả cây đạt khoảng 1,5 u). Cảnh 5, 6 giữ. Người giữ nguyên cỡ.
- Cảnh 2: bốn màn hình dời thêm lên 150 px, vì chỉ co thì đỉnh đầu Linh chạm màn.
- Tờ 3x2 dùng một thước, đáy sáu cảnh cùng một đường.

## Phần 5b: bộ ti-le

- python -X utf8 -I psd/gon/tile.py. Ra psd/sau-canh-ti-le.psd, <cảnh>-ti-le.png (ô 1900 x 1900), sau-canh-ti-le.png.
- 1 u = 560 px, hệ số cảnh đúng bảng 5b, đầu mới. Vạt sàn cảnh 1 được nối dài sang phải.
- Còn lại: cảnh 1 giữa chân đá và vạt sàn vẫn có khe trắng mảnh. Chưa mở bằng Photoshop.

## Phần 5c: bộ theo-keo

- python -X utf8 -I psd/gon/keo.py. Ra psd/sau-canh-theo-keo.psd, sau-canh-theo-keo.png, sáu <cảnh>-theo-keo.png.
- Khung 6548 x 4928, chiều cao người và chỗ đứng lấy đúng khung bao trong bản người dùng kéo, bối cảnh giữ cỡ gốc.
- Cảnh 1: vạt sàn nối dài và lót thêm mảng sàn phẳng dưới chân đá (lớp Vá sàn), nhẵn hơn phần vẽ tay. Chưa mở bằng Photoshop.

## Phần 6: nền cảnh 1

- Ra bộ -v2 (tile.py, keo.py): cảnh 1 và 4, hai tờ, hai PSD. Sàn cảnh 1 cắt từ 1-cong-vom-hanh-tinh.png, bỏ dải kéo giãn và lớp Vá sàn. Hai đống đá giữ chỗ cũ.
- ti-le: chân Niamh dời vào giữa mặt đá. theo-keo: giữ người, dời cảnh. Việt dùng than-mat-moi-viet.png mới. Chưa mở bằng Photoshop.
