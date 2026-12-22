# config: dữ liệu thiết kế tập trung trong repo

Chép từ gói bàn giao 22/12/2026 và Google Sheet Master Config (đọc ngày 22/12). Luật đọc ở `../gdd/`, số đọc ở đây.

| File | Là gì | Sửa khi |
|---|---|---|
| `DecisionRegister.csv` | Sổ quyết định hợp nhất. Cột Label: LOCKED là đã chốt, PROPOSED là đề xuất. Cột Status giữ nguyên chữ của nguồn | Lead chốt thêm hoặc đổi |
| `TBD-Register.csv` | Việc và số chưa có quyết định | Mở hoặc đóng một TBD |
| `ValidationRules.csv` | 42 quy tắc kiểm dữ liệu trước khi publish | Đổi schema |
| `TableRegistry.csv`, `FieldRegistry.csv` | 129 bảng, 1347 trường của Master Config | Đổi schema |
| `ReferenceValues.csv` | 175 giá trị tham chiếu. Nhãn từng dòng ở cột Status | Đo lại hoặc Lead chốt số |
| `Chapter-1-Balance-Overlay.csv` | Số thử nghiệm riêng chương 1, chưa phải số production | Như trên |
| `chuong-1/` | Bộ số thử của chương 1 (GD-087), PROPOSED. Sim và tool đồng bộ đọc từ đây, xem `chuong-1/README.md` | Cân bằng chương 1 |
| `VisualDepth.csv` | Tham số lớp sâu, bóng, che khuất theo D-MAP-01 | Đo trên build |
| `Master-Config-Specification.md` | Đặc tả đầy đủ: kiến trúc, data dictionary, công thức, validation | Đổi schema |

Bản tập trung để chỉnh số là Google Sheet Master Config. Thư mục này là bản chụp để GDD và Dev tra, không tự ghi ngược lên Sheet.
