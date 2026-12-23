# Kế hoạch và scope Concept Art - The Novent

Cập nhật 2026-12-02. Người soạn: Art Leader. **File chính về scope và kế hoạch Concept Art. Phiên mới hoặc phiên vừa nén đọc file này đầu tiên.** File khác ghi khác về scope hay kế hoạch thì theo file này.

**Cập nhật 2026-12-23:** GDD đổi theo gói bàn giao 22/12 và camera isometric đã được Lead chốt 2026-12-20. Trạng thái việc, thứ tự làm và concept nào hết hiệu lực nay nằm ở `production/BACKLOG.md`. Chỗ nào ở dưới trái file đó thì theo file đó: K16 (danh sách dụng cụ), K18 (mặt bằng Ember), K14 (hai cách kết), K02 (dáng Ember), K13 (cửa Cinder), mục 0 và mục 8 (camera, dừng vẽ). Style v6 ở mục 0, 8c, 8d cũng đã thay: theo `projects/the-novent/style-guide.md`.

## 0. Trạng thái

| Mục | Giá trị |
|---|---|
| Scope | **Đã chốt 2026-12-02: scope đợt 1**, 6 nhóm, 15 mục, khoảng 35,7 ngày công họa sĩ cộng turnaround chưa ước, chưa tính vòng sửa. Ngày 2026-12-02 thêm K20 nền map Vành đai ngoài (3 ngày). Ngày 2026-12-02 rút K17 (hazard, 1 ngày) sang đợt sau, thêm turnaround 4 góc cho Việt và Niamh |
| Nhân vật | **Nam: Nguyễn Việt. Nữ: Niamh Doyle** |
| Vẽ | **Đã mở gen concept đợt 1 theo style v6 ngày 2026-12-02, trừ SF1 đến SF3** (chờ chốt camera). Mẫu style: `C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png` (mục 8c). 7 phiên gen chạy song song, mỗi phiên một nhóm (mục 8d). Ảnh chỉ commit sau khi người dùng duyệt từng nhóm. Vẫn không dùng ảnh hay bản nháp cũ làm ref. Không vẽ, không sinh ảnh, không mở ảnh hay bản nháp cũ làm ref. Không lấy ý hay dựng lại chúng từ prompt, log, script, file mô tả hay lịch sử Git. Chốt scope **không phải** lệnh vẽ |
| Nguồn được dùng | Chữ trong GDD. Hai ảnh ref style người dùng gửi trong chat ngày 2026-12-02 (mục 8b), **chỉ để phân tích cách vẽ**. Ảnh, style khác chỉ dùng khi người dùng xác nhận rõ |
| Việc kế tiếp | Người dùng duyệt ảnh của từng nhóm gen ở mục 8d. Chốt camera rồi mới gen SF1 đến SF3. PO vẫn chưa xác nhận |
| Nhánh | `feature/artist`. Trạng thái commit và push xem bằng `git status` và `git log` |

Đường dẫn art tính từ `art/`. GDD ở `../projects/game-moi/gdd/`, bản trên `feature/artist`. Game Story đã so với Google Sheet ngày 2026-12-02, khớp nội dung. GDD trên nhánh `claude-cty` cũ hơn, không dùng.

## 1. Scope đã chốt

