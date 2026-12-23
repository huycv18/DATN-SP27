# Brief ART-27 - GPT mặc đồ vũ trụ cho Niamh và Việt từ tranh của Thơ (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-canh-mau`.

**Lời Lead:** "follow artstyle theo hướng file thơ gửi, Giữ chuẩn về tỉ lệ cơ thể, dáng người và khuôn mặt... chỉ thay đổi về trang phục và thêm chút yếu tố còn thiếu về đồ hoạ thôi", "Ý tôi là dùng GPT để gen ảnh ý", "Không đi theo định hướng Art cũ nữa bỏ hết cũ đi".

## Gửi gì cho GPT
- Được gửi đúng hai ảnh: `C/05-nhan-vat/tranh-tho-2026-12-23/niamh.png` và `viet.png`, cùng ảnh GPT tạo ra từ hai ảnh này. Không gửi file PSD, không gửi hình cũ của phòng, không gửi ảnh GPT ở ART-25, không gửi board ref.
- Không ghi tên game, tên nhân vật, tên người trong prompt.
- Để ảnh vào và ảnh ra ở thư mục có đường dẫn không chứa tên tài khoản máy, ví dụ `C:/Users/Public/gen-art/`, vì script tự chèn đường dẫn vào yêu cầu. Xong thì chép về repo rồi dọn các file do mình tạo ở đó.

## Việc
| # | Ảnh | Ảnh gửi kèm |
|---|---|---|
| 1 | Niamh mặc đồ vũ trụ | `niamh.png` là ảnh cần sửa |
| 2 | Việt mặc đồ vũ trụ | `viet.png` là ảnh cần sửa, `niamh.png` là mẫu cách vẽ và mức hoàn thiện |

Làm hai ảnh song song. Prompt viết theo lối **sửa ảnh**, không phải vẽ mới.

## Ý chính của prompt (viết bằng tiếng Anh)
- **Keep exactly:** same face, expression, hairstyle and hair flow, head size, body proportions, silhouette, pose, hand gestures, camera, framing. Same hand-inked line art with varying line weight and same soft-shaded colouring as the reference.
- **Change only:** the clothing becomes a sleek, form-fitting sci-fi spacesuit that follows the body contour. Off-white fabric with bold accent panels, metal neck ring, small chest control unit, utility belt, gloves, boots, compact oxygen pack behind the shoulder. No helmet on the head.
- **Niamh:** accent magenta pink `#D6309B`, small hollow diamond emblem. Finish the flat black gloves into real hands with fingers, same gestures. Finish the pale hair tips.
- **Việt:** accent orange `#F26B1D`, small hollow circle emblem. The reference is a rough colour sketch: keep the same facial features, head tilt, low bun and ink-blue hair, very broad shoulders, narrow waist, long legs, fist on hip, thumb gesture. Clean it up to the finish level of the second image.
- **Avoid:** bulky or puffy suit, normalised anatomy, prettier or different face, 3D or photo look, text, logo, flag. Plain white background.

## Kiểm từng ảnh
Đặt cạnh tranh gốc cùng cỡ thành `so-sanh-niamh.png`, `so-sanh-viet.png`. Nhìn lần lượt: mặt, tóc, cỡ đầu, vai, eo, hông, chân, tay, bàn tay đủ ngón. Lệch mặt hoặc tỉ lệ thì tạo lại từ tranh gốc, không sửa tiếp trên ảnh đã lệch. Tối đa 3 vòng mỗi người.

## Đầu ra
`C/05-nhan-vat/art-27/`: `niamh-eva.png`, `viet-eva.png`, hai ảnh so sánh, thư mục `cac-vong/` có prompt, `ghi-chu.md` ghi "Ảnh AI (GPT), tạo từ tranh của artist". Có vòng 1 là báo ngay, không đợi đủ ba vòng.

## Giới hạn
Không commit, không push. GPT từ chối hoặc hết hạn mức thì dừng và báo đúng dòng lỗi.
