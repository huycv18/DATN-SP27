# Brief vẽ 4 nhân vật chính

Ngày 2026-11-27. Brief để artist vẽ sheet nhân vật cho Noor, Jonas, Mei, Tariq. Bám khung bản 6 (`de-xuat-4-nhan-vat.md`, viết tắt B6) và GDD. Noor chi tiết nhất vì MVP và cần cho style frame đầu tiên. Chỗ bản 6 khác GDD ghi ở `doi-chieu-gdd.md`, brief này không tự chọn bên nào, trừ khi ghi rõ là giả định.

**Kết luận:** Vẽ ở nguồn 432 px mỗi u (gấp 4 cỡ hiển thị 108 px), 3 hướng xuống, ngang, lên ở góc nhìn 45 độ, pivot ở chân. Dấu nhận diện chỉ đặt ở phần không đổi khi nâng cấp: mũ, khối thân, dáng đứng. Mỗi dấu rộng từ 0,07 u để còn đọc được khi camera co-op lùi xa (60 px mỗi u). Tải hoạt ảnh GDD là 75 bộ hình, đếm lại bằng script còn 72, gộp theo đề xuất ở mục 11 còn 47 bộ toàn thân cộng 6 bộ lớp tay.

## Cách đọc

| Ký hiệu | Nghĩa |
|---|---|
| Bảng "Đã ghi" | Chép từ GDD hoặc bản 6, có nguồn. Không tự đổi |
| Bảng "Gợi ý" | Của người soạn brief, chưa phải luật. Artist tự quyết, gd-character duyệt |
| HS | `projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` |
| NC | `projects/game-moi/gdd/he-thong/nguoi-choi.md` |
| KT | `projects/game-moi/gdd/he-thong/ky-thuat.md` |
| B6 | `art/C/05-nhan-vat/de-xuat-4-nhan-vat.md` |
| Script | `node art/C/05-nhan-vat/dem-hoat-anh.mjs`, in mọi số đếm ở file này |

## 1. Thông số chung

Đã ghi:

| Mục | Giá trị | Nguồn |
|---|---|---|
| Cỡ hiển thị | 108 px mỗi u ở 1080p, 72 px ở 720p. Nguồn vẽ gấp 4 lần | HS dòng 33 |
| Camera | Top-down 45 độ, orthographic, không xoay | KT dòng 248 |
| Camera co-op lùi xa nhất | Size 9, sprite còn 56%: 60 px mỗi u ở 1080p, 40 px ở 720p | KT dòng 267 |
| Sprite | Đứng quay mặt camera, không méo. Pivot ở chân, chân đặt đúng điểm dưới sàn. Có bóng giả ellipse dưới chân do dev đặt | KT dòng 249 |
| Hướng vẽ | Lên, xuống, ngang. Ngang lật gương cho bên kia. 8 hướng dùng hướng vẽ gần nhất | NC dòng 393, HS dòng 193 |
| Vòng tròn trên mặt đất | Hình tròn bán kính r trông là ellipse rộng 2r, cao 1,41r | KT dòng 251 |
| Phong cách | 2D vector, bóng đổ phẳng 2 mức, nét viền theo màu tối của vùng. Lead chưa chốt giữa cách này và nét ngoài dày 2 tới 3 tông (`doi-chieu-gdd.md` dòng 39) | HS dòng 20, 191 |
| Màu | Tối đa 6 màu chính cộng 2 nhấn mỗi bộ (bộ đồ ngoài, đồ trạm tính riêng). Màu slot là nhấn lớn, S của HSV từ 70% | HS dòng 35, 63 |
| Màu cấm | Trắng xương `#EDEBE0` và lục acid `#7CFC3A` chỉ của The Wardens | HS dòng 35 |
| Viền sáng | Viền sáng mảnh 2 px khi ngoài không gian | HS dòng 166 |
| Chi tiết nhỏ | Dưới 4 px ở cỡ hiển thị không tính là đặc điểm nhận diện | HS dòng 174 |
| Va chạm | Bán kính 0,4 u cho mọi người, chiều cao và dáng chỉ là hình | HS dòng 42 |
| Rig | Một bộ xương chung cho nhân loại, 4 skin, mảnh hoán đổi theo ID (ví dụ `part_oxy_0`) | HS dòng 36, 182 |

Gợi ý:

| Mục | Gợi ý | Vì sao |
|---|---|---|
| Cỡ tối thiểu của dấu nhận diện | Rộng từ 0,07 u: 8 px ở 108 px mỗi u, 30 px ở nguồn | 4 px là ngưỡng GDD, chia cho 60 px mỗi u ở Zmax ra 0,067 u |
| Khung vẽ mỗi hình | Vuông 1,5 u: 648 px ở nguồn, 162 px khi hiển thị. Pivot giữa đáy, chân cách đáy 0,1 u | Chứa Jonas 1,05 u, ăng-ten, bình Oxy bậc cao nhô qua vai, tư thế nghiêng khi bay |
| Góc vẽ | Vẽ như nhìn từ trên xuống 45 độ: thấy đỉnh mũ và mặt trên vai, chân ngắn lại. Mọi vòng tròn nằm ngang (vành mũ, đai, miệng bình, vòi bộ đẩy hướng lên) vẽ ellipse tỉ lệ 0,71 | Khớp mặt đất engine dựng (ellipse cao bằng 1,41r trên 2r là 0,71) |
| Tỉ lệ đầu | Mũ chiếm khoảng 1/3,5 chiều cao. Mei to hơn (B6 ghi đầu to) | Ở 108 px, mũ khoảng 30 px, đủ cho mặt qua kính đọc được mắt và lông mày |
| Mức bóng | Mức bóng của cùng một màu không tính là màu mới [GIẢ ĐỊNH] | HS không nói rõ. gd-character xác nhận |

