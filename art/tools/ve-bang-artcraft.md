# Vẽ bằng ArtCraft: VectorCraft, PhotoCraft, FigCraft

Lead chỉ định 2026-12-23: dùng bộ VectorCraft, PhotoCraft và FigCraft mà vẽ. Mọi phiên vẽ của phòng Art dùng bộ này, thay cho HTML canvas xuất qua Edge. Cả ba chạy trên máy, không gửi tranh ra ngoài. Máy khác chưa cài thì báo Art Leader.

Thư mục: `/c/Users/AHy/AppData/Local/Programs/ArtCraft/`

| Công cụ | Lệnh | Dùng cho |
|---|---|---|
| VectorCraft | `VectorCraft/vectorcraft-cli.exe` | Vẽ chính: nhân vật, trang bị, vật thể. Mảng màu, nét, bóng. Như Illustrator |
| PhotoCraft | `PhotoCraft/photocraft-cli.exe` | Ảnh điểm: mở tranh của artist, tách và che lớp, chỉnh màu, vẽ cọ, texture, ghép. Như Photoshop |
| FigCraft | `FigCraft/figcraft-cli.exe` | Bảng trình duyệt: ảnh so sánh, bảng màu, tờ kiểm 108 px và 72 px, UI. Như Figma |

Phiên mở mới có thể gọi thẳng qua MCP `vectorcraft`, `photocraft`, `figcraft`. Phiên mở từ trước dùng dòng lệnh.

## Cách làm

1. **Tra lệnh trước:** `<công cụ> commands`. Với PhotoCraft, xem tham số một lệnh bằng `commands <ID>`. Không đoán tên lệnh.
2. **Vẽ trong VectorCraft:** `run --commands FILE` nhận danh sách bước dạng JSON. Lệnh có sẵn: `layer.new`, `path.create`, `path.setAnchors`, `object.pathfinder.*` (cắt bóng khớp mép khối), `object.path.smooth`, `object.path.simplify`, `object.path.offsetPath`, `stroke.widthProfile.set` (nét thanh đậm như nét tay), `brush.apply`.
3. **Có sẵn SVG thì dùng lại:** `vectorcraft-cli convert a.svg a.vectorcraft`. Đã thử: id của nhóm được giữ.
4. **Tách lớp có tên** theo bộ phận và loại: `toc-mau`, `toc-bong`, `net`... Lớp `net` tắt được. Khi xuất PSD, mỗi nhóm ở cấp ngoài cùng thành một lớp điểm ảnh, nhóm con bị gộp. Vì vậy phần artist cần sửa riêng phải để ở cấp ngoài cùng.
5. **Xuất PNG:** `vectorcraft-cli convert a.vectorcraft a.png --width 1871 --background transparent`.
6. **Giao cho artist:** kèm file nguồn `.vectorcraft` hoặc `.pcraft`, và một bản `.psd`.

## Lưu ý

- Bóng phải nằm trong khối: cắt bằng pathfinder hoặc clipping, không canh mép bằng mắt.
- Không dùng `imageTrace` cho mảng bóng và mặt: dò tự động dễ ra mép vụn như ở ART-16. Chỉ dùng để lấy đường nháp rồi vẽ lại.
- Dùng dòng lệnh không cửa sổ. Không điều khiển cửa sổ Lead đang mở.
- Không ghi đè tranh gốc của artist, không cài plug-in, không dùng `--allow-plugin-grants`.
- Làm trong scratchpad rồi chép file xong vào `art/C/...`.
