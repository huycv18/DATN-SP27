# GD-116: Luật và số theo dáng vũ khí mới

game-moi. Làm ở nhánh `main`, chỉ sửa GDD, config và sim của phòng. Không sửa code `greybox-web/src`.

**Mục tiêu:** GDD và số khớp với bảy dáng Lead đã chốt 25/12 (`DECISIONS.md` dòng 962, 963, 1017, 1018, tờ dáng `art/C/20-vu-khi/hai-tay-v1.png`).

| Món | Đổi gì | Giữ gì |
|---|---|---|
| Plasma Rifle | Thành súng bắn tỉa: xa hơn, chậm hơn, mạnh từng phát, ít đạn | Tổng sát thương mỗi chuyến theo cấp (cấp 1: 8 x 24 = 192, cấp 2: 10 x 30 = 300), lệch tối đa 5%. Tether vẫn đủ để qua cả chương 1 |
| Stasis Gun | Bắn kim mang năng lượng: chữ, hình đạn, hiệu ứng trúng | Luật và số Tê liệt |
| Salvage Cutter | Máy cưa đĩa: chữ, hiệu ứng | Luật mở hòm |
| Mọi món trừ Bộ kích nguồn | Cầm hai tay | Tốc độ bay, Dash |

**Đọc trước:** `gdd/he-thong/combat-driftlife.md` mục 2.7, 2.8, 2.12. `config/chuong-1/EquipmentLevelStats.csv`, `RecoilProfile.csv`, `UpgradeLevel.csv`. `gdd/he-thong/vat-pham.md`, `nguoi-choi.md`, `ho-so-nhan-vat.md` dòng 283. Khung nhìn camera ở `nguoi-choi.md` hoặc `map.md`.

**Phải trả lời bằng số:**
1. Tầm mới không vượt mép màn theo cả bốn hướng, để không bắn con vật chưa thấy.
2. Số phát hạ từng loài và lõi Scrapmaw (75 HP), so trước và sau. Không loài thường nào chết vì một phát ở cấp 1, trừ khi đó là ý đồ và ghi lý do.
3. Bắn trượt một phát mất bao nhiêu phần đạn cả chuyến. Quá 20% thì tăng đạn, giảm sát thương.
4. Rifle không trội hơn Tether trong cửa sổ lộ lõi 2,5 giây tới mức Tether thành thừa.
5. Giật lùi mới theo cùng cách tính của các súng khác.

**Ghi vào:** các file trên, tab TSV liên quan trong `gdd/sheet/` (không dán Google Sheet), và danh sách thay đổi cho Tech Lead ở `ban-giao/vu-khi-moi-dev.md` dưới 40 dòng. Số mới để PROPOSED.

**Tiêu chí:** `node projects/game-moi/tools/validate-gdd.mjs` không lỗi, `selftest.mjs` đạt, không còn chỗ nào trong GDD tả Rifle bắn nhanh hay Salvage Cutter là kìm.

**Giới hạn:** không vẽ, không gọi GPT. Không đổi luật lõi. Không commit, GDM soát rồi commit. Test nào của Demo sẽ rớt vì số mới thì liệt kê, đừng sửa test.
