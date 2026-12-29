# Đợt 68: mở đầu chỉn chu, bán chuyến đầu ngay tối ngày 1 (GD-166)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead:

"Làm chỉnh chu hơn phần Onboarding, đẩy Phiên Trade Houre lên sớm hơn ngay thay vì phải sửa xong leo, hoặc vừa tỉnh dậy đi phiên đầu là đủ tài nguyên để sửa leo rồi"

GDM hiểu "leo" là Khoang neo (KH04), và làm cả hai ý: chuyến đầu đủ đồ sửa neo, tối đó bán luôn.

## Vì sao phải đổi (sim `tools/ket-qua/sim-chuong-1.md`, người trung bình)

| Mốc | Hiện tại, phút | Đích, phút |
|---|---|---|
| Sửa xong Khoang neo | 16 | 8 trở xuống, sau đúng một chuyến |
| Giao đơn đầu ở Giờ giao thương | 60, sau 8 chuyến và 4 lần sửa phòng | 14 trở xuống, tối ngày 1 |
| Từ hạ boss tới mua van, chỉ kiếm tiền | 34 (79 tới 113) | Ngắn lại, nhờ có Tally từ ngày 1 |

Nửa sau của game là bán hàng mà một tiếng đầu người chơi không thấy nó. Người bỏ game ở phút 30 sẽ không biết game có phần này.

## Mạch mới

1. **Sáng ngày 1.** Tỉnh dậy, trạm đang xoay. Chuyến đầu ở khu gần, an toàn, có dẫn. Đồ rơi được bảo đảm: nhặt những thứ nằm trên đường dẫn là đủ sửa neo, vừa Cargo 30 kg.
2. **Về trạm, sửa Khoang neo.** Trạm ngừng xoay. Đây là phần thưởng đầu tiên, phải thấy rõ.
3. **Tối ngày 1.** Trạm đứng yên nên có tàu ghé được. Tikko thấy đèn, tới cập một cửa neo. **Giờ giao thương hướng dẫn mở ngay**, chưa cần Linh, chưa cần sửa Cảng. Cảng chạy tạm: một dock sáng, hai dock tối, chỉ Giao hàng, chỉ hàng phế liệu.
4. **Chưa có người dịch.** Tikko nói tiếng Oru, chỉ trỏ bằng hình trong bong bóng. Vui, dễ hiểu, không cần thu thêm giọng. Giao xong thì được Tally đầu tiên, Tikko để lại một hình vẽ nguệch ngoạc không ai hiểu.
5. **Từ ngày 2.** Tối nào cũng bán tạm được một dock, khách ít, hàng rẻ. Ban ngày cứu Ingrid, sửa Xưởng, cứu Linh như cũ.
6. **Linh tỉnh.** Cô đọc được hình vẽ: đó là Scrapmaw. Lúc này khu boss mới mở. Sửa Khoang liên lạc và Cảng xong thì đủ ba dock, có Shop, có bảy hoạt động theo thứ tự dạy cũ.

### Đối chiếu luật đã khóa

| Luật | Sau khi đổi |
|---|---|
| D-C1-01, 02 bán xong đơn hướng dẫn mới có boss | Giữ. Thêm điều kiện Linh đã về, để đúng thứ tự Ingrid, Linh, Scrapmaw của D-C1-05 |
| D-C1-03 van bán ở Shop sau hướng dẫn | Giữ. Shop vẫn cần Khoang liên lạc |
| D-C1-07 Night Expedition sau hướng dẫn | Giữ. Thêm điều kiện Xưởng đã chạy, để không dạy dồn |
| D-C1-16 hai máy cắt sau Ingrid và Xưởng | Giữ. Có Tally sớm cũng không mua được trước Xưởng |
| D-ST-05 người cứu về tỉnh trong ngày, sửa phòng của mình | Giữ |

Thấy luật khóa nào khác bị chạm thì dừng ở chỗ đó và báo GDM.

## GDM chốt sau khi Tech Lead đọc mã (2026-12-29, PROPOSED)

