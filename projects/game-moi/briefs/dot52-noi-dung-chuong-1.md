# Đợt 52: ba việc nội dung chương 1 (2026-12-26)

GDM chọn theo mức Lead chơi thấy khác nhất. Cả ba đều nằm trong MVP và đã có luật trong GDD, không mở phạm vi. Làm theo thứ tự, việc nào sẵn người thì làm trước.

## GD-136: Ingrid và Linh sống trên trạm

Hiện nay kéo buồng về, nghe xong lời thoại là không thấy hai người này đâu nữa. Trạm lúc nào cũng vắng. GDD: `cot-truyen.md` dòng "Đánh thức người vớt" (nhân vật bước ra khỏi buồng), `tram-va-cang.md` bảng khoang (Ingrid giữ Xưởng, Linh giữ Khoang liên lạc và Cảng).

| Lúc | Ingrid | Linh |
|---|---|---|
| Vừa cứu về, khoang chưa sửa | Đứng ở KH01, cạnh buồng của mình | Đứng ở KH01, cạnh buồng của mình |
| Khoang đã sửa | KH05 Xưởng, cạnh bàn máy | KH06 Khoang liên lạc, cạnh bàn điện đài |
| Trong giờ giao thương | Không có trong Cảng | Đứng sau quầy ở KH07, chỉ để nhìn |

- **Hình:** nhân vật phụ là 2D (Lead chốt chỉ Việt và Niamh 3D). Cắt từ tranh đã duyệt, không vẽ lại mặt và dáng: `art/C/16-concept-art-v2/nguoi/chinh/turnaround-ingrid-v6.png`, `turnaround-linh-v6.png`, `dang-ingrid-v6.png`, `dang-linh-v6.png`. Thư mục đó chỉ đọc. Mỗi người hai dáng: 3/4 trước và 3/4 sau, lật được.
- **Sống động:** thở nhẹ theo nhịp, thỉnh thoảng một động tác nhỏ (Ingrid nhấc cờ lê, Linh nghiêng đầu chỉnh tai nghe), cách nhau 6 tới 14 giây. Có bóng và ánh sáng phòng như Việt. Người chơi lại gần dưới 1,5 u thì quay mặt về phía người chơi.
- **Cỡ:** Ingrid 0,95 u, Linh 1,05 u, chân chạm đúng sàn, xếp trước sau theo độ sâu. Không chặn lối đi, không đứng che nút tương tác.
- **Nói chuyện:** tới gần hiện "E Nói chuyện", dùng khung thoại đang có. Mỗi lần một câu, hợp trạng thái nhất, không lặp câu vừa nói. Không bắt buộc, không khóa gì.

Lời (PROPOSED, chưa có giọng đọc, chưa cần chờ giọng):

| Mã | Người | Khi | Lời |
|---|---|---|---|
| NOI_ING_01 | Ingrid | Xưởng chưa sửa | Đứng nhìn thì xưởng nó không tự lành đâu nhé. |
| NOI_ING_02 | Ingrid | Xưởng đã sửa | Cần chế gì cứ bảo. Máy này tôi chỉnh lại rồi, chạy êm lắm. |
| NOI_ING_03 | Ingrid | Đã giao xong đơn hướng dẫn, chưa hạ Scrapmaw | Con ở lõi Cinder ấy, bứt neo của nó trước đã. Đừng có lao thẳng vào. |
| NOI_ING_04 | Ingrid | Đã hạ Scrapmaw, còn thiếu van | Có cái van tiết lưu nữa là tôi cho động cơ nổ được. |
| NOI_LIN_01 | Linh | Liên lạc hoặc Cảng chưa sửa | Tôi vẫn nghe thấy tiếng rè, tức là ngoài kia còn sóng đó nha. |
| NOI_LIN_02 | Linh | Cảng đã sửa, pha Sáng hoặc Chiều | Tối nay có khách thì mình bán gì ta? Kiếm được gì ngon ngon thì mang về nha. |
| NOI_LIN_03 | Linh | Cảng đã sửa, pha Tối | Sóng đẹp lắm, mở cảng đi, tôi gọi khách cho. |
| NOI_LIN_04 | Linh | Đã hạ Scrapmaw | Nãy giờ tôi nín thở chờ bạn về đó. Ừ, thở được rồi. |

Xong khi: cứu Ingrid về thấy bước ra khỏi buồng, sửa Xưởng xong thì đứng ở Xưởng. Tải lại game vẫn đúng chỗ. Phép kiểm chỗ đứng theo mốc, câu theo trạng thái. Gửi GDM bốn ảnh: mỗi người ở KH01 và ở khoang của mình.

