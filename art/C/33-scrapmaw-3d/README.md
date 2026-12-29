# Scrapmaw 3D: góc nhìn, số đo, màu, hoa văn (GD-163)

Dành cho Dev dựng mẫu 3D. Con vật giữ đúng tranh đã duyệt ở `../16-concept-art-v2/driftlife/trang-thai/`. Ảnh ở đây là ảnh AI, tô theo khối thô dựng bằng số.

| File | Dùng làm gì |
|---|---|
| `so-do-pha-1.json`, `so-do-pha-2.json` | Mốc thân, đầu, trụ, neo, càng, gai, vỏ, đốm. Đơn vị u. Ảnh và số lệch nhau thì lấy số |
| `pha-1-bon-goc.png`, `pha-2-bon-goc.png` | Trước, nghiêng, sau, trên, có thước 1 u, kèm tranh duyệt |
| `pha-1-anh-dich.png` | Đích cần đạt ở góc camera game, tô đúng theo khối. So mẫu 3D với ảnh này |
| `pha-2-anh-dich.png` | Đích phase 2 ở góc camera game: rình và mở ngực |
| `pha-1-dich-anh-phong.png` | Đích trong ánh phòng thật, đặt cạnh bản 2D |
| `pha-1-mieng.png` | Miệng phóng to: bản 3D, bản 2D và đích |
| `pha-1-ghep-tru.png` | Khối 3D ghép với tranh trụ lõi `CORE_phong_p1` |
| `pha-*-bon-goc-tran.png` | Bản không chữ. Pha 1 là 102,4 px mỗi u, pha 2 là 83,3 px mỗi u |
| `bang-mau.json`, `bang-mau.png` | Màu bốn nấc cho từng chất liệu, đo từ tranh duyệt |
| `hv-da.webp`, `hv-vo.webp`, `hv-loi.webp`, `hv-rang.webp` | Hoa văn lặp kín, 512 px, 120 KB cả bốn |
| `hv-khoang.webp`, `hv-voTrong.webp`, `hv-gan.webp`, `hv-ran.webp` | Phase 2: khoang ngực, mặt trong vỏ, gân treo lõi, bốn nấc rạn. Đã chép sẵn vào `anh/trum-3d/` |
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
- **Miệng** (`hong`): họng phễu sâu, tâm gần đen. Răng ở mục riêng bên dưới.
- **Trụ lõi và ba neo giữ tranh 2D.** Neo dùng `BS-1_NEO-*_tam` (khóa `BS-1:NEO-N:tam`, có bản `cracked`), không dính xúc tu. Xúc tu 3D cắm vào giữa tấm bắc và đông, còn tấm nam thì vẽ sau cùng, che ngọn xúc tu. Trụ pha 1 dùng `CORE_phong_p1`, cao 2,45 u trước khi phóng, nằm lọt dưới đầu. Khối `tru` chỉ để ghi chiều sâu, tranh đặt vào phần khối đó lộ ra. Từ lúc rời tổ thì đổi sang `CORE_phong`.
- **Vạch đen mảnh vắt ngang kính** trong ảnh đích và ảnh ghép là nét của khối thử, không vẽ.
- **Đốm đỏ** có viền sẫm mảnh, hơi lồi.
- **Mặt cắt ở ba xúc tu pha 1** chỉ để gọn tờ. Xúc tu thật kéo tới `neo`.
- **Phía sau, đuôi và gầm** không có trong tranh duyệt, phần này suy ra từ hướng quấn và dáng bay.

## Răng, móng, gai: phải sắc

Lead chê răng 3D không sắc (2026-12-29). Áp cho cả hai phase, soi bằng `pha-1-mieng.png`. Số ở `nanh` trong cả hai file số đo, tính theo bán kính miệng. Răng trong hai tờ bốn góc là bản cũ, bỏ qua.

