# 9. Chấm spec, wireframe, mockup UX/UI

Dùng khi: cần kết luận một spec màn, một bộ wireframe, một mockup HTML hay một màn trên build đã sẵn sàng bàn giao cho unity chưa. Chấm cho một task thì dòng đầu báo cáo theo mẫu studio.

Kết luận trước: người chấm không phải người làm (qa, hoặc một subagent mới không dính ngữ cảnh lúc làm). Chấm đủ 9 chiều ở mục 2, soi mắt ở viewport mục tiêu, rồi ra một trong bốn kết luận ở mục 6. Chiều nào không có tiêu chí để so thì là CHƯA ĐÁNH GIÁ, không bao giờ là ĐẠT.

## 1. Đọc gì trước

Đọc theo thứ tự, ghi lại file nào có, file nào thiếu. Thiếu file nào thì chiều phụ thuộc vào nó là CHƯA ĐÁNH GIÁ.

| # | Đọc | Để chấm chiều |
|---|---|---|
| 1 | Brief task `T-###` và tiêu chí hoàn thành | Tất cả |
| 2 | GDD, phần luật và phần UI của tính năng | Khớp GDD |
| 3 | `projects/<slug>/so-hien-hanh.md`: số đã chốt, mức accessibility, viewport mục tiêu, input hỗ trợ | Khớp số, accessibility, input |
| 4 | Brief và anchor (`1-brief-va-anchor.md`) | Dấu hiệu UI máy làm, nội dung thật |
| 5 | Luồng màn (`2-luong-man-hinh.md`) | Luồng và back |
| 6 | Spec màn (`3-spec-man-va-hud.md`) | Trạng thái, bàn giao |
| 7 | Wireframe, mockup cần chấm (`4-wireframe.md`, `5-mockup-va-so-anh.md`) | Mọi chiều trên hình |

Số chỉ đọc ở `so-hien-hanh.md`. Đề xuất trong `de-xuat/` chưa chốt thì không dùng làm tiêu chí. Spec ghi số khác `so-hien-hanh.md` là lỗi của spec.

## 2. Chín chiều chấm

| Chiều | Kiểm gì | Không có tiêu chí khi |
|---|---|---|
| 1. Đủ trạng thái | Mặc định, focus, đang tải, rỗng, lỗi, bị khóa, không đủ tiền, đầy, tên dài nhất, có cái mới. Trạng thái có timer ghi rõ thời lượng | Không bao giờ, luôn chấm được |
| 2. Luồng và back | Mọi lối vào, lối ra có trong sơ đồ; back và Esc về đúng nơi; không ngõ cụt; hành động không đảo ngược được có xác nhận | Chưa có sơ đồ luồng |
| 3. Input | Đi hết màn được chỉ bằng tay cầm, chỉ bằng bàn phím, chỉ bằng chuột; có focus mặc định; thứ tự focus ghi rõ; không thao tác nào cần độ chính xác của chuột khi dùng tay cầm; prompt đổi theo thiết bị đang dùng (`7-input-va-rebind.md`) | `so-hien-hanh.md` chưa ghi input hỗ trợ |
| 4. Số sàn | Cỡ chữ, tương phản, safe area, ultrawide, Steam Deck nếu trong phạm vi (`6-so-nen-tang-pc.md`, `8-accessibility.md` mục 3) | Viewport mục tiêu chưa chốt |
| 5. Accessibility | Đúng mức đã chốt: đủ mục của mức, bảng tín hiệu màu, bảng âm thanh (`8-accessibility.md`) | Mức chưa chốt trong `so-hien-hanh.md` |
| 6. Khớp GDD và số hiện hành | Mỗi yêu cầu UI trong GDD có trong spec; không phần tử nào hiển thị hay đổi trạng thái game mà GDD không nói; số trên màn khớp `so-hien-hanh.md` | Không có GDD cho tính năng này |
| 7. Nội dung thật | Tên, số, chuỗi lấy từ game; số lẻ và dài thật; chuỗi tiếng Việt dài nhất vẫn vừa (tiếng Việt dài hơn tiếng Anh 25-30%) | Game chưa có nội dung, ghi rõ |
| 8. Bàn giao cho unity | Bảng phần tử có nguồn dữ liệu và người sở hữu (UI không giữ trạng thái game); sự kiện mỗi thao tác; anchor và cách co giãn; tên asset; ít nhất 5 tiêu chí nghiệm thu kiểm được mà không cần đọc tài liệu khác | Không bao giờ, luôn chấm được |
| 9. Dấu hiệu UI máy làm | Đối chiếu bảng mục 4 | Chưa có anchor thì chỉ chấm phần "thiếu chất game", phần "giống web" vẫn chấm |

