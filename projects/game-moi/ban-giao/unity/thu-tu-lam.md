# Thứ tự làm ở Unity (GD-141)

Viết cho một dự án Unity mới, chưa có dòng code nào. Nhãn PROPOSED: Huy và nhóm Unity quyết cuối. Không ghi số ngày, vì chưa có số đo tốc độ thật của nhóm.

**Nguyên tắc:** mỗi chặng kết thúc bằng một thứ **chơi thử được bằng hai máy**, không chỉ một máy. Bản web chỉ chơi một mình nên co-op là phần rủi ro nhất, phải lộ ra sớm. Hình tạm dùng được tới hết chặng 5, luật đi trước.

## Các chặng

| Chặng | Chơi thử được gì | Xong khi | Chờ |
|---|---|---|---|
| 0. Dựng nền | Hai người bay trong một phòng trống, camera chéo, phím đúng hướng màn hình | Đủ các mục ở bảng Nền phải có. Máy khách gửi một yêu cầu, host nhận và trả lời. Số đọc từ JSON của gói | Không |
| 1. Một chuyến bay | Ra cửa khí, bay ở Ember, Oxy tụt, nhặt đồ, về Recovery Corridor, xem kết quả. Hết Oxy thì thất bại | Hai máy dựng ra cùng một map từ một seed (mã hash khớp). Đồ của mỗi người kết toán đúng một lần. Rút mạng 15 giây rồi vào lại vẫn còn đồ | 0 |
| 2. Kiếm và bắt | Khoan node, mở container, bắt Driftmoth bằng Plasma Tether, tránh hazard, bị Skitter Ray đánh | Hai người cùng khoan một node thì ra đồ một lần. Hai người cùng bắn một con không ra hai mẫu | 1 |
| 3. Trạm và một ngày | Mang đồ về kho, sửa Khoang neo, ngủ, sang ngày. Tắt game mở lại đúng chỗ | Ba pha đúng luật. Thoát giữa chuyến mất pha. Hai người bấm cùng một lúc không trừ đồ hai lần | 1 |
| 4. Cinder và hai người vớt | Vào Station Cinder, kéo buồng Ingrid về, sửa Xưởng, chế và nâng cấp, mở cửa nguồn, cứu Linh | Hai người cùng kéo một buồng. Oxy và túi giữ nguyên khi qua cổng | 2 và 3 |
| 5. Giờ giao thương | Sửa Cảng, soạn hàng, giao cho tàu, ba dịch vụ, mua ở Shop | Hai người cùng phục vụ. Không bán quá số đã soạn. Hết giờ kết toán đúng | 3, và Linh ở chặng 4 (thử sớm được bằng bản lưu đặt sẵn) |
| 6. Scrapmaw và động cơ | Đánh Scrapmaw, lấy lõi, lắp động cơ, hết chương 1 | Chơi từ đầu tới hết chương bằng hai máy, không dùng lệnh gỡ lỗi | 4 và 5 |
| 7. Cảm giác | Hình thật, đèn đêm, tiếng, nhạc, thoại, chỉ dẫn người mới | Người chưa chơi bao giờ tự đi hết ngày đầu | Chạy song song từ chặng 2 |

## Nền phải có (chặng 0)

| Phần | Yêu cầu | Vì sao phải có trước |
|---|---|---|
| Dự án | Đề xuất Unity 6, URP, Input System, Netcode for GameObjects và Relay. Fixed Timestep 0,02 | Luật chạy 50 bước mỗi giây như bản web |
| Yêu cầu tới host | Mọi thay đổi tài sản chung là một yêu cầu gửi host, kèm mã giao dịch. Cùng mã gửi lại thì trả kết quả cũ | Chế, nâng cấp, sửa, mua, giao hàng đều dựa vào đây |
| Slot người chơi | Slot 1 tới 4 gắn ID nền tảng, giữ chỗ 15 giây khi rớt mạng | Túi, Loadout, cấp và bản lưu gắn với người |
| Bộ nhập dữ liệu | Đọc JSON trong `03_DuLieu`. Bảng và trường giữ đúng tên trong gói, không đặt schema thứ hai | Số đổi thường xuyên, chép tay là sai |
| Số ngẫu nhiên | mulberry32 và tách luồng theo tên, đúng như bản web | Dùng lại được map mẫu và phép kiểm có sẵn |
| Camera và phím | Rotation (45, 45, 0), orthographic size 5,7. W là lên theo màn hình | Mọi thứ dựng sau đều nhìn qua camera này |
| Vật phẩm | Khối lượng bằng gram kiểu số nguyên, kg chỉ để hiện. Driftlife sống lưu từng con: loài, sao, khối lượng | Đổi sau là phá bản lưu |
| Vòng ngày | Ba pha Sáng, Chiều, Tối rồi Ngủ. Pha tính là đã dùng ngay lúc xuất phát | Trạm, chuyến bay và cảng đều hỏi pha |
| Bản lưu | File tạm rồi đổi tên, một bản `.bak`, có số phiên bản và chỗ chuyển đổi | Mỗi hệ thống sau chỉ thêm phần của mình |

