# Đợt 74: bỏ phanh, thả tay là tự hãm trôi (GD-172)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Vào bản 146. Lead:

"tôi bảo bỏ tính năng phanh đi rồi mà, khi User di chuyển họ thả nút di chuyển hay đứng lại thành có thêm thành động phanh trôi là được, tính năng phanh cùng nút phanh nó bị thừa quá"

Thay phần "có phanh chủ động" của D-EXP-01. Quán tính nhẹ, tự giảm tốc và ngắm độc lập giữ nguyên.

## Luật mới

1. **Không còn thao tác phanh.** Bỏ nút Phanh trên điện thoại, phím Space, nút LT trên tay cầm, trạng thái Phanh.
2. **Thả tay là tự hãm.** Buông phím hay cần thì nhân vật trôi một đoạn ngắn rồi dừng. Giảm tốc 16 u/s2 (đang 12): từ 4,8 u/s dừng sau 0,3 giây, đi thêm 0,72 u. Số PROPOSED, chỉnh theo cảm giác tay khi chơi thử.
3. **Động tác hãm chạy tự động** lúc buông: chân văng tới trước, thân ngả ngược, vòi đẩy phụt ngược một nhịp, tiếng xì ngắn. Dùng lại đúng động tác và tiếng Phanh đang có. Mạnh nhẹ theo tốc độ lúc buông, trôi chậm thì không diễn. Bấm hướng mới thì ngắt ngay.
4. Đẩy ngược hướng đang trôi vẫn đảo chiều gấp 1,5 lần như cũ. Đó là cách dừng gấp cho ai cần.
5. Choáng, bị luồng khí đẩy, dòng cuốn ở rìa: giữ số cũ, không diễn hãm.
6. Space và LT để trống. Không gán việc khác khi chưa có lý do.

## Phải dọn hết

| Chỗ | Việc |
|---|---|
| Màn chạm | Bỏ nút Phanh. Dash và Chạy dời vào chỗ dễ với nhất của ngón cái phải, không để lỗ trống |
| Gợi ý và Cách chơi | Bỏ bài `tut.t05`, dòng Phanh ở bảng phím, trang Cách chơi, sổ tay, mẹo màn tải |
| Tài liệu | `nguoi-choi.md`, `ux-ui.md`, `ho-so-nhan-vat.md`, `ux/dien-thoai.md`, các tab TSV Player, Tutorials, MVP Criteria Checklist, Assets, AUDIO ASSETS LIST, `strings.tsv` |
| Phép thử "dừng cách đích 0,5 u bằng phanh trên 90% lượt" | Đổi thành thả tay để dừng cách đích 0,7 u |
| Bot test, lượt chơi tự động, số đo | Thôi bấm phanh |

Bản lưu và cài đặt phím cũ còn mục phanh thì bỏ qua, không lỗi.

## Ai làm

| Phiên | Việc |
|---|---|
| Dev 2 | Mã: điều khiển, màn chạm, động tác, tiếng, gợi ý, test |
| gd-character | `nguoi-choi.md`, `ho-so-nhan-vat.md`, tab Player |
| gd-ux | `ux-ui.md`, `dien-thoai.md`, tab Tutorials, MVP Criteria Checklist, `strings.tsv`, vị trí nút mới |

## Xong khi

- Tìm chữ "phanh" trong game đang chạy không còn chỗ nào người chơi thấy.
- Nhặt đồ, khoan, móc buồng vẫn làm gọn khi chỉ thả tay: lượt chơi tự động cả chương vẫn qua, thời gian không dài hơn 5%.
- Clip thả tay ở ba tốc độ và ảnh màn điện thoại sau khi bỏ nút, gửi GDM.
