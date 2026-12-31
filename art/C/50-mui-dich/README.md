# Dấu chỉ đích cạnh nhân vật (GD-213)

Lead 2026-12-31: "Mũi tên tam giác cam cam vẫn phèn quá sửa lại đi tôi ko chú ý được" (GDM chuyển). **Ba kiểu, chờ chọn một rồi mới xuất hình cho Dev.** Art nghiêng A.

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
