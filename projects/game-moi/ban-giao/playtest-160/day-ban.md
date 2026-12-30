# GD-209: dạy bắn lần đầu (playtest bản 159, điểm 9) - PROPOSED

gd-combat, 2026-12-30. Đọc code bản hiện tại, chưa chơi thử trên máy.

**Kết luận:** khó vì không có gì để nhìn, không phải vì ngắm khó. Thêm phao tập bắn, tay ma, đường ngắm và dấu đích. Không đổi sát thương, tầm hay luật.

## 1. Người chơi điện thoại đang phải làm gì

| Bước | Game đang làm | Vì sao khó đoán |
|---|---|---|
| Biết cần phải là súng | Vòng mờ, không chữ, không hình | Cũng là cần khoan và cắt |
| Kéo quá 16 px để ngắm | Người xoay súng | Không có vạch ngắm (`render/render.mjs` `aimLine` bỏ vạch khi đã có hình dụng cụ). Con trong màn không có dấu (`render/hazard.mjs` `dauDich` chỉ đánh dấu con ngoài khung), chỉ hiện tên |
| Kéo quá 24 px | Bắn ngay một phát | Khoảng ngắm trước chỉ 8 px (khoảng 1,4 mm) |
| Thả ngón | Dừng, đang bám thì tuột | Người quen "kéo rồi thả là bắn" làm ngược |
| Bắn phát nữa | Phải đưa núm về dưới 20 px rồi kéo lại | Giữ nguyên thì không có gì thêm |
| Chạm không kéo | Không gì cả | Thử lần đầu không có phản hồi |
| Trượt hay xa quá 7 u | Dây phóng ra rồi thu | Không nói vì sao |

## 2. Bài dạy

| Mục | Luật |
|---|---|
| Vật tập | Một phao hiệu hỏng trôi đứng yên (chỉ nhấp nhô). Không HP, không va chạm, không gây hại, không bắt, không nhặt. Cần một hình 2D của Art |
| Chỗ đặt | Chuyến đầu, cách cửa khí 16 u theo hướng hai vòng sáng (vòng ở 12 và 19 u, `vongSang`). Ô Tether đang cầm sẵn |
| Bắt đầu | Người vào trong 6 u của phao (tầm Tether 7 u) |
| Tay ma | Đặt vào cần phải, kéo về đúng phía phao tới 40 px, giữ 1 giây, thả. Lặp mỗi 2,5 giây, hướng tính lại theo chỗ đứng. Ngón thật chạm vào thì ẩn, 3 giây không trúng thì hiện lại. Đang cầm đồ khác thì tay ma chạm ô 1 trước |
| Câu | "Kéo cần phải về phía phao" |
| Xong | Một phát trúng phao: phao vỡ, cờ `tut.ban`, không hiện lại. Đã bắn trúng con nào trước đó cũng coi là xong |
| Không làm | Không khóa điều khiển. Bỏ qua thì chuyến sau phao còn đó. Ai đã giao đơn đầu (C1.8) thì không hiện. Co-op: cờ theo từng người |
| Nối tiếp | Giữ để bắt dạy sau, ở con Driftmoth đứng yên (luật 45a) |

Tay ma diễn "kéo, giữ, thả", không diễn "thả là bắn": phát bắn ra lúc kéo qua 24 px.

## 3. Đường ngắm và dấu đích (đang cầm súng và kéo quá 16 px)

| Lúc | Nhìn thấy |
|---|---|
| Bắn trúng được | Vạch liền từ nòng tới đích, bốn ngàm amber ôm đích (dùng `ngam` của `render/bat.mjs`) |
| Không trúng gì | Vạch mờ dài đúng tầm món (Tether 7, Stasis 8, Rifle 11 u), đầu có gạch ngang |
| Có con đúng hướng nhưng ngoài tầm | Vạch mờ, ngàm xám trên con đó, chữ "Xa quá" |
| Bị vật cản chắn | Vạch dừng ở vật cản, dấu X |
| Đang hồi 0,8 giây | Ngàm nhạt rồi sáng lại |
| Hết đạn | Vạch xám, chữ "Hết đạn" |

Chạm cần phải không kéo: hiện vòng tầm và một mũi tên trên núm chỉ về mục tiêu gần nhất, không bắn.

## 4. Đơn giản hơn nữa (chưa làm, chờ thử bản sau)

| Phương án | Được | Mất | Ý kiến |
|---|---|---|---|
| A. Mục 2 và 3, giữ cách bấm | Thấy được mình đang làm gì | Không | **Làm ở bản 160** |
| B. Chạm cần phải = một phát Tether tự nhắm con gần nhất | Chạm thử là thấy súng chạy | Không giữ nên bám rồi tuột ngay ("Thoát"). Bắn xúc tu Scrapmaw không cần ngắm, nên phải tắt trong trận trùm | Làm nếu người thử vẫn không bắn được |
| C. Chạm và giữ = tự nhắm và giữ bám | Một ngón là bắt được | Mất trục độ khó giữ hướng (dung sai 35 tới 50 độ trên điện thoại), chỉ còn tầm và Grace | Không nên |

## 5. PC

Chuột chỉ hướng, chuột trái bắn một phát, giữ để Tether bám, thả là buông, phím 1 tới 4 hay lăn chuột đổi đồ. Cùng phao tập, không có tay ma: câu "Chỉ vào phao, {Chuột trái} để bắn". Hiện PC cũng không có dấu đích: thêm bốn ngàm amber khi trỏ đang trúng được, không cần vạch.

## Chỗ Dev chạm

`gear/index.mjs` (`firstHit` và độ hút nhận phao), `render/render.mjs`, `render/bat.mjs`, `tools/chi-dan.mjs` thêm bước `tut.ban` (đứng trên `tut.t07`), `data/chi-dan.mjs` và `strings.tsv` thêm câu, `ui/cham.mjs` tay ma.
