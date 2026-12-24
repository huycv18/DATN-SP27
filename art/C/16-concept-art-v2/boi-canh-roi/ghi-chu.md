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
