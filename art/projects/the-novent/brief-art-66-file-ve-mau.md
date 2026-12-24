# ART-66: ba file vẽ nhiều lớp làm mẫu

Art Lead viết 2026-12-24. Đề bài chính: `projects/game-moi/briefs/dot29-file-ve-photocraft.md` (GDM), đọc hết trước, nhất là bảng lớp và mục "Chỉn chu nghĩa là". Lời Lead: "Mọi file Asset đều cần có thể vẽ và sửa lại trong PhotoCraft", "chỉnh chu từng Assets". File này chỉ ghi phần Art thêm. Chỉ làm ba mẫu, chưa làm loạt khi Lead chưa mở thử.

| Mẫu | Phiên | File |
|---|---|---|
| Công cụ chung, rồi Skitter Ray sáu dáng | `art-viet` | `DL-G02-skitter-ray` |
| Hòm SLV-111 | `art-trang-bi` | `SLV-111-hom-seed` |
| Một thân xác tàu | `art-bai-vo` | `VL-xac-tau-a` |

## Công cụ chung, `art-viet` làm trước

`art/tools/file-ve/file_ve.py`, chỉ dùng numpy, scipy, Pillow đang có. Không cài thêm gì. Xong bộ ghi file thì báo ngay hai phiên kia, không đợi Skitter Ray.

1. **Ghi file:** `ghi(ten, (w, h), cay)`. `cay` là danh sách từ trên xuống, mỗi mục là nhóm (`ten`, `con`) hoặc lớp (`ten`, `anh`, `x`, `y`), kèm `hoa_tron`, `hien`, `khoa`. Ra `.psd` có nhóm thật, tên tiếng Việt, rồi đổi sang `.pcraft` bằng `photocraft-cli convert`. `photocraft-cli` chạy không cần mở app, hướng dẫn ở `art/tools/ve-bang-artcraft.md`. Không điều khiển cửa sổ Lead đang mở.
2. **Tách màu:** từ hình và mặt nạ bộ phận ra Nét, Màu phẳng, Bóng, Sáng. Màu phẳng là một màu mỗi mảng. Phần chênh của hình so với màu phẳng chia hai: tối hơn vào Bóng (Multiply), sáng hơn vào Sáng (Screen), nên gộp lại đúng hình gốc. Hạt giấy của tranh nằm trong hai lớp này.
3. **Kiểm:** gộp bằng `photocraft-cli` (không phải bằng code của mình) rồi so với hình gốc. Tắt từng nhóm, đổi màu một mảng, dời một bộ phận, xem có lỗ thủng không. In số.
4. **Ảnh soi:** hình gộp, bộ phận tách rời, bản đổi màu, bản dời một bộ phận.

Đọc `tach_lop.py`, `bo_phan.py` bằng `git show origin/feature/artist:art/C/16-concept-art-v2/psd/<tên>`. Hai file đó cần OpenCV, scikit-image, psd-tools là thứ máy này chưa cài, nên lấy cách làm, viết lại phần cần bằng scipy.

## Từng mẫu

- **Skitter Ray:** nguồn `art/C/16-concept-art-v2/driftlife/chinh/v2/skitter-ray-*.png` (chỉ đọc), sáu dáng: thường, cảnh giác, lướt chạy, tê liệt, bị bắt, chết. Một file, mỗi dáng một nhóm, cùng tỉ lệ. Bộ phận: đầu và râu, thân, vây trái, vây phải, đuôi, mũi đuôi, mắt, vạch trắng, dấu mũi tên. Dáng cảnh giác và bị bắt có vây che thân: vẽ bù phần thân phía sau.
- **Hòm SLV-111:** nguồn `icon-vat-pham/ic_slv111_hom_seed.png` và hình trong Demo `anh/tam-concept/B/SLV-111.webp`. Bộ phận: thân, nắp, quai, hai khóa, bốn góc bọc. Vẽ bù mặt nắp sau quai, lòng hòm khi mở nắp ra, thân sau hai khóa. Icon và hình đặt trên map lấy chung file này.
- **Thân xác tàu:** Demo dựng thân từ ô lát (`VL-xac_*`), miếng dán (`VL-dan_*`) và công thức nét. File phải có hai phần: một thân hoàn chỉnh như thấy trong game (nóc, hai vách, đầu gãy, miếng dán, vết nứt, từng thứ một nhóm) và nhóm Ô lát để sửa texture rồi xuất lại đúng tên file Demo đang dùng.

Vẽ bù bằng code theo nét và màu cạnh đó. Không đủ đẹp mới sinh ảnh, tối đa 2 lượt mỗi mẫu, chỉ lấy phần khuất. Răng cưa, viền trắng, nét đứt phải đi lại, đừng để nguyên rồi ghi là lỗi còn lại.

## Chỗ lưu

- Bản chính ở `art/C/19-file-ve/<nhóm>/` (`driftlife`, `vat-pham`, `moi-truong`), script và ảnh soi cùng chỗ. `.psd`, `.pcraft` không vào git, script và ảnh soi thì có.
- Thêm vào `file-craft/danh-sach.json`, tên dạng `driftlife/DL-G02-skitter-ray`, rồi chạy `node file-craft/gom.mjs` bằng `"/c/Program Files/nodejs/node.exe"`. Lệnh này không ghi đè bản Lead đã sửa tay. Mỗi phiên chỉ thêm dòng của mình.
- Script dựng lại không được ghi đè file đã sửa tay ở `art/C/19-file-ve/`: so mã băm lần ghi trước.

## Báo

Gửi Art Lead: file, ảnh soi, số đo, và một bảng ước lượng cho cả loại asset đó: bước nào máy làm được, chỗ nào phải sửa tay, mất bao nhiêu lượt soi. Không commit. Máy thiếu bộ nhớ, chạy từng hình một.