| Nhóm | Mã | Đầu ra | Ngày |
|---|---|---|---|
| **Nhân vật** | K08 | Việt và Niamh. Mỗi người: đồ ngoài, đồ trạm, 4 biểu cảm chính, idle riêng, mảnh bộ đồ MVP | 2,5 |
| | K08T | Turnaround 4 góc cho Việt và Niamh. Thêm ngày 2026-12-02 theo người dùng, trước nằm ngoài scope | Chưa ước |
| **Trạm Ember và Cinder** | K02 | Họ Seed Station: module chung, vỏ ngoài Ember và Cinder. Tô đen vẫn nhận ra cùng họ nhưng khác trạm | 2 |
| | K03 | Buồng ngủ đông và hòm, 4 trạng thái: đang mở, còn chạy, về trạm, hòm. Biển tên để trống, chữ do game đặt | 0,75 |
| | K18 | 8 khoang Ember: phác khối lúc hỏng và hoạt động, 1 quy tắc chung cho lúc đang nâng cấp | 2 |
| | K13 | Cinder: lối vào, khoang ngủ đông C3, khoang máy C6. C5 dùng lại kit C3, chỉ đổi bố trí | 2,5 |
| **Vũ khí (GDD gọi là dụng cụ)** | K16 | 7 món MVP. 4 món cầm tay: Dụng cụ khai thác, Lao từ, Dùi xung, Súng lưới. 3 món khác: Lồng mẫu, Bộ kích nguồn, Lưới cuộn | 1,5 |
| **Vật phẩm** | K19 | Quy tắc icon, 12 icon mẫu (2 cho mỗi nhóm trong 6 nhóm), 4 ký hiệu bậc hiếm | 1,5 |
| | K04 | Vật kể chuyện STY-101, STY-102, STY-111, STY-601. Dấu chung của vật manh mối. Recall Beacon | 0,75 |
| **Driftlife** | K09 | Driftmoth, Skitter Ray, Sting Krill, Arc Eel: thiết kế mới thành một bộ, có dáng báo đòn nếu loài đó có đòn | 2,5 |
| | K14 | Boss Scrapmaw: 2 pha, tín hiệu báo đòn, 2 cách kết (bị hạ, bị xua đi) | 1,5 |
| **Bối cảnh** | K10, K11, K12 | 3 cảnh hoàn chỉnh 1920x1080: SF1 Vành đai ngoài, SF2 Ember hỏng, SF3 Ember đã sửa. SF3 chỉ gồm thiết kế Ingrid cơ bản cho cảnh đó | 14,2 |
| | K20 | Nền map Vành đai ngoài: các lớp nền (xa, giữa), kit mảnh vỡ trang trí, 1 ảnh ghép thử 1920x1080. Thêm ngày 2026-12-02 theo người dùng: "chưa có phần vẽ bối cảnh background map" | 3 [GIẢ ĐỊNH] |
| **Ghép trọn bộ** | - | Trang so sánh, trang trình Lead | 1 |
| **Tổng** | 15 mục | | **35,7 + K08T** |

**Phủ 29 trên 62 dòng Assets MVP cần định hướng hình** (số đếm trước khi rút K17, cần đếm lại các dòng hazard). Một số dòng mới có một phần (39, 40, 42, 64, 66). Các dòng (STT): 1, 4, 5, 10 đến 16, 30 đến 36, 39 đến 45, 47, 49, 64 đến 66. "Phủ" nghĩa là đủ hướng để vẽ tiếp, không phải asset đã xong.

### Để lại đợt sau, chưa làm

| Phần | Gồm |
|---|---|
| Nhân vật phụ | Tờ thiết kế Ingrid, Linh, Tikko. Jonas và Mei |
| Cảng | Cảnh giờ giao thương (SF4), cửa neo, ô quầy, Loose Bolt, Tàu vội. Riêng khoang Cảng có phác khối ở K18 |
| VFX, UI | Ngôn ngữ VFX, hướng UI. Nên chốt trước bản chơi thử có hình |
| Color script | K01, 9 khung chương 1. Đã dừng |
| Hazard | K17: Mảnh trôi, Cáp chập, Ống xì lúc thường và lúc báo trước, Rạn vụn lúc chặn và lúc mở. 1 ngày công. Rút tạm ngày 2026-12-02 (người dùng: "Bỏ nhóm 5 hazard ra tạm khỏi Concept Art"). Ảnh đã gen ở `C/06-moi-truong/v6-k17/` giữ trên máy, không commit |

**Ngoài scope:** mọi thứ Sau MVP, trừ Niamh (chốt riêng). Hình theo từng hướng ngoài turnaround K08T, hoạt ảnh, rig, sprite, tile, đủ 43 icon MVP, model 3D, art marketing.

**Khóa scope:** thêm mục thì bỏ mục có ngày công tương đương, hoặc PO duyệt tăng ngày. Ý mới ghi vào đợt sau.

## 2. Hai nhân vật

Nguồn: `he-thong/ho-so-nhan-vat.md` mục 2b.1, `he-thong/cot-truyen.md` mục 2.6. Tỉ lệ chung khoảng 5,5 đầu, thân gọn khỏe, đồ dày có vết mòn, vá, bẩn.

