# Tình hình dự án art - The Novent

Cập nhật 2026-12-02, Art Leader soạn từ lịch sử commit và tài liệu repo. File dùng chung cho cả phòng: brief giao vai trỏ tới đây thay cho việc mỗi vai tự đọc lại cả repo. Scope và kế hoạch chính vẫn là `ke-hoach-concept-art.md`. Khi hai file lệch nhau thì theo file đó, và sửa file này.

**File này là ảnh chụp ngày 2026-12-02.** Tình hình từ 2026-12-23 xem `production/BACKLOG.md`. Ở dưới đã cũ: camera (Lead chốt isometric 2026-12-20), thứ tự đợt, danh sách dụng cụ, mặt bằng trạm.

**Kết luận:** Phòng đã chốt scope Concept Art đợt 1 (15 mục, 35,7 ngày công cộng turnaround chưa ước). Đã duyệt một phần K02, K03, K08, K09, K14, K16 và mặt bằng K18. Ngày 2026-12-02 người dùng chốt bản v6 làm mẫu style, rồi mở gen concept đợt 1 song song bằng 7 phiên, trừ SF1 đến SF3 vì còn chờ chốt camera (`ke-hoach-concept-art.md` mục 8d). Còn phải chốt PO và camera. Hướng người dùng đang theo (isometric, nhân vật 3D, khoảng 7 đầu) khác các điều Lead đã chốt.


## 0. Trạng thái 2026-12-23, đọc mục này trước khi nhận việc

Ghi để đổi tài khoản không mất việc. Chi tiết quyết định ở `DECISIONS.md`, bảng việc ở `BACKLOG.md` (ART-26 đến ART-38). Chưa commit gì. Nhiều ảnh nằm trong `.gitignore`, chỉ có trên laptop G15.

| Việc | Trạng thái | File | Bước tiếp |
|---|---|---|---|
| Niamh, đồ trạm | Lead chốt cả màu và nét manga, đã gộp một file (ART-36) | `C/05-nhan-vat/art-36/niamh.pcraft`, `.psd`, `.png` | Xong |
| Việt, đồ trạm | Lead chốt, đã gộp nét manga (ART-36), đang thu nhỏ cổ theo lời Lead | `C/05-nhan-vat/art-36/viet.vectorcraft`, `.psd`, `.png` | Gửi Lead ảnh so cổ, rồi cập nhật `file-craft/` ở gốc repo |
| Đồ EVA hai người (ART-38) | Đang làm mẫu đồ | `C/05-nhan-vat/art-38/` | Lead gật thì chạy ART-26, rồi hoàn thiện |
| Khung chuẩn map (ART-37) | Chưa vẽ, thay ART-34 | Brief `projects/the-novent/brief-art-37-khung-chuan-map.md` | Chạy sau ART-26 và ART-38 chặng 2. Nền trời dùng bản b |
| Map hàng loạt | Chưa mở | `projects/the-novent/xep-viec-map.md` | Sau khi Lead gật khung chuẩn. Mỗi lúc một phiên |
| Poster (ART-30) | Có ba phác bố cục vòng 3 do GDM dựng, thay ba phác GPT vòng 2, chờ Lead chọn | `C/12-poster/art-30/vong-3/` | Vẽ bản thật sau ART-37: người theo ART-38, xác tàu theo ART-37, nét theo `luat-di-net.md`, khổ in theo `brief-art-30-poster.md` bước 2 |
| Logo | Lead chốt bản của Lead | `C/08-ui-art/logo/lead/the-novent-logo.png` | Đã giao Tech Lead |
| Hình ba góc để dựng 3D (ART-26) | Chưa vẽ | `projects/the-novent/yeu-cau-art-26-hinh-dung-3d.md` | Chạy ngay khi Lead gật mẫu đồ EVA, Việt rồi Niamh |

**Luật đang dùng:** `projects/the-novent/luat-di-net.md` (nét), `brief-art-28-vong-2.md` (tô), `huong-style-moi.md` mục Vật thể cấu trúc (map), `quy-cach-file-giao.md` (file giao).

