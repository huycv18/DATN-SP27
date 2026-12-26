# Dev 1: âm thanh và nhạc

Số đọc từ mã đang chạy. Mã web ở `projects/game-moi/greybox-web/`. File tiếng và bảng ở `05_AmThanh/` (dựng bằng `tools/am-thanh/xuat-unity.mjs`), README trong đó ghi cách trộn và bảng lớp nhạc. Âm thanh không nằm trong mô phỏng: bộ phát chạy mỗi khung vẽ, chỉ đọc trạng thái, không đổi gì của game.

## SFX và âm nền

**Làm gì:** mỗi việc người chơi làm và mỗi mối nguy có một tiếng, mỗi nơi có một nền. Tiếng báo nguy tách hẳn khỏi tiếng khác.

| Mục | Nội dung |
|---|---|
| Luật | tab AUDIO ASSETS LIST, `briefs/dot41-am-thanh.md`. PROPOSED |
| Mã web | `src/am-thanh/index.mjs` (nghe sự kiện, đọc ctx), `may.mjs` (bộ phát), `bang.mjs` (mức, nhóm, ưu tiên) |
| Số | `05_AmThanh/bang-am.csv`, `README.md` mục 1 |
| Unity đang có | chưa có |
| Phải làm | AudioMixer 4 nhóm, pool 24 tiếng có ưu tiên, bộ chặn tiếng dồn, hạ khi có người nói, thanh âm lượng trong Cài đặt. Thêm dần âm còn thiếu trong `am-con-thieu.csv` |
| Co-op | tiếng tự tính ở mỗi máy từ trạng thái đã đồng bộ, không gửi lệnh phát tiếng qua mạng. Chỉ tiếng của mình (bước, Oxy, thở, bộ đẩy) và tiếng gần mình. Âm chỉ có trong co-op chưa làm |
| Phép kiểm chép sang được | `test/am-thanh.test.mjs`: "tối đa 24 tiếng", "tiếng dồn" (2 ca), "biến thể", "âm lặp", "âm lượng", "mỗi sự kiện ra đúng tiếng", "nhặt", "bíp Oxy", "phanh", "tàu cập bến", "Driftlife và Scrapmaw", "cảng", "trạm" |
| Web khác GDD | tab AUDIO ASSETS LIST có nhiều âm MVP chưa làm. `SFX_Enemy_Hit`, `SFX_Step` có file mà chưa có trong tab. Theo web cho hai âm này |

**Công thức:** mức cuối = muc x mức thêm theo điều kiện x (thanh nhóm)² x (thanh Tổng)² x 2,37.

**Thứ tự trong một khung (`cap`):** 1. mức âm lượng. 2. nhạc. 3. giọng trong màn thoại. 4. cảng (giọng ngắn). 5. bước chân. 6. Fabricator và tàu. 7. sửa khoang, về trạm. 8. âm lặp (bộ đẩy, Tether, thở, nền, lõi). 9. Driftlife, bíp Oxy, phanh, nhặt (chỉ khi đang bay). 10. tàu cập bến. Tiếng theo sự kiện phát ngay khi sự kiện tới, chỉ khi đang bay (trừ sự kiện của trạm và cảng).

**Ca biên:** đồ mang sẵn lúc ra cửa không tính là nhặt. Bắt được con vật làm nặng Cargo không tính là nhặt. Cả đàn cùng thấy thì mỗi loài cách nhau 0,8 s. Nạp bản lưu khác không kêu sửa khoang. Tạm dừng thì âm lặp của chuyến tắt. Cú bấm đầu lúc âm chưa sẵn sàng (chỉ cần ở web).

## Giọng nói

**Làm gì:** 18 câu trong màn thoại đọc khi chữ hiện, 20 câu ngắn chen vào theo tình huống.

| Mục | Nội dung |
|---|---|
| Luật | `briefs/dot45-giong-vao-game.md`, kịch bản `ban-giao/long-tieng/kich-ban-thu.md`. Giọng Ngọc Huyền Lead chốt, câu ngắn PROPOSED |
| Mã web | `src/am-thanh/giong.mjs`, `index.mjs` (`cauDangHien`, `capCang`), mã câu trong `src/data/thoai.mjs` |
| Số | `bang-am.csv` (nhóm `giong`) |
| Unity đang có | chưa có |
| Phải làm | trình đọc một câu một lúc, hàng câu của màn thoại, câu ngắn theo nhóm, thanh Giọng nói |
| Co-op | câu trong màn thoại đọc ở máy đang hiện màn đó. Câu ngắn theo tình huống của chính mình |
| Phép kiểm chép sang được | `test/am-thanh.test.mjs`: "gói giọng", "giọng" (4 ca) |
| Web khác GDD | chưa thấy |