## 2. Shape language

Đã ghi (B6 dòng 26 tới 29, 97, 114, 132, 151):

| | Noor | Jonas | Mei | Tariq |
|---|---|---|---|---|
| Thế mạnh | Kỷ luật | Tinh thần | Trí tuệ | Sức mạnh |
| Dáng | Mảnh, cao | Săn chắc vừa đủ, không đô | Tròn, đáng yêu | Có cơ bắp |
| Khối thân | Đồng hồ cát: vai và hông cân, eo gọn | Tam giác ngược nhẹ: vai rộng vừa, eo thon, tay chân dài | Quả lê: vai nhỏ, thân dưới tròn, đầu to | Thang ngược: vai rộng, cổ dày, eo không thon nhiều, trọng tâm thấp |
| Đường nét | Dài, thẳng, gọn | Cong mềm, dáng mở | Tròn mềm, đồ dùng góc cạnh | Tóc dựng một bên |

Hồ sơ tính cách, artist chốt bằng tay ngày 2026-11-27 (`ho-so-tay-4-nhan-vat.png`, chép lại). Các ý ưu nhược là ví dụ để nhìn rõ tính cách, không đếm số ý để so độ cân bằng:

| | Noor | Jonas | Mei | Tariq |
|---|---|---|---|---|
| Dáng, hình khối vẽ tay | Mảnh, thanh. Đồng hồ cát | Săn chắc. Tam giác ngược | Tròn, đáng yêu. Tam giác đáy rộng | Vạm vỡ, vận động viên. Thang ngược |
| Ưu | Trầm tính, kỷ luật, kỹ tính | Linh hoạt, vui vẻ, lạc quan, nhiệt huyết, tinh tế, chỗ dựa tinh thần | Bình tĩnh nhất trong tình huống nguy cấp, thiên tài | Mạnh mẽ, chỗ dựa sức mạnh, dịu dàng với thứ mong manh |
| Nhược | Sợ mất người. Hay nghĩ quá nhiều, nhiều nỗi sợ kín | Né tránh, không để lộ ra mình đang buồn. Lạc quan tới mức né tránh | Yếu, nhỏ, hậu đậu, sợ hãi | Nóng nảy, bốc đồng |
| Mô tả | Lạnh lùng, nghiêm túc | Hay cười, cây hài chính | Cute, học thức | Không ghi |

Chỗ khác bản 6 ghi ở `doi-chieu-gdd.md` mục 7. Điểm ảnh hưởng tới hình: Jonas là cây hài chính (bản 6 đặt chất hài ở Tariq), nên biểu cảm làm quá thuộc về Jonas, Tariq giận thật chứ không giận kiểu hài.

Gợi ý:

| | Noor | Jonas | Mei | Tariq |
|---|---|---|---|---|
| Hình gốc | Chữ nhật đứng hẹp | Tam giác đỉnh xuống | Tròn | Hình thang đáy rộng ở vai, chân dang |
| Hướng lực | Thẳng đứng, khép | Chéo về phía trước | Nghiêng đầu, cong vào trong | Ngang, chắc, hạ thấp |
| Góc nhọn hay tròn | Góc vuông nhỏ (ăng-ten L, đường ráp thẳng) | Bo tròn lớn | Tròn ở thân, vuông nhỏ ở đồ dùng | Khối vuông dày, một chi tiết lệch |
| Đồ trên mũ | Ăng-ten chữ L dựng cao | Kính nhô lên phía trước | Ăng-ten cảm biến ngắn | Gờ ngang hai bên |

## 3. Bảng silhouette

Đã ghi:

| Mục | Nội dung | Nguồn |
|---|---|---|
| Luật | Tô đen cả nhóm cùng cảnh, ở cỡ hiển thị, phân biệt từng người trong 1 giây. Mỗi người ít nhất hai đặc điểm nhận ra khi tô đen | HS dòng 34 |
| Tiêu chí | 5 người thử, đúng ít nhất 90% lượt, ở 108 và 72 px mỗi u | HS dòng 276 |
| Artist chốt | Phân biệt bằng giới tính, dáng đứng, dáng người, chiều cao. Ngoài không gian giữ dáng và cách cắt bộ đồ theo dáng: Noor ôm gọn, Jonas gọn nhẹ, Mei phồng tròn, Tariq vai giáp dày | B6 dòng 12, 168 |
| Không dùng | Bình Oxy làm dấu nhận diện, vì là trục nâng cấp | B6 dòng 174 |

Chiều cao ở cỡ hiển thị (script):

