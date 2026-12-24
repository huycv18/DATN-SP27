# File cảnh PhotoCraft (GD-113, đợt 30)

Người viết: Tech Lead, 2026-12-25. Người đọc: Art Lead, gd-world. Dựng gì ở đâu thì xem `boi-canh-tung-noi.md`.

**Cách làm:** mở `file-craft/PhotoCraft/canh/<mã>.pcraft`, dựng, bấm lưu. Demo đang mở tự đổi hình sau khoảng 1 giây, người chơi đứng nguyên chỗ. Không sửa code.

**Cho Lead, trên máy này:**
- Mở Demo ở `http://127.0.0.1:8797/greybox-web/` (thẳng vào Station Cinder: thêm `?map=cinder`). Để tab đó mở là thấy đổi ngay.
- Lưu đè đúng file đang mở trong `file-craft/PhotoCraft/canh/`, bằng Ctrl+S. Đổi tên hay lưu chỗ khác thì Demo không thấy.

Máy chủ Demo (mục "greybox" trong `.claude/launch.json`) phải đang chạy thì mới tự nạp. Không chạy thì gõ `node tools/canh/xuat.mjs C1` trong `projects/game-moi`.

| Việc | Luật |
|---|---|
| Tỉ lệ | 108 px một u. Người cao 1 u có mẫu trong nhóm Hướng dẫn |
| Một món | Một lớp, hoặc một nhóm con nằm ngay dưới nhóm lớn. Nhóm con được gộp lúc xuất, trong file vẫn giữ đủ lớp |
| Ảnh | Bóng, sáng của món để trong nhóm con của món đó. Hòa trộn giữa hai món khác nhau không ra game, trừ nhóm Ánh sáng luôn cộng sáng |
| Thứ tự | Trong `Sàn` và các lớp sâu, lớp trên che lớp dưới. Trong `L1 Đồ`, game tự xếp trước sau theo chân món |
| Chân món | Tự đoán chân vuông từ khung hình. Món dài hoặc sát vách thì ghi vào tên: `Kệ [3,3x0,7 cao 1,6]`, là dài theo trục X, sâu theo trục Z, cao, tính bằng u |
| Đèn chớp | Ghi vào tên: `Đèn cứu hộ (chớp 3)` là 3 giây một lần |
| Nhân bản | Hai món cùng hình dùng chung một file ảnh |
| Lớp tắt | Không xuất |
| Tên `PH-C1_...` | Vách và trụ có sẵn. Giữ nguyên tên để vách chung hai phòng và cửa đóng mở còn chạy đúng |

**Không được bỏ:** lớp `Mốc x;z` trong nhóm Hướng dẫn. Cắt hay nới khổ giấy đều được, vị trí tính theo mốc này.

**Va chạm không đi theo món.** Dời một dãy tủ có va chạm thì khung va chạm vẫn ở chỗ cũ (màu đỏ trong Hướng dẫn). Cần đổi thì báo gd-world và Tech Lead.

Bóng vẽ liền vào sàn, ví dụ bóng dãy tủ trong `PH-C1_nen`, cũng không đi theo món.
