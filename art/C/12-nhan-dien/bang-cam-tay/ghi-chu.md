# Bảng hashtag cầm tay: Việt, Niamh, logo

Người dùng yêu cầu 2026-12-25: "tạo cho t 2 cái này với logo để t cắt dán lên gỗ cầm tay ấy". Bản v5: kiểu bán thân, viền trắng theo dáng, chữ đè ngang, tay cầm trắng theo ảnh mẫu người dùng gửi ("kiểu này nè"), thêm nền theo góp ý "có nền đằng sau đi". Người dùng ok 2026-12-25 ("ok có nhét dc vào 1 file a3 k").

| Bảng | Miếng sau khi cắt | Nét thật | PNG cắt sẵn |
|---|---|---|---|
| Việt | 279 x 337 mm | thân 74 dpi, đầu lấy từ bản lớn nên nét hơn, logo 130 dpi | `viet.png` |
| Niamh | 279 x 335 mm | thân 66 dpi, đầu lấy từ bản lớn nên nét hơn, logo 130 dpi | `niamh.png` |
| Logo | 279 x 171 mm | 130 dpi | `logo.png` |

- Nền trời sao lấy từ `pano/nen/logo.jpg` (do `pano/dung_nen.py` sinh, thiếu thì chạy script ấy trước), sao to do `dung.py` rải thêm. Nền ló ra 16 mm quanh người, 8 mm quanh logo, ngoài cùng là viền trắng 4 mm. Logo giữ nguyên bản, lót tím đen `#130C30`.
- Cỡ là giả định, người dùng chưa nêu: tay cầm rộng 42 mm, dài 130 mm. Đổi ở đầu `dung.py`.
- Bản cả ba trên một tờ A3 ngang: `bang-cam-tay-1-to-a3.pdf`, xem nhanh `xem-1-to.png`. Việt 201 x 280 mm, Niamh 201 x 279 mm, logo 158 x 98 mm. Tay cầm hai người rộng 42 mm, của logo rộng 24 mm theo góp ý "the novent có mỗi logo bé thể thì làm tay cầm bé lại thêm đi". Thân 102 và 92 dpi. Vị trí ở biến `TO` cuối `dung.py`.
- File in cỡ lớn: `bang-cam-tay-a3.pdf`, ba trang A3 đứng, in 100%. Không commit, dựng lại bằng `python -X utf8 ghep_net.py` rồi `python -X utf8 dung.py`. Xem nhanh: `xem.png`.
- Hai người ghép từ thân gốc `viet-ngoai-v7-1`, `niamh-ngoai-v9-1` và đầu mặt mới `ra-ng-chot-*`. Thân phóng 4 lần rồi mới dán đầu. Không sinh hay vẽ lại.
- Bản cũ trong git: v1 cắt sát người `0c074082`, v2 mặt tròn viền màu `1a3fa6f2`, v3 toàn thân tay cầm tím đen `eb146217`, v4 nền trắng `8a64680b`.
