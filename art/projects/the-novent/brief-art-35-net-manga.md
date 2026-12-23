# Brief ART-35 - Thử thêm nét manga cho Niamh và Việt (slug: the-novent)

> **2026-12-23:** Lead trả bản đầu ("đi nét không có nguyên lý gì vậy"). Bảng chỗ đi nét và phần gạch bóng dưới đây hết hiệu lực, dùng `luat-di-net.md`.

Người giao: Art Leader, 2026-12-23. Niamh: phiên `art-canh-mau`. Việt: phiên `art-viet`.
Lead: "thêm một số line managa vào xem". Đây là bản thử. Bản đã chốt giữ nguyên, nét mới nằm ở lớp riêng `net-manga`, bật tắt được.

## Nét manga ở đây là gì
Nét mực vẽ tay thêm lên trên mảng phẳng: gạch bóng song song, nét gấp vải, sợi tóc, vài mảng đen đặc nhỏ. Màu nét `#0A0D22`. Không chấm tram, không gradient, không đổi dáng, không đổi màu.

| Chỗ | Nét |
|---|---|
| Rìa mảng bóng: dưới gấu áo khoác, nách, dưới cổ áo, sau gối, trong miệng ủng | Cụm 4 đến 8 gạch song song, đầu dày đuôi nhọn, dài ngắn lệch nhau, chạy theo chiều khối |
| Khuỷu tay, chỗ xắn tay, eo, gối, cổ chân | 2 đến 4 nét gấp tỏa ra từ một điểm |
| Tóc | Sợi dài chạy theo lọn, tụ ở gốc và chỗ ngoặt, thưa ở giữa. Vài khe đen đặc nhọn giữa các lọn |
| Mặt | Rất ít: vài gạch dưới mí, dưới cằm, một hai gạch ở sống mũi. Không gạch trên má |
| Đồ đen | Vài gạch sáng `#55596E` theo cạnh, vì nét đen không thấy |

Gạch theo cụm, giữa các cụm để trống. Rải đều khắp người là hỏng. Độ dày bằng 1/3 đến 1/2 viền ngoài.

## Hai mức
- **Vừa:** chỉ ở các chỗ bóng sâu nhất, khoảng 8 đến 12 cụm toàn thân.
- **Đậm:** thêm cụm ở tóc, đùi, tay áo, ủng và vài mảng đen đặc, khoảng gấp đôi mức vừa.

Vẽ bằng VectorCraft, nét có width profile nhọn đuôi. Không dùng GPT, không rải bằng ngẫu nhiên.

## Đầu ra, `C/05-nhan-vat/art-35/<niamh hoặc viet>/`
`so-sanh.png` (đặt cạnh nhau: không có, vừa, đậm), `can-canh.png` (mặt, áo, chân ở mức đậm, 200%), `thu-nho.png` (cả ba mức ở 108 px), `vua.png`, `dam.png` nền trong, `net-manga.vectorcraft` có hai nhóm `vua`, `dam`.

**Đạt khi:** nhìn như người cầm bút vẽ, chiều gạch theo khối, mặt vẫn sạch, ở 108 px không thành vết bẩn. Xong nhắn Art Leader ngay. Không commit, không push, không xóa file.
