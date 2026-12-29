# Ba hình cho phần mở đầu (GD-166)

Có hình cho cảnh sửa neo xong, tờ Tikko vẽ trong Sổ tay và bong bóng của Tikko lúc chưa ai dịch. Xem trước: `art/C/34-mo-dau/to-canh-neo.png` và `to-bong.png`. GDM duyệt cảnh neo và tờ vẽ 2026-12-29. Lead duyệt bong bóng bản vẽ lại, mặt Tikko và mẫu đồng Tally cùng ngày, Dev nối được.

| Hình | File trong `greybox-web/anh/` | Cỡ | Nơi dùng |
|---|---|---|---|
| Đồ của cảnh neo | `ui/tranh/neo-canh.webp`, bảng `neo-canh.json` | 1095 x 530 | `src/ui/man/neo.mjs` |
| Tờ Tikko vẽ | `ui/tranh/ve-tikko.webp` | 960 x 720, nền trong | Sổ tay, sau khi Tikko đưa hình |
| Bong bóng | `ui/bong-tikko.webp`, bảng `bong-tikko.json` | 7 ô, mỗi ô 240 x 132 px màn, nét gấp đôi | Cảng, và cuối cảnh neo |

## Cảnh sửa neo xong

Dài 8,8 giây. `neo-canh.json` ghi sẵn thứ tự lớp, tọa độ và mốc giây. Phim thử dựng từ chính bảng này, nên làm theo bảng là ra đúng cảnh.

| Giây | Chuyện xảy ra |
|---|---|
| 0 tới 2,2 | Bãi vỡ lướt qua cửa sổ, trạm đang xoay |
| 1,8 tới 2,2 | Móng neo phóng ra, cắm vào xác tàu. Màn rung, đèn phòng nháy |
| 2,2 tới 3,9 | Dây căng, bãi vỡ chậm lại, giật nhẹ rồi đứng yên |
| 3,9 tới 5,0 | Trời tối. Từ 4,5 giây có một đốm sáng nhỏ ngoài xa bay ngang sang phải |
| 5,2 tới 5,6 | Đèn dock chớp hai lần rồi sáng. Trên vách có ba đèn báo, một sáng, hai tắt |
| 5,8 tới 6,15 | Đốm sáng khựng lại rồi đổi hướng về phía đèn dock |
| 6,15 tới 7,75 | Đốm sáng lớn dần thành tàu Tikko, mũi tàu chạm vòng neo |
| 7,9 | Bong bóng bật ra |

- Ba lớp nền lấy lại từ `anh/splash/`: `ngu-dong-xa`, `nhin-tren-gan`, `ngu-dong-giua`. Bản điện thoại phải nạp được ba file này.
- Quầng đèn và lớp tối vẽ bằng mã, số nằm trong bảng.
- Cách nội suy: `deu` là u, `cham` là 1 - (1 - u)², `mem` là u²(3 - 2u), `nhanh` là u².
- Màn dẹt như 962 x 325 giữ nguyên bề ngang, cắt bớt trên dưới. Đã thử, vẫn thấy đủ đèn dock, tàu, bong bóng và ba đèn báo.
- Tắt chuyển động thì vẽ thẳng khung cuối. Bấm một lần để nhảy tới khung cuối, bấm lần nữa mới đóng.

## Tờ Tikko vẽ

Nhìn lần đầu giống lò xo quấn quanh cái đèn, trên đầu có bánh răng. Nghe Linh nói xong thì nhận ra Scrapmaw cuộn quanh lõi, vòng gai là miệng. Ba nét tím nối ra ba ô vuông là ba chỗ nó bám, thoại của Ingrid nhắc tới. Có cánh cửa, chữ Oru và Tikko tự vẽ mình: bốn tay, đội hộp. Không ghi chú thích giải nghĩa cạnh hình.

## Bong bóng

| Ô | Dùng khi |
|---|---|
| `ghe` | Tàu cập |
| `xin` | Gọi món |
| `cho` | Chờ lâu |
| `tra` | Nhận hàng |
| `oxy` | Hết phiên |
| `ve` | Đưa tờ hình vẽ |
| `chao` | Rời bến |

- Cỡ nhỏ nhất còn đọc được là rộng 90 px màn. Nên để từ 120 px.
- Đuôi chỉ xuống góc trái, chót ở (30, 127) của ô. Đừng lật ngang, hình bên trong sẽ lật theo.
- Bản vẽ lại 2026-12-29: mọi hình cùng nét mực với tàu và kiện hàng, thay bản đầu bị Lead chê lẫn hai kiểu. File, số ô và cỡ ô giữ nguyên, không phải sửa mã.
- Chân dung Tikko ba nét mặt (vui, sốt ruột, chào) ở `art/C/34-mo-dau/chan-dung-tikko-*.png`, cao 480 px, nền trong. Dùng được cho wiki và khung thoại.
- Khi đã có người dịch thì bỏ bộ này, dùng bong bóng chữ như cũ.
