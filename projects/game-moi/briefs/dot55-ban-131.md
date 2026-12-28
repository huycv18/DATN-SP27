# Đợt 55: bản web 131 (GD-142 tới GD-144)

Người giao: GDM, 2026-12-28. Slug: game-moi. Nhánh: main. Bản đang chạy trên link chơi: 130.

## Máy

RAM trống khoảng 3 GB. Cùng lúc tối đa hai phiên làm, một cửa sổ Edge, một lượt đo. Xong việc nào tắt trình duyệt và server việc đó.

## GD-142: nâng cấp phải tiêu Tally cộng vật liệu tinh chế (làm trước, lỗi nặng nhất)

Lời Lead 2026-12-28: "Luồng là Khai Thác, thu thập tài nguyên, chế tạo và chế biến rồi bán hàng trong phiên để kiếm Taly rồi dùng Tayly để nâng cấp công cụ và trang bị kết hợp cùng các loại tài nguyên tinh chế chứ". Trước đó: "nó đag phải chế đồ nâng cấp chứ ko tiêu Taly".

GDM đã đọc mã: `nangCap` (`src/game/index.mjs`) trừ đủ cả Tally và vật liệu. Chỗ lệch với lời Lead:

1. Bốn món Thermal Cutter, Salvage Cutter, Stasis Gun, Plasma Rifle (RCP-211 tới 214) nằm ở thẻ Chế và không tốn Tally. Người chơi có đồ mới mà không cần bán hàng.
2. Xưởng mở ra ở thẻ Chế, giá Tally chỉ thấy khi bấm sang thẻ Nâng cấp.
3. UPG-BAG-1 đòi 2 RES-102 là vật liệu thô.
4. Nâng cấp tự lấy đồ thô tinh chế thay (`cheThieu` mặc định true) mà không hỏi, trong khi danh sách vật liệu vẫn báo thiếu.

Đích:

- Thẻ Chế chỉ còn tinh chế, đồ dùng và Bộ kích nguồn (đồ của truyện, giữ không tốn Tally để không kẹt trước phiên bán đầu).
- Bốn món trên sang thẻ Nâng cấp, là mốc từ bậc 0 lên bậc 1, tốn Tally cộng vật liệu tinh chế. Stasis Gun và Plasma Rifle vẫn cần bản thiết kế. Mua xong vẫn tự vào ô trống của Toolbelt.
- Vật liệu của mọi nâng cấp chỉ là đồ tinh chế (COM). Thiếu đồ tinh chế mà đủ đồ thô thì hỏi như nút "Chế phần thiếu", không tự trừ ngầm.
- Giá Tally thấy ngay ở từng dòng của danh sách Nâng cấp. Thiếu gì ghi rõ thiếu bao nhiêu: Tally hay vật liệu.
- Dòng nhiệm vụ và Hướng dẫn trong Sổ tay nói đúng luồng: khai thác, tinh chế, bán hàng, dùng Tally và đồ tinh chế để nâng cấp.
- Bản lưu cũ: ai đã có bốn món này thì giữ.

Số (PROPOSED, gd-tech chạy sim rồi chốt): khởi điểm 200, 200, 300, 400 Tally theo thứ tự ở mục 1. Giá các nâng cấp cũ giữ nguyên. Tiêu chí: người trung bình vẫn 90 đến 120 phút một chương, không ai kẹt trước phiên bán đầu (lúc đó có 0 Tally), sim không báo quá 1% lượt thiếu vật liệu.

| Ai | Phần |
|---|---|
| gd-tech | `config/chuong-1/UpgradeLevel.csv`, `Ingredient.csv`, `sim/chuong-1.mjs`, GDD `kinh-te-tien-trinh.md` 2.3 và 3.2, `vat-pham.md` (E, C, bảng RCP và UPG), `tram-va-cang.md` T22, `ux-ui.md` UI-13 và T27. Chạy `dong-bo-chuong-1.mjs`, `validate-gdd.mjs`. Không dán Sheet |
| Dev (Tech Lead chọn) | `src/game`, `src/tools/tram.mjs`, `src/ui/man/xuong.mjs`, `kho.mjs`, `so-tay.mjs`, chuỗi, test |

## GD-143: bóng đổ đổi theo độ cao và theo lớp

Lời Lead 2026-12-28: "phần bóng đổ To nhỏ, rõ mờ, đậm nhạt theo chiều cao và lớp".

