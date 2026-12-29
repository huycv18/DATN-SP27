# Đợt 61: bốn bài nhạc, tiếng khoan, giao diện điện thoại (2026-12-29)

Slug: `game-moi`. Lead: "làm luôn bốn bài nhạc đi. Sfx của máy khoan thay sang sfx khác nó giống khoan hơn nhé nó phải kình kịch kình kịch ấy" và "Ở mobile thì cx nên thiết kế cho UI đẹp hơn chứ cái túi đồ trông như UI wweb ấy".

## A. GD-153: tiếng máy khoan (Dev 1, làm trước)

Bản đang có (`tools/am-thanh/tao.py`, `mine_drill`) là mô tơ rì cộng tiếng nghiến, nghe thành tiếng máy quay chứ không ra khoan đá.

- Đổi sang **khoan đập**, kiểu búa khoan hơi: nghe rõ từng cặp nhịp. "Kình" là cú pít tông nặng, trầm, có thân kim loại. "Kịch" ngắn, khô, cao hơn, là mũi đập vào đá.
- Nhịp đập phải là thứ nghe rõ nhất. Mô tơ chỉ làm nền, nhỏ hơn nhịp đập ít nhất 8 dB. Vụn đá rơi lác đác ở giữa các cú.
- Mỗi nhịp khoan trong game dài 0,5 giây. Số cặp đập trong 0,5 giây phải nguyên, để các bản nối nhau không vấp. Giữ khoan 10 giây phải nghe là một chuỗi đều, không nghe thấy chỗ nối.
- Có lúc mồi: cú đầu chậm và nặng, rồi vào nhịp đều. Nhả nút thì đập thêm một cú yếu và mô tơ tụt. Dùng tiếng riêng, đừng nhét vào bản lặp.
- Làm ba tốc độ: A 3 cặp mỗi 0,5 giây nghe nặng, B 2 cặp nghe rất rõ từng cú, C 4 cặp nghe nhanh. Bản B vào game trước. Đưa cả ba vào trang nghe thử để Lead đổi nếu muốn.
- Rung màn và tia đá của khoan (`drill_bite`) khớp với cú "kịch".
- Khoan đá, khoan sắt đang dùng chung một tiếng thì giữ vậy. Khoan nhiệt và cưa không đổi.
- Đo và báo: phổ có đỉnh theo nhịp đập, độ to bằng bản cũ cộng trừ 1 dB. Nói rõ là chưa ai nghe bằng tai.

## B. GD-140 chặng 3: bốn bài nhạc (Dev 1, sau A)

Thiết kế ở `gdd/he-thong/am-nhac.md` mục 2.1, 3, 4. Dùng lại cách chơi từ nốt của hai bài đang có (`tools/am-thanh/nhac.py`, `src/am-thanh/nhac.mjs`), không thêm file âm thanh dài.

| Thứ tự | Bài | Điều phải nghe ra |
|---|---|---|
| 1 | `BGM_Boss_Scrapmaw`, 120 nhịp | Vào phòng thì lặng hẳn. Scrapmaw động đậy thì nhạc vào. Chủ đề đảo ngược, trầm. Mỗi neo vỡ thêm một lớp. Lõi lộ thì đổi đoạn. Hạ xong thì tắt, còn lõi ngân. Không che tiếng báo đòn |
| 2 | `BGM_Port_Shift`, 108 nhịp | Cùng chủ đề, tươi và đung đưa, dày theo số tàu đang đậu. Không dồn dập báo hết giờ |
| 3 | `BGM_Cinder`, 60 nhịp | Nhạc cụ của trạm Ember nhưng lệch tông nhẹ, thiếu nốt. Nghe ra một trạm cùng loại đã chết |
| 4 | `BGM_Main_Menu`, nhịp tự do | Một mình phím điện, rất thưa |