| | Nguyễn Việt (PC-1) | Niamh Doyle (PC-4) |
|---|---|---|
| Cơ bản | Nam, Việt Nam, khoảng 29 tuổi, 1,0 u | Nữ, Ireland, khoảng 36 tuổi, 0,98 u, không cao hơn Việt |
| Vai, tính cách | Người truyền lửa. Nhiệt huyết, lạc quan lì, làm trước nghĩ sau | Bộ não. Cẩn thận, hay lo, lên kế hoạch trước |
| Khối, dáng | Khối tròn, dáng chuẩn làm mốc | Khối tam giác, cao mảnh, vai hẹp, chân tay tỉ lệ thường |
| Ngoại hình | Da sáng ngả vàng nhạt. Tóc đen ngang vai, búi gọn dưới mũ | Da sáng có tàn nhang. Tóc nâu đỏ, đuôi thấp gọn trong mũ |
| Nét mặt thường | Mắt sáng và thẳng, cười nửa miệng, cằm hơi ngẩng | Mặt mềm, mày hơi nhíu, mắt liếc như đang tính, nhìn xuống khi bị khen |
| Đồ ngoài | Cam `#F26B1D` và xám than. Mũ tròn có ăng-ten chữ L bên phải, bình Oxy vuông ngang rộng, găng dày, đai chéo ngực | Hồng tím `#D6309B` và xám. Mũ đáy phẳng, kính vát góc, bình Oxy nghiêng trên vai, túi dụng cụ hông |
| Đồ trong trạm | Xám than, mảng màu slot ở vai và ống tay | Xám than, mảng màu slot ở vai và ống tay |
| Idle | Đấm nhẹ nắm tay vào lòng bàn tay, vươn vai rồi ngẩng nhìn ra xa | Liếc đồng hồ Oxy, gãi gáy khi thấy mình bị nhìn, rồi xoay vai |

- **Hình slot là icon UI**, không phải khối thân: Việt ○, Niamh ◇. Hai người cùng chỉ số, cùng kỹ năng. Không chi tiết nào gợi vai gameplay.
- **Kiểm màu Niamh:** tương phản với nền `#1E1C3D` là 3,69:1, trên mức chặn 3:1 nhưng bị **cảnh báo**. Cặp Việt và Niamh khi mô phỏng mù màu có delta E nhỏ nhất 10,4 (tối thiểu 10), **sát ngưỡng**. Tách Niamh bằng dáng, viền sáng và độ sáng, rồi thử trong cảnh. Không tự đổi mã màu.
- **Không dùng hồng tím gần màu Niamh cho Driftlife**, nhất là Sting Krill.
- **Lệch GDD:** MVP đang có Việt và Jonas, Niamh là Sau MVP. Khi được Lead đồng ý, GDM rà chéo và cập nhật mọi chỗ ghi preset MVP, trong đó có `ho-so-nhan-vat.md`, `cot-truyen.md`, tab GAME STORY, Player, Assets và MVP Criteria Checklist. Phòng Art không tự sửa. Jonas không bị bỏ khỏi game.
- **SF1 đến SF3 là cảnh chơi đơn của Việt**, không vẽ Niamh. Ở Ember, buồng của Niamh là một trong 3 hòm.

## 3. Game Story nói gì với người vẽ

| Điều trong truyện | Nghĩa với hình |
|---|---|
| Cradle, tàu mẹ của loài người, nổ ở The Scattering và thành bãi vỡ The Wake | Xác tàu trong The Wake là đồ của loài người, cùng một gốc thiết kế |
| **Ember và Cinder cùng là Seed Station**, mỗi trạm 4 buồng ngủ đông | Hai trạm dùng chung module. Nhìn Cinder phải thấy "Ember cũng có thể thành thế này" |
| Ember hỏng nặng nên thức muộn nhiều năm | Tối, cũ, mòn, vá. Không trắng sạch như phòng thí nghiệm |
| Chơi đơn: 1 buồng mở và 3 buồng đã thành hòm có biển tên | Hòm có nắp kim loại kín. Mất mát kể bằng hòm, không vẽ xác người |
| Khoang sửa xong thì sáng lên | Ánh ấm là phần thưởng. Khoang chưa sửa không ngập ánh cam |
| Driftlife là sinh vật bản địa. Scrapmaw đang giữ tổ, xua đi được | Vẽ như động vật trong môi trường sống, không phải quái vật ác |
| Nền nghiêm, hài nhẹ | Không hài ở cảnh tỉnh dậy và cảnh gặp buồng tắt |

Mốc liên quan tới scope (hình lấy từ GDD, ánh sáng là đề xuất của art):

| Mốc | Hình cần có | Ánh sáng |
|---|---|---|
| C1.1 Tỉnh dậy | 1 buồng mở, hơi lạnh, 3 hòm, bãi vỡ xoay bên ngoài | Tối và lạnh nhất. Chỉ lòng buồng mở có ánh yếu |
| C1.2 Neo trạm | Bãi vỡ ngừng xoay, đèn trạm sáng thêm | Điểm ấm đầu tiên ở Khoang neo |
| C1.3 Một trạm khác | Lối vào Cinder. Vỏ Cinder thấy được từ Ember Mooring | Xác tàu tối, đèn nháy riêng |
| C1.4 Người đầu tiên | Buồng còn chạy có đèn nhịp chậm, khác hẳn hòm. Về trạm thì đèn đổi màu | Nhịp sáng của buồng nổi nhất |
| C1.6 Người thứ hai | **Hai thời điểm riêng:** trận Scrapmaw ở C6, sau đó mới tới buồng Linh ở C5. Không gộp thành một lúc | Lõi năng lượng sáng giữa phòng tối |
| Sau C1.6 | SF3: Khoang neo và Xưởng hoạt động, Linh vừa tỉnh | Phần đã sửa ấm, phần còn lại lạnh |

