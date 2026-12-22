# Google Sheets & Config Editor — hiện trạng và bước tiếp theo
**22/12/2026**

## Công cụ đã tạo
- Google Sheets — The Novent Master Config: https://docs.google.com/spreadsheets/d/1FNtvbgD6Von9cC1BJW7k20b3qoFi1yAq6ahHWoxfoVo/edit
- Config Editor V2: https://the-novent-config-editor.ikame-global-8100.chatgpt.site
- File The-Novent-Master-Config.xlsx trong thư mục này là **bản workbook snapshot tại milestone Master Config**, sao chép nguyên từ file local đã tạo trước đó; không phải bản export live ngay lúc bàn giao. Map data, sheet schema và status phải đối chiếu với Google Sheets khi làm tiếp.
- V2 đã được thiết kế theo yêu cầu GD: focus khoảng 106 tham số trọng tâm, thường 1–4 trường/entity, tên dễ hiểu, đơn vị, điều khiển tăng/giảm; không bắt GD biết key. Full schema ở Advanced. 6 mô phỏng sơ bộ; draft → review/save. Website đã publish owner-private ở milestone cũ; live writeback chưa được kiểm thử hoàn chỉnh. Không tuyên bố đã triển khai Unity importer/simulator production, hay đảm bảo website sync mọi data.

## Quy trình khuyến nghị
1. Đọc 01-Current-Design, DecisionRegister-Current, overlay và TBD; giữ các quyết định đã khóa, không thay đổi schema/data hiện tại vô cớ.
2. Tạo C1 Content Dataset trước (Draft, không tự publish). Định danh canonical qua MasterConfig_Schema và TableRegistry, bổ sung row đúng FK/enum, phân biệt nội dung chưa đủ Art, disabled/future.
3. GD-facing display: nhóm Player, Expedition Map, Driftlife, Boss, Equipment, Product/Recipe, Station & Shop, Trade Hour, Progression/Economy. Tên Việt/đơn vị rõ ràng; không show key, internal ID, seed, handler mặc định. Ẩn advanced fields, không xóa metadata, không cho edit DERIVED/LOCKED để thay luật.
4. Control phù hợp: stepper/slider giá, count, tỷ lệ %, HP/Oxy, kg, giây, speed. Có so sánh trước/sau, mối quan hệ cost/yield, tooltip ảnh hưởng, validation lỗi/thiếu dữ kiện. Thông số chưa duyệt ở Draft.
5. Kiểm tra draft/writes bằng revision check, diff review; chỉ cập nhật live sheets khi người dùng yêu cầu và đúng target. Xuất JSON immutable / version / hash, high-level QA trước runtime.
6. Simulation thực cần supply map → loot & risk → recipe → trade events (7 activities) → economy & chapter milestone → calibration telemetry. Demo/analytic fixture không phải playtest.

## Những gì gói bàn giao không chứa
Bản sao runtime Unity/build/assets, source code live Site, hoặc dữ liệu live Sheet mới nhất. Dự án Site giữ nguyên tại URL; không xuất hoặc sửa Site/Sheets ở lượt tổng hợp này. Các quyết định và prototype C1 được lưu trong gói để nhập ở bước kế tiếp, chưa thay đổi workbook hoặc website.
