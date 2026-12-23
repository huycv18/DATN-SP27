# GD-099: đối chiếu UX V2 với GDD

**Kết luận:** UX V2 dùng được làm hướng bố cục, chưa thay được `ux-ui.md`: khung HUD và luồng phần lớn khớp, nhưng có 13 chỗ trái GDD (đa số nằm ở ảnh) và còn thiếu nhiều phần MVP cần.

Ngày 2026-12-23, gd-ux. Đã đọc tài liệu và mở đủ 20 ảnh. Không sửa GDD, TSV, Sheet, Figma, gói UX V2.

Cột "Loại": LOCKED là trái quyết định đã khóa hoặc lời Lead. GDD là trái luật trong GDD chưa khóa.

## 1. Trái luật đã chốt

| # | Chỗ | Mã, loại | GDD nói | UX V2 nói | Đề xuất giữ |
|---|---|---|---|---|---|
| 1 | Người chơi thứ hai, ảnh 02, 03, 07, 08, 09, 11 đến 14 | Lead chốt 23/12, LOCKED | Niamh, Slot 4 ◇ hồng tím `#D6309B`, EVA trắng có mảng màu slot | Jonas, áo cam giống Việt, màu cyan (cyan là màu slot 2 của Jonas) | GDD. Đổi tên, màu, sprite |
| 2 | Túi, ảnh 03, 07 đến 10, 12 | PROTOTYPE (`so-hien-hanh.md`) | 30 kg, sau nâng cấp 40 kg. Greybox web chạy 30 kg | 32 kg. Không có nguồn nào ghi 32 | GDD |
| 3 | Phím ping, ảnh 07 đến 09, 12, 16 | GDD mục 2.9 | T là ping, G là dùng bình Oxy. Greybox web cũng gán G cho bình Oxy | "G · Ping" | GDD |
| 4 | Boss, ảnh 09 | D-EXP-30 và mục 2.6, LOCKED | Không thanh HP, không bộ đếm trên HUD. Tiến độ đọc trên con boss | Bảng "SCRAPMAW · PHASE 1, Neo đã phá 2/3" | GDD. Xem câu 2 |
| 5 | Mã UI-44, ảnh 19 | GDD mục 2.2 | UI-38 là chọn hoạt động buổi tối, UI-44 là Ngủ và lưu | UI-44 là chọn buổi tối | GDD |
| 6 | Mã UI-36, ảnh 14 | GDD mục 2.2 | UI-36 là Về tới nơi thoát (một người) | UI-36 là tổng kết cả nhóm, UI-36a là thoát sớm | GDD. Tổng kết nhóm cấp mã mới |
| 7 | Uy tín trên HUD cảng, ảnh 16 | D-TRADE-31, G38, LOCKED | RP kết toán cuối phiên | "RP +12" nhảy trong ca | GDD. HUD chỉ hiện Tally |
| 8 | Hướng cảng, ảnh 16 | P-GDM-04, D-TRADE-22, LOCKED | Trục Fabricator tới dock nằm ngang màn, dock chữ U | Dock xếp một hàng trên, Fabricator dưới. Nhãn ghi chữ U nhưng hình không phải | GDD |
| 9 | Cửa khí, UI-11, ảnh 03 | D-GDD-06, LOCKED | Host có nút Mời ra cạnh người chưa Ready | Không có, chữ cũng không nhắc | GDD. Thêm nút vào D-UX-01 |
| 10 | Đồng đội và viền che, ảnh 07, 08, 11 | D-MAP-01, mục 2.6 và 2.6b | Màu slot kèm hình slot (○ △ □ ◇). Người bị che: viền nét đứt | Chỉ màu và tên. Viền liền, không hình slot | GDD |
| 11 | Ngạt, ảnh 12 | D-EXP-06, mục 2.6 | Người ngạt vẫn bay được tới đồng đội hoặc vùng thoát. Vũ khí, Dash, bình, Recall bị gạch | "Chờ đồng đội cứu", bảng lớn che người, không biểu tượng khóa. Nhãn "Túi đồ" bị thay bằng "OXY THẤP" | GDD. Câu chữ: "Tới đồng đội hoặc vùng thoát" |
| 12 | Mũi tên mép màn, ảnh 07 | Mục 2.6, câu hỏi mở 1 (GDD, chưa khóa) | Không có mũi tên lối thoát, chỉ Minimap | "‹ Ember", "Beacon ›" | Lead quyết, câu 1 |
| 13 | Màu, mục 0.2 và các ảnh | Khung mục 13, hồ sơ nhân vật luật 6 | 4 màu slot: cam, lam ngọc, vàng chanh, hồng tím | Amber là hành động chính, Cyan là Oxy và mọi đồng đội, Violet là vật hiếm | Lead quyết, câu 5 |

D-UX-01 so với D-EXP-65: không trái. Vẫn là cả nhóm online Ready mới đi, không đếm ngược.

Màu báo đòn: GDD chưa chốt mã màu, chỉ yêu cầu khác nhau về hình, viền nét đứt và biểu tượng mức đòn. Ảnh 08 dùng vòng đỏ liền, không biểu tượng.

## 2. Mới hoặc rõ hơn GDD, nên lấy