## 4. Đợt làm và cổng duyệt

| Đợt | Gồm | Ngày | Chờ | Qua đợt khi |
|---|---|---|---|---|
| 1. Hai trạm | K02, K03, K18, K13 | 7,25 | Mục 8 | Nhận ra Ember và Cinder cùng họ. Phân biệt được hỏng và hoạt động. Hòm khác hẳn buồng còn chạy |
| 2. Nhân vật và dụng cụ | K08, K08T, K16 | 4 + K08T | Đợt 1 | Phân biệt được Việt và Niamh khi tô đen và ở cỡ 108 px mỗi u. 4 món cầm tay không nhầm nhau |
| 3. Driftlife và vật phẩm | K09, K14, K19, K04 | 6,25 | Đợt 2 | Nhận ra 4 loài trong 1 giây, không nhầm màu slot. Thấy được Scrapmaw giữ tổ. 6 nhóm icon và 4 bậc hiếm phân biệt được cả khi bỏ màu |
| 4. Bối cảnh | K20, K10, K11, K12 | 17,2 | Đợt 1 đến 3 | Nền map không che vật nhặt, Driftlife và nhân vật ở 1280x720. Đặt SF2 cạnh SF3, người chưa biết game chỉ đúng khoang đã sửa |
| 5. Trọn bộ | Trang so sánh, trang trình Lead | 1 | Đợt 4 | PO duyệt trọn bộ, đạt mục 7 |
| **Tổng** | | **35,7 + K08T** | | |

- **Cách tính SF:** SF1 7,5 + SF2 5,5 + SF3 3,2 = 16,2 ngày. Trừ 16 giờ trùng với K03, K08, K09 (2 ngày) còn 14,2. Giữ 4 giờ thiết kế Ingrid cơ bản cho SF3.
- **Độ tin cậy:** số của SF lấy từ brief, phần còn lại là [GIẢ ĐỊNH]. Tính theo hướng thiết kế mới, không dùng lại ảnh cũ. Đo giờ thật sau đợt 1 rồi tính lại. Chưa có hạn nên chưa xếp lịch.

## 5. Ai làm gì

Ngày công là của **họa sĩ vẽ chính**. Art Leader và các vai AI không vẽ hình cuối. Chưa có công cụ sinh ảnh nào đã kiểm là chạy được trong phiên vai.

| Bước | Art Leader và vai AI | Người |
|---|---|---|
| 1. Brief | `art-concept` viết từ GDD, ghi nguồn, số đo, trạng thái, điều cấm. Art Leader kiểm | PO duyệt, chỉ rõ ref |
| 2. Bố cục | Chỉ khi được phép: dựng 3 phác khối đen trắng. Nếu không, mô tả 3 hướng bằng chữ | PO chọn 1. Nếu AI không được vẽ, họa sĩ phác |
| 3. Vẽ | Đối chiếu bản nháp với GDD | Họa sĩ vẽ |
| 4. Kiểm | `art-tech` đo, `art-critic` chấm độc lập | Họa sĩ sửa |
| 5. Duyệt | Ghép trang so sánh, gom câu trình Lead | PO duyệt. Lead quyết chỗ khác luật |

- **Giao việc:** Art Leader nhắn phiên `art-<vai>` đang mở bằng SendMessage. Mất id thì dùng `list_sessions {"linked": true}`. Không có phiên thì gọi subagent cùng tên. Không để hai phiên sửa cùng một file.
- `art-2d`, `art-ui`, `art-motion`: chỉ giao khi thật sự cần. `art-3d`, `art-marketing`: không tham gia. Không tự chạy `pipeline/`.

## 6. Không vẽ trong scope này

| Không vẽ | Vì sao |
|---|---|
| Sevra, Ilsume, Daskel, Maro, The Wardens, Warden Rig, Cradle Interior | Sau MVP. Trắng xương `#EDEBE0` và lục acid `#7CFC3A` chỉ dành cho The Wardens |
| Rafa, Amara, Yusuf, Bram, Lantern, Wick, Veyl Waypost | Sau MVP. Bram ở chương 1 chỉ có giọng |
| Vết phá chứng minh Cinder bị đánh từ ngoài vào | Bằng chứng này dành cho Wick ở chương 2. Hư hại ở Cinder phải để ngỏ nguyên nhân |
| Hình cho thấy Solace là giả | Trước khi đóng chương 3 chỉ được gieo nghi ngờ. STY-111 chỉ mang tên hồ sơ và dấu The Lattice |
| Xác người, mặt người trong buồng tắt | Hòm đã đóng kín |
| Rừng, cỏ, cây, phế tích đá | Không có trong bối cảnh MVP |

