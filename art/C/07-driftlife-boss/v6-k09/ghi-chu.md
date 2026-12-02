# K09 - 4 Driftlife MVP (Driftmoth, Skitter Ray, Sting Krill, Arc Eel), bản v6

Style theo `C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png`. Nguồn chữ: `combat-driftlife.md` mục 3.4, 3.4b, 7. `boi-canh-cho-art.md` dòng Driftlife. `C/07-driftlife-boss/brief-tung-loai.md` (gợi ý chữ, không dùng ảnh cũ).

| File | Là gì |
|---|---|
| `k09-to-bo-v1-1.png` | Bản đầu của tờ bộ 4 loài kèm Việt so cỡ, đàn 3 con Driftmoth và Sting Krill, Skitter Ray 2 dáng (xòe, lướt) |
| `k09-to-bo-v6-1.png` | **Bản dùng (tờ bộ) Người dùng duyệt 2026-12-02.** Từ v5, Driftmoth thon mảnh, đầu nhỏ, râu mảnh dài cong. Loài khác không đổi |
| `k09-dang-bao-don-v3-1.png` | **Bản dùng (dáng báo đòn) Người dùng duyệt 2026-12-02.** Từ v2, Sting Krill khi báo lao và lao: càng, mép đuôi, mắt đỏ phát sáng. Dáng trôi giữ màu thường |
| `k09-to-bo-v5-1.png` | Bản đồng bộ style (Driftmoth còn béo) |
| `k09-dang-bao-don-v2-1.png` | Bản đồng bộ style (Krill báo đòn vàng) |
| `k09-to-bo-v4-1.png` | Bản trước luật style: màu riêng từng loài nhưng quá rực (bão hòa TB 0,46) |
| `k09-to-bo-v3-1.png` | Bước trung gian: đã đổi màu 4 loài nhưng Sting Krill mất phát quang, cỡ chưa đủ |
| `k09-to-bo-v2-1.png` | Sửa từ v1: phóng Skitter Ray và Driftmoth, màu cũ (cả bốn cùng xanh than và xanh ngọc) |
| `k09-dang-bao-don-v1-1.png` (bản đầu, màu cũ) | Dáng báo đòn: Arc Eel (Cảnh giác, báo Lao cắn vàng, Lao cắn, báo Phóng điện vòng đỏ, Hồi), Sting Krill (Trôi, báo Lao chích vàng, Lao, đàn có 1 con sáng), kèm silhouette đen nhỏ |
| `prompt-*.txt` | Prompt đã dùng |

Driftmoth và Skitter Ray không có đòn trong GDD, nên không vẽ dáng báo đòn. Skitter Ray có 2 dáng nhịp chạy (xòe phẳng lúc nghỉ 2 s, khép mũi tên lúc lướt) nằm ở tờ bộ.

## Lỗi còn lại

| # | Lỗi | Mức |
|---|---|---|
| 1 | Cỡ sau v4 (đo bằng mắt, Việt thu nhỏ nhẹ nên tính theo chiều cao Việt trong v4): Skitter Ray khoảng 0,86 lần Việt (GDD 0,9), Driftmoth khoảng 0,46 (GDD 0,5). Chấp nhận được | Nhẹ |
| 2 | Chữ nhãn do model vẽ, nhiều màu và font truyện tranh, ngoài style ref. Dùng để đối chiếu, không phải asset | Nhẹ |
| 3 | Tờ dáng báo đòn có thanh tiêu đề tím viền xéo (model tự thêm, không có trong style v6) | Nhẹ |
| 4 | Sting Krill báo Lao chích: màu vàng lan sang cả vảy cánh buồm và thân, GDD brief chỉ lan nửa thân trước. Đọc rõ nhưng nhiều vàng hơn dự định | Nhẹ |
| 5 | Sting Krill đọc hơi giống tôm hùm đất (hai càng to). Brief muốn tôm tít với móng liềm gập. Silhouette vẫn tách rõ khỏi 3 loài kia | Cần Lead/artist xem |

