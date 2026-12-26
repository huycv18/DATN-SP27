# Quyết định còn hiệu lực của The Novent

Dành cho nhóm Dev Unity. Rút từ sổ quyết định tới hết ngày 2026-12-26. Chỉ giữ quyết định về game còn đúng. Quyết định đã bị thay nằm ở bảng "Đã bỏ, đừng làm theo" gần cuối file.

**Cách đọc nhãn**

| Nhãn | Nghĩa | Được làm gì |
|---|---|---|
| LOCKED | Sổ ghi LOCKED hoặc có lời Lead chốt | Làm đúng như vậy. Muốn đổi thì phải hỏi Lead |
| PROPOSED | GDM hoặc phòng đề xuất, Lead chưa chốt | Làm được, nhưng để dễ đổi |
| PROTOTYPE | Số hoặc cách làm để thử | Để trong config, chỉnh tự do khi chơi thử |

- Số mang nhãn REFERENCE trong GDD được ghi ở đây là PROTOTYPE, vì cũng chỉ là số để thử.
- Một luật có thể LOCKED mà con số của nó thì không. Khi đó luật và số nằm ở hai hàng.
- Ô TBD hoặc ô trống trong config là chưa có giá trị, không phải 0.
- Hai nơi lệch nhau thì theo thứ tự: lời Lead mới nhất, `config/DecisionRegister.csv`, `00-khung-game.md`, GDD hệ thống, tab Sheet.
- Mã D-, P-GDM-, I-, R0x-, GD- tra ở `config/DecisionRegister.csv`. Ngày tra ở `DECISIONS.md`. Mã GD- có ba chữ số là số việc, tra trong `DECISIONS.md`.
- Cột "Đọc thêm ở": `00-khung-game.md` nằm trong `gdd/`, các file GDD khác nằm trong `gdd/he-thong/`. Số đứng sau tên file là số mục.

## 1. Phạm vi và nền tảng

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Unity, PC. Chưa làm bản mobile, chưa làm bản chạm tay | LOCKED | 2026-12-26 | `00-khung-game.md` 14 Project Scope |
| Bán đứt, không gói bán | LOCKED | `so-hien-hanh.md` | `00-khung-game.md` 1 Một câu, fantasy, người chơi |
| Chơi một mình và co-op online 2 đến 4 người đều là cách chơi chính. MVP có một người và hai người | LOCKED | 2026-11-20, 2026-11-23 | `00-khung-game.md` 6 Co-op |
| MVP là trọn chương 1 | LOCKED | GD-SCOPE-01 | `00-khung-game.md` 12 Phạm vi MVP |
| Giới hạn của MVP là Art. Kiến trúc và schema làm đủ cho năm chương, không rút gọn hệ thống | LOCKED | GD-SCOPE-01 | `00-khung-game.md` 12 Phạm vi MVP |
| Khoảng 60% là chuyến ra ngoài, 40% là trạm và Giờ giao thương. Đây là định hướng, không phải hạn mức từng ngày | LOCKED | D-R01-01 | `00-khung-game.md` 1 Một câu, fantasy, người chơi |
| Năm pillar theo đúng thứ tự: Exploration & Discovery, Risk & Reward, Management & Optimization, Progression & Growth, Variety & Delight | LOCKED | D-R01-02 | `00-khung-game.md` 2 Core Pillars |
| Một người chơi: chương 1 từ 1,5 đến 2 giờ, cả game 12 đến 15 giờ. Đo bằng playtest | LOCKED | D-ECO-04 | `kinh-te-tien-trinh.md` 3.6 Tiến trình năm chương |
| Thuyền viên thuê, khoang sinh quyển, Containment Gun là Sau MVP | LOCKED | D-TRADE-35, D-ST-02, D-C1-15 | `00-khung-game.md` 12 Phạm vi MVP |
| Skiff, phòng nghiên cứu, bến mở rộng, nội dung chương 2 đến 5 là Sau MVP | PROPOSED | GD-SRC-01 | `00-khung-game.md` 12 Phạm vi MVP |
| Không có PvP, tiền thứ hai, hệ đói, nhu cầu NPC | LOCKED | C1, K17, K18 | `00-khung-game.md` 11 Không làm |
| Không có XP, độ bền trang bị, xây trạm tự do | PROPOSED | I-C1-08, GD-SRC-01 | `00-khung-game.md` 11 Không làm |

## 2. Nhân vật và di chuyển

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Quán tính nhẹ, buông phím thì tự giảm tốc, có phanh chủ động | LOCKED | D-EXP-01 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Bay trên một mặt phẳng. Không có trục độ cao | LOCKED | D-EXP-45 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Ngắm độc lập với hướng bay. Bay lùi vẫn bắn tới trước được | LOCKED | D-EXP-01 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Thân quay theo hướng bay. Rê chuột không làm người xoay | LOCKED | 2026-12-24 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Dùng trang bị thì thân quay về con trỏ, giữ thêm 0,4 giây rồi mới quay lại | PROPOSED | 2026-12-24 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Tốc độ bay 4,8 u/s, sau nâng cấp Thruster là 5,2 u/s. Lead yêu cầu giảm 20% so với bản trước | PROTOTYPE | 2026-12-25 | `nguoi-choi.md` 2.6 Nâng cấp bộ đồ |
| Gia tốc 18, giảm tốc 12, phanh 36 u/s2 | PROTOTYPE | GD-SRC-01 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Dash chỉ miễn sát thương một khoảng ngắn ở đầu cú | LOCKED | D-EXP-23 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Dash 15 u/s trong 0,22 giây, tốn 4 Oxy, hồi 1,2 giây | PROTOTYPE | GD-SRC-01 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Bắn thì nhân vật giật lùi nhẹ | LOCKED | 2026-12-24 | `vat-pham.md` 2.4 Trang bị |
| Người lùi thật trong mô phỏng. Quãng lùi, góc ngả, rung màn của từng súng ở `RecoilProfile.csv` | PROTOTYPE | 2026-12-24, GD-116 | `vat-pham.md` 2.4 Trang bị |
| Ngoài không gian nhân vật lơ lửng, không có tư thế đứng | LOCKED | 2026-12-20 | `nguoi-choi.md` 2.1 Di chuyển ngoài không gian |
| Trong trạm đi bộ, không bay | LOCKED | 2026-12-24 | `nguoi-choi.md` 2.8 Trong trạm |
| Trong trạm đi 1,4 u/s, giữ hướng 1 giây thì chạy nhẹ 2,3 u/s. Cảng lúc bán hàng 4,75 u/s | PROPOSED | 2026-12-25, GD-124 | `nguoi-choi.md` 2.8 Trong trạm |
| Bốn nhân vật người chơi cùng chỉ số, cùng kỹ năng, không có vai riêng | LOCKED | 2026-11-25 | `ho-so-nhan-vat.md` 2b.1 Nhân vật người chơi |
| MVP chỉ có Việt và Niamh. Jonas và Mei là Sau MVP | LOCKED | 2026-12-23 | `ho-so-nhan-vat.md` 2b.1 Nhân vật người chơi |
| Mọi nhân vật dùng chung va chạm bán kính 0,4 u. Chiều cao và dáng chỉ là hình | PROPOSED | 2026-11-26 | `ho-so-nhan-vat.md` 2 Luật |

