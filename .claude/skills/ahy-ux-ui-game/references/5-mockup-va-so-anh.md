# 5. Mockup và so ảnh

Dùng khi đã có kế hoạch anchor ([1-brief-va-anchor.md](1-brief-va-anchor.md)) và cần dựng màn thật ở độ trung thực cao, rồi chỉnh tới khi ngang tầm anchor. Cũng dùng để so ảnh chụp từ build Unity với anchor.

**Kết luận:** dựng màn thật ngay, không qua grey box, bằng nội dung thật; đặt mockup cạnh anchor, chọn 3 chỗ lệch lớn nhất, sửa cùng lúc, lặp tối đa 3 vòng. Người chấm phải là người chưa thấy lập luận của người dựng. Kết luận luôn nói rõ chưa kiểm gì.

## Dựng

- Mặc định một file HTML: `projects/<slug>/ux/mockup/<man>.html`. Ảnh, font của mình để cạnh file đó. Không dùng asset, logo, font, art của game anchor.
- Khung cố định 1920x1080, co theo cửa sổ bằng `transform: scale()` để mọi lần chụp cùng tỉ lệ. Kích thước chữ viết bằng px ở 1080p, đúng như số trong ANATOMY.
- Mockup HTML là tham chiếu thị giác. Bản trong game do vai unity dựng bằng UGUI hoặc UI Toolkit. Ảnh chụp từ build Unity đi qua cùng vòng so ảnh bên dưới.
- Concept art cho phong cách (khi Huy muốn xem hướng trước khi dựng): art-ux gọi subagent `art-bridge`, dùng skill `gen-anh-gpt`, kết quả vào `art/inbox/` và qua cổng duyệt. Chỉ làm sau khi wireframe đã ổn, chọn 1-2 màn nói được nhiều nhất (title, HUD, chọn phần thưởng). Concept không thay wireframe, bảng chú thích hay số nền tảng.

**Nội dung thật.** Không ô xám, không lorem ipsum, không "Player1".

| Thay vì | Dùng |
|---|---|
| "Sword of Power", "Item 1" | Tên item thật trong GDD, chọn cái dài nhất |
| 100, 1000, 50% | Số lẻ và ở độ rộng lớn nhất có thể: 1 284 760 vàng, 99:59:59 |
| Một trạng thái mặc định | Thêm trạng thái căng: máu thấp, túi đầy, không đủ tiền, chuỗi dài nhất sau dịch |
| "Inventory", "Confirm" chung chung | Từ của thế giới game, trừ chỗ liên quan an toàn (xóa save, thoát không lưu) giữ chữ thường dễ hiểu |

Tên item, số đã chốt lấy từ GDD và `so-hien-hanh.md`. Chưa có thì tự đặt và ghi nhãn **Giả định** trong ghi chú của mockup.

## Dấu hiệu UI máy làm

Đọc một lần trước khi dựng, đọc lại khi chấm. Mỗi dòng là lựa chọn hợp lệ cho một game nào đó; nó thành "dấu hiệu máy làm" khi xuất hiện mà không có lý do từ anchor, fiction hay brief. Coi bảng là mặc định cần tránh; anchor và brief thắng bảng.

| Dấu hiệu | Game đã phát hành thường làm |
|---|---|
| Nền navy hay than chì, phát sáng cyan hoặc tím, ở mọi thể loại | Bảng màu lấy từ thế giới: chất liệu, ánh sáng, bảng hiệu, đồ in |
| Card bo tròn, viền trong mờ, blur | Ngôn ngữ panel riêng: góc cắt, giấy rách, ngoặc, mờ dần, khung, hoặc không panel |
| Hộp bao quanh mọi chỉ số | Phần tử không khung, neo vào mép màn; tách nhau bằng tương phản và vị trí |
| Một sans trung tính cho tất cả | Display có cá tính, chữ thân bền, số chọn để đọc nhanh |
| Icon nét mảnh chung, emoji | Một cách dựng icon khớp thế giới; hình đặc đọc được ở cỡ nhỏ |
| Chữ tiêu đề gradient, đổ bóng mềm, bo 12-16 px, padding rộng | Bậc sáng tối cứng, viền chữ hoặc tấm đỡ khi chữ nằm trên gameplay, khoảng cách chặt và có chủ ý |
| Nút hình viên thuốc | Nút có focus rõ và glyph prompt; thường là một hàng list hay một tấm, không phải pill |
| Mọi thứ fade in 300 ms, hover phóng 1.05 | Chuyển động có vai: snap khi chọn, overshoot khi thưởng, không động khi đọc dưới áp lực |
| Không focus, không mặc định chọn gì | Mở màn là có focus, focus là trạng thái mạnh nhất trên màn |
| Không prompt input | Glyph cho xác nhận, quay lại, hành động riêng của màn, đặt đúng chỗ anchor đặt |
| Chỉ vẽ trạng thái mặc định | Vẽ trạng thái căng |
| Giữa màn HUD có phần tử thường trực | Giữ giữa màn cho game, chỉ chỉ báo thoáng qua |
| Bốn góc nặng như nhau | Xếp hạng thông tin: một cụm trội, các cụm khác lùi hoặc ẩn tới khi cần |
| HUD không bao giờ đổi | Phần tử hiện khi liên quan, lặng đi khi không (ngoài trận, đầy máu) |
| Độ hiếm trắng, xanh lá, xanh dương, tím, cam mà không có dấu thứ hai | Giữ quy ước nếu có ích, thêm hình, khung hoặc icon |
| Chỉ số thành bảng hay biểu đồ | Chỉ số gắn vào vật nó mô tả; chênh lệch đặt cạnh thứ thay đổi |
| Nhiều phần tử cùng cỡ, cùng độ đậm | Một hero, vài phần tử phụ, còn lại lùi hẳn |
| Hơn 6 cỡ chữ, hoặc các cỡ cách nhau 1-2 px | 4-6 cỡ, bước rõ |
| Màu nhấn phủ khoảng 1/5 khung | Màu nhấn hiếm theo định nghĩa |
| Đối xứng khắp nơi | Layout thường lệch về một phía |
| Bỏ tên game đi thì màn lắp được vào game khác | Ít nhất một quyết định chỉ game này làm |

