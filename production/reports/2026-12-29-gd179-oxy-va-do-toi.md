# GD-179: càng xa trạm càng khắc nghiệt, số đo và một đề xuất

Slug `game-moi`. gd-world gộp, gd-economy đo cả chương. 2026-12-29. Mọi số PROPOSED. Chưa sửa GDD, config hay mã game.

## Đề xuất

Một biến là quãng cách thẳng tới cửa khí, kéo cả Oxy, độ tối và cảm giác áp lực.

| Quãng cách (u) | Tới 80 | 240 | 480 |
|---|---|---|---|
| Hệ số nhân hao Oxy nền | 1 | 1,1 | 1,25 |

1. Giữa các mốc nối thẳng, không nhảy bậc. Áp cả đi và về. Trong Station Cinder luôn là 1.
2. **Bình Oxy to thêm 30:** 330 thành 360, 450 thành 480. Giá giữ nguyên.
3. **Độ tối:** không làm khu Xa tối thêm. Làm khu Giữa sáng lên để tối dốc đều, và đêm gần trạm tối hơn. Số ở mục 4.
4. **Dấu báo hao nhanh trên thanh Oxy là bắt buộc**, bật cùng lúc với luật. Lần đầu vượt 80 u hiện một dòng: "Càng xa trạm, Oxy hao càng nhanh."
5. **Vỏ bộ đồ** bớt một nửa phần hao thêm, giá giữ nguyên. Là món mua sau bình cho người hay đi xa.

## 1. Bay được tới đâu rồi về kịp

Bay thẳng, không làm gì, về còn 60 Oxy. Ô xa nhất của map cách cửa khí 475 u.

| Bình | Người chơi | Hiện tại, không gặp Beacon | Mức Nhẹ | Mức Nhẹ, bình thêm 30 |
|---|---|---|---|---|
| Ban đầu | Mới | 340 u, 7% ô khu Xa | 329 u, 2% | 368 u, 17% |
| Ban đầu | Trung bình | 405 u, 43% | 368 u, 26% | 405 u, 47% |
| Ban đầu | Giỏi | 465 u, 84% | 437 u, 62% | 465 u, 86% |
| Nâng cấp | Mới | 474 u, 97% | 437 u, 74% | 470 u, 93% |
| Nâng cấp | Trung bình | 475 u, 100% | 475 u, 100% | 475 u, 100% |

Biết chỗ Beacon thì gần như tới được hết: người mới 97% ô khu Xa hiện nay, 95% ở phương án đề xuất.

## 2. Từng chuyến

600 chuyến mỗi ô ở cột Hiện tại và Đề xuất, 400 ở cột Vừa và Mạnh (giữ bình cũ). Mỗi ô ghi phần trăm thua, rồi Tally trung bình một chuyến.

| Hồ sơ, bình ban đầu | Hiện tại | Đề xuất | Vừa | Mạnh |
|---|---|---|---|---|
| Mới, bay gần | 0%, 587 | 0%, 644 | 0%, 574 | 0%, 570 |
| Mới, nhắm xa | 0,2%, 425 | 0,3%, 436 | 0%, 420 | 0,2%, 418 |
| Trung bình, bay gần | 0%, 703 | 0%, 742 | 0%, 691 | 0%, 686 |
| Trung bình, nhắm xa | 0,5%, 502 | 0,3%, 535 | 0,2%, 490 | 0%, 484 |
| Giỏi, nhắm xa | 3,8%, 754 | 4,3%, 776 | 5,8%, 597 | 4,5%, 553 |
| Tham, bay gần | 6,3%, 717 | 7,8%, 731 | 7,5%, 698 | 6,5%, 699 |
| Tham, nhắm xa | 45%, 387 | 44%, 407 | 37%, 362 | 40%, 338 |