| Người | Cao (u) | 108 px/u | 72 px/u | 60 px/u (Zmax 1080p) | 40 px/u (Zmax 720p) | Nguồn x4 |
|---|---|---|---|---|---|---|
| Noor | 1,00 | 108 | 72 | 60 | 40 | 432 |
| Jonas | 1,05 | 113 | 76 | 63 | 42 | 454 |
| Mei | 0,90 | 97 | 65 | 54 | 36 | 389 |
| Tariq | 1,08 | 117 | 78 | 65 | 43 | 467 |

Gợi ý, cách phân biệt khi tô đen:

| Người | Ngoài không gian (mặc bộ đồ, thấy mũ và vai rõ nhất) | Trong trạm (thấy tóc và dáng đứng) | Tô đen nhầm với ai |
|---|---|---|---|
| Noor | Ăng-ten chữ L dựng cao trên mũ tròn. Eo thắt rõ. Tay khép sát thân | Đuôi ngựa cao. Hai tay chắp sau lưng, lưng thẳng | Jonas (cùng mũ tròn) |
| Jonas | Mũ có kính nhô ra phía trước. Vai rộng hơn Noor, tay chân dài | Áo khoác mở phanh tạo vạt hai bên. Người nghiêng về trước, một tay chỉ xa | Noor (mũ), Tariq (chiều cao) |
| Mei | Thấp nhất (thấp hơn Noor 11 px). Đầu to, thân dưới phồng. Máy quét ôm trước ngực làm khối vuông giữa thân | Hoodie rộng, kính đẩy lên trán. Nghiêng đầu | Ít nhầm |
| Tariq | Mũ đáy phẳng có gờ hai bên làm đầu rộng ngang. Vai giáp dày, nên dày hơn một bên. Chân dang, trọng tâm thấp | Áo ba lỗ lộ tay to, khăn quàng cổ. Hai nắm đấm, ngực ưỡn | Jonas (chiều cao) |

Ba cặp phải kiểm riêng:

| Cặp | Vấn đề | Cách tách đề xuất |
|---|---|---|
| Noor và Jonas | Cùng mũ tròn (B6 dòng 98, 115), cùng là preset MVP | Jonas giữ mũ vuông bo góc như GDD (HS dòng 55), hoặc kính nhô hẳn ra trước mũ từ 0,07 u. Noor giữ ăng-ten L. Hai người phải khác nhau ở mũ khi chỉ thấy phần trên |
| Jonas và Tariq | Cao 1,05 và 1,08 u (Tariq đổi lên 1m80 ngày 2026-11-27), chênh 4 px | Chiều cao chỉ phụ. Tariq rộng vai hơn Jonas từ 0,1 u (11 px), mũ dẹt ngang, chân dang. Jonas thon eo, tay chân dài |
| Noor và Mei | Đều là nữ | Mei thấp 0,1 u, đầu to hơn, thân dưới phồng. Noor eo thắt, thẳng |

Cách kiểm (gợi ý, theo B6 dòng 179 và HS dòng 276): tô đen 4 người cạnh nhau ở cỡ 108 px và 60 px mỗi u, mỗi người ở cả 3 hướng, cộng một bản tư thế bay. Thêm một bản tô đen Noor cạnh Driftmoth và Arc Eel để nhân vật không trùng dáng sinh vật.

## 4. Turnaround 3 hướng ở góc top-down 45 độ

Đã ghi:

| Mục | Nội dung | Nguồn |
|---|---|---|
| Hướng | Xuống, ngang, lên. Ngang lật gương | NC dòng 393 |
| Hướng chéo | Cần thì gd-character ghi lý do trước khi nhờ artist | NC dòng 393 |
| Tư thế bay | Thân nghiêng 10 độ theo hướng đẩy, chân vẩy ngược hướng trôi | NC dòng 374 |
| Trong trạm | Không mặc bộ đồ ngoài, mặc đồ trạm, mặt thấy rõ | HS dòng 59 |

Gợi ý, mỗi nhân vật 2 hàng turnaround:

| Hàng | Tư thế | Hướng xuống | Hướng ngang | Hướng lên |
|---|---|---|---|---|
| Bộ đồ ngoài | Trôi trung tính: chân hơi co, tay thả | Mặt qua kính, ngực, đai dụng cụ, đỉnh mũ | Mũ nghiêng, bình Oxy và bộ đẩy lộ sau lưng | Lưng: bình Oxy, bộ đẩy, túi thấy rõ nhất. Mọi mảnh nâng cấp đọc ở hướng này |
| Đồ trạm | Dáng đứng riêng của từng người (B6) | Mặt, mảng màu slot ở vai và ống tay | Tóc, dáng nghiêng | Tóc, lưng |

Lưu ý khi vẽ (gợi ý):

