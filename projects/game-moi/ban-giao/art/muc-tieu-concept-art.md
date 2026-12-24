# Mục tiêu bộ Concept Art v2

Lead 2026-12-24: "hoàn thiện cho tôi concept Art và tự động duyệt mà không cần tôi", "follow theo GDD mới hiện tại và Style Art mới mà chúng ta đã chốt là được", mục tiêu "2 Nhân vật, 2 Phản Diện, 2 NPC, 4 loại Drifflife, Map, Vật phẩm, vũ khí, trang bị".

Lead nhắc lại 2026-12-24: "mọi thứ tôi để bạn duyệt". GDM chốt luôn cỡ map ngoài sau khi bản web đạt các phép đo, không chờ Lead bay thử.

**GDM duyệt thay Lead cho bộ này.** Art Lead trình GDM, không chờ Lead. Đủ mọi dòng ở bảng dưới là xong bộ.

## Phải có

| # | Nhóm | Phải có | Nguồn luật | Đã có |
|---|---|---|---|---|
| 1 | Nhân vật: Việt, Niamh | Turnaround hai bộ đồ, biểu cảm (bình thường, vui, lo, quyết tâm, đau, mệt), dáng cầm trang bị và dáng bay nhìn xiên 45 độ | `ho-so-nhan-vat.md` 2b.1 | Đủ, đã có vòi đẩy nhỏ bậc 0 |
| 2 | Phản diện: Daskel (WD-P1), Maro (WD-P2) | Mỗi người turnaround và 4 biểu cảm. Maro đủ hai dạng: cải trang và lộ mặt. Một tờ so cỡ với Việt | `ho-so-nhan-vat.md` 2b.4 | Đủ |
| 3 | NPC: Ingrid (RS-1), Linh (RS-2) | Mỗi người turnaround và 5 biểu cảm theo hồ sơ, dáng nằm trong buồng ngủ đông dùng chung | `ho-so-nhan-vat.md` 2b.2 | Đủ |
| 4 | Driftlife: Driftmoth, Skitter Ray, Sting Krill, Arc Eel | Mỗi loài một tờ: bình thường, cảnh giác, báo đòn, tê liệt, bị bắt, chết | `combat-driftlife.md` | Đủ |
| 5 | Boss Scrapmaw | Pha 1 với neo rạn và neo đứt, chuyển pha, pha 2 đóng và mở ngực, lao húc, lõi vỡ | `combat-driftlife.md` luật 66 đến 72 | Đủ |
| 6 | Map | Vành đai ngoài ba khu Gần, Giữa, Xa kèm tường Rạn vụn, vật khai thác và ba hazard đặt đúng chỗ. Cinder đủ bảy khu. Ember lúc hỏng và đã sửa, phòng Cảng, buồng ngủ đông. Một tờ nhìn tổng thể cả map chương 1 | `map.md`, `do-sau-thi-giac.md`, `tram-va-cang.md` | Đủ |
| 7 | Vật phẩm | Đủ icon MVP, danh sách ở dưới | `vat-pham.md` | Đủ 46 |
| 8 | Vũ khí và dụng cụ | Plasma Tether (bỏ bình kính), Stasis Gun, Plasma Rifle, Mining Drill, Thermal Cutter, Salvage Cutter, Bộ kích nguồn | `vat-pham.md` TOL | Đủ bảy |
| 9 | Trang bị mặc trên người | Bộ đồ cấp 0 và cấp 1, Bình Oxy lớn, Thruster, túi Cargo, mỗi món vẽ rời và khi mặc | `vat-pham.md` mục nâng cấp | Đủ |

Hai danh sách `sua-concept-art-v2-dot-1.md`, `sua-concept-art-v2-dot-2.md`: GDM đối chiếu lại 2026-12-24, chỉ còn các việc dưới đây.