Nguồn: `game-ui-tells.md` của skill `game-ux-ui-design` (SillyToolValley, MIT).

## Cảm giác và trạng thái

Số thời gian là điểm khởi đầu từ thông lệ và sách về game feel, **chưa phải luật đã đo** (nguồn: `feel-and-states.md` cùng skill). Có video anchor thì số đo từ video thắng bảng này. Chốt số cuối trong engine.

| Sự kiện | Bắt đầu ở | Dáng |
|---|---|---|
| Phản hồi mọi input | Dưới 100 ms; 50 ms cảm như tức thì | Đổi trạng thái ngay, trang trí sau |
| Focus chuyển giữa các mục | 60-120 ms | Ease-out, không chặn input tiếp theo |
| Nhấn nút | 60-100 ms xuống, nhả nhanh | Co hoặc lệch nhẹ; âm thanh ở lúc nhấn xuống |
| Mở panel, submenu | 150-250 ms | Ease-out; dùng được trước khi animation xong |
| Chuyển cả màn | 200-400 ms | Bỏ qua được từ lần thứ hai |
| Nhịp thưởng, lên cấp | 600-1200 ms | Chuẩn bị, vượt, lắng; xác nhận để bỏ qua |
| Số đếm lên | 400-800 ms | Ease-out; xác nhận nhảy tới số cuối |
| Toast, thông báo | Khoảng 2000 ms | Chồng tối đa 3; gộp sự kiện giống nhau đến trong 500 ms |
| Giữ để xác nhận hành động phá hủy | 600-1000 ms | Có thanh tiến độ; nhả là hủy |
| Chớp trúng đòn trên HUD | 80-120 ms | Bật cứng, tắt mềm |
| HUD hiện ra trong trận | 0 ms | Thông tin dưới áp lực không animate vào |
| HUD mờ khi rảnh | Sau khoảng 10 s | Mờ chậm; hiện lại tức thì khi có sự kiện liên quan |

Luật kèm: ease-out để tới, overshoot để ăn mừng, ease-in chỉ cho chuẩn bị hoặc rời đi. Chuyển động UI thường ngày dưới 300 ms. Hỏi mọi animation: người chơi thấy nó bao nhiêu lần một giờ? Trăm lần thì gần như không animate; một lần một phiên thì được một giây. Có tùy chọn giảm chuyển động, và không gì cần chuyển động mới hiểu được.

**Trạng thái phải vẽ trước khi gọi là xong.** Trạng thái mặc định là trạng thái ít thông tin nhất.

| Loại màn | Trạng thái làm vỡ layout |
|---|---|
| Mọi màn | Focus, nhấn, disabled, đang tải, rỗng, lỗi, chuỗi dài nhất sau dịch |
| List và grid | 0 mục, 1 mục, đủ một trang, hơn một trang, đánh dấu mới, khóa |
| Shop và nâng cấp | Không đủ tiền, đã có, cấp tối đa, hết hàng, giá 7 chữ số |
| HUD | Đầy, nguy kịch, bằng 0, buff và debuff cùng lúc, có boss, đổi mục tiêu, nhiều thông báo cùng lúc |
| Kết quả | Thắng, thua, hòa, kỷ lục mới, không nhận gì, lên cấp giữa lúc đếm |
| Hội thoại | Dòng 2 hàng và dài nhất, có lựa chọn, đổi người nói, tự chạy |

**HUD.** Mỗi phần tử có lý do để ở trên màn lúc này: ghi khi nào hiện, khi nào lặng, khi nào ẩn. Đặt ngân sách thị giác lấy từ anchor (HUD được phủ bao nhiêu % khung ở trạng thái bận nhất) và đo mockup theo ngân sách đó. Không để màu là thứ duy nhất phân biệt điều quan trọng.

**Bẫy khi vào Unity.** Animation UI chạy theo thời gian không scale (`Time.unscaledDeltaTime`, hoặc tween đặt chế độ unscaled) để menu pause vẫn động khi game dừng. Không nướng số sống vào ảnh, giữ chữ là chữ. Một chính sách scale từ một độ phân giải tham chiếu. Cập nhật chữ HUD khi giá trị đổi, không mỗi frame.