## 3. Oxy và thất bại

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Oxy vừa là thời gian vừa là sinh lực. Trúng đòn thì trừ Oxy. Không có HP, stamina của người chơi | LOCKED | D-EXP-03 | `nguoi-choi.md` 2.2 Oxy |
| Oxy chỉ hồi từ bình mang theo, Emergency Oxygen Cache và đồng đội chia. Đứng yên không hồi | LOCKED | D-EXP-04 | `nguoi-choi.md` 2.2 Oxy |
| Cảnh báo theo ngưỡng. Không tính đường về, không ước lượng Oxy để về, không ép rút lui | LOCKED | D-EXP-05 | `nguoi-choi.md` 2.2 Oxy |
| Ngưỡng cảnh báo 50%, 25%, 10% | PROTOTYPE | GD-SRC-01 | `nguoi-choi.md` 2.2 Oxy |
| Bình Oxy đầu game 330, sau một nâng cấp 450. Hao nền 1 điểm mỗi giây | PROTOTYPE | GD-SRC-01 | `nguoi-choi.md` 2.2 Oxy |
| Bình nhỏ hồi 40, giữ 1,5 giây, tối đa 2 bình mỗi chuyến | PROTOTYPE | GD-SRC-01 | `nguoi-choi.md` 2.2 Oxy |
| Một chuyến một người có 4 điểm Oxygen Cache, mỗi điểm dùng một lần, hồi 60 | PROPOSED | P-GDM-15 | `nguoi-choi.md` 2.2 Oxy |
| Chơi một mình, Oxy về 0 là thất bại ngay | LOCKED | D-EXP-06 | `nguoi-choi.md` 2.3.1 Solo |
| Co-op, Oxy về 0 thì vào Ngạt, chờ đồng đội chia Oxy hoặc tự tới vùng thoát | LOCKED | D-EXP-06 | `nguoi-choi.md` 2.3.2 Co-op |
| Thất bại thì chọn giữ một đơn vị vật phẩm, không phải cả chồng. Phần loot thường còn lại mất | LOCKED | D-EXP-07 | `nguoi-choi.md` 2.3.1 Solo |
| Thất bại không mất trang bị đã sở hữu, nâng cấp, kho, ghi chép truyện. Vật nhiệm vụ luôn lấy lại được | LOCKED | D-EXP-07 | `nguoi-choi.md` 2.3.1 Solo |
| Thất bại dưới 5% khi chơi cẩn thận, 15 đến 40% khi chơi tham. Đây là mục tiêu playtest | LOCKED | D-EXP-68 | `map.md` 2.8 Nhịp chuyến |

## 4. Cargo, dụng cụ và chiến đấu

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Cargo chỉ giới hạn bằng kg. Đầy túi không làm chậm, không tăng hao Oxy | LOCKED | D-EXP-02 | `nguoi-choi.md` 2.4.1 Cargo |
| Tài nguyên, mẫu sống, mẫu chết dùng chung Cargo. Lưới ô chỉ để hiển thị | LOCKED | D-EXP-18, D-EXP-41A | `nguoi-choi.md` 2.4.1 Cargo |
| Cargo 30 kg, sau một nâng cấp 40 kg | PROTOTYPE | GD-SRC-01 | `nguoi-choi.md` 2.6 Nâng cấp bộ đồ |
| Trọng lượng lưu bằng số nguyên gram | PROPOSED | I-CFG-07 | `ky-thuat.md` 2.3b Lưu |
| Nhặt bằng tay, không tự hút. Đồ thả nằm tại chỗ tới hết chuyến của nhóm | LOCKED | D-EXP-09, D-EXP-41 | `nguoi-choi.md` 2.4.1 Cargo |
| Toolbelt 4 ô suốt game: ô 1 là Plasma Tether, 3 ô tự chọn. Vũ khí và dụng cụ dùng chung số ô | LOCKED | D-EXP-38, D-EXP-40 | `nguoi-choi.md` 2.4.2 Toolbelt và trang bị |
| Sáu trang bị MVP: Plasma Tether, Stasis Gun, Plasma Rifle, Mining Drill, Thermal Cutter, Salvage Cutter | LOCKED | D-C1-15 | `vat-pham.md` 2.4 Trang bị |
| Có từ đầu: Tether và Drill. Sau khi cứu Ingrid và sửa Xưởng: hai Cutter. Stasis Gun và Rifle từ Blueprint, nhiệm vụ, khám phá | LOCKED | D-C1-16 | `vat-pham.md` 2.4 Trang bị |
| Blueprint của Stasis Gun và Plasma Rifle đặt trong Station Cinder | LOCKED | D-GDD-09 | `map.md` 2.10.1 N1 Station Cinder |
| Hòm mở bằng giữ phím. Node có độ bền, mỗi hit trừ Mining Damage, vỡ thì rơi đồ | LOCKED | D-EXP-10, D-EXP-11 | `vat-pham.md` 2.2 Nhặt, mở hòm và khai thác |
| Dụng cụ thấp bậc hơn độ cứng thì không gây Mining Damage | LOCKED | D-EXP-12 | `vat-pham.md` 2.2 Nhặt, mở hòm và khai thác |
| Drill cho khoáng, Thermal Cutter cho băng, Salvage Cutter cho xác gắn cứng | LOCKED | D-EXP-13 | `vat-pham.md` 2.2 Nhặt, mở hòm và khai thác |
| Vũ khí phụ nạp đầy đạn miễn phí đầu chuyến. Đổi ô không nạp lại. Tether không tốn đạn | LOCKED | D-EXP-21 | `combat-driftlife.md` 2.7 Vai của từng vũ khí |
| Stasis Gun không gây sát thương, dùng lại không giới hạn số lần trên cùng một con | LOCKED | D-EXP-28 | `combat-driftlife.md` 2.7 Vai của từng vũ khí |
| Trúng Stasis lần nữa thì đặt lại đồng hồ, không cộng dồn | PROPOSED | I-CFG-06 | `combat-driftlife.md` 2.7 Vai của từng vũ khí |
| Plasma Rifle là súng bắn tỉa: xa, chậm, mạnh từng phát. Hướng dáng Lead chọn | LOCKED | 2026-12-25 | `combat-driftlife.md` 2.7 Vai của từng vũ khí |
| Rifle cấp 1: 16 sát thương, 1,5 giây một phát, 12 viên, tầm 11 u. Mỗi lần nhấn một phát | PROPOSED | GD-116 | `vat-pham.md` 2.4 Trang bị |
| Mọi món cầm hai tay, trừ Bộ kích nguồn. Không đổi tốc độ bay hay Dash | LOCKED | 2026-12-25 | `vat-pham.md` 2.4 Trang bị |
| Mỗi trang bị nâng cấp theo một đường thẳng, không nhánh. Chương 1 có một mốc đáng kể mỗi loại | LOCKED | D-EXP-44, D-C1-17 | `vat-pham.md` 2.4 Trang bị |
| Trang bị nhặt trong chuyến dùng được ngay, mang về thì sở hữu lâu dài | LOCKED | D-EXP-39 | `vat-pham.md` 2.4 Trang bị |
| Phản ứng khi trúng đòn tùy loại đòn | LOCKED | D-EXP-24 | `combat-driftlife.md` 2.1 Trúng đòn, né và ngắm |

