# Bỏ neo trong cả game (GD-212)

Lead duyệt 2026-12-31. Tên chọn: phương án A. Luật, vật liệu, thứ tự mở, id và bản lưu không đổi. Neo của Scrapmaw giữ.

Phần trạm và cảng của gd-quan ở `bo-neo-tram.md`: `{ten_khoang}` trong đó điền bằng tên chọn ở bảng dưới. K10 lấy một câu duy nhất ở file này. Map ngoài trạm không quay, xoay chỉ là hình ở phim và cửa sổ.

## Tên

| Phương án | Khoang KH04 | Thứ hỏng | Nhận xét |
|---|---|---|---|
| **A, chọn** | **Khoang hãm xoay** | **Vòi hãm** | Đọc là biết nó làm gì. Người 15 tuổi không phải đoán |
| B (GDM nghiêng) | Khoang cân bằng | Vòi hãm | Gọn tai, nhưng "cân bằng" không nói chuyện đang xoay |
| C | Khoang lái | Vòi lái | Dễ lẫn với Khoang dẫn đường KH08, và "lái" hứa là trạm đi được |

Vì sao tàu buôn không cập được (một câu): **Trạm còn xoay thì tàu cập vào là va.**

## Câu phải đổi ở chương 1

Câu đổi lời mang mã giọng mới, theo lệ từ GD-175.

| Chỗ | Cũ | Mới | Thu lại |
|---|---|---|---|
| VO_EMB_11, thành VO_EMB_15 | Neo đã hỏng. Trạm đang trôi. | Vòi hãm hỏng. Trạm đang xoay. | Có |
| VO_EMB_14, thành VO_EMB_16 | Việc cần làm ngay: sửa neo. Vật liệu ở ngoài cửa khí. | Việc cần làm ngay: sửa vòi hãm. Đồ ở ngoài cửa khí. | Có |
| intro.k1 đến k5 | Năm câu cũ | Bốn câu trong `phim-ban-2.md`, bỏ intro.k5 | Chưa từng thu |
| Ô nhiệm vụ | Sửa neo để trạm hết trôi | Sửa vòi hãm cho trạm hết xoay | Không |
| Câu chỉ đường | Ra cửa khí nhặt đồ về sửa neo | Ra cửa khí nhặt đồ sửa vòi hãm | Không |
| Tên khoang (mọi chỗ, cả cửa khóa và nút ở cảng) | Khoang neo, Cần sửa Khoang neo | Khoang hãm xoay, Cần sửa Khoang hãm xoay | Không |
| Tên mốc C1.2 | Hãm trôi và neo | Hãm xoay | Không |
| Cảnh C1.2 (không chữ) | Bãi vỡ chậm dần rồi đứng yên | Giữ, thêm vòi phụt đều một loạt trước khi đứng yên. Vẽ lại phần khoang | Không |
| Sổ tay, mục tiêu SO_C1_2_MT | Ra ngoài gom vật liệu, sửa khoang neo. | Ra ngoài gom vật liệu, sửa vòi hãm. | Không |
| Sổ tay, tóm tắt SO_C1_2_TT | Ember đã neo vào một mảng xác tàu lớn. | Vòi hãm chạy lại. Ember đứng yên rồi. | Không |
| Hướng dẫn (T02, T11 đến T15, T28) | "sửa neo", "Khoang neo" | "sửa vòi hãm", "Khoang hãm xoay" | Không |

Ingrid, Linh, Tikko không có câu nào nói neo của trạm. NOI_ING_03 và NOI_ING_05 là neo của Scrapmaw, giữ.

## Kết game và chương sau

| Chỗ | Cũ | Mới |
|---|---|---|
| Tên chương 5 | Rời neo | Lên đường |
| Hành động C5.7, lúc xác nhận co-op | rời neo | rời bãi vỡ |
| Cảnh C5.7 | Bộ neo nhả | Vòi hãm tắt, động cơ chính nổ máy |
| K10 | Ember neo cố định suốt game | Ember đứng yên một chỗ suốt game: việc sửa đầu tiên là vòi hãm cho trạm hết xoay, sửa xong động cơ chính ở chương 5 thì rời bãi vỡ và game kết |

## Chỗ phải sửa sau khi Lead gật

| Ai | Chỗ |
|---|---|
| gd-story | cot-truyen.md, strings.tsv, kịch bản thu, tab GAME STORY |
| Vai giữ file | 00-khung-game.md, chuong-1.md, tram-va-cang.md, ux-ui.md, tab CORE LOOP, OVERVIEW, Day, Customer, ITEM LIST, Tutorials, Assets, AUDIO ASSETS LIST (SFX_Anchor_Lock đổi mô tả, giữ ID), MVP Criteria Checklist, PROCESSING, Balance Sheet |
| Art | Hình khoang KH04 ("máy neo"), cảnh C1.2 |
| Dev | thoai.mjs, muc-tieu.mjs, so-tam.mjs, game/index.mjs, tram, ui, test/tram.test.mjs |
| gd-quan xem | "Cửa neo" nên gọi "cửa cập". "Khóa neo", "kẹp neo" ở dock cũng nên đổi thành "kẹp cập" để khỏi lẫn |

## Ba địa danh còn chữ neo

PROPOSED, GDM chọn 2026-12-31, đã báo Lead. Chỉ đổi tên hiện và tên trong tài liệu, id trong config và code (`EmberMooring`) giữ. Đã soát không trùng tên nào ở map.md mục 3.11.

| Đang ghi | Là chỗ nào | Tên chọn | Dự phòng |
|---|---|---|---|
| Ember Anchorage | Dải ngoài cùng, Vành đai ngoài | **Ember Fringe** (rìa quanh Ember) | Ember Verge |
| Ember Mooring | Khoảng trời ngay ngoài cửa khí | **Ember Doorstep** (bậc cửa của trạm) | Ember Porch |
| Vũng Neo, Mooring Basin | Vùng trên bản đồ quanh trạm | **Vũng Nhà, Home Basin** | Vũng Lặng, Still Basin |

Chú thích nhỏ của vùng trên map giữ nguyên, không có chữ neo. Ký hiệu mỏ neo ở chú giải bản đồ đổi thành hình trạm (gd-ux, Art).
