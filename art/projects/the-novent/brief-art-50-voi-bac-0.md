# ART-50: gắn vòi đẩy nhỏ vào bộ đồ gốc

Art Lead giao 2026-12-24. Lead chọn "Thêm vòi nhỏ": Việt và Niamh có vòi đẩy nhỏ dưới đáy ba lô ngay từ cấp 0. Luật ở `../projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1.

Mảnh có sẵn: `C/16-concept-art-v2/trang-bi-mac/manh/voi-b0.png`, `phut-b0.png`. Chỗ gắn và cỡ theo tờ `trang-bi-mac/viet-bac-0-1.png`, hàng bậc 0.

## Làm theo thứ tự, đường dẫn tính từ `C/16-concept-art-v2/`

| # | File | Vòi | Lửa |
|---|---|---|---|
| 1 | `nhan-vat/turnaround-viet.png`, `turnaround-niamh.png`, hàng đồ ngoài | Có | Không |
| 2 | `nhan-vat/dang-bay-hai-nguoi.png` và dáng rời `nhan-vat/dang/` | Có | Chỉ ở dáng bay tới, phụt ra từ miệng vòi |
| 3 | `nhan-vat/dang-cam-do-hai-nguoi.png` | Có | Không |
| 4 | `nhan-vat/thao-tac-co-op.png` | Có | Chỉ ở hai cảnh kéo buồng, vì đang đẩy để kéo. Sửa dòng ghi dưới tờ cho khớp |
| 5 | `vanh-dai/sf1-vanh-dai-ngoai.png`, `ghep-thu-gameplay.png` | Có | Có, phụt ra từ miệng vòi |
| 6 | `trang-bi-mac/`: `to-manh-roi`, `viet-bac-0-1`, `niamh-bac-0-1`, `ghi-chu.md` | Không đổi hình | Bỏ chữ "chờ Lead quyết" |

## Luật

- Ghép bằng code. Xoay, nghiêng mảnh theo ba lô. Không sinh lại hình người. Mặt và trang phục giữ nguyên.
- Vòi nằm dưới đáy ba lô, khuất sau thân người thì để khuất. Góc không thấy vòi thì bỏ qua và ghi lại.
- Dáng xiên ghép sai phối cảnh thì được vẽ thêm một góc vòi rời, tối đa 2 lượt sinh.
- Ô nhỏ có hình Việt chỉ để so cỡ ở các tờ khác: không dựng lại.

## Xong khi

- Ở cỡ 108 px (Việt) và 86 px (Niamh) vẫn thấy vòi ở dáng quay lưng và bay tới.
- So điểm ảnh từng tờ: ngoài vùng vòi, lửa và chữ được sửa không đổi điểm nào.
- Hai tờ turnaround và tờ dáng bay ghi "chờ GDM duyệt vòi" cạnh nhãn. Các tờ khác giữ nhãn cũ.
- Cập nhật `ghi-chu.md` của từng thư mục. Không commit.
