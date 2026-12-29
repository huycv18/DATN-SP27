# Đợt 65: camera thôi lắc, tách đi bộ và chạy (GD-160, GD-161)

Slug: `game-moi`. Lead 2026-12-29, chơi bản 140 trên điện thoại:
- "Cam hiện tại khi di chuyển nhân vật ngoài không gian cam lắc qua lắc lại rất mạnh khiến tôi rất chóng mặt, nguyên nhân do đâu?"
- "Khi di chuyển đi bộ hãy tách đi bộ bthg và chạy ra đừng cho vào chung. Pc thì giữ shift để chạy còn mobile thì nút riêng."

## A. GD-160: camera thôi lắc. LÀM GẤP, ra riêng thành bản 141

### Nguyên nhân (GDM đo bằng mã camera bản 140, `core/camera.mjs`, `core/world.mjs`)

Bay qua lại hai bên, đo tâm camera trôi so với người trên màn 962 x 325:

| Bản | Lắc | Trôi nhanh nhất |
|---|---|---|
| 139 | 102 px | 155 px mỗi giây |
| 140, chỉ bay | 134 px | 241 px mỗi giây |
| 140, vừa bay vừa bắn từng phát | **217 px** | **441 px mỗi giây** |
| Bám sát người, không nhìn trước | 38 px | 76 px mỗi giây |

Bốn thứ cộng lại: nhìn trước 1,9 u theo vận tốc nên mỗi lần đổi hướng là đảo bên, trượt 2,6 u theo hướng ngắm bật tắt theo từng cú kéo cần, camera lùi ra rồi vào lại mỗi lần ngắm súng xa, và khung gần làm mọi thứ to lên. Đây là lỗi của đề dot62 do GDM viết, không phải của Dev.

### Luật mới, chỉ cho màn chạm

1. **Camera bám sát người, người gần như đứng yên giữa màn.** Bỏ nhìn trước. Bỏ phần bù theo vận tốc. Thời gian làm mượt khoảng 0,1 giây, vùng chết 0.
2. **Bỏ trượt theo hướng ngắm.**
3. **Cỡ khung không đổi theo việc ngắm.** Cầm Stasis Gun hoặc Plasma Rifle trên tay thì khung 4,2, cầm món khác thì 3,6. Chỉ đổi khi đổi món, đổi êm trong 0,8 giây.
4. Dash, trúng đòn, giật súng không làm tâm camera nhảy. Rung màn giữ như cũ, tắt khi bật Giảm chuyển động.
5. Lệch về phía trạm lúc gần cửa khí Ember: giữ, vì nó đổi rất chậm. Đo thấy vượt đích ở dưới thì bỏ nốt.
6. Trận Scrapmaw: vẫn lệch về phía nó, nhưng tâm camera không trôi so với người quá 60 px mỗi giây.
7. **Đích đo:** cả bốn ca (bay qua lại, vừa bay vừa bắn, Dash liên tiếp, bay vòng tròn) lắc không quá 45 px, trôi không quá 90 px mỗi giây ở 962 x 325. Viết thành phép kiểm để không tái phạm. Mẫu cách đo: bảng trên, đổi hướng mỗi giây.
8. Máy tính: chưa bị chê, giữ nguyên. Đo cùng bốn ca trên máy tính, ghi số, gửi GDM.

Mất gì: không còn thấy xa thêm phía trước. Mũi tên mép màn đã có nên chấp nhận. gd-combat chạy lại phép kiểm trên mã mới, không giữ bản 141 lại để chờ, trừ khi có ca bị đánh mà không báo.

## B. GD-161: đi bộ và chạy tách riêng, vào bản kế

Hiện mới bước là đi bộ 1,4 u mỗi giây, giữ hướng 1 giây thì tự lên chạy 2,3. Lead muốn tự mình chọn.

| Máy | Đi bộ | Chạy |
|---|---|---|
| Bàn phím, chuột | WASD, bấm sàn để đi | **Giữ Shift** |
| Điện thoại | Cần trái | **Nút Chạy** ở chỗ nút Dash lúc bay. Chạm một lần là bật, chạm lần nữa là tắt, đang bật thì nút sáng cam |
| Tay cầm | Cần trái | Giữ RB, cùng nút với Dash lúc bay |

1. Mặc định luôn là đi bộ, giữ bao lâu cũng không tự chạy. Bỏ `JogDelaySeconds`.
2. Tốc độ giữ số đang có: đi 1,4, chạy 2,3 (Lead từng trả lại 5,5 và 3,0 vì quá nhanh). Chuyển giữa hai nhịp trong 0,3 giây.
3. Dáng đi và dáng chạy là hai động tác riêng đã có sẵn (`Walk`, `Run`), không pha lưng chừng ngoài lúc chuyển.
4. Bấm sàn hay bấm tên phòng để tự đi thì cũng theo nút Chạy hoặc Shift. Cách phòng đích xa thì vẫn đi bộ nếu người chơi không bật chạy.
5. Trên điện thoại, nút Chạy nhớ trạng thái khi qua phòng, tắt khi rời trạm.
6. **Cảng trong giờ bán giữ tốc độ riêng 4,75 như cũ**, không cần giữ nút, vì số khách và thời gian chờ đã tính theo nó.
7. Station Cinder: đang bay nên không áp.
8. Tiếng bước chân theo đúng hai nhịp. Dòng chỉ dẫn cho người mới, trang Cách chơi, bảng phím: thêm "Giữ Shift để chạy", "Nút Chạy".
9. Nút dùng khung của bộ giao diện điện thoại (GD-154), hình người chạy. Thiếu hình thì hỏi Art Lead, trong lúc chờ dùng hình Dash.
