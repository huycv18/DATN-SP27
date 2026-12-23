# THE NOVENT — UI CLEAN-SLATE BRIEF

**Ngày:** 23/12/2026  
**Trạng thái:** Đề xuất UI mới, chờ duyệt. Thay thế hướng tiếp cận dựa trên ảnh tham chiếu trong bản UI 0.1.

## 1. Phạm vi nguồn

- Sử dụng phần **văn bản** của Design Codex và UX V2 để lấy chức năng, trạng thái, thông tin và luồng tương tác.
- Không dùng ảnh reference, ảnh Figma cũ, wireframe có hình, screenshot game khác, hình Art cũ hoặc bộ concept trước làm đầu vào thiết kế.
- Không dùng sprite, texture, khung panel, icon hoặc palette từ ảnh trước làm nguồn tái tạo.
- Không mặc định chốt visual direction cũ. Phông chữ, màu sắc, hình khối và phong cách UI phải được đề xuất độc lập.
- Hình minh họa mới, nếu có, là **đầu ra** để duyệt chứ không phải ảnh ref. Không suy ra scale, Art môi trường hoặc gameplay mới từ hình minh họa.
- Không xoá tài liệu lịch sử; đánh dấu concept cũ không còn là cơ sở nghiên cứu UI.

## 2. Những điều phải giữ nguyên

| Hệ thống | Yêu cầu chức năng, không quy định phong cách hình ảnh |
|---|---|
| Expedition | Oxy, Cargo theo kg, mục tiêu, thông tin teammate, chỉ dẫn hợp lệ, prompt tương tác, 4 ô toolbelt (Plasma Tether cố định + 3 tuỳ chọn). |
| Combat / Hazard | Đọc được cảnh báo và telegraph; không thêm HP, stamina, độ bền hoặc chỉ đường GPS ngoài thiết kế đã thống nhất. |
| Map & Visual Depth | Một lớp gameplay; các lớp nền/tiền cảnh là visual depth. Viền người chơi và tín hiệu thiết yếu phải đọc được khi che khuất. |
| Inventory | Giới hạn theo kg, không theo số ô grid; phân biệt item sống/chết và chất lượng bằng nhãn, biểu tượng và viền. |
| Station | Giữ luồng di chuyển tới module; hành động tại module; kho chung, công thức và điều kiện mở theo thiết kế. |
| Co-op | Cùng đi/cùng ở; trạng thái teammate và cứu hộ rõ; nếu chết chuyển sang theo dõi camera đồng đội. |
| Trade Hour | Bảy hoạt động đã thống nhất, thời gian ca thực chạy, yêu cầu và trạng thái theo ngữ cảnh, hàng đợi Fabricator FIFO; không thêm preorder hay quyền từ chối đơn chính. |
| Progression | Thông tin mở khóa, chi phí, điều kiện và kết quả phù hợp Codex. |

Các giá trị số và nội dung nhiệm vụ dùng trong mockup chỉ là dữ liệu minh hoạ, không phải giá trị balance. D-UX-01 (cách trình bày Ready) vẫn là đề xuất, không tự chuyển trạng thái thành đã chốt.

## 3. Đề xuất hướng hình ảnh thử nghiệm độc lập

**D-UI-01 (reset): Thiết bị vận hành không gian — Space Instrumentation.**

- Không gian gameplay được ưu tiên; cụm thông tin phân cấp rõ, vùng trung tâm ít UI.
- Khung 2D phẳng, nét và mảng màu rõ; lấy cảm hứng từ chức năng của thiết bị cứu hộ và vận hành trạm, không mô phỏng thiết kế thị giác của một sản phẩm cụ thể.
- Nền tối, chữ tương phản cao, màu tín hiệu có mục đích. Hình khối bất đối xứng nhẹ là lựa chọn thử nghiệm, không phải điều đã chốt.
- Phân biệt trạng thái bằng chữ/hình dạng/icon ngoài màu; UI không phụ thuộc texture hoặc hiệu ứng trang trí.
- Asset dùng chung để giảm khối lượng Art; không giảm độ sâu hệ thống gameplay.

## 4. Quy trình review

1. Dựng một concept Expedition HUD mới hoàn toàn từ mô tả chữ, không đính kèm ảnh ref.
2. Duyệt phân cấp thông tin, ngôn ngữ thị giác, khoảng trống màn hình, độ đọc.
3. Khi Game Designer duyệt mới mở rộng sang Inventory, Station, Trade, Co-op và menu.
4. Sau đó dựng component và frame editable, kiểm tra trạng thái, localization và danh sách asset.

**Không thay đổi Design Codex hoặc Figma trong bước reset này.**
