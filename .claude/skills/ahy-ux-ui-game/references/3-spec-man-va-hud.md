# 3. Spec màn và spec HUD

Dùng khi: luồng đã duyệt, cần viết spec UX cho một màn (menu, pause, settings, inventory, modal) hoặc cho HUD. Khuôn: `../templates/spec-man.md` và `../templates/hud.md`.

Ranh giới: thứ hiện ra lúc người chơi đang trực tiếp điều khiển nhân vật hay quân cờ là HUD. Thứ người chơi mở ra và điều hướng trong đó là màn. Pause đè lên gameplay vẫn là màn, ghi quan hệ overlay ở mục vị trí.

## Đọc trước khi viết

Đọc hết rồi mới hỏi. Tóm lại trong 5 dòng cho người đọc spec trước khi viết mục đầu.

| Đọc | Ở đâu | Lấy gì |
|---|---|---|
| GDD | `projects/<slug>/gdd/` | Mục UI của từng hệ thống, tên field và event |
| Số đã chốt | `projects/<slug>/so-hien-hanh.md` | Ngưỡng, số slot, số phần tử, mọi tham số nhìn thấy |
| Luồng | `projects/<slug>/ux/luong.md` | Mã màn, lối vào, lối ra, back |
| Spec liên quan | `projects/<slug>/ux/spec/` | Màn cha, màn anh em, component đã đặt tên |
| Art bible | `projects/<slug>/art/` | Hướng nhìn của UI |
| Input, accessibility | `7-input-va-rebind.md`, `8-accessibility.md` | Thiết bị hỗ trợ, mức accessibility đã chốt |

Spec ghi ở `projects/<slug>/ux/spec/<man>.md`, HUD ở `projects/<slug>/ux/spec/hud.md`. File đã có thì chỉ điền mục còn trống, không ghi đè mục đã viết.

## Hỏi gì trước

Hỏi tối đa một câu mỗi lượt, kèm phương án nghiêng về. Chỉ hỏi khi câu trả lời đổi cách làm; còn lại tự quyết và ghi "Giả định".

- Người chơi tới màn này muốn làm gì? Điền câu "Người chơi mở màn này để ___".
- Tới chủ động hay bị game đẩy vào? Đang bình tĩnh hay căng (vừa chết, đang giữa trận)?
- Có dữ liệu nào có thể rỗng, đang tải, hay lỗi?
- Màn này có ghi gì vào save, economy, tiến trình không? Có thì đó là mục cần unity soi kỹ.

## Viết từng mục một

Mỗi mục đi một vòng: nêu mục cần gì và ràng buộc đã đọc được, hỏi nếu thiếu, đưa 2-3 phương án khi có lựa chọn thiết kế, viết nháp, chờ duyệt, rồi mới ghi vào file. Không ghi cả file một lượt rồi mới cho xem.

Thứ tự: mục đích trước, bố cục sau. Bố cục làm trước mục đích thì mọi thứ trên màn đều có vẻ cần.

## Mục của spec màn

| # | Mục | Cần gì | Gọn | Đầy đủ |
|---|---|---|---|---|
| 1 | Mục đích | Một câu nhu cầu người chơi, điều gì hỏng nếu màn khó dùng | Có | Có |
| 2 | Bối cảnh khi tới | Giai đoạn journey, vừa làm gì, trạng thái cảm xúc | Một dòng | Đoạn ngắn |
| 3 | Vị trí, lối vào, lối ra | Đường dẫn từ gốc, bảng lối vào, bảng lối ra, lối ra một chiều | Bảng | Bảng và đoạn mô tả luồng |
| 4 | Bố cục | Thứ bậc thông tin, vùng, component, wireframe, focus khi mở | Wireframe mô tả và bảng component | Thêm lý do từng vùng, 2-3 phương án đã loại |
| 5 | Trạng thái | Mặc định, empty, đang tải, lỗi, khóa, lần đầu | Bảng | Bảng và microcopy từng trạng thái |
| 6 | Tương tác | Mỗi hành động: chuột, bàn phím, tay cầm, phản hồi, kết quả | Gạch đầu dòng | Bảng input parity đủ thiết bị |
| 7 | Dữ liệu và event | Dữ liệu đọc từ đâu, event bắn ra | Bảng | Bảng và cột "UI đề xuất, GDD chưa có" |
| 8 | Chuyển cảnh | Vào, ra, đổi trạng thái, bản giảm chuyển động | Một dòng | Bảng có thời lượng |
| 9 | Accessibility, localization | Contrast, không dùng màu đơn độc, chữ dài nhất, giãn chữ | Gạch đầu dòng | Bảng từng chữ |
| 10 | Tiêu chí nghiệm thu | Ít nhất 5 tiêu chí qa kiểm được không cần đọc file khác | Có | Có, mỗi nhánh trạng thái một tiêu chí |
| 11 | Câu hỏi mở | Câu hỏi, ai trả lời | Có | Có |

