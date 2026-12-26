# Đợt 50: phối hợp bản 122 (2026-12-26)

Lead: "thế thì cứ làm luôn bản 122 tăng tốc độ nhanh lên làm nhiều phiên cùng lúc đi". Tin dừng trước đó hết hiệu lực. Bản 121 vẫn đóng và lên Artifact trước, từ commit, không lấy file trên đĩa.

## Chia việc, mỗi file một người giữ

| Phiên | Việc | Đề | File giữ |
|---|---|---|---|
| Dev 5 | Ba cú khựng: ra khỏi Cinder, ra bến chuyến đầu, tới cửa Cinder | `dot43-muot.md` | `nong`, `dan`, `than`, `cuon`, `phu-nap`, phần soạn cảnh trong `render.mjs` |
| Dev 1 | Bóng ban đêm khu Giữa rõ hơn, thay hình mảnh trôi khi có ART-82 | `dot47-tang-giua-va-bong.md` | `lop`, `hinh`, `song-sau`, `VisualDepth.csv`, phần bóng trong `render.mjs` |
| Dev 6 (mới) | Gói nhẹ: gộp file trùng, thư viện 3D, cổng chặn hình thừa, thời gian tới Home | `dot49-nen-tai-nguyen.md` việc 3, 4 | `artifact/gom.mjs`, `artifact/mot-file.mjs`, `thu-vien/` |
| art-bai-vo | ART-81: hình đèn nửa cỡ, cắt mép sàn, vách, vật | `dot49` việc 1, 2 | `tools/canh/`, `anh/canh/`, phần cảnh trong `bang-anh.json` |
| Art Lead, art-trang-bi | ART-82: 16 mảnh vỡ trôi. Sau đó hình quá cỡ | `dot47` cuối file, `dot49` việc 5, 6 | `art/`, `anh/L2-*` mới |
| Tech Lead | Đóng 121, rồi ghép 122, thử trên đúng gói, đăng | | `ban-tin.json`, `da-dang.json` |

Cần sửa file người khác giữ thì nhắn người đó một câu, không tự sửa.

## Không ai chờ máy

- Trong lúc làm, đo để so sánh thì chạy bản cũ và bản mới liền nhau, xen kẽ, cùng điều kiện. Không xin máy yên, không bắt ai dừng.
- Chỉ một lần máy yên: Dev 5 đo bảng chính thức trên gói 122, khoảng 12 phút, sau khi đã đăng.
- Chụp ảnh lúc nào cũng được. RAM trống dưới 2 GB thì tắt bớt Edge của mình trước.
- Tắc quá 10 phút vì chờ phiên khác thì nhắn GDM ngay.

## Ghép và đóng

- Commit nhỏ, chỉ phần của mình, phép kiểm liên quan đạt. Hai người cùng sửa `render.mjs` thì commit đúng đoạn của mình.
- `anh/canh` đổi hình thì đổi một lượt cả bộ, không để nửa mới nửa cũ trên main.
- Phần nào đạt thì vào 122. ART-82 hay một cú khựng chưa xong thì không giữ cả bản lại, để 123.
- GDM duyệt: ảnh trước và sau của hình đèn, tờ 16 mảnh vỡ, ảnh mảnh trôi trong game.
