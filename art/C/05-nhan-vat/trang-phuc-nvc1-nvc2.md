# Trang phục NVC1 (Noor) và NVC2 (Jonas) từ ref

Ngày 2026-12-01. Spec đã được xác nhận theo ý người duyệt ngày 2026-12-01, chưa có hình phác. Bám [art-style-chung.md](../../art-style-chung.md) và [ho-so-4-nhan-vat.md](ho-so-4-nhan-vat.md).

**Kết luận:** Noor lấy khung đồ liền của đồ du hành nữ (ref 3), Jonas lấy khung áo cổ cao và dây đai của bộ nam (ref 2). Bảng màu lấy từ ref 1: cam đen cho Noor, lam xám cho Jonas. Hai bảng này khớp luật màu đã có, không lệch.

## 1. Ref dùng

| Hình | Nội dung | Dùng cho |
|---|---|---|
| Hình 1 | Hai nhân vật cạnh nhau, có bảng màu. Bên trái cam đen trắng, bên phải lam trắng đen | Bảng màu và dáng. Trái = Noor, phải = Jonas |
| Hình 2 | Bộ đồ nam trắng, cổ đứng, dây đai chéo và đai hông, bao hông, ủng cao đế dày, găng hở ngón | Khung đồ của Jonas |
| Hình 3 | Đồ du hành nữ một mảnh, khóa kéo giữa, hai túi ngực, găng, ống bảo vệ gối, ủng | Khung đồ của Noor |

Không chép chữ, số hiệu, logo trên ref (ví dụ số "114", dòng chữ trên túi). Đây là ref, không phải nguồn asset.

## 2. NVC1 Noor (nữ, cam)

| Mảnh | Lấy từ | Cách làm | Màu |
|---|---|---|---|
| Áo liền một mảnh | Hình 3 | Bó người, cổ cao, một đường khóa kéo giữa ngực | Trắng xám `#B3A893`, bóng `#6F6774` |
| Mảng cam | Hình 1 | Cắt mảng cam trên vai và hai bên thân, đúng kiểu ref | Cam `#F26B1D`, sáng `#FF9D55`, tối `#9C3B2A` |
| Túi ngực hai bên | Hình 3 | Hai túi hộp nhỏ, một cái có nhãn đơn giản, không chữ | Than `#423D5B` |
| Dây đai chéo | Hình 2 | Một dây chéo ngực và đai hông, bỏ bao phụ | Than |
| Ủng cao | Hình 2 | Đế dày, bỏ số hiệu | Than, viền cam ở mép |
| Găng | Hình 1 | Găng đen, cổ tay cam | Than, cam |

Bình Oxy bậc 0 và bộ đẩy dùng chung theo generator, không thuộc spec này.

## 3. NVC2 Jonas (nam, lam ngọc)

| Mảnh | Lấy từ | Cách làm | Màu |
|---|---|---|---|
| Áo cổ đứng | Hình 2 | Áo trắng tay ngắn, cổ đứng, một đường viền phụ ở vai | Trắng xám `#B3A893`, bóng `#6F6774` |
| Mảng lam | Hình 1 | Mảng lam ở vai và tay áo, kiểu cắt như ref | Lam ngọc `#1FB5D6`, lam xám `#667C99`, tối `#3F4C6C` |
| Dây đai chéo và đai hông | Hình 2 | Đai chéo ngực, đai hông có móc, một bao nhỏ ở hông | Than `#423D5B` |
| Quần ống bó | Hình 2 | Quần trắng bó, ống gập ở ống chân | Trắng xám |
| Ủng cao | Hình 2 | Đế dày, bỏ số hiệu | Than, viền lam |
| Găng hở ngón | Hình 2 | Tay phải hở ngón như ref, tay trái đủ ngón | Than |

## 4. Quy tắc áp vào