- Lead đã bảo làm luôn, nên bài nào xong và qua kiểm máy thì vào game luôn, không chờ nghe trang trước. Vẫn làm một trang nghe thử có đủ bốn bài và nút bật từng lớp.
- Kiểm: chuyển bài đúng mục 3, thanh Nhạc tắt được cả bốn, tab ẩn thì ngừng, nhạc nhỏ hơn tiếng báo đòn và tiếng cảnh báo Oxy, bộ nhớ không tăng quá 5 MB.

## C. GD-154: giao diện điện thoại cho ra game

### Vì sao đang giống trang web

- Nút, thanh Oxy, ô kg là hộp bo góc viền mảnh, nền phẳng (`src/ui/cham.mjs`). Các bảng trên máy tính có đường chỉ khâu, đinh tán, vải bạt, còn phần chạm thì không.
- Ô "14,8/30 kg" chỉ là chữ trong khung. Không ai nhìn ra đó là túi đồ, cũng không ra chỗ bấm được.
- Mở ra là một bảng danh sách có chữ Cargo, số kg và nút Đóng, đúng kiểu bảng của trang web.
- "Phanh", "Dash" là chữ trong vòng tròn.

### Hướng (GDM chọn, PROPOSED)

1. **Túi đồ trông như túi đồ thật.** Mở ra là khoang hàng của bộ đồ phi hành: nắp vải bạt, khóa cài, bên trong là lưới ô. Mỗi ô một hình vật phẩm to, số lượng ở góc, sao của Driftlife, dấu riêng cho món đang cần sửa phòng. Không dùng dòng chữ làm món đồ. Tên món chỉ hiện ở món đang chọn.
2. **Cân nặng là đồng hồ kim hoặc dây đai căng dần**, đầy thì đổi màu và có hình báo, kèm số kg nhỏ.
3. **Thả đồ:** chọn món, chỉnh số bằng nút cộng trừ to, nút Thả ở ngay dưới ngón cái phải. Túi mở thì thời gian vẫn chạy, nên phải mở và đóng dưới 0,2 giây, chạm ra ngoài là đóng.
4. **HUD chạm:** thanh Oxy có hình bình, ô kg thành nút hình túi có mức đầy, Phanh và Dash là hình, chữ nhỏ ở dưới cho người mới. Cần bay và cần ngắm có chất liệu của bộ đồ, cần đang giữ thì sáng lên.
5. **Cùng một chất cho mọi màn trên điện thoại:** Kho, Đã về trạm, Xưởng, Shop, Cài đặt. Hết cảnh nửa bảng trống như màn Đã về trạm hiện nay.
6. Dùng lại bộ khung, màu, hình vật phẩm Lead đã duyệt. Không đổi phong cách, không đổi hình nhân vật hay vật phẩm. Máy tính giữ nguyên.
7. Cỡ chạm tối thiểu 48 px, chữ tối thiểu 14 px, đọc được ở vùng chơi 962 x 325 (máy của Lead, app chiếm thanh trên).

### Đường đi

| Bước | Ai | Ra gì |
|---|---|---|
| 1 | gd-ux | Bố cục túi đồ và HUD chạm ở 962 x 325 và 844 x 390, sửa vào `ux/dien-thoai.md`. Ngắn, không viết lại cả file |
| 2 | Art Lead | Hai hình mẫu đúng cỡ: túi đồ mở có 8 món, và HUD lúc bay. Mảnh hình rời cho Dev. Gửi GDM |
| 3 | GDM | Soi hình mẫu, gật hoặc trả, gửi Lead xem |
| 4 | Dev 2 | Dựng sau khi xong GD-152, vì cùng file `cham.mjs` |

Bước 1 và 2 làm song song: Art Lead bắt đầu ngay từ chất liệu và hình túi, khớp bố cục khi gd-ux gửi thẳng sang.

## Bản nào

- Bản 136: GD-152 (tỉ lệ màn hình) và tiếng khoan.
- Bản 137: nhạc và giao diện điện thoại. Phần nào xong trước thì lên trước.
