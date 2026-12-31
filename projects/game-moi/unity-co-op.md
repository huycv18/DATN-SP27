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