| Vấn đề | Cách làm |
|---|---|
| Hướng ngang lật gương nên chi tiết một bên đổi bên | Ăng-ten L của Noor, dải vải tay trái, tóc dựng của Tariq sẽ đổi bên khi quay mặt bên kia. Vẽ sao cho đổi bên vẫn đẹp, không để luật nhận diện phụ thuộc vào bên (`doi-chieu-gdd.md` dòng 29) |
| Hướng lên không thấy mặt | Không cần biểu cảm ở hướng lên, chỉ cần 2 hướng thấy mặt |
| SF1 ghi "xuống, chéo, lên" | Theo GDD là "xuống, ngang, lên" (`doi-chieu-gdd.md` dòng 28) |
| Mảnh nâng cấp phải đọc được ở hướng xuống | Bình Oxy bậc cao nhô qua vai, vòi bộ đẩy lộ hai bên hông, để người chơi thấy nâng cấp cả khi nhìn mặt trước |

## 5. Biểu cảm

Đã ghi:

| Mục | Nội dung | Nguồn |
|---|---|---|
| 8 biểu cảm chung | Bình thường, vui, lo, đau (trúng đòn), sợ và ngạt, mệt, quyết tâm, ngạc nhiên | HS dòng 61 |
| Emote MVP | Vẫy, ngón cái | HS dòng 61 |
| Cách làm | Hoán đổi bộ phận mặt theo sự kiện (trúng đòn, ngạt, cứu, nhặt vật hiếm). Đổi trong 1 khung hình | HS dòng 185, 271 |
| Nơi thấy | Trong trạm và qua tấm kính mũ ngoài không gian | HS dòng 61 |
| Biểu cảm đặc trưng bản 6 | Noor: vui khóe môi nhếch rất nhẹ, giận im lặng nhìn chằm chằm, lo nhíu mày liếc nhanh, quyết tâm hất cằm. Jonas: vui cười rạng rỡ, lo vẫn cố cười, quyết tâm nắm đấm giơ cao. Mei: nghĩ ra giơ một ngón tay, hậu đậu mặt méo rụt vai, tập trung lè lưỡi nheo mắt. Tariq: giận phồng mũi mặt đỏ kiểu hài, vui cười to, bảo vệ mặt nghiêm hẳn | B6 dòng 104, 121, 139, 158 |

Gợi ý, 8 biểu cảm chung diễn theo tính cách ở hồ sơ tay (dòng "giận" chờ gd-character thêm, `doi-chieu-gdd.md` dòng 30). Mức làm quá: Jonas mạnh nhất (cây hài chính), Mei vừa (cute), Tariq bộc phát nhưng thật, Noor nhỏ nhất (lạnh lùng):

| Biểu cảm | Noor | Jonas | Mei | Tariq |
|---|---|---|---|---|
| Bình thường | Môi thẳng, mắt nửa khép | Cười nhẹ sẵn | Mắt tròn nhìn lên, hơi rụt cổ | Lông mày hơi chau |
| Vui | Khóe môi nhếch rất nhẹ (B6) | Cười rạng rỡ, mắt híp thành vạch (B6, làm quá) | Mắt sáng, giơ một ngón tay (B6 "nghĩ ra") | Cười to, mồm mở (B6) |
| Lo | Nhíu mày, mắt liếc nhanh (B6) | Vẫn cố cười, mắt không cười theo (né tránh) | Mắt rưng, ôm máy quét chặt hơn (sợ hãi) | Mắt mở to, môi mím |
| Đau | Nhắm một mắt, nghiến răng | Nhăn cả mặt, kêu to làm quá | Nhắm chặt hai mắt | Nghiến răng, gồng |
| Sợ và ngạt | Mắt mở to, lần hiếm mất bình tĩnh (sợ mất người) | Vẫn cười gượng | Mắt sắc lại, bình tĩnh (bình tĩnh nhất lúc nguy cấp) | Mắt mở to, miệng há |
| Mệt | Mí sụp, vẫn thẳng lưng | Lè lưỡi, gục kiểu hoạt hình | Kính tuột, mắt lờ đờ | Thở bằng miệng |
| Quyết tâm | Hất cằm, mắt sắc (B6) | Nắm đấm giơ cao (B6) | Lè lưỡi, nheo mắt (B6 "tập trung") | Mặt nghiêm hẳn (B6 "bảo vệ") |
| Ngạc nhiên | Nhướng một bên mày | Mắt lồi, hàm rớt, làm quá | Kính lệch, mắt tròn | Lông mày vọt lên |
| Giận (chờ duyệt) | Im lặng nhìn chằm chằm (B6) | Không có | Không có | Phồng mũi, mặt đỏ (B6). Giận thật, không vẽ kiểu hài nữa (hồ sơ tay chuyển chất hài sang Jonas) |

Gợi ý tách mặt thành 3 mảnh thay riêng: mắt, lông mày, miệng. Ngoài không gian mặt qua kính chỉ khoảng 15 tới 20 px, nên biểu cảm phải đọc bằng mắt và lông mày, miệng là phụ.

## 6. Bộ đồ chia mảnh theo 5 trục nâng cấp

Đã ghi:

