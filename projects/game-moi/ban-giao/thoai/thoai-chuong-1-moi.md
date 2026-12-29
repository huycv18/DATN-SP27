# Thoại chương 1, bản viết lại (GD-175)

Cập nhật 2026-12-29 (DECISIONS ede3bc7a, "Trả lại kiểu đùa nhé"): các dòng ghi BỎ không còn dùng. Trả lại VO_ING_01, VO_LIN_04, VO_TIK_C18_2, VO_LIN_15, VO_BRA_04, VO_LIN_09, thêm VO_TIK_C18_6. Bảng đang dùng nằm ở cot-truyen.md.

LOCKED, Lead duyệt 2026-12-29. Đã đưa vào cot-truyen.md và strings.tsv, chưa sửa thoai.mjs. Đổi 18 câu, thêm 9 câu, giữ 32 câu. Câu đổi lời mang mã mới. Cột KT là số ký tự câu mới trên giới hạn.

## Câu đổi và câu thêm (theo thứ tự xuất hiện)

| Lúc | Ai | Câu cũ | Câu mới | KT | Mã cũ -> mới | Lý do |
|---|---|---|---|---|---|---|
| Tỉnh dậy | Trạm | Trạm Ember đây, trạm đang trôi, vẫn chưa neo lại được. | Buồng ngủ đông đã mở. Chào mừng trở lại. | 40/60 | VO_EMB_01 -> VO_EMB_08 | Thủ tục bình thản trong cảnh bất thường |
|  | Trạm | Buồng ngủ đông vừa mở. Liên lạc hỏng, cảng cũng hỏng. | Đang kết nối với tàu mẹ Cradle. | 31/60 | VO_EMB_02 -> VO_EMB_09 | Bỏ danh sách hỏng hóc |
|  | Trạm | (mới) | Không có tín hiệu. | 18/60 | VO_EMB_10 | Sau câu này để im một nhịp |
|  | Trạm | (mới) | Neo đã hỏng. Trạm đang trôi. | 28/60 | VO_EMB_11 | Giờ mới báo việc phải làm |
| Ingrid tỉnh | Ingrid | Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã. | Chuyện cảm ơn để sau. Cho tôi mượn cái cờ lê. | 45/80 | VO_ING_01 -> VO_ING_12 | Người được cứu hẹn cảm ơn, không ngược vai BỎ theo ede3bc7a |
|  | Ingrid | Xưởng hỏng bét rồi, kiếm mảnh vỏ, quặng, cáp với bo mạch về đây. | Vỏ thủng. Dây đứt. Máy nằm im cả. Được, vẫn cứu được. | 53/80 | VO_ING_06 -> VO_ING_13 | Mắt nhà nghề. Danh sách vật liệu để bảng nhiệm vụ |
| Linh tỉnh | Linh | Ôi cảm ơn đã kéo tôi về nha! Mà tôi mới dậy là nói nhiều lắm đó, xin lỗi trước. | Cảm ơn nha! Tôi nằm trong đó bao lâu rồi? Còn ai nữa không? | 59/80 | VO_LIN_04 -> VO_LIN_19 | Không tự giới thiệu tính mình BỎ theo ede3bc7a |
| Linh đọc hình | Linh | Khoan, hình này tôi đọc được nè. Để tôi dịch xem Tikko nói gì. | Khoan, đang nói gì vậy ta? Chữ Oru này tôi học hồi ở phái bộ. | 61/80 | VO_LIN_17 -> VO_LIN_20 | Quên điều đang nói. Vì sao biết chữ, một vế |
|  | Linh | (mới) | Để tôi coi hết đã. Đọc sót một nét là sai cả đường đi. | 54/80 | VO_LIN_21 | Gieo bí mật bằng sự cẩn thận nghề |
|  | Trạm | (mới) | Đang phát lại bản ghi tối đầu. | 30/60 | VO_EMB_12 | Cho biết lời Tikko ở đâu ra |
|  | Tikko (dịch) | Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết. | Trong cái trạm vỡ kia có Con Ôm Sáng ngủ. Tàu Oru đi vòng hết. | 62/80 | VO_TIK_C18_2 -> VO_TIK_C18_4 | Cách nhìn lạ, chỉ biết chỗ có lõi và con giữ BỎ theo ede3bc7a |
|  | Tikko (dịch) | Cái lõi đó hả, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, để Tikko chỉ cho. | Người trạm đèn muốn cái sáng thì đi cửa này. Tikko vẽ rồi. | 58/80 | VO_TIK_C18_3 -> VO_TIK_C18_5 | Bỏ chuyện Tikko biết động cơ Ember BỎ theo ede3bc7a |
|  | Linh | Chữ bên cạnh ghi Scrapmaw. Nó nằm sau cửa khoang máy ở Cinder đó. | Chữ này là tên con đó. Tôi tạm dịch là Scrapmaw. | 48/80 | VO_LIN_18 -> VO_LIN_22 | Nói rõ đây là cách cô dịch |
|  | Ingrid | (mới) | Lõi ở khoang máy hả? Đúng thứ động cơ mình đang thiếu. | 54/80 | VO_ING_14 | Ingrid là người biết Ember cần lõi |
| Giao việc | Linh | Sửa giúp tôi liên lạc với cảng đi, gọi được thì mới có thêm khách chứ. | Sửa bộ đàm với cảng đi. Ngoài kia có khách mà mình gọi không được. | 66/80 | VO_LIN_16 -> VO_LIN_23 | Hết bị hiểu là gọi một cảng khác |
| Mở đủ cửa | Linh | Trạm mở đủ ba cửa rồi nha, ai nghe được thì ghé chơi! | Bến mở đủ ba cửa. Ai nghe được thì ghé. | 39/60 | VO_LIN_15 -> VO_LIN_24 | Lời radio khi làm việc, bỏ nha BỎ theo ede3bc7a |
| Cuối chương | Trạm | (mới) | Lõi đã cấp nguồn. Máy thu tầm xa đang chạy. | 43/60 | VO_EMB_13 | Vì sao giờ mới bắt được Lantern |
|  | Bram | A lô, có ai ngoài đó không? Lantern đây. Làm ơn đi, ai nghe thì trả lời với. | Lantern gọi đây. Có ai nghe hông? Làm ơn... trả lời giùm cái. | 61/80 | VO_BRA_01 -> VO_BRA_05 | Nghe như đã gọi từ lâu |
|  | Linh | Lantern ơi, trạm Ember đây! Có người, có người đây nè! Tụi tôi nghe rõ lắm! | Có! Ember đây! Tụi tôi nghe được! | 33/80 | VO_LIN_08 -> VO_LIN_25 | Gọn, bật ra |
| (im, rè) | Bram | (mới) | Nói lại lần nữa được hông? | 26/80 | VO_BRA_06 | Không dám tin |
|  | Linh | (mới) | Ember đây. Tụi tôi nghe ông. | 28/80 | VO_LIN_26 | Nói nhỏ hơn lần đầu |
|  | Bram | (mới) | Ờ. Nghe rồi. | 12/80 | VO_BRA_07 | Không tuyên bố mừng BỎ theo ede3bc7a |
|  | Bram | Ối trời, có người thiệt! Lantern ở Vành đai trong, ghi toạ độ lẹ, ui cái lưng. | Rạn vụn tôi chạy đò hoài. Ghi lẹ đi, tôi đọc đường cho mà qua. | 62/80 | VO_BRA_04 -> VO_BRA_08 | Người đưa đò gửi đường. Bỏ đau lưng BỎ theo ede3bc7a |
|  | Linh | Ý ông ấy là mừng lắm đó. Ủa khoan, trong sóng có một khe qua Rạn vụn nè! | Có đường qua Rạn vụn rồi. | 25/80 | VO_LIN_09 -> VO_LIN_27 | Không giải thích cảm xúc hộ Bram BỎ theo ede3bc7a |
| Bấm nghe: trước boss | Ingrid | Con ở lõi Cinder ấy, bứt neo của nó trước đã. Đừng có lao thẳng vào. | Tôi xem sơ đồ rồi. Nó bám bằng mấy cái neo. Bứt neo trước đã. | 61/80 | NOI_ING_03 -> NOI_ING_05 | Biết điểm yếu nhờ sơ đồ của Tikko |
| Bấm nghe: chưa có cảng | Linh | Tôi vẫn nghe thấy tiếng rè, tức là ngoài kia còn sóng đó nha. | Trong tiếng rè có một đoạn cứ lặp lại. Chưa rõ là gì. | 53/80 | NOI_LIN_01 -> NOI_LIN_05 | Có dấu hiệu thật, chưa đoán quá |
| Bấm nghe: ban ngày | Linh | Tối nay có khách thì mình bán gì ta? Kiếm được gì ngon ngon thì mang về nha. | Tối nay mình bán gì ta? Thấy gì ngon thì tha về giùm. | 53/80 | NOI_LIN_02 -> NOI_LIN_06 | Ngắn hơn, từ đệm thân mật vừa đủ |

