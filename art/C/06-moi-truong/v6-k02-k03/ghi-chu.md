# Ghi chú K02, K03 (2026-12-02)

Ảnh sinh bằng GPT qua Codex, **ảnh AI, phải khai báo nếu dùng trong game**. Style ref: bản v6. Chưa phải asset cuối.

| Ảnh | Nội dung | Trạng thái |
|---|---|---|
| `k02-v3-1.png` | K02 làm lại lần 3: một khối liền như hạt giống, các khoang nằm trong vỏ chung. Ember 2 trạng thái (gập lúc phóng, bung), Cinder bung và vỡ, hàng tô đen, hàng chi tiết gập và bung | **Người dùng duyệt 2026-12-02** ("Duyệt K02 v3") |
| `k02-v2-1.png` | K02 v2: hub với module rời nối ống. Người dùng bảo không hợp trạm con phóng thoát hiểm | Bỏ, giữ để so. Mục "K02 v2" bên dưới là của v2 |
| `k02-v1-1.png` | K02 bản đầu: dáng tàu vũ trụ thuôn dài. Người dùng bảo trông như tàu | Bỏ, giữ để so. Phần "Kiểm với GDD" và "Lỗi còn lại" bên dưới là của v1, xem mục K02 v2 |
| `k03-v1-1.png` | K03: 4 trạng thái buồng, bản gốc | Thay bằng v2, giữ để so |
| `k03-v2-1.png` | K03: như v1, sửa dải cam thành xám xanh để cam chỉ còn ở đèn hổ phách | **Người dùng duyệt 2026-12-02** ("khoang ngủ đông thì oke rồi") |

Số lần gen ra ảnh: 3 (K02 một, K03 hai). Hai lần lỗi ban đầu (hết RAM, token_revoked) không ra ảnh. Prompt: `p-k02-v1.txt`, `p-k03-v1.txt`, `p-k03-v2.txt` (kèm bản script tự lưu `prompt-*.txt`).

## K02 v3 (2026-12-02, bản chọn)

Góp ý người dùng: "Nếu trạm tách ra nhiều khoang module như này thì nó sẽ không phù hợp là một trạm con phóng thoát hiểm từ trạm mẹ, hãy tưởng tượng là nó khá là liền nhau và khi phóng ra ngoài thì nó mới bắt đầu bung ra những tấm pin mặt trời." Gen mới, không sửa từ v2. Prompt `p-k02-v3.txt`. Lượt này dùng 1 trên trần 3 (tổng 5 lần gen ra ảnh).

| Điều | Kết quả |
|---|---|
| Một khối liền, như hạt giống | Đạt: vỏ dẹt tròn bè ngang chia múi như vỏ hạt, 4 nắp buồng ngủ đông tròn nổi trên thân, cổng neo vòng và cửa tròn một bên. Không module rời, không ống nối, không mũi lái, không cụm động cơ |
| Ember 2 trạng thái | Đạt: (a) lúc phóng cánh pin dẹt sát thân, (b) đã bung: 4 cánh pin lục giác ra trên cánh tay giàn, 4 cánh tản nhiệt hé, ăng-ten đĩa dựng lên. Cùng vỏ, cùng dấu, cùng cỡ |
| Ember sạch | Đạt: xám ấm, ít xước, không gỉ, không mảng vá, vài đèn cam nhỏ |
| Cinder bung, nhỏ, vỡ | Đạt: nhỏ hơn Ember, vỏ thủng lộ khung sườn, một đốt vỏ nứt rủ xuống, một cánh pin gãy còn cụt, một cánh nứt, ăng-ten cong, một đèn xanh trắng. Nhánh gãy là tấm kim loại góc cạnh, không mềm |
| Tô đen (Ember bung, Cinder bung) | Đạt: cùng họ, Cinder nhỏ, rời rạc, mất cánh |
| Hàng chi tiết | Đạt: cánh pin gập, cánh pin bung, cổng neo vòng, ăng-ten gập, ăng-ten dựng |
| Không chữ, người, trắng xương với lục acid, hồng tím | Đạt |

Lỗi còn lại của v3:

- Ember lúc gập (a) nhìn giống một khối kín có dải tấm xanh dán bên hông, chưa rõ cánh nào gập vào đâu. Cánh tản nhiệt chưa thấy gập.
- Cinder chỉ nhỏ hơn Ember chút ít (nhỏ hơn rõ nhưng chưa tới 2/3). Còn hai sợi dây mảnh cong ở bên trái, có thể bỏ.
- Tô đen bung đọc như con rùa hoặc cua. Nếu thấy phiền thì đổi số cánh hoặc dáng vỏ.
- Chưa thấy chỗ 8 khoang trong vỏ. Việc chia khoang là K18, vỏ này đủ rộng cho 8 khoang bên trong.
- Dẹt như đĩa hơn là bè ngang 5 : 3 chặt, chưa đo với 40 x 24 u.

## K02 v2 (2026-12-02, bỏ)

Góp ý người dùng: "Trạm lấy hình dáng khác đi nó trông như con tàu vũ trụ ấy, buồng ngủ đông thì khá Oke rồi". Gen mới hoàn toàn, không sửa từ v1. Prompt `p-k02-v2.txt`. Tổng 4 lần gen ra ảnh (K02 hai, K03 hai), lượt này dùng 1 trên trần 3.

