# Đợt 80: mỗi loại hàng một dáng (GD-180)

Slug: `game-moi`. Lead 2026-12-29: "các kiện hàng đang giống nhau, nên rất khó khi chơi Trade Houre".

GDM soi: mười hình `anh/tam-concept/B/CGO-*.webp` dùng chung một thùng trắng nẹp xanh, phần khác nhau chỉ là chút đồ thò lên. Ở 26 tới 40 px thì thùng chiếm hết hình.

## Mục tiêu

Trong giờ bán, liếc nửa giây là biết đó là hàng gì: trên quầy, trên tay, ở ô cất, trong Fabricator, trên thẻ đơn của tàu.

## Luật hình

1. **Khác nhau ở bóng dáng trước, màu sau.** Tô đen cả mười hình ở 32 px vẫn phân biệt được từng loại. Bỏ thùng chung.
2. Món hàng là phần chính, chiếm từ hai phần ba hình. Vỏ đựng chỉ phụ và mỗi loại một kiểu.
3. Mỗi loại một màu chủ, không loại nào trùng tông với loại hay bán cùng.
4. Vẫn cùng nét mực, cùng chất liệu trạm, cùng cỡ khung 128.

Gợi ý, Art Lead đổi được:

| Mã | Hàng | Dáng | Màu chủ |
|---|---|---|---|
| CGO-101 | Phế liệu | Bó tấm sắt và bánh răng buộc đai, thấp và lởm chởm | Xám thép, gỉ cam |
| CGO-102 | Cáp | Cuộn dây tròn nằm nghiêng, lỗ giữa rõ | Đỏ gạch |
| CGO-103 | Quặng | Sọt lưới đầy cục đá góc cạnh | Nâu tím |
| CGO-104 | Băng | Khối băng cao trong nẹp, bốc hơi lạnh | Trắng xanh |
| CGO-109 | Đồ Trái Đất | Vali da có quai, dán nhãn | Vàng nâu |
| CGO-113 | Nước tinh khiết | Bình lớn cổ hẹp | Xanh dương |
| CGO-151 | Driftmoth | Lồng kính vòm, cánh xòe | Ngọc lam |
| CGO-152 | Skitter Ray | Bể dẹt nằm ngang, thân cá đuối | Xanh lam đậm |
| CGO-153 | Sting Krill | Ống kính đứng, càng và râu | Tím hồng |
| CGO-154 | Arc Eel | Ống dài uốn vòng, tia điện | Vàng chanh |

## Phải đổi theo

- Bong bóng của Tikko đang vẽ thùng phế liệu cũ: thay bằng hình CGO-101 mới, bố cục ô giữ nguyên (Lead đã duyệt).
- Thẻ đơn, menu, quầy, ô cất, Fabricator, kho, wiki đều đọc cùng một file, kiểm không còn chỗ nào vẽ riêng.
- Số sao của hàng Driftlife: gd-ux xem dấu sao có đọc được ở cỡ điện thoại không, vì cùng một loại mà khác sao là hàng khác.
- Thẻ đơn trên tàu: hình hàng to hơn chữ. gd-ux đề cỡ.

## Tiêu chí

- Tờ xem gồm: mười hình phóng to, cỡ 26, 32, 40 px, bản tô đen, và một ảnh màn cảng 962x325 đông hàng ghép thật.
- Phép thử: gd-qa đưa ảnh cỡ thật cho người đọc không có ngữ cảnh kèm bảng tên, ghép đúng từ 9 trên 10.
- GDM trình Lead tờ xem trước khi nối vào game. Vào bản 147, trễ thì 148, không giữ bản 147 lại.

## Giới hạn

Không đổi tên hàng, giá, công thức. Dùng GPT tiết kiệm: vẽ một tờ chung nhiều món rồi cắt.