| Trường | Nghĩa |
|---|---|
| `to` | 12 nanh ngoài: góc quanh miệng, độ dài. Bốn cái dài hẳn |
| `chan`, `troi` | Chân răng chôn trong vành lợi. Trong 16% đầu của chiều dài, răng trồi ra trước 0,24 rồi nằm trên mặt lợi |
| `rong` | Bề ngang gốc chia chiều dài: 0,4, tức dài gấp 2,5 lần bề ngang |
| `nhoRa`, `cup`, `moc` | Lưng nanh nhô ra trước, mũi chìm vào họng, mũi ngoặt sang bên. Mọi nanh ngoặt cùng một chiều |
| `nho` | Vòng trong: 12 cây kim, mỗi cây đứng giữa khe hai nanh ngoài và vươn sâu hơn nanh. Chân tối (nhân 0,62), mũi sáng (nhân 1,3). Đừng cho khe tối phủ lên răng, nếu không vòng trong chìm mất |
| `dan` | Màu ở chân nhân 0,8, ở mũi nhân 1,18 |

- **Bán kính giảm thẳng** từ gốc về 0. Đừng nối cong bán kính, răng sẽ phình giữa và thành hạt.
- **Mũi răng không có viền.** Viền mỏng dần từ giữa răng và hết trước mũi, nếu không nét mực nuốt mất chỗ nhọn.
- **Móng và gai** cùng luật, hàm `nhon` trong `khoi.py`.

## Phase 2 (GD-169)

Số ở `so-do-pha-2.json`. **Nhân mọi số với `phong` (1,2)**, bằng phase 1. Nhìn từ camera game, dáng rình ra 6,0 x 6,7 u, dáng mở ngực ra 7,0 x 6,9 u. Miệng bán kính 1,08 u, bằng phase 1, thân chỗ to nhất 1,3 u, dài 7,4 u. Đuôi và móng trong `pha-2-bon-goc.png` là bản cũ, đuôi thẳng, móng ngắn. Hai chỗ đó theo số và theo ảnh đích.

| Trường | Nghĩa |
|---|---|
| `than`, `dau`, `cang` | Dáng rình, ba càng: một phải, hai trái |
| `thanMoNguc`, `dauMoNguc`, `cangMoNguc` | Dáng mở ngực, thân ngửa ra sau. Cùng số mốc với dáng rình, trộn từng mốc là ra chuyển động |
| `nguc.cho`, `nguc.r`, `nguc.sau` | Chỗ khoang ngực trên thân (góc 180 độ, tức mặt bụng), bán kính miệng khoang, độ sâu |
| `nguc.vo` | Độ mỗi cánh vỏ bật ra, quay quanh mép ngoài của nó |
| `nguc.loi`, `nguc.loiLui`, `nguc.gan` | Pha lê: nửa ngang, nửa cao, lùi sau mặt da. Số sợi gân treo nó |

- **Lõi khuất dần theo góc** ngực lệch khỏi camera, đo bằng `do_loi.py`: tới 40 độ thấy 91%, 50 độ 86%, 60 độ 77%, 80 độ 52%, 120 độ mất hẳn. Giữ trong 50 độ, đừng quá 60.
- **Pha lê** là hai chóp sáu mặt úp đáy vào nhau, nhọn hai đầu. Tô bằng màu `loiPhaLe`, mỗi mặt một nấc, không cần hoa văn. Không nhân nấc đèn ấm, nếu không nó thành trắng.
- **Vết rạn** `hv-ran.webp` là bốn ô 256 x 384 xếp ngang, nền trong suốt. Mỗi ô quấn một vòng quanh pha lê. Nấc sau giữ nguyên vết của nấc trước. Xoay pha lê cho cột 40% của ô hướng ra trước, vết đầu tiên nằm ở đó.
- **Góc quanh ống** phải tính theo khung chạy dọc thân từ đuôi, đừng lấy hướng lên trời làm mốc. Lúc thân ngửa quá thẳng đứng, mốc hướng lên bị lật và vỏ nhảy ra sau lưng.
- **Lúc rời tổ, thân phase 1 dài hơn nhiều.** Thân quấn trụ dài 14,4, thân bơi dài 6,1 (chưa nhân phóng). Muốn liền một con thì thân phải co lại như giun trong lúc tháo ra: ngắn đi và phình lên, không cắt bớt đuôi.

| Hoa văn | Một ô phủ | Hướng |
|---|---|---|
| Khoang ngực | 1 u | Thớ chạy vòng quanh miệng khoang |
| Mặt trong vỏ | 1,5 u | Tùy ý |
| Gân | 0,6 u | Thớ chạy dọc sợi. Dùng luôn cho thịt ở ba gốc xúc tu đứt |
