---
# Khối này là nguồn DUY NHẤT của phần style trong prompt. Script đọc trực tiếp, không chép sang file khác.
style_version: draft-v1
status: draft            # chỉ người đổi thành approved, kèm approved_by và approved_at
approved_by: null
approved_at: null
prompt:
  art_style: >-
    Hand-painted 2D game art, flat and simplified: angular decisive shapes, large clearly shaped
    flat shadow areas, exactly 3 tones per material plus one thin bright rim light. Details stay
    readable at small size, at most one signature motif per asset, no hatching, no greebles,
    no brush texture noise
  camera: >-
    High three-quarter view looking down at about 45 degrees, rotated 45 degrees (isometric),
    top face and two side faces visible
  perspective: Orthographic, no vanishing points. Horizontal circles become ellipses with a 0.71 height ratio
  palette: >-
    Muted desaturated materials. Shadows lean deep indigo, never gray. Saturated color only on parts
    with meaning: warm orange only for station lights, soft teal #80C5C8 only for living creatures.
    No pure red, amber or electric blue, these are reserved for gameplay signals
  rendering: Cel-like flat fills with hard-edged form shadows, no soft gradients, glow only on emissive parts
  outline: >-
    Clear outer contour, thinner inner lines only at major form breaks. Line color is the adjacent
    fill color darkened to about 38 percent, never pure black
  lighting: One main light from the top-left, thin rim light on the top-left edges, no cast shadow on the ground
  scale_rules: >-
    Believable proportions within the asset, chunky readable forms. No meaningful detail smaller than 1/12
    of the object's longest side. Final in-game size is applied after generation
---

# Art Bible cho pipeline gen asset

Ngày 2026-12-02. Bản `draft-v1`, **chưa duyệt**. Phần prompt ở trên dịch từ `art/art-style-chung.md` (hướng concept của artist, chưa trình Lead). Đổi style thì sửa `art-style-chung.md` trước, rồi sửa phần prompt ở đây. Prompt không ghi tên game tham chiếu, chỉ tả cách vẽ.

| Thuộc tính | Giá trị | Nguồn trong `art-style-chung.md` | Trạng thái |
|---|---|---|---|
| Art style | Góc cạnh, mảng bóng lớn, 3 tông mỗi vật liệu cộng viền sáng, tối đa 1 họa tiết | Mục 2 | draft |
| Camera | Isometric (45, 45, 0) | Mục 9 | draft, **khác Lead**: top-down 45 độ, không xoay (2026-11-23) |
| Perspective | Orthographic, ellipse 0,71 | Mục 9 | draft |
| Palette | Màu trầm, màu rực chỉ cho thứ có nghĩa. Nền `#1E1C3D`, Driftlife `#80C5C8` | Mục 3, 5 và `C/04-bang-mau/` | draft |
| Outline | 2 px ngoài, 1 px trong ở 1080p. Màu nét bằng 38% màu kề trong | Mục 10 | draft |
| Lighting | Một nguồn sáng trên trái. Asset rời không kèm bóng đổ. Bóng đỏ sẫm ở mục 10 chỉ thêm khi ghép cảnh | Mục 4, 10 | draft. Tách bóng là giả định của pipeline |
| Scale | Noor cao 1 u, 108 px ở 1080p, nguồn 432 px mỗi u. Cỡ từng món do pipeline áp sau khi gen. Chi tiết nhỏ nhất bằng 1/12 cạnh dài (4 px trên dụng cụ cỡ 48 px) | Mục 2, `ho-so-nhan-vat.md:33` | draft, người dùng đồng ý 2026-12-02 |
| Silhouette | Ở cỡ trong game nhận ra trong 1 giây, chi tiết nhỏ nhất 4 px | Mục 2, 6 | draft |
| Background | Alpha thật từ ImageGen | Không có | Chưa kiểm. 0/199 ảnh cũ có alpha, nhưng không thấy prompt cũ nào xin nền trong suốt |
| Output | PNG. Icon 256 x 256, prop theo `target_size` từng món, padding 16 | Không có, xem `config.yaml` | Icon và prop đã điền 2026-12-02. **TBD 4 nhóm còn lại** |
| Forbidden | Chữ, logo, watermark, vật thừa, màu tín hiệu gameplay, đen thuần, vật liệu vân dày | Mục 2, 3 và `C/04-bang-mau/` | draft |

Hướng đứng (`orientation`) của `character` và `creature` cũng là TBD, vì chưa chọn số hướng vẽ (mục 9).

## Cách lên phiên bản

1. Đổi `style_version` ở đây và ở `config.yaml` (ví dụ `v1`), đặt `status: approved`, điền `approved_by` và `approved_at`.
2. Dòng manifest và reference còn giữ version cũ sẽ bị chặn để không trộn hai style. Rà lại rồi mới đổi `style_version` của từng dòng chưa duyệt.
3. Asset đã duyệt giữ nguyên version cũ. Bản cũ của file này xem trong lịch sử git.
