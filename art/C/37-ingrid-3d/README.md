# Ingrid 3D, dẫn dựng (GD-182)

Tranh xoay đã duyệt đủ bốn góc cùng chiều cao, không phải vẽ thêm góc nào. Dựng bằng đúng quy trình của bốn người chơi (`greybox-web/NHAN-VAT-3D.md`).

| File | Dùng để |
|---|---|
| `to-dan-ingrid.png` | Tờ dẫn: khớp, tỉ lệ, màu, khối rời, dáng đi, cỡ thật |
| `so-do-ingrid.json` | `KHUNG`, `KHOP` theo khuôn của `tools/nhan-vat-3d/so_do.py`, bề rộng, mã màu |
| `../16-concept-art-v2/nguoi/chinh/turnaround-ingrid-v6.png` | Tranh gốc để cắt hình phủ |

## Khác bốn người chơi

1. **Thân rất rộng.** Hai cẳng tay cách nhau 0,67 u, gần bằng đường kính va chạm 0,8 u. Tay phải dang chừng 20 độ, không thì cắm vào đai.
2. **Tranh trước có tay che hông, tranh nghiêng có tay che sườn.** Chỗ bị che lấp bằng màu áo cạnh đó, không cần nét.
3. **Mặt ở góc trước hơi nghiêng sang trái**, không thẳng tuyệt đối. Cắt nguyên từ tranh, đừng nắn và đừng vẽ lại.
4. **Tạp dề là hai phần.** Trên đai bám thân, dưới đai là vạt rời có hai khớp.
5. **Đồ trên đai gắn theo hông.** Búa, kìm bên tay trái của Ingrid, cờ lê nhỏ và cuộn thảm bên tay phải.
6. **Cờ lê lớn** dài 0,8 u là khối rời. Đang đi thì vác vai hoặc để lại Xưởng, không kéo lê.

## Dáng

- Đi: bước ngắn, chắc, đặt cả bàn chân. Vai đưa ngang, tay đưa trước sau ít.
- Quay: đầu trước, thân trên theo sau.
- Đứng: chống tay lên đai hoặc tì cờ lê. Đùa chỉ ở mắt, không vung tay.

## Đạt khi

- Đặt model cạnh tranh ở ba góc trước, nghiêng, sau thì khớp tỉ lệ và mảng màu.
- Ở 962 x 325 đứng cạnh Việt vẫn nhận ra ngay, biết đang quay mặt hay lưng.
- Đi một vòng không thấy tay cắm vào đai, vạt tạp dề cắm vào đùi.

Bề rộng ở `rongU` đo tự động trên bóng tranh. Vị trí khớp đặt bằng mắt, Dev chỉnh vài px khi lắp xương là bình thường. Linh làm sau khi Lead xem mẫu Ingrid.
