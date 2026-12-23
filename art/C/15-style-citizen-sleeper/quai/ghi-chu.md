# 4 quái nhỏ theo cách vẽ nhân vật Citizen Sleeper (2026-12-23)

**Ảnh AI (GPT), bản concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau.

## Bản trình

| File | Là gì |
|---|---|
| `so-sanh-1920x1080.png` | Tờ so sánh: mốc, bản mới, tô đen, cỡ trong game |
| `driftmoth.png` | Nền trong |
| `skitter-ray.png` | Nền trong, hình mẫu của cả bộ |
| `sting-krill.png` | Nền trong, bản gọn (2 cánh, 3 chân, 3 đèn) |
| `sting-krill-bay.png` | Bầy 6 con ghép từ một con, đổi cỡ, góc và hue nhẹ |
| `arc-eel.png` | Nền trong |
| `sting-krill-v1-1.png` | Phương án sát mốc hơn (3 cánh, 5 chân, 4 đèn) |

Bản gen gốc là `*-v1-1.png` và `sting-krill-v2-1.png`, prompt là `prompt-<tên>.txt`, ảnh mốc đã cắt ở `ref/`. Dựng lại PNG, bầy và tờ từ `art/`: `python -I C/15-style-citizen-sleeper/quai/dung.py`.

Công thức gen: `--edit --transparent`, ref 1 là ảnh mốc của loài, ref 2 là `viet-ngoai-v3a-1.png`, ref 3 là `skitter-ray-v1-1.png` để cùng một tay vẽ. 5 lượt gen (4 loài, 1 lượt làm lại Sting Krill từ mốc). Sửa bằng code: bỏ sương alpha, kéo trắng ngả be về `#F3EFE6`.

## Kiểm đọc hình

Tương phản trung vị của hình với nền navy `#1A2157` của map:

| Loài | Tương phản | Cạnh dài trong tờ | Đọc bằng mắt trên navy |
|---|---|---|---|
| Driftmoth | 10,6:1 | 58 px | Rõ |
| Sting Krill | 3,8:1 | 56 px | Được, nhờ cánh sáng và đèn vàng |
| Skitter Ray | 2,3:1 | 112 px | Được, nhờ vạch trắng |
| Arc Eel | 2,1:1 | 138 px | Rõ, nhờ mào, vạch điện và bụng trắng |

Cạnh dài là cạnh khung hình, chưa quy đổi theo chiều dài thân trong `brief-tung-loai.md`.

## Còn lỗi

- Sting Krill đứng trên giàn tím đậm thì thân chìm, chỉ còn cánh, đuôi và đèn vàng đọc được. Hướng sửa: viền sáng mảnh quanh Driftlife bằng shader, hoặc đẩy thân sang tím hồng bằng code.
- Skitter Ray: chóp đuôi còn nhọn và có mặt khối hơi giống 3D, đầu cánh khá nhọn. Giữ theo mốc sửa tay.
- Driftmoth: râu gần mất ở cỡ 58 px.
- Sting Krill bản gọn bỏ vòng sau đầu của mốc.
- Mỗi loài mới một tư thế, chưa có trạng thái báo đòn. Góc nhìn giữ theo mốc, chưa phải top-down 45 độ của Lead.
- Việt trong tờ là `viet-ngoai-d1-1.png`, bản tạm.