## 7. Scope hoàn thành khi

1. Cả 15 mục đủ đầu ra ở mục 1. Mỗi đợt từ 1 đến 4 được `art-critic` chấm đạt (không tiêu chí nào dưới 3, trung bình từ 4) và PO duyệt. PO duyệt trọn bộ ở đợt 5.
2. Cả 29 dòng Assets trỏ được tới tờ concept, quy tắc hoặc mẫu. Dòng mới có một phần thì ghi rõ phần còn thiếu.
3. 3 cảnh cùng style và bảng màu đã được xác nhận.
4. Hình liên quan gameplay đọc được ở 1920x1080 và 1280x720, bản đen trắng và bản mô phỏng mù màu. Nhân vật đọc được ở 108 px mỗi u (1080p) và 72 px mỗi u (720p).
5. Không trái Game Story. Chỗ khác luật Lead nằm trong trang trình.

## 8. Phải chốt trước khi vẽ

| # | Câu hỏi | Tình trạng |
|---|---|---|
| 1 | **PO là ai?** | Phòng đang ghi Nguyễn Anh Thơ, đề xuất ban đầu lấy từ tên git và người dùng đã chọn. Sau đó người dùng nhận các commit về Việt, vốn ghi tác giả `Ahy18`, và nhắc tới Nguyễn Anh Thơ như một người khác. **Chưa xác nhận, chưa tự đổi.** Không tự suy ra người dùng là ai |
| 2 | **Style và ref nào được dùng?** | **Nhân vật: đã chốt 2026-12-02**, theo ref anime và bản v6 (mục 8c). **Bối cảnh, vật phẩm, Driftlife: chưa chốt.** Định hướng trước đó và hai ref ở mục 8b. `art-style-chung.md`, `ref-3-style.webp`, bản v6 hồng, ảnh trong `C/` và phần style trong brief cũ vẫn **không được dùng làm nguồn** |
| 3 | **Camera?** | Người dùng xác nhận hướng **isometric** ngày 2026-12-02. Lead vẫn chốt top-down 45 độ, không xoay. Phải có Lead đồng ý, chốt góc cụ thể và thử trong Unity trước khi vẽ mục phụ thuộc góc nhìn |
| 4 | **Khi nào được vẽ lại, AI có được dựng phác khối không?** | Đã mở gen concept đợt 1 theo style v6 từ 2026-12-02, trừ SF1 đến SF3 (chờ camera) |

### 8b. Định hướng style đang làm rõ (2026-12-02, chưa chốt)

