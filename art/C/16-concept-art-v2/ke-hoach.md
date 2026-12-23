# Bộ Concept Art v2, kế hoạch và luật chung (2026-12-24)

Người dùng: "Dựa vào formats Concept Art cũ giờ tôi muốn làm lại bộ Concept Art đó dựa trên style và 2 nhân vật đã chốt này". Phiên điều hành chỉ giao, soi, ghép và trao đổi với người dùng. Tối đa 4 phiên chạy cùng lúc.

## Ba nguồn, mỗi nguồn quyết một thứ

| Quyết cái gì | Theo |
|---|---|
| Format: có những tờ nào, mỗi tờ gồm gì | Trang cũ `art/web/index.html` (Concept Art đợt 1), ảnh ở `art/web/img/` |
| Cách vẽ | `C/15-style-citizen-sleeper/style-chung.md`, người dùng chốt 2026-12-24 |
| Nội dung: món nào, hình dạng, công dụng | GDD mới trong `projects/game-moi/gdd/he-thong/` và mã LOCKED ở `projects/game-moi/config/DecisionRegister.csv` (gốc repo). Khác tờ cũ thì theo GDD |

`art/CLAUDE.md` và `projects/the-novent/style-guide.md` ghi style theo board Lead chốt 2026-12-23. Bộ này theo style người dùng chốt sau đó, ghi "hướng của artist, trình Lead sau". Không sửa hai file đó.

## Hai nhân vật đã chốt, không đổi mặt, dáng, trang phục, màu

Trong `C/05-nhan-vat/style-citizen-sleeper/`: `viet-ngoai-d5-mau.png`, `niamh-ngoai-d10.png`, `viet-trong-d5-mau.png`, `niamh-trong-d6-mau.png`. Niamh cao khoảng 80% Việt. Cam `#F26B1D`, hồng `#D6309B`, vải trắng `#F5ECE0`.

## Đợt 1, bốn phiên

| Thư mục | Mã | Tờ phải có |
|---|---|---|
| `nhan-vat/` | K08 | Turnaround Việt và turnaround Niamh (4 góc: trước, 3/4, nghiêng, sau. Hàng trên đồ ngoài, hàng dưới đồ trạm). Tờ đồ trạm hai người. Tờ 4 biểu cảm mỗi người: bình thường, vui, lo, quyết tâm |
| `tram/` | K02, K03, K18 | Dáng vỏ Ember và Cinder cùng họ, kèm bản tô đen. Buồng ngủ đông 4 trạng thái (đang mở, còn chạy, về trạm, hòm biển tên trống). Sơ đồ mặt bằng Ember. Ember cắt mái isometric lúc hỏng |
| `trang-bi/` | K16 | 6 trang bị MVP (D-C1-15): Plasma Tether, Stasis Gun, Plasma Rifle, Mining Drill, Thermal Cutter, Salvage Cutter. Thêm Bộ kích nguồn nếu GDD còn giữ. Kèm bản tô đen, cỡ icon 96 px và cỡ trên tay |
| `driftlife/` | K09, K14 | Tờ bộ 4 Driftlife. Tờ dáng báo đòn. Tờ Scrapmaw 2 pha với 3 neo và lõi yếu trong thân |

Người dùng duyệt đợt 1 ngày 2026-12-24, các điểm chốt ở `production/DECISIONS.md`.

## Đợt 2, vẫn bốn phiên đó

Người dùng: "đẩy xong thì mở luôn đợt 2 nhé".

| Thư mục | Mã | Phiên | Tờ phải có |
|---|---|---|---|
| `ember-canh/` | SF2, SF3 | Trạm | Hai cảnh Ember 1920x1080 cùng góc máy, cùng khung, cùng chỗ đứng: lúc hỏng và sau khi sửa. Khớp `tram/03` và `tram/04-cat-mai-v2.png`. Nhân vật mặc đồ trong trạm, Việt cao 140 px |
| `vanh-dai/` | SF1, K20 | Driftlife | Cảnh Vành đai ngoài 1920x1080, Việt và Niamh đang bay, Việt cao 108 px. Nền map tách lớp xa, giữa, lớp chơi, tiền cảnh, kèm bộ mảnh vỡ rời và một ảnh ghép thử |
| `cinder-trong/` | K13 | Nhân vật | Bên trong Station Cinder: C1 lối vào, C3 khoang ngủ đông, C6 khoang máy. Khớp dáng vỏ ở `tram/01-dang-vo-v1.png` và `map.md` 2.10.1 |
| `icon-vat-pham/` | K19, K04 | Trang bị | Quy tắc icon, 12 icon mẫu, 4 ký hiệu độ hiếm. Vật kể chuyện STY-101, STY-102, STY-111, STY-601, dấu chung của vật manh mối, Recall Beacon |

Người dùng duyệt đợt 2 ngày 2026-12-24.

Việc còn lại: trang web tổng hợp, Scrapmaw đóng vỏ ngực và lao húc, dáng bước của Niamh, vẽ lại phòng Cảng chữ U và buồng ngủ đông nằm, đổi nhân vật cũ trong UI và poster.

## Cách làm

1. Đọc file này, `style-chung.md`, đúng mục GDD của phần mình, xem tờ cũ tương ứng. Không đọc cả kho.
2. Tận dụng hình đã có trong style mới nếu vẫn đúng GDD, không vẽ lại cho có.
3. Mỗi tờ tối đa 4 lượt sinh ảnh. Còn lỗi thì ghi ra. Mỗi phiên một lượt một lúc, chạy nền. Hết quota thì dừng và báo.
4. Chữ, nhãn, số đặt bằng code. Tờ trình 1920x1080, chữ tiếng Việt có dấu, ghi "Ảnh AI, concept, chưa duyệt".
5. Chỉ ghi vào thư mục của mình. Không commit, push, deploy, đổi nhánh, sửa GDD, xóa file người khác, mở thêm phiên hay subagent.
6. Xong: tự soi từng tờ, viết `ghi-chu.md` ngắn (bản trình, prompt, lỗi còn lại, chỗ GDD còn PROPOSED), rồi báo điều hành. Điều hành là nơi trình người dùng duyệt.
7. Repo chỉ nhận tờ trình đã duyệt, `ghi-chu.md`, script và ảnh nguồn mà tờ đó cần để dựng lại. Bản thử, bản hỏng, log để trên máy.