## 5. Driftlife và Scrapmaw

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Một phát Tether vừa gây sát thương vừa thử bắt. HP về 0 trước thì thành mẫu chết | LOCKED | D-EXP-16 | `combat-driftlife.md` 2.3 Plasma Tether: một phát bắn |
| Giữ ngắm và bay theo con vật. Không có thanh năng lượng, không minigame tách rời | LOCKED | D-EXP-15 | `combat-driftlife.md` 2.4 Giữ ngắm và bay theo |
| Lệch ngắm hoặc quá tầm thì có Grace Period. Hết thì con vật thoát, phải bắn lại | LOCKED | D-EXP-20 | `combat-driftlife.md` 2.4 Giữ ngắm và bay theo |
| Kết quả bắt không có may rủi. Thứ tự xét: loài và cách bắt, cấp Tether, ngưỡng HP, sức bắt | PROPOSED | I-CFG-04 | `combat-driftlife.md` 2.3 Plasma Tether: một phát bắn |
| Mỗi phát trừ HP một lần. Giữ ngắm sau đó không gây thêm sát thương | PROPOSED | I-CFG-05 | `combat-driftlife.md` 2.3 Plasma Tether: một phát bắn |
| Mẫu chết một loại, mẫu sống 1, 2, 3 sao theo HP còn lại lúc bắt | LOCKED | D-EXP-17, D-C1-14 | `combat-driftlife.md` 2.5 Ba kết quả |
| Từ 70% HP là 3 sao, từ 30% là 2 sao, thấp hơn là 1 sao | PROTOTYPE | GD-SRC-01 | `combat-driftlife.md` 2.5 Ba kết quả |
| Mẫu chết theo từng loài, không gộp thành mô chung | LOCKED | D-C1-11 | `vat-pham.md` 2.3 Mẫu Driftlife và phẩm cấp |
| Bốn loài MVP: Driftmoth, Skitter Ray, Sting Krill, Arc Eel. Dùng chung cho ngày và đêm | LOCKED | D-C1-08 | `combat-driftlife.md` 3.3 Hồ sơ bắt của 4 loài MVP |
| Ba loài đầu bắt được bằng Tether cấp 1. Arc Eel cần Tether cấp 2 | LOCKED | D-GDD-02 | `combat-driftlife.md` 3.3 Hồ sơ bắt của 4 loài MVP |
| Nâng cấp Tether chỉ tăng sức bắt, tầm, cấp loài. Sát thương gần như phẳng | LOCKED | D-GDD-01 | `combat-driftlife.md` 2.6 Ca bất khả thi |
| Mỗi con tự tấn công theo AI. Không có hạn mức số con được đánh cùng lúc | LOCKED | D-EXP-25 | `combat-driftlife.md` 2.2 Đòn của sinh vật |
| Phát hiện theo hướng và tầm của loài. Bỏ đuổi cũng theo loài | LOCKED | D-EXP-34, D-EXP-26 | `combat-driftlife.md` 2.8 AI Driftlife thường |
| HP đã mất giữ nguyên tới hết chuyến | LOCKED | D-EXP-27 | `combat-driftlife.md` 2.8 AI Driftlife thường |
| Quái không sinh lại trong cùng chuyến | LOCKED | 2026-12-25, D-EXP-50 | `map.md` 2.4 Điểm sinh và mật độ |
| Loài thường dùng thư viện hành vi chung, cấu hình theo loài. Đàn dùng hành vi nhóm nhẹ | LOCKED | D-EXP-37, D-EXP-33 | `combat-driftlife.md` 2.8 AI Driftlife thường |
| Quái đi vòng qua vật cản. Lao trúng vật cản thì khựng thêm 0,6 giây | PROPOSED | GD-125 | `combat-driftlife.md` 2.8 AI Driftlife thường |
| Con vật chậm lại khi trúng đòn, yếu máu, bị kéo | PROTOTYPE | 2026-12-24 | `combat-driftlife.md` 3.4 Chỉ số và di chuyển |
| Cùng loài thì cùng cỡ hình, chỉ cân nặng từng con khác nhau | LOCKED | D-EXP-36 | `combat-driftlife.md` 2.5 Ba kết quả |
| Scrapmaw: phá 3 điểm neo bằng Plasma Tether, rồi đánh lõi khi lộ. Chỉ một cách thắng | LOCKED | D-C1-09, D-C1-10 | `combat-driftlife.md` 2.12 BS-1 Scrapmaw |
| Lõi phải đánh là điểm yếu trong thân Scrapmaw. Lõi năng lượng của phòng là vật khác, còn nguyên sau trận | LOCKED | D-GDD-07 | `combat-driftlife.md` 2.12 BS-1 Scrapmaw |
| Không thanh HP boss. Bỏ trận thì boss reset hết. Đã hạ thì không quay lại | LOCKED | D-EXP-30, D-EXP-31 | `combat-driftlife.md` 2.11 Luật chung của boss |
| Loot truyện của boss mất thì xuất hiện lại ở khu boss | LOCKED | D-EXP-32 | `combat-driftlife.md` 2.11 Luật chung của boss |
| Mỗi neo 24, lõi 75. Lõi mở 2,5 giây sau cú lao trượt, hoặc 6 giây khi dụ vào vùng phóng điện | PROPOSED | P-GDM-15 | `combat-driftlife.md` 2.12 BS-1 Scrapmaw |
| Thắng Scrapmaw được bằng trang bị cơ bản. Scrapmaw miễn nhiễm Tê liệt | PROPOSED | I-C1-14, P-GDM-15 | `combat-driftlife.md` 2.12 BS-1 Scrapmaw |

## 6. Map và Cinder

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Các dải bãi vỡ nối tiếp theo độ xa. MVP có một dải là Vành đai ngoài | LOCKED | D-EXP-45 | `map.md` 2.1 Cấu trúc The Wake |
| Mốc lớn đứng yên. Địa hình và nội dung quanh mốc đổi mỗi chuyến | LOCKED | D-EXP-48 | `map.md` 2.1 Cấu trúc The Wake |
| Chunk là đơn vị kỹ thuật. Người chơi không được thấy phòng nối cửa | LOCKED | D-EXP-47 | `map.md` 2.1 Cấu trúc The Wake |
| Ba khu Gần, Giữa, Xa khác nhau về phân bố. Không khóa một loài hay tài nguyên vào một khu | LOCKED | D-C1-06 | `map.md` 2.1 Cấu trúc The Wake |
| Vành đai ngoài là ba vũng nối bằng hẻm, có ngõ ngách. Không phải hình chữ nhật | LOCKED | 2026-12-24 | `map.md` 2.14 Hình dáng Vành đai ngoài |
| Tám vùng, bốn hẻm, mười ngách, năm cụm mốc lớn. Khung bao 480 x 341 u | PROPOSED | 2026-12-24 | `map.md` 3.11 Vùng, hẻm và ngách của Vành đai ngoài |
| Lưới 12 cột x 14 hàng, ô 40 x 24 u, dùng 144 ô. Chunk đặt nghiêng, bộ ghép không xét khớp cổng | PROPOSED | I-C1-01, 2026-12-24 | `map.md` 2.9 Quy trình sinh map |
| Mỗi chuyến mở 7 trên 10 ngách. Bụng Tàu luôn mở | PROPOSED | 2026-12-24 | `map.md` 2.14 Hình dáng Vành đai ngoài |
| Rìa map mở: bay tự do 4 u, rồi bị đẩy vào 18 u/s, vào sâu 8 u, nhả ở 6 u. Không trừ Oxy | LOCKED | 2026-12-24 | `map.md` 2.14 Hình dáng Vành đai ngoài |
| Chỉ thoát ở Recovery Corridor hoặc Recall Beacon. Mỗi người được dùng lối khác nhau | LOCKED | D-EXP-08, D-EXP-58 | `map.md` 2.5 Lối về |
| Recovery Corridor chạy dọc cả rìa gần, không phải một cửa | LOCKED | D-EXP-45 | `map.md` 2.5 Lối về |
| Ba Recall Beacon mỗi chuyến: một ở Giữa, hai ở Xa | PROPOSED | P-GDM-15 | `map.md` 3.7 Lối thoát và Skiff |
| Truyện mở vùng. Vùng đã mở thì vào được dù trang bị yếu | LOCKED | D-EXP-46 | `map.md` 2.2 Dải, mở dải và môi trường |
| Hazard vừa cản vừa cho cơ hội, và luôn có đường né không mất Oxy | LOCKED | D-EXP-52, D-EXP-53 | `map.md` 2.3 Hazard |
| Ba hazard MVP: Mảnh trôi, Cáp chập, Ống xì | PROPOSED | I-C1-02 | `map.md` 2.3 Hazard |
| Rải nội dung theo marker, ngẫu nhiên có kiểm soát, có kiểm độ phủ | LOCKED | D-EXP-50 | `map.md` 2.4 Điểm sinh và mật độ |
| Tỷ lệ gốc: tài nguyên 25%, Driftlife 69%. Hệ số khu 0,8 ở Gần và Giữa, 1,05 ở Xa | PROPOSED | GD-125 | `map.md` 3.6 Mật độ và độ khó theo dải |
| Oxy và Cargo thay nhau kết thúc chuyến. Không tăng mật độ để kéo dài chuyến | LOCKED | D-EXP-67 | `map.md` 2.8 Nhịp chuyến |
| Station Cinder là một map dựng tay, ba khu mở lần lượt: Ingrid, Linh, Scrapmaw. Không đếm số lần ghé | LOCKED | D-C1-05 | `map.md` 2.10.1 N1 Station Cinder |
| Khu Scrapmaw có cửa riêng D2, mở từ mốc C1.8. Đường tới buồng của Linh không qua phòng boss | LOCKED | P-GDM-03 | `map.md` 2.10.1 N1 Station Cinder |
| Kéo buồng ngủ đông bằng dây vật lý, ngoài Cargo. Một mình kéo được, đông người thì nhanh hơn | LOCKED | D-EXP-62 | `nguoi-choi.md` 2.5 Tương tác và kéo vật |
| Khai thác xong, node vỡ thành mảnh, trôi rồi tan. Mảnh chỉ là hình | LOCKED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Khoáng sản vỡ tản ra, trôi rồi tan dần |

