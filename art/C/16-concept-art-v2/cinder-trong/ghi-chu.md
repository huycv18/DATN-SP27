# K13: bên trong Station Cinder

Ngày 2026-12-24. Ảnh AI (GPT), concept, người dùng duyệt 2026-12-24. Phải khai báo nếu dùng trong game. Hướng của artist, trình Lead sau.

## Bản trình (1920x1080)

| Tờ | Gồm | Lượt sinh | Tự soi |
|---|---|---|---|
| `c1-cua-khi.png` | Cửa khí hỏng, Recall Beacon B1, tủ đồ, lối sang C2 | 2/3 | Đạt |
| `c3-ngu-dong.png` | Buồng Ingrid còn chạy, buồng đã tắt, nhật ký trạm (sổ STY-101), hòm SLV-111, vách sập C4 có khe lọt đèn | 1/3 | Đạt |
| `c6-khoang-may.png` | Scrapmaw pha 1 quấn lõi hổ phách với 3 neo, hai cáp chập, kho SLV-112, cửa C7 và D2 | 1/3 | Đạt, còn lỗi ở dưới |
| `cinder-ba-khu.png` | Ba khu cạnh nhau và sơ đồ nối khu theo `map.md` 2.10.1 | 0 | Đạt |

Scrapmaw ghép nguyên từ `../driftlife/scrapmaw-pha1-v1-1.png`, phòng không vẽ lõi riêng. Nhân vật lấy dáng bay `../vanh-dai/bay-v1-1.png`, bỏ quầng mờ. Recall Beacon và sổ STY-101 lấy PNG ở `../icon-vat-pham/`. C1 xóa bệ đèn cũ bằng một lượt --edit (`gen/c1-b-1.png`), chỉ lấy đúng vùng đó.

## Lỗi còn lại

- Dáng bay vẽ ngang tầm mắt, phòng nhìn xuống 45 độ.
- Niamh cao 112 px tính cả ngọn phun, mặt không đọc được.
- Beacon và quyển sổ nét mịn và sạch hơn tường, nhìn ra là hình ghép.
- C6: Scrapmaw che hai đầu cáp đứt nên tia lửa vẽ bằng code ở đoạn cáp còn lộ. Hai cửa ở C6 (C7, D2) chưa khác nhau rõ, cửa D2 chỉ là khoảng hở.
- C1, C3: lối đi sang hành lang là khoảng hở ở vách thấp, chưa có khung cửa.
- Ba phòng cùng một dáng bát giác, bố cục trong phòng là đề xuất.

## Chỗ GDD chưa chốt hoặc đang lệch

- Cỡ nhân vật: GDD ghi 1 u là 108 px ở 1080p (`ky-thuat.md` 2.6, `ho-so-nhan-vat.md` mục 2). Bộ này dùng Việt 140 px theo brief, tức phóng khoảng 1,3 lần so với camera trong game. Phòng cũng phóng theo.
- Kích thước phòng, vị trí cửa, hình Beacon GDD chưa tả.
- C2, C5, C7 không nằm trong phần việc này.

## Chạy lại

`khung_cinder.py` dựng khung khối (dùng `../tram/iso.py`), prompt ở `prompt/`, ảnh sinh ở `gen/`, `ghep_cinder.py` ghép cả bốn tờ (cần `vanh-dai/` và `icon-vat-pham/`).
