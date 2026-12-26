# The Novent: file vẽ nhiều lớp

Gói phụ cho người cần sửa hình. **Dựng game thì không cần gói này**, hình đã có đủ ở `04_Hinh/` của gói chính.

## Mở bằng gì

| Đuôi | Phần mềm | Ở đâu |
|---|---|---|
| `.pcraft` | PhotoCraft (bộ ArtCraft) | `PhotoCraft/` |
| `.psd` | Photoshop, Affinity, Krita, PhotoCraft | `Photoshop/` |
| `.figcraft` | FigCraft (bộ ArtCraft) | `FigCraft/` |

File trong `Photoshop/` là bản song song của file cùng tên trong `PhotoCraft/`. **Cảnh và splash chỉ có `.pcraft`**, chưa có `.psd`. Người không có PhotoCraft thì nhờ phòng Art chuyển.

## Bốn bảng

| File | Tra gì |
|---|---|
| `NguonHinh.csv` | Hình này nằm trong file nào. Cột `File` là tên hình trong `04_Hinh/`, trùng `AssetManifest.csv` |
| `KhongCoFileGoc.csv` | Hình chỉ có một lớp, và nó được làm ra bằng gì |
| `BangKe.csv` | Mọi file trong gói: dung lượng, ra bao nhiêu hình |
| `KhongLay.csv` | File đã bỏ và lý do |

Cột `Relation` của `NguonHinh.csv`:

| Giá trị | Nghĩa | Sửa file rồi xuất lại thì |
|---|---|---|
| `Exported` | Hình trong game xuất thẳng từ file này | Hình mới khớp hình cũ, chỉ khác chỗ vừa sửa |
| `Redrawn` | File vẽ lại theo hình trong game để tách lớp. Dáng giống nhưng nét và màu hơi khác, độ lệch ở cột `MeanDiff` (thang 255) | Cả hình đổi nhẹ. Soi trước khi thay |
| `Older` | Hình trong game đã đổi cỡ sau khi vẽ file này | Phải chỉnh cỡ, chỉ nên lấy để tham khảo |

## Cách xếp lớp trong file cảnh

- Tỉ lệ 108 px là 1 u ở phòng và bến. File vùng `VG` và `LM-KEEL` thu nhỏ, chỉ để đặt chỗ. Hình thật của từng món ở `PhotoCraft/canh/mon/`.
- Nhóm theo thứ tự từ trên xuống: `L0 Tiền cảnh`, `Ánh sáng`, `L1 Đồ`, `Sàn`, `Ngoài vách`, `L2`, `L3`, `L4`. Nhóm `Hướng dẫn` không xuất.
- Nhóm `Ánh sáng` cộng sáng (Add), các nhóm khác chồng thường.
- Lớp `Mốc x;z` là gốc tọa độ của cảnh. Đừng xóa.

## Còn thiếu

- Không có file VectorCraft nào còn hiệu lực: nhân vật và vỏ tàu vẽ ở đó đã bị thay, poster chưa chọn.
- File `.psd` của họa sĩ chưa có trong kho, vì gửi qua chat. Script ở nhánh `feature/artist` cho biết ít nhất có `the-novent-nhan-vat-nhap.psd` (nhân vật tách bộ phận) và một file 12 cảnh rời. Xin họa sĩ gửi lại rồi thả vào `Photoshop/`.
- Driftlife mới có file lớp cho Skitter Ray. Driftmoth, Sting Krill, Arc Eel, Scrapmaw chỉ có một lớp.
- Niamh, Ingrid, Linh chưa có file lớp. Việt có ba dáng.
- Dụng cụ bậc 2, icon nâng cấp, icon hàng bán: một lớp.
- UI dựng bằng mã. File FigCraft là bản thiết kế màn, không phải nguồn xuất hình.

Một phần hình do AI vẽ. Xem cột `MadeBy` ở `AssetManifest.csv`.