| Trục | Mã | Bậc | Hình đổi | MVP cần | Nguồn |
|---|---|---|---|---|---|
| Bình Oxy | T-OXY | 5 (0 tới 4) | Từ một bình nhỏ tới ba bình ghép | Bậc 0 và 1 | HS dòng 235, NC dòng 33 |
| Vỏ bộ đồ | T-VO | 4 (0 tới 3) | Từ vải trơn tới giáp dày. Cấp cao chỉ thêm tấm giáp xám, không đổi màu slot | Cấp 0 | HS dòng 236, 161, NC dòng 34 |
| Bộ đẩy | T-DAY | 4 (0 tới 3) | Từ một vòi tới hai vòi lớn, phụt sáng hơn | Bậc 0 và 1 | HS dòng 237, NC dòng 35 |
| Túi đồ | T-TUI | 5 (0 tới 4) | Từ túi nhỏ tới túi lớn buộc ngoài | Bậc 0 và 1 | HS dòng 238, NC dòng 36 |
| Đai dụng cụ | T-DUNGCU | 3 (0 tới 2) | 3, 4, 5 ô thấy được | Bậc 0 và 1 | HS dòng 239, NC dòng 37 |
| Luật chung | | | Mua một lần cho cả nhóm, mọi bộ đồ lên cấp cùng lúc. Mỗi bậc là một biến thể mảnh, không vẽ lại cả nhân vật. 5 trục độc lập, mảnh không che mảnh khác, lắp thử bậc đầu và bậc cuối mọi trục | | NC dòng 19, HS dòng 37, 165, 279 |

Gợi ý, mảnh nào nằm đâu, đổi theo trục nào:

| Mảnh | Đổi theo trục | Vị trí trên thân | Dùng chung 4 người hay vẽ theo dáng | Không đổi khi nâng cấp |
|---|---|---|---|---|
| Mũ | Không trục nào | Đầu | Riêng từng người | Có, là dấu nhận diện chính |
| Thân bộ đồ, găng, ủng, mảng màu slot | Không trục nào | Toàn thân | Riêng từng người (theo khối thân) | Có |
| Vật riêng (B6) | Không trục nào | Theo B6 | Riêng | Có |
| Tấm giáp vai, ngực, ống chân | T-VO cấp 1 tới 3 | Vai, ngực, ống chân, xếp chồng lên thân | Theo dáng (ôm thân) | |
| Bình Oxy | T-OXY | Giữa lưng trên, bậc cao nhô qua vai | Dùng chung | |
| Bộ đẩy | T-DAY | Hai bên lưng dưới bình, vòi hướng ra sau | Dùng chung | |
| Túi | T-TUI | Thắt lưng sau, bậc cao buộc ra hông | Dùng chung | |
| Đai dụng cụ | T-DUNGCU | Quanh eo, các ô ở phía trước và hông | Theo dáng (ôm eo, eo của 4 người khác nhau) | |

Thứ tự lớp đề xuất từ sau ra trước ở hướng xuống: túi, bộ đẩy, bình Oxy, thân, tấm giáp, đai, tay, mũ. Hướng lên đảo phần lưng ra trước. Mảnh dùng chung cần một điểm gắn cùng tên xương trên cả 4 skin. Số mảnh khi tách chung và theo dáng: mục 11.

## 7. Giới hạn màu

Đã ghi:

| Người | Màu slot | S (script) | Bộ đồ ngoài | Đồ trạm | Nguồn |
|---|---|---|---|---|---|
| Noor | Cam `#F26B1D` | 88% | Cam xám than | Áo liền quần xám than | HS dòng 54, B6 dòng 100 |
| Jonas | Lam ngọc `#1FB5D6` | 86% | Lam xám là chính, lam ngọc ở viền kính, đèn mũ, mảng vai | Áo khoác xám than mở phanh | B6 dòng 117, 123 |
| Mei | Vàng chanh `#D8E21F` | 86% | Vàng chanh đen. Mảng vàng nhỏ hơn, nền bộ đồ tối hơn vì vàng chanh sáng nhất | Hoodie xám than | HS dòng 56, B6 dòng 135, 167 |
| Tariq | Hồng tím `#D6309B` | 78% | Xám ấm, mảng hồng tím lớn hơn vì hồng tím tối nhất (tương phản 3,7) | Áo ba lỗ xám than, khăn hồng tím | B6 dòng 154, 167 |
| Chung | | | Tối đa 6 chính cộng 2 nhấn mỗi bộ. Đồ trạm có mảng màu slot ở vai và ống tay. Hai nhân vật cùng cảnh khác nhau từ 25 độ Hue hoặc 25 điểm S hoặc 25 điểm V | | HS dòng 35, 44, 59, 63 |

Gợi ý:

| Mục | Gợi ý |
|---|---|
| Khung 6 cộng 2 của bộ đồ ngoài | Chính: màu slot, màu nền bộ đồ, xám găng và ủng, kính mũ, da, tóc. Nhấn: một màu vật riêng (ví dụ đỏ đất dải vải của Noor), một màu đèn |
| Sàn diện tích màu slot | Đặt cùng một sàn cho 4 người, đo trên silhouette ở 60 px mỗi u. Jonas và Mei vẫn nhận ra màu slot khi mảng nhỏ (chờ gd-character đặt số, `doi-chieu-gdd.md` dòng 11) |
| Đồ trạm dưới đèn cam | Trạm sửa xong ánh cam ấm (`art/C/04-bang-mau/cau-truc-bang-mau.md` dòng 92). Noor tách khỏi đèn bằng độ sáng và viền, không bằng màu |
| Không dùng | Màu slot của người khác, trắng xương, lục acid. Màu phát sáng Driftlife xanh ngọc `#80C5C8` gần lam ngọc 8 độ hue, nên Jonas không để mảng lam ngọc phát sáng |

