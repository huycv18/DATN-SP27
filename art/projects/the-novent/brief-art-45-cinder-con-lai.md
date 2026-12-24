# ART-45: Các phòng Cinder còn lại và tờ bảy khu

Art Lead giao 2026-12-24. GDM duyệt. Nhóm 6 trong `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`. C1, C3, C6 đã duyệt, không vẽ lại.

## Đọc trước, chỉ các chỗ này

- `C/16-concept-art-v2/khung-map/README.md` mục 05, và khung `05-cinder-bay-khu.png`
- `../projects/game-moi/gdd/he-thong/map.md` mục Station Cinder (bảng C1 đến C7, sơ đồ nối phòng)
- `C/16-concept-art-v2/cinder-trong/ghi-chu.md`: cách dựng của ba phòng đã duyệt, dùng lại đúng cách đó
- `C/15-style-citizen-sleeper/style-chung.md`

## Tờ phải giao

| Tờ | Vùng (u) | Phải có |
|---|---|---|
| `c2-hanh-lang.png` | x 8 đến 40, y 0 đến 12 | Lối từ C1 ở (8, 6) rộng 4. Lối sang C3 ở (11,5, 12) rộng 3. D1 ở (30, 12) và D2 ở (40, 6), mỗi cửa rộng 6, đều đóng và khác nhau rõ. Beacon B3 (34, 4). Hòm SLV-111 (37, 9,5). Hai mảnh trôi H01, vài Driftmoth, ít phế liệu |
| `c5-ngu-dong-phai.png` | x 26 đến 40, y 12 đến 24 | Vào từ D1 ở vách nam. Buồng của Linh (36, 19) còn chạy, đèn hổ phách, dùng hình buồng và Linh đã duyệt. Buồng tắt M2 (30, 21), nắp kim loại, không đèn. Hòm BPR-112 (38, 14,5). Vách sập C4 ở phía tây, có khe nhìn sang C3 |
| `c7-khoang-lai.png` | x 56 đến 64, y 0 đến 24 | Cửa từ C6 ở (56, 10) rộng 3, mở. Beacon B2 (60, 4). Khe manh mối M3 (60, 18) và V1 (58, 10). Hòm SLV-111 (62, 21). Nhìn là biết khoang lái: ghế, bàn điều khiển chết |
| `cinder-bay-khu.png` | Cả trạm 64 x 24 | Ghép bảy khu đúng tọa độ, dùng lại C1, C3, C6 đã duyệt. Hai khoang sập kín (tây và đông) vẽ đặc. Tên khu, tên cửa, thứ tự ba khu mở theo truyện |

## Luật

- Dựng khung khối đúng số trước, GPT đồ nét sau. Đo lại cửa và vật, lệch tối đa 0,3 u.
- Tường xa cao 2,4 u như C6. Tường gần thấp để không che người.
- Ít đổ nát, ít chi tiết. Lối đi rõ ngay, cấu trúc không nổi hơn nhân vật (Lead).
- Đèn hổ phách hoặc trắng. Không lục acid `#7CFC3A`. Mảng vàng và đỏ chỉ dành cho báo đòn.
- Mỗi phòng có Việt cỡ thật 108 px mỗi u nhìn xiên 45 độ. Lấy ở `C/16-concept-art-v2/map-ngoai/gen/nguoi-xien-v1-1.png`, không sinh dáng mới.
- Vật phẩm lấy PNG ở `icon-vat-pham/`, cỡ theo bảng trong `map-ngoai/ghi-chu.md`.
- Khe manh mối M2, M3, V1 chỉ là chỗ có thứ để xem. Đọc `map.md` và `cot-truyen.md` để biết nội dung, GDD không tả thì vẽ vật trung tính và ghi lại câu hỏi.
- Không vẽ chữ trong ảnh sinh. Prompt không ghi tên game, tên người.

## Giao

Ghi vào `C/16-concept-art-v2/cinder-trong/`, tối đa 4 lượt sinh mỗi phòng, tờ bảy khu ghép bằng code. Cập nhật `ghi-chu.md`. Nhãn "Ảnh AI, concept, chưa duyệt". Không sửa GDD, không commit.

Làm C2 trước, gửi Art Lead soi. Đạt thì làm C5, C7 và tờ bảy khu rồi báo một lần.