| UX V2 | Sửa ở `ux-ui.md` |
|---|---|
| Ready thu gọn lên HUD, người chưa Ready vẫn đi lại trong trạm, đổi loadout hoặc rời khu thì hủy Ready (D-UX-01) | 2.4 UI-11, 2.3 |
| Cửa khí hiện Oxy và kg túi trước khi đi | 2.4 UI-11 |
| Tổng kết chuyến cả nhóm: giữ và mất theo từng người, báo đã nhập kho chung đúng một lần | 2.2, 2.3, 2.4, 2.5 (màn mới, mã mới) |
| Lỗi vào phòng: mất kết nối, không tự đổi save | 2.5 UI-01, UI-04 |
| Workshop: hai người cùng chế thì kiểm lại kho chung, thiếu thì báo ngay, không âm kho | 4 (GDD mới ghi cho sửa, mua, nâng cấp) |
| Báo cáo ca có Hạng hiện tại, Hạng cao nhất, câu "Quyền đã mở không bị thu hồi" | 2.7 UI-43 |
| Sổ tay chia mục Mục tiêu, Driftlife, Vật phẩm, Map, Công thức | 2.4 UI-19 (giữ thêm manh mối, cách chơi) |
| Cài đặt có chỉnh cỡ UI và giảm chuyển động | 2.4 UI-51 (GDD mới có cỡ chữ) |
| Một khuôn chung cho bảy hoạt động cảng, danh sách component dùng lại | 7 |
| Danh sách 10 mục test UX trước khi làm art | 8 |

## 3. Thiếu trong UX V2

| Phần thiếu | GDD, MVP cần |
|---|---|
| HUD bình Oxy, vòng giữ, thông báo nhặt, tên khu, bánh ping | HUD-15, 14, 09, 11, 16 |
| Phản hồi đang bắt: vòng, lệch, sắp thoát, bắt được mấy sao (không ảnh nào) | HUD-20 |
| Ba ngưỡng cảnh báo Oxy 50, 25, 10% có hình | HUD-21 |
| Số đạn vũ khí phụ trên ô Toolbelt | HUD-05 |
| Chỉ báo mép cho đồng đội ngạt, đòn và hazard ngoài màn | HUD-06 |
| Chia Oxy phía người cho (UI-34b chỉ có tên), màn chọn giữ 1 đơn vị (UI-35) | 2.6, UI-35 |
| UI-37 đổi người đang theo (A, D hoặc D-pad) | UI-37, 2.9 |
| Craft Missing xem trước cả chuỗi rồi xác nhận một lần | UI-13, D-ST-04 |
| Cảng: chất thải, nhiệt máy, Menu còn lại, quầy thành phẩm, "Ngừng nhận tàu", phẩm cấp trên đơn, trạng thái dock | HCH-01, 04, 06, 14 đến 17 |
| Nút Từ chối (R) trên thẻ ba dịch vụ trả phí (chữ có nói, ảnh 17 không vẽ) | UI-46 |
| Chuẩn bị bán: giá theo phẩm cấp, "Dùng n có sẵn", hộp xác nhận bằng số | UI-14, UI-54 |
| Buổi tối và bỏ qua pha trong co-op cần đồng ý, ô bán khóa khi cảng chưa sửa | 2.3, 2.5 UI-38 |
| Năm trạng thái của từng màn, bảng phím, gamepad | 2.5, 2.9 |
| FTUE chương 1 và strings | 2.10, 2.13 |
| Ảnh cho UI-02, 04, 05, 17, 18, 35, 46, 50 đến 54 | 2.8 |

## Lệch nhỏ giữa ảnh và chữ

| Ảnh | Lệch |
|---|---|
| 02 | Trạm là lưới 9 ô, chữ nói cụm quanh trung tâm. Tên "Workshop", "Buồng ngủ" khác GDD "Xưởng", "Buồng ngủ đông" |
| 07 đến 09 | Mục tiêu nằm trên Minimap. GDD đặt dưới Minimap, greybox web đặt trên giữa. Oxy trên trái và Minimap trên phải thì khớp cả ba |
| 08 | Sinh vật hình bọ cạp không thuộc roster MVP, nhãn lại ghi "Hazard" |
| 10 | Trang bị chỉ là một dòng chữ, GDD là 4 ô riêng. Lưới 4 x 2, GDD 6 x 4 có cuộn |
| 11 | Ghi "Dải Gần", GDD là Vành đai ngoài, khu Gần. Không vẽ Recovery Corridor, GDD bắt buộc hiện |
| 15 | Tên hàng "Phế liệu đóng kiện", "Cáp tinh luyện" khác config "Hàng phế liệu", "Hàng cáp" |
| 06 | Giá van 600, nâng cấp Oxy 350 Tally là số minh họa. Số đang thử là 2.000 và 930, đừng chép số ảnh |
| 20 | Tên file có "settings" nhưng không có màn Cài đặt |

## Câu Lead phải quyết

| # | Câu hỏi | Đề xuất |
|---|---|---|
| 1 | Có mũi tên mép màn chỉ Ember và Beacon đã phát hiện không? | Không, giữ GDD (chỉ Minimap). Thử bản có mũi tên, không khoảng cách, trên greybox nếu người chơi lạc |
| 2 | Boss có bảng phase và số neo đã phá không? | Không. Neo vỡ đọc ngay trên con boss, giữ D-EXP-30 |
| 3 | Duyệt D-UX-01 (Ready tại cửa khí, thu gọn lên HUD)? | Duyệt, kèm nút Mời ra của host |
| 4 | Thêm màn tổng kết chuyến cho cả nhóm sau khi mọi người xong? | Thêm, chỉ khi chơi từ 2 người, mã mới. Chơi một mình giữ UI-36 |
| 5 | Màu UI và màu người chơi chia thế nào? | Người chơi luôn theo màu và hình slot, kể cả tên và Oxy đồng đội. Cyan chỉ cho thanh Oxy của mình, Amber cho hành động chính kèm khung đặc, vật hiếm thêm sao hoặc hình riêng để không nhầm với hồng tím |
