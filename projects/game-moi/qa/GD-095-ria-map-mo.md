# GD-095: rìa map mở, có dải bay tự do

QA: gd-qa, 2026-12-23, 07:28 đến 08:13. Bản chấm: greybox web, cây làm việc chưa commit, `ria.mjs` 07:36, `CalmWidth` 8. Dev còn sửa song song phần khác.

## Kết luận

**ĐẠT.** Tới viền cuốn thì bị đưa vào, không thoát, không kẹt, không vòng được Rạn vụn. Đường vòng ngoài vách không nhanh hơn và không an toàn hơn lối trong.

## Quãng ra và thời gian cuốn (mục 1)

Module map và bay thật, bước 1/50 giây, map mẫu và seed 286009, 289373, 301798, 712022, 774142 (cả 5 không phải dùng map dự phòng). Giữ phím ra, bay dọc viền, thả phím, có và không Dash, cộng bấm phím ngẫu nhiên 30 giây.

| Thanh | Viền cuốn cách `BaseArea` | Xa nhất quá viền cuốn, không Dash | Dash liên tục | Bấm lung tung | Xa nhất tính từ `BaseArea` | Lâu nhất tới lúc vào lại | Kẹt |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0,58 u | 2,78 u | 3,09 u | 3,1 u | 0,80 giây | 0 |
| 8 | 8 u | 0,61 u | 2,79 u | 3,06 u | 11,1 u | 0,84 giây | 0 |
| 12 | 12 u | 0,61 u | 2,79 u | 3,06 u | 15,1 u | 0,84 giây | 0 |
| 20 | 20 u | 0,61 u | 2,79 u | 3,06 u | 23,1 u | 0,84 giây | 0 |

- Tech Lead báo 10,2 u (thanh 8) và 22,1 u (thanh 20). Tôi đo được 10,8 và 22,8 u khi Dash liên tục, 11,1 và 23,1 u khi bấm lung tung. Vẫn cách biên cứng (16 u ở thanh 8) một khoảng xa, không lượt nào chạm.
- Số ở thanh 8 đo lại lúc 08:12 trên dữ liệu hiện tại (`LayoutVersion` 6), không đổi.

## Kẹt, giữ phím, Oxy, seed (mục 2, 3, 5)

| Mục | Kết quả |
|---|---|
| Kẹt vào khối, sau vách, bật tắt dòng dồn dập (dưới 0,25 giây) | 0 ở cả bốn nấc thanh |
| Oxy | Không Dash thì hao đúng 1 mỗi giây, rìa không trừ thêm |
| Giữ G uống bình Oxy trong lúc bị cuốn | Xong sau 1,5 giây, không bị hủy |
| Đông | Rạn vụn chặn ở x = 159,6. Thanh 20, bay đông từ dải tự do ở z = -19, -4, 76, 91 cũng dừng ở 159,6 |
| Station Cinder | Còn tường |

## Đường tắt từ Ember tới cửa Cinder

Máy tìm đường trên lưới rồi bay bằng module thật, không Dash, trung bình 3 lần xuất phát lệch nhau 4 và 9 giây. "Lối ngoài" ép đi dọc ngoài `BaseArea` 4 u, phía bắc hoặc nam.

| Map | Lối trong | Ngoài bắc | Ngoài nam |
|---|---|---|---|
| Mẫu | 17,3 giây, không hazard | 33,3 giây | 34,7 giây |
| 286009 | 17,2 giây | 24,3 giây | 35,9 giây |
| 289373 | 17,4 giây | 33,6 giây, trúng H02 | 31,1 giây |
| 301798 | 17,1 giây | 24,2 giây | 37,4 giây |
| 712022 | 17,1 giây | 48,1 giây | 35,7 giây |
| 774142 | 17,1 giây | 24,4 giây | 49,7 giây |

- Lối ngoài chậm hơn 7 đến 33 giây, Oxy tốn hơn tương ứng. Lối trong không trúng hazard lần nào.
- Cả khi không ép, đường ngắn nhất có dải tự do bằng đúng đường ngắn nhất khi không có (103,9 đến 104,7 u). Thanh 20 ra số giống thanh 8.

## Nhìn bằng mắt (mục 4)

- Ảnh mốc thanh 8: [GD-095-moc-vien.jpg](GD-095-moc-vien.jpg). Ảnh thanh 20: [GD-095-vien-thanh-20.jpg](GD-095-vien-thanh-20.jpg).
- Ở dải tự do vẫn còn mảnh vụn và thấy vệt chảy trước khi tới viền, không giống tường vô hình. HUD có dòng "Tới rìa: đang bị cuốn vào".
- Thanh 20: chưa ra khỏi vùng có cảnh nền, mảnh vụn thưa hơn rõ.
- Ảnh ghi "thanh 8" trong bản chấm giữa chừng thật ra chụp ở thanh 12 (trang chưa tải lại). Hai ảnh trên đã chụp lại đúng nấc.

## Test và console (mục 6)

08:09: 398 đạt, 1 rớt, 1 chờ. Phép rớt là `giao-dien-nguon.test.mjs` "file giao diện ngoài mau.mjs, kieu.mjs, bo.mjs không viết thẳng màu hay phông", không thuộc rìa. Lần tải trang cuối không banner lỗi, không request lỗi.

## Góp ý, không chặn

1. Dải tự do cho vòng ra sau vách ở mép map. Mô tả mục 5.1 còn ghi "Người chơi không đi được ra sau lưng vách", gd-world sửa câu này.
2. Vệt chảy còn mảnh và tối. Lead nên tự xem lúc chuyển động.

## Cách chấm và chỗ chưa kiểm

- Không có người bay bằng tay. Trong trình duyệt: thanh kéo F8 đặt qua công cụ, chỗ đứng đặt bằng `player:teleport`, phím bay đông là sự kiện giả.
- Đường tắt mới so một đích (cửa Cinder) và một kiểu lối ngoài. Đích sâu phía đông chưa so.
- Chưa kiểm: giữ E trong lúc bị cuốn (không có node, cache, beacon nào sát viền, đọc code thì rìa không hủy thao tác), giữ F, phím F4.

## Vệt chảy sau khi Dev 1 sửa: chưa đo

Tech Lead nhờ xem lại lúc đang bay: từ vùng gốc ra ba phía có đoán được dòng cuốn trước khi bị kéo không, thiếu số lượng hay thiếu độ đậm. **Chưa đo**, dừng theo GDM để tiết kiệm token. Kết luận ĐẠT ở trên chấm trên bản vệt cũ. Tech Lead báo lúc 07:49 bộ test đạt 371 phép, sau đó rớt 2 phép ở `test/luu-cu.test.mjs` (bình Oxy và bản lưu), tôi chưa chạy lại.
