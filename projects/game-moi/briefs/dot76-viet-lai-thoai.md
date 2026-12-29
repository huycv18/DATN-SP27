# Đợt 76: viết lại lời thoại chương 1 (GD-175)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead xem nhận xét của GPT và ý của GDM rồi chốt: "Viết lại đi".

Nhận xét nguyên văn: `ban-giao/thoai/gpt-nhan-xet-2026-12-29.md`, số câu theo danh sách 30 câu trong đó. Là góp ý, không phải bản chép: câu nào hay hơn thì tự viết.

## Hướng đã chốt

| Chỗ | Làm |
|---|---|
| Tỉnh dậy | Trạm chào bằng thủ tục bình thản, gọi tàu mẹ Cradle, "Không có tín hiệu", để im một nhịp, rồi mới báo neo. Không đọc danh sách hỏng hóc |
| Tối ngày 1 | Giữ không lời. Thêm: người chơi thấy con tàu nhỏ ngoài xa đổi hướng về phía đèn trạm. Trạm ghi âm lại lời Tikko |
| Ingrid tỉnh | Người được cứu nói để cảm ơn sau, không ngược vai. Ví dụ hướng: "Chuyện cảm ơn để sau. Cho tôi mượn cái cờ lê." Danh sách vật liệu chuyển sang bảng nhiệm vụ, lời cô là con mắt nhà nghề |
| Linh tỉnh, đọc hình | Cô thấy hình vẽ mà quên điều đang nói. Trạm phát lại bản ghi, cô dịch. Sơ đồ có chữ Oru, hình lõi, ký hiệu cửa |
| Ai biết gì | Tikko chỉ biết chỗ có lõi và con vật giữ nó. **Ingrid** là người nói động cơ Ember cần lõi đó. Linh biết chữ Oru vì từng ở phái bộ, nói gọn trong một vế câu |
| Bí mật của Linh | Gieo ở lúc cô đọc hình: ý "đọc sót một nét là sai cả đường đi". Không ngập ngừng lộ liễu, không nhắc hồ sơ |
| Trước boss | Ingrid biết phải bứt neo vì nhìn sơ đồ của Tikko |
| Cảnh cuối chương | Bram gọi, Linh đáp, im lặng, Bram hỏi lại, Linh nói nhỏ hơn, Bram "Ờ. Nghe rồi." Bram là người đưa đò nên gửi luôn đường đi qua Rạn vụn. Bỏ chuyện đau lưng ở đây |
| Vì sao giờ mới bắt được Lantern | Máy thu tầm xa cần nguồn của lõi, một vế câu là đủ |
| Giọng | Linh bớt "nha", sắc và biết lựa lời lúc làm việc, buông từ đệm khi thân. Bram xuề xòa miền Tây, hay vòng chuyện, miệng than mà tay vẫn giúp. Ingrid Bắc, gọn. Tikko nói bằng cách nhìn lạ, không thạo như người bản xứ |

## Không theo GPT

- Ingrid không nói thẳng tình cảm, nên không dùng "Tôi nợ anh một lời cảm ơn".
- Người chơi chọn được nhiều nhân vật: không gọi anh, chị, ông, bà. Gọi "bạn" hoặc tránh.
- Hai bên đã gặp nhau từ trước vụ nổ, không phải lần đầu tiếp xúc.

## Ràng buộc

- Hộp thoại 80 ký tự, bong bóng và radio 60. Đọc thành tiếng phải trơn, bớt dấu phẩy. Không chữ số, tên phím, tên nút.
- Mã câu cũ mà lời đổi thì đặt mã mới, để không phát nhầm giọng cũ. Bản lưu cũ ở mọi nhánh vẫn chạy.
- Câu nào giữ được giọng đã thu thì giữ. Liệt kê câu phải thu lại.
- Chạy `vietnamese-hmr` soi trước khi gửi.

## Xong khi

1. gd-story gửi GDM **bảng một trang**: câu cũ, câu mới, một dòng lý do. Cả câu bấm nghe trong trạm và bong bóng Tikko.
2. **Lead đọc và gật**, rồi mới sửa `cot-truyen.md`, `strings.tsv`, `thoai.mjs`, thu giọng.
3. Không giữ bản 146. Thoại mới vào bản kế.
