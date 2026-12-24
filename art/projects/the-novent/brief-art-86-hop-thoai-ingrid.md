# Brief ART-86 - Màn trò chuyện với Ingrid ở Xưởng (UI-53)

Người giao: phiên quản lý phòng Artist, 2026-12-25. Người làm: phiên `viet-niamh-cs`.
Lời người dùng: "cho t thêm 1 bối cảnh có Khung trò chuyện của nhân vật trong game nhé, ở khoang sửa đồ của ingrid và ingrid cũng đang nói (theo cốt truyện)".

## Khoảnh khắc
Mốc C1.4, người chơi vừa mang vật liệu về sửa Xưởng (KH05). Ingrid cầm bo mạch cháy, chê, rồi vẫn nhận hết. Xưởng **còn hỏng**: vách nứt, tủ bung, cánh tay máy tắt, vài đèn cam yếu.

| Hình | Câu, chép nguyên từ `cot-truyen.md` mục lời thoại chương 1 | Nút |
|---|---|---|
| Màn chính (VO_ING_07) | Bo mạch này cháy quá nửa. Thôi, đưa hết đây. | Xong (câu cuối) |
| Trạng thái phụ (VO_ING_01) | Đừng cảm ơn. Đưa tôi cái cờ lê. | Tiếp |
| Trạng thái phụ (VO_ING_06) | Xưởng hỏng. Mang mảnh vỏ, quặng, cáp và bo mạch về đây. | Xong |

Không thêm câu nào khác, không cho Việt nói (nhân vật người chơi im lặng).

## Bố cục, theo `projects/game-moi/ban-giao/ui-concept/ux-tung-man.md` mục U1.4 (gốc repo)
| Phần | x | y |
|---|---|---|
| Ingrid nửa người, không khung, đứng trước hộp | 58-538 | 420-1080 |
| Hộp lời, trắng ngà, chất đồ nghề cứu hộ | 440-1862 | 790-1032 |
| Thẻ tên "Ingrid", gối mép trên hộp | 580-900 | 762-814 |
| Câu nói, cỡ 32, tối đa 2 dòng | 580-1780 | 846-940 |
| Bỏ qua, chữ thường kèm thẻ phím Esc | 1380-1540 | 960-1012 |
| Tiếp hoặc Xong, nút chính | 1620-1832 | 952-1012 |

- Cảnh sau chỉ tối dần ở 35% đáy màn, không phủ tối cả màn. Ẩn HUD khi thoại.
- Font, thẻ phím, màu nút cùng bộ với `C/08-ui-art/menu-chinh/`. Chữ trên nền ngà tương phản ít nhất 4,5.
- Thẻ tên dùng màu xanh đồ bảo hộ của Ingrid.

## Hai chặng
1. **Làm ngay, chỉ bằng code:** hộp thoại thật. Ingrid cắt từ `nguoi/chinh/bieu-cam-ingrid-v7.png` (Bực cho VO_ING_07, Bình thường cho hai câu kia), ghép thân từ `turnaround-ingrid-v7.png` nếu cần đủ nửa người. Nền tạm từ `boi-canh-roi/3-xuong-canh-tay-may*` làm tối nhẹ. Ra `thoai-v1.png`, `thoai-trang-thai.png`.
2. **Sau 09:27 khi quản lý nhắn, sau nền menu:** hai lượt sinh, một lượt bù.
   - Nền: Xưởng lúc hỏng, góc nhìn và nét như ART-84 (dùng lại `boi-canh-moi/gen/t2.txt` và hai ref ở `boi-canh-moi/ref/`), giữ đồ đạc KH05 ở `tram/04-cat-mai-v3.png`. Trong phòng có Ingrid và Việt nhỏ, đứng đối diện nhau cạnh bàn chế, nằm ở nửa trên khung để hộp thoại không che.
   - Ingrid nửa người: miệng đang nói, mày cau, một tay giơ bo mạch cháy xém, tay kia chống hông. Đúng mặt `than-mat-moi-ingrid.png`, đúng đồ turnaround v7. Cao ít nhất 1000 px, nền phẳng để tách.
   - Ra `thoai-v2.png`.

Ra `C/08-ui-art/hop-thoai/`, kèm `dung.py`, `ghi-chu.md`, `gen/` (viết sẵn hai prompt). Không commit, không chạy lệnh Photoshop.

# Đổi hướng, 2026-12-25 (phần này thắng phần trên)

Người dùng, chỉ vào `thoai-trang-thai.png`: "bản 06 nhưng backgorund là góc isometric ở khoang của bà ý nhé. tự phát triển khoang dựa trên ref t gửi vừa nãy".

- **Màn chính là câu VO_ING_06:** "Xưởng hỏng. Mang mảnh vỏ, quặng, cáp và bo mạch về đây.", nút Xong.
- **Giữ nguyên Ingrid** của bản 06: dáng vác cờ lê, mặt, đồ. Bỏ hình cầm bo mạch. Chỉ một sửa nhỏ: miệng hé đang nói, vì người dùng đã dặn "ingrid cũng đang nói". Sửa miệng không ra được mặt đúng thì giữ miệng cũ.
- **Nền: khoang Xưởng của Ingrid, isometric 45 độ, phủ kín khung.** Góc nhìn, tỉ lệ và độ dày đồ đạc theo `boi-canh-moi/ref/goc-nhin-game.webp`, nét và màu theo `boi-canh-moi/ref/style.webp`. Được tự phát triển khoang:
  - Giữa phòng: cánh tay máy cam lớn đã tắt, gục xuống, trên bệ tròn có vạch sơn cam.
  - Sát vách sau: bàn chế dài có ê tô và mỏ hàn, bảng treo dụng cụ (cờ lê, búa, kìm cỡ lớn hợp Ingrid), máy tinh chế có ống khói và cửa lò nguội, kệ bánh răng.
  - Bên phải: tủ điện bung nắp lòi dây, giá để mảnh vỏ tàu, thùng quặng, cuộn cáp, khay bo mạch cháy. Bốn thứ này đúng là bốn món câu thoại nhắc tới, xếp gần như trống để thấy đang thiếu.
  - Góc riêng của Ingrid: ghế xoay cũ, cốc, thảm cuộn màu vàng như cuộn đeo ở hông.
  - Hỏng: vách nứt, một tấm sàn bật, vài vết cháy, đèn cam yếu chỉ sáng hai chỗ, màn hình tắt trừ một cái chập chờn xanh lam.
  - Không người, không giao diện, không chữ.
- Vùng đáy từ y 760 trở xuống và góc dưới trái bị khung thoại và Ingrid che: đồ quan trọng đặt ở nửa trên và bên phải.
- Vẫn dời câu nói khỏi khuỷu tay, xóa mảng xám cạnh găng tay.

Ra `nen-xuong-iso.png` (nền sạch, dùng làm bối cảnh riêng được) và `thoai-v2.png`. Một lượt sinh nền, một lượt bù, một lượt sửa miệng.
