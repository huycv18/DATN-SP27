# Hình dải buổi trong ngày (GD-178)

**Tạm dừng nối (2026-12-29):** Lead bỏ dải ba ô, đổi sang mặt đồng hồ ở góc, đang chờ chọn phương án. Ba hình buổi trong `buoi-h.webp` vẫn dùng lại.

Đủ hình cho dải Sáng, Chiều, Tối và ô buổi lúc bay, vào bản 147. gd-ux và GDM duyệt 2026-12-29. Xem trước: `art/C/35-hud-buoi/to-buoi.png`, hàng dưới là cỡ thật trên điện thoại. Luật và chỗ đặt theo `ux-ui.md`, mục "Buổi trong ngày".

Số ghi theo px ở 962 x 325, máy tính nhân 1,6. Hình nét gấp 3. Bảng máy đọc: `greybox-web/anh/ui/buoi.json`.

| File trong `anh/ui/` | Là gì | Cách dùng |
|---|---|---|
| `buoi-h.webp` | 9 hình một màu, ô 24 px xếp ngang | Làm `mask-image`, tô màu bằng CSS |
| `buoi-nay.webp` | Ô đang ở, nền kem viền cam | Khung co giãn, `cat` 45, `vien` 15, `tran` 4 |
| `buoi-toi.webp` | Ô chưa tới | Như trên |
| `buoi-xong.webp` | Ô đã dùng | Như trên |
| `buoi-doi.webp` | Mũi tên lúc đổi buổi | 90 x 12 |

Khung dài, tấm dòng chữ và ô buổi lúc bay dùng lại `dt-tam-tron.webp` đang có, không vẽ mới.

## Màu

| Chỗ | Màu |
|---|---|
| Hình và chữ ô đang ở | `#1D2045` |
| Hình và chữ ô chưa tới | `#AAB6DC` |
| Hình buổi ở ô đã dùng | `#6F78A8` |
| Về được, đã bán, sửa neo | `#8FE0B0` |
| Thất bại | `#FF9A5A` |
| Bỏ qua | `#C6CDEB` |

## Lưu ý

- Thứ tự hình trong `buoi-h`: sang, chieu, toi, chuyen, ban, ve, hong, bo, neo.
- Cỡ trong danh sách là cỡ nét, ô có lề. Hình buổi 22 px thì đặt ô 24 px.
- Ô đang ở rộng 100 px, hình việc bên trong 16 px.
- Hình một màu không có viền mực, vì phải đổi màu trên cả nền kem lẫn nền chàm. Nét hơi run để cùng bộ với HUD.
- Bản máy tính chưa nạp `dt-tam-tron`, Dev thêm vào lúc nối.
