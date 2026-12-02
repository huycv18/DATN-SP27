# Bộ texture VFX dùng chung

Ngày 2026-11-27. Bản nghiên cứu của art, chưa phải luật. Theo nguyên tắc 1 và 5 của `art/de-xuat-toi-uu-art.md`: ánh sáng, hitstop, rung màn, particle do engine làm, artist vẽ một bộ texture dùng chung. Số thứ tự sự kiện (#) theo `danh-sach-vfx.md`.

**Kết luận:** Artist vẽ 14 texture xám trắng một lần (tổng 673 792 px, chiếm 64% một atlas 1024 x 1024), dev tô màu và ghép thành 79 hiệu ứng MVP bằng particle, shader và đèn. Không texture nào nướng sẵn màu lớp 1, nên một texture dùng được cho cả đỏ, vàng, xanh dương và màu phát quang của từng vùng.

## 1. Chia việc

| Artist vẽ | Dev làm bằng engine |
|---|---|
| 14 texture xám trắng trong mục 2 | Tô màu theo `ngon-ngu-hinh-vfx.md` mục 2, ghép particle, chỉnh thời gian |
| Emissive map cho sprite có phát sáng (Driftlife, đèn trạm, lõi BS-1, Recall Beacon), theo `anh-sang-2d-kieu-3d.md` mục 1 | Bloom, point light, nhịp sáng, chớp trắng, vòng và đĩa tham số |
| Hoạt ảnh thân của Driftlife và người chơi (Báo trước, Choáng, Bị hạ, Ngạt...) thuộc `05-nhan-vat` và `07-driftlife-boss`, không thuộc bộ này | Hitstop, rung màn, khung chậm, viền màn, dither che khuất |

Artist không vẽ: vòng và đĩa vùng trúng (shader tham số, GDD đã ghi artist không vẽ ellipse tay, ky-thuat.md:251), viền sáng vật nhặt được (shader viền trên sprite), vệt mờ khi Lướt (dev nhân bản sprite nhân vật), viền màn hình (vignette), bóng giả dưới chân (dùng lại T01 tô đen).

## 2. Mười bốn texture artist vẽ

Quy ước chung (gợi ý, dev duyệt): PNG RGBA, hình trắng và xám trên nền trong suốt, không nướng màu. 1 u bằng 108 px ở 1080p (`art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` bước 4), nên cỡ texture lấy bằng hoặc lớn hơn cỡ to nhất hiện trên màn. Flipbook chạy 24 khung mỗi giây trừ khi ghi khác.

| ID | Tên | Vẽ gì | Cỡ (px) | Frame hoặc biến thể | Dùng cho sự kiện | Phạm vi |
|---|---|---|---|---|---|---|
| T01 | Chấm sáng mềm | Chấm tròn tâm trắng, mép mờ dần về 0, không viền | 64 x 64 | 1 | Phát quang Driftlife (#7), hạt Chia Oxy (#30), quầng Được cứu (#31), hạt hút về Beacon (#49), vật manh mối (#39), bụi phát sáng mảnh sinh học (#15), bóng giả tô đen (#54), đèn nháy mốc (#47), đèn buồng (#53) | MVP |
| T02 | Vòng nét vẽ tay | Vòng tròn mảnh, nét hơi run để hợp style vẽ tay. Biến thể 2: vòng đứt 8 cung | 256 x 256 | 2 | Vòng choáng trên sàn (#12), vòng co đếm ngược của đòn vùng (#2, #18), vòng vỡ khi hủy Beacon (#50, biến thể 2), sóng lan khi Recall xong (#51), sóng lan Rạn vụn mở (#46) | MVP |
| T03 | Vệt chevron | Dải mũi tên chevron lặp theo chiều dài, mép mềm, lặp được theo trục dọc | 256 x 128 | 1 | Vệt hướng đòn lao và nón trên sàn (#3), vệt bụi phía trước Mảnh trôi (#40) | MVP |
| T04 | Tia lửa | Vệt ngắn thon hai đầu, đầu trước sáng nhất | 32 x 128 | 4 biến thể | Lao từ trúng (#11), khoan (#35), Neo đứt (#17), Cáp chập báo trước (#41), máy ép xưởng (#74), điểm va khi trúng đòn (#9) | MVP |
| T05 | Tia điện | Tia gãy khúc nhọn, lõi trắng dày, nhánh nhỏ hai bên. Biến thể to và nhỏ | 256 x 64 | 4 khung loop x 2 biến thể | Arc Eel tỏa điện (#8), Phóng điện vòng (#1, #2), lõi BS-1 (#18), Cáp chập phóng (#41), Dùi xung trúng và miễn choáng (#13), người chơi choáng do Cáp chập (G6) | MVP |
| T06 | Hơi, khói | Cụm hơi tròn nở ra rồi loãng, không có hướng bốc lên | 128 x 128 | 8 khung | Phụt bộ đẩy Bay, Hãm, Lướt, Túi nặng (#24 tới #27), Ống xì (#42), hơi lạnh buồng mở (#66, #69), bơm khí (#78), hơi lò xưởng (#74) | MVP |
| T07 | Hạt li ti | Cụm 5 tới 9 chấm cứng 1 tới 3 px, không phát sáng | 64 x 64 | 4 biến thể | Bụi băng khi Hãm (#25), bụi môi trường đổi khi qua ranh dải (#45), mảnh vụn nhỏ khi khoan (#35), vệt bụi Mảnh trôi (#40) | MVP |
| T08 | Mảnh cứng | Atlas 8 mảnh góc cạnh khác cỡ, khối đơn giản 2 tông | 256 x 256 | 8 mảnh trong 1 atlas | Khai thác xong (#36), mảnh vỡ biến mất khi sửa khoang (#70), Rạn vụn mở khe (#46), đoạn Dây nối văng (#19, chỉ phần vụn) | MVP |
| T09 | Mảnh sinh học | Atlas 8 mảnh bo tròn, giọt, mảnh màng | 256 x 256 | 8 mảnh trong 1 atlas | Hạ Driftlife và Kết nhanh (#15) | MVP |
| T10 | Vệt chuyển động | Dải gradient đầu đặc đuôi trong, dùng cho Trail Renderer | 128 x 32 | 1 | Driftlife Chạy (#6), Arc Eel và Sting Krill khi lao (#3 pha Đánh), mẫu bay vào lồng (#14), vật bay vào người khi nhặt (#34) | MVP |
| T11 | Dây | Hai dải lặp được theo chiều dài: dây cáp kim loại và dây sáng năng lượng | 64 x 16 | 2 biến thể | Dây Lao từ (#11), Kéo vật và buồng ngủ đông (#28, #52), Chia Oxy (#30), Bị kéo về (#32) | MVP |
| T12 | Lưới | Lưới ô thoi, khung 1 gói gọn, khung 2 bung rộng | 128 x 128 | 2 khung | Súng lưới bay và bắt được (#14). Sau MVP tô đỏ cho lưới The Wardens (#22) | MVP |
| T13 | Cột sáng | Cột đứng, chân sáng đặc, đỉnh mờ dần về 0 | 64 x 256 | 1 | Recall Beacon khi thấy (#48), chớp khi Recall xong (#51), vạch sáng cửa neo khi tàu cập (#76) | MVP |
| T14 | Bộ dấu trong cảnh | 6 glyph đơn sắc: sao 4 cánh (choáng), sao 5 cánh (chất lượng), dấu miễn, khóa nửa mở, dấu khóa, bong bóng Z | 64 x 64 | 6 glyph | Sao quay choáng (#12), số sao bắt được (#14), biểu tượng miễn (#13), cổng mềm (#37), khóa gốc Dây nối (#19). Bong bóng Z cho Ngủ (#20, Sau MVP) | MVP, Z Sau MVP |

Bộ dấu T14 nằm trong cảnh, không phải icon UI. Nếu `09-icon` đã vẽ cùng glyph thì dùng chung, không vẽ hai lần.

Thứ tự vẽ gợi ý: T05, T01, T04 trước vì style frame số 1 cần ngay (Arc Eel báo trước rồi phóng điện, Driftmoth phát sáng, `task-sf1-vanh-dai-ngoai.md`). Rồi T02, T03, T12, T14 cho combat, sau cùng T06 tới T11, T13.

## 3. Dev làm bằng engine

Chọn công cụ cụ thể là việc của dev và gd-tech. Cột Unity chỉ là gợi ý cho URP Universal Renderer (`anh-sang-2d-kieu-3d.md` mục 2).

| Kỹ thuật | Gợi ý trong Unity | Dùng cho |
|---|---|---|
| Hạt | Particle System, gravity 0, drag thấp (chân không) | Mọi texture T01, T04 tới T09 |
| Vệt | Trail Renderer với T10 | #3, #6, #14, #34 |
| Dây | Line Renderer, texture T11 lặp theo chiều dài | #11, #28, #30, #32, #52 |
| Đĩa và vòng vùng trúng | Shader tham số (bán kính, độ dày mép, độ đầy, màu) trên quad nằm trên mặt phẳng XZ. GDD đã quy định hình tròn bán kính r thành ellipse trên màn nhờ phép chiếu | #2, #18, vòng bán kính kích Beacon (G5) |
| Vòng tiến độ | Shader radial fill | HUD-14 (#90), đồng hồ vòng choáng (#12), Ngạt (#29) |
| Chớp trắng, nhấp nháy | Tham số flash và alpha trong shader sprite | #9, #10, #15, #44 |
| Thân sáng báo trước | Tăng cường độ emissive của sprite theo đường cong, đổi màu emissive | #1, #5, #13, #18 |
| Viền vật nhặt được | Shader viền (outline) trên sprite vật trôi | #15, #36, #39 |
| Tan biến | Shader dissolve dùng texture nhiễu dev tự sinh | Bình mờ dần (#32), mảnh vỡ biến mất (#70), bong bóng tắt (#82) |
| Ánh sáng | Point light và bloom chỉ ăn emissive | #7, #8, #18, #48, #67, #70, #72, #73 |
| Vệt mờ Lướt | Nhân bản sprite nhân vật 3 khung, alpha giảm dần | #26 |
| Hitstop | Dừng Animator và particle của hai bên va chạm trong N khung, chỉ trên máy người bắn và người trúng | #11 (3 khung), #19 (4 khung), #17 (4 tới 6 khung), #15 (gợi ý 2 tới 3 khung) |
| Rung màn | Cinemachine Impulse hoặc tương đương, tắt được trong UI-51 | Trúng đòn từ 15 Oxy (#9), chuyển pha boss (#16) |
| Khung chậm | Chậm hoạt ảnh và hiệu ứng 0,3 s trên từng máy (G9) | #16 |
| Viền màn | Vignette của post-processing, màu theo sự kiện | #16, #29, #86 |
| Che khuất | Shader dither cắt ellipse quanh người chơi, đã có spec | #55, ky-thuat.md:253 |
| Đổi theo vùng | LUT, màu sương, màu bụi | #45, `cau-truc-bang-mau.md` lớp 3 |

## 4. Công thức từng hiệu ứng MVP

Gợi ý ghép. Dev chỉnh số khi thử. Sự kiện UI thuần (#86 tới #95) thuộc kit UI, không ghi ở đây.

| # | Sự kiện | Texture | Engine |
|---|---|---|---|
| 1 | Báo trước đòn, thân sáng | T05 nhỏ (chỉ Arc Eel) | Emissive tăng, màu theo `ngon-ngu-hinh-vfx.md` 2.2, point light nhỏ |
| 2 | Đĩa vùng trúng | T02 (vòng co) | Shader đĩa, vòng co từ mép vào tâm đúng hết pha Báo trước |
| 3 | Vệt hướng | T03 | Quad trên sàn, chevron cuộn về hướng đòn |
| 4 | Mũi tên mép màn | | UI, màu theo mức đòn |
| 5 | Cảnh giác | | Emissive mắt hoặc thân đổi màu |
| 6 | Chạy | T10 | Trail |
| 7 | Phát quang thường trực | T01 | Emissive map, nhịp chậm lệch pha từng con, một point light cho cả đám |
| 8 | Arc Eel tỏa điện | T05 nhỏ | Vài tia ngẫu nhiên dọc thân mỗi 0,5 tới 1 s |
| 9 | Trúng đòn | T04 | Chớp trắng 2 khung (G1), tia ở điểm va, rung nếu từ 15 Oxy |
| 10 | Miễn sát thương | | Alpha nhấp nháy 0,8 s |
| 11 | Lao từ trúng | T04, T11 | Hitstop 3 khung, Line Renderer dây căng |
| 12 | Choáng | T02, T14 sao 4 cánh | Vòng xanh dương trên sàn, radial fill 4 s, 3 sao quay |
| 13 | Miễn choáng | T05, T14 dấu miễn | Emissive tăng thêm mỗi lần trúng Dùi xung |
| 14 | Bắt được | T12, T10, T14 sao 5 cánh | Lưới bung rồi co, mẫu bay vào lồng, số sao |
| 15 | Hạ | T09, T01 | Chớp trắng, mảnh sinh học tỏa, chấm sáng tắt dần, viền vật rơi |
| 16 | Chuyển pha boss | | Vignette tối, khung chậm 0,3 s, rung |
| 17 | Neo đứt | T04, T08 | Hitstop 4 tới 6 khung, xúc tu văng |
| 18 | Lõi BS-1 phóng điện | T05 to, T02 | Lõi sáng dần 1,3 s, đĩa đỏ bán kính 4 u |
| 19 | Cắt Dây nối | T08, T14 khóa | Hitstop 4 khung, đoạn đứt văng nằm trên sàn |
| 24 tới 27 | Bộ đẩy | T06, T07 | Phụt ngược hướng đẩy, cỡ và tốc độ hạt theo tải túi |
| 28 | Kéo vật | T11 cáp | Line Renderer lò xo |
| 29 | Ngạt | | Vignette tối, radial fill quanh đầu 12 s |
| 30 | Chia Oxy | T11 sáng, T01 | Hạt chạy dọc dây từ người cho sang người nhận |
| 31 | Được cứu | T01 | Quầng 2 giây quanh nhân vật |
| 32 | Bị kéo về | T11 sáng | Dây về hướng trạm, dissolve bình |
| 33 | Về tới cửa khí | T06 | Hơi khóa khí khi đóng cửa |
| 34 | Nhặt | T10 | Vật bay cong vào người 0,2 s, trail ngắn |
| 35 | Khai thác | T04, T07 | Line Renderer tia khoan, tia lửa và vụn ở điểm chạm, rung nhẹ điểm |
| 36 | Khai thác xong | T08 | Mảnh vụn nổ, shader viền lên vật nhả ra |
| 37 | Cổng mềm | T14 khóa nửa mở | Tốc độ thanh tiến độ chậm |
| 38 | Túi đầy | | Vật nảy ra khỏi người (vật lý) |
| 39 | Vật manh mối | T01 | Quầng nhịp chậm, dấu riêng (icon của `09-icon`) |
| 40 | H01 | T03, T07 | Vệt bụi phía trước 1,5 s |
| 41 | H02 | T04, T05 | Tia lửa nhỏ 1 s rồi tia điện 1,5 s |
| 42 | H03 | T06 | Hơi trắng 1 s rồi luồng 3 s |
| 43 | Chỉ báo mép hazard | | UI, như #4 |
| 44 | Trúng hazard | T04 | Như #9 (G15) |
| 45 | Qua ranh dải | T07 | Đổi màu bụi, LUT, nền |
| 46 | Rạn vụn | T02, T08 | Chớp nhẹ ở khe, sóng lan khi dải mở |
| 47 | Mốc cố định | T01 | Point light nháy theo nhịp riêng mỗi xác |
| 48 | Thấy Beacon | T13 | Cột sáng, point light |
| 49 | Đang giữ Beacon | T01 | HUD-14 quanh nhân vật, hạt hút về nhân vật |
| 50 | Hủy giữ Beacon | T02 biến thể 2 | Vòng vỡ 0,2 s |
| 51 | Recall xong | T13, T02 | Chớp một lần, sóng lan, cắt cảnh |
| 52, 53 | Buồng ngủ đông | T01, T11 | Emissive nhịp tim, Line Renderer dây kéo |
| 54 | Bóng giả | T01 tô đen | Ellipse dẹt ở y 0,01 |
| 55 | Che khuất | | Shader dither có sẵn spec |
| 66, 69 | Buồng mở | T06 | Hơi lạnh tràn ra |
| 67, 68, 70 tới 73 | Đèn trạm | T08 (#70) | Point light bật và đổi màu, emissive khoang, mảnh vỡ dissolve |
| 74 | Xưởng | T04, T06 | Tia lửa máy ép, hơi lò |
| 75, 77, 79, 80, 82 | Thùng | | Hoạt ảnh tween (trượt, nảy, bật), số bay là UI |
| 76 | Tàu cập cửa neo | T13 | Vạch sáng cửa neo, rung nhẹ bến (tram-va-cang.md:528) |
| 78 | Bơm khí | T06 | Hơi chạy lên tàu |
| 81 | Pháo sáng tip cao | T01, T04 | Vài hạt bung nhỏ, chỉ khi tip cao |
| 83 | Nâng cấp bộ đồ | | Thay mảnh bộ đồ (rig), không cần hạt |

## 5. Quy cách bàn giao (gợi ý)

| Mục | Gợi ý |
|---|---|
| Tên file | `vfx_t05_tia-dien.png`, frame đánh số trong cùng một sheet theo hàng |
| Thư mục | `art/C/10-vfx/texture/` khi bắt đầu vẽ |
| Atlas | Một atlas 1024 x 1024 cho cả 14 texture (đủ chỗ, đo ở trên: 64%) |
| Import Unity | sRGB, Alpha Is Transparency. Wrap Repeat cho T03, T11, Clamp cho phần còn lại |
| Kiểm khi xong | Đặt từng texture lên nền Vành đai ngoài `#1E1C3D` ở cỡ thật, tô thử đỏ, vàng, xanh dương, xanh ngọc: hình phải đọc được ở cả 4 màu |
