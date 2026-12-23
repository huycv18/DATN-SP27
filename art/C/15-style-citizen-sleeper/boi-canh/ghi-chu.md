# 5 phòng trong trạm Ember theo cách vẽ nhân vật Citizen Sleeper (2026-12-23)

**Ảnh AI (GPT), bản concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau. Theo `../style-chung.md`.

## Bản trình

| Phòng | File 1920x1080 | Ảnh mốc | Sàn |
|---|---|---|---|
| Tờ so sánh | `so-sanh-1920x1080.png` | | |
| Kho | `04-kho-v6-1920.png` | `C/14-dot-12-10/kho-ve-tay.png` | Tím xám |
| Buồng ngủ đông | `01-buong-ngu-dong-v4-1920.png` | `01-buong-ngu-dong-v3-1920.png` | Xanh xám lạnh |
| Khoang neo | `02-khoang-neo-v2-1920.png` | `02-khoang-neo-v3-1920.png` | Navy xám |
| Xưởng | `03-xuong-v2-1920.png` | `03-xuong-v4-1920.png` | Mận nâu |
| Cảng | `05-cang-v2-1920.png` | `05-cang-v3-1920.png` | Lavender |

`kiem-ti-le/` là 5 phòng có ghép Việt 140 px. `*-1.png` là ảnh gốc GPT 1672x941. `ban-cu/` là các bản thử và prompt của chúng.

## Người dùng chốt trong lúc làm

| Lời | Đã làm |
|---|---|
| "không gian cần nhiều đồ thêm" | Mỗi phòng thêm 5 tới 8 cụm đồ sát tường và góc, giữa sàn để trống |
| "nhân vật lấy 140px nhé" | Việt cao 140 px trên khung 1080, trước là 108 |
| "đồ xung quanh đang quá khổng lồ với nhân vật" | Thu cả phòng còn 65%, vẽ tiếp hành lang và khoang kề cho đầy khung |

## Cách làm lại

1. Đồ nét và màu mới lên ảnh mốc, thêm đồ (`ban-cu/_chung-v5.txt` cộng `ban-cu/p-<phòng>.txt`, gen bằng `--edit`, ref 2 là `ban-cu/04-kho-v2-1.png`).
2. `can_mau.py` đưa trắng ngả kem về `#F3EFE6`. Riêng Cảng thêm `sua_cang.py` hạ sáng sàn và đặt số 1 2 3 bằng font.
3. `thu_nho.py` thu phòng còn 65%, ra `khung/`.
4. Gen lần hai vẽ tiếp viền quanh phòng (`prompt-<phòng>.txt`), rồi `can_mau.py`.

Các script đọc ảnh theo đường dẫn truyền vào, chạy lại bước 1 tới 3 thì trỏ vào `ban-cu/`.

## Số kiểm

| Phòng | Nét mốc còn đúng chỗ (bước 1, trước khi thu) | Chênh sáng Việt và sàn |
|---|---|---|
| Kho | 89% | 69 |
| Buồng ngủ đông | 95% | 68 |
| Khoang neo | 95% | 79 |
| Xưởng | 91% | 66 |
| Cảng | 93% | 52 |

`kiem_net.py` tính trong sai lệch 8 px. Ảnh mốc tự dời 60 px cũng được 58 tới 69%, nên số dưới 80% mới là lệch cấu trúc. Sau bước vẽ tiếp viền, phòng giữ đúng cỡ và chỗ, riêng Xưởng dời lên 34 px. Chênh sáng đo trung bình cả người trên thang 0 tới 255.

## Còn lỗi

- Kho: cửa xanh ngọc thấp hơn Việt, vì ảnh vẽ tay vẽ cửa thấp. Có một đèn cọc đứng ngay trước cửa, nên dời.
- Cảng: cửa trước cũng thấp hơn Việt. Quầy và ba cửa neo hợp cỡ.
- Buồng ngủ đông: chỗ ống vỡ cạnh cửa sổ còn vệt tối của con vật cũ chưa xóa hết.
- Khoang neo: cáp ngoài vỏ trạm lệch hướng với cáp trong phòng.
- Xưởng: khoang kề nhiều ống và máy hơn bốn phòng kia.
- Lá kiểu monstera ở Kho vẫn còn, theo ảnh vẽ tay.
- Kho và Cảng có sàn khá gần màu nhau.
- Ảnh phóng từ 1672x941, nét hơi mềm khi xem đúng cỡ.
- Đồ rời (vali, thùng, giỏ quả) có thể nhầm vật nhặt, cần thử khi có vật nhặt thật.

## Lệch với luật đang có

| Lệch với | Đang làm |
|---|---|
| GDD: 1 u = 108 px, Việt cao khoảng 1 u | Việt 140 px. Chốt thì phải báo Lead vì đổi tầm nhìn camera và cỡ quái, vật nhặt |
| Lead chốt top-down 45 độ không xoay | Isometric theo ảnh mốc |
| `art-style-chung.md` cấm hạt và texture | Có nét mực và hạt giấy theo `style-chung.md` |
| Ảnh mốc có sinh vật nhỏ | Đã bỏ, sinh vật là sprite riêng |
| Ảnh mốc phòng đầy khung | Phòng chiếm khoảng 65% khung, quanh là hành lang và khoang kề |
