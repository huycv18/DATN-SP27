# Đợt 46: sinh vật sống ở các lớp sâu (GD-132, 2026-12-26)

Lead: "Thêm các sinh vật hoạt động ở các tầng Layer bên dưới để tạo chiều sâu và sinh động thì sao?" GDD đã có luật ở `gdd/he-thong/do-sau-thi-giac.md` dòng 68, 111, 112, 138, code chưa làm. Vào bản 118. Chỉ là hình: không va chạm, không bắn được, không bắt được, không rơi gì.

| Lớp | Có gì | Nhịp |
|---|---|---|
| L2, ngay dưới sàn chơi | Đàn Driftmoth 5 tới 9 con bay ngang, con trước con sau, đổi hướng nhẹ như đàn cá | Một đàn mỗi 8 tới 15 giây, tối đa 2 đàn cùng lúc |
| L3, sâu hơn | Skitter Ray đi lẻ hoặc 2 tới 3 con, to hơn, chậm hơn, mờ hơn | Mỗi 15 tới 25 giây |
| L3 gần cửa Cinder | Bóng Scrapmaw lướt qua chậm, báo trước con canh lõi | Một lần mỗi chuyến, chỉ khi chưa hạ Scrapmaw |
| L0, trước mặt | Bóng lướt qua mép màn | Cách nhau ít nhất 20 giây |

Đàn L2 tản ra rồi tụ lại khi người chơi Dash hoặc bắn ở ngay phía trên. Ban đêm thân có ánh rất nhẹ. Khu Gần thưa, khu Xa dày hơn.

Để không bị nhầm với con thật:
- Tối và nhòe hơn, không viền, không mắt sáng, không nhãn, không dùng màu báo tương tác.
- Cách con thật hoặc vùng báo đòn dưới 4 u trên màn thì mờ hẳn.
- Lúc đang kéo Tether hoặc đang bị tấn công thì không sinh đàn mới.

Hạn mức: dùng lại hình Driftlife đang có, thu nhỏ và tô sẵn một lần. Tối đa 24 con trên màn, thêm không quá 0,6 ms mỗi khung và 6 MB. Mức Nhẹ máy còn một phần ba. Bật Giảm chuyển động thì một nửa và không tản đàn. Chuyển động tính theo thời gian vẽ, không đụng mô phỏng và seed.

Xong khi: có phép kiểm cho hạn mức số con và luật mờ gần con thật, 20 seed cho kết quả mô phỏng y hệt khi bật và tắt, và 4 ảnh chụp ngày, đêm ở khu Gần và khu Xa. Con thật nhận ra được trong nửa giây.