## Đồng bộ style với game (nhóm 4, 2026-12-02)

Luật và số soi lệch ở `../luat-style-sinh-vat.md`. Ảnh so sánh 3 mốc style game với 3 ảnh mới: `../so-sanh-style-nhom4.png` (lần 1) và `../so-sanh-style-nhom4-v2.png` (K16, K02, Scrapmaw v4 trên hàng đầu, Scrapmaw v2, v3b, K09 v6 hàng dưới). Prompt dùng 3 ảnh mốc làm ref (nhân vật v6, dụng cụ to1-v4, trạm k02-v3).

| Ảnh | Bão hòa TB | Pixel rực | Trước (v4, v1, Scrapmaw v2) |
|---|---|---|---|
| `k09-to-bo-v5` | 0,25 | 2,2% | 0,46, 4,7% |
| `k09-dang-bao-don-v2` | 0,24 | 2,0% | 0,35, 2,9% |
| `../scrapmaw/scrapmaw-v3b-1.png` | 0,35 | 5,4% | 0,50, 8,2% |
| Mốc game | 0,10 tới 0,28 | 0,2 tới 6,3% | |

Scrapmaw v3, v3b, v4 nằm ở `../scrapmaw/`: v3b chỉ sửa lõi pha 2 lớn bằng lõi pha 1. v4 (bản dùng, người dùng duyệt 2026-12-02) lấy lại chi tiết của v2 áp nét phẳng và màu trầm của v3b, bão hòa TB 0,36, pixel rực 5,2%. Lõi hai pha cùng cỡ.

## Bảng màu v5 (thay bảng v4 bên dưới, theo luật style)

| Loài | Thân | Phát quang | Điểm ấm |
|---|---|---|---|
| Driftmoth | Xám xanh đá phiến, cánh trong lam nhạt | Lam băng nhạt | Không |
| Skitter Ray | Chàm sẫm | Tím oải hương nhạt | Không |
| Sting Krill | Nâu đỏ gỉ, vảy cánh buồm màu cát | Vàng hổ phách nhạt, ít (mắt, vài đèn bụng) | Đầu móng đỏ. Báo trước: đầu móng, mắt, mào sáng hổ phách |
| Arc Eel | Xám than ngả xanh, vây xám xanh nhạt | Bạc xanh lạnh (hai dải sườn, mắt), không lục | Chấm hổ phách ở hàm. Báo Lao cắn: hàm rồi thân sáng hổ phách. Báo Phóng điện vòng: dải sườn và mép vây sáng đỏ cam |

Rủi ro còn lại: bạc xanh của Arc Eel và lam băng của Driftmoth cùng họ lạnh, tách nhau bằng độ tối và dạng thân, cần kiểm ở cỡ nhỏ trên nền thật. Phần bảng v4 dưới đây là lịch sử.

## Bảng màu v4 (lịch sử) (góp ý người dùng: mỗi loài một màu riêng)

| Loài | Kiểu | Thân | Phát quang | Điểm ấm | Ghi |
|---|---|---|---|---|---|
| Driftmoth | Hiền, lạnh | Xám xanh đá phiến, cánh trong xanh da trời nhạt | Xanh băng, trắng xanh | Không | Sáng nhất trong bộ |
| Skitter Ray | Hiền, lạnh | Chàm tím sẫm | Tím oải hương (chấm lưng, mép cánh) | Không | Tím, không hồng |
| Sting Krill | Săn mồi, ấm | Nâu đỏ sẫm, vỏ gỉ | Vàng hổ phách (mắt, gân vảy, đèn bụng, mào) | Đầu móng đỏ cam | Cả nhóm ấm |
| Arc Eel | Lãnh thổ | Xanh lục đen | Xanh ngọc lục (hai dải sườn, mắt) | Chấm vàng ở hàm, vài chấm đỏ nhỏ ở mép hàm | Xanh ngả lam, không phải lục acid |

