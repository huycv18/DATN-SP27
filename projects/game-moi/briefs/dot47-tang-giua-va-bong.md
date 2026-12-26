# Đợt 47: mảnh trôi tầng giữa, sinh vật và bóng nhân vật (GD-133, 2026-12-26)

Lead chơi bản 120: "hiện tại Background bên dưới là các con tàu khổng lồ, nhưng lại không có cách mảnh trôi cùng sinh vậy ở lớp dưới có thể vì bị che đi chăng, nên tôi ko thể thấy bóng của nhân vật phản chiếu lên đâu cả". Luật gốc: `gdd/he-thong/do-sau-thi-giac.md` mục 3, 4.3, 4.4, 4.4b. Vào bản 121.

## Nguyên nhân, đọc từ mã bản 120

| Thiếu gì | Vì sao | Chỗ |
|---|---|---|
| Mảnh trôi L2, L3 | Nơi có tranh nền thì `raiNay` về 0, mọi mảnh tự rải bị bỏ. Lý do cũ: mảng tối phẳng đè lên tranh | `render.mjs` hàm `visiblePieces`, `canh.vung` |
| Bóng người và Driftlife | Bóng chỉ rơi lên mảnh tự rải. Mảnh bị bỏ thì không còn mặt nhận, bóng không được vẽ. Tàu lớn trong tranh không phải mặt nhận | `render.mjs` `receivers`, `receiverUnder` |
| Bóng ở chỗ có sàn tranh | `veSan` vẽ sau bóng nên đè lên. Ở bến thì `anhSang.bong` đã lo | `render.mjs` sau `khongGian.phu` |
| Sinh vật lớp sâu | Chỉ sinh ở khe hở hẹp, tô chỉ sáng hơn nền một chút, né boong tàu | `song-sau.mjs` `laHo`, `laPhang`, `TO` |

## Cần có

1. **Mảnh trôi tầng giữa.** Nằm giữa người chơi và tàu lớn, ở mọi khu có tranh nền. Dùng 17 hình `L2-gan`, `L2-giua`, `L2-xa` đang có, không dùng mảng tối phẳng. 3 tới 6 mảnh mỗi màn, cỡ 1 tới 3 u, parallax 0,85, tự trôi chậm tối đa 0,3 u/s và xoay nhẹ. Khu Gần thưa, khu Xa dày hơn.
2. **Bóng người chơi luôn đọc được khi bên dưới có thứ gì đó.** Thứ tự nhận: mảnh trôi, sàn tranh, rồi tàu lớn L3. Chỉ mất khi bên dưới là khoảng không. Bóng đi theo người, đổi mặt nhận thì chuyển mềm 0,15 giây, càng sâu càng nhỏ và nhạt. Trên mảnh trôi bóng rõ hơn trên tàu lớn. Driftlife cũng có bóng cùng luật.
3. **Sinh vật nhìn ra được mà không phải tìm.** Bay từ bến ra khu Gần 30 giây, gặp ít nhất hai đàn. Được bơi trên tàu lớn, dưới mảnh trôi. Tăng độ sáng tới khi thấy rõ dáng, vẫn không viền, không mắt sáng, không màu tương tác.

Số bóng hiện tại ở độ sâu 4,5 u là đậm 15%, quá nhạt trên nền tối. Được chỉnh `StrengthMultiplier`, `OpacityFloor`, `SizeFloor` trong `config/VisualDepth.csv` (PROTOTYPE) và ghi lại số mới.

## Không được

- Mảnh trôi tầng giữa không được lẫn với vật nhặt "Mảnh vỡ trôi" và vật cản: tối hơn, nhạt màu hơn, không viền. Nhìn nửa giây phải phân biệt được.
- Không va chạm, không đổi mô phỏng, seed, AI (LOCKED D-MAP-01).
- Thêm không quá 0,6 ms mỗi khung và 8 MB. Hình game giữ vẫn dưới 300 MB. 0 khung thiếu sàn.
- Bật Giảm chuyển động: mảnh đứng yên, bóng vẫn có. Mức Nhẹ máy: còn một nửa số mảnh, bóng giữ nguyên.

## Xong khi

- Có phép kiểm: vùng có tranh nền vẫn ra mảnh trôi, người đứng trên tàu lớn có bóng, trên khoảng không thì không, 20 seed mô phỏng y hệt khi bật và tắt.
- Sáu ảnh chụp trong game gửi GDM duyệt trước khi đóng bản: khu Gần, Giữa, Xa, mỗi khu một ngày một đêm. Kèm một đoạn 10 giây bay qua mảnh trôi để xem bóng chuyển mặt.

## GDM duyệt ảnh, 2026-12-26 14:51

| Phần | Kết quả |
|---|---|
| Bóng nhân vật và Driftlife | ĐẠT, vào bản 121. Giữ `StrengthMultiplier` 1,8, `SizeFloor` 0,65, bóng tàu lớn ở sâu 2,5 u, bóng Driftlife 45% |
| Sinh vật lớp sâu | ĐẠT, vào bản 121 |
| Mảnh trôi tầng giữa | TRẢ LẠI. 17 hình L2 GDM chỉ định trong đề là bóng phẳng một màu, trong game thành mảng xanh trong mờ, lạc khỏi tranh. Tắt ở 121, dùng hình mới của ART-82 ở 122 |

### ART-82: mảnh vỡ trôi tầng giữa

- 12 mảnh nhỏ vẽ cùng nét với `canh/mon/vg1`, `vg2`: tấm vỏ có sọc cam, đoạn dầm, ống gãy, nắp khoang, khung cửa sổ, tấm pin nứt, đoạn sườn cong, bó cáp, cánh quạt, thùng móp, mảnh lan can, tấm sàn có đinh. Thêm 4 đá và băng cho khu Xa.
- Góc nhìn chéo như cảnh game, nền trong suốt, mép nét, cạnh dài 150 đến 400 px ở 108 px mỗi u.
- Tối và nhạt màu hơn vật nhặt, không viền sáng, không màu xanh ngọc của đồ nhặt.
- Tổng 16 mảnh dưới 400 KB, mở ra dưới 8 MB.

Dev thay hình và bỏ phủ màu xanh, giữ nguyên cách rải và trôi. Mảnh phải đục, không nhìn xuyên thấy tàu phía sau. Đêm khu Giữa vẫn phải thấy mảnh.

## Còn lại sau 122

GDM duyệt mảnh trôi ART-82 ngày 2026-12-26. Hai chỗ chấp nhận, chưa sửa:

- Khu Giữa ban đêm: khối tiền cảnh đứng đúng chỗ bóng rơi thì mất bóng.
- Bóng đổi mặt khó thấy lúc bay nhanh.

Máy không card: khu Xa chỉ giữ một phần tư số mảnh (nửa của mức Nhẹ máy) để giảm thời gian vẽ.

Chưa kiểm: bay 30 giây từ bến tới khu Gần gặp ít nhất hai đàn sinh vật lớp sâu.
