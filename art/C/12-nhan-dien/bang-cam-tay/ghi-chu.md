# Bảng hashtag cầm tay: Việt, Niamh, logo

Người dùng yêu cầu 2026-12-25: "tạo cho t 2 cái này với logo để t cắt dán lên gỗ cầm tay ấy". Bản v4 theo ảnh mẫu người dùng gửi thẳng ("kiểu này nè"): bán thân, viền trắng dày theo dáng, chữ đè ngang phía dưới, tay cầm trắng. Chưa duyệt.

| Bảng | Miếng sau khi cắt | Nét thật | PNG cắt sẵn |
|---|---|---|---|
| Việt | 267 x 323 mm | thân 74 dpi, đầu lấy từ bản lớn nên nét hơn, logo 130 dpi | `viet.png` |
| Niamh | 267 x 321 mm | thân 66 dpi, đầu lấy từ bản lớn nên nét hơn, logo 130 dpi | `niamh.png` |
| Logo | 267 x 165 mm | 130 dpi | `logo.png` |

- Viền trắng 6 mm. Logo giữ nguyên bản, thêm viền tím đen `#130C30` 2,6 mm ôm chữ để nổi trên nền trắng.
- Cỡ là giả định, người dùng chưa nêu: tay cầm rộng 42 mm, dài 130 mm. Đổi ở đầu `dung.py`.
- File in: `bang-cam-tay-a3.pdf`, ba trang A3 đứng, in 100%. Không commit, dựng lại bằng `python -X utf8 ghep_net.py` rồi `python -X utf8 dung.py`. Xem nhanh: `xem.png`.
- Hai người ghép từ thân gốc `viet-ngoai-v7-1`, `niamh-ngoai-v9-1` và đầu mặt mới `ra-ng-chot-*`. Thân phóng 4 lần rồi mới dán đầu. Không sinh hay vẽ lại.
- Bản cũ trong git: v1 cắt sát người `0c074082`, v2 mặt tròn viền màu `1a3fa6f2`, v3 toàn thân tay cầm tím đen `eb146217`.