### Chọn độ sâu

| Mức | Khi nào | Bằng gì |
|---|---|---|
| Gọn | Prototype, màn đơn giản (credits, xác nhận), nhịp Nhanh | Wireframe mô tả bằng chữ hoặc ASCII, gạch đầu dòng tương tác, bảng trạng thái |
| Đầy đủ | Màn có dữ liệu động, ghi save hay economy, màn vào bản Unity, nhịp Chất lượng | Thêm đoạn mô tả luồng, trạng thái kèm microcopy, edge case, input parity đầy đủ |

Không rõ thì chọn Gọn cho prototype, Đầy đủ cho màn sắp sang Unity.

### Mấy luật cho từng mục

- **Mã phần tử bất biến.** Mỗi phần tử trên màn một mã: chữ vùng viết hoa, số, biến thể chữ thường (`A1`, `B3`, `B3a`). Bỏ phần tử thì nghỉ mã, không dùng lại. Wireframe, bảng component, bảng tương tác, tiêu chí nghiệm thu đều gọi theo mã. Wireframe vẽ thế nào xem `4-wireframe.md`.
- **Trạng thái là bắt buộc.** Thiếu empty state, đang tải, lỗi là lỗi hay gặp nhất của spec. Mỗi trạng thái ghi: chữ hiện ra, dấu hiệu nhìn thấy (icon, hình, chữ, không chỉ màu), đường thoát.
- **Input parity.** Mọi hành động chuột làm được thì bàn phím và tay cầm cũng làm được. Ghi focus khi mở màn, thứ tự focus, focus bị giữ trong modal. Chi tiết `7-input-va-rebind.md`.
- **Tiêu chí nghiệm thu dạng Given-When-Then**, mỗi tiêu chí trả lời được có hoặc không. Hành vi rẽ theo trạng thái thì viết đủ từng nhánh. Tối thiểu: một tiêu chí thời gian mở màn, một điều hướng, một empty state hoặc lỗi, một accessibility, một cho mục đích chính.
- **Số phải có nguồn.** Ngưỡng, thời lượng, số phần tử: trích `so-hien-hanh.md` hoặc dòng GDD, không thì ghi "Giả định, cần Huy chốt". Tham số nhìn thấy và luật lõi do Huy chốt bằng lời.

## Spec HUD

HUD gom yêu cầu của mọi hệ thống, nên làm theo thứ tự khác spec màn: triết lý, kiểm kê, rồi mới đến vùng.

### 1. Triết lý HUD

Một câu về quan hệ của game với thông tin trên màn, chọn mặc định khi lưỡng lự (ẩn, hiện, hay theo ngữ cảnh), và một luật cần thiết: "Một phần tử HUD được giữ khi ___". Luật này là quyền phủ quyết khi có hệ thống xin thêm phần tử.

### 2. Kiểm kê thông tin

Quét mục UI của mọi GDD. Đếm số GDD hệ thống trước (mẫu số N) rồi so với số GDD có mục UI. GDD không có mục UI chưa chắc là không cần UI; liệt kê ra và hỏi designer.

Xếp mỗi thông tin vào một nhóm:

| Nhóm | Nghĩa |
|---|---|
| Luôn hiện | Cần cho quyết định lõi ở mọi lúc |
| Theo ngữ cảnh | Hiện khi liên quan (đang giao tranh, đứng gần vật tương tác được) |
| Khi gọi | Người chơi giữ hoặc bấm phím mới thấy |
| Ẩn | Truyền qua thế giới game, âm thanh, animation |

Danh sách "Luôn hiện" dài mà triết lý nói "gần như không HUD" thì nêu mâu thuẫn ra, không lặng lẽ chọn một bên.

### 3. Mức ưu tiên

Mỗi phần tử một mức: Giữ chắc, Nên giữ, Có thể ẩn, Luôn ẩn khi hết hiệu lực. Kèm lý do và kênh thay thế khi bị ẩn (âm thanh, tín hiệu trong thế giới, hay không có). Đây là thứ tự bỏ phần tử khi vượt ngân sách.

### 4. Vùng màn

- Vẽ trên khung 16:9 tham chiếu, rồi ghi phần tử neo theo mép nào khi màn rộng hơn (21:9, 32:9) hay cao hơn (16:10, Steam Deck). Luật neo và safe area xem `6-so-nen-tang-pc.md`.
- Khoảng 40% giữa màn theo cả hai chiều để trống, chỉ cho tâm ngắm, prompt tương tác, hit marker, và phải nhỏ, rõ, ngắn.
- Mỗi vùng ghi số phần tử tối đa cùng lúc.

