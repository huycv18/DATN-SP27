# Dev 5: lỗi đã gặp ở phần vẽ cảnh và bộ nhớ hình

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn |
|---|---|---|---|
| Khựng 86 tới 116 ms lúc từ Cinder ra ngoài | Lớp lo màn tối không được báo đang ở Cinder, nên lúc ra lại nó tưởng chưa đổi cảnh, bỏ màn tối và vẽ cả cảnh trong một khung | Đổi cảnh đi qua đúng một chỗ, mọi hệ thống nghe cùng một sự kiện. Đo riêng chiều vào và chiều ra | `0f8b3e79` |
| Dựng trước trong lúc tối mà khung sáng đầu vẫn khựng | Card và trình duyệt chỉ thật sự làm khi hình được vẽ lần đầu | Vẽ thử một lần dưới màn tối, làm nóng shader trước. Đo bằng Profiler ở khung sáng đầu, không đo lúc nạp | `0f8b3e79` |
| Lướt vào phòng thì nền đen tới một giây khi máy quá tải | Hình sàn chỉ được ưu tiên lúc giải nén, bước đưa lên card vẫn xếp hàng chung | Ưu tiên phải đi suốt từ đọc file tới lên card. Thử với CPU bị bóp 4 lần | `95d8145c` |
| Hình viền của đá lớn làm khựng 44 ms | Viền dựng bằng cách vẽ chồng 8 lần cả tấm, đúng lúc vật vào màn | Viền bằng shader, hoặc làm sẵn lúc xuất hình | `0f8b3e79`, `1ef27be8` |
| Đọc màu trung bình của một texture mất 36 tới 70 ms | Đọc ngược từ card phải chờ card làm xong hết việc đang có | Không đọc ngược từ card lúc chơi. Tính sẵn lúc import | `0f8b3e79` |
| Card vẽ chậm hẳn sau một thay đổi nhỏ | Một hàm ghép lại cả hình đã cắt mảnh, và bị gọi ở mọi khung | Hàm lấy hình không được làm việc nặng ngầm. Đếm số lần tạo và ghi texture mỗi khung, bình thường phải bằng 0 | `0f8b3e79` |
| Bộ nhớ phình trong Cinder, 188 trên 330 MB là hình chưa hiện | Xin trước đều mọi phía và mọi phòng kế, kể cả sau lưng | Xin trước theo hướng bay và theo cửa nối, có trần cho phần xin trước | Đo ngày 2026-12-26, xem Bước dở |
| Hình bến giữ 140 MB mà chỉ 73 MB có nét | Vách nằm chéo nên không cắt được theo hàng hay cột trống | Sprite Atlas có Tight Packing, hoặc cắt hình trước khi import | `90b75a87` |
| Cắt một hình thành mảnh thì lộ vệt ở mép ghép | Mép mảnh rơi lưng chừng một điểm ảnh, hai mảnh cùng vẽ mờ điểm đó | Trong Unity để Sprite Atlas lo, có padding ít nhất 2 px. Tự cắt thì mỗi mảnh thừa 2 px quanh mép | `90b75a87` |
| Ban đêm ở bến thêm 116 MB | Giữ cả hình gốc lẫn bản đã pha màu đêm | Pha màu bằng shader, đừng tạo bản thứ hai | `c4c9cdd8` |
| Sàn rung nhẹ so với đá khi bay | Lớp này làm tròn vị trí về điểm ảnh, lớp kia thì không | Mọi lớp ở L1 dùng chung một phép làm tròn, hoặc không lớp nào làm tròn | `0f8b3e79` |
| Đèn sáng xuyên vách phòng trước | Lớp đèn cộng sáng vẽ sau cùng, không biết có vách đứng trước | Xóa đèn ở chỗ bị món của phòng khác che | ART-68, `render/canh.mjs` (`chanDen`) |
| Đèn vẫn sáng khi cái vách mang nó đã ẩn | Đèn và vách là hai hình rời | Cho đèn làm con của món mang nó | `2a91e699` |
| Kết luận sai vì số đo | Trang bị ẩn nên game tự dừng. Phiên khác cùng chạy. Game tự hạ chất lượng | Mỗi số đo ghi kèm: mức chất lượng, cỡ màn, có gì khác đang chạy, đo trên bản build nào | `c60297a5` |
| Bộ đếm báo thiếu hình oan | Đếm cả hình xin trước còn nằm ngoài màn | Chỉ đếm hình chạm khung nhìn. Cố ý làm mất một hình để chắc bộ đếm bắt được | Đo ngày 2026-12-26 |

## Bước dở: xin trước theo hướng bay

Bản 130 không có bước này. Mã đã trả về như cũ.

**Định làm gì:** thu khoảng xin trước từ 550 px đều mọi phía xuống hẹp hơn, và nới thêm về phía đang bay theo tốc độ. Sàn trong Cinder có khoảng riêng rộng hơn. Vào Cinder thì thả ngay lớp sâu của bãi ngoài. Thả tờ ghép dùng chung 11 MB khi không cần.

**Đã đo được,** có card, chất lượng Cân bằng, bay ngắn từ bến vào thẳng Cinder rồi qua sáu phòng, một lượt mỗi bản, tính MB canvas cao nhất:

| Bản | Bến, ngày | Bến, đêm | Cinder, ngày | Cinder, đêm |
|---|---|---|---|---|
| Trước khi sửa | 310 | 430 | 406 | 408 |
| Bản 130: thả gốc ban đêm, cắt sát nét | 256 | Chưa đo | 319 | Chưa đo |
| Thêm bước dở, chừa 180 px | 244 | 260 | 269 | 269 |
| Thêm bước dở, chừa 380 px | 248 | Chưa đo | 282 | Chưa đo |

- Bóp CPU 4 lần, bản chừa 180 px: 0 khung thiếu sàn, hai lượt có card và hai lượt không card.
- Bộ nhớ card chưa đo cho bản nào trong bảng.

**Vì sao chưa xong:** bay ngẫu nhiên qua các phòng thì có lượt một nhóm vách và đèn hiện trễ khoảng 4 giây (117 trên 2.646 khung với 180 px, 155 trên 2.612 với 380 px), có lượt lại không thiếu khung nào. Nới khoảng chừa không hết, và năm hình đợi rồi cùng xong một lúc, nên nghi là cả hàng nạp bị nghẽn. Chưa tìm ra nguyên nhân thì hết giờ của bản 130. Bản không có bước dở chạy một lượt 2.904 khung không thiếu hình nào, nhưng một lượt thì chưa đủ để chắc nó không bị.

**Bài học cho Unity:** ý xin trước theo hướng bay là đúng, giảm thêm khoảng 40 MB. Nhưng mỗi yêu cầu nạp cần có giờ bắt đầu và giờ xong trong nhật ký, và cảnh báo khi quá một giây. Không có thì lỗi kẹt kiểu này chỉ thấy bằng mắt, và lúc có lúc không.