Không loài nào dùng cam, xanh lơ teal, vàng chanh, hồng tím của 4 màu slot làm màu chính. Không dùng cặp trắng xương và lục acid.

Rủi ro màu: vàng hổ phách của Sting Krill ở v4 phủ nhiều (vảy cánh buồm, mào), gần cam slot 1 của Việt khi hai thứ vào cùng cảnh. Xanh ngọc lục của Arc Eel nằm gần xanh teal của Jonas (slot 2). Cần thử trên cảnh thật (brief B4). 

## Chỗ khác hoặc chưa chắc so với GDD

| Chỗ | Nói rõ |
|---|---|
| Cỡ "S, M, L" | 4 loài MVP chỉ có S (Driftmoth, Skitter Ray, Sting Krill) và M (Arc Eel). Không có loài L trong bộ này |
| Màu báo Phóng điện vòng | GDD chưa chốt (brief G3, G11). Chọn đỏ `#FF3B30` cho đòn vùng, vàng `#FFB020` cho đòn thẳng, theo gợi ý trong brief và `combat-driftlife.md` mục 7 ("vàng thường, đỏ đòn lớn") |
| Màu slot người chơi | Việt mặc cam (slot 1). Vàng hổ phách của Driftlife nằm gần cam. Chỉ dùng chấm nhỏ ở trạng thái bình thường, vàng đầy thân chỉ khi báo đòn. Cần thử khi ghép với cảnh thật (brief B4) |
| Điểm đỏ hoặc vàng ở trạng thái bình thường | Có chấm vàng nhỏ ở hàm Arc Eel và đầu móng Sting Krill. Brief G4 chưa chốt cho kiểu Đi bầy có điểm này không |
| Cặp trắng xương và lục acid | Không dùng |
| Hướng nhìn | Vẽ nghiêng 3/4 từ trên, sinh vật bay lơ lửng. Hướng sprite chính thức theo `combat-driftlife.md` mục 2.9, chưa kiểm ở đây |

Số lần chạy gen (ra ảnh): 9 (v1, dáng báo đòn v1, v2, v3, v4, v5, dáng báo đòn v2, Scrapmaw v3 và v3b). Yêu cầu đồng bộ style nhóm 4: 4 trên trần 5 (v5, dáng báo đòn v2, Scrapmaw v3, v3b). Lần lỗi hạ tầng không tính.

## Lần sửa 2026-12-02 (lần 2, góp ý người dùng)

| Góp ý | Kết quả | Còn lại |
|---|---|---|
| Driftmoth béo, đầu râu to | v6: đầu nhỏ, thân thon, râu mảnh dài cong. Bão hòa TB 0,25, pixel rực 2,3% | Thân thon tới mức phát quang bụng chỉ còn một vạch mảnh, đọc ở cỡ nhỏ cần thử |
| Sting Krill báo đòn có chỗ đỏ | v3: càng, mép đuôi, mắt, râu đỏ phát sáng. Trôi giữ màu thường | Trong đàn, con đang tấn công đỏ, nhưng một con khác ở giữa vẫn có mắt hổ phách: dễ thành 2 mức sáng, cần chỉnh nếu dùng tờ này làm mẫu |
| Boss giảm chi tiết quá đà | scrapmaw-v4: giáp nhiều mảnh đinh tán, ống, 3 đến 4 vòng răng kim, hàng đốm tròn đỏ cam, gai và móc vuốt. Bão hòa TB 0,36 | Hơi dày ở pha 1 quanh lõi, còn đọc được silhouette. Lõi đồng cỡ |

Số lần gen theo yêu cầu này: 3 trên trần 4 (v6, dáng báo đòn v3, Scrapmaw v4). Tổng số lần ra ảnh từ đầu phiên: 12.

## K14 phần báo đòn và kết

Ghi ở `../scrapmaw/ghi-chu.md`: `scrapmaw-bao-don-v2-1.png` (tờ báo đòn), `scrapmaw-ket-v1-1.png` (hạ và xua đi). 3 lượt gen trên trần 4.