## 3. Heuristics UX cho game

Dùng làm câu hỏi khi chấm, không chép tên phương pháp vào báo cáo. Báo cáo viết quyết định và lý do bằng lời thường.

| Heuristic | Câu hỏi khi chấm | Dấu hiệu lỗi |
|---|---|---|
| Phản hồi | Mọi thao tác và mọi đổi trạng thái có phản hồi nhìn thấy (và nghe thấy nếu có) không? | Bấm xong không có gì thay đổi; cooldown hết mà không báo |
| Thứ bậc thông tin | Squint màn hình: thứ quan trọng nhất có nổi nhất không? | Bốn góc nặng như nhau; hơn 6 cỡ chữ; accent phủ nhiều mảng |
| Hình nói chức năng | Vật tương tác, kẻ địch, vật nhặt có nhận ra bằng hình và màu trước khi đọc chữ không? | Phải đọc nhãn mới biết bấm được |
| Nhất quán | Glyph, icon, hành vi back, thuật ngữ có giống nhau ở mọi màn và theo quy ước thể loại không? | Back ở màn này đóng popup, ở màn kia thoát game |
| Giảm tải và tránh lỗi | Có xác nhận cho hành động mất dữ liệu không? Prompt có sẵn trên màn hay bắt nhớ? Lỗi có nói "sai gì, làm gì" không? | "Lỗi 0x12"; combo phải nhớ |
| Loại HUD | Mỗi phần tử HUD là trong thế giới game, chỉ trong fiction, nằm trong không gian 3D, hay overlay 2D; chọn vì sao? | Overlay đè giữa màn chơi mà không có luật ẩn |
| Đọc được khi hỗn loạn | Lúc nhiều hiệu ứng nhất, người chơi còn thấy nhân vật mình, mối nguy, hướng bị đánh, vật nhặt không? | Rung màn và flash cùng lúc che mất tín hiệu nguy |
| Cảm giác tay | Phản hồi có tăng theo tầm quan trọng và có trần không? | Mọi thao tác nhỏ đều nổ hiệu ứng |
| Lần đầu và lần thứ trăm | Người mới được dạy từng thứ một, bằng cách làm; người chơi lâu có lối tắt và bỏ qua được không? | Tutorial bắt đọc lúc đang phải xử lý tình huống khó; cảnh lặp không skip được |
| Trạng thái không bị giấu | Mục tiêu, tài nguyên, tiến độ có tra được lúc cần không? | Phải mở 3 menu để biết đang làm gì |
| Accessibility | Theo mức đã chốt, `8-accessibility.md` | Màu là tín hiệu duy nhất |