## 7. Ngày và đêm

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Một ngày có Sáng, Chiều, Tối. Sáng và Chiều mỗi pha một chuyến. Không có đồng hồ chạy trong trạm | LOCKED | R02-DAY | `00-khung-game.md` 4 Core loop và một ngày |
| Tối chọn một: Giờ giao thương, Night Expedition, hoặc bỏ qua | LOCKED | R02-DAY, D-C1-07 | `00-khung-game.md` 4 Core loop và một ngày |
| Chiều và Tối bỏ qua được. Sáng không có nút bỏ qua, muốn về ngay thì thoát ở Recovery Corridor | LOCKED | P-GDM-11 | `00-khung-game.md` 4 Core loop và một ngày |
| Chuyến thất bại vẫn dùng mất pha | LOCKED | R02-DAY | `00-khung-game.md` 5 Luật khung |
| Thoát game giữa chuyến thì mất đồ của chuyến dở, và pha đó vẫn tính là đã dùng | LOCKED | 2026-11-23 | `ky-thuat.md` 2.3b Lưu |
| Thoát game giữa phiên bán cũng mất pha Tối và nguyên liệu đã nạp | LOCKED | P-GDM-14 | `ky-thuat.md` 10 Câu hỏi mở |
| Night Expedition mở sau đơn hướng dẫn. Không nhiệm vụ chính nào bắt đi đêm | LOCKED | D-C1-07, D-EXP-55 | `map.md` 2.13 Ngày và đêm |
| Đêm đổi phân bố nội dung, không mặc định nguy hiểm hơn | LOCKED | D-EXP-54 | `map.md` 2.13 Ngày và đêm |
| Ban đêm vật cản ở lớp chơi sáng ít nhất gấp 1,6 lần nền sau nó | PROPOSED | 2026-12-26 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Ngủ khi cả nhóm Ready. Oxy đầy lại, sang ngày mới | LOCKED | D-ST-06 | `tram-va-cang.md` A9. Buồng ngủ đông, cửa khí và các pha trong ngày |
| Bỏ qua một pha cần cả nhóm đang online đồng ý | PROPOSED | I-CFG-12 | `tram-va-cang.md` A9. Buồng ngủ đông, cửa khí và các pha trong ngày |

## 8. Trạm và sửa chữa

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Ember một tầng, cụm module quanh trung tâm, bố cục cố định | LOCKED | D-C1-18, D-ST-09 | `tram-va-cang.md` A1. Bố cục trạm |
| Phòng đi vào được từ đầu, chức năng mở dần | LOCKED | D-ST-09 | `tram-va-cang.md` A1. Bố cục trạm |
| Tám chức năng ở chương 1: Buồng ngủ đông, Cửa khí, Kho, Khoang neo, Xưởng, Khoang liên lạc và Shop, Cảng, Động cơ giai đoạn 1 | LOCKED | D-C1-18 | `tram-va-cang.md` Hiện hành |
| Xem kho, nhiệm vụ, bản đồ, công thức từ xa. Hành động chính phải tới đúng phòng | LOCKED | D-ST-08 | `tram-va-cang.md` A2. Xem từ xa, làm tại phòng |
| Người chơi đi lại thật trong trạm, không bấm chọn khoang từ menu | LOCKED | 2026-12-24 | `nguoi-choi.md` 2.8 Trong trạm |
| Sửa khoang: xác nhận, trừ vật liệu một lần, animation ngắn. Không xuống cấp | LOCKED | D-ST-06 | `tram-va-cang.md` A3. Sửa khoang |
| Trạng thái khoang đổi ngay lúc xác nhận. Animation chỉ để nhìn | PROPOSED | I-CFG-10 | `tram-va-cang.md` A3. Sửa khoang |
| Vật liệu sửa Khoang neo và Xưởng phải lấy được trước khi có dụng cụ khác | LOCKED | D-C1-16 | `tram-va-cang.md` A3. Sửa khoang |
| Người cứu về tỉnh ngay trong ngày. Sửa khoang người đó phụ trách thì mở chức năng | LOCKED | D-ST-05 | `tram-va-cang.md` A4. Người được cứu và người phụ trách khoang |
| Kho chung, không giới hạn. Nhận đồ khi cả nhóm kết thúc chuyến | LOCKED | D-ST-01 | `tram-va-cang.md` A5. Kho |
| Mẫu sống lưu riêng loài, sao, kg và không hết hạn | LOCKED | D-ST-01, D-ST-02 | `tram-va-cang.md` A5. Kho |
| Xưởng làm xong ngay, làm nhiều món một lần, có Craft Missing | LOCKED | D-ST-03, D-ST-04 | `tram-va-cang.md` A6. Xưởng |
| Xưởng và Fabricator là hai máy khác nhau | LOCKED | D-TRADE-03, R04-HUB | `tram-va-cang.md` A6. Xưởng |
| Trong trạm người chơi đi xuyên nhau | LOCKED | D-ST-08 | `tram-va-cang.md` A1. Bố cục trạm |
| Trạm to gấp 1,5 lần so với người trên bản tranh cũ. Xưởng khoảng 3,8 x 4 u, Trung tâm 9,5 u | PROPOSED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Trạm Ember to gấp 1,5 lần so với người |