## 8. Kích thước ở 108 px mỗi u

| Mục | Hiển thị 1080p | Nguồn vẽ x4 | Loại |
|---|---|---|---|
| 1 u | 108 px | 432 px | Đã ghi (HS dòng 33) |
| Noor 1,00 u | 108 px | 432 px | Script |
| Jonas 1,05 u | 113 px | 454 px | Script |
| Mei 0,90 u | 97 px | 389 px | Script |
| Tariq 1,08 u | 117 px | 467 px | Script |
| Bán kính va chạm 0,4 u | 43 px | 173 px | Tính từ HS dòng 42 |
| Ngưỡng chi tiết nhận diện | 4 px | 16 px | Đã ghi (HS dòng 174) |
| Dấu nhận diện còn đọc ở Zmax | 8 px (0,07 u) | 30 px | Gợi ý |
| Viền sáng ngoài không gian | 2 px | 8 px | Đã ghi (HS dòng 166) |
| Khung vẽ mỗi hình | 162 px (1,5 u) | 648 px | Gợi ý |

## 9. Noor (chi tiết, MVP, style frame đầu tiên)

Đã ghi:

| Mục | Nội dung | Nguồn |
|---|---|---|
| Mã, slot | PC-1, slot 1 ○ cam `#F26B1D` | HS dòng 54 |
| Tuổi, cao, dáng | Nữ, 19, 1m67, 1,00 u. Mảnh, cao, đồng hồ cát | B6 dòng 23 tới 27 |
| Tính cách | Ưu: trầm tính, kỷ luật, kỹ tính. Nhược: sợ mất người, hay nghĩ quá nhiều, nhiều nỗi sợ kín. Mô tả: lạnh lùng, nghiêm túc | `ho-so-tay-4-nhan-vat.png`, B6 dòng 95, 74 |
| Mũ | Tròn đều, kính bầu dục rộng, ăng-ten chữ L bên phải | B6 dòng 98, HS dòng 54 |
| Vật riêng | Dải vải đỏ đất buộc bắp tay trái. Đồng hồ cơ cũ đeo ngoài găng | B6 dòng 99 |
| Đồ trạm | Áo liền quần xám than phẳng phiu, cổ áo cài kín, tóc buộc đuôi ngựa cao gọn. GDD thêm mảng cam ở vai và ống tay | B6 dòng 100, HS dòng 59 |
| Tóc | Bản 6: đuôi ngựa cao. GDD: tóc đen búi dưới mũ | B6 dòng 100, HS dòng 54 |
| Dáng đứng | Lưng thẳng, hai tay chắp sau lưng | B6 dòng 101 |
| Idle | Chỉnh găng cho thẳng, liếc đồng hồ, nhìn lướt qua từng đồng đội | B6 dòng 102 |
| Vẫy tay | Không vẫy, gật đầu một cái | B6 dòng 103 |
| Biến thể B | Tóc cắt ngang vai, sẹo nhỏ ở lông mày | B6 dòng 105 |
| Việc cho SF1 | 3 hướng, tư thế bay nhặt đồ, tô đen vẫn nhận ra ở 108 px, tối đa 6 chính cộng 2 nhấn | `art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` dòng 95 |

Gợi ý:

| Mục | Gợi ý |
|---|---|
| Hai dấu tô đen (đủ luật HS dòng 34) | 1. Ăng-ten chữ L dựng cao trên mũ tròn, cao từ 0,12 u (13 px). 2. Eo thắt đồng hồ cát và tay khép sát thân. Dấu phụ trong trạm: đuôi ngựa cao và hai tay chắp sau lưng |
| Tóc | Ngoài không gian búi gọn dưới mũ (khớp GDD), trong trạm thả đuôi ngựa cao (khớp bản 6). Hai bản không mâu thuẫn |
| Bảng màu bộ đồ ngoài | Chính: cam slot (mảng lớn ở ngực, vai, bắp chân), xám than nền, xám trung găng ủng, kính mũ tối, da, tóc đen. Nhấn: đỏ đất dải vải, vàng ấm đèn mũ |
| Đồng hồ cơ, dải vải | Dưới 4 px ở 108 px, không tính vào silhouette. Vẽ rõ ở chân dung và cận cảnh, ở sprite chỉ là một chấm màu |
| Tư thế bay cho SF1 | Thân nghiêng 10 độ theo hướng đẩy, một tay đưa về phía đồ nhặt, chân vẩy ngược. Vẽ ở 3 hướng xuống, ngang, lên (không vẽ chéo) |
| Tờ cần nộp | `noor-ta.png` (2 hàng turnaround x 3 hướng), `noor-si.png` (tô đen cạnh 3 người kia ở 108 và 60 px), `noor-bd.png` (mảnh bậc 0 và 1 lắp thử), `noor-bc.png` (8 biểu cảm x 2 hướng thấy mặt), `noor-sf1.png` (theo task SF1) |
| Kiểm khi xong | Thu về 1280x720, nhận ra Noor trong 1 giây. Đổi đen trắng, Noor tách khỏi nền `#1E1C3D` bằng độ sáng. Lắp bậc 0 và bậc 1 mọi trục, không mảnh nào che mảnh nào |

