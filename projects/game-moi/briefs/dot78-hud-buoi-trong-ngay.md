# Đợt 78: HUD buổi trong ngày (GD-178)

**Lead 2026-12-29 cắt gọn: chỉ số ngày và ba biểu tượng buổi, "đơn giản như Dave the Diver". Các mục 2, 3 và phần chữ dài ở mục 4, 5 dưới đây bỏ.** Xem `../DECISIONS.md`.

Slug: `game-moi`. Lead 2026-12-29: "Trên hệ thống Hud chưa có phần hiển thị thời gian ngày đêm như Dave the Diver nên User ko bt có khái niệm các phiên sáng tối hay ngày thì có thể ra ngoài 2 phiên".

## Mục tiêu

Liếc HUD là biết ba điều: đang là ngày mấy, buổi nào, và hôm nay còn ra ngoài được mấy chuyến.

Hiện trạng (GDM soi bản 145): trong trạm chỉ có chữ xám nhỏ "Ngày 6, pha Tối" cạnh tên trạm, ở 962x325 gần như không đọc được. Lúc bay thì máy tính có một dòng phụ "Ngày 2, sáng", điện thoại không có gì. HTR-02 trong GDD ghi "pha đã qua gạch đi" nhưng bản web chưa làm.

## Luật phải theo (không đổi)

- Khung mục 4, R02-DAY (LOCKED): Sáng một chuyến, Chiều một chuyến, Tối chọn một trong bán hàng, đi đêm, bỏ qua. Chuyến thất bại vẫn mất buổi.
- Buổi đổi theo việc người chơi làm, không theo phút. Vì vậy không vẽ đồng hồ có kim chạy hay thanh thời gian: người chơi sẽ tưởng đứng trong trạm cũng mất giờ. Trong chuyến, Oxy mới là thời gian.
- Ngày 1 đi đường riêng: chuyến đầu, sửa Khoang neo hết buổi chiều, rồi tối Tikko ghé (T9b, `chuong-1.md`).

## Đề GDM (gd-ux chỉnh được bố cục và chữ)

1. **Dải ba ô Sáng, Chiều, Tối** kèm số ngày, thay chữ "pha Tối" cạnh tên trạm. Ô đang ở sáng nổi và to hơn. Ô đã dùng có dấu tích. Ô chưa tới thì mờ. Mỗi ô một hình riêng, không chỉ khác màu.
2. **Ô nói luôn việc của buổi đó:** Sáng và Chiều mang dấu "một chuyến ra ngoài", Tối mang dấu bán hàng (thêm đi đêm khi đã mở). Nhìn là đếm được ban ngày có hai chuyến.
3. **Ô đã dùng phân biệt vì sao:** bay về được, chuyến thất bại, bỏ qua, và ngày 1 là sửa neo.
4. **Lúc đổi buổi:** sau báo cáo chuyến, dấu trượt sang ô kế, kèm một dòng ngắn. Gợi ý: "Đã sang chiều. Còn một chuyến nữa trước khi tối", "Trời tối. Mở cảng bán hàng". Dưới 2 giây, chạm là qua. Hai điều kiện "hết ngày" dùng tiếp màn lật ngày đang có.
5. **Ở cửa khí (UI-11):** ghi rõ đây là chuyến nào và hậu quả: "Chuyến sáng. Về là sang chiều".
6. **Lúc bay:** một ô nhỏ chỉ có hình buổi hiện tại và số ngày, đặt gần Minimap. Không tranh chỗ với Oxy.
7. **Dạy một lần:** ngày 2, lúc lần đầu có đủ hai chuyến ban ngày, một câu chỉ vào dải. Không dạy ở ngày 1 vì ngày 1 đi đường riêng.

## Ghi vào

- `gdd/he-thong/ux-ui.md`: HTR-02 viết lại, thêm một mã HUD cho lúc bay, chữ ở UI-11, câu dạy ngày 2. `gdd/sheet/WIREFRAME.tsv`, `Tutorials.tsv`, `strings/strings.tsv`.
- Wireframe hai cỡ 962x325 và 1920x1080: trong trạm (sáng, chiều, tối, ngày 1 sau khi sửa neo), lúc bay, lúc đổi buổi.
- Danh sách hình cần vẽ cho Art Lead: tên, cỡ, trạng thái. Cùng nét mực với bộ biểu tượng HUD, tránh lặp lỗi lệch style của bong bóng Tikko.

## Tiêu chí hoàn thành

- 962x325: đọc được ngày và buổi, không chạm Oxy, mục tiêu, Tally, Minimap, nút Cheat và cần gạt. Cỡ chữ theo luật chữ điện thoại đang có.
- Đủ trạng thái: ba buổi, bốn lý do đã dùng, ngày 1, đi đêm đã mở và chưa mở.
- Người chưa chơi nhìn một ảnh trạm buổi sáng ngày 2 trả lời đúng "hôm nay ra ngoài được mấy lần nữa". gd-qa thử câu này bằng một người đọc không có ngữ cảnh.
- `validate-gdd` 0 lỗi mới.

## Giới hạn

Không đổi luật số buổi. Không thêm đổi màu trời theo buổi trong đợt này. Không sửa mã, không dán Sheet, không push. Vào bản 147, không chen vào 146.
