# K14 Scrapmaw (BS-1): tín hiệu báo đòn và hai cách kết

Luật hình: `../luat-style-sinh-vat.md`, bản duyệt `scrapmaw-v4-1.png`. Nguồn luật chơi: `combat-driftlife.md` mục 2.6 (luật 36, 37, 39) và 3.7 (dòng BS-1).

| File | Là gì |
|---|---|
| `scrapmaw-v4-1.png` | Bản thiết kế duyệt (2 pha, so cỡ Việt) |
| `scrapmaw-bao-don-v2-1.png` | **Bản dùng.** Tờ tín hiệu báo đòn: 6 ô. Pha 1: quét xúc tu, phun Sting Krill, Choáng khi Neo đứt. Pha 2: lao húc, lõi phóng điện vòng, Choáng khi dính phóng điện. Mỗi đòn có khung báo trước và khung ra đòn, silhouette đen nhỏ |
| `scrapmaw-bao-don-v1-1.png` | Bản đầu. Ô lõi phóng điện vẽ nhầm boss cuộn quanh lõi như pha 1, Sting Krill vẽ không đúng thiết kế |
| `scrapmaw-ket-v1-1.png` | Hai cách kết cạnh nhau: bị hạ, bị xua đi |
| `prompt-*.txt` | Prompt đã dùng |

## Tờ báo đòn: quy ước tín hiệu

| Đòn | Số GDD | Báo trước | Dấu trên sàn |
|---|---|---|---|
| Quét xúc tu (pha 1) | Nón 120 độ, tầm 4 u, 8 Oxy, báo trước 0,8 s | Xúc tu kéo ra sau, thân và xúc tu sáng hổ phách | Nón hổ phách nhạt rồi đậm khi ra đòn |
| Phun Sting Krill (pha 1) | 2 con, hồi chiêu 20 s, tối đa 3 con sống | Họng phồng, sáng hổ phách. GDD chưa có báo trước cho đòn này (brief G10), đây là đề xuất | Không |
| Lao húc (pha 2) | Thẳng 5 u, 10 u/s, 10 Oxy, báo trước 1,0 s | Thân hạ thấp cuộn lò xo, đầu và nửa thân trước sáng hổ phách | Dải hổ phách dài 5 u |
| Lõi phóng điện vòng (pha 2) | Bán kính 4 u, mỗi 10 s, 8 Oxy, báo trước 1,3 s | Lõi sáng dần 3 nấc từ hổ phách tới vàng trắng. Boss không ở quanh lõi, chỉ còn Dây nối trải ra | Vòng đỏ bán kính 4 u (bằng 4 lần chiều cao Việt) rồi đỏ đặc kèm tia điện |
| Choáng | Pha 1: 4 s khi Neo đứt. Pha 2: 6 s khi dính phóng điện | Vòng xanh dương trên sàn, 3 sao quay. Pha 1 thêm Neo đứt rủ xuống có tia lửa | Vòng xanh |

Hổ phách cho đòn thường, đỏ cho đòn vùng lớn, theo `combat-driftlife.md` mục 7.

## Hai cách kết

| Kết | Hình | Giữ cho cân |
|---|---|---|
| Bị hạ | Nằm bất động, cuộn quanh chân lõi, gai rủ, họng hé, mọi đốm và gân phát quang tắt (đĩa tối). Hạch thủ lĩnh (cầu vàng trong lồng nhỏ) và vài mảnh mô rơi trên sàn | Lặng, nặng |
| Bị xua đi | Dây nối đã cắt, 2 đoạn nằm cạnh lõi, có tia lửa ở chỗ cắt, một đoạn còn vòng khớp. Scrapmaw còn sống, đang trườn đầu trước qua lỗ vách đông, gai dựng, đốm và gân vẫn sáng. Một lọ mẫu (Mẫu boss) cạnh lõi | Khung, ánh sáng, độ hoàn thiện giống hệt bên hạ. Con vật đi dáng đường hoàng, không thương tích, không teo. Đây là lần đầu game cho thấy không cần giết |

Việt cùng chỗ đứng ở hai bên để so cỡ (boss khoảng 4 đến 5 lần chiều cao Việt).

## Lỗi còn lại và chỗ khác GDD

| # | Điều | Mức |
|---|---|---|
| 1 | Tờ báo đòn có tiêu đề lớn, nền xám cho tên ô và câu mô tả tiếng Anh ngắn do model thêm. Dùng để đọc, không phải asset | Nhẹ |
| 2 | Silhouette đen dưới ô lõi phóng điện vẫn là khối cuộn của pha 1, không khớp khung đã sửa (chỉ lõi) | Nhẹ |
| 3 | Việt trong tờ kết không đội mũ kính rõ như yêu cầu, chỉ có ba lô và bộ đồ. Trong tờ báo đòn ô lõi có mũ | Nhẹ, đúng kiểu vì phòng có không khí cần kiểm GDD |
| 4 | Lỗ vách đông trong tờ kết vừa là lối boss bỏ đi vừa là "vách C6 sang C7" đóng tới khi boss kết. Bên hạ lỗ vẫn là lỗ tròn mở, GDD chỉ nói vách mở sau khi kết, chưa nói hình. Chưa chốt hình vách | Hỏi gd-world |
| 5 | Phun Sting Krill chưa có báo trước trong GDD (brief G10), hình là đề xuất | Chờ GDD |
| 6 | Kết xua đi: GDD nói "boss bỏ đi", không nói qua đường nào. Lỗ vách là ý tưởng của yêu cầu, không phải GDD | Ghi rõ |

Số lần gen: 3 (scrapmaw-bao-don-v1, v2, scrapmaw-ket-v1) trên trần 4.
