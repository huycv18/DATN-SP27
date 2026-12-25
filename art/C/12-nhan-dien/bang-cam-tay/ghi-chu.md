# Bảng cầm tay: Việt, Niamh, logo

Người dùng yêu cầu 2026-12-25: "tạo cho t 2 cái này với logo để t cắt dán lên gỗ cầm tay ấy". Chưa duyệt.

| Món | Hình | Miếng sau khi cắt | Nét thật | PNG |
|---|---|---|---|---|
| Việt | 234 x 360 mm | 244 x 370 mm | 91 dpi | `viet.png` |
| Niamh | 153 x 338 mm | 163 x 348 mm | 101 dpi | `niamh.png` |
| Logo | 360 x 37 mm | 389 x 66 mm | 91 dpi | `logo.png` |

- Cỡ là giả định, người dùng chưa nêu. Đổi ở bảng `MON` trong `dung.py`. Niamh thấp hơn Việt theo đúng tỉ lệ 0,94 so với 1,00.
- File in: `bang-cam-tay-a3.pdf`, ba trang A3, in 100%. Không commit, dựng lại bằng `python -X utf8 ghep_net.py` rồi `python -X utf8 dung.py`.
- Viền trắng 5 mm, đường cắt xám 0,3 mm nằm ngay mép ngoài viền. Khe hẹp dưới 18 mm đã lấp trắng để dễ cắt.
- Hai người ghép từ thân gốc `viet-ngoai-v7-1`, `niamh-ngoai-v9-1` và đầu mặt mới `ra-ng-chot-*`, khớp `do-ngoai-hai-nguoi-chot-10`, nét hơn khoảng 1,6 lần. Không sinh hay vẽ lại.
- Logo giữ nguyên bản, đặt trên miếng nền `#130C30`.
