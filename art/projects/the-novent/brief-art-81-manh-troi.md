# ART-82: 16 mảnh vỡ trôi tầng giữa (GD-133)

Tên file còn số 81 vì phiên vẽ đang đọc, mã đúng là ART-82. Art Lead viết 2026-12-26. Đề gốc, đọc phần cuối: `projects/game-moi/briefs/dot47-tang-giua-va-bong.md`. Phiên làm: `art-trang-bi`. Vào bản 122, Lead đang chờ.

**Đích:** bay ngoài trạm thấy mảnh vỡ thật trôi giữa mình và con tàu lớn bên dưới, cùng một tay vẽ với con tàu đó.

**Vì sao vẽ lại:** 17 hình `L2-*` cũ là bóng phẳng một màu xanh. Trong game chúng thành vệt xanh trong mờ, lạc hẳn. Xem sáu ảnh ở `C:/Users/AHy/AppData/Local/Temp/novent-kiem/121/` (`ngay-Near.png`, `ngay-Mid.png`, `ngay-Far.png`, ba ảnh `dem-*`).

## 16 mảnh

| Tờ | Mảnh |
|---|---|
| 1 | Tấm vỏ sọc cam, đoạn dầm giàn, ống gãy, nắp khoang tròn, khung cửa sổ vỡ kính, tấm pin nứt |
| 2 | Đoạn sườn cong, bó cáp đứt, cánh quạt thông gió, thùng móp, mảnh lan can, tấm sàn có đinh |
| 3 | Hai tảng đá, hai tảng băng (khu Xa) |

## Vẽ thế nào

- Ba lượt GPT, mỗi tờ một lượt, chạy cùng lúc `LUOT=2`. Mảnh cách xa nhau trên nền phẳng một màu để tách. Thêm tối đa ba lượt sửa.
- Ảnh mẫu cho GPT: `projects/game-moi/greybox-web/anh/canh/mon/vg1-*.webp`, `vg2-*.webp` (đổi sang PNG, lót nền). Chép đúng nét viền sẫm, màu tím xám hồng, mép rách nhuộm cam gỉ.
- Góc nhìn: xiên từ trên như cảnh game, thấy mặt trên và một phần cạnh dày. Mỗi mảnh nghiêng một kiểu vì đang trôi, nhưng không mảnh nào nhìn chính diện hay nằm ngang hẳn. Mảnh sẽ tự xoay nhẹ trong game nên không có bóng đổ và không có hướng sáng gắt.
- Dáng gọn, đọc ra ở 60 px. Ít chi tiết hơn vg1, vì mảnh nhỏ và trôi phía sau.
- Tối và nhạt màu hơn vật nhặt. Không trắng, không xanh ngọc, không đèn sáng, không viền sáng. Băng là xám tím nhạt, không phải xanh lơ. Đá khác hẳn vật cản đá đang có trong game: xem `ngay-Mid.png`, bên trái.
- Kính của khung cửa sổ và tấm pin cũng phải đục, không nhìn xuyên.

## Tách nền và cỡ

- Dùng cách tách nền đã làm cho icon và vật phẩm. Mép nét, không viền lem màu nền, độ đục bên trong 100%.
- Cạnh dài 150 tới 400 px, ở 108 px mỗi u. Cỡ khác nhau, đừng đều tăm tắp. Cắt sát mép.
- Tổng 16 file webp dưới 400 KB, mở ra dưới 8 MB.
- Tên: `troi-vo-soc`, `troi-dam`, `troi-ong`, `troi-nap`, `troi-cua-so`, `troi-pin`, `troi-suon`, `troi-cap`, `troi-quat`, `troi-thung`, `troi-lan-can`, `troi-san`, `troi-da-1`, `troi-da-2`, `troi-bang-1`, `troi-bang-2`.
- Chưa đặt vào `greybox-web/anh/`: bản 121 đang đóng gói từ đó. Để ở `art/C/28-manh-troi/xuat/`.

## Giao

- `to-duyet.png`: đủ 16 mảnh đặt trên nền cảnh thật của ba khu, đúng cỡ trong game, có người chơi và một vật nhặt cạnh đó để so. Nửa trên ban ngày, nửa dưới ban đêm, đúng độ sáng của game. Nền không được còn mảnh trôi cũ.
- `to-16.png`: 16 mảnh phóng to trên nền tối phẳng, có tên.
- Một hàng thu 60 px và một hàng ảnh xám.

## Đạt khi

- Nhìn nửa giây phân biệt được mảnh trôi với vật nhặt và vật cản.
- Đặt trên boong vg1, vg2 thì cùng nét, cùng họ màu, nhưng vẫn tách được khỏi boong, kể cả đêm khu Giữa.
- Không mảnh nào trong mờ.

## Đang dừng (26/12, Lead dừng sau bản 121)

**Đã xong:** đủ 16 mảnh đã vẽ, tách nền, 229 KB, mở ra 4,7 MB. Art Lead soi trên cảnh thật, đạt. Tờ duyệt `art/C/28-manh-troi/to-duyet.png` và `to-16.png`. Hình ở `art/C/28-manh-troi/xuat/`. Tờ băng dùng `gpt-3b.png`, bản `gpt-3.png` bỏ vì băng giống đá.

**Chưa làm:** GDM và Lead chưa duyệt, chưa vào game.

**Bước kế khi mở lại:**
1. GDM duyệt `to-duyet.png`.
2. Chép 16 webp vào `greybox-web/anh/` kèm bảng khai.
3. Dev sửa ba chỗ trong `render.mjs`: ban đêm mảnh đang bị làm tối hai lần, bỏ một lần. Bỏ lớp phủ xanh. Vẽ theo cỡ thật của hình. Không bỏ lần làm tối thừa thì đêm khu Giữa gần như không thấy mảnh, xem hàng cuối của tờ duyệt.
4. Sửa mã cũ ART-81 còn ghi trong tiêu đề `to-16.png` và đầu `cat_troi.py`.
