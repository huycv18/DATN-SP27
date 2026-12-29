# Số hiện hành của The Novent

Một trang để tra nhanh các số chính. Mỗi số có một nơi giữ, cột Nguồn trỏ tới nơi đó. Khi lệch thì theo nguồn.
Nhãn: LOCKED là Lead đã chốt. PROTOTYPE là số để thử. REFERENCE là số tham khảo từ GDD cũ hoặc nghiên cứu. TBD là chưa có.

Cập nhật lần cuối: 2026-12-23, theo gói bàn giao 22/12 (GD-SRC-01). Bản trước đó lưu ở `luu-tru/so-hien-hanh-truoc-2212.md`, đã hết hiệu lực.

## Ràng buộc nền

| Mục | Giá trị | Nhãn |
|---|---|---|
| Engine, nền tảng | Unity, PC, để mở đa nền tảng | LOCKED |
| Người chơi | Solo hoặc co-op online 2 đến 4 người. MVP là Solo và 2 người | LOCKED |
| Hình ảnh | Cảnh 3D, nhân vật người chơi 3D, asset khác 2D, camera isometric (45, 45, 0), orthographic, 5 lớp sâu | LOCKED |
| Kinh doanh | Bán đứt | LOCKED |
| Nhóm | 1 GD, 4 dev, 1 artist 2D. MVP bị giới hạn bởi Art | LOCKED GD-SCOPE-01 |
| Sheet GDD | https://docs.google.com/spreadsheets/d/1NayaWIuhGD9p3Czlff9sCubY610Ksye4bo97R_QqPdE | Bản trên Sheet chưa cập nhật theo đợt 14 |
| Sheet Master Config | https://docs.google.com/spreadsheets/d/1FNtvbgD6Von9cC1BJW7k20b3qoFi1yAq6ahHWoxfoVo | LOCKED GD-CONFIG-01 |

## Số chính

| Mục | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Expedition mỗi ngày | Tối đa 3: Sáng, Chiều, Tối (Tối thay cho Giờ giao thương) | LOCKED | R02-DAY |
| Phút mỗi chuyến, chương 1 và chương 5 | 4 đến 6 và 10 đến 12 | LOCKED | D-EXP-66 |
| Thời lượng chương 1 và cả game, Solo | 1,5 đến 2 giờ và 12 đến 15 giờ | LOCKED | D-ECO-04 |
| Tỷ lệ thất bại, cẩn thận và tham | Dưới 5% và 15 đến 40% | LOCKED | D-EXP-68 |
| Oxy ban đầu, sau nâng cấp chương 1 | 360 và 480 từ bản 148. Bản 147 là 330 và 450 | LOCKED | Lead 2026-12-29, GD-179 |
| Hệ số hao Oxy theo quãng cách trạm, từ bản 148 | 1 tới 80 u, 1,1 ở 240 u, 1,25 ở 480 u, trong map nhánh luôn 1 | LOCKED | Lead 2026-12-29, GD-179 |
| Cargo ban đầu, sau nâng cấp chương 1 | 30 và 40 kg | PROTOTYPE | Như trên |
| Thời gian chờ cứu khi ngạt | 12 giây | REFERENCE | `nguoi-choi.md` |
| Toolbelt | 4 ô: 1 Plasma Tether, 3 tự chọn | LOCKED | D-EXP-40 |
| Ngưỡng sao mẫu sống, theo HP còn lại | Từ 70%: 3 sao. Từ 30% đến dưới 70%: 2 sao. Dưới 30%: 1 sao | REFERENCE | `config/ReferenceValues.csv` |
| Giờ giao thương | 300 giây, tàu đến trong 225 giây đầu | REFERENCE | `nguon/goi-2212/05-Trade-Hour-Core-Design.txt` |
| Số tàu trung bình, 1 và 2 người | 25 và 34, dao động 15% | REFERENCE | Như trên |
| Dock, Fabricator | 3 và 1 | LOCKED | D-TRADE-02, D-TRADE-22 |
| Ngưỡng RP thử | 0, 70, 150, 300, 500 | REFERENCE | Như trên |
| Tally ban đầu | 0 | PROPOSED | I-C1-11 |
| Van tiết lưu | 2.000 Tally | PROTOTYPE | `config/Chapter-1-Balance-Overlay.csv` |
| Nâng cấp Oxy, Cargo, Thruster | 930, 930, 650 Tally | REFERENCE | Như trên |
| Giá nâng cấp vũ khí, dụng cụ | Mua món (bậc 0 lên 1) Thermal Cutter 150, Salvage Cutter 150, Stasis Gun 250, Plasma Rifle 350 Tally. Bậc 2: 300 đến 500 Tally tùy món | PROPOSED | `config/chuong-1/UpgradeLevel.csv` |
| Suit cấp đầu | 600 Tally, giảm 10% Oxy mất vì đòn và hazard | PROPOSED | Như trên |
| Giá sản phẩm chương 1 | Hàng thường 35 đến 65 Tally, hàng Driftlife 20 đến 210 | PROPOSED | `config/chuong-1/TradeProduct.csv` |
| Vật liệu bắt buộc chương 1 | 89,6 kg thô | PROPOSED, hướng tăng LOCKED D-GDD-05 | `config/chuong-1/Ingredient.csv` |
| Tether cấp 1 và 2 | Cùng 3 sát thương, lực bắt 15 và 25 | LOCKED D-GDD-01 cho hướng, số PROTOTYPE | `config/chuong-1/EquipmentLevelStats.csv` |
| Scrapmaw | Mỗi xúc tu 27, lõi 72 chia bốn nấc | PROPOSED | `config/chuong-1/ThamSoDon.csv` |
| Mật độ Vành đai ngoài, một người | 25% điểm tài nguyên, 69% điểm Driftlife, rồi nhân 0,8 ở khu Gần, 0,8 ở Giữa, 1,05 ở Xa (GD-125, số ở `ThamSoDon.csv`) | PROPOSED | Như trên |
| Số của chương 2 đến 5 | Chưa có | TBD | `config/TBD-Register.csv` |