| Mục | Nội dung |
|---|---|
| Người dùng nói | 2D vector, isometric, asset 2D đặt trong không gian 3D (2.5D). **Nhân vật chính là model 3D, giống Hades 2.** Style xem theo hai ref. Người dùng chưa chốt hướng A, B hay C đã nêu trong chat |
| Hai ref | Ảnh 1: bốn nhân vật Eliza, Andy, Rachel, Zack. Ảnh 2: nhân vật "A.Strawberry". Chưa rõ tác giả. Ảnh chỉ có trong chat, **không đưa vào repo vì repo public**. Phiên khác cần xem thì xin người dùng gửi lại |
| Nét chung của ref (Art Leader phân tích) | Nét mảnh, mảng màu phẳng, rất ít bóng. Nền trắng hoặc xám, vài màu nhấn nhỏ. Hình lớn rõ, chi tiết dồn vào cổ áo, găng, giày, dụng cụ. Khoảng 7 đầu (ước đo) |
| Không chép từ ref | Thiết kế nhân vật, trang phục, dụng cụ. Trắng ngà kết hợp xanh lá sáng vì gần bộ màu dành cho The Wardens. Đồ hở da, bó sát. Tỉ lệ 7 đầu, trừ khi Lead đổi mức 5,5 đầu |
| Khác luật Lead | Isometric và nhân vật 3D. Chưa sửa GDD, **chưa giao `art-3d`**. Cần Lead duyệt, GDM và gd-tech cập nhật |
| Ảnh hưởng scope | Concept nhân vật để dựng 3D cần hình trước, bên, sau. Turnaround 4 góc đã vào scope (K08T, chưa ước ngày). Model 3D vẫn ngoài scope. Nếu được duyệt thì tính lại |
| 5 ảnh thử style | Người dùng yêu cầu ngày 2026-12-02. Nhân vật Việt, đồ ngoài trạm, ở `C/05-nhan-vat/style-5-huong/`: S1 nét màu mảnh, S2 ký họa nét tay, S3 khối màu không viền, S4 cel 2 mức có viền sáng, S5 nét đậm và mảng bóng lớn. Xem `bang-so-sanh.png` và `thu-co-nho.png`. Ảnh sinh bằng Codex ImageGen, không đính kèm ref hay bản nháp cũ. **Chờ người dùng chọn, không phải thiết kế hay asset cuối, chưa là ref.** Tỉ lệ khoảng 6 đầu, chưa đạt 5,5. S2 lật pose và khác vài chi tiết đồ |
| Định hướng vòng 2 | Người dùng gửi thêm ref 3 (nhân vật tóc xanh đen, đồ xanh ngọc nhạt, đai cam), **dùng cho trang phục và dáng người**. Ref cao khoảng 7,2 đầu (ước đo). Người dùng muốn **style giống Hades 2**. Cách áp dụng: lấy nét mực dày mỏng, mảng bóng gắt, màu rực, viền sáng. Không chép nhân vật, trang phục hay bộ nhận diện của Hades và của ref. Ref chỉ có trong chat, không đưa vào repo. Người dùng chưa chọn S1 đến S5 |
| 3 ảnh vòng 2 | Ở `C/05-nhan-vat/style-5-huong/vong-2/`: V1 dáng thon, mực gọn (khoảng 6,5 đầu). V2 cùng thiết kế V1, mực đậm kịch tính. V3 dáng gọn, mực gọn (khoảng 6 đầu). Sinh bằng Codex ImageGen, không đính kèm ref của người dùng. **Chờ chọn, không phải thiết kế hay asset cuối.** Ở 72 px V3 rõ nhất, chân V2 chìm vào nền tối. Áo ngắn, cổ cao, dáng thon khác hồ sơ Việt trong GDD, cần Lead duyệt |
| Ref trang Concept Art 2.5D | Người dùng gửi `index.html` (trong Downloads của máy người dùng, 21 MB) ngày 2026-12-02 và bảo tham khảo. Trang có 7 ảnh ImageGen: bối cảnh, map, cảng, nhân vật, vật phẩm, tàu và trạm, sinh vật. Trang ghi Hades II là tham chiếu cho nét mực, mảng bóng, silhouette. **Dùng để tham khảo cách vẽ, chất liệu, ánh sáng. Không dùng làm nguồn nội dung.** Nội dung cũ: Noor, góc nhìn ngang, tên Dải Gần và Ca cảng. Cinder gãy thân, màu và thiết kế sinh vật phải kiểm lại theo GDD. Không chép file vào repo |
| 2 ảnh vòng 3 | Ở `C/05-nhan-vat/style-5-huong/vong-3/`: N1 không mũ, N2 đội mũ. Thiết kế và dáng từ V1, cách vẽ từ bảng nhân vật của trang trên. Lượt N1 có gửi V1 và bảng nhân vật cho Codex ImageGen, N2 chỉ dùng N1. Khoảng 6,5 đầu (ước đo). **Chờ người dùng chọn, không phải asset cuối** |
| Tỉ lệ người, vòng 4 | Người dùng thấy đầu, người, dáng của vòng 3 **dị**, yêu cầu theo tỉ lệ và dáng người trong ref mới (2 nhân vật đồ cam, đồ xanh). Số ước đo: đồ xanh 7,3 đầu, đồ cam 6,6 đầu, đáy quần ở 44 đến 45% chiều cao tính từ đỉnh tóc. N1 bị 57%, đây là lỗi chính. Ảnh mới ở `C/05-nhan-vat/style-5-huong/vong-4/`: P1 khoảng 7,3 đầu, P2 gồm 3 góc khoảng 7,1 đầu, đáy quần cả hai khoảng 47%. Đứng thẳng, cổ ngắn. **Thay dáng của vòng 1 đến 3, chờ duyệt.** Khác mức 5,5 đầu trong GDD, cần Lead duyệt. Cần sửa: bình Oxy dính vào đệm vai, chưa có bản đội mũ theo dáng mới. Ref không đưa vào repo, không gửi Codex |
| Còn phải hỏi | NPC và Driftlife là 2D hay 3D. Ai dựng model, rig, hoạt ảnh. Góc camera. Phần nào của hai ref được giữ. Ref cho bối cảnh, vật phẩm và Driftlife |

### 8c. Style nhân vật đã chốt (2026-12-02)