## GD-137: ba dịch vụ cho tàu, mỗi dịch vụ một cách chơi

Hiện nay cả ba chỉ là giữ E sáu giây. Đây là đoạn giữa chương, lúc người chơi chỉ còn kiếm tiền mua van, dễ thấy lặp nhất. Luật và số đầy đủ ở `tram-va-cang.md` B9.5, B9.6, B9.7, B10, B11. Chỉ thay thao tác, không đổi tiền thưởng, RP, xác suất, đồng hồ.

| Dịch vụ | Thao tác | Chỗ GDD còn trống, GDM điền (PROPOSED) |
|---|---|---|
| Recharging | Giữ E cho thanh dâng, thả trong vùng sáng. Sai thì chờ 0,5 giây rồi làm lại | Tâm vùng sáng ngẫu nhiên 0,6 tới 0,85 mỗi lần, rộng 0,18 |
| Hull Repair | 2 tới 4 điểm hở trên thân tàu dọc mép dock, tới từng điểm giữ E 1,2 giây, thứ tự tùy ý, điểm đã vá giữ nguyên | Điểm cách nhau ít nhất 1 u, đều đứng tới được |
| Diagnostics | Bảng 6 module, chọn cái có tín hiệu lạ bằng chuột hoặc phím 1 tới 6. Sai thì chờ 0,5 giây | Module lỗi nhấp lệch nhịp và khác hình, không chỉ khác màu. Tín hiệu đổi 2 lần mỗi giây |

- Ba loại ra đều nhau, một phần ba mỗi loại (PROPOSED, TBD-26). Phiên đầu có dịch vụ thì giới thiệu mỗi loại một lần, từng loại một.
- `ServiceDuration` 6 giây chỉ còn dùng cho sim.
- Mở bảng Diagnostics thì đồng hồ vẫn chạy, người chơi không bị khóa quá lâu: Esc hoặc bước ra là thôi, tiến độ giữ.
- Người chơi mới nhìn là biết làm gì: mỗi loại một icon riêng trên đầu tàu và một dòng hướng dẫn ngắn ở lần đầu.

Xong khi: chơi được cả ba bằng giao diện, từ chối và hết giờ đúng bảng B10, người máy chơi trọn chương vẫn qua. Ba ảnh gửi GDM.

## GD-138: nghe thử hai bài nhạc nền

Game chưa có nhạc. Tab AUDIO ASSETS LIST có năm bài MVP. Lead rất khó tính về âm thanh và đã chê nhầm lỗi âm thanh một lần, nên **chỉ làm mẫu cho nghe, chưa cho vào game**.

- Hai bài: `BGM_Station_Day` (trong trạm, ấm, thong thả, có chút hóm) và `BGM_Wake_Near` (ngoài không gian, thưa, rộng, có thêm lớp khi ra khu Giữa và Xa). Mỗi bài 60 tới 90 giây, lặp được.
- Tự tạo bằng mã như SFX, không lấy mẫu của ai, không tải gì từ mạng.
- Mỗi bài hai bản khác hẳn nhau để so. Trang nghe thử đặt cạnh `Nghe-thu-SFX.html` trên Desktop, có nút bật kèm âm nền và tiếng bộ đẩy để nghe như trong game.
- Nghe thấy máy móc, đều đều thì nói thẳng, đừng cố trình. Lead chọn rồi mới nối vào game.

## GD-139: ban đêm phải thấy vật cản (Dev 1, bản 127)

Art thấy, Tech Lead bay thử xác nhận, GDM quyết ngày 2026-12-26. Lý do: GDD ghi nhìn một lần phải biết thứ gì chạm được, và ban đêm không mặc định nguy hiểm hơn (D-EXP-54).

- Áp cho mọi vật có va chạm ở lớp chơi: đá, xác tàu, vách, cọc neo. Mức PROPOSED.
- Độ sáng trung bình của vật ít nhất gấp 1,6 lần nền ngay sau nó, vẫn dưới vật nhặt và Driftlife. Giữ sắc lạnh của đêm.
- Mép trên sáng hơn một chút cho ra khối, như ánh sáng hắt. Không vẽ viền kín, vì viền ở lớp chơi là dấu của vật nhặt.
- Giữ nguyên: mảnh trôi, tàu bên dưới, nền trời, đèn mũ, tầm nhìn, ban ngày.
- Không thêm lớp phủ cả màn: máy không card đang ở 33 ms mỗi khung lúc ra bến.
- Xong khi: phép kiểm so độ sáng vật cản với lớp dưới, và ba ảnh đêm Gần, Giữa, Xa, mỗi ảnh một vật cản cạnh mảnh trôi.