**Cách làm Lead đã nói:** Art Lead không tự vẽ, chỉ giao và soi. Vẽ bằng VectorCraft, PhotoCraft, không gen thẳng làm hình giao. Có ảnh là gửi Lead xem. Tiết kiệm token: một phiên vẽ một lúc, mỗi bản tự soi một lần. Phiên GPT do Art Lead quản lý từ 2026-12-24, chỉ dùng cho phác và tham khảo, tối đa 2 phiên con chạy cùng lúc.

## 1. Game trong 5 dòng

| | |
|---|---|
| Là gì | The Novent: hành động phiêu lưu kết hợp mô phỏng quản lý (cấu trúc kiểu Dave the Diver). Unity, PC, bán đứt |
| Vòng chơi | Tỉnh dậy trên trạm Ember hỏng giữa The Wake, bãi vỡ của tàu mẹ Cradle. Ra ngoài đổi Oxy lấy tài nguyên và Driftlife, về sửa trạm, bán hàng ở Giờ Giao Thương lấy Tally, nâng cấp để đi xa hơn |
| Người chơi | Chơi đơn hoặc co-op online 2 đến 4 người. MVP có co-op 2 người |
| MVP | Chương 1: Vành đai ngoài, Station Cinder, Ingrid và Linh, 8 khoang, Giờ Giao Thương 1 bến 3 cửa neo (Tikko, Tàu vội), 4 Driftlife (Driftmoth, Skitter Ray, Sting Krill, Arc Eel), boss Scrapmaw, 3 hazard |
| Nhóm | 1 GD, 4 dev, 1 artist 2D. Lead là Huy. GDD ở `../projects/game-moi/gdd/`, code ở repo `huyhao27/The-Novent` |

## 2. Art đã làm tới đâu (theo commit)

| Ngày | Commit | Việc |
|---|---|---|
| 2026-11-23 | (DECISIONS game) | Lead chốt không gian 3D, đồ họa 2.5D, top-down 45 độ, mọi asset 2D. Duyệt 2 ảnh mẫu cảnh bay |
| 2026-11-25 | (DECISIONS game) | Đội hình 4 PC: Nguyễn Việt (PC-1), Jonas Weber, Mei Tanaka, Niamh Doyle. Thay Noor và Tariq |
| 2026-11-25 đến 11-27 | (không có commit riêng) | Artist viết `dinh-huong-art.md`, sau đó `art-style-chung.md`: Hades 2 bớt chi tiết, ánh sáng Death's Door, isometric. Đều là hướng của artist, chưa trình Lead |
| 2026-11-26 | `a781410` đến `be9b73a` | Concept 4 PC qua 4 bản. Lead chốt tỉ lệ khoảng 5,5 đầu, Niamh cao 0,98 u. Buồng của người đã mất đóng thành hòm (`b2627de`) |
| 2026-11-26 | `0c54c74` đến `2832d77` | Nguyễn Anh Thơ viết bản 3 đến 6 cho tính cách và nét ngược của nhóm nhân vật chính |
| 2026-12-01 | `e3e0ee6` | `ke-hoach-to-chuc.md`, `boi-canh-cho-art.md`, ảnh bối cảnh Vành đai ngoài |
| 2026-12-01 | `8ea7618` | Commit gom toàn bộ bản nháp concept, prompt và script kiểm (268 file nhị phân) |
| 2026-12-02 | `8f71003` | Dựng phòng Art: 8 vai, docs, `tools/asset_gate.py` |
| 2026-12-02 | `f150182` | `pipeline/` gen asset bằng Codex ImageGen. 45 ca test đạt trên backend giả, **chưa gen asset nào** |
| 2026-12-02 | `2d646d4` | Dọn 300 ảnh nháp cũ trong `C/`. Link và script trỏ tới các ảnh đó chưa sửa |
| 2026-12-02 | `42c447f` | Sửa 4 brief `C/02-style-frame/task-sf*.md` theo GDD. **Chưa nghiệm thu**, SF2 và SF3 còn lỗi trang phục trong trạm |
| 2026-12-02 | `1e6dbf0` | 12 ảnh thử style cho Việt, vòng 1 đến 4 (`C/05-nhan-vat/style-5-huong/`). Chỉ để chọn hướng, chưa phải thiết kế |
| 2026-12-02 | `478e120` | Chốt scope đợt 1, `ke-hoach-concept-art.md`, `de-xuat-scope-concept-art.md` |
| 2026-12-02 | (commit này) | Người dùng chốt bản v6 dàn 4 PC (`C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png`) làm mẫu style nhân vật, theo ref anime. Ảnh AI. Chi tiết ở `ke-hoach-concept-art.md` mục 8c |