Nguyên nhân: `ShadowVisualProfile` trong `config/VisualDepth.csv` có mức chặn dưới cao (cỡ 0,65, độ đậm 0,35 rồi nhân 1,8) và nhòe chỉ 1,5 px mỗi u, nên bóng ở sàn, mảnh trôi và tàu lớn nhìn gần như nhau. Vật dập dềnh lên xuống mà bóng đứng yên.

Đích, nhìn là thấy khác, không cần số:

| Mặt nhận | Cỡ | Nét | Độ đậm |
|---|---|---|---|
| Sàn, sát dưới chân | To nhất | Rõ nhất | Đậm nhất |
| Mảnh trôi L2 | Vừa | Hơi nhòe | Vừa |
| Tàu lớn L3 | Nhỏ | Nhòe hẳn | Nhạt nhất, vẫn nhìn ra là bóng mình |
| Khoảng không | Không bóng | | |

- Vật đang bay cao hay thấp hơn mặt phẳng chơi (dập dềnh, `FloatProfile`, bật lên khi rơi đồ) thì bóng co, nhòe, nhạt theo đúng độ cao lúc đó.
- Bề rộng bóng theo cỡ vật thật: Scrapmaw to, Driftmoth nhỏ. Người vẫn là bóng dễ tìm nhất.
- Bóng của vật đứng trong phòng và trên bến theo chiều cao vật: vật cao bóng dài và nhạt dần về ngọn, vật thấp bóng ngắn và đậm. Chỗ nào `anh-sang.mjs` đã làm thì chỉ chỉnh số.
- Chuyển giữa hai mặt nhận phải mượt. Chỉnh ở bảng, không ghi số trong mã. Đêm trên nền tối vẫn thấy.
- Nộp GDM: một ảnh ghép cùng nhân vật ở ba mặt nhận, một ảnh ngày, một ảnh đêm, một ảnh trong phòng. Sửa `gdd/he-thong/do-sau-thi-giac.md` 4.3 theo số cuối.

## GD-144: Jonas và Mei vào game

Hình: nhánh `origin/feature/artist`, `art/C/16-concept-art-v2/nhan-vat/chinh/`: `goc-jonas-ngoai-v1.png`, `goc-jonas-trong-v1.png`, `goc-mei-ngoai-v1.png`, `goc-mei-trong-v1.png`, `bay-jonas-v2.png`, `bay-mei-v4.png`, tờ chung `bon-nhan-vat-chinh-v15.png`. Đọc `ghi-chu.md` phần 2026-12-28. Lấy file bằng `git show`, không checkout nhánh đó, không gộp cả nhánh.

- Art Lead: đo góc trước, nghiêng, sau, bảng màu, ảnh mặt, chân dung thoại, hình màn Home và màn chọn nhân vật, đúng khuôn đã làm cho Việt và Niamh (`greybox-web/NHAN-VAT-3D.md`). Cỡ theo tờ của Thơ: Jonas 0,94 u, Mei 0,82 u.
- Dev: dựng model three.js hai bộ đồ, thêm vào danh sách chọn nhân vật, chụp hình 2D dự phòng. Vùng va chạm và chỉ số giữ như nhau cho cả bốn, chỉ khác hình. Jonas to ngang nên kiểm lọt cửa, đứng cạnh máy, cầm vũ khí với tay.
- Việt và Niamh **giữ hình đang có trong game**. Lead chốt 2026-12-28: "Giữ hình cũ". Jonas và Mei chỉnh nét, độ đậm, cỡ đầu cho khớp hai người này, không đổi thiết kế của Thơ.
- Bộ nhớ: hình ban đêm đang 395 MB. Chỉ nạp người đang chơi, không nạp cả bốn.

## Phản diện

Daskel và Maro không xuất hiện trong chương 1, nên không vào bản 131. Art Lead kiểm bản mới nhất trên nhánh Thơ (`nguoi/chinh/`: Daskel v5 đã có ở main, Maro cải trang v4, lộ mặt v5, biểu cảm v6 ngày 25/12 chưa có), đưa ba tờ Maro vào `main` và sửa chỗ GDD, hồ sơ nhân vật trỏ tới hình cũ.

## Thứ tự và nộp

GD-142 trước, GD-143 chạy song song, GD-144 phần Art chạy khi máy còn chỗ. Tech Lead gộp thành bản 131, chạy đủ cổng, báo GDM. GDM soi ảnh rồi mới cập nhật link chơi. Không ai tự cập nhật Artifact, không đẩy GitHub, không dán Sheet.
