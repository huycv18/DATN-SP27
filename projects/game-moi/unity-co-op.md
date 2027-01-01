# Co-op Unity: yêu cầu đi từ máy khách tới host (U-401)

Ngày 2026-12-31, Tech Lead. Mã ở The-Novent: `Scripts/Net/RequestRelay.cs`, `Scripts/Core/Requests/RequestChannel.cs`.

## Đường đi

1. Giao diện hay luật gọi `IRequestChannel.Send(yêu cầu)`. Chơi một mình hoặc là host thì xử lý ngay.
2. Là máy khách thì `RequestRelay` gửi thông điệp `Novent.Request`: số thứ tự, tên kiểu, JSON. Kênh gửi bảo đảm tới nơi và đúng thứ tự.
3. Host lấy người gửi từ kết nối, không tin nội dung. Kiểu chưa đăng ký, JSON hỏng hay quá 8.192 ký tự thì bỏ và ghi cảnh báo.
4. Số thứ tự không lớn hơn số cuối của người đó thì bỏ, nên một yêu cầu không bị làm hai lần.
5. Host chạy đúng hàm xử lý như khi chơi một mình. Máy khách thấy kết quả qua trạng thái đồng bộ, không có thư trả lời.

## Luật cho gói sau

| Việc | Làm thế nào |
|---|---|
| Yêu cầu mới | Struct `[Serializable]`, chỉ trường public, tên kết thúc bằng `Request`. `RequestTypesTests` tự kiểm |
| Trạng thái chung mới | Một thành phần `<Tên>Net` như `DayCycleNet`, người vào muộn nhận ngay bản hiện hành |
| Sự kiện chung (dùng Beacon, trúng đòn) | Host phát lại cho mọi máy. `EventBus` chỉ chạy trong một máy |
| Hàm xử lý ở host | Tự kiểm tầm, quyền, giá. Không nhận sát thương hay phần thưởng từ máy khách |

## Đã kiểm và chưa kiểm

- Đã kiểm: host và máy khách trong một tiến trình, nối qua cổng mạng thật trên máy. Bốn test: chạy một lần ở host dưới tên máy khách, host tự gửi, trùng số thứ tự, rời phiên.
- Chưa kiểm: hai bản game riêng, qua Relay, và một hành động thật trong game từ máy khách. Phần lớn trạng thái chưa đồng bộ về máy khách, nên máy khách chưa chơi được. Đó là việc của U-403 tới U-407.
- Vào lại sau khi rớt mạng thì NGO cấp mã người chơi mới và số thứ tự đếm lại từ đầu. U-402 gắn chỗ ngồi thì phải chuyển số này theo chỗ ngồi.

## Lỗi do Codex soát ra (2026-12-31), GDM chia

Game co-op giữa bạn bè, không chống gian lận. Chỉ sửa chỗ làm sai khi chơi bình thường hoặc làm host hỏng. Bản đầy đủ: `hang-cho/xong/30-codex-soat-u401/tra-loi.md`.

| Lỗi | Xử lý ở |
|---|---|
| Host đọc chuỗi trước khi kiểm độ dài. Hai người cùng bấm bỏ qua buổi thì nhảy hai buổi. Số thứ tự của người đã rời không được xóa | Sửa ngay, nhánh `feat/u401-sua` (Codex) |
| Host chưa biết vị trí máy khách (chưa ai gọi `AddRemote`), nên nhặt đồ, cửa, cache, pod, bắt Driftlife, về trạm của khách đều bị bỏ | U-403, làm trước mọi gói sau |
| Yêu cầu gửi sát lúc rớt mạng có thể mất, hoặc chạy nhầm ở máy khách dưới danh tính chơi một mình | U-402: khóa gửi trong lúc nối và lúc rời |
| Người rời lúc đang sạc hay làm mát vẫn giữ chỗ. Cảng cho qua kiểm tầm với người ở máy khác. Số lượng hàng quá lớn làm tràn phép tính | U-407 |
| Sát thương, choáng, giữ, vị trí thả pod, mở cửa, hết Oxy lấy thẳng theo lời máy khách | U-404, U-406: host tự kiểm tầm và tự tra số khi viết lại phần đó |
| Lệnh cheat chạy được từ máy khách | Để nguyên, chỉ có ở bản dev, tiện thử co-op |