## 10. Jonas, Mei, Tariq (tóm tắt)

Đã ghi (B6 mục 5, HS dòng 55 tới 57):

| Mục | Jonas | Mei | Tariq |
|---|---|---|---|
| Mã, slot | PC-2, △ lam ngọc, MVP | PC-3, □ vàng chanh, Sau MVP | PC-4, ◇ hồng tím, Sau MVP |
| Tuổi, cao | Nam, 22, 1m76, 1,05 u | Nữ, 16, 1m50, 0,90 u | Nam, 18, 1m80, 1,08 u |
| Mũ | Tròn, kính hướng lên, dán huy hiệu | Bát úp dẹt, kính lớn, ăng-ten cảm biến tự gắn | Đáy phẳng, gờ hai bên, vết lõm |
| Vật riêng | Máy ảnh chụp lấy liền trước ngực, vòng tay dây dù | Kính tròn dày, máy quét tự chế quấn băng keo | Băng quấn tay quyền anh, hộp sơ cứu đeo hông |
| Dáng đứng | Nghiêng về trước, một tay chỉ xa, cười | Ôm máy quét trước ngực, nghiêng đầu | Chân rộng, hai nắm đấm, ngực ưỡn |
| Vẫy tay | Vẫy to cả hai tay | Vẫy nhỏ, ngượng | Giơ nắm đấm |
| Biến thể B | Tóc dài buộc chỏm, râu lún phún | Tóc hai chỏm, kính vuông | Cạo trọc, sẹo ở cằm |
| Màu bộ đồ | Lam xám chính, lam ngọc nhấn nhỏ | Nền tối, vàng chanh mảng nhỏ | Xám ấm, hồng tím mảng lớn |

Gợi ý:

| Mục | Jonas | Mei | Tariq |
|---|---|---|---|
| Hai dấu tô đen | Mũ khác Noor (vuông bo góc hoặc kính nhô trước), tay chân dài | Thấp nhất và đầu to, máy quét thành khối vuông trước ngực | Mũ dẹt có gờ ngang, vai giáp dày hơn một bên |
| Rủi ro | Trùng mũ tròn với Noor, trùng cao với Tariq | Vàng chanh nổi nhất, dễ lấn 3 người kia | Hồng tím tối nhất, dễ chìm trên nền tím chàm |
| Ưu tiên vẽ | Sau Noor, trước người vớt | Phác silhouette thô cùng lúc với Noor, vẽ chi tiết Sau MVP | Như Mei |

## 11. Tải hoạt ảnh

Số đếm in bằng `node art/C/05-nhan-vat/dem-hoat-anh.mjs`. Script đọc bảng mục 7 của HS và `gdd/sheet/Assets.tsv`, tự kiểm khớp 17 clip, 8 clip, 14 clip NPC, 21 và 9 mảnh, rồi in các bảng dưới. Các bảng C, D và bảng mảnh theo dáng là đề xuất, không đổi GDD. gd-character quyết.

### A. GDD hiện hành (đếm lại từ bảng mục 7 của ho-so-nhan-vat.md)

| Nhóm | Số clip | Bộ hình (x 3 hướng) | Dòng nguồn |
|---|---|---|---|
| Ngoài không gian, MVP | 17 | 51 | 199 tới 215 |
| Trong trạm, MVP | 8 | 24 | 221 tới 228 |
| Trong trạm, Sau MVP | 1 | 3 | 229 |
| Cộng người chơi MVP (dùng chung 4 skin) | 25 | 75 |  |
| NPC MVP (Ingrid, Linh, Tikko) | 14 | GDD chưa ghi số hướng | 245 tới 247 |
| Mảnh bộ đồ, cả game / MVP | 21 / 9 biến thể | 63 / 27 | 235 tới 239 |

### B. Sửa cách đếm (không cắt gì)

| Clip | GDD đếm | Thực cần | Lý do |
|---|---|---|---|
| Đi ngang + Đi lên và đi xuống | 2 clip x 3 = 6 bộ | 3 bộ | Hai clip là một chu kỳ đi chia theo hướng, mỗi hướng chỉ vẽ một lần |
| Cộng trong trạm MVP | 24 bộ | 21 bộ |  |
| Emote Vẫy, Ngón cái (dòng 61) | 0 (không có trong bảng clip) | 2 clip | GDD ghi là emote MVP nhưng không đưa vào 17 + 8 clip |

### C. Đề xuất gộp (chưa đổi GDD, gd-character quyết)