| Điều | Kết quả |
|---|---|
| Bỏ dáng tàu | Đạt: không thân thuôn, không mũi lái có kính, không cụm động cơ lớn, không có vòi phụt nào |
| Dáng trạm vũ trụ | Đạt: lõi hub tròn, 4 module mọc ra bốn phía qua ống nối, cổng neo vòng, truss, 2 cánh pin, cánh tản nhiệt, ăng-ten đĩa. Bố cục bè ngang |
| Ember lớn, nguyên | Đạt: nguyên vẹn, thêm vài module phụ ở hai bên (chỗ cho khoang phụ), vết gỉ và vá rất ít, đèn cam yếu |
| Cinder nhỏ, xác vỡ | Đạt: nhỏ hơn rõ, hub nứt cháy, còn 2 trong 4 module, 1 module tách trôi ra, 1 cánh pin gãy còn khung, đĩa ăng-ten cong, một đèn xanh trắng. Không lỗ pháo, nguyên nhân để ngỏ |
| Tô đen | Đạt: cùng họ (hub, module tròn, cánh pin), khác nhau rõ (Cinder nhỏ, rời rạc, thiếu module) |
| Hàng module chung | Đạt: hub, module mầm, ống nối với cổng neo, cánh pin, cánh tản nhiệt, ăng-ten đĩa |
| Không chữ, người, trắng xương với lục acid, hồng tím | Đạt |

Lỗi còn lại của v2:

- Ember có 4 module mầm chính nhưng chưa thấy đủ 8 khoang. GDD có 8 khoang MVP, cần quyết khoang nào là module nào ở bước K18.
- Phần hub dưới của Cinder gãy thành các nhánh cong giống xúc tu, dễ nhầm Driftlife. Nên đổi thành dầm và cáp đứt nếu duyệt tiếp.
- Hình dựng khối hơi dày ở nét, chưa mảnh phẳng hẳn như v6. Camera chưa chốt, chỉ vẽ góc 3/4 trên xuống.
- Không dùng được số GDD để đo tỉ lệ 40 x 24 u. Chỉ giữ ý bè ngang và Ember lớn hơn Cinder.

## Kiểm với GDD (của v1, giữ để tra)

| Điều | K02 | K03 |
|---|---|---|
| Không chữ, không người | Đạt | Đạt, không mặt, không xác |
| Không dùng trắng xương với lục acid, không hồng tím | Đạt | Đạt |
| Họ chung nhận ra | Đạt: vòng cửa khí, 4 bướu buồng, mũi lái, khối động cơ cùng dáng | Cùng một mẫu buồng cả 4 |
| Tô đen: cùng họ, khác trạm | Đạt: Cinder có chỗ thân rách, mũi cong, ăng-ten cong. Ember tô đen hơi dính khối vì bướu và thân chồng nhau | Hòm khác buồng còn chạy rõ cả khi bỏ màu (nắp kín, không kính, không đèn) |
| Hư hại Cinder để ngỏ nguyên nhân | Đạt: rách và gỉ, không lỗ pháo | - |

## Lỗi còn lại

- K02: Ember không lớn hơn Cinder rõ (GDD: Ember 40 x 24 u, vỏ Cinder 32 x 16 u, tỉ lệ khoảng 5/4). Hai trạm vẽ gần cùng cỡ. Cinder còn một vòi động cơ (đúng ý, thiếu một).
- K02: nét và tô bóng hơi dày, ra chất dựng hình hơn là cel phẳng một tông của v6. Màu đèn Cinder xanh trắng nhỏ, đọc được nhưng yếu.
- K03: buồng sạch hơn mức "mòn, vá, bẩn" của Ember, chỉ có vài vết xước. Buồng đang mở thiếu hẳn cảm giác tối lạnh vì nền trắng.
- Không có bản vẽ nhiều góc, chỉ góc 3/4 trên xuống (camera chưa chốt giữa artist và Lead).

## Đề xuất của art (GDD chưa tả, chờ duyệt rồi GDM ghi vào GDD)

Dòng "Họ Seed Station" dưới đây là dáng của v1, đã bị thay. Dáng đã duyệt là v3: khối liền dạng vòm dẹt như hạt giống, pin mặt trời gập lúc phóng và bung sau khi phóng (mục K02 v3).

| Điều | Đề xuất |
|---|---|
| Họ Seed Station | Thân trụ chia đốt gân, vòng cửa khí đầu trái, hàng 4 bướu buồng ngủ đông trên thân, khối mũi lái đầu phải, khối động cơ 2 vòi ở đuôi dưới, cột ăng-ten. Khớp mặt bằng Cinder trong `map.md` (cửa khí C1 trái, khoang lái C7 phải, khoang máy C6 dưới phải) |
| Ember | Nguyên vẹn nhưng mòn, tối, lạnh, vá, xám ấm và nâu rỉ, vài đèn cam yếu |
| Cinder | Xác: xám than cháy, một đốt thân rách, mũi lái cong, thiếu một vòi, ăng-ten cong, dây thõng, một đèn xanh trắng nháy |
| Màu đèn buồng | Còn chạy: lam lạnh, nhịp chậm. Về trạm: hổ phách, nối 2 dây vào bệ hồi sức. GDD chỉ ghi "đèn nhịp chậm" và "đèn đổi màu" |
| Hòm | Tấm kim loại kín che hết kính, đèn tắt, nắp cổng ống bịt, khung biển tên trống |
| Dải màu thân buồng | Xám xanh. Tránh cam để không nhầm với cam slot Việt và với đèn hổ phách |

## Chỗ khác GDD

- Vỏ Cinder 32 x 16 u nhỏ hơn nội thất 64 x 24 u (`map.md` B5). Tờ K02 vẽ theo hình dáng, không theo số.
- Tờ K02 là hình ngoài. Phần nội thất khoang là việc K18, K13.