Phút mỗi chuyến ở đề xuất: mới bay gần 4,6 (hiện 4,1), trung bình bay gần 4,6 (4,3), trung bình nhắm xa 4,3 (4,1). Kg mang về: 24,9 (22,8), 27,9 (26,6), 16,6 (15,7).

**Vì sao phải kèm bình to hơn.** Người trung bình đã mua Oxy: nhắm xa 811 Tally một chuyến, bay gần 774. Chỉ tăng hao thì nhắm xa còn 738, tức đi sâu lời ít hơn ở gần. Thêm 30 thì về lại 810.

## 3. Cả chương 1 (gd-economy, 400 lượt mỗi dòng, bay gần)

| Phút, P50 | Hiện tại | Đề xuất |
|---|---|---|
| Trung bình, chỉ mua van | 94 | 94 |
| Trung bình, mua Oxy | 114, 17% lượt vượt 120 | 116, 29% lượt vượt 120 |
| Mới, chỉ mua van | 128 | 126 |
| Trung bình, mua Vỏ bớt một nửa | Chưa đo | 106, 12% lượt vượt 120 |
| Trung bình, mua Oxy và Vỏ | Chưa đo | 123, 65% lượt vượt 120 |

- Bay gần thì không lượt nào kẹt. Chuyến nào cũng nhắm xa thì 1 trong 400 lượt người mới không gom đủ đồ sau 15 chuyến.
- Sim không thấy việc bắt buộc nào ở khu Xa.
- **Chưa giải được: Oxy vẫn không giúp về đích sớm hơn**, vẫn dài thêm khoảng 20 phút.
- **Vỏ và Oxy không phải hai lựa chọn ngang nhau ở chương 1.** Bình hoàn vốn sau 3 đến 4 chuyến nhắm xa, Vỏ cần 12 đến 19 chuyến, cả chương chỉ có 11 đến 13. Bớt một phần ba hay một nửa không đổi thời lượng. Chọn một nửa vì dễ thấy hơn.

## 4. Độ tối

Đo độ sáng trung bình của khung hình thật trong game, thang 0 đến 255, ba chỗ mỗi quãng, chất lượng hình mức vừa.

| Quãng cách (u) | 38 | 95 | 155 | 230 | 320 | 400 | 460 |
|---|---|---|---|---|---|---|---|
| Ngày, hiện tại | 41 | 42 | 30 | 23 | 22 | 26 | 21 |
| Ngày, đề xuất | 41 | 43 | 34 | 31 | 29 | 31 | 25 |
| Đêm, hiện tại | 28 | 34 | 25 | 19 | 20 | 26 | 19 |
| Đêm, đề xuất | 24 | 31 | 24 | 21 | 22 | 28 | 20 |

- **Hiện tại tối hết ngay ở khu Giữa.** Từ 230 u ra tới cuối map không tối thêm, nên bay sâu mà không thấy khác.
- **Điều kiện "cuối khu Xa ban ngày sáng hơn quanh trạm ban đêm" hiện đang sai:** 21 so với 28. Làm khu Xa tối thêm thì càng sai. Đề xuất đảo lại thành 25 so với 24, tức chỉ vừa đạt. Tính theo điểm ảnh ở giữa thì còn hụt: 21 so với 22.
- Quãng 400 u sáng hơn hai bên vì một chỗ đo có đèn sẵn trong cảnh.

Số đổi trong `config/chuong-1/SpaceMood.csv`, không cần viết thêm mã:

| Dòng | SkyTop, SkyBottom | SceneryDark | DepthDark | Vignette | FogL3 | NightFactor |
|---|---|---|---|---|---|---|
| MOOD-NEAR | Giữ | Giữ | Giữ | Giữ | Giữ | 0,6 thành 0,4 |
| MOOD-MID | #303B88, #20296A | 20 thành 8 | 22 thành 6 | 20 thành 10 | 20 thành 17 | 0,75 thành 0,5 |
| MOOD-FAR | #182250, #0E1538 | 26 thành 18 | 22 thành 13 | 30 thành 26 | Giữ | 0,85 thành 0,6 |

