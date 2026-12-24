# Đề bài: chỉnh 6 nhân vật và 4 con quái (2026-12-24)

Huy, qua người dùng: tập trung làm 2 nhân vật chính, 2 NPC, 2 phản diện, 4 con quái. Hình đang có đã duyệt ở mức concept, chỉnh trên nền đó, không vẽ lại từ đầu.

| Phần | Phiên | Thư mục được ghi | Đợt |
|---|---|---|---|
| A. Việt, Niamh | viet-niamh-cs | `nhan-vat/`, chờ Huy ngừng sửa thư mục này | 2 |
| B. Ingrid, Linh | ca2-tram | `nguoi/chinh/` | 1 |
| C. Daskel, Maro | ca2-trang-bi | `nguoi/chinh/` | 2 |
| D. Driftmoth, Skitter Ray, Sting Krill, Arc Eel | ca2-driftlife | `driftlife/chinh/` | 1 |

Scrapmaw không nằm trong đợt này.

## Ba bước, dừng sau mỗi bước chờ người dùng duyệt

1. Dáng chính và hình tô đen.
2. Biểu cảm với người, trạng thái và mức thương tích với quái.
3. Thử ở cỡ thật trong game, rồi tờ so cỡ chung cho cả 10.

**Đợt này chỉ làm bước 1.**

## Quy tắc tạo hình, áp cho cả sáu người

Bản đầy đủ: `../05-nhan-vat/style-citizen-sleeper/ghi-chu.md`, mục "Tạo hình cơ thể". Lời người dùng: "đầu nhỏ, ngực và mông to, eo lại rất nhỏ, chân tay thon thuôn". **Tỉ lệ người thường là sai.**

| Luật | Việt | Niamh | Ingrid | Linh |
|---|---|---|---|---|
| Đầu so với chiều cao | 1/13 | 1/9 | Khoảng 1/12, chưa tính búi tóc | Khoảng 1/11, tai nghe to so với đầu |
| Khối lớn | Vai và bắp tay, tam giác ngược | Ngực và hông | Vai, bắp tay và cẳng tay rất to, thấp và rộng | Dáng cao mảnh, cổ dài, khối lớn nằm ở vạt áo xòe |
| Eo | Nhỏ, ở 45% chiều cao | Khoảng 1/3 hông | Đai siết lại rõ, hẹp hơn hẳn vai | Rất nhỏ, đặt cao để chân dài |
| Chân | Chữ V xuống cổ chân nhỏ | Thuôn một mạch | Hông rộng rồi thuôn nhanh xuống cổ chân nhỏ | Rất dài, thuôn một mạch |
| Bàn chân | Nhỏ | Nhỏ | Nhỏ, không dùng bốt to bè | Nhỏ, không dùng bốt to bè |

Cột Ingrid và Linh là đề xuất của điều hành, chờ người dùng duyệt hình. Viền là vài đường cong dài, chỗ gặp nhau gập góc rõ. Nếp vải chỉ ở khớp. Tả tỉ lệ bằng chữ thì máy vẽ kéo về người thường, nên **phải dựng khung dáng phẳng trước** (cách làm trong `dang_moi.py`) rồi mới sinh ảnh.

## Phần B, bước 1: Ingrid và Linh, bản 2

Bản 1 (`nguoi/chinh/dang-*.png`) bị người dùng trả lại 2026-12-24: hai người sai quy tắc tạo hình so với nhân vật chính, Linh "giống y tá bác sĩ hơn" thông dịch viên. Hai tờ bốn góc hoãn tới khi chốt dáng mới.

**Ingrid:** giữ mặt, tóc, tạp dề, đai, ý tưởng vác cờ lê. Dựng lại thân theo quy tắc trên.

**Linh:** bỏ áo khoác dài màu xám trắng và máy bảng kẹp tay, vì hai thứ đó đọc ra bác sĩ. Giữ mặt, tóc bob, tai nghe tím lớn, số buồng 05-A, dáng nghiêng đầu và ngửa tay. Phải thấy ngay cô làm nghề nghe và nói: tai nghe có cần micro trước miệng, máy dịch có loa nhỏ và màn sóng âm. Không để AI vẽ chữ. Vẽ ba hướng trang phục cho người dùng chọn:

| Hướng | Trang phục |
|---|---|
| 1 | Áo dài tay cổ cao, xẻ tà từ eo, gợi cắt may áo dài Việt Nam, quần ống thuôn. Màu tím chàm là chính. Máy dịch đeo chéo ngang hông |
| 2 | Áo khoác ngắn ngang eo, cổ đứng, tay xắn. Loa dịch gắn ở vai, dây tai nghe nối xuống máy ở đai |
| 3 | Bộ đồ gọn kiểu sứ giả: áo gi-lê dài ôm eo, khăn quàng vai có dải thẻ màu, mỗi màu một thứ tiếng |

GDD đang ghi Linh mặc áo khoác dài xám nhạt, cầm máy bảng. Đây là hướng của artist, chọn xong thì trình Huy sửa GDD.

- Giao `nguoi/chinh/dang-ingrid-v2.png` và `nguoi/chinh/dang-linh-v2.png` (ba hướng cạnh nhau). Cả hai đặt cạnh Việt và Niamh, có hàng tô đen, hàng cỡ thật và **bảng đo tỉ lệ** đầu, eo, hông, cổ chân so với Việt và Niamh.
- Tối đa 4 lượt sinh mỗi tờ. Không người nào được giống Niamh.

## Phần D, bước 1: bốn con quái

Mục tiêu: ở cỡ thật trên nền tối vẫn nhận ra ngay từng loài và biết đâu là đầu.

| Loài | Lỗi phải sửa |
|---|---|
| Driftmoth, Sting Krill | Rộng 40 đến 55 px, không đọc được mắt và râu. Bớt chi tiết, phóng to mắt, râu, càng so với thân. Không tăng cỡ thân trong GDD |
| Skitter Ray | Chìm vào nền tối. Giữ màu `#6B9AD4`, làm nổi bằng mảng sáng, viền sáng và hình khối |
| Arc Eel | Không có lỗi ghi lại. Chỉ soát cùng tiêu chí, đạt thì giữ nguyên |

- Giao một tờ `driftlife/chinh/dang-bon-loai.png`: mỗi loài một dáng bình thường, bản cũ cạnh bản mới, hàng tô đen, hàng cỡ thật 108 px mỗi u trên nền game (cùng nền với `trang-thai/dung.py`).
- Đo và ghi độ tương phản với nền của bản cũ và bản mới.
- Vết nứt che mắt để bước 2, nhưng chừa chỗ quanh mắt ngay từ bước này.
- Đọc: `combat-driftlife.md` phần bốn loài, `driftlife/trang-thai/ghi-chu.md`.

## Luật chung

- Style: `../15-style-citizen-sleeper/style-chung.md` và bốn hình chuẩn ở `../05-nhan-vat/style-citizen-sleeper/`. Cách làm: mục "Cách làm" ở `ke-hoach.md`.
- Chiều cao, màu, tính cách theo GDD. Vàng và đỏ ở quái chỉ dùng khi báo đòn. Thấy cần đổi các thứ này thì ghi ra và hỏi điều hành, không tự đổi.
- **Không ghi đè hình đã duyệt.** Bản mới nằm trong thư mục `chinh/`, duyệt xong mới thay.
- Sửa từng nấc nhỏ từ bản đang có. Tối đa 4 lượt sinh mỗi tờ, mỗi phiên một lượt một lúc. Hết quota thì dừng và báo.
- Nhãn trên tờ: "Ảnh AI, concept, chưa duyệt". Chữ và số đặt bằng code.
- Mở từng tờ ở cỡ gốc để soi trước khi báo. Ghi `chinh/ghi-chu.md`: ảnh nguồn, số lượt, lỗi còn lại.
- Không commit, push, sửa GDD, xóa file người khác, mở thêm phiên hay subagent.