Nguồn của bảng: Hodent (The Gamer's Brain), 10 heuristics của Nielsen, Pinelle 2008, Desurvire PLAY, Fagerholt và Lorentzon (Beyond the HUD), Swink (Game Feel). Nhãn: Có nguồn ở mức phương pháp; áp vào màn cụ thể là Suy ra.

## 4. Dấu hiệu UI máy làm

Mỗi dấu hiệu chỉ là lỗi khi anchor, fiction hay brief không cho lý do.

| Nhóm | Dấu hiệu |
|---|---|
| Mượn từ web | Nền navy hoặc than với glow xanh, tím ở mọi thể loại; card bo góc, viền trong mờ, blur; khung quanh mọi chỉ số; một font sans cho tất cả; icon nét mảnh của thư viện hoặc emoji; nút dạng viên thuốc; mọi thứ fade 300 ms, hover phóng 1.05 |
| Thiếu chất game | Không có focus hay lựa chọn mặc định; không có prompt nút; chỉ vẽ trạng thái mặc định; nội dung giữ chỗ ("Player1", số tròn); giữa HUD bị chiếm; HUD không bao giờ đổi; độ hiếm chỉ phân bằng màu |
| Thứ bậc phẳng | Nhiều phần tử cùng cỡ cùng độ đậm; cỡ chữ cách nhau 1-2 px; đối xứng ở mọi nơi |
| Không có thế giới | Bỏ logo đi thì màn này lắp vào game khác cùng thể loại được; mọi bề mặt là hình chữ nhật phẳng; nhãn chung chung ở chỗ game có từ riêng |

## 5. Soi mắt và mức nghiêm trọng

Máy chấm đạt (script wireframe, đo tương phản tự động) chưa đủ. Mở mockup hoặc build ở từng viewport mục tiêu trong `so-hien-hanh.md` (thường 1920x1080, cộng ultrawide và 1280x800 nếu trong phạm vi), đi hết luồng bằng tay cầm rồi bằng chuột, chụp ảnh làm bằng chứng. Chưa soi mắt thì chiều 3 và 4 ghi Chưa đo.

| Mức | Nghĩa | Ví dụ |
|---|---|---|
| Chặn | Người chơi kẹt, mất dữ liệu, hoặc không dùng được bằng một input được hỗ trợ; vi phạm mức accessibility đã chốt | Không thoát được màn bằng tay cầm; xóa save không xác nhận |
| Cao | Dùng được nhưng sai luật, sai số, hoặc unity không làm được nếu không hỏi lại | Số trên màn khác `so-hien-hanh.md`; thiếu trạng thái lỗi |
| Vừa | Gây khó chịu, chậm, dễ nhầm | Focus mặc định đặt ở nút Hủy |
| Thấp | Đánh bóng | Khoảng cách lệch 4 px |

## 6. Kết luận

| Kết luận | Khi nào | Dòng đầu báo cáo task |
|---|---|---|
| LÀM LẠI | Sai từ gốc: sai nhu cầu người chơi, sai luồng, thiếu quá nửa trạng thái; sửa từng chỗ không cứu được | `T-### TRẢ LẠI: LÀM LẠI, <lý do chính>` |
| CẦN SỬA | Có ít nhất một vấn đề Chặn hoặc Cao, sửa được tại chỗ | `T-### TRẢ LẠI: CẦN SỬA, <n> Chặn, <n> Cao` |
| CHƯA ĐÁNH GIÁ | Không có lỗi Chặn hay Cao, nhưng ít nhất một chiều không có tiêu chí để so, hoặc chưa soi mắt được | `T-### BLOCKED: CHƯA ĐÁNH GIÁ, thiếu <input>` |
| ĐẠT | Chấm được cả 9 chiều, không còn Chặn hay Cao | `T-### ĐẠT: <màn>, <n> Vừa, <n> Thấp ghi lại` |

Thứ tự ưu tiên khi nhiều điều kiện cùng đúng: LÀM LẠI > CẦN SỬA > CHƯA ĐÁNH GIÁ > ĐẠT. Lỗi đã tìm thấy luôn đáng làm hơn chỗ chưa ai soi được, nên CHƯA ĐÁNH GIÁ không che lỗi Chặn hay Cao.

Chấm lại: chỉ input mới (file mới, số mới chốt, ảnh soi mắt mới) mới đổi được kết luận CHƯA ĐÁNH GIÁ. Chấm lại trên cùng input mà ra kết luận khác là lỗi của người chấm.

## 7. Khuôn báo cáo

Ghi ở `projects/<slug>/ux/review/<man>-<YYYY-MM-DD>.md`. Tên màn viết thường, không dấu, nối bằng gạch ngang.

```
T-### <ĐẠT|TRẢ LẠI|BLOCKED>: <kết luận>, <một câu>

# Review UX <màn>
Người chấm: <qa | subagent> · Người làm: <vai> · Ngày: YYYY-MM-DD
Chấm: <spec | wireframe | mockup | build> <đường dẫn, commit>
Viewport đã soi: 1920x1080, ... · Input đã thử: tay cầm, bàn phím, chuột
Mức accessibility: <mức> (so-hien-hanh.md, chốt YYYY-MM-DD) | chưa chốt

## Đã đọc
| File | Có | Ghi chú |
|---|---|---|

## Theo chiều
| Chiều | Kết quả (đạt / lỗi / CHƯA ĐÁNH GIÁ) | Bằng chứng | Nhãn |
|---|---|---|---|

## Vấn đề
### 1. <tiêu đề> [Chặn | Cao | Vừa | Thấp]
- Vấn đề: <ở đâu, file:dòng hoặc ảnh>
- Vì sao hại: <người chơi bị gì>
- Sửa: <hành động cụ thể>
- Kiểm lại: <bước kiểm, số phải đạt>

## Chiều chưa đánh giá
| Chiều | Thiếu gì | Ai cung cấp |
|---|---|---|
```

Mỗi vấn đề đủ bốn phần, thiếu phần nào là báo cáo chưa xong. Nhãn bằng chứng: Đã đo (số đo, ảnh, ngày), Có nguồn (link), Suy ra, Giả định, Chưa biết. Cần Huy quyết thì tối đa một câu hỏi kèm phương án nghiêng về, đặt cuối báo cáo.

Người chấm chỉ đọc và viết báo cáo, không tự sửa spec hay mockup. Sửa là việc của art-ux theo báo cáo.