Ảnh so: `2026-12-29-gd179-do-toi.jpg`. Hàng 1 là ngày hiện tại, hàng 2 ngày đề xuất, hàng 3 đêm đề xuất. Cột là 44, 231, 449 u.

Áp lực: tiếng thở và nhạc nền dày lên theo đúng hệ số hao ở trên, không thêm chỉ số mới. Phần này chưa làm mẫu.

## 5. Rủi ro lớn nhất: không hiểu vì sao Oxy tụt

Phần trăm thua khi người chơi vẫn tính đường về như hao đều, bình ban đầu, nhắm xa:

| Hồ sơ | Hiện tại | Đề xuất | Vừa | Mạnh |
|---|---|---|---|---|
| Trung bình | 0,5% | 1% | 0,7% | 2,2% |
| Giỏi | 3,8% | 12% | 24% | 38% |
| Tham | 45% | 57% | 63% | 79% |

Vì vậy chọn mức Nhẹ, và không bật luật khi chưa có dấu báo.

## Đối chiếu tiêu chí

| Tiêu chí | Kết quả |
|---|---|
| Người mới bay gần không thua thêm quá 2 điểm | Đạt, 0% |
| Trung bình mua Oxy trong 90 tới 120 phút | Đạt ở P50, 116. Phần lượt vượt 120 tăng từ 17% lên 29% |
| Một đề xuất | Đạt |

## Chưa đo

Chuyến đêm, co-op, chơi thật. Trận Scrapmaw trong sim cả chương chưa cộng 30 Oxy của bình mới, đo riêng ở mục 6. Độ tối chưa đo ở chất lượng hình cao và trên điện thoại.

## Cần Lead gật

Đổi K1, đang LOCKED ở D-EXP-03 ("Oxy hao đều"), theo năm ý ở mục Đề xuất.

## 6. Trận Scrapmaw khi bình to thêm 30 (đo bổ sung)

800 chuỗi mỗi ô, chỉ Tether cấp 1, không mang bình Oxy nhỏ. Mỗi ô ghi phần thắng ngay lần đầu, rồi số lần đánh ở mức giữa.

| Hồ sơ | Ghé nhặt đồ, 255 Oxy | Thêm 30, 285 | Bay thẳng, 292 Oxy | Thêm 30, 322 |
|---|---|---|---|---|
| Mới | 1%, 5 lần | 6%, 3 lần | 8%, 3 lần | 22%, 2 lần |
| Trung bình | 36%, 2 lần | 60%, 1 lần | 66%, 1 lần | 84%, 1 lần |
| Giỏi | 92%, 1 lần | 97%, 1 lần | 98%, 1 lần | 100%, 1 lần |

- Dễ hơn rõ, không chỉ "một chút" như mục Chưa đo từng ghi. Người mới bớt hai lần thua, và không còn ai chưa thắng sau 8 lần (trước là 12% ở mức 255).
- Người trung bình bay thẳng vượt đích 60 tới 80% thắng lần đầu mà gd-combat đặt cho mốc này.
- Hai con số nền khác nhau: bảng cũ trong `combat-driftlife.md` ghi 77% cho người trung bình ở 292 Oxy, bảng trên ghi 66%. Bảng cũ đo khi lực hãm lúc thả tay còn 36, GD-172 đã hạ xuống 16 nên trận khó lên. So với trước GD-172 thì mức tăng chỉ là từ 77% lên 84 tới 87% (gd-combat chạy lại hai bộ hạt ngẫu nhiên, 2026-12-29).
- Luật hao theo quãng gần như không lấy lại phần Oxy thêm này. Bay thẳng vào phòng tốn 38 Oxy, tức không quá 38 giây và 182 u, ở đó hệ số mới khoảng 1,06, nên cả đoạn chỉ tốn thêm chừng 1 Oxy (tính tay, chưa đo).
