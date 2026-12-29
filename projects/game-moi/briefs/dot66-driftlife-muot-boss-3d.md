# Đợt 66: Driftlife hết giật, mẫu Scrapmaw 3D (GD-162, GD-163)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead chơi bản 143:
- "Drifflife animation thiếp frame hay sao mà nó giật giật vậy ?"
- "Boss đánh cũng giả quá đi, Assets gắn các thứ trông nó phèn lắm hay là làm Boss ra 3D ?"

## A. GD-162: Driftlife hết giật. Làm trước, ra riêng một bản

### Nguyên nhân (GDM đọc `render/khop.mjs` bản 143 và đo)

1. **Thiếu khung thật.** Hàm `khung()` ghép sẵn tối đa 32 khung một vòng, mục tiêu 24 khung mỗi giây, trong khi vị trí con vật đã nội suy theo nhịp màn 60 tới 120. Thân trôi mượt mà cánh nhảy nấc.

| Con | Dáng | Khung mỗi giây | Nhảy lớn nhất giữa hai khung |
|---|---|---|---|
| Driftmoth | trôi | 24 | 18,2 độ |
| Driftmoth | hoảng | 43 | 10,3 độ |
| Sting Krill | trôi | 24 | 8,3 độ |
| Skitter Ray | trôi | 20 | 1,1 độ |

2. **Khựng ở từng dáng mốc.** `gocKhung` nối hai mốc bằng `(1 - cos)/2`, nên tốc độ về 0 ở mọi mốc. Vòng bốn mốc `LEN, {}, XUONG, {}` thì cánh dừng cả ở giữa cú đập: bốn lần khựng một vòng. Lỗi này áp cho cả Arc Eel và Scrapmaw dù hai con đó đã vẽ mỗi khung.
3. Nghi thêm, chưa đo: đổi dáng co cả con còn 0,85 rồi bung trong 0,1 giây (`songOf`), và lúc chuyển từ ghép thẳng sang khung sẵn.

### Việc

1. Cánh, thân, đuôi đổi mỗi khung màn. Cách nào cũng được (ghép thẳng khi con ở trong màn, hay cách rẻ hơn), miễn không tụt nhịp trên điện thoại.
2. Vòng lặp đi qua mốc giữa không dừng: nối bằng đường cong liền vận tốc, chỉ chậm lại ở hai đầu hành trình. Đòn đánh, lấy đà, trúng đòn vẫn giữ nhịp dừng có chủ ý.
3. Đo rồi sửa mục 3 ở trên nếu đúng là có giật.
4. Không đổi mô phỏng, tốc độ, vùng trúng.

### Xong khi

| Phép kiểm | Ngưỡng |
|---|---|
| Góc bộ phận giữa hai khung màn 60 Hz, dáng trôi | Đổi ở mọi khung khi đang quạt |
| Tốc độ góc ở mốc giữa vòng trôi | Không dưới 50% tốc độ lớn nhất của cú quạt |
| Thời gian vẽ mỗi khung, 962 x 325, tám con trong màn, máy chậm 4 lần | Không quá bản 143 cộng 1 ms |
| Clip bốn loài, bản 143 và bản mới cạnh nhau, cỡ thật và phóng to | GDM soi |

## B. GD-163: mẫu Scrapmaw 3D

GDM đồng ý hướng 3D. "Assets 2D và nhân vật 3D thôi" là luật Lead chốt 2026-12-24, nên **đây là mẫu thử, để sau công tắc, mặc định tắt**. Bản 2D trong game giữ nguyên cho tới khi Lead xem mẫu rồi nói đổi. Chỉ Scrapmaw. Driftlife, tàu, cảnh vẫn 2D.

### Vì sao 2D trông giả

- Tranh chỉ có một góc. Đổi hướng là lật ngang cái đầu, đánh ra sau lưng không có hình.
- Đâm càng và Quật xúc tu là một ống thẳng dán từ giữa bụng ra, không mọc từ vai, không uốn, không có khối. Thân gần như đứng yên lúc đánh.
- Cảnh nghiêng 45 độ, còn hình thì phẳng, nên mảnh ghép không cùng phối cảnh.
- Trụ lõi, thân, xúc tu, tấm neo là bốn hình chồng lên nhau, bóng đổ không ăn nhau.

### Luật giữ nguyên

Bộ đòn, thời gian báo, vùng trúng, độ bền, ba neo rồi lõi: theo `gdd/he-thong/combat-driftlife.md` 2.12. Hình dáng, màu, chi tiết theo tranh Scrapmaw đã duyệt: miệng tròn nhiều vòng răng, vỏ kim loại vá, ống dẫn, lõi pha lê, ba càng, gai lưng.

### Ai làm gì

| Phiên | Việc | Ghi vào |
|---|---|---|
| Art Lead | Bảng góc nhìn từ tranh đã duyệt: trước, nghiêng, sau, trên, cho pha 1 (quấn trụ) và pha 2. Bảng màu sáng tối. Hoa văn da, vỏ, răng để dán lên khối. Không thiết kế lại con vật | `art/C/33-scrapmaw-3d/` |
| gd-combat | Bảng động tác 3D cho từng đòn, thay phần hình 2D ở `dot57-dong-tac-scrapmaw.md`: lực đi từ đâu tới đâu, khớp nào động, giây nào, chỗ nào chạm sàn. Đầu càng và xúc tu phải khớp vùng trúng | `briefs/dot66-dong-tac-3d.md` |
| Tech Lead | Giao một Dev đã làm GD-150 dựng. Dùng lại đường vẽ model của `src/nhan-vat/` (xương, da bám, nét mực, bóng, vẽ ra canvas trong suốt rồi xếp lớp). Không thêm thư viện, không tải gì | `src/` |

### Mẫu gồm gì (chỉ pha 1, chưa làm pha 2)

1. Thân quấn quanh trụ, đầu và cổ quay theo người chơi đủ 360 độ, thở, vòng răng co bóp.
2. Ba xúc tu mọc từ thân tới ba tấm neo, có độ võng, rung, uốn, đứt thì quất.
3. Hai đòn: Đâm càng và Quật xúc tu. Lấy đà bằng cả thân, đánh có sức nặng, chạm sàn thì khựng hình rất ngắn, bụi, trụ và xúc tu rung, rồi rút về. Không rung màn (GDM 2026-12-29): Lead từng chóng mặt vì camera lắc ở bản 140.
4. Trúng đạn: chỗ trúng lõm và giật, đầu ngoảnh.
5. Trụ lõi và tấm neo phải khớp với model, không còn cảm giác dán chồng. Thứ tự che với người chơi đúng ở mọi phía.

### Cửa duyệt

1. Tech Lead gửi GDM ảnh khối thô (chưa hoa văn) ở đúng góc và cỡ trong game, cạnh Việt và cạnh bản 2D. GDM gật mới làm tiếp.
2. Clip hai đòn, đặt cạnh bản 2D, cỡ máy tính và cỡ điện thoại. GDM soi từng khung rồi gửi Lead.
3. Lead nói đổi thì mới làm pha 2, chết, chuyển pha, và bản GLB cho Unity.

Đo kèm: thời gian vẽ mỗi khung lúc có Scrapmaw 3D và Việt trên khung 962 x 325, dung lượng thêm, số tam giác. Máy không có WebGL thì dùng bản 2D cũ.

## Thứ tự máy

Tối đa hai Dev cùng lúc: một người GD-162, một người GD-163. Cả nhóm chung một Edge. GD-162 xong thì ra bản 144 riêng, không chờ boss.
