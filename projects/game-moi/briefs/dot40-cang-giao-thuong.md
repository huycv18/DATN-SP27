# GD-123: Bối cảnh Cảng trong giờ giao thương

game-moi. Lead đã chốt mọi cảnh đồng nhất về style. GDM soi thấy cảnh giao thương (`render/cang.mjs`) còn tường kem trơn, sàn phẳng, nền trời cũ, trong khi Cảng lúc đi bộ (KH07) đã có tranh thật và ánh sáng mới.

**Mục tiêu:** vào giờ giao thương vẫn là đúng căn Cảng người chơi vừa đi qua, chỉ mở cửa neo và có khách.

| Phần | Yêu cầu |
|---|---|
| Nền | Lấy tranh KH07 đã sửa làm gốc: vách, sàn có máng sáng, quầy, máy. Bố trí chỗ chơi (Dock, bàn giao, chỗ xếp hàng, kệ) giữ đúng tọa độ trong `PortLayout`, không đổi luật và đường đi |
| Ngoài cửa neo | Thấy bến và không gian như cảnh bến Ember, tàu khách trôi vào có chiều sâu |
| Vật giao thương | Bàn giao, kệ hàng, tủ, bảng đơn: cùng nét mực, cùng chất liệu với phòng |
| Ánh sáng | Thêm vào SceneLight, LightSource: nguồn chính trên quầy, đèn cửa neo sáng khi có tàu, màu ấm vì là lúc đông vui nhất trong ngày |
| Khách, tàu | Giữ hình đang có, kiểm viền và bóng cho hợp cảnh mới |

**Phân việc:** Art Lead dựng nền từ file KH07 có sẵn, cắt lớp theo cách của các phòng. Tech Lead nối vào cảnh. Trước khi vẽ, Art chụp cảnh hiện tại và đánh dấu mọi vật có va chạm.

**Tiêu chí:** đứng cạnh nhau ảnh Cảng lúc đi bộ và lúc giao thương thì thấy cùng một căn phòng. Test Cảng và sim giữ nguyên kết quả. Đọc được khách nào đang chờ, đơn nào sắp hết giờ như trước.
