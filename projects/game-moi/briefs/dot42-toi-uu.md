game-moi

# Đợt 42: tối ưu bộ nhớ và tốc độ (GD-129, 2026-12-25)

Lead: "Game gặp tình trạng giật lag rồi, hãy sử dụng các kĩ thuật và công nghệ để tối ưu game", "Máy bị ngồn nhiều ram quá". Kèm ảnh Việt hiện thành khối trụ. Việc này đứng trước mọi việc thêm nội dung. Không thêm hiệu ứng mới cho tới khi đạt đích.

## Đã biết

- Một tab game chiếm khoảng 2,5 GB RAM. Mọi hình trong `anh/` giải nén ra 2,36 GB và được nạp, giữ cả bộ. Nặng nhất: C2 253 MB, BEN-EMBER 203, hình lẻ ở gốc 179, mon 147, C3, C7, C6 mỗi bộ hơn 110.
- Trong Cinder khựng 0,2 tới 0,8 giây vì trình duyệt bỏ rồi giải nén lại hình to (Dev 5 đo).
- Không có WebGL (trình duyệt tắt tăng tốc phần cứng, card bị mất ngữ cảnh) thì nhân vật 3D rơi về khối trụ. GDM đã dựng lại đúng ảnh của Lead bằng cách tắt đồ họa 3D của Edge. Lúc đó cả canvas 2D cũng chạy bằng CPU nên giật.

## Đích

| Đo | Đích |
|---|---|
| RAM của tab, sau 10 phút qua trạm, bến, ba khu, Cinder | dưới 900 MB |
| Hình đang giữ sau giải nén | dưới 450 MB, mức Nhẹ máy dưới 250 MB |
| Khung hình mức 95%, 1080p, mọi nơi, ngày và đêm | dưới 16 ms, không khung nào quá 50 ms lúc đổi phòng hay vào Cinder |
| Không có card đồ họa, mức Nhẹ máy | từ 30 hình mỗi giây |
| Thời gian từ mở trang tới bấm được | dưới 5 giây trên máy này |

## Phần A, Dev 5: hình và bộ nhớ (`render/anh.mjs`, `dan.mjs`, `lop.mjs`)

1. Nạp theo nơi: chỉ nạp phòng hoặc vùng đang đứng và các nơi kề cạnh. Còn lại nạp khi tới gần.
2. Giải nén ngoài luồng chính bằng `createImageBitmap`, xong rồi mới đưa vào cảnh. Bỏ nơi xa bằng `close()`, giữ theo hạn mức MB, bỏ nơi lâu không dùng trước.
3. Hình to hơn cỡ hiện ra thì thu về đúng cỡ hiện lúc giải nén. Cắt phần trong suốt quanh hình lúc đóng gói.
4. Canvas tạm (viền, bóng, bệ) cũng tính vào hạn mức và phải được trả lại.
5. Chưa nạp kịp thì hiện nền tối của nơi đó, không hiện khối, không khựng.

## Phần B, Tech Lead: vẽ và dự phòng (`anh-sang.mjs`, `nguoi.mjs`, `main.mjs`, `nhan-vat/`)

1. Nhân vật không bao giờ thành khối trụ trong ván chơi. Không có WebGL thì dùng hình 2D chụp sẵn từ chính model (Việt và Niamh, hai bộ đồ, 8 hướng, đứng, đi, chạy, bay). Đang nạp thì chờ ở màn tải. Mất ngữ cảnh thì tự dựng lại, trong lúc đó dùng hình 2D.
2. Tự hạ chất lượng: nếu mức 95% trong 3 giây quá 20 ms thì giảm dần độ nét khung vẽ, rồi lớp sáng, bóng, tia. Máy khỏe lại thì nâng lên. Người chơi chọn tay thì không tự đổi.
3. Lớp sáng và bóng vẽ ở nửa độ nét, phần tĩnh lưu lại, chỉ vẽ lại phần nhấp nháy.
4. Trình duyệt đang chạy bằng CPU thì tự vào mức Nhẹ máy và hiện một dòng: "Trình duyệt đang tắt tăng tốc phần cứng nên game chạy chậm", kèm cách bật.
5. Thử vẽ bằng WebGL gộp lô cho một cảnh nặng nhất ngoài trời, đo cạnh cách đang dùng. Nhanh hơn từ 1,5 lần thì trình GDM, không thì bỏ. Không viết lại cả bộ vẽ khi chưa có số.

## Cách làm

- Hai người không sửa chung file. Mỗi lúc chỉ một người đo, một Edge ẩn, đo xong tắt.
- Mỗi bước xong đo lại và commit riêng, đăng sớm phần có ích nhất: A1, A2 và B1 trước.
- Hình ra phải giống hệt bản 114 ở mức chất lượng cao.