**Ca biên:** bấm qua câu thì im ngay, kể cả đang giải nén. Câu trong cảnh đi trước câu ngắn. Cùng nhóm cách 20 s. Câu "Oxy sắp cạn" cắt được câu ngắn khác. Tikko giục khi tàu Tikko còn một nửa kiên nhẫn, Linh nhắc khi tàu khác còn một phần tư, mỗi tàu một lần. Thanh Giọng nói về 0 thì không đọc và không hạ tiếng khác.

## Nhạc nền

**Làm gì:** nghe nhạc biết đang ở đâu, trạm sống lại tới đâu, nhà ở hướng nào. Có khoảng lặng, không phát đi phát lại một bài.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/am-nhac.md`. Hai bài gốc LOCKED, còn lại PROPOSED |
| Mã web | `src/am-thanh/nhac.mjs` (chọn lớp, khoảng lặng, câu nhấn), `nhac-may.mjs` (tự chơi từ nốt), `nhac-a.mjs` (nốt), `tools/am-thanh/nhac.py` (dựng nhạc) |
| Số | `05_AmThanh/README.md` mục 2, `nhac.mjs` bảng `SO` |
| Unity đang có | chưa có |
| Phải làm | phát các lớp WAV cùng đồng hồ, máy trạng thái lớp và khoảng lặng, câu nhấn đúng phách. Không cần chuyển phần tự chơi từ nốt |
| Co-op | mỗi máy tự tính theo nhân vật của mình (khu, Oxy, khoảng cách cửa, bị đuổi). Khoang đã sửa lấy từ bản lưu của host |
| Phép kiểm chép sang được | `test/nhac-nen.test.mjs`: cả 7 ca trừ ca cuối (riêng cho web) |
| Web khác GDD | xem bảng dưới |

| Số | Giá trị |
|---|---|
| Mức bài trạm, bài ngoài | 0,6 và 0,35 |
| Lặng sau cửa khí | 5 tới 8 s |
| Nghỉ chủ đề, lặng hẳn, nghỉ trạm | 40 tới 90 s, 20 tới 40 s, 15 tới 30 s |
| Đổi khu mới đổi lớp | sau 3 s |
| Nhạc trở lại khi về gần, lớp Nhà rõ hết | 60 u, 10 u |
| Tầm và thời gian giữ lớp Nguy hiểm | 12 u, 8 s |

**Công thức:** mức lớp Nhà = clamp((60 - d) / 50, 0, 1) mũ 1,5, d là u tới cửa Ember.

**Thứ tự trong một khung:** 1. thanh Nhạc bằng 0 thì dừng và giải phóng. 2. chọn bài (trạm, ngoài, không). 3. đổi bài thì tắt bài cũ, đặt giờ vào bài mới. 4. lọc và âm lượng chung (tạm dừng, thoại, Oxy thấp). 5. câu nhấn. 6. trạm: lớp theo khoang, hết vòng thì nghỉ. 7. ngoài: pha chủ đề, nghỉ, lặng, rồi mức từng lớp.

**Ca biên:** đứng ranh hai khu không nhấp nháy lớp. Đang nguy hiểm không vào đoạn lặng. Hai câu nhấn cùng lúc chỉ phát câu ưu tiên cao. Qua cửa khí có một đoạn không thuộc bài nào, vẫn phải lặng đủ rồi mới vào bài ngoài.

| Web khác GDD (`am-nhac.md`) | Theo bên nào |
|---|---|
| Lớp Đêm (chuông hạ quãng tám) chưa làm | GDD, làm sau |
| Nhạc trở lại khi thấy cửa Cinder chưa làm (mới có đổi khu và về gần nhà) | GDD |
| Ngoài về trạm: GDD nói lớp Nhà nối thẳng thành nhạc trạm, web tắt bài ngoài trong 2 s rồi phát bài trạm từ đầu | GDD nếu làm được gọn, chưa gấp |
| Sửa xong khoang: GDD nói nhạc cụ tự giới thiệu rồi vào dàn, web cho vào dàn cùng lúc câu giới thiệu | GDD |
| Bài Menu, Cinder, Scrapmaw, Cảng chưa có | chờ Lead mở chặng 3 |
