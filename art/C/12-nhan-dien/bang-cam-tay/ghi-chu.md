# Bảng hashtag cầm tay: Việt, Niamh, logo

Người dùng yêu cầu 2026-12-25: "tạo cho t 2 cái này với logo để t cắt dán lên gỗ cầm tay ấy", rồi gửi ảnh mẫu bảng hashtag cầm tay: "đây nè t muốn là kiểu z". Bản v2 theo ảnh mẫu, chưa duyệt.

| Bảng | Miếng sau khi cắt | Viền và tay cầm | Nét thật | PNG cắt sẵn |
|---|---|---|---|---|
| Việt | 264 x 398 mm | cam `#FBA526` | người 142 dpi, logo 217 dpi | `viet.png` |
| Niamh | 264 x 398 mm | hồng `#DD73A5` | người 158 dpi, logo 217 dpi | `niamh.png` |
| Logo | 277 x 220 mm | tím `#5B47C7` | 136 dpi | `logo.png` |

- Cỡ là giả định, người dùng chưa nêu: mặt tròn 264 mm, viền 7 mm, tay cầm rộng 40 mm, dài 116 mm. Đổi ở đầu `dung.py`.
- File in: `bang-cam-tay-a3.pdf`, ba trang A3 đứng, in 100%, màu tràn 3 mm ngoài đường cắt. Không commit, dựng lại bằng `python -X utf8 ghep_net.py` rồi `python -X utf8 dung.py`. Xem nhanh: `xem.png`.
- Nền lấy từ `pano/nen/to.jpg` do `pano/dung_nen.py` sinh, thiếu file đó thì chạy script ấy trước.
- Hai người ghép từ thân gốc `viet-ngoai-v7-1`, `niamh-ngoai-v9-1` và đầu mặt mới `ra-ng-chot-*`, khớp `do-ngoai-hai-nguoi-chot-10`. Không sinh hay vẽ lại. Logo giữ nguyên bản.
- Bản v1 cắt sát người, không tay cầm: commit `0c074082`.
