# Kịch bản camera: khi nào lại gần, khi nào lùi ra (PROPOSED)

Lead 2026-12-29: "Hệ thống camera cần có kịch bản như khi nào thì zoom in khi nào zoom out". Art Lead soạn, chờ GDM và Lead duyệt. Mọi số là PROTOTYPE, chưa thử trong game.

Số là cỡ khung (`Camera.Size`), càng nhỏ càng gần. Chuỗi "5,7 / 3,6" là máy tính / điện thoại.

## Nguyên tắc

1. **Lùi ra khi cần nhìn nhiều thứ:** nguy hiểm, nơi mới, đông tàu.
2. **Lại gần khi chỉ còn một việc quan trọng:** nói chuyện, làm việc tay, khoảnh khắc thắng.
3. **Còn con vật đang tấn công trong 8 u thì không lại gần**, trừ lúc đang kéo Tether như hiện nay.
4. **Không bao giờ đổi khung vì hướng ngắm hay hướng bay.** Bản 140 làm vậy và Lead bị chóng mặt.

## Đang có trong game

| Lúc | Cỡ khung |
|---|---|
| Bay, Cinder | 5,7 / 3,6 |
| Cầm Stasis Gun hoặc Plasma Rifle | 5,7 / 4,2 |
| Trong trạm | 5,7 / 4,2 |
| Giờ bán | 6,5 / 5,4 |
| Trận Scrapmaw phase 1 | 6 / 4,6 |
| Trận Scrapmaw phase 2 | 6 / 5,4 |
| Kéo Tether | lại gần dần, tối đa 14% |

Ngoài các lúc này camera đứng yên một cỡ, nên cảnh yên, cảnh nguy hiểm và cảnh thắng trông như nhau.

## Đề xuất thêm

| Ưu tiên | Lúc | Đổi | Cỡ khung | Vào / ra (giây) |
|---|---|---|---|---|
| 1 | Hạ Scrapmaw | Lại gần, giữ 1,5 giây | 4,6 / 3,8 | 0,5 / 1,2 |
| 1 | Scrapmaw mở ngực lộ lõi | Lại gần | 5,4 / 4,8 | 0,5 / 0,5 |
| 1 | Scrapmaw rời tổ sang phase 2 | Lùi ra | 6,4 / 5,4 | 1,5 / theo trận |
| 2 | Nói chuyện với Ingrid, Linh, khách đặc biệt | Lại gần, hai người vào giữa | 4,6 / 3,4 | 0,6 / 0,6 |
| 2 | Lần đầu thấy một khu, Station Cinder, xác tàu lớn | Lùi ra 2 giây, mỗi nơi một lần | 7,5 / 5,4 | 1,0 / 1,2 |
| 3 | Driftlife nguy hiểm báo động trong 8 u | Lùi ra, giữ tới 2 giây sau khi yên | 6,3 / 4,2 | 0,8 / 1,2 |
| 4 | Khoan, cắt, mở hòm giữ quá 0,6 giây | Lại gần nhẹ | 5,2 / 3,3 | 0,6 / 0,3 |
| 5 | Về gần trạm, trong 8 u | Lùi ra để thấy cả trạm | 6,3 / 4,2 | 1,0 / 1,0 |

Bắt được con vật, vớt được người: dùng tiếp nhịp bung của Tether đang có.

**Cố ý không đổi khung:** hết Oxy hay ngạt (người chơi cần thấy đường về), Dash, đổi hướng, mở bảng, giao từng món ở cảng.

## Luật chung

- Mỗi lúc chỉ một tình huống được giữ khung. Số ưu tiên nhỏ thắng. Cùng số thì cái tới sau thắng.
- Vào một khung thì giữ ít nhất 1,5 giây, để không phập phồng khi con vật ra vào ranh 8 u. Riêng bị trúng đòn lúc đang lại gần thì bung ra ngay.
- Đổi cỡ theo đường cong êm hai đầu, không tuyến tính. Tối đa 1,5 cỡ mỗi giây trên máy tính, 1 trên điện thoại. Riêng nhịp bung khi trúng đòn được nhanh hơn.
- Người chơi luôn ở giữa như hiện nay. Chỉ nói chuyện và cảnh boss mới được dời tâm. Trên điện thoại giữ giới hạn trôi 90 px mỗi giây.
- Bật Giảm chuyển động: bỏ hết bảng đề xuất, giữ bảng đang có.
- Tốc độ, tầm bắn, tầm nhìn của Driftlife không đổi theo khung.

## Làm trước

Đợt đầu bốn dòng, thấy khác nhất và ít rủi ro: nói chuyện, lần đầu thấy nơi mới, hạ Scrapmaw, lộ lõi. Hai dòng Driftlife báo động và khoan cắt xảy ra liên tục nên dễ gây chóng mặt, làm đợt hai sau khi Lead chơi đợt đầu. Dòng về gần trạm để cuối.

## Đạt khi

- Xem clip không tiếng, người lạ nói được lúc nào nguy hiểm, lúc nào yên, lúc nào thắng.
- Phép đo lắc GD-160 vẫn dưới 45 px ở 962 x 325.
- Chơi 10 phút trên điện thoại, Lead không chóng mặt.
- Không lần nào bị trúng đòn từ con vật nằm ngoài khung vì camera đang lại gần.
