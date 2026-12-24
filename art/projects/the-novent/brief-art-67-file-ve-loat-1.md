# ART-67: file vẽ nhiều lớp, loạt 1

Art Lead viết 2026-12-24. Lead: **"Được, làm loạt"**. Đề bài gốc: `projects/game-moi/briefs/dot29-file-ve-photocraft.md`. Cách làm, chỗ lưu, luật file: `brief-art-66-file-ve-mau.md`. **Chuẩn là hòm SLV-111:** xem `art/C/19-file-ve/vat-pham/SLV-111-soi.png` trước khi bắt đầu, món nào chưa tới mức đó thì để riêng và ghi lý do, không giao cho đủ số.

## Nhân vật, `art-viet`

Bắt đầu sau khi Skitter Ray bản gộp bộ phận gửi Art Lead soi xong.

| Thứ tự | File | Nhóm trong file | Nguồn (chỉ đọc) |
|---|---|---|---|
| 1 | `nhan-vat/PC-01-viet` | Đồ ngoài góc 3/4, Đồ trong trạm góc 3/4, Đồ ngoài lao tới | `nhan-vat/chinh/gen/viet-ngoai-xoay3-1.png`, `viet-xoay2-1.png`, `nhan-vat/dang/viet-lao-ngoai-v2.png` |
| 2 | `nhan-vat/PC-02-niamh` | như trên | `niamh-ngoai-xoay-v3-3.png`, `niamh-xoay3-1.png`, `niamh-lao-ngoai-v2.png` |
| 3 | `nhan-vat/NPC-ingrid` | Đứng 3/4, Nói (vác cờ lê) | tờ ở `nguoi/chinh/` |
| 4 | `nhan-vat/NPC-linh` | Đứng 3/4, Nói (xòe tay) | như trên |

- Mã file lấy theo GDD nếu khác bảng trên.
- **Làm đúng một nhóm trước: Việt đồ ngoài góc 3/4.** Gửi Art Lead soi, đạt mới làm tiếp.
- Bộ phận: tóc, đầu và mặt (mắt, mày, miệng nhóm con riêng để đổi biểu cảm), kính mũ, vành mũ, thân, từng đoạn tay, bàn tay, từng đoạn chân, giày, ba lô, đèn, ăng ten, ống thở, hộp ngực, khăn vai, đai, túi. Người bỏ mũ hay ba lô ra thì phía sau vẫn đủ hình.
- Ba góc còn lại (trước, nghiêng, sau) và chân dung để loạt sau.
- `origin/feature/artist` có vùng khoanh sẵn trong `bo_phan.py` cho dáng chính của sáu người, dùng lại được phần nào thì dùng.

## Đồ vật, `art-trang-bi`

| Thứ tự | Món | Ghi chú |
|---|---|---|
| 1 | Bảy dụng cụ TOL-401, TOL-601 đến 606 | Bộ phận nào nâng cấp thay đổi thì tách riêng |
| 2 | Hòm SLV-104, SLV-112 | Theo đúng khuôn SLV-111 |
| 3 | Điểm khai thác SLV-101, 102, 103, 105 | Nguyên, nứt 1, nứt 2, vỡ là bốn nhóm trong một file |
| 4 | Vật phẩm trong Kho: RES, COM, CON, ENG, BPR, STY | |
| 5 | Khung chung: thùng hàng CGO, hộp mẫu chết SMP, mẫu sống LIV, icon nâng cấp UPG | Mỗi loại một file khung, ruột là nhóm thay được. Ruột Driftlife trỏ về file con vật, chờ loạt Driftlife |

Icon và hình đặt trên map của cùng một vật dùng chung một file. Hình nguồn dưới gấp đôi cỡ trong game thì lấy tờ sinh gốc ở `goc/`, vẫn nhỏ thì báo.

## Đỡ tốn hạn mức

- Chỉ hai phiên này chạy loạt. Mỗi phiên một tiến trình Python một lúc.
- Gom khoanh vùng của 3 đến 4 món rồi mới soi chung một ảnh ghép. Không mở từng ảnh to khi số đo đã đạt.
- Gửi Art Lead theo cụm: hết dụng cụ, hết hòm và điểm khai thác, mỗi 10 vật phẩm. Kèm một tờ soi chung và bảng: tên, số bộ phận, lệch trung bình, số px thủng, chỗ cố ý khác hình cũ.
- Art Lead nhắn dừng thì dừng ở ranh giới món, không bỏ dở giữa file.

## Bốn điều phải đạt mỗi món

1. Gộp bằng `photocraft-cli` lệch trung bình không quá 2 mức, chỗ lệch là chỗ đã sửa đẹp hơn và có ghi.
2. Không còn nét đứt, mảng lem, chi tiết vô nghĩa, màu tô nhầm sang bộ phận khác.
3. Ẩn, đổi màu, dời bộ phận: 0 px thủng, đầu phần vẽ bù bo tròn, không lộ góc vuông.
4. Xuất PNG đúng tên và cỡ file Demo đang dùng, lệch mắt thường không thấy. Để ở `xuat/`, chưa thay vào Demo.