Focus, điều hướng, prompt theo thiết bị cuối và safe area: [6-so-nen-tang-pc.md](6-so-nen-tang-pc.md).

## So ảnh theo vòng

Mỗi vòng:

1. **Chụp.** Mở mockup trong Browser pane. Đặt viewport bằng `resize_window` với `width: 1920, height: 1080`, chụp; rồi `width: 1280, height: 720`, chụp. Xong đặt lại `preset: desktop`. File HTML mở thẳng bằng `file:///`; cần dev server thì cổng riêng, tránh 5173, 8080, 8765, dừng theo PID và kiểm cổng trống. Ảnh build Unity thì chụp ở cùng hai độ phân giải.
2. **Đặt cạnh nhau.** Anchor bên trái, mockup bên phải, cùng chiều cao. Xem thêm một lần nheo mắt (làm mờ hoặc thu nhỏ cả hai) để so thứ tự đọc.
3. **Soi theo lăng kính.**

| # | Lăng kính | Câu hỏi |
|---|---|---|
| 1 | Khối | Tỉ lệ vùng và vùng trống có gần ANATOMY không |
| 2 | Thứ tự đọc | Nheo mắt, thứ thấy đầu tiên có giống anchor không |
| 3 | Chữ | Số cỡ, bước cỡ, độ đậm, số tabular |
| 4 | Màu | % màu nhấn, màu nghĩa có dấu thứ hai không |
| 5 | Hình và chất liệu | Bo góc, nét, cạnh panel có ra từ fiction không |
| 6 | Trạng thái | Đã vẽ trạng thái căng chưa, trạng thái nào đổi thuộc tính gì |
| 7 | Input | Focus mặc định, prompt, đường focus |
| 8 | Dấu hiệu máy làm | Dòng nào trong bảng ở trên đang xuất hiện mà không có lý do |
| 9 | Bản sắc | Mockup có bị nhầm là màn của game anchor không. Bị nhầm là trượt |

Lăng kính 8 và 9 lấy từ nguồn; 1-7 là cách studio chia lại phần đọc ANATOMY.

4. **Chọn 3 chỗ lệch lớn nhất, sửa cùng lúc**, rồi sang vòng sau. Không sửa lẻ từng chỗ nhỏ.
5. **Ghi vòng** ở `projects/<slug>/ux/review/<man>-vong-<n>.md`: hai ảnh, 3 chỗ lệch đã chọn, đã sửa gì, còn lệch gì.

Luật vòng:
- Chấm ở cỡ và khoảng cách màn sẽ ship: PC ngồi bàn khoảng 60 cm ở 1920x1080; 1280x720 để thấy chữ nhỏ còn đọc được không.
- **Tối đa 3 vòng.** Qua 3 vòng vẫn dưới anchor thì anchor hoặc kế hoạch sai. Quay lại file 1, không đánh bóng tiếp.
- Thu hẹp khoảng cách nghĩa là ngang **độ hoàn thiện và độ rõ** của anchor, không phải giống vẻ ngoài.

**Người chấm mới.** Người dựng luôn chấm mình dễ dãi. Vòng cuối giao cho vai qa, hoặc một subagent chưa thấy lập luận. Đưa họ hai ảnh, brief 5 dòng và bảng lăng kính; không đưa ANATOMY hay lý do thiết kế. Kết luận ĐẠT hoặc TRẢ LẠI là của qa.

## Kết luận và báo

Mẫu báo cho mỗi màn:

```
Màn: <man>, vòng <n>/3, anchor: <game, màn>
Kết luận: ngang anchor ở <...>; còn dưới anchor ở <...>
Đã kiểm: so ảnh 1920x1080 và 1280x720; người chấm <qa / subagent / chính mình>
Chưa kiểm: <ví dụ: chơi thật bằng tay cầm, chuỗi sau dịch, build Unity, Steam Deck, TV>
```

- Mọi số trong báo cáo gắn nhãn **Đã đo / Có nguồn / Suy ra / Giả định / Chưa biết**.
- Không có ảnh anchor để so, hoặc chưa chụp được mockup hay build, thì kết luận là **CHƯA ĐÁNH GIÁ**, không phải ĐẠT.
- Người chấm là chính người dựng thì ghi rõ, và không gọi là ĐẠT.
- Phong cách mới vẫn là đề xuất tới khi Huy duyệt trang so sánh (anchor, kế hoạch, mockup đặt cạnh nhau). Duyệt xong mới cập nhật `ux/anchor/STYLE.md` và chuyển cho vai unity.
- Kiểm sàn kỹ thuật (cỡ chữ tối thiểu, tương phản, safe area, cỡ vùng bấm) theo [6-so-nen-tang-pc.md](6-so-nen-tang-pc.md) và [8-accessibility.md](8-accessibility.md). Qua sàn nghĩa là không có gì hỏng, không có nghĩa là màn đẹp. Review cả bộ màn: [9-review.md](9-review.md).