**Hình của chặng 7:** hoạt ảnh quái là phần dài nhất, 244 khung (`hoat-anh-can-ve.md`). Phải chọn vẽ từng khung hay gắn xương **trước khi Art bắt đầu**, nên quyết việc này ngay ở chặng 2, lúc con Driftlife đầu tiên vào game.

**Tiếng của chặng 7:** phần có sẵn nằm ở `05_AmThanh`. Các âm chưa có file nằm ở `am-con-thieu.csv` cùng thư mục, cột `nhan` cho biết âm nào thuộc bản MVP. Nhạc mới có trạm và ngoài không gian, chưa có Cinder, Scrapmaw, Cảng, menu.

## Chia cho bốn Dev

| Chặng | Dev A: mạng và nền | Dev B: người chơi | Dev C: map và sinh vật | Dev D: trạm và UI |
|---|---|---|---|---|
| 0 | Phiên mạng, gửi yêu cầu có mã giao dịch, slot người chơi | Camera, phím, người chơi bay qua mạng | Bộ số ngẫu nhiên, bộ nhập JSON | Vòng ngày, bản lưu, vật phẩm tính bằng gram |
| 1 | Ready, khóa seed, so hash, vào lại sau khi rớt | Oxy, Dash, nhặt đồ, túi | Dựng map Ember từ dữ liệu | HUD bay, màn kết quả |
| 2 | Đồng bộ Driftlife và đồ rơi | Dụng cụ, khoan, Tether, trúng đòn | Driftlife, hazard | World Map, Loadout |
| 3 | Giao dịch kho | Vào Dev D: đi lại trong trạm | Sang trước chặng 4: map Cinder | Kho, sửa khoang, ngủ |
| 4 | Đồng bộ vật kéo và cửa | Kéo buồng, khóa nguồn | Cinder, đánh trong nhà | Xưởng: chế, nâng cấp |
| 5 | Đồng bộ phiên bán | Ba dịch vụ tàu, bê hàng | Sang trước chặng 6: Scrapmaw | Cảng, soạn hàng, Shop |
| 6 | Chơi trọn bằng hai máy, sửa lỗi | Cảm giác đánh | Scrapmaw | Truyện, thoại, kết chương |

**Chạy song song được** vì mỗi cột giữ một nhóm module riêng, chỉ gặp nhau qua sự kiện và yêu cầu. **Riêng chặng 0:** bốn người vẫn làm song song theo bốn cột, nhưng chưa ai sang chặng 1 khi bốn cột chưa gộp lại và chạy được bằng hai máy, vì vật phẩm, bản lưu và đường gửi yêu cầu là chỗ mọi hệ thống dựa vào.

## Co-op phải tính ngay từ đầu ở đâu

| Chỗ | Vì sao không để sau được |
|---|---|
| Mọi thay đổi tài sản đi qua yêu cầu có mã | Viết theo kiểu trừ thẳng kho rồi mới thêm mạng thì phải viết lại chế, nâng cấp, sửa, mua, giao hàng |
| Slot người chơi | Túi, Loadout, cấp và bản lưu đều gắn với người. Đổi khóa sau là phá bản lưu |
| Oxy do host giữ, máy khách đoán trước | Chia Oxy và 12 giây Ngạt là luật giữa hai người |
| Driftlife chọn mục tiêu theo danh sách người chơi | Bản web chỉ có một người, mã web nào ghi "người chơi" đều phải đọc thành "người gần nhất đủ điều kiện" |
| Map dựng từ seed trên từng máy | Lệch một lần bốc số là hai máy khác map. So hash từ ngày đầu |
| Hệ số theo số người lấy lúc sinh | Số tàu, máu Scrapmaw, mật độ đồ không đổi khi có người vào hay rời giữa chừng |
| Tạm dừng | Chơi một mình mở menu thì đứng game. Có hai người thì không đứng |

## Đừng mang từ bản web sang

- Mã vẽ, bộ đệm hình, chia nhỏ việc theo khung, tự hạ chất lượng: đó là cách sống chung với trình duyệt. Unity có sẵn cách khác.
- Nhạc tự chơi từ nốt: dùng các file trong `05_AmThanh`.
- Bảng phím gỡ lỗi F1 tới F9.

Nên mang sang: số, công thức, thứ tự xử lý, phép kiểm, và danh sách lỗi ở `bay-da-gap.md`.
