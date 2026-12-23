# Đợt 22: map và bối cảnh theo style nhân vật (GD-108)

GDM, 2026-12-23. Người nhận: Art Lead. Lời Lead: "Chốt được style của nhân vật rồi, giờ chúng ta sẽ dựa vào style này để bắt đầu làm map, bối cảnh".
File này nói map phải cho người chơi thấy gì và làm theo thứ tự nào. Cách vẽ thuộc phòng Art.

## Mục tiêu
Nhìn một khung hình trong game thấy cặp Việt, Niamh và bãi vỡ do cùng một người vẽ, mà người vẫn nổi trước cảnh.

## Đọc trước
- Style chuẩn: `art/C/05-nhan-vat/art-35/cap-manga.png`, `art/projects/the-novent/luat-di-net.md`, `huong-style-moi.md` mục "Vật thể cấu trúc trong game".
- Món phải vẽ: `projects/game-moi/ban-giao/art/object-nen-va-map.md`, vừa bớt 4 món và 7 hình. Lớp xa gần: `projects/game-moi/gdd/he-thong/do-sau-thi-giac.md`.

## Bước 1: khung chuẩn, làm sau mẫu đồ EVA (ART-38)
Sửa tiếp khung thử ART-34 thành một khung 1920 x 1080 đúng góc và cỡ trong game. Lead chưa duyệt khung cũ. Khung cũ vẽ trước khi nét manga được chốt, GDM thấy:

| Chỗ | Đang có | Cần |
|---|---|---|
| Nét | Mảnh, đều, thẳng như bản vẽ kỹ thuật | Cùng loại mực với nhân vật nhưng nhẹ hơn. Đồ cứng theo luật 7 và 8 của luật nét |
| Dáng xác tàu | Hộp vuông nguyên cạnh, giống tòa nhà | Mảng lớn liền, có một chỗ gãy rõ (ENV-04), nhìn ra vỏ tàu |
| Đáy và mặt phải khối | Chìm gần vào nền | Vẫn trầm, nhưng nhìn một lần biết khối chặn tới đâu |
| Bối cảnh | Một khối, một tảng đá, nền trống | Thêm vành tàu mẹ ENV-08, mảnh lớp sâu ENV-09, một vật nhặt ENV-24 |

Giữ như khung cũ: nền trầm, không dùng màu slot của người chơi, người nổi trước cấu trúc.

**Đạt khi:** thu khung về 480 px ngang và chuyển xám, thứ thấy đầu tiên là người, rồi vật nhặt, rồi mới tới cấu trúc. Lead xem và gật.

## Bước 2: sau khi Lead gật khung chuẩn
1. Nhịp 1A còn lại: ENV-01, ENV-07 hình b, ENV-11.
2. Node, container, Beacon, Cache (ENV-21 đến 27).
3. Ember, Mooring, Cinder (ENV-12 đến 20), rồi ba hazard (ENV-28 đến 32).
4. Ảnh bối cảnh từng khu ghép từ chính các asset trên, theo bảy cảnh của ART-29. Không vẽ tranh riêng, để khỏi làm hai lần.
5. Poster ART-30 sau cùng.

## Giới hạn
- Vẽ bằng PhotoCraft, VectorCraft, có file gốc sửa được. Không dùng ảnh gen làm hình giao.
- Mỗi lúc một phiên vẽ.
- Ngoài không gian nhân vật mặc EVA trắng. Lead muốn có đồ EVA trước, nên khung chuẩn dùng mẫu EVA của ART-38.
- Món nào giao xong thì báo Tech Lead gắn vào greybox ngay (GD-109).
