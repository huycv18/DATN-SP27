# Scrapmaw 3D: góc nhìn, số đo, màu, hoa văn (GD-163)

Dành cho Dev dựng mẫu 3D. Con vật giữ đúng tranh đã duyệt ở `../16-concept-art-v2/driftlife/trang-thai/`. Ảnh ở đây là ảnh AI, tô theo khối thô dựng bằng số.

| File | Dùng làm gì |
|---|---|
| `so-do-pha-1.json`, `so-do-pha-2.json` | Mốc thân, đầu, trụ, neo, càng, gai, vỏ, đốm. Đơn vị u. Ảnh và số lệch nhau thì lấy số |
| `pha-1-bon-goc.png`, `pha-2-bon-goc.png` | Trước, nghiêng, sau, trên, có thước 1 u, kèm tranh duyệt |
| `pha-1-anh-dich.png` | Đích cần đạt ở góc camera game, tô đúng theo khối. So mẫu 3D với ảnh này |
| `pha-1-dich-anh-phong.png` | Đích trong ánh phòng thật, đặt cạnh bản 2D |
| `pha-1-mieng.png` | Miệng phóng to: bản 3D, bản 2D và đích |
| `pha-1-ghep-tru.png` | Khối 3D ghép với tranh trụ lõi `CORE_phong_p1` |
| `pha-*-bon-goc-tran.png` | Bản không chữ. Pha 1 là 102,4 px mỗi u, pha 2 là 83,3 px mỗi u |
| `bang-mau.json`, `bang-mau.png` | Màu bốn nấc cho từng chất liệu, đo từ tranh duyệt |
| `hv-da.webp`, `hv-vo.webp`, `hv-loi.webp`, `hv-rang.webp` | Hoa văn lặp kín, 512 px, 120 KB cả bốn |
| `khoi.py`, `to_goc.py`, `hoa_van.py`, `anh_phong.py` | Script chụp khối, ghép tờ, làm hoa văn, dựng đích trong ánh phòng |

## Dán hoa văn

| Hoa văn | Một ô phủ | Hướng |
|---|---|---|
| Da | 2 u | Chiều ngang của ô chạy vòng quanh ống, để nếp nhăn ôm thân |
| Vỏ | 2,5 u | Dời ô ở mỗi mảnh cho vết rỉ khác nhau |
| Lợi | 1,3 u | Chạy dọc theo vành miệng |
| Răng | 1 u | Vết nứt chạy từ gốc tới đầu nhọn |

Màu nền của hoa văn đã là nấc giữa trong bảng màu. Bóng tối thì nhân thêm tỉ lệ tối chia giữa, đừng tô đè. Đổ bóng hai nấc, ranh cứng.

## Ánh sáng

Số nằm ở `SANG` trong `anh_phong.py`, màu nhân theo đỏ, lục, lam.

| Lớp | Cách tính | Số |
|---|---|---|
| Mặt hứng đèn | Nhân màu hoa văn, ranh cứng | 1,34, 1,20, 1,12 |
| Mặt khuất | Nhân màu hoa văn | 0,74, 0,62, 0,74 |
| Vệt sáng dọc lưng ống | Nhân thêm, vệt hẹp | 1,20, 1,17, 1,12 |
| Ánh lõi, vành ngoài | Cộng vào mặt quay về trụ | 46, 24, 2 |
| Ánh lõi, vành trong | Cộng thêm, ranh cứng | 64, 40, 8 |
| Khe áp nhau | Làm tối | Tới 62% |

Ánh lõi không chiếu vào trong miệng, nếu không họng thành màu nâu sáng và mất chiều sâu.

## Cần biết khi dựng

- **Cỡ pha 1: phóng cả khối và trụ lõi lên 1,2 lần.** Đo trên ảnh chụp game, bản 2D rộng 5,3 u và cao 5,8 u trên màn. Khối ở tỉ lệ 1 chỉ rộng 4,3 u. Số 4,25 u ghi ở đây trước kia là tôi đo sai. Phóng cả hai thì trụ vẫn vừa lòng vòng quấn. Neo giữ nguyên chỗ và cỡ.
- **Miệng luôn chếch về camera** (`dau.huong`), để hướng nào cũng còn thấy họng.
- **Gốc xúc tu** (`rThanChoMoc`, `rXucTu`, `nganXucTu`): loe bằng da thân rồi thon dần, không có đường nối. Nếp chỉ ôm nửa vòng, chạy kín vòng thì thành ống ruột gà.
- **Nếp da** (`ngan`, `nep`): chín ngấn quanh thân, nếp ngắn dồn dày ở phía sát trụ rồi mờ dần ra ngoài.
- **Miệng** (`hong`): 10 răng to ở vành, ngắn vừa đủ để lộ 8 răng nhỏ phía sau. Răng nhỏ tối hơn một nấc và mọc từ một gờ lợi trong họng (`goLoi`), không để chân răng lơ lửng, họng phễu sâu, tâm gần đen. Hai vòng răng phải tách nhau ở cỡ điện thoại. Răng cong theo ảnh đích.
- **Trụ lõi và ba neo giữ tranh 2D.** Neo dùng `BS-1_NEO-*_tam` (khóa `BS-1:NEO-N:tam`, có bản `cracked`), không dính xúc tu. Xúc tu 3D cắm vào giữa tấm bắc và đông, còn tấm nam thì vẽ sau cùng, che ngọn xúc tu. Trụ pha 1 dùng `CORE_phong_p1`, cao 2,45 u trước khi phóng, nằm lọt dưới đầu. Khối `tru` chỉ để ghi chiều sâu, tranh đặt vào phần khối đó lộ ra. Từ lúc rời tổ thì đổi sang `CORE_phong`.
- **Vạch đen mảnh vắt ngang kính** trong ảnh đích và ảnh ghép là nét của khối thử, không vẽ.
- **Đốm đỏ** có viền sẫm mảnh, hơi lồi.
- **Mặt cắt ở ba xúc tu pha 1** chỉ để gọn tờ. Xúc tu thật kéo tới `neo`.
- **Pha 2 có ba càng**, một bên phải và hai bên trái như bản đang chạy. Tranh rời tổ và mở ngực đã duyệt vẽ bốn càng.
- **Pha 2, lúc mở ngực thân phải ngửa lên.** Ở camera 45 độ, đầu che gần hết vỏ ngực khi con vật bay ngang, nên không ngửa thì người chơi không thấy lõi để bắn.
- **Phía sau, đuôi và gầm** không có trong tranh duyệt, phần này suy ra từ hướng quấn và dáng bay.