| Mục | Nội dung |
|---|---|
| Người dùng nói | "chốt v6" |
| Bản mẫu | `C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png`, dàn 4 PC. Prompt `prompt-dan-4-pc-v1.txt` tới `v7.txt` cùng thư mục |
| Style | Theo ref anime người dùng gửi trong chat: nét mảnh đều, màu phẳng một tông bóng, nền trắng. Ref không đưa vào repo vì repo public |
| Cách làm | GPT (Codex, gpt-6.2-sol) qua `pipeline/scripts/codex_adapter.py`. Mỗi lượt sửa ảnh lượt trước, ref gửi kèm làm ảnh style. **Ảnh AI, phải khai báo nếu dùng trong game** |
| Thay | Ảnh thử vòng 1 đến 4 ở mục 8b, cho phần style nhân vật. Không nhầm với "v6 hồng" cũ (`do-vu-tru-hong-v6.md`), bản đó vẫn không dùng |
| Bổ sung cùng ngày | Camera isometric cho concept (người dùng: "Isometric"). Đồ trạm nền trắng, màu slot nhiều hơn, không chỉ ở vai và ống tay. Trang phục luôn sạch. Trắng của đồ trạm phải khác trắng xương `#EDEBE0` của The Wardens. **Thay 2026-12-23:** đồ trạm mang màu slot, xem `projects/the-novent/style-guide.md` mục 2 |
| Khác GDD, trình Lead sau | Camera isometric (Lead chốt top-down 45 độ). Đồ trạm trắng (GDD: xám than). Tỉ lệ khoảng 7 đầu (Lead chốt 5,5). Jonas lực lưỡng, vai rộng. Mei đầy đặn, hông rộng. Niamh tóc dài thẳng buông xõa có mái, ngực và hông đầy hơn (GDD: mảnh, tóc buộc đuôi thấp). Bộ đồ sạch, không vá bẩn (GDD: mòn, vá, bẩn). Ảnh mẫu không đội mũ |
| Phải sửa khi vẽ tiếp | Tàn nhang Niamh gần như mất. Chưa có bản đội mũ |
| Áp cho | Mọi nhóm concept đợt 1, trừ SF1 đến SF3 (mục 8d) |

### 8d. Gen concept đợt 1 song song (2026-12-02)

Người dùng: "Tạo nhiều Phiên để chúng có thể gen nhiều loại song song trong Concept Art cho tôi". Mỗi phiên gen theo style v6, tối đa 4 lần gen, không commit. Script chung: `C/_gen/gen_concept.py`. Phiên gốc IArtGame điều phối.

| Phiên | Nhóm | Thư mục ảnh | Trạng thái |
|---|---|---|---|
| gen-k08 | K08 Việt và Niamh: đồ trạm, biểu cảm | `C/05-nhan-vat/v6-k08/` | **Duyệt 2026-12-02:** đồ trạm v2, biểu cảm v2, turnaround Việt v1, Niamh v3b. Chưa có idle, mảnh bộ đồ MVP. **Giao tiếp 2026-12-02:** idle riêng và mảnh bộ đồ MVP |
| gen-k02-k03 | K02 họ Seed Station, K03 buồng ngủ đông và hòm | `C/06-moi-truong/v6-k02-k03/` | **Duyệt 2026-12-02:** K02 v3 (`k02-v3-1.png`), K03 v2 (`k03-v2-1.png`). Lỗi còn lại ở `ghi-chu.md` |
| gen-k18-k13 | K18 8 khoang Ember, K13 Cinder | `C/06-moi-truong/v6-k18-k13/` | **Duyệt 2026-12-02:** mặt bằng Ember `so-do-ember-v2-1.png` làm khung cho K18. Đang triển khai tiếp K18. K13 chưa duyệt |
| gen-k16 | K16 7 dụng cụ MVP | `C/11-vu-khi-trang-bi/v6-k16/` | **Duyệt 2026-12-02:** `to1-v4-1.png` (4 món cầm tay), `to2-v4-1.png` (3 món khác) |
| gen-k19-k04 | K19 icon mẫu và bậc hiếm, K04 vật kể chuyện | `C/09-icon/v6-k19-k04/` | Đang gen |
| gen-k09 | K09 4 loài Driftlife | `C/07-driftlife-boss/v6-k09/` | **Duyệt 2026-12-02:** tờ bộ `k09-to-bo-v6-1.png`, dáng báo đòn `k09-dang-bao-don-v3-1.png`. **Giao tiếp 2026-12-02:** phần còn thiếu của K14 Scrapmaw (tín hiệu báo đòn, 2 cách kết: bị hạ, bị xua đi) |
| gen-k17 | K17 hazard | `C/06-moi-truong/v6-k17/` | K17 rút khỏi đợt 1 ngày 2026-12-02. Ảnh giữ trên máy, không commit |
| gen-k17 | K20 nền map Vành đai ngoài: lớp nền, kit mảnh vỡ, ghép thử | `C/06-moi-truong/v6-map/` | Giao 2026-12-02, đang gen |
| IArtGame | K14 Scrapmaw | `C/07-driftlife-boss/scrapmaw/` | **Duyệt 2026-12-02:** `scrapmaw-v4-1.png` (thiết kế 2 pha). Phần còn thiếu giao gen-k09. Luật style sinh vật: `C/07-driftlife-boss/luat-style-sinh-vat.md` |
| - | SF1 đến SF3 | - | Chưa giao, chờ chốt camera |

