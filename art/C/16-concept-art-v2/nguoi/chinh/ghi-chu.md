# Đợt 1, phần B: dáng Ingrid và Linh, bước 1 (2026-12-24)

**Ảnh AI (GPT), concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Hình đã duyệt ở thư mục cha giữ nguyên.

| Tờ (1920x1080) | Ảnh nguồn | Lượt sinh |
|---|---|---|
| `dang-ingrid.png` | `gen/dang-ingrid-a-1.png` | 1/4 |
| `dang-linh.png` | `gen/dang-linh-a-1.png` | 1/4 |
| `turnaround-ingrid.png` | `gen/xoay-ingrid-b.png` | 1/4 |
| `turnaround-linh.png` | `../gen/linh-xoay-b-1.png` (bản đã duyệt) | 0 |

## Dáng

- Ingrid: chân dạng rộng, trọng tâm thấp, cờ lê lớn vác vai, ngón cái móc đai, mặt không đổi.
- Linh: đầu nghiêng, một bàn tay ngửa chen vào câu chuyện, tay kia kẹp máy bảng, bước nhẹ, cười lịch sự.

## Ba lỗi đã sửa

| Lỗi | Cách sửa |
|---|---|
| Ingrid khó nhận ra đai công cụ nhìn thẳng | Lượt sửa: hai tay mở khỏi hông, túi to hơn, đầu cờ lê và búa chìa ra |
| Ingrid: kính che gần hết trán | Cùng lượt: kính đẩy lên trên chân tóc, lộ trọn trán và mày |
| Linh góc 3/4 mất nửa số "05-A" | Bằng code: vẽ lại miếng vải trọn vẹn, chữ nhỏ hơn một chút (`ghep_chinh.py`) |

Lượt sửa làm mặt Ingrid trẻ ra, đã đặt lại mặt đã duyệt ở ba góc (`ghep_mat_ingrid.py`).

Lượt sửa cũng đảo bên cờ lê và búa ở góc Sau (điều hành soi ra). Đã lật gương hai túi bằng code, cùng file. Đúng ở cả bốn góc: cờ lê hông phải, búa hông trái.

Máy bảng Linh đã soi: tay phải ở cả bốn góc và ở tờ dáng, dây tai nghe từ chụp bên trái, không bị đảo.

## Chạy lại

`ghep_mat_ingrid.py`, `ghep_chinh.py ingrid|linh`, `ghep_dang.py ingrid|linh`. Prompt ở `gen/p-*.txt`, lệnh sinh ở `run.sh`.

## Lỗi còn lại

- Dáng Linh: hai chân bắt chéo, hơi giống dáng người mẫu. Mặt thon hơn bản duyệt một chút.
- Dáng Linh ở cỡ 108 px: bàn tay ngửa và đầu nghiêng vẫn thấy, mặt không đọc được.
- Dáng Ingrid: cuộn đồ sau lưng ló bên hông trái người xem, ở bản đứng thẳng không thấy từ phía trước.
- Turnaround Ingrid góc Sau: hai túi lật gương nên bóng trên dụng cụ nhỏ đổ ngược hướng đèn, chỉ thấy khi phóng to.
- Turnaround Ingrid: hai tay dang nhẹ hơn bản duyệt (chủ ý, để đai lộ). Cần dev biết nếu đã dựng rig theo bản cũ.
- Số buồng Linh góc 3/4 sát mép áo, chữ chỉ cao khoảng 6 px.

## Chỗ GDD chưa chốt

Tóc, tuổi của Ingrid và tuổi Linh do art tự chọn từ trước (xem `../ghi-chu.md`). Không đổi gì về chiều cao, màu, tính cách.
