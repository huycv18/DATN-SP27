# GD-118: Đồ của trận Scrapmaw trong phòng C6

game-moi. Nguồn luật: `gdd/he-thong/combat-driftlife.md` mục 2.12. Không đổi luật, không đổi số.

**Mục tiêu:** thay đĩa đỏ NEO và trụ lõi vàng kiểu cũ trong C6 bằng hình cùng nét, cùng góc isometric với phòng. Hai tranh nguồn đã duyệt: `art/C/07-driftlife-boss/art-02/neo.png` (dáng, ba trạng thái) và `art/C/16-concept-art-v2/driftlife/to-3-scrapmaw.png` (màu, nét).

| Món | Trạng thái | Yêu cầu |
|---|---|---|
| Điểm neo, ba chỗ: tường bắc, nam, đông | Nguyên, rạn, đứt | Ổ bám gắn trên vách, không phải đĩa nằm sàn. Đọc bằng số đèn: nguyên sáng đủ vành, rạn mất nửa và mẻ vành, đứt tắt hết. Neo nam ở vách gần camera, phải thấy được đèn từ phía sau vách |
| Xúc tu nối neo với Scrapmaw | Căng, đứt | Bay xuyên qua được nên không vẽ như vật chặn. Đứt thì văng ra |
| Trụ lõi năng lượng phòng | Chờ, báo phóng, phóng | Hổ phách như tranh đã duyệt, chân trụ ăn vào vòng ray của sàn. Báo phóng 1,3 giây thì sáng dồn từ chân lên. Còn nguyên sau trận |

- Đỏ chỉ dành cho vùng báo đòn do game vẽ, không sơn đỏ lên neo hay trụ.
- Vị trí, cỡ khung va chạm và tâm neo giữ nguyên theo bảng map. Hình cao hơn khung thì được.
- Lõi yếu trong ngực Scrapmaw là lam băng, không để trụ phòng trông giống nó.
- Nhãn chữ NEO-N, NEO-S, BOX-C6 chỉ là nhãn thử, bản chơi không hiện.

**Tiêu chí:** một ảnh trong game đứng giữa C6 thấy cả ba neo, nhìn 2 giây biết neo nào còn, neo nào vỡ. Phép kiểm Cinder vẫn đạt.

**Giới hạn:** không vẽ lại Scrapmaw. Thư mục `nguoi/` và `driftlife/` do nhánh `feature/artist` giữ, chỉ đọc.
