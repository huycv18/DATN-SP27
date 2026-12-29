# PROPOSED - Bảng món bán chương 1 (GD-183, bước 1)

gd-items, sinh lúc 2026-12-29 21:51 từ `config/chuong-1/` (TradeProduct, Ingredient, ShopEntry). Chưa được Lead duyệt, chưa đổi GDD, config, mã.

10 món: 3 món một nguyên liệu, 7 món hai nguyên liệu. Đơn đầu của Tikko giữ nguyên 4 Mảnh vỏ, 35 Tally.

## 1. Bảng món

Giá là Tally, tạm. Món có Driftlife ghi theo thứ tự chết / 1 sao / 2 sao / 3 sao.

| Mã | Tên | Khách dùng làm gì | Nguyên liệu | Giây chế | Giá tạm | Dáng cho họa sĩ | Mở khi |
|---|---|---|---|---|---|---|---|
| CGO-101 | Miếng vá tàu | Tàu gom phế liệu va đá cả ngày, ai cũng cần vá thủng ngay giữa đường. | 4 Mảnh vỏ | 7 | 35 | Tấm sắt vuông hơi cong, viền đinh tán to, một góc vênh. | Phiên hướng dẫn và cảng chạy tạm |
| CGO-102 | Võng lưới | Tàu Oru chật, con tàu là nhà, ngủ võng cho đỡ tốn sàn. | 4 Dây cáp | 7 | 35 | Hình lưỡi liềm lưới võng xuống, hai đầu túm vào hai vòng treo. | Sửa xong cảng (đủ ba dock) |
| CGO-103 | Chảo sắt | Khách nấu ăn trên tàu dài ngày cần cái chảo chịu nhiệt. | 2 Quặng sắt | 10 | 45 | Đĩa tròn đen dày với một cán dài chĩa ngang. | Sửa xong cảng (đủ ba dock) |
| CGO-114 | Đài radio | Đi lẻ giữa bãi vỡ, cái đài là thứ duy nhất nói chuyện cùng. | 1 Đồ Trái Đất + 1 Bo mạch | 15 | 125 | Hộp chữ nhật nằm ngang, ăng ten xiên dài, hai núm tròn. | Sửa xong cảng (đủ ba dock) |
| CGO-109 | Chuông gió | Dân Oru treo ở cửa khoang, nghe leng keng là biết khí còn lưu thông. | 1 Đồ Trái Đất + 1 Dây cáp | 10 | 95 | Vòng treo nhỏ, bốn năm thanh so le buông xuống, giữa các thanh có khe hở. | Sửa xong cảng (đủ ba dock) |
| CGO-113 | Nước khoáng lạnh | Khách đường xa mua nước uống có khoáng thay cho nước tái chế. | 1 Băng đục + 1 Quặng sắt | 8 | 55 | Chai cao cổ hẹp, nút bật, đẫm giọt lạnh. | Sửa xong cảng (đủ ba dock) |
| CGO-151 | Đèn bướm đêm | Đèn không tốn pin để soi khoang khi tàu tắt máy tiết kiệm. | 1 mẫu Driftmoth + 2 Mảnh vỏ | 8 | 50 / 60 / 75 / 80 | Lồng sáu cạnh có quai xách, mái chóp, bên trong hai cánh xòe. | Sửa xong cảng (đủ ba dock) |
| CGO-152 | Túi da đuối | Da đuối dai, người gom phế liệu đeo đựng đồ nghề không lo rách. | 1 mẫu Skitter Ray + 2 Dây cáp | 14 | 70 / 100 / 120 / 140 | Túi đeo chéo hình thoi như thân đuối, quai vòng cao, đuôi làm dây rút. | Sửa xong cảng (đủ ba dock) |
| CGO-153 | Mắm krill | Gia vị để được lâu cho những chuyến toàn khẩu phần nhạt. | 1 mẫu Sting Krill + 1 Băng đục | 10 | 65 / 85 / 100 / 115 | Hũ sành lùn bụng phệ, miệng bịt vải buộc dây, hai râu krill thò ra. | Sửa xong cảng (đủ ba dock) |
| CGO-154 | Pin lươn điện | Cục pin khỏe để khởi động lại tàu chết máy. | 1 mẫu Arc Eel + 1 Bo mạch | 20 | 165 / 230 / 275 / 320 | Trụ ngắn nằm ngang trên đế, hai cọc điện nhô lên, lươn cuộn quanh thân. | Sửa xong cảng (đủ ba dock) |