### 5. Khi nào hiện, khi nào ẩn

Bảng ngữ cảnh tối thiểu: khám phá hay nhịp thường, hành động chính (giao tranh, giải đố có giờ), hội thoại hoặc cutscene, menu hoặc pause mở, chết hoặc thua, loading, tutorial. Mỗi dòng: phần tử hiện, ẩn, đổi dạng, và cách chuyển vào (mờ dần bao lâu, hay bật ngay). Vào giao tranh thường bật ngay; ra giao tranh mới mờ dần.

Thông báo tạm (nhặt đồ, mục tiêu mới, thành tựu) mỗi loại một dòng: vị trí, thời lượng, tối đa cùng lúc, mức ưu tiên, cách xếp hàng. Phải trả lời: hai cái tới cùng lúc thì sao, cái nào bị giữ lại khi đang giao tranh, cái nào gộp, cái nào không bao giờ xếp hàng (cảnh báo nguy hiểm).

### 6. Ngân sách chiếm màn

Là giới hạn cứng, không phải gợi ý. Thêm phần tử mới thì người đề xuất phải nói: dòng ngân sách nào bị ảnh hưởng, tổng mới, phần tử nào bị thu nhỏ hay chuyển sang theo ngữ cảnh.

| Dòng ngân sách | Số khởi điểm | Nhãn | Đo bằng |
|---|---|---|---|
| Phần tử HUD hiện cùng lúc | 8 | Giả định, lấy từ khuôn nguồn | Đếm trên ảnh chụp ở từng ngữ cảnh |
| Diện tích HUD khi nhịp thường | 12% màn | Giả định | Diện tích phần tử chia diện tích màn |
| Diện tích HUD khi hành động chính | 22% màn | Giả định | Như trên |
| Diện tích trong vùng giữa 40% | 5% | Giả định | Như trên |

Số chốt cho game đi vào `so-hien-hanh.md`. Đo trên ảnh chụp ở độ phân giải tham chiếu rồi đổi nhãn sang Đã đo.

## Bàn giao cho unity

Spec chỉ bàn giao khi Huy đã duyệt phần cần duyệt và đã bỏ chữ "Đề xuất" ở đầu file. Spec đang là đề xuất thì không lan sang Unity.

| Phần | Nội dung | Luật |
|---|---|---|
| Data binding | Mỗi phần tử: field hiển thị, event làm nó cập nhật, định dạng, giá trị khi thiếu dữ liệu | Field và event tách cột. Tên phải chép được từ GDD; tên UI tự đặt để ở cột "UI đề xuất, GDD chưa có" và báo designer |
| Event bắn ra | Hành động người chơi, event, payload, hệ thống nhận | UI không ghi thẳng vào state; mọi thay đổi đi qua event. Hành động ghi save hay economy đánh dấu riêng |
| Asset list | Mỗi mã phần tử: icon, khung, font, âm thanh, animation cần có | Asset do art-ux làm hoặc đặt qua quy trình art |
| Tuning knobs | Tham số chỉnh được (thời lượng, độ mờ, cỡ HUD) kèm khoảng | Người chơi chỉnh được thì ghi cả mặc định |
| Tiêu chí nghiệm thu | Từ mục 10 spec màn hoặc mục nghiệm thu HUD | qa chấm ĐẠT hay TRẢ LẠI theo đúng danh sách này |

Kiến trúc Unity (Canvas hay UI Toolkit, cách nối event) do unity quyết; spec chỉ nói UI cần gì, không nói dữ liệu tới bằng cách nào.

## Kiểm chéo trước khi nộp

| Kiểm | Đạt khi |
|---|---|
| Phủ GDD | Mọi yêu cầu UI trong GDD nói tới màn này đều có phần tử, ghi N/M |
| Khớp luồng | Lối vào, lối ra, back trùng `luong.md` |
| Empty state | Mọi phần tử có dữ liệu đều có empty state |
| Input | Bảng tương tác đủ chuột, bàn phím, tay cầm |
| Accessibility | Đáp ứng mức đã chốt ở `8-accessibility.md` |
| Không tự mâu thuẫn | Cùng một mã phần tử thì vị trí, hành vi giống nhau ở wireframe, bảng và tiêu chí |

Sau đó soát theo `9-review.md`.

## Vai

| Vai | Làm |
|---|---|
| art-ux | Viết luồng, spec, wireframe, mockup |
| designer | Cấp luật, GDD, tên field và event; trả lời câu hỏi mở về luật |
| unity | Nhận bàn giao, quyết kiến trúc, báo field hay event còn thiếu |
| qa | Chấm theo tiêu chí nghiệm thu ở viewport mục tiêu |
