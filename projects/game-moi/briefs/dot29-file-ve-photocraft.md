# Đợt 29: mọi asset có file vẽ sửa được trong PhotoCraft

GDM viết 2026-12-24. Lead: "Mọi file Asset đề cần có thể vẽ và sửa lại trong PhotoCraft nên hãy tách và vẽ ra file giúp tôi. chỉnh chu từng Assets".

Hình đang dùng là ảnh phẳng. Đợt này làm cho mỗi asset một file nhiều lớp, vẽ lại chỗ khuất và chỗ hỏng, để Lead mở ra là sửa nét, đổi màu, dời bộ phận được ngay.

## File

- Mỗi asset một file `.psd` nhiều lớp, mở được cả PhotoCraft lẫn Photoshop. Mở bằng PhotoCraft được thì lưu thêm `.pcraft`.
- Tên theo mã GDD: `SLV-111-hom-seed.psd`, `DL-G02-skitter-ray.psd`. Một con vật nhiều dáng thì một file, mỗi dáng một nhóm.
- Đặt ở `file-craft/PhotoCraft/<nhóm>/`. Thư mục này không lên GitHub vì nặng và repo công khai. Cập nhật `file-craft/danh-sach.json`.
- Cỡ vẽ gấp đôi cỡ dùng trong game trở lên. Hình gốc nhỏ hơn thì vẽ lại ở cỡ lớn, không phóng to cho mờ.

## Lớp, từ trên xuống

| Lớp | Có gì |
|---|---|
| Ghi chú (tắt) | Mã, cỡ theo u, điểm đặt chân, màu dùng |
| Hiệu ứng | Phần phát sáng, tia, khói. Chế độ hòa trộn riêng |
| Mỗi bộ phận một nhóm | Trong nhóm: Nét, Chi tiết (đường may, vết xước, ký hiệu), Sáng, Bóng, Màu phẳng |
| Bóng dưới đất | Riêng, tắt được |
| Hình gốc (khóa, tắt) | Ảnh phẳng đang dùng, để so |

- **Bộ phận** là thứ có thể dời hoặc thay riêng: đầu, tay, chân, ba lô, nắp hòm, càng, vây, cánh cửa.
- **Chỗ khuất phải vẽ bù:** ẩn hoặc dời một bộ phận thì phía sau vẫn có hình, không thủng.
- **Màu phẳng thật sự phẳng:** mỗi mảng một màu, bấm đổi được bằng công cụ đổ màu. Bóng và sáng nằm ở lớp riêng, hòa trộn Multiply và Screen.
- **Nét liền, sạch:** không răng cưa, không viền trắng, không vụn. Nét chỗ nào AI vẽ đứt hoặc nhòe thì đi lại.
- Tên lớp tiếng Việt, rõ nghĩa. Không có "Layer 1".

## Chỉn chu nghĩa là

1. Gộp mọi lớp lại thì trùng hình đang dùng. Lệch chỗ nào phải là chỗ đã sửa cho đẹp hơn, và ghi ra.
2. Sửa luôn lỗi thấy được: nét đứt, mảng lem, chi tiết vô nghĩa do AI vẽ, tỉ lệ sai theo `ti-le-do-vat.md`.
3. Thử thật trên từng file: ẩn từng nhóm, đổi màu một mảng, dời một bộ phận. Ba thao tác đều ra hình dùng được.
4. Xuất lại PNG từ file, thay vào Demo được mà không phải sửa code.

## Thứ tự

| Đợt | Asset | Vì sao trước |
|---|---|---|
| 29.0 Mẫu | Skitter Ray (đủ dáng), hòm SLV-111, một thân xác tàu | Chốt cách làm trên ba loại khác nhau |
| 29.1 | Việt, Niamh (đồ trạm, đồ ngoài), Ingrid, Linh, chân dung | Thấy nhiều nhất |
| 29.2 | Ba Driftlife còn lại, Scrapmaw | |
| 29.3 | Map ngoài: xác tàu, đá, hazard, Beacon, Cache, vỏ Ember, vỏ Cinder | |
| 29.4 | Trạm Ember từng phòng, cảng, tàu, đồ trong Station Cinder | |
| 29.5 | 7 dụng cụ, 63 icon vật phẩm | Icon cùng khuôn thì dùng chung bộ phận |
| 29.6 | Tranh nền, tranh mở đầu, kết chương, buổi tối. Daskel, Maro | |

Giao diện không nằm trong đợt này, đã sửa được bằng FigCraft. Hình cùng một nguồn (icon mẫu sống lấy từ con vật) thì trỏ về file gốc, không làm hai lần.

Nhánh `feature/artist` có script tách lớp sáu nhân vật và 12 bối cảnh (`art/C/16-concept-art-v2/psd/`). Đọc và dùng lại cho 29.1 nếu ra được đúng chuẩn trên. Người bên đó gửi được file thì dùng file của họ.

## Cách làm

- Tách bằng code trước (nét, mảng màu, bóng), rồi soi và sửa tay từng file. Không giao file mới qua bước máy.
- Sinh ảnh chỉ để vẽ bù chỗ khuất, không sinh lại cả hình đã chốt.
- Mỗi asset một ảnh soi: hình gộp, các bộ phận tách rời, và bản đã thử đổi màu.
- GDM duyệt mẫu 29.0, Lead mở thử rồi mới làm loạt.