| Chỗ thiếu | Chốt |
|---|---|
| Xong đơn đầu đang mở cùng lúc bốn thứ | Tách ra. Cửa boss D2: xong đơn đầu và Linh đã về. Van: vẫn ở Shop, cần Khoang liên lạc. Night Expedition: xong đơn đầu và Xưởng đã chạy. Bậc bán thường: đủ KH06, KH07. Động cơ giai đoạn 1 không được mở sớm theo |
| Từ Chiều sang Tối ở ngày 1 | Sửa neo tốn cả buổi chiều. Cảnh sửa xong là trời tối, đèn dock sáng, Tikko gọi. Không bắt bay chuyến hai, không bắt ngủ. Chỉ áp cho ngày sửa neo |
| Không còn gì để bán sau khi sửa neo | Tikko mang đủ nguyên liệu cho đơn đầu (đã khóa ở P-GDM-13). Từ tối ngày 2 người chơi tự có hàng |
| Tally kiếm sớm chưa tiêu được | Hết phiên bán tạm, Tikko bán lại bình Oxy mang theo theo giá Shop, mỗi tối vài bình, ngay ở màn báo cáo. Bán hàng, mua Oxy, mai bay xa hơn: người chơi thấy trọn vòng chơi trong ngày 1. Số bình và giá do gd-economy |
| Hình Cảng lúc phòng còn hỏng | Dùng tranh đang có, tắt đèn hai dock và khu máy, chỉ sáng một dock. Không vẽ tranh mới |
| Ba chuỗi mục tiêu tách rời trong mã | Gộp về một nguồn trong đợt này |
| Bản lưu cũ | Không thêm mốc bắt buộc, điều kiện suy từ phòng và mốc đã có, theo bảng của Tech Lead: đã bán thì giữ nguyên, đã sửa neo thì tối kế tiếp Tikko ghé, Linh đã về mà chưa bán thì dùng cảnh cũ |

## Chỉn chu nghĩa là gì

1. Mỗi lúc chỉ một việc mới, một dòng chữ. Dạy bằng thứ đang làm, không bằng trang đọc.
2. Không có chữ nào hiện khi người chơi đã tự làm được việc đó.
3. Lúc nào cũng thấy việc kế tiếp ở đâu: trong trạm thì phòng cần tới sáng lên, ngoài không gian thì có dấu hướng.
4. Không có quãng nào quá 20 giây mà không có gì để làm hoặc để nhìn. Đường đi trong trạm ở ngày 1 phải ngắn.
5. Chuyến đầu thua thì vẫn đi tiếp được, không phải làm lại từ đầu.
6. Bản điện thoại và máy tính có cùng mạch, chữ đúng tên nút của máy đang chơi.
7. Có nút bỏ qua hướng dẫn cho người chơi lại.

## Ai làm

| Phiên | Việc | Ghi vào |
|---|---|---|
| gd-ux, giữ kịch bản | Bảng từng nhịp của 20 phút đầu: phút, người chơi thấy gì, làm gì, học gì, chữ gì, tắt khi nào. Sửa bảng hướng dẫn, tab Tutorials và WIREFRAME bản TSV | `gdd/he-thong/ux-ui.md` 2.10 |
| gd-economy | Giá sửa KH04 vừa một chuyến, thu nhập các tối bán tạm, giá KH06, KH07. Sim lại cả chương: vẫn 90 tới 120 phút, không có đoạn chỉ kiếm tiền dài quá 25 phút | `kinh-te-tien-trinh.md`, `config/chuong-1/`, `sim/chuong-1.mjs` |
| gd-world | Bố trí chuyến đầu: đường dẫn, đồ bảo đảm, không loài tấn công, không hazard trên đường | `map.md` |
| gd-quan | Luật Cảng chạy tạm một dock, phiên hướng dẫn tối ngày 1, lúc nào đủ ba dock, bảy hoạt động mở lại theo mốc nào | `tram-va-cang.md` |
| gd-story | Mạch mốc C1.x mới, cảnh Tikko không ai dịch, cảnh Linh đọc hình vẽ. Câu Linh gọi tàu ở C1.7 viết lại cho hợp vì khách đã tới trước. Ưu tiên câu đã có giọng, câu nào cần thu lại thì liệt kê | `cot-truyen.md` |
| gd-qa | Lượt 1: chơi bản 143 từ đầu như người mới, ghi mọi chỗ khựng, lạc, đọc không hiểu, kèm phút. Làm khi Dev trả Edge. Lượt 2: chấm GDD sau khi năm vai xong | `production/reports/` |
| Tech Lead | Đọc mạch mới, báo chỗ tốn công trong mã (`game/index.mjs`, `trade/`, bản lưu cũ). Giao Dev khi gd-qa chấm ĐẠT | |

Các vai gửi kết quả thẳng cho nhau. Thứ tự: gd-story và gd-quan chốt mạch trước, gd-economy và gd-world theo, gd-ux gom thành kịch bản. GDM sửa `chuong-1.md` sau khi mạch chốt.

## Xong khi

- Sim người trung bình: sửa neo sau đúng một chuyến ở ít nhất 95% lượt, đơn đầu giao xong trước phút 14.
- Người mới, bay chậm và nhặt sót: vẫn sửa được neo trong ngày 1. Không có đường nào kẹt.
- Bản lưu cũ mở lên vẫn chơi tiếp được ở mọi mốc.
- Lên bản 146, sau trận boss của bản 145. Không dán Google Sheet.