| Quy tắc | Áp dụng |
|---|---|
| Tối đa 1 họa tiết nhận diện mỗi asset (art-style-chung mục 2) | Noor: mảng cam. Jonas: mảng lam. Bỏ túi và bao thứ hai nếu không đủ chỗ |
| Chi tiết dưới 4 px ở 1080p thì bỏ | Nút, khóa nhỏ, chỉ may bỏ |
| Ba tông mỗi vật liệu cộng viền sáng | Theo bảng màu trên |
| Silhouette đọc được ở 72 px mỗi u | Kiểm bằng tô đen, không dựa vào màu |

## 5. Chưa chốt

| Việc | Chờ ai |
|---|---|
| Hình 1 là hai nhân vật có sẵn, không phải dáng cuối. Dáng đứng theo nhóm 4 nhân vật chính, không lấy dáng ref | Artist |
| NVC1 vẫn là cam theo luật, không dùng hồng v6. Nếu muốn hồng thì trình Lead | Artist, Lead |
| Số lượng chi tiết cuối cùng khi tô đen thử | Artist, gd-character duyệt |

## 6. Ngôn ngữ thiết kế và bộ xanh cho Jonas (2026-12-01)

Giả định: nhân vật ảnh 2 là Jonas (NVC2), chờ xác nhận. Nguồn: cấu trúc từ Hình 2, bảng xanh đo bằng số từ ảnh 2. Chỉ lấy cấu trúc và màu, không lấy hình dáng hay chi tiết cụ thể của ref.

### Ngôn ngữ thiết kế

| Yếu tố | Quy tắc | Ghi chú |
|---|---|---|
| Dáng | Vai rộng, hông hẹp | Khớp khối tam giác ngược trong hồ sơ |
| Áo | Cổ đứng cao, khóa kéo giữa, che kín ngực, không lộ lớp áo trong | Từ Hình 2 |
| Mảng nhận diện | Một mảng lam xám ở vai và tay áo | Đã là họa tiết nhận diện của Jonas. Dây chéo ngực bỏ, hoặc giữ dây và bỏ mảng. Chọn một |
| Đai | Đai hông có móc, một bao nhỏ | Từ Hình 2 |
| Ủng | Cao, đế dày, viền lam | Từ Hình 2 |
| Găng | Hở ngón tay phải, tay trái đủ ngón | Từ Hình 2 |
| Cape hoặc vạt áo dài | Không lấy | Không có trong Hình 2, không tính là cấu trúc đã lấy |

### Bộ xanh theo style ảnh 1

Ảnh 1 là nguồn màu chính: vải trắng xanh nhạt, dây và ủng xanh đen, điểm cam nhỏ ở tay và đai (cam chỉ ước lượng bằng mắt, không đo). Quần theo ảnh 1: ống bó, một dây đùi, đai hông.

| Vai trò | Màu | Hex | Nguồn |
|---|---|---|---|
| Áo khoác, quần (sáng) | Trắng xanh nhạt | `#D0E8F8` | Đo từ ảnh 1 |
| Áo khoác, quần (giữa) | Xanh lơ | `#78D0E8` | Đo từ ảnh 1 |
| Áo khoác, quần (tối) | Xanh biển đậm | `#106888` | Đo từ ảnh 1 |
| Dây đai, ủng, găng | Xanh đen | `#104058` | Đo từ ảnh 1 |
| Tóc (ngoài trang phục) | Xanh chàm | `#001858` | Đo từ ảnh 2 |
| Nhấn | Lam ngọc | `#1FB5D6` | Bảng cũ, thay cho cam |

Hai chỗ lệch cần anh quyết:
- Cam nhấn của ảnh 1 trùng màu slot 1 của Noor (`#F26B1D`). Luật "mỗi thứ gameplay một màu cố định" nên dùng lam ngọc thay cam.
- Trắng xanh nhạt và xanh lơ gần xanh ngọc của Driftlife (`#80C5C8`), dễ lẫn khi cùng cảnh. Phải tô đen và đặt cạnh Driftlife trước khi chốt. Nếu lẫn thì đổi bớt sang xám trắng.

Áo không lộ lớp trong, nên bảng không có màu áo trong. Chưa chốt: vị trí dây đùi, và hai điểm lệch trên. Artist vẽ thử rồi tô đen kiểm silhouette.