## Cảnh không lời, đổi gì

| Cảnh | Đổi |
|---|---|
| Tối ngày 1 | Vẫn không lời. Thêm hình: con tàu nhỏ ngoài xa đổi hướng về phía đèn trạm. Trạm ghi âm tiếng Tikko |
| Bong bóng hình của Tikko | Giữ nguyên bộ hình. Tờ hình vẽ thành sơ đồ: chữ Oru, hình lõi, ký hiệu cửa, mấy cái neo quanh con vật |
| Linh đã về mà chưa bán đơn nào (bản lưu cũ) | Phát VO_TIK_C18_0, C18_1, C18_4, C18_5 rồi VO_ING_14. Không có VO_LIN_20 đến 22, VO_EMB_12 |

## Câu giữ nguyên

| Mã | Lời | Đã thu |
|---|---|---|
| VO_ING_07 | Trời ạ, bo mạch gì mà cháy quá nửa rồi. Thôi thôi, đưa hết đây. | Có |
| VO_ING_04 | Ồ, còn nguyên cơ à, bắt khéo đấy. Đừng có nướng nó thành vụn nhé. | Có |
| VO_LIN_06 | A lô, trạm Ember đây, chúng tôi còn sống, cảng đang mở. | Có |
| VO_TIK_C18_0 | Tikko biết chỗ có lõi to lắm nha, xong phiên Tikko kể cho! | Có |
| VO_TIK_C18_1 | Hàng ngon ghê! Mà Tikko không thích mắc nợ đâu, Tikko trả thêm một chuyện nha? | Có |
| VO_ING_05 | Cửa khóa nguồn. Về xưởng, tôi làm cho cái kích. | Chưa |
| NOI_ING_01 | Đứng nhìn thì xưởng nó không tự lành đâu nhé. | Chưa |
| NOI_ING_02 | Cần chế gì cứ bảo. Máy này tôi chỉnh lại rồi, chạy êm lắm. | Chưa |
| NOI_ING_04 | Có cái van tiết lưu nữa là tôi cho động cơ nổ được. | Chưa |
| NOI_LIN_03 | Sóng đẹp lắm, mở cảng đi, tôi gọi khách cho. | Chưa |
| NOI_LIN_04 | Nãy giờ tôi nín thở chờ bạn về đó. Ừ, thở được rồi. | Chưa |
| VO_EMB_03 | Oxy xuống thấp rồi, nên quay về thôi. | Có |
| VO_EMB_04 | Chú ý nhé, Oxy không còn nhiều đâu. | Có |
| VO_EMB_05 | Xem lại bình Oxy đi nhé. | Có |
| VO_EMB_06 | Oxy sắp cạn rồi đấy, về ngay đi! | Có |
| VO_EMB_07 | Gần hết Oxy rồi, quay về ngay! | Có |
| VO_ING_08 | Rồi, xong rồi đấy, cầm lấy. | Có |
| VO_ING_09 | Ra lò rồi đây, nhanh cái tay lên! | Có |
| VO_ING_10 | Này này, máy nóng quá rồi đấy! | Có |
| VO_ING_11 | Làm mát máy đi chứ, cháy bây giờ! | Có |
| VO_LIN_10 | A, có khách, có khách kìa! | Có |
| VO_LIN_11 | Ủa, thêm một tàu nữa kìa! | Có |
| VO_LIN_12 | Khách tới rồi, cười lên cái nha. | Có |
| VO_LIN_13 | Ấy, khách sắp đi mất rồi kìa! | Có |
| VO_LIN_14 | Hình như họ sốt ruột rồi đó. | Có |
| VO_TIK_05 | Ô, đúng món Tikko cần luôn nè! | Có |
| VO_TIK_06 | Hì, cái này Tikko thích nha. | Có |
| VO_TIK_07 | Đẹp quá trời, Tikko lấy, Tikko lấy! | Có |
| VO_TIK_08 | Tikko vẫn đang đợi nè. | Có |
| VO_TIK_09 | Xong chưa, xong chưa vậy? | Có |
| VO_TIK_10 | Tikko đếm tới mười đó nha! | Có |
| VO_TIK_04 | Tikko quen một người chỉ mê thứ còn thở. | Chưa |

