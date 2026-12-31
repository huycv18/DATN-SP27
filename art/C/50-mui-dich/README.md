# Dấu chỉ đích cạnh nhân vật (GD-213)

Lead 2026-12-31: "Mũi tên tam giác cam cam vẫn phèn quá sửa lại đi tôi ko chú ý được" (GDM chuyển). **GDM chọn kiểu A (2026-12-31), đã xuất hình cho Dev.** Lead chưa xem.


**Bản đang dùng: `kim.mjs`, kim bằng ánh sáng, thay kiểu A.** Lead xem kiểu A trong game: "cái mũi tên la bàn làm bé thôi mà làm bằng kiểu năng lượng sáng Neon đi đừng làm bằng icon nó bị thô" (GDM chuyển). GDM soi đạt, đã giao Tech Lead.

- `veKim(g, X, Y, ux, uy, s, time, yen, bep)`: vẽ bằng canvas, không cần hình. Dài 33 px ở màn 750 x 260. `s` lấy như dấu về trạm (`pxMay()`), `bep` là `cam.proj().squash`. Tâm cách người 42 px, tránh HUD bằng `choDau`, cạnh 32.
- Phần đứng yên vẽ một lần rồi giữ lại, mỗi khung chỉ dán một hình, một quầng sáng và bốn hạt, không dùng làm mờ nên nhẹ.
- Nhịp 1,2 giây: sáng chạy từ đuôi ra mũi, tới mũi thì nhấp và nhích ra 2 px. Giảm chuyển động thì đứng yên.
- `to-kim.webp`: ba nền cũ và tám hướng. `kim-dong.webp`: lúc chuyển động. `xem-kim.html`: trang ghép.

## Kiểu A và ba kiểu đầu, đã thay

| File | Là gì |
|---|---|
| `to-mui.webp` | Mũi tên đang có và ba kiểu A, B, C trên nền tối, sáng, nhiều cam. Cắt từ ảnh game 750 x 260 mật độ 3, cỡ thật. Hàng cuối đặt cạnh dấu về trạm |
| `mui-dong.webp` | Ba kiểu lúc chuyển động, một nhịp 1,2 giây |
| `ve_mui.py` | Vẽ và ghép. Chạy: `python -B -X utf8 ve_mui.py <thư mục ảnh nền>` |

| Kiểu | Hình | Chuyển động | Điểm yếu |
|---|---|---|---|
| A. Kim dẫn đường | Kim la bàn của bộ đồ: đầu trắng ngà hai mặt vát, đuôi cam, trục vàng | Giật nhẹ ra phía đích rồi về | Ít nhịp nhất |
| B. Đèn bay soi đường | Đèn nhỏ rời khỏi vai, soi luồng sáng | Ba vạch sáng chạy ra đích | Nhiều chi tiết, dễ bị nhìn thành con vật hay tên lửa |
| C. Vệt đèn sàn | Cùng họ với vệt chỉ đường trong trạm | Sáng chạy dần ra đích | Méo ở hướng chéo, hơi giống nút Dash |

**Vì sao mũi tên cũ không ai thấy:** `veDich` vẽ 28 đơn vị khung, không phóng theo điện thoại, nên ở 750 x 260 chỉ còn khoảng 7 px. Dấu về trạm rộng 44 px. Nó lại là mảng cam phẳng, không viền.

Cả ba dài khoảng 45 tới 50 px, viền tối 2 px, thân trắng ngà, quầng sáng mỏng. Đặt cách người 46 tới 50 px. Khi vào game nên dùng lại cách tránh HUD và câu nhắc của dấu về trạm (`choDau` trong `src/render/dau-ve.mjs`). Trong ảnh ghép, chỗ đặt do tay chọn, chưa chạy luật tránh.

## Hình đã giao, kiểu A

| File trong `xuat/` | Cỡ | Là gì |
|---|---|---|
| `kim-de.webp` | 240 x 240, mật độ 3 trên cạnh 80 | Đế tối và quầng sáng, vẽ trước |
| `kim-mat.webp` | như trên | Mặt kim, vẽ sau, nhấc lên 2,4 px |

`to-xuat-a.png`: tám hướng vẽ lại bằng đúng phép đặt dưới đây.

```js
// s: px khung cho 1 px ở màn 750x260, lấy như dấu về trạm: mayManCham() ? pxMay() : 1.6
// (ux, uy): hướng ra đích trên màn, dài 1. (X, Y): chỗ đặt. b = cam.proj().squash
const f = (time / 1.2) % 1, d = yen ? 0 : 5 * Math.sin(f * Math.PI) ** 6; // giật ra 5 px rồi về, 1,2 giây một nhịp
for (const [hinh, cao] of [[de, 0], [mat, 2.4]]) {
  g.save();
  g.translate(X, Y - cao * s); g.scale(1, b); g.rotate(Math.atan2(uy / b, ux));
  if (ux < 0) g.scale(1, -1); // mặt sáng luôn ngửa lên
  g.drawImage(hinh, (d - 40) * s, -40 * s, 80 * s, 80 * s);
  g.restore();
}
```

- **Cỡ phải nhân `s`.** `veDich` đang vẽ theo đơn vị khung nên ở điện thoại chỉ còn 7 px.
- Tâm hình cách người 50 px. Phần nhìn thấy dài khoảng 48 px. Tránh HUD và câu nhắc bằng `choDau`, cạnh 50.
- Độ đậm luôn 1, không nháy, để khác dấu về trạm (dấu đó nháy). Giảm chuyển động thì đứng yên.
- Chưa thử lúc hiện cùng dấu về trạm. Nếu hai dấu cùng hướng, đề nghị dời kim ra xa hơn.