| Việc còn lại | Cách làm |
|---|---|
| Dựng lại bốn tờ map ngoài theo cỡ 480 x 192 u | **Tạm dừng 2026-12-24:** Lead chê khung chữ nhật, gd-world đang thiết kế lại hình dáng. Phần sau của dòng này là bố cục cũ, chờ bảng tọa độ mới. Ranh khu theo x: Gần 0 đến 80, Giữa 80 đến 280, Xa 280 đến 480, y từ -48 đến 144. Ember Mooring và lối vào Cinder đứng nguyên tọa độ cũ. Mỗi tờ phải nhìn ra cụm mốc lớn của khu (`map.md` mục cụm mốc). Bốn tờ cũ là chuẩn nét vẽ và độ thoáng của nền |

Hình mẫu cho xác tàu và thiên thạch lớp chơi là `map-ngoai/kit/` (tím xám). Mảnh vỡ xanh lam ở `vanh-dai/to-k20-cac-lop.png` và `ghep-thu-gameplay.png` là bản cũ, chỉ dùng để xem cách tách lớp.

Chuyển sang lúc dựng asset và animation: cửa D2 rung, Driftlife trôi, hồi sau đòn và miễn nhiễm tê liệt. Ban đêm dùng chung asset ban ngày (LOCKED D-C1-08) nên không cần tờ riêng.

Ngoài mục tiêu, để sau: Tikko và tàu Oru, UI, poster, logo, 7 hoạt động ở cảng.

## 46 vật phẩm MVP

| Nhóm | Món |
|---|---|
| Tài nguyên thô (6) | RES-101 Mảnh vỏ Cradle, 102 Dây cáp đứt, 103 Quặng sắt thiên thạch, 104 Bo mạch cháy, 105 Băng nước đục, 106 Đồ Trái Đất vụn |
| Vật liệu (5) | COM-101 Tấm thép nén, 102 Dây dẫn bện, 103 Thỏi sắt, 104 Mạch phục hồi, 105 Nước tinh khiết |
| Mẫu chết (5) | SMP-111 đến 114 theo bốn loài, SMP-191 Hạch Scrapmaw |
| Mẫu sống (4) | LIV-111 đến 114 theo bốn loài, không bình, không lồng |
| Hàng bán (10) | CGO-101 phế liệu, 102 cáp, 103 quặng, 104 băng, 109 đồ Trái Đất, 113 nước, 151 đến 154 bốn loài. Một thùng chung, đổi món bên trong bằng code |
| Điểm khai thác (7) | SLV-101 mảnh trôi, 102 mạch quặng sắt, 103 tảng băng, 104 hòm kỹ thuật vỡ, 105 tấm vỏ lớn, 111 hòm Seed, 112 kho Seed gia cố |
| Còn lại (9) | CON-101 Bình Oxy nhỏ, BPR-111 và 112 Blueprint, BNG-101 Buồng ngủ đông, ENG-101 Van tiết lưu, STY-101, 102, 111, 601 |

## GDM duyệt theo năm câu hỏi

1. Đúng GDD chưa: cỡ, màu, số chi tiết, vị trí, công dụng.
2. Cùng một tay vẽ với bốn hình nhân vật chuẩn và `art/C/15-style-citizen-sleeper/style-chung.md` chưa.
3. Vật dùng trong game nhìn xiên 45 độ từ trên xuống chưa.
4. Thu về cỡ trong game (nhân vật 108 px, icon 48 px) còn nhận ra không.
5. Chữ tiếng Việt đúng dấu, không có hình của bên khác.

Đạt thì commit. Sai câu 1 thì phải sửa. Sai câu 2 đến 5 thì sửa trong giới hạn 4 lượt sinh mỗi tờ, hết lượt thì lấy bản tốt nhất và ghi lỗi còn lại vào `ghi-chu.md`.

## Vẫn phải hỏi Lead

Đổi luật chơi, đổi style, đổi mặt hoặc trang phục Việt và Niamh, cài phần mềm, đẩy lên GitHub, đưa trang lên mạng.