| Clip GDD | Gộp thành | Lý do |
|---|---|---|
| Dùng dụng cụ hạ + Dùng dụng cụ bắt | Dùng dụng cụ | Cùng tư thế giơ dụng cụ về hướng ngắm, khác nhau ở đạo cụ trên xương tay và VFX. Đã có trong `art/de-xuat-toi-uu-art.md` mục 2 |
| Kéo vật + Chia Oxy | Giữ dây | Cùng tư thế tay đưa về phía mục tiêu, giữ loop 0,8 giây. Khác nhau ở dây: dây kéo hay dây sáng Oxy (VFX) |
| Hãm | một đầu của blend Bay | Bay đã có 4 nghiêng theo hướng. Hãm là nghiêng ngược hướng trôi, cộng phụt bộ đẩy (VFX) |
| Nhặt | bỏ clip, dùng VFX hút cong và âm tick | Nhặt là tự động trong bán kính 1,2 u (Player.tsv dòng 7), người chơi không bấm. Clip 0,2 giây gần như không thấy |
| Bị kéo về | tư thế Ngạt + VFX dây kéo và mờ dần | GDD tả hình là dây kéo về hướng trạm, bình mờ dần (nguoi-choi.md mục 7). Thân giữ tư thế co của Ngạt |
| Ping chỉ tay | lớp tay chồng lên clip đang chạy | Chỉ cần xương tay, không cần cả thân. Dev xác nhận Animator layer có mask xương |
| Mang thùng (đi) | Đi + lớp tay bê thùng | Chân và thân giống chu kỳ đi, chỉ khác tay. Dev xác nhận Animator layer có mask xương |
| Mặc bộ đồ, Thức dậy từ buồng ngủ đông | vẽ 1 hướng (xuống) thay 3 | Cảnh đứng yên trước tủ đồ và buồng ngủ đông, camera cố định, người chơi không đổi hướng giữa clip |

| Kịch bản | Clip toàn thân người chơi | Bộ hình toàn thân | Lớp tay (x 3 hướng) | Giảm so với GDD |
|---|---|---|---|---|
| GDD hiện hành | 25 | 75 | 0 |  |
| Chỉ sửa cách đếm (B) | 25 | 72 | 0 | 3 bộ |
| Gộp theo bảng trên (C) | 18 | 47 | 2 lớp, 6 bộ | 28 bộ toàn thân (37%) |

### D. Clip riêng bản 6 đề xuất thêm (mỗi clip chỉ dùng cho 1 người hoặc 1 cặp)

| Loại | 4 người | MVP 2 người (Noor, Jonas) |
|---|---|---|
| Idle riêng từng người (bản 6 mục 5) | 4 | 2 |
| Vẫy tay riêng (Noor gật, Jonas vẫy hai tay, Mei vẫy nhỏ, Tariq giơ nắm đấm) | 4 | 2 |
| Nét ngược (Noor 2, Jonas 2, Mei 1, Tariq 1, bản 6 mục 4) | 6 | 4 |
| Emote theo cặp (6 cặp, bản 6 mục 3) | 6 | 1 |
| Cộng clip | 20 | 9 |
| Bộ hình nếu vẽ 1 hướng (xuống) | 20 | 9 |
| Bộ hình nếu vẽ 3 hướng | 60 | 27 |

### E. Biểu cảm người chơi (hướng lên là lưng, không thấy mặt)

| Biểu cảm người chơi | 4 người | MVP 2 người |
|---|---|---|
| 8 biểu cảm x 2 hướng thấy mặt (xuống, ngang) | 64 | 32 |
| Nếu vẽ đủ 3 hướng | 96 | 48 |

### F. Mảnh bộ đồ khi 4 dáng người khác nhau (đề xuất)

| Mảnh bộ đồ | Cả game | MVP (2 người) |
|---|---|---|
| GDD: mỗi biến thể vẽ 1 lần cho 4 skin | 21 | 9 |
| Mảnh sau lưng dùng chung (Bình Oxy, Bộ đẩy, Túi đồ) | 14 | 6 |
| Mảnh ôm thân vẽ theo dáng (Vỏ bộ đồ, Đai dụng cụ) x số người | 7 x 4 = 28 | 3 x 2 = 6 |
| Cộng khi 4 dáng khác nhau | 42 | 12 |
| Bộ hình (x 3 hướng) | 126 | 36 |

### Tóm tắt tải hoạt ảnh

| Mục | Số | Ghi chú |
|---|---|---|
| Bộ hình người chơi theo GDD | 75 | 25 clip x 3 hướng, dùng chung 4 skin |
| Sau khi sửa cách đếm clip đi | 72 | Không cắt gì |
| Sau khi gộp theo bảng C | 47 bộ toàn thân, 6 bộ lớp tay | Giảm 28 bộ (37%), chờ gd-character và dev xác nhận lớp tay |
| Emote GDD chưa đếm | 2 clip | Vẫy, ngón cái (HS dòng 61) |
| Clip riêng bản 6 thêm, MVP 2 người | 9 clip | 9 bộ nếu vẽ 1 hướng, 27 nếu 3 hướng. Lead quyết có vào MVP không |
| Mảnh bộ đồ MVP khi Noor và Jonas khác dáng | 12 thay 9 | Vỏ và đai vẽ theo dáng |
| Mặt người chơi MVP | 32 | 8 biểu cảm x 2 hướng thấy mặt x 2 người |

Đề xuất thứ tự cắt nếu thiếu công (gợi ý): giữ clip chung trước (mọi người chơi đều thấy), clip riêng bản 6 vẽ 1 hướng và chỉ cho tình huống trong trạm, emote cặp để Sau MVP trừ cặp Noor và Jonas.