## Còn nợ sau U-403, U-402 (2027-01-01, Dev 3 báo)

| Chỗ hở | Xử lý ở |
|---|---|
| Rớt giữa chuyến rồi vào lại thì là người bay mới, bình đầy, đứng ở cửa. Phải nhận lại Oxy lúc rớt | U-404, mục 5 |
| Host chưa phát hiện người kia rớt thì người đó vào lại bị báo phòng đầy. Cùng hồ sơ máy thì nên thay kết nối cũ | U-404 |
| Khách chưa nhận `TripEndedEvent`, nên chưa có báo cáo khi về | U-404, mục 5 |
| Khách bị tắt ngang (treo máy, tắt từ Task Manager) thì host LAN thôi nhận kết nối mới, kể cả của người khác, đo hơn 30 giây vẫn vậy. Chưa rõ gốc, nghi gói Unity Transport 2.7.4 trên Windows. Chưa thử qua Relay | U-402b |
| Người thứ ba vào phòng hai chỗ, vào Cinder cùng nhau: chưa thử | Tech Lead |

## Thử hai bản game trên một máy, 2027-01-01 08:47

Host là Editor, mở "Mở phòng LAN" ở màn Thế giới mới. Khách là bản dev ở `F:/novent-build/dev`, chạy bằng `-novent-join 127.0.0.1 -novent-profile khach -novent-saves <thư mục>`. Dựng bản dev: menu Novent > Build > Dev Windows, khoảng một phút.

| Việc | Kết quả |
|---|---|
| Khách vào phòng | Đạt, chỗ 2, vào thẳng trạm |
| Thấy nhau trong trạm | Đạt, vị trí hai bên khớp |
| Host ra ngoài, khách đi theo | Đạt, cùng chuyến, vị trí khớp, thấy Oxy của nhau |
| Khách đóng cửa sổ rồi vào lại | Đạt, nhận lại chỗ 2 |
| Khách bị tắt ngang rồi vào lại | Trượt, xem bảng trên |
| Khách vào bằng màn "Tham gia", gõ địa chỉ (09:50, sau U-404) | Đạt |
| Khách bấm Sẵn sàng | Đạt, cả hai cùng ra, cùng map 157 chỗ nhặt |
| Khách bay, nhặt một món | Đạt ở máy khách, hàng vào túi. Chưa xem chủ phòng có thấy món đó mất không |
| Khách về trạm khi chủ phòng còn ở ngoài | Trượt: đứng ở hành lang (-2,8; 36,0) không có nút Về trạm, chuyến vẫn chạy. Chưa rõ là đã tính về khi bay qua cửa tròn hay nút bị mất |
| Máy khách báo "Receive queue is full, 128" | Hai lần trong khoảng một phút, nghi gói trạng thái 525 con vật gửi dồn |
| Bắt Driftlife, đồ rơi, kết chuyến, vào Cinder | Chưa thử |

Chủ phòng bằng bản dev: `-novent-host <tên thế giới mới> -novent-profile chu -novent-saves <thư mục trống>`, rồi Editor vào bằng "Tham gia", địa chỉ 127.0.0.1.

Trước khi dựng hay chạy hai bản: máy 16 GB dễ hết RAM. Hai tiến trình nhập hình phụ của Unity từng giữ gần 17 GB bộ nhớ ảo, trả lại bằng `AssetDatabase.DesiredWorkerCount = 0` rồi `AssetDatabase.ForceToDesiredWorkerCount()`.