Ảnh sinh ra chưa qua `art-critic` và chưa được người dùng duyệt. Chưa phải tờ concept hoàn thành theo mục 7. Các chỗ khác GDD ở mục 8c áp cho mọi nhóm có nhân vật.

**Câu khác, không chặn đợt 1:**

- **Niamh thay Jonas ở MVP:** cần Lead đồng ý và GDM cập nhật GDD. Nên xong trước K08.
- **Vỏ ngoài Ember và Cinder:** GDD chưa tả. Art đề xuất ở K02, duyệt xong GDM ghi vào GDD.
- **Bãi vỡ "ngoài cửa sổ" ở C1.1:** chưa rõ cách hiện khi gameplay nhìn từ trên. Art đề xuất thấy bãi vỡ ở mép và chỗ vỏ vỡ, không thêm tranh minh họa. Lead và gd-story chốt trước K11.
- **Tab Assets:** báo GDM rằng hình dụng cụ cầm tay và VFX lúc bắn, đánh chưa có dòng riêng. Nguồn: `C/11-vu-khi-trang-bi/danh-sach.md` mục 6 và lượt rà Assets ngày 2026-12-02.

## 9. Việc dang dở và lưu ý

| Việc | Trạng thái |
|---|---|
| 4 brief `C/02-style-frame/task-sf*.md` | `art-concept` đã sửa. Art Leader mới kiểm là không còn chữ Noor, **chưa nghiệm thu phần còn lại**. SF4 ngoài scope. Phần style, ref và góc nhìn chưa được xác nhận |
| Lỗi cần sửa ở SF2, SF3 | Trong trạm nhân vật mặc đồ trạm, không mặc bộ đồ ngoài màu cam. Đồ trạm theo hướng mới: màu slot làm màu chính (chốt 2026-12-23, thay nền trắng). GDD còn ghi xám than |
| SF4 | `art-concept` báo lệch về tàu thứ 9, số tàu, đồng hồ, cửa neo, tàu chờ và thùng. Art Leader chưa kiểm. Xem lại khi mở đợt cảng |
| K01 | Đã dừng. Bản nháp của lượt đó được báo là nằm trong Thùng rác. Không làm lại nếu chưa được phép |
| Dọn ảnh cũ | **Xong 2026-12-02.** Người dùng duyệt ở phiên `art-concept`, 300 ảnh được chuyển vào Thùng rác. Trong `C/` còn 24 ảnh và `C/Untitled-1.psb`: 5 ảnh mà `pipeline/` dùng, `ref-3-style.webp`, 18 ảnh gồm bộ `demo-pc/` và `ref-ti-le-lead.webp`. **Ảnh còn lại không mặc nhiên là ref được dùng.** Không khôi phục 300 ảnh từ Thùng rác hay Git. Lần xóa được commit riêng ngày 2026-12-02 theo yêu cầu người dùng. Ảnh vẫn còn trong lịch sử Git. Link và script cũ trỏ tới ảnh đã dọn chưa được sửa |
| Stash `!!GitHub_Desktop<feature/artist>` | Đã áp bằng `apply`, còn giữ làm bản sao lưu. **Không khôi phục lần hai, không xóa khi chưa hỏi** |
| Git | Ngày 2026-12-02 người dùng yêu cầu commit và push nhánh. Tách riêng pipeline, lần xóa 300 ảnh, 4 brief `task-sf*`, tài liệu scope và ảnh thử style. Commit brief và pipeline **không có nghĩa là đã nghiệm thu**. **Không `git add -A`, `git restore`, `git checkout -- .` hay `reset`.** Lần commit hay push sau vẫn cần người dùng yêu cầu |
| Đổi nhánh | Nhiều phiên dùng chung thư mục. Không đổi nhánh khi có phiên đang làm |

File lịch sử, không dùng làm nguồn scope: `de-xuat-scope-concept-art.md` (so sánh A, B, C) và `projects/the-novent/brief-dot-0.md` (brief đã dừng). Giữ lại để tra cách tính và yêu cầu cũ.
