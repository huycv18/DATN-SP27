# Scrapmaw 3D: góc nhìn, số đo, màu, hoa văn (GD-163)

Dành cho Dev dựng mẫu 3D. Con vật giữ đúng tranh đã duyệt ở `../16-concept-art-v2/driftlife/trang-thai/`. Ảnh ở đây là ảnh AI, tô theo khối thô dựng bằng số.

| File | Dùng làm gì |
|---|---|
| `so-do-pha-1.json`, `so-do-pha-2.json` | Mốc thân, đầu, trụ, neo, càng, gai, vỏ, đốm. Đơn vị u. Ảnh và số lệch nhau thì lấy số |
| `pha-1-bon-goc.png`, `pha-2-bon-goc.png` | Trước, nghiêng, sau, trên, có thước 1 u, kèm tranh duyệt |
| `pha-1-anh-dich.png` | Đích cần đạt ở góc camera game, tô đúng theo khối. So mẫu 3D với ảnh này |
| `pha-1-ghep-tru.png` | Khối 3D ghép với tranh trụ lõi `CORE_phong_p1` |
| `pha-*-bon-goc-tran.png` | Bản không chữ. Pha 1 là 102,4 px mỗi u, pha 2 là 83,3 px mỗi u |
| `bang-mau.json`, `bang-mau.png` | Màu bốn nấc cho từng chất liệu, đo từ tranh duyệt |
| `hv-da.webp`, `hv-vo.webp`, `hv-loi.webp`, `hv-rang.webp` | Hoa văn lặp kín, 512 px, 120 KB cả bốn |
| `khoi.py`, `to_goc.py`, `hoa_van.py` | Script chụp khối, ghép tờ, làm hoa văn |

## Dán hoa văn

| Hoa văn | Một ô phủ | Hướng |
|---|---|---|
| Da | 2 u | Chiều ngang của ô chạy vòng quanh ống, để nếp nhăn ôm thân |
| Vỏ | 2,5 u | Dời ô ở mỗi mảnh cho vết rỉ khác nhau |
| Lợi | 1,3 u | Chạy dọc theo vành miệng |
| Răng | 1 u | Vết nứt chạy từ gốc tới đầu nhọn |

Màu nền của hoa văn đã là nấc giữa trong bảng màu. Bóng tối thì nhân thêm tỉ lệ tối chia giữa, đừng tô đè. Đổ bóng hai nấc, ranh cứng.

## Cần biết khi dựng

- **Pha 1 cao 4,24 u**, GDD ghi 3 u. Tấm 2D trong game chiếm 4,25 u trên màn, nên khối cao như vậy để nhìn từ góc game không bé đi.
- **Gốc xúc tu** (`rThanChoMoc`, `rXucTu`, `nganXucTu`): loe bằng da thân rồi thon dần, không có đường nối. Nếp chỉ ôm nửa vòng, chạy kín vòng thì thành ống ruột gà.
- **Nếp da** (`ngan`, `nep`): chín ngấn quanh thân, nếp ngắn dồn dày ở phía sát trụ rồi mờ dần ra ngoài.
- **Miệng** (`hong`): 12 răng to ở vành, 10 răng nhỏ lùi vào họng và tối hơn một nấc, họng phễu sâu, tâm gần đen. Hai vòng răng phải tách nhau ở cỡ điện thoại. Răng cong theo ảnh đích.
- **Trụ lõi và ba neo giữ tranh 2D.** Pha 1 dùng `CORE_phong_p1`, cao 2,45 u, nằm lọt dưới đầu. Khối `tru` chỉ để ghi chiều sâu, tranh đặt vào phần khối đó lộ ra. Từ lúc rời tổ thì đổi sang `CORE_phong`.
- **Vạch đen mảnh vắt ngang kính** trong ảnh đích và ảnh ghép là nét của khối thử, không vẽ.
- **Đốm đỏ** có viền sẫm mảnh, hơi lồi.
- **Mặt cắt ở ba xúc tu pha 1** chỉ để gọn tờ. Xúc tu thật kéo tới `neo`.
- **Pha 2 có ba càng**, một bên phải và hai bên trái như bản đang chạy. Tranh rời tổ và mở ngực đã duyệt vẽ bốn càng.
- **Pha 2, lúc mở ngực thân phải ngửa lên.** Ở camera 45 độ, đầu che gần hết vỏ ngực khi con vật bay ngang, nên không ngửa thì người chơi không thấy lõi để bắn.
- **Phía sau, đuôi và gầm** không có trong tranh duyệt, phần này suy ra từ hướng quấn và dáng bay.