Nhánh `feature/artist` đã khớp `origin`, đi trước `main` 8 commit, thiếu 2 commit wiki của `main` (`bdc33a2`, `e364731`). GDD trên `feature/artist` chỉ khác `main` ở phần wiki.

Chưa có: asset sản xuất nào, dòng nào trong `production/review-log.md`, style guide viết thành văn. Style nhân vật hiện chỉ có ảnh mẫu v6.

## 3. Việc đang dừng và vì sao

| Việc | Dừng từ | Vì sao | Khi nào mở lại |
|---|---|---|---|
| SF1 đến SF3 | 2026-12-02 | Chờ chốt camera. Các nhóm concept khác đã mở gen theo style v6 cùng ngày | Khi chốt camera |
| Dùng ảnh hay bản nháp cũ làm ref | 2026-12-02 | Người dùng yêu cầu. Không dựng lại từ prompt, log hay Git | Khi người dùng chỉ rõ ref |
| K01 color script, việc B của `brief-dot-0.md` | 2026-12-02 | Cùng yêu cầu trên. K01 cũng không nằm trong scope đã chốt | Không làm lại nếu chưa được phép |
| `art-style-chung.md`, `ref-3-style.webp`, bản v6 hồng | 2026-12-02 | Không được dùng làm nguồn style cho tới khi người dùng xác nhận | Khi người dùng chốt mục 8 câu 2 trong `ke-hoach-concept-art.md` |
| `art-3d` | 2026-11-23 | Lead chốt mọi asset là 2D | Khi Lead mở lại luật này |
| `pipeline/` | - | Chưa được giao việc | Khi được giao |

## 4. Scope đợt 1 còn lại

Scope 15 mục, 35,7 ngày công họa sĩ cộng turnaround chưa ước, chưa tính vòng sửa. Ngày 2026-12-02 thêm K20 nền map Vành đai ngoài (3 ngày, giả định). Trạng thái từng nhóm ở `ke-hoach-concept-art.md` mục 8d. Ngày 2026-12-02 rút K17 hazard sang đợt sau, thêm K08T turnaround 4 góc cho Việt và Niamh. Chi tiết ở `ke-hoach-concept-art.md` mục 1 và 4.

| Đợt | Mục | Ngày | Chờ |
|---|---|---|---|
| 1. Hai trạm | K02, K03, K18, K13 | 7,25 | 4 câu ở mục 5 dưới đây |
| 2. Nhân vật và dụng cụ | K08 (Việt, Niamh), K08T turnaround, K16 | 4 + K08T | Đợt 1 |
| 3. Driftlife và vật phẩm | K09, K14, K19, K04 | 6,25 | Đợt 2 |
| 4. Bối cảnh | K20 nền map, SF1 đến SF3 | 17,2 | Đợt 1 đến 3 |
| 5. Trọn bộ | Trang so sánh, trang trình Lead | 1 | Đợt 4 |

Nếu Lead duyệt nhân vật 3D thì còn phải cộng model 3D, việc này chưa nằm trong scope.

## 5. Phải chốt trước khi vẽ

