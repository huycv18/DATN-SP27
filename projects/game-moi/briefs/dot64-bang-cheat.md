# Đợt 64: bảng cheat để thử game (GD-159)

Slug: `game-moi`. Giao: Tech Lead chọn một Dev. Ưu tiên trước việc đổi áo Cài đặt và Tạm dừng, vào bản 141.

Lead 2026-12-29: "Thêm cheat panels để cheat qua tiến trình hay nhiệm vụ, vũ khí, tayly,...."

## Mục tiêu

Lead đang chơi trên điện thoại, muốn nhảy thẳng tới chỗ cần xem mà không phải chơi lại từ đầu. Bảng phải bấm được bằng ngón tay, không cần bàn phím.

## Bật và mở

- Cài đặt, trang Hỗ trợ, mục **Bảng cheat**: Tắt, Bật. Mặc định Tắt, nhớ trên máy.
- Bật rồi thì có nút nhỏ "Cheat" trên màn, cạnh nút Tạm dừng, ở cả trong trạm, lúc bay và ở Cảng. Máy tính thêm phím F7.
- Mở bảng thì game tạm dừng. Đóng là chơi tiếp.
- Bảng F8 của Dev giữ nguyên, không gộp.

## Ván thật không bị hỏng

- Lần đầu bấm một cheat trong ván: chép ván đang chơi ra chỗ riêng, rồi cheat trên bản đang chạy. Hiện chữ nhỏ "Ván cheat" ở góc.
- Nút **Về ván thật** trả lại đúng ván trước khi cheat. Hỏi một câu trước khi làm.
- Ván thật đã chép thì không bị ghi đè cho tới khi Lead bấm Về ván thật hoặc Giữ ván cheat.

## Nội dung

| Thẻ | Nút |
|---|---|
| **Tiến trình** | Xong nhiệm vụ hiện tại. Nhảy tới mốc: Tỉnh dậy, Vào Cinder lần đầu, Cứu Ingrid xong, Xưởng xong, Cứu Linh xong, Cảng xong, Xong đơn đầu, Ngay trước Scrapmaw, Hạ Scrapmaw xong, Hết chương. Sang pha kế, sang ngày kế |
| **Đồ và Tally** | Tally +100, +1.000, +10.000, về 0. Đầy mọi vật liệu thô, đầy mọi đồ tinh chế, chọn một món và số lượng. Mở hết bản vẽ. Hạng cảng 1 tới 5 |
| **Vũ khí** | Có hết vũ khí và công cụ. Từng món: chưa có, bậc 1, bậc 2. Oxy, Cargo, Dash, Suit: từng bậc. Đầy đạn, đầy bình Oxy |
| **Lúc bay** | Không mất Oxy, không hết đạn, Cargo không giới hạn, một phát là hạ, bay nhanh gấp đôi. Đầy Oxy ngay. Tới ngay: cửa Ember, cửa Cinder, Recall Beacon gần nhất, phòng Scrapmaw. Mở hết bản đồ. Gọi một con: Driftmoth, Skitter Ray, Sting Krill, Arc Eel |
| **Trận và Cảng** | Scrapmaw: sang giai đoạn lõi, hạ luôn, đánh lại. Cảng: mở phiên ngay, gọi tàu tới, cộng 60 giây |

## Luật làm

1. Nhảy mốc phải ra một trạng thái chơi tiếp được: phòng, mốc, bản vẽ, đồ tối thiểu, loadout khớp nhau như người chơi thật vừa tới đó. Dùng lại hàm của `src/game/index.mjs` và bản lưu mẫu của `tools/choi-chuong.mjs`, không tự gán từng cờ rải rác.
2. Nút không dùng được ở chỗ đang đứng thì mờ và ghi lý do ngắn, ví dụ "Chỉ dùng khi đang bay".
3. Cheat không sửa file số, chỉ đổi ván đang chạy. Tắt Bảng cheat thì mọi công tắc lúc bay về bình thường.
4. Ván có cheat thì không gộp vào số đo người chơi.
5. Giao diện: khung của Kho trên điện thoại, năm thẻ ở dưới, nút 48 px trở lên, vừa 962 x 325 và 844 x 390. Máy tính dùng khung màn đầy sẵn có.
6. Chữ tiếng Việt, tên món theo bảng tên trong game.

## Kiểm

- Từ mỗi mốc nhảy tới, công cụ chơi tự động đi tiếp được tới mốc kế, không kẹt.
- Bật cheat, đổi lung tung, bấm Về ván thật: ván y như trước, so từng trường.
- Tắt Bảng cheat thì không còn nút, không còn phím F7, không tốn gì thêm.
- Ảnh năm thẻ ở 962 x 325 gửi GDM.

Không kịp hết thì làm trước Tiến trình, Đồ và Tally, Vũ khí cùng phần giữ ván thật. Hai thẻ còn lại sang bản sau.