## Kết quả sim

Các sim trước 22/12 chạy trên luật giao thùng, túi tính Khối và bắt bằng lưới nên hết hiệu lực (P-GDM-06). Sim đang dùng là `sim/chuong-1.mjs`, bản in ở `tools/ket-qua/sim-chuong-1.md` (bản 148) và `tools/ket-qua/sim-chuong-1-ban-149.md` (thêm 25% node Quặng ở khu Gần và Giữa). Từ 30/12 sim bốc từ 150 map thật của game, số trước đó dài hơn tới 10 phút, bảng trước và sau ở `gdd/he-thong/kinh-te-tien-trinh.md` 3.4. Cả hai tính vào phòng Scrapmaw với 285 Oxy. Đây là phép tính trên mô hình, chưa phải playtest.

| Chỉ số, một người | Mục tiêu | Bản 148 | Bản 149 |
|---|---|---|---|
| Cả chương 1, người trung bình | 90 đến 120 phút | 99 (chỉ van), 118 (thêm Oxy), 134 (thêm Oxy, Cargo). GDM chấp nhận dài hơn | 95, 114, 133 |
| Cả chương 1, người mới và người giỏi, chỉ van | Như trên | 130 và 83 | 127 và 81 |
| Tối không đủ 8 suất để mở bán, người trung bình | Gần như không có | 1,3 mỗi lượt chơi | 1,1 |
| Một chuyến | 4 đến 6 phút | 3,9 đến 5,8 | 3,8 đến 5,8 |
| Thất bại, cẩn thận và tham | Dưới 5% và 15 đến 40% | Cẩn thận 0 đến 9%. Tham 8% bay gần, 51% nhắm xa. Không chừa Oxy 22% và 68% | Cẩn thận 0 đến 8%. Tham 6% và 50%. Không chừa Oxy 18% và 65% |
| Tally một phiên thường, chỉ van | Cân giá GD-183: 1.170 cộng trừ 10% | 1.236 | 1.218 |
| Phần ngoài trời | Khoảng 60% | 50 đến 58%, gần đạt | 48 đến 57% |