| # | Câu | Tình trạng |
|---|---|---|
| 1 | PO là ai | Phòng đang ghi Nguyễn Anh Thơ, nhưng chưa xác nhận. Không suy ra người dùng là ai từ tên git |
| 2 | Style và ref | **Nhân vật: đã chốt 2026-12-02** theo ref anime (nét mảnh đều, màu phẳng một tông bóng, nền trắng), bản mẫu v6. Ref chỉ có trong chat, không đưa vào repo vì repo public. **Bối cảnh, vật phẩm, Driftlife: chưa chốt.** Người dùng còn nói 2.5D, nhân vật chính 3D |
| 3 | Camera | **Concept: isometric**, người dùng chốt 2026-12-02. Lead chốt top-down 45 độ, cần Lead duyệt trước khi đổi trong game |
| 4 | Quyền vẽ, AI có được dựng phác khối không | Đã mở gen concept đợt 1 theo style v6, trừ SF1 đến SF3 |

## 6. Ràng buộc Lead đã chốt liên quan art

| Ràng buộc | Giá trị | Nguồn |
|---|---|---|
| Hình | Không gian 3D, đồ họa 2.5D, top-down 45 độ không xoay. Mọi asset 2D, không có model 3D | DECISIONS game 2026-11-23, `so-hien-hanh.md` |
| Bố cục | Trạm UI-10 và cảng UI-40 là mặt bằng nhìn từ trên, đã duyệt | DECISIONS game 2026-11-23 (GD-077) |
| Ảnh mẫu cảnh bay | 2 ảnh Lead duyệt (`projects/game-moi/art/gameplay-dai-gan-*.png`). HUD còn chữ cũ "Dải Gần" | DECISIONS game 2026-11-23 |
| Nhân vật | 4 PC ngang nhau về luật, 2 nam 2 nữ, không da màu. Không chi tiết nào gợi vai gameplay | DECISIONS game 2026-11-25 |
| Tỉ lệ | Khoảng 5,5 đầu, thân gọn khỏe. Chiều cao: Jonas 1,1 u, Việt 1,0, Niamh 0,98, Mei 0,9. PC nữ không cao hơn PC nam | DECISIONS game 2026-11-26, `ho-so-nhan-vat.md` |
| Rig | Một rig xương chung cho nhân loại. Mỗi preset chỉnh tỉ lệ xương trong khoảng 0,8 đến 1,25 lần | `ho-so-nhan-vat.md` luật 4 |
| Màu slot | ○ cam `#F26B1D`, △ lam ngọc `#1FB5D6`, □ vàng chanh `#D8E21F`, ◇ hồng tím `#D6309B`. Trắng xương và lục acid chỉ dành cho The Wardens | `ho-so-nhan-vat.md` luật 3, 6 |
| Hòm | Buồng của người đã mất đóng nắp thành hòm có biển tên. Không vẽ xác người | DECISIONS game 2026-11-26 |
| Phạm vi | Asset chỉ làm dòng MVP trong `gdd/sheet/Assets.tsv` | `ho-so-nhan-vat.md`, tab Assets |

## 7. Chỗ mâu thuẫn hoặc thiếu giữa GDD và kế hoạch art