## 9. Cảng và Giờ giao thương

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Ba dock xếp chữ U đối diện một Fabricator và khu bảo trì | LOCKED | D-TRADE-22, D-TRADE-02 | `tram-va-cang.md` B13. Bố cục cảng |
| Cảng đặt xoay chéo như mọi phòng khác, trục từ Fabricator tới dock chính theo +X | LOCKED | P-GDM-04 | `tram-va-cang.md` B13. Bố cục cảng |
| Sàn cảng 13 x 8 u | PROPOSED | 2026-12-24 | `tram-va-cang.md` B13. Bố cục cảng |
| Trước phiên chọn loại hàng và số lượng tối đa. Số lượng là trần cứng, giữ chỗ khi nhận đơn | LOCKED | D-TRADE-09, D-TRADE-10 | `tram-va-cang.md` B3. Menu và cam kết nguyên liệu |
| Nạp đủ nguyên liệu lúc mở phiên. Phần chưa dùng mất 100% | LOCKED | D-TRADE-11, D-TRADE-12 | `tram-va-cang.md` B3. Menu và cam kết nguyên liệu |
| Fabricator tự chế khi có đơn, một món mỗi lúc, theo thứ tự đơn đến | LOCKED | D-TRADE-01, D-TRADE-02, D-TRADE-04 | `tram-va-cang.md` B6. Fabricator và hàng đợi |
| Đơn hủy thì bỏ phần chưa chế. Món đang chế vẫn làm xong và giữ lại | LOCKED | D-TRADE-06 | `tram-va-cang.md` B6. Fabricator và hàng đợi |
| Mỗi tàu một đơn, mỗi đơn một sản phẩm. Giao được cho bất kỳ tàu nào gọi đúng loại | LOCKED | D-TRADE-08, D-TRADE-21 | `tram-va-cang.md` B7. Giao đúng, giao sai, cầm hàng |
| Tàu rút đều một họ sản phẩm, rồi rút đều một phẩm cấp còn suất của họ đó | LOCKED | D-GDD-03 | `tram-va-cang.md` B4. Tàu đến và đặt đơn |
| Kiên nhẫn chạy từ lúc tàu đặt đơn. Dịch vụ sau giao có đồng hồ riêng | LOCKED | D-TRADE-05, D-TRADE-18 | `tram-va-cang.md` B8. Kiên nhẫn |
| Bảy hoạt động đều thuộc MVP, mở dần theo tình huống, không theo ngày hay Hạng cảng | LOCKED | D-TRADE-16, D-C1-04 | `tram-va-cang.md` B9. Bảy hoạt động |
| Thứ tự mở: Delivery, rồi Waste Disposal và Cooling, rồi bốn hoạt động còn lại cùng một giai đoạn | LOCKED | D-GDD-04 | `tram-va-cang.md` B11. Mở dần bảy hoạt động |
| Ba dịch vụ tàu có ba cách chơi: canh thả đúng vùng sáng, vá từng điểm, tìm module lỗi | PROPOSED | GD-137 | `tram-va-cang.md` B9.5 Recharging |
| Từ chối dịch vụ không mất tiền, không mất uy tín | LOCKED | D-TRADE-19 | `tram-va-cang.md` B10. Dịch vụ theo giai đoạn |
| Chỉ trừ RP khi đã nhận dịch vụ sau giao mà để hết giờ | LOCKED | P-GDM-09 | `tram-va-cang.md` B10. Dịch vụ theo giai đoạn |
| Có ô cất cạnh quầy để bỏ thành phẩm thừa, tránh nghẽn máy | LOCKED | P-GDM-08 | `tram-va-cang.md` B6. Fabricator và hàng đợi |
| Tương tác ở cảng dùng UI nhỏ tại chỗ. Thời gian cảng vẫn chạy | LOCKED | D-TRADE-29 | `tram-va-cang.md` B9. Bảy hoạt động |
| Hết giờ thì dừng bán, tàu rời, thành phẩm giữ lại | LOCKED | D-TRADE-20 | `tram-va-cang.md` B14. Hết giờ và đóng phiên |
| Có mốc ngừng nhận đơn trước khi hết giờ | LOCKED | P-GDM-10 | `tram-va-cang.md` B14. Hết giờ và đóng phiên |
| Đơn hướng dẫn được cấp đủ nguyên liệu cho 1 suất | LOCKED | P-GDM-13 | `tram-va-cang.md` B12. Tutorial |
| Tàu thứ hai TA02 có từ phiên thường đầu tiên, không chờ Hạng cảng | LOCKED | P-GDM-12 | `tram-va-cang.md` B18. Hồ sơ hành vi của tàu |
| Phiên dài 300 giây, tàu đến trong 225 giây đầu, trung bình 25 tàu cho một người và 34 cho hai người | PROTOTYPE | GD-SRC-01 | `tram-va-cang.md` B4. Tàu đến và đặt đơn |
| Uy tín tăng và giảm được. Hạng hiện tại đổi nhu cầu, hạng cao nhất giữ quyền đã mở | LOCKED | D-TRADE-31, D-TRADE-32 | `tram-va-cang.md` B16. Uy tín và Hạng cảng |

## 10. Kinh tế

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Tally là tiền duy nhất, ví chung, chỉ đến từ Giờ giao thương | LOCKED | K18, D-EXP-64 | `kinh-te-tien-trinh.md` 2.1 Dòng vào ra của vật liệu và Tally |
| Bắt đầu 0 Tally. Tiền dư mang sang chương sau. Không phí duy trì, không phí cứu hộ | PROPOSED | I-C1-11, I-C1-12, I-C1-15 | `kinh-te-tien-trinh.md` 2.1 Dòng vào ra của vật liệu và Tally |
| Giá bán cố định theo loại và phẩm cấp. Không đổi theo ngày hay số người | LOCKED | D-TRADE-30, D-ECO-03 | `kinh-te-tien-trinh.md` 2.2 Giá và Shop |
| Shop giá cố định, hàng làm mới mỗi ngày trong game, không mua lại đồ của người chơi | LOCKED | D-ST-07 | `kinh-te-tien-trinh.md` 2.2 Giá và Shop |
| Van tiết lưu bán ở Shop sau đơn hướng dẫn, luôn có hàng, không cần Hạng cảng | LOCKED | D-C1-03, D-ECO-01 | `kinh-te-tien-trinh.md` 3.1 Chi phí bắt buộc để qua chương 1 |
| Qua chương 1 cần đơn hướng dẫn, van, loot Scrapmaw và vật liệu động cơ | LOCKED | D-C1-01, D-C1-03 | `chuong-1.md` 1. Tiến trình |
| Không khóa chương bằng số ngày, số phiên bán, Hạng cảng hay nâng cấp | LOCKED | D-ECO-01, D-ECO-02, D-C1-19 | `kinh-te-tien-trinh.md` 2.4 Tiến trình và qua chương |
| Van 2.000 Tally | PROTOTYPE | GD-SRC-01 | `kinh-te-tien-trinh.md` 3.1 Chi phí bắt buộc để qua chương 1 |
| Nâng cấp Oxy 930, Cargo 930, Thruster 650 Tally | PROTOTYPE | GD-SRC-01 | `kinh-te-tien-trinh.md` 3.2 Chi phí tùy chọn ở chương 1 |
| Vật liệu bắt buộc của chương 1 phải nhiều hơn mức 53 kg cũ | LOCKED | D-GDD-05 | `kinh-te-tien-trinh.md` 3.1 Chi phí bắt buộc để qua chương 1 |
| Bộ số chương 1 ở `config/chuong-1/`: giá, công thức, giây chế, rơi đồ, 95,8 kg vật liệu | PROPOSED | P-GDM-15 | `kinh-te-tien-trinh.md` 3.3 Giá bán sản phẩm |

## 11. Truyện và nhân vật phụ

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Solace là thông tin mồi. Game không tới Solace. Kết mở, dành cho phần sau | LOCKED | 2026-11-20 | `cot-truyen.md` 2.8 Kết game |
| Phản diện là Daskel, tên độc tài đảo chính. Sevra là người thừa kế, giả làm thương nhân | LOCKED | 2026-11-20 | `cot-truyen.md` 2.4 Bối cảnh |
| Mỗi trạm con có 4 buồng ngủ đông. Chơi N người thì N người tỉnh dậy, buồng còn lại hỏng | LOCKED | 2026-11-20 | `cot-truyen.md` 2.7 Cảnh tỉnh dậy, người vào sau, người rời phiên |
| Buồng của người đã mất đóng nắp thành hòm có biển tên | LOCKED | 2026-11-26 | `cot-truyen.md` 2.7 Cảnh tỉnh dậy, người vào sau, người rời phiên |
| Người vào phiên sau là người sống sót vớt về. Người rời thì nhân vật ở lại trạm | LOCKED | 2026-11-20 | `cot-truyen.md` 2.7 Cảnh tỉnh dậy, người vào sau, người rời phiên |
| Thứ tự chương 1: Ingrid, Linh, đơn hướng dẫn, rồi mới tới Scrapmaw | LOCKED | D-C1-01, D-C1-02, D-C1-05 | `cot-truyen.md` 2.5 Năm chương |
| Giọng truyện nghiêm, hài nhẹ đến từ tính cách nhân vật | LOCKED | 2026-11-20 | `cot-truyen.md` 13. Voice sheet |
| Nhân vật người chơi không có lời thoại riêng | PROPOSED | GD-079 | `cot-truyen.md` 2.6 Nhân vật truyện |
| Mọi cảnh bỏ qua được. Ngoài không gian chỉ có radio một dòng, không dừng điều khiển | PROPOSED | GD-SRC-01 | `cot-truyen.md` 2.1 Luật |
| Truyện đi một đường, không lựa chọn hội thoại, một kết | PROPOSED | GD-SRC-01 | `cot-truyen.md` 2.1 Luật |
| Ingrid và Linh đứng ở khoang của mình trên trạm, lại gần thì nói chuyện được | PROPOSED | GD-136 | `cot-truyen.md` 2.1 Luật |
| Thẻ tên buồng ngủ đông ở Cinder thuộc MVP, không bắt buộc nhặt | LOCKED | 2026-12-24 | `cot-truyen.md` 2.5 Năm chương |

