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

## Phần B, bước 1: Ingrid và Linh

Mục tiêu: nhìn dáng đứng là thấy tính cách, đặt cạnh Việt và Niamh thì ra cùng một họa sĩ. Mặt, tóc, đồ, màu giữ như tờ đã duyệt.

| Người | Dáng cần có | Lỗi phải sửa |
|---|---|---|
| Ingrid | Thẳng, khô, làm trước nói sau. Đứng vững, dồn trọng tâm, tay đang có việc | Nhìn thẳng khó nhận ra đai công cụ. Kính bảo hộ che gần hết trán |
| Linh | Nhanh miệng, khéo. Đầu hơi nghiêng, một tay chen vào câu chuyện, cười lịch sự | Góc 3/4 mất nửa số buồng "05-A" |

- Giao mỗi người một tờ `nguoi/chinh/dang-<ten>.png`: dáng tính cách cỡ lớn, bản đang có đặt cạnh để so, hàng tô đen, hàng cỡ thật 108 px mỗi u.
- Sửa ba lỗi trên vào bản mới của turnaround: `nguoi/chinh/turnaround-<ten>.png`. Bốn góc vẫn đứng thẳng để dựng asset, không đổi sang dáng tính cách.
- Đọc: `ho-so-nhan-vat.md` mục 2b.2 (RS-1, RS-2 và bảng tính cách), `nguoi/ghi-chu.md`.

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
