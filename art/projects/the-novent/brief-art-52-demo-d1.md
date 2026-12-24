# ART-52: hình D1 cho Demo web, Vành đai ngoài

Art Lead giao 2026-12-24. Lead: "Triển khai dựng Demo trên Web nhé". GDM duyệt hình, Tech Lead duyệt quy cách. Làm trên `main`.

## Đọc trước

- `../projects/game-moi/ban-giao/greybox-web/demo-web.md`: đề bài
- `../projects/game-moi/ban-giao/art/quy-cach-nap-hinh.md`: cỡ, điểm neo, tên file
- `../projects/game-moi/ban-giao/art/object-nen-va-map.md` dòng ENV-07, 16, 26 đến 33
- `../projects/game-moi/greybox-web/KIEN-TRUC.md` mục "Gắn ảnh thử"

## Luật nguồn hình

**Chỉ hình vẽ bằng code.** Không lấy điểm ảnh từ ảnh sinh AI. Món nào trong bộ concept đang dùng ảnh sinh (kiểm lại Recall Beacon, lấy từ `icon-vat-pham/`) thì vẽ lại bằng code cho giống, như cách làm Oxygen Cache. Ember, Cinder nhìn từ ngoài, Driftlife, icon, dụng cụ, năm điểm khai thác: chưa làm, chờ Lead.

## Phần A, làm ngay

| Món | Mã | Ghi chú |
|---|---|---|
| Đá lẻ | ENV-07 | Sáu dáng, code phóng theo bán kính 0,44 đến 4,7 u. Chọn cỡ gốc để viên to không vỡ nét, viên nhỏ không dày nét. Cần hai bộ cỡ thì làm hai |
| Phao Recovery Corridor | ENV-16 | |
| Recall Beacon | ENV-26 | Thêm trạng thái `on` |
| Oxygen Cache | ENV-27 | Thường và `used` |
| Mảnh trôi, đầu Cáp chập, miệng Ống xì | ENV-28, 29, 31 | Tia điện và luồng khí do code game vẽ |
| Shatterline | ENV-33 | Hai cụm 12 u, nối đuôi không lộ mạch |
| Dấu hiệu miệng ngách | mã do Tech Lead đặt, tạm `ngach-01` đến `ngach-10` | Theo `ngach[].dau_hieu` và `mo_ta`. Mỗi ngách một món. Ánh sáng do code vẽ |
| Mảnh vụn nền | ENV-09, 11 | Lớp L2, L3. Gần và Giữa là vỏ tàu, Xa là đá. Ít chi tiết, code tự làm mờ |

## Phần B, chờ Tech Lead trả lời

Thân tàu, bờ đặc, The Keel. Không nướng từng món: 188 hộp xoay ở 108 px mỗi u là 367 triệu điểm ảnh. Art giao vật liệu lát liền mạch, chi tiết dán nóc và công thức JSON lấy từ `xac.py`, code game ghép lên hộp. Trong lúc chờ, chuẩn bị texture nóc và vách ba tông: xác thường, cụm mốc và The Keel, bờ đặc.

## Quy cách tạm, Tech Lead có thể đổi

- WebP nền trong. 216 px mỗi u cho vật dưới 2 u, 108 cho vật to và texture.
- Điểm neo `anchorUp` và `base` theo quy cách. Ghi kèm một dòng khai mẫu cho `bang-anh.json`, chưa sửa file đó.
- Một nguồn sáng, cùng nét và hạt giấy với bộ concept. Không bóng đổ, không quầng sáng, không chữ trong ảnh. Vàng và đỏ chỉ dành cho báo đòn.
- Một script xuất ra tất cả, để đổi cỡ hay định dạng chỉ chạy lại một lần.

## Giao

- Hình ở `../projects/game-moi/greybox-web/anh/`, script ở `C/17-demo-web/`.
- `C/17-demo-web/to-kiem-d1.png`, 1920x1080: mọi món ở cỡ thật 108 px mỗi u trên nền game, cạnh Việt 1 u, và một mảng nhỏ ghép thử như trong game.
- Bảng dung lượng. Cả D1 dưới 4 MB.

## Xong khi

- Chân hình khớp va chạm, lệch tối đa 0,4 u. Mép trong suốt sạch, không viền sáng.
- Người chơi và vật nhặt được nổi hơn thân tàu và đá.
- Soi ở 1920x1080 và 1280x720.

Không sửa code trong `greybox-web/src/`. Không đụng `nhan-vat/`, `nguoi/`, `driftlife/`. Không commit.

## GDM chốt thêm, 2026-12-24

- **Nguồn cỡ:** `../projects/game-moi/ban-giao/greybox-web/map-dang-a.json`, bản web đang chạy. Không dùng `ban-giao/art/map-dang-a.json`. Bản web có thêm 184 khối chèn trong khoảng đặc và 135 đá chắn giữa các nhánh. Bốn tờ concept không vẽ lại.
- **Thân tàu:** vật liệu lát cộng công thức nét, ghép lúc nạp. Tech Lead quyết cách ghép, Art lo hình ra giống tranh.
- **Hình riêng:** The Keel và vài thân lớn ở cụm mốc được có hình riêng nếu cần nhận diện, tổng không quá năm.
- **Cách nghiệm thu:** cùng một chỗ trên map, đặt ảnh chụp bản web cạnh ô "Cỡ thật trong game" của tờ concept. Phải ra cùng một thế giới.

**Camera xa hơn, bản thử 2026-12-24:** Lead muốn camera xa hơn một chút. Bản web thử khung 6,5, 1 u còn khoảng 83 px ở 1080p, trước là 108. Cỡ file xuất không đổi. Tờ kiểm thêm một hàng ở 83 px mỗi u và soi độ đọc được ở cỡ đó. Tờ concept giữ nguyên tới khi Lead chốt số.

**Quy cách đã chốt** (Tech Lead, 2026-12-24): đầu file `../projects/game-moi/greybox-web/anh/DANH-SACH.md`. Thay mọi chỗ ghi "tạm" ở trên. Cỡ xuất là 108 px mỗi u cho mọi hình.