"Mở khi" còn kèm luật G6 hiện có: phải đã tìm ra đủ mọi nguyên liệu của món. Món có Băng đục cần Thermal Cutter. Cảng chạy tạm vẫn chỉ bán CGO-101 (G81).

## 2. Bảng ngược

| Nguyên liệu | Số món | Món (số lượng) | Nhận xét |
|---|---|---|---|
| Mảnh vỏ | 2 | Miếng vá tàu (4), Đèn bướm đêm (2) | Đủ. Vẫn là nguyên liệu của đơn đầu |
| Dây cáp | 3 | Võng lưới (4), Chuông gió (1), Túi da đuối (2) | Nhiều nhất, hợp vì rơi thường |
| Quặng sắt | 2 | Chảo sắt (2), Nước khoáng lạnh (1) | Đủ |
| Bo mạch | 2 | Đài radio (1), Pin lươn điện (1) | Vừa đủ. Ít gặp và còn dùng cho sửa khoang, nâng cấp: cần đo |
| Băng đục | 2 | Nước khoáng lạnh (1), Mắm krill (1) | Đủ. Thay chỗ nước tinh khiết COM-105 |
| Đồ Trái Đất | 2 | Đài radio (1), Chuông gió (1) | Vừa đủ. Trước chỉ có 1 món, ít gặp: cần đo |
| mẫu Driftmoth | 1 | Đèn bướm đêm (1) | Một món theo đúng loài |
| mẫu Skitter Ray | 1 | Túi da đuối (1) | Một món theo đúng loài |
| mẫu Sting Krill | 1 | Mắm krill (1) | Một món theo đúng loài |
| mẫu Arc Eel | 1 | Pin lươn điện (1) | Một món theo đúng loài |

COM-105 (Nước tinh khiết) rời hàng bán vì tinh chế rồi mới chế là hai bước. Nó vẫn còn chỗ dùng ở Xưởng và nâng cấp.

## 3. Bảng giá

Giá bán riêng một đơn vị = giá món một nguyên liệu hiện nay chia số lượng: Mảnh vỏ 8,75, Dây cáp 8,75, Quặng sắt 22,5, Bo mạch 35, Băng đục 20, Đồ Trái Đất 65. Riêng Bo mạch hiện không có món bán nên lấy 35 [GIẢ ĐỊNH], theo tỷ lệ giá bán trên giá Shop 60 của các vật liệu khác. Driftlife lấy giá CGO-151 đến 154 hiện nay.

| Món | Tổng bán riêng | Giá món | Chênh |
|---|---|---|---|
| Miếng vá tàu | 35 | 35 | 0% (món cơ bản) |
| Võng lưới | 35 | 35 | 0% (món cơ bản) |
| Chảo sắt | 45 | 45 | 0% (món cơ bản) |
| Đài radio | 100 | 125 | 25% |
| Chuông gió | 73,75 | 95 | 29% |
| Nước khoáng lạnh | 42,5 | 55 | 29% |
| Đèn bướm đêm | 37,5 / 47,5 / 57,5 / 62,5 | 50 / 60 / 75 / 80 | 33% / 26% / 30% / 28% |
| Túi da đuối | 52,5 / 77,5 / 92,5 / 107,5 | 70 / 100 / 120 / 140 | 33% / 29% / 30% / 30% |
| Mắm krill | 50 / 65 / 75 / 90 | 65 / 85 / 100 / 115 | 30% / 31% / 33% / 28% |
| Pin lươn điện | 125 / 175 / 210 / 245 | 165 / 230 / 275 / 320 | 32% / 31% / 31% / 31% |