VO_TIK_04 và VO_ING_05 có trong kho câu nhưng greybox chưa phát. VO_TIK_02 ("Trạm sáng đèn giữa bãi vỡ...") không dùng cho lần cập bến đầu vì tối đó không lời. Dòng nhật ký Sổ tay và tên chương không phải thoại, không xét.

## Câu phải thu (24 câu)

| Giọng | Số câu | Mã |
|---|---|---|
| Trạm | 6 | VO_EMB_08, VO_EMB_09, VO_EMB_10, VO_EMB_11, VO_EMB_12, VO_EMB_13 |
| Ingrid | 3 | VO_ING_12, VO_ING_13, VO_ING_14 |
| Linh | 9 | VO_LIN_19, VO_LIN_20, VO_LIN_21, VO_LIN_22, VO_LIN_23, VO_LIN_24, VO_LIN_25, VO_LIN_26, VO_LIN_27 |
| Tikko | 2 | VO_TIK_C18_4, VO_TIK_C18_5 |
| Bram | 4 | VO_BRA_05, VO_BRA_06, VO_BRA_07, VO_BRA_08 |

Giọng đã thu nhưng bản mới bỏ: VO_EMB_01, VO_EMB_02, VO_ING_01, VO_ING_06, VO_LIN_04, VO_TIK_C18_2, VO_TIK_C18_3, VO_BRA_01, VO_LIN_08, VO_BRA_04, VO_LIN_09, cộng VO_LIN_05 và VO_LIN_07 đã bỏ từ GD-166. Câu bấm nghe (NOI) chưa có giọng từ trước.

## Chỗ GDM và Lead cần để ý

| Chỗ | Việc |
|---|---|
| Tên người chơi gọi | Không câu nào gọi anh, chị, ông, bà với người chơi. "Ông" trong VO_LIN_26 là Linh gọi Bram |
| "Con Ôm Sáng" | Tên Tikko tự đặt, Scrapmaw là tên Linh dịch. Sổ tay chỉ dùng Scrapmaw |
| Nguồn neo | VO_EMB_11 chỉ nói "hỏng", không nói nguyên nhân |
