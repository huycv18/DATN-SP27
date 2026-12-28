# Đợt 56: hoàn thiện tiếng động và đi lại trong trạm (GD-145, GD-146)

Người giao: GDM, 2026-12-28. Slug: game-moi. Nhánh: main. Vào bản 132, không giữ bản 131 lại để chờ. GD-142 vẫn đứng đầu.

Lời Lead 2026-12-28: "nhớ cả vụ SFX cần hoàn thiện nữa nhé, ngoài ra thì di chuyển và chuyển cảnh trong trạm khá là rối, việc đi qua phòng xong đổi cảnh nó cứ sao sao ấy".

## GD-145: tiếng động (Dev 1)

- Danh sách: `goi-unity/TheNovent_Unity_Handover/05_AmThanh/am-con-thieu.csv`, 59 âm nhãn MVP. Bỏ tám âm chỉ dùng khi co-op (Suffocate, Oxy_Share, Rescued, Player_Join, bốn Ping) vì bản web chơi đơn.
- Làm theo nhóm người chơi nghe nhiều trước:
  1. Trạm và Xưởng: chế, nâng cấp xong, mở khóa bản thiết kế, hộp xác nhận, thử âm lượng.
  2. Cảng: lấy hàng, giao sai, tip, tàu chờ, hết giờ, dock gấp, nén rác, dock kẹt, dịch vụ tàu, tổng kết, lên hạng.
  3. Ngoài không gian: dùng bình Oxy, hết đạn, nhặt đạn, sai dụng cụ, mở hòm, thả đồ, đồ hiếm, Dash hụt, Recall, hành lang về, hazard sắp tới.
  4. Cinder và truyện: nền Cinder, lõi, cửa khoang máy, buồng ngủ đông, tỉnh dậy, neo trạm, tàu Oru, sóng Lantern. Nền đêm.
- Kèm tiếng còn thiếu khi đi trong trạm: cửa từng phòng mở và đóng, tiếng nền nhỏ của từng phòng.
- Chất âm theo hai đợt đã chốt. Lead từng chê tiếng ngoài không gian "kinh khủng" do một tiếng kêu lặp dồn, nên mọi âm lặp phải qua bộ chặn dồn, không âm mới nào to hơn tiếng cùng nhóm đang có.
- Âm nào chưa có tính năng trong bản web thì ghi lại, không làm.
- **Lead nghe trước rồi mới đưa vào game.** Nộp trang nghe thử một file như đợt 2 (`Nghe-thu-am-dot2.html`), chia theo bốn nhóm trên. Nộp từng nhóm, xong nhóm nào gửi GDM nhóm đó.

## GD-146: đi lại và đổi phòng trong trạm

GDM đọc mã (`src/tram/index.mjs`, `src/tram/ve.mjs`), nguyên nhân có thể:

1. Phòng là một tấm tranh riêng. Bước qua ngưỡng cửa thì cả khung hình đổi sang tranh khác trong 0,3 giây. Phòng vừa đứng biến thành nóc, phòng mới bật ra.
2. Cùng lúc đó camera thu từ 5,7 về 5,1 trong 0,9 giây. Hai chuyển động chồng nhau, lệch nhịp nhau.
3. Phòng bên chỉ thấy nóc, nên đứng trong phòng không biết cửa nào đi đâu.
4. Trong trạm không có bản đồ nhỏ hay tên phòng ở cửa (gd-ux kiểm lại).

Hướng GDM chọn (PROPOSED): **trạm là một nơi liền mạch, mở nóc tại chỗ, không đổi cảnh.**

- Tới gần cửa thì cửa mở và nóc phòng kế mờ dần theo khoảng cách của người tới cửa, đi chậm mờ chậm, lùi lại thì đóng lại. Vào tới nơi thì phòng đã hiện sẵn, không có khoảnh khắc nào đổi cả màn.
- Phòng vừa rời còn thấy khi đang ở cửa, rồi mới đóng nóc.
- Trong trạm một cỡ camera, đi theo người mượt, không phóng thu khi qua cửa. Riêng Cảng lúc giờ giao thương giữ 6,5, và đổi cỡ khi phiên bắt đầu, không đổi ở ngưỡng cửa.
- Tới gần cửa thì hiện tên phòng bên kia. Phòng của việc đang cần làm có dấu ở cửa, dấu này dẫn qua từng cửa chứ không chỉ ở phòng cuối.
- Ngưỡng cửa có khoảng đệm để đứng giữa cửa không nhấp nháy qua lại.

Giữ nguyên: mặt bằng, tranh phòng, tốc độ đi 3,0 u/s, góc camera. Tránh vẽ lại hình. Bộ nhớ chỉ nạp phòng đang đứng và phòng sát cửa.

| Bước | Ai | Ra gì |
|---|---|---|
| 1 | gd-ux | Đi thử đủ mọi cửa trên bản 130, ghi chỗ rối theo mức nặng, chốt hướng trên hoặc phản biện bằng bằng chứng. Viết vào `ux/tram-di-lai.md`: luật từng khoảnh khắc ở cửa, số khởi điểm, dấu chỉ đường, năm lối đi hay dùng nhất mất bao nhiêu giây và bao nhiêu cửa |
| 2 | Dev do Tech Lead chọn | Dựng một cặp phòng trước (Trung tâm sang Xưởng), quay clip ngắn trước và sau, gửi GDM |
| 3 | GDM soi, Lead xem clip | Gật thì làm cả trạm |
| 4 | gd-ux, gd-quan | Sửa GDD `tram-va-cang.md` 2.6b và `ux-ui.md` theo bản cuối |

## Máy

Theo luật ở `dot55-ban-131.md`: một cửa sổ Edge cho cả nhóm, tối đa ba phiên làm nặng cùng lúc khi RAM trống trên 4 GB, dưới mức đó thì hai. Xuất âm chạy từng nhóm.