## 12. Hình ảnh, camera và ánh sáng

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Unity dựng cảnh 3D. Camera isometric Rotation (45, 45, 0), orthographic, người chơi không xoay được | LOCKED | 2026-12-20 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Nhân vật người chơi là model 3D. Công trình, vách, xác tàu, đồ vật là hình 2D | LOCKED | 2026-12-24 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Vũ khí và dụng cụ đang cầm trên tay là model 3D. Icon, cửa hàng, đồ rơi vẫn là tranh 2D | LOCKED | 2026-12-25, GD-122 | `DECISIONS.md` 2026-12-25: Đi bộ trong trạm, ánh sáng và bóng |
| NPC, thương nhân, Driftlife, Scrapmaw là 2D. Đây là cách GDM hiểu, Lead chưa nói riêng từng nhóm | PROPOSED | 2026-12-24 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Model 3D vẽ ra ảnh trong suốt rồi đặt vào cảnh như một sprite, để che đúng với hình 2D | PROPOSED | 2026-12-24 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Camera cỡ khung 5,7 ngoài không gian và trong Cinder | PROPOSED | 2026-12-24 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Cảng cỡ khung 6,5 để thấy cả ba tàu | PROPOSED | 2026-12-24 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Phòng nhỏ trong trạm cỡ khung 5,1, đổi khung trong 0,9 giây | PROPOSED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Đi bộ trong trạm, ánh sáng và bóng |
| Trúng Tether và kéo thì camera phóng dần vào để thấy gồng sức. Chỉ là hình | LOCKED | GD-131 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Cầm Rifle ngắm gần mép màn thì camera trượt về phía con trỏ, tối đa 4 u | PROPOSED | GD-116 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Năm lớp hình L0 tới L4. Chỉ L1 có luật chơi. Lớp khác không va chạm, không chặn đạn, không đổi AI | LOCKED | D-MAP-01 | `do-sau-thi-giac.md` 4.1 Chỉ L1 có gameplay |
| L0 được che kẻ địch chưa ra đòn. Người chơi, báo đòn, hazard, cứu người, mục tiêu luôn đọc được | LOCKED | D-MAP-01 | `do-sau-thi-giac.md` 4.2 L0 che khuất |
| Độ phủ, sương, parallax, bóng, trần 15% màn của L0 | PROTOTYPE | D-MAP-01 | `do-sau-thi-giac.md` 3. Năm lớp |
| Càng xa trạm càng tối, bụi càng dày. Chỉ đổi hình, không đổi tầm nhìn hay độ khó | LOCKED | 2026-12-25 | `do-sau-thi-giac.md` 5.1 Càng xa trạm càng tối |
| Sinh vật ở lớp sâu chỉ là hình, không bắn hay bắt được | LOCKED | D-MAP-01, GD-132 | `do-sau-thi-giac.md` 4.4 Chống rối mắt |
| Vật ngoài không gian dập dềnh. Hình động, vị trí mô phỏng và va chạm đứng yên | PROTOTYPE | 2026-12-24 | `do-sau-thi-giac.md` 4.4b Vật trôi và dập dềnh |
| Có khối tối, khối sáng, nguồn sáng, bóng cho cả game. Thêm nguồn lập lòe xen nguồn tĩnh | LOCKED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Đi bộ trong trạm, ánh sáng và bóng |
| Đèn chớp không quá 3 lần mỗi giây trên mảng rộng, tối đa 4 nguồn chớp mỗi khung | PROPOSED | GD-126 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Mỗi phòng có một vật chính nói lên chức năng. Phòng và bến có lớp máy móc, màn hình, đèn | LOCKED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Bối cảnh cho map và phòng, ưu tiên cao nhất |
| Camera ở đâu cũng kín hình, dừng ở biên cảnh | LOCKED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Bối cảnh cho map và phòng, ưu tiên cao nhất |
| Việt cao 1,0 u, Niamh 0,94 u. Mặt, dáng, trang phục theo bộ hình mới của artist | LOCKED | 2026-12-24, 2026-12-25 | `ho-so-nhan-vat.md` 2b.1 Nhân vật người chơi |
| Trong trạm mặc đồ trong trạm. Qua Cửa khí mới đổi đồ ngoài | LOCKED | 2026-12-24 | `ho-so-nhan-vat.md` 2b.1 Nhân vật người chơi |
| Hình tách từ concept chỉ dùng tạm cho bản web. Asset thật vẽ lại, giao file nhiều lớp | LOCKED | 2026-12-23, 2026-12-24 | `DECISIONS.md` 2026-12-24: Dựng Demo trên web |

## 13. Giao diện

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Hướng giao diện "khí cụ cứu hộ": thiết bị bám quanh mép màn, vùng giữa trống | LOCKED | D-UI-01 | `ux-ui.md` 2.14 Bố cục màn và hình giao diện |
| Chất liệu theo bộ đồ nhân vật: khung trắng ngà, viền mực, nút cam | LOCKED | 2026-12-24 | `ux-ui.md` 2.14 Bố cục màn và hình giao diện |
| Tọa độ, cỡ, mã màu của giao diện | PROPOSED | D-UI-01, 2026-12-24 | `ux-ui.md` 2.14 Bố cục màn và hình giao diện |
| Phông Montserrat | LOCKED | 2026-12-24 | `ux-ui.md` 2.14 Bố cục màn và hình giao diện |
| Logo là ảnh Lead gửi, không vẽ lại | LOCKED | 2026-12-23 | `DECISIONS.md` 2026-12-23 - Chốt logo game |
| Người chơi luôn đi với màu và hình slot. Trên HUD, cyan chỉ cho Oxy của mình | LOCKED | 2026-12-23 | `ux-ui.md` 2.1 Luật chung của giao diện |
| Có Minimap và World Map. Sương chỉ phủ trên bản đồ. Khám phá dùng chung cả nhóm | LOCKED | D-EXP-49 | `ux-ui.md` 2.6c World Map và Minimap |
| Bản đồ không đánh dấu tài nguyên, sinh vật thường, không chỉ đường | LOCKED | D-EXP-49 | `ux-ui.md` 2.6c World Map và Minimap |
| Không có mũi tên mép màn chỉ về Ember và Beacon | LOCKED | 2026-12-23 | `ux-ui.md` 2.6 HUD ngoài không gian |
| World Map phóng to, thu nhỏ được | LOCKED | GD-124 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Boss không có bảng phase và số neo đã phá | LOCKED | D-EXP-30, 2026-12-23 | `ux-ui.md` 2.6 HUD ngoài không gian |
| Home và Tạm dừng đặt vào giữa màn. Lúc dừng thì ẩn HUD | LOCKED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Tạm dừng vào giữa, Cài đặt làm lại |
| Cài đặt bản 3: phần Hình ảnh, Điều khiển, Hỗ trợ. Không có chỉnh khung nhìn, không hiện số khung hình | LOCKED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Lead duyệt Cài đặt bản 3 |
| Từ 2 người có thêm màn tổng kết chuyến của cả nhóm | LOCKED | 2026-12-23 | `ux-ui.md` 2.2 Bản đồ màn |
| Màn mở game có tranh và thanh tải. Ba cảnh không có nhân vật, đổi ngẫu nhiên | LOCKED | GD-134 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Ngủ thì có màn chuyển ngày, bỏ qua pha thì có dải báo. Luật ngủ giữ nguyên | LOCKED | GD-134 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Bảng phím mặc định cho bàn phím và tay cầm. Mọi phím gán lại được, trừ Esc và Start | PROTOTYPE | GD-SRC-01 | `ux-ui.md` 2.9 Input |