| # | Chỗ | GDD hoặc Lead | Art đang làm | Ai quyết |
|---|---|---|---|---|
| 1 | Camera | Top-down 45 độ | Isometric (người dùng chọn) | Lead, rồi gd-tech sửa spec camera, UI-10, UI-40 |
| 2 | Nhân vật 3D | Mọi asset 2D | Nhân vật chính là model 3D | Lead. Nhóm không có người làm 3D, cần thêm người dựng, rig và làm hoạt ảnh |
| 3 | Tỉ lệ và dáng | Khoảng 5,5 đầu. Niamh mảnh, tóc buộc đuôi thấp, có tàn nhang. Đồ mòn, vá, bẩn | Bản v6: khoảng 7 đầu. Jonas lực lưỡng, Mei đầy đặn hông rộng, Niamh tóc dài buông xõa có mái, ngực hông đầy hơn, tàn nhang gần như mất. Đồ luôn sạch (người dùng chốt 2026-12-02), không đội mũ | Lead (hướng concept của artist, trình Lead sau) |
| 4 | Đội hình MVP | Preset 1 và 2 (Việt, Jonas) là MVP, Niamh để Sau MVP | Scope đợt 1 vẽ Việt và Niamh | Lead đồng ý, rồi GDM sửa GDD và các tab liên quan |
| 5 | Kiểu vẽ | `ho-so-nhan-vat.md`: 2D vector, bóng 2 mức, nét theo màu tối của vùng | Nhân vật theo ref anime: nét mảnh đều, màu phẳng một tông bóng. Gần với "2D vector" nhưng chỉ có 1 mức bóng | Lead |
| 6 | Màu Niamh | `#D6309B` trên nền `#1E1C3D` đạt 3,69:1. Delta E giữa Việt và Niamh khi mô phỏng mù màu là 10,4 | Sát ngưỡng. Art tách Niamh bằng dáng và viền sáng, không tự đổi mã màu | gd-character nếu phải đổi màu |
| 7 | Hình trạm, tàu, Driftlife | GDD chỉ có kích thước greybox và hành vi, không tả hình | Art tự đề xuất ở K02, K09 | GDM ghi vào GDD sau khi duyệt (`boi-canh-cho-art.md` mục 7A) |
| 8 | Vỏ và nội thất Cinder | Vỏ 32 x 16 u, nội thất 64 x 24 u | Chưa khớp khi vẽ cả hai | gd-world |
| 9 | Cảnh "cửa sổ" ở C1.1 | `cot-truyen.md` tả bãi vỡ xoay ngoài cửa sổ, nhưng trạm là mặt bằng | Art đề xuất cho thấy bãi vỡ ở mép và chỗ vỏ vỡ | Lead, gd-story, trước K11 |
| 10 | Icon | 15 nhóm ITEM LIST, nhưng quy tắc chỉ có 6 nhóm. Chưa có icon nâng cấp, thiếu cột ID, sao và bậc hiếm chồng nhau | Scope đợt 1 chỉ làm 12 icon mẫu cho 6 nhóm | GDM (`vat-pham-cho-art.md` mục 7, 17 điểm) |
| 11 | Dụng cụ cầm tay và VFX | Tab Assets chưa có dòng riêng | K16 vẽ 7 món | GDM thêm dòng |
| 12 | Đồ trạm và brief SF2, SF3 | Trong trạm nhân vật mặc đồ xám than, mảng màu slot ở vai và ống tay | Người dùng đổi đồ trạm sang nền trắng, màu slot nhiều hơn (2026-12-02). Brief SF2, SF3 còn để bộ đồ ngoài màu cam | Lead duyệt. `art-concept` sửa brief |

### Tài liệu art cũ, đọc có chọn lọc

| File | Vấn đề |
|---|---|
| `art-style-chung.md`, `dinh-huong-art.md` | Còn nhắc Noor, đang bị tạm dừng làm nguồn. `CLAUDE.md` vẫn ghi "Đọc trước" hai file này, nhưng luật tạm dừng thắng |
| `ke-hoach-to-chuc.md` | Đề xuất không dựng 8 vai và số dung lượng 368 MB, đã bị thay ngày 2026-12-02 |
| `de-xuat-scope-concept-art.md`, `projects/the-novent/brief-dot-0.md` | Lịch sử, chỉ dùng để tra |
| `projects/the-novent/brief.md` | Dòng Style trỏ tới style guide chưa được xác nhận |

### Rủi ro

- **Repo public từ 2026-11-19.** 12 ảnh thử style và bản nháp concept đã nằm trên `origin`, và ảnh đã dọn vẫn còn trong lịch sử Git.
- **Chưa có mốc ngày cho art.** 35,7 ngày công cộng turnaround chưa xếp lịch.
- **Nếu đổi camera hoặc chuyển sang nhân vật 3D,** số hình phải vẽ và việc của dev đều đổi (ví dụ 75 bộ hình nhân vật theo 3 hướng). Nên chốt trước đợt 1.
