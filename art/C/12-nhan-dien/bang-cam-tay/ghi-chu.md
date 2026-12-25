# Bảng hashtag cầm tay: Việt, Niamh, logo

Người dùng yêu cầu 2026-12-25: "tạo cho t 2 cái này với logo để t cắt dán lên gỗ cầm tay ấy", gửi ảnh mẫu bảng hashtag cầm tay, rồi góp ý bản 2: "bỏ viền đi với bảng cầm tay đi theo viền nhân vật nhé". Bản v3, chưa duyệt.

| Bảng | Miếng sau khi cắt | Nét thật | PNG cắt sẵn |
|---|---|---|---|
| Việt | 190 x 405 mm | người 127 dpi, logo 204 dpi | `viet.png` |
| Niamh | 190 x 389 mm | người 141 dpi, logo 204 dpi | `niamh.png` |
| Logo | 277 x 210 mm | 133 dpi | `logo.png` |

- Đường ngoài đi theo dáng người, mép trắng 2 mm, khe hẹp dưới 14 mm lấp trắng. Miếng logo và tay cầm liền nhau, màu phẳng `#130C30`.
- Mô cong sau hai chiếc giày là để chịu lực: không có nó thì cả người chỉ dính vào tay cầm ở cổ chân rộng 16-19 mm. Có nó chỗ hẹp nhất là 38 mm.
- Cỡ là giả định, người dùng chưa nêu: tay cầm rộng 40 mm, dài 120 mm, cả miếng vừa A3 đứng. Đổi ở đầu `dung.py`.
- File in: `bang-cam-tay-a3.pdf`, ba trang A3 đứng, in 100%, màu tím đen tràn 3 mm ngoài đường cắt. Không commit, dựng lại bằng `python -X utf8 ghep_net.py` rồi `python -X utf8 dung.py`. Xem nhanh: `xem.png`.
- Hai người ghép từ thân gốc `viet-ngoai-v7-1`, `niamh-ngoai-v9-1` và đầu mặt mới `ra-ng-chot-*`, khớp `do-ngoai-hai-nguoi-chot-10`. Không sinh hay vẽ lại. Logo giữ nguyên bản.
- Bản cũ trong git: v1 cắt sát người, không tay cầm `0c074082`. v2 mặt tròn viền màu `1a3fa6f2`.
