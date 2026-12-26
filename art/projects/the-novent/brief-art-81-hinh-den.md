# ART-81: thu nhỏ hình ánh đèn (GD-135 việc 1, 2, 5)

Art Lead viết 2026-12-26. Đề gốc, đọc hết trước: `projects/game-moi/briefs/dot49-nen-tai-nguyen.md`. Phiên làm: `art-bai-vo`. Vào bản 122.

**Đích:** bộ nhớ nhóm ánh đèn từ khoảng 504 MB xuống khoảng 92 MB (cộng mọi hình cả game), người chơi không nhận ra khác gì.

## Không được làm

- Không ghi, xóa hay đổi bất cứ file nào trong `projects/game-moi/greybox-web/anh/`, kể cả `bang-anh.json`, tới khi Tech Lead báo 121 đã lên Artifact. Mọi thứ xuất ra thư mục riêng `projects/game-moi/thu/den-nua-co/` (thêm vào `.gitignore` nếu chưa bị bỏ qua).
- Không sửa `greybox-web/src/`. Phần nối vào game là của Dev 5.
- Không đổi file gốc `.pcraft`.
- Chạy cả loạt chỉ sau khi Dev 1 và Dev 5 trả lời là không đang đo.

## Làm

1. **Một hàm thu nhỏ, hai chỗ gọi.** Viết `projects/game-moi/tools/canh/thu_den.py`: nhận hình và khai báo, trả hình nửa cỡ đã cắt mép và `pxPerU`, `anchor` mới. `xuat.mjs` gọi nó khi có cờ `--den-nua-co`, mặc định tắt, tắt thì kết quả ra giống hệt hiện nay. Khi bật, thu từ hình không mất nét của bước xuất, không phải từ webp.
2. **Thử nhanh không mở PhotoCraft:** chạy chính hàm đó trên 291 hình đèn đang có trong `anh/`, ghi ra thư mục thử kèm bảng khai mới. Đủ để đo và để GDM xem. Lần xuất thật sau 121 mới chạy từ file gốc.
3. **Phép giữ nguyên:** thu nửa cỡ rồi phóng lại, quá 0,5% điểm ảnh lệch hơn 12 mức thì giữ cỡ cũ, chỉ cắt mép. Tính tỉ lệ trên phần có hình sau khi cắt mép, không tính trên cả khổ trong suốt, vì phần trống làm tỉ lệ thấp giả. Ghi cả hai cách tính để GDM so với số trong đề.
4. **Danh sách quá cỡ** của sàn, vách, vật (việc 5): cỡ file so với cỡ to nhất vẽ trên màn. Camera gần nhất: trong phòng nhỏ 4,2, Cảng 6,5, bến 5,7. Đọc số thật trong mã, tính ở 1080p. Kiểm xem game có cho màn lớn hơn 1080p không, có thì ghi thêm cột đó. Chỉ lập danh sách, chưa xuất.

## Chỗ dễ hỏng

- **Ô ghép.** Hình đèn trên 4 triệu điểm ảnh đang cắt ô 1024, không chồng nhau, và vẽ cộng sáng. Thu nửa cỡ từng ô rồi phóng lên dễ hiện đường kẻ sáng hoặc tối ở mép ô. Nên ghép lại cả hình, thu nhỏ, rồi mới cắt ô. Cắt mép trong suốt không được làm lệch nửa điểm ảnh giữa các ô.
- **Hình nhiều khung và hình chớp:** mọi khung của một món phải cùng cỡ, cùng neo, không thì nhảy vị trí. Cắt mép theo phần chung của cả nhóm.
- **File dùng chung:** một file có thể được khai ở nhiều chỗ với neo khác nhau. Sửa đủ mọi chỗ khai.
- **Màu ở chỗ trong suốt:** thu nhỏ theo màu đã nhân độ đục, không thì mép vệt sáng bị viền tối.
- Độ đục rất thấp ở rìa vệt sáng là phần loang. Ngưỡng cắt mép là 2 như công cụ đo, không cao hơn.

## Kiểm

- Bộ nhớ trước và sau, tổng và theo từng phòng, bằng `tools/do-nang-hinh.py` hoặc cùng cách tính.
- Ảnh ghép trước và sau của C2, C7, phòng trung tâm (`HUB-da-sua` và `HUB-hong`): dựng bằng đúng cách game vẽ, cỡ 1080p. Kèm ảnh hiệu số tăng sáng 8 lần để thấy đường kẻ ô nếu có.
- Phép kiểm nhỏ cho `thu_den.py`: vị trí mép hình trên sàn trước và sau lệch dưới nửa điểm ảnh, tắt cờ thì không đổi gì.

## Giao

Báo Art Lead: bảng bộ nhớ, danh sách hình giữ nguyên, danh sách quá cỡ, ảnh ghép và ảnh hiệu số. Ảnh để ở `art/C/27-hinh-den/`. Chưa commit.

## Đang dừng (26/12, Lead dừng sau bản 121)

**Đã xong:** công cụ `tools/canh/thu_den.py` và hai cờ `--den-nua-co`, `--ra` trong `xuat.mjs`, mặc định tắt. Tự kiểm đạt. Danh sách quá cỡ `art/C/27-hinh-den/qua-co.tsv`.

**Số đã có:**

| Đo | Kết quả |
|---|---|
| Thử bốn phòng trạm | 58,3 MB còn 13,3 MB, 7 trên 44 món giữ cỡ cũ |
| Tắt cờ | Hai phòng thử ra giống hệt từng byte |
| Hình sàn, vách, vật quá cỡ | 87 hình, xuất lại chỉ bớt khoảng 33 trên 1.155 MB |

**Chưa làm:** chạy cả 291 hình, ảnh ghép và ảnh hiệu số ở C2, C7, HUB, xuất thật vào `anh/`.

**Bước kế khi mở lại:**
1. Dev 5 đo trước xem bộ nhớ lúc chơi giảm bao nhiêu. Game đã tự bỏ ô trống của hình đèn lúc nạp, nên mức giảm thật có thể nhỏ hơn số cộng mọi hình trong đề. Giảm ít thì bỏ việc này.
2. Đáng làm thì chạy cả loạt lúc hai Dev không đo: `python -X utf8 tools/canh/thu_den.py thu <thư mục ra>`, rồi dựng ảnh so.
3. GDM duyệt ảnh, xuất thật từ file gốc.

Bản thử nằm ở `projects/game-moi/thu/`, ngoài repo, 2,7 MB.