## 14. Âm thanh và nhạc

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Hai bài gốc bản A: `BGM_Station_Day` và `BGM_Wake_Near` | LOCKED | 2026-12-26 | `am-nhac.md` Hiện hành |
| Một chủ đề bốn nốt, nhạc chia lớp theo khu và tình huống, có khoảng lặng, câu nhấn | PROPOSED | GD-140 | `am-nhac.md` 2. Năm cách tạo chiều sâu |
| Nhạc trạm thêm nhạc cụ theo từng khoang đã sửa | PROPOSED | GD-140 | `am-nhac.md` 2.2 Lớp nhạc theo tình huống |
| Lớp Nhà nghe rõ dần khi về gần Ember. Oxy thấp thì nhạc rút đi | PROPOSED | GD-140 | `am-nhac.md` 2.4 Oxy thấp thì nhạc rút đi |
| Game tự chơi nhạc từ danh sách nốt. Không kịp thì xuất từng lớp ra file cho Unity | PROPOSED | GD-140 | `am-nhac.md` 6. Ràng buộc kỹ thuật |
| Giữ tiếng thép oằn mình, va xa ở nền ngoài không gian và tiếng thở trong mũ | LOCKED | 2026-12-26 | `am-nhac.md` 1. Mục đích và cảm giác |
| Có SFX và lồng tiếng | LOCKED | GD-127, GD-128 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Lồng tiếng AI, một giọng Ngọc Huyền của VieNeu cho mọi vai, phân biệt bằng cao độ và tốc độ | LOCKED | 2026-12-26 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Kịch bản chương 1 có 38 câu. Không có câu trạm báo quái tới gần | PROPOSED | GD-128 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |
| Khung thoại hiện tên gốc, giọng đọc tên tiếng Anh theo phiên âm | LOCKED | 2026-12-25 | `DECISIONS.md` 2026-12-25: Bay ngoài không gian chậm lại 20% |

## 15. Co-op

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Mọi người online Ready mới xuất phát. Đi cả nhóm, về cả nhóm | LOCKED | D-EXP-65, D-EXP-56 | `nguoi-choi.md` 2.9 Đi chuyến, vào sau và rời phiên |
| Bấm Ready thì bảng thu gọn lên HUD. Đổi trang bị hoặc rời Cửa khí thì hủy Ready | LOCKED | D-UX-01 | `ux-ui.md` 2.7 Cảng và trạm |
| Host mời được người treo máy ra. Người đó vào lại được | LOCKED | D-GDD-06 | `ky-thuat.md` 2.2b Co-op trong Expedition |
| Người thoát trước giữ đồ, ngừng hao Oxy, chờ hoặc xem đồng đội. Không quay lại, không dùng trạm | LOCKED | D-EXP-59, D-EXP-56 | `nguoi-choi.md` 2.10 Thoát chuyến |
| Người chết xem theo camera đồng đội còn sống, không tương tác | LOCKED | D-EXP-57 | `ky-thuat.md` 2.2b Co-op trong Expedition |
| Cứu người ngạt bằng Chia Oxy liên tục. Đồng hồ ngạt chỉ dừng khi Oxy đang thật sự chuyển | LOCKED | D-EXP-60 | `nguoi-choi.md` 2.3.2 Co-op |
| Ngạt 12 giây, tầm chia 1,5 u | PROTOTYPE | GD-SRC-01 | `nguoi-choi.md` 2.3.2 Co-op |
| Chung cả nhóm: kho, Tally, Blueprint, công thức, truyện, nâng cấp Suit, Oxy, Thruster, Cargo | LOCKED | D-EXP-43, D-EXP-63 | `00-khung-game.md` 6 Co-op |
| Riêng từng người: vũ khí, dụng cụ, cấp của chúng, Loadout | LOCKED | D-EXP-43, D-EXP-63 | `00-khung-game.md` 6 Co-op |
| Ai cũng dùng được kho và ví chung, không biểu quyết. Host trừ đúng một lần | LOCKED | D-EXP-64 | `ky-thuat.md` 2.2 Ai nắm quyền trạng thái nào |
| Nhiều người đánh chung một node thì cộng damage. Loot không nhân theo số người | LOCKED | D-EXP-14 | `ky-thuat.md` 2.2b Co-op trong Expedition |
| Mỗi nhóm nội dung có hệ số số người riêng, không nhân đều. Fabricator không nhanh hơn | LOCKED | D-EXP-51, D-EXP-61, D-TRADE-23 | `map.md` 3.8 Hệ số số người |
| Hai người: tài nguyên và Driftlife nhân 1,30 | PROTOTYPE | GD-SRC-01 | `map.md` 3.8 Hệ số số người |
| Mất kết nối giữ chỗ 15 giây, quá hạn thì tính là thất bại | LOCKED | P-GDM-07 | `ky-thuat.md` 2.3 Vào phiên, rời phiên, mất kết nối |
| Người vào giữa chuyến thì chờ tới khi chuyến kết thúc | PROTOTYPE | GD-SRC-01 | `ky-thuat.md` 2.3 Vào phiên, rời phiên, mất kết nối |
| Chơi một mình tạm dừng được. Từ 2 người không có tạm dừng chung | PROTOTYPE | GD-SRC-01 | `00-khung-game.md` 6 Co-op |

## 16. Kỹ thuật

| Quyết định | Nhãn | Mã hoặc ngày | Đọc thêm ở |
|---|---|---|---|
| Số soạn ở Google Sheet Master Config và Config Editor. Unity đọc JSON đã publish, không đọc Sheet lúc chơi | LOCKED | GD-CONFIG-01 | `master-config.md` 2.1 Đường đi của một con số |
| Sheet GDD giữ luật, Master Config giữ số. Lệch số thì theo Master Config | LOCKED | D-GDD-08 | `master-config.md` 2.9 Hai Google Sheet, mỗi cái giữ gì |
| Ghi đè theo thứ tự: gốc, chương, vùng, pha, vùng cộng pha, co-op | PROPOSED | I-CFG-02 | `master-config.md` 2.4 Ghi đè theo phạm vi |
| Host nắm quyền, listen server, không máy chủ riêng, không chuyển host | PROPOSED | GD-SRC-01 | `ky-thuat.md` 2.2 Ai nắm quyền trạng thái nào |
| Mỗi thao tác đổi tài sản là một giao dịch có mã riêng. Gửi lại cùng mã thì host không làm lần hai | PROPOSED | GD-SRC-01 | `ky-thuat.md` 2.2 Ai nắm quyền trạng thái nào |
| Host tính seed, mọi máy tự dựng cùng một map, so hash trước khi vào chuyến | PROPOSED | I-CFG-03 | `ky-thuat.md` 2.9 Sinh map theo seed |
| Tự lưu sau mỗi chuyến, sau Giờ giao thương và lúc ngủ. Không có lưu tay | PROTOTYPE | GD-SRC-01 | `ky-thuat.md` 2.3b Lưu |
| Physics 3D trên mặt phẳng XZ, khóa trục y. Mạng chỉ gửi x, z | PROPOSED | GD-SRC-01 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Thứ tự che trong một lớp theo điểm chân: vật có X + Z nhỏ hơn vẽ sau | PROPOSED | GD-SRC-01 | `ky-thuat.md` 2.6 Camera isometric và dựng cảnh |
| Mã nhân vật, khoang, tàu, loài, mốc truyện giữ nguyên. Dụng cụ và sản phẩm bán đã đổi mã, mã cũ không dùng lại | LOCKED | P-GDM-01, P-GDM-02 | `00-khung-game.md` 8b. Bảng đổi ID |