Món có Driftlife không mua ở Shop được nên không có vòng mua đi bán lại. Món còn lại, tiền mua nguyên liệu ở Shop đều cao hơn giá bán kể cả 15% tip (Đài radio không tính vì Shop không bán đồ Trái Đất).

| So sánh | Hiện nay | Đề xuất |
|---|---|---|
| Giá trung bình 10 món (Driftlife lấy 2 sao) | 61,5 | 96 |
| Tổng giây chế 10 món | 109 | 109 |

Giá trung bình tăng 56%. Nếu số đơn mỗi phiên giữ nguyên và kho đủ, Tally mỗi phiên dễ vượt mức lệch 10% của đề. Chưa đo bằng sim, phần này của gd-economy.

## 4. Ba món phân vân nhất

| Món | Vì sao phân vân | Phương án thay |
|---|---|---|
| Nước khoáng lạnh | Gần với "nguyên liệu đóng chai" mà Lead chê, và quặng sắt làm nước uống hơi gượng | Túi chườm lạnh (Băng đục + Dây cáp) |
| Đài radio | Mã mới CGO-114 thay CGO-104 (Hàng băng không còn nghĩa). Đắt, dùng cả hai thứ ít gặp, người chơi có thể ít khi nấu được | Quạt hơi lạnh (Băng đục + Bo mạch), giữ CGO-104, khi đó đồ Trái Đất chỉ còn một món |
| Mắm krill | Món ăn duy nhất, hũ dễ lẫn với chai nước ở cỡ 26 px nếu vẽ không đủ lùn | Kim khâu vỏ (Sting Krill + Mảnh vỏ), bóng dáng que dài |

## 5. File phải sửa nếu Lead duyệt

| File | Sửa gì | Vai |
|---|---|---|
| `config/chuong-1/TradeProduct.csv` | Tên, giá, giây, thêm CGO-114, bỏ CGO-104 | gd-items, gd-economy |
| `config/chuong-1/Ingredient.csv` | RCP-6xx nhiều dòng, công thức mới cho CGO-114, bỏ RCP-604 | gd-items |
| `config/chuong-1/ItemDefinition.csv` | Không đổi (CGO không nằm trong file này) | - |
| `config/DecisionRegister.csv` | Chỗ nhắc CGO-104 và CGO-1xx | GDM |
| `tools/dong-bo-chuong-1.mjs`, `tools/selftest.mjs`, `tools/xuat-wiki.mjs` | Bảng sinh tự động và kiểm, công thức nhiều nguyên liệu | gd-tech |
| `gdd/he-thong/vat-pham.md`, `tram-va-cang.md`, `kinh-te-tien-trinh.md`, `ux-ui.md`, `gdd/00-khung-game.md` | Công thức, nhóm menu HC01 đến HC10, giá, ví dụ, chữ "Hàng ..." | vai giữ file |
| Tab ITEM LIST, Recipe (`gdd/sheet/*.tsv`, `.json`), Customer | Đổi tên, công thức. Tab Salvage không đổi nguồn rơi, chỉ kiểm cột dùng cho | gd-items, gd-quan |
| `sim/cang-tam.mjs`, `sim/chuong-1.mjs` | Công thức hai nguyên liệu, giá mới | gd-economy, gd-tech |
| `greybox-web/src` (trade/menu, trade/so-tam, render/cang-hud, ui/man/cang, chuan-bi-ban, bao-cao, buoi-toi, game/muc-tieu, tools/cheat) và `test/` | Mã CGO-114, công thức nhiều nguyên liệu, tên, chuyển bản lưu có CGO-104 tồn kho | dev |
| `ban-giao/art/`, `greybox-web/anh/bang-anh.json`, `ban-giao/unity/` | Mười hình mới theo cột Dáng, thay đề hình GD-180 | Art Lead |
