# Đợt 31: làm lại vũ khí và dụng cụ (GD-114)

GDM viết 2026-12-25. Lead: "Vũ khí chưa đạt và sẽ phải làm lại".

Bảy hình đang dùng (TOL-601 đến 606, TOL-401) và file nhiều lớp của chúng bị rút duyệt. Giữ trong Demo tới khi có hình mới. GDM trước đó chỉ soi cách tách lớp, không soi thiết kế, nên cho đạt sai.

## Chỗ hỏng (GDM soi, Lead chưa nêu chi tiết)

| Chỗ | Đang thấy | Cần |
|---|---|---|
| Chất | Nhựa bo tròn, màu kẹo, như đồ chơi | Đồ nghề thật: nặng, có kim loại, ốc, dây, chỗ tay cầm đã mòn |
| Ba dụng cụ khai thác | Chung một thân, chỉ đổi đầu | Mỗi món một dáng, che đầu đi vẫn phân biệt được |
| Plasma Tether | Vòng rỗng, giống đồ thổi bong bóng | Đọc ra thứ phóng luồng plasma giữ con vật: cuộn cảm, ngàm phóng. Là luồng năng lượng, không phải dây hay mũi lao (`combat-driftlife.md`) |
| Stasis Gun | Súng tia phim hoạt hình cũ | Đọc ra thứ làm con vật khựng lại, có sức nặng |
| Plasma Rifle | Mảnh, tay cầm nâu, như súng săn Trái Đất | Món dài và mạnh nhất, thấy được nguồn plasma |
| Thermal Cutter | Đầu như chổi quét | Đầu nung cắt băng, thấy chỗ nóng |
| Màu | Mỗi món một màu, không ra một bộ | Một họ màu hợp đồ ngoài mới của Việt và Niamh, mỗi món một điểm nhấn nhỏ |

## Có sẵn để dựa vào

- `art/C/11-vu-khi-trang-bi/v6-k16/to1-v4-1.png`: Lead duyệt 2026-12-02, chất đồ nghề tốt hơn hẳn bản đang dùng. Thuộc bộ dụng cụ cũ, chỉ lấy chất.
- `art/C/11-vu-khi-trang-bi/art-01/to2-bo-7-mang-xam.png`: bóng dáng đúng bảy món hiện hành, có thước so với Việt.
- `art/C/11-vu-khi-trang-bi/ngon-ngu-thiet-ke.md`: "nhận ra bằng đầu dụng cụ chứ không bằng màu", công cụ trước, vũ khí sau.

## Bước 1: ba hướng để Lead chọn

Mỗi hướng vẽ ba món: Plasma Tether, Plasma Rifle, Salvage Cutter. Kèm một ô Việt mặc đồ ngoài mới đang cầm Tether, ở đúng cỡ trong game.

| Hướng | Ý |
|---|---|
| A. Đồ nghề giàn khoan (GDM nghiêng về) | Chất của K16: thân xám ấm, tấm thép tán đinh, dây quấn, pin rời. Nét và màu theo nhân vật mới |
| B. Đồ chuẩn Seed Station | Vỏ trắng ngà, cam chỉ ở viền, như đồ ngoài và vỏ trạm, đúc liền, có số hiệu, sạch hơn A |
| C. Chế từ xác Cradle | Khung lộ, mảnh vỏ tàu còn chữ, lõi plasma lộ sáng ở giữa |

Một tờ, ba hàng, cùng tỉ lệ, cùng nền. Tối đa 4 lượt sinh ảnh mỗi hướng.

**Lead chọn hướng B (2026-12-25).**

## Bước 2, sau khi Lead chọn

Vẽ đủ bảy món, bậc 1 và bậc 2, dạng file nhiều lớp ngay từ đầu. Icon và hình cầm tay lấy từ cùng file.

## Phải giữ

1. Tên, chức năng, chỉ số, tỉ lệ dài so với người trong tờ ART-01. Điểm cầm và hướng nòng giữ để dáng cầm và giật lùi không phải làm lại.
2. Không cảm giác súng quân sự. Không dùng bốn màu slot cho mảng lớn, không dùng vàng và đỏ báo đòn. Luồng Tether giữ màu đang có.
3. Tô đen, thu về 40 px: vẫn gọi đúng tên từng món.

## Thứ tự

Đợt 30 (bối cảnh) vẫn đứng đầu. Bước 1 làm lúc `art-trang-bi` đang chờ duyệt tranh khung, không thêm phiên thứ ba chạy cùng lúc.