## Đã bỏ, đừng làm theo

Những thứ từng có trong GDD cũ, tài liệu trong repo Unity hoặc code Unity cũ. Mỗi hàng đã đối chiếu với GDD hiện hành.

| Đã bỏ | Nay là | Nguồn |
|---|---|---|
| Túi tính bằng Khối, phạt tải khi đầy | Cargo tính bằng kg, không phạt | D-EXP-02, D-EXP-18 |
| Súng lưới, Lao từ hay Harpoon, Dùi xung hay Stun Baton, Súng gây mê cũ, Lồng mẫu | Plasma Tether để bắt, Stasis Gun làm tê liệt | D-EXP-15, D-C1-15 |
| Ngưỡng choáng, thanh Choáng, trạng thái Bất lực để bắt | Bắt theo HP còn lại và sức bắt. Tê liệt tính bằng giây | D-EXP-16, D-EXP-28 |
| Một dụng cụ khai thác chung TOL-102 | Mining Drill, Thermal Cutter, Salvage Cutter | D-EXP-13 |
| Dụng cụ yếu vẫn đào được nhưng chậm gấp 4 | Yếu hơn độ cứng thì không đào được | D-EXP-12 |
| Đai dụng cụ 3 đến 5 ô, nâng cấp số ô | Toolbelt 4 ô suốt game | D-EXP-40 |
| Tối đa 2 chuyến mỗi ngày, bán hàng được từ đầu ngày | Ba pha Sáng, Chiều, Tối. Bán hàng chỉ ở pha Tối | R02-DAY |
| Đóng kiện, đóng thùng, bơm khí, danh mục bán, đơn đặt trước, bảng tàu | Fabricator chế theo đơn, giao từng sản phẩm. Menu chọn trước phiên | D-TRADE-01, D-TRADE-08, D-TRADE-14 |
| Sơ cứu: giữ F 3 giây để cứu người ngạt | Chia Oxy liên tục | D-EXP-60 |
| Chơi một mình vẫn có thời gian Ngạt | Chơi một mình thì Oxy về 0 là thất bại ngay | D-EXP-06 |
| Ghim sẵn một món để giữ khi thất bại | Chọn 1 đơn vị lúc thất bại | D-EXP-07 |
| Nhặt tự động, đồ thả biến mất sau 30 giây | Nhặt tay, đồ thả nằm tới hết chuyến | D-EXP-09, D-EXP-41 |
| Vạch "đủ về", ước lượng Oxy để về | Chỉ cảnh báo theo ngưỡng | D-EXP-05 |
| Máy quét xung hiện tài nguyên và sinh vật | Gỡ, không thay | P-GDM-05 |
| Phí cứu hộ, nợ khi thất bại | Không mất Tally | I-C1-12, D-EXP-07 |
| Vé tấn công giới hạn số con được đánh cùng lúc | Mỗi con tự đánh theo AI | D-EXP-25 |
| Xua Scrapmaw thay vì hạ | Chỉ có một cách thắng | D-C1-10 |
| Mẫu mô sinh học dùng chung SMP-101, 201, 301 | Mẫu chết riêng từng loài | D-C1-11 |
| Người cứu về hôm sau mới tỉnh | Tỉnh ngay trong ngày | D-ST-05 |
| Hạng cảng mở linh kiện động cơ | Linh kiện mở theo truyện | D-ECO-01 |
| Chế qua đêm, Xưởng cấp 2, Kho cấp 2 | Chế xong ngay. Kho không giới hạn, không có bậc | D-ST-01, D-ST-03 |
| Cửa khí là lối về duy nhất | Recovery Corridor dọc rìa gần và Recall Beacon | D-EXP-08, D-EXP-45 |
| Chunk có tường nối cửa, hai chunk kề phải khớp cổng | Không lộ mối nối, chunk đặt nghiêng, bộ ghép không xét khớp cổng. Ô 40 x 24 u vẫn dùng | D-EXP-47, 2026-12-24 |
| Map chữ nhật 160 x 72, 240 x 96, 480 x 192 u | Map có hình dáng, ba vũng nối bằng hẻm | 2026-12-24 |
| Tường tàng hình ở rìa map | Bay lố thì bị đẩy vào. Phía đông vẫn là Rạn vụn va chạm cứng | 2026-12-24 |
| Góc nhìn ngang, mặt cắt trạm, top-down 45 độ | Isometric (45, 45, 0) ở mọi nơi | 2026-12-20 |
| Cảng nằm ngang màn | Cảng xoay chéo như mọi phòng | P-GDM-04 |
| Nhân vật là sprite 2D nhiều hướng | Model 3D | 2026-12-24 |
| Trạm là menu bấm chọn khoang | Đi bộ trong trạm | 2026-12-24 |
| Bốn nhân vật có vai trò hay kỹ năng riêng. PC-1 tên Noor Haddad | Bốn người ngang nhau. PC-1 là Nguyễn Việt | 2026-11-25 |
| Tới được Solace ở cuối game | Solace là mồi, kết mở | 2026-11-20 |
| Khung Figma cũ, ảnh UX V2, wireframe PNG làm mẫu giao diện | Dựng theo `ux-ui.md` | 2026-12-23 |

**Chữ và số cũ còn sót trong tài liệu.** Gặp thì theo cột phải.

| Chỗ còn sót | Theo đúng là | Vì sao |
|---|---|---|
| `nguoi-choi.md` 3 Tham số, và cột Effect của UPG-THR-1 trong `UpgradeLevel.csv`: tốc độ 6 và 6,5 u/s | 4,8 và 5,2 u/s | `ThamSoDon.csv`, Lead giảm 20% ngày 2026-12-25 |
| `so-hien-hanh.md`: mật độ Driftlife 35%, hệ số 0,6, 0,8, 1,4 | 69%, hệ số 0,8, 0,8, 1,05 | `ThamSoDon.csv`, GD-125 |
| `ho-so-nhan-vat.md` 2b.1: một câu ghi Niamh 0,80 u | 0,94 u | Bộ hình mới, 2026-12-24 |
| `00-khung-game.md`, `ky-thuat.md`: ngoài nhân vật thì mọi asset là 2D | Món đang cầm trên tay cũng là 3D | Lời Lead 2026-12-25, GD-122 |
| `ky-thuat.md` 2.6: cả trạm dùng khung 5,7 | Phòng nhỏ 5,1 | 2026-12-25 |
| `ky-thuat.md` 2.9: 12 x 8 chunk | 12 x 14, dùng 144 ô | `map.md` 3.1 |
| `master-config.md` 2.9: vai hai Sheet chờ Lead xác nhận | Đã LOCKED | D-GDD-08 |

## GDM đã trả lời, 2026-12-26

| Câu hỏi | Trả lời |
|---|---|
| Camera cỡ khung 5,7 đã chốt chưa | Đã chốt, LOCKED. Phòng nhỏ trong trạm 5,1, Cảng 6,5 |
| Có làm la bàn chỉ tới Beacon không | Không. Chỉ dùng minimap. Playtest thấy người chơi hay lạc thì xét lại |
| Thử sinh map mấy lần trước khi dùng map dự phòng | 20 lần, theo bản web |
| Thư viện mạng | Netcode for GameObjects, theo repo The-Novent. Dev muốn đổi thì nêu lý do và chi phí |
| Ba tranh màn mở game vẽ bằng AI có dùng luôn không | Dùng để dựng game. Trạng thái hình là tạm, bản bán ra có vẽ lại hay không do Huy quyết sau |

## Chờ Lead

| Câu hỏi | Tạm thời |
|---|---|
| Sinh vật cùng loài to nhỏ khác nhau 0,88 tới 1,12 (bản web đang làm) hay cùng một cỡ (D-EXP-36, LOCKED) | Làm cùng một cỡ. Để sẵn một biến lệch cỡ, mặc định 0 |
