# Đợt 51: tăng tốc, sáu việc song song (2026-12-26)

Lead: "tiếp tục triển khai và tăng tốc triển khai". Tech Lead chia việc và ghép. Không đổi luật chơi, không đổi số đã khóa.

## Chia việc, mỗi nhóm file một người giữ

| Phiên | Việc | Xong khi | File giữ |
|---|---|---|---|
| Dev 5 | 1. Nền phòng C2 về trễ tới một giây khi máy quá tải. 2. Bay tới cửa Cinder khi không card, còn 61 tới 84 ms. 3. Từ Cinder ra ngoài: xem áng chừng một lượt là đã hết khựng chưa | Bóp CPU 4 lần trong Edge mà vẫn 0 khung thiếu sàn. Khung dài nhất tới cửa Cinder dưới 50 ms | `render/`: `nong`, `dan`, `than`, `cuon`, `phu-nap`, `render` |
| Dev 6 | Mở trang tới Home nhanh hơn 25% ở 20 Mbps. Home đang chờ tám hình nhân vật 1,35 MB và 2,7 MB mã, trong khi chỉ cần một bộ | Từ khoảng 5,4 giây xuống 4 giây, máy chủ thử không nén. Vào Home vẫn đủ hình, phép kiểm splash vẫn đạt | `main.mjs`, `splash.mjs`, `index.html`, `artifact/`, `nhan-vat/index.mjs`, `nhan-vat/hinh-2d.mjs` |
| Dev 4 | 1. Cài đặt: có mức Tự động ở Chất lượng hình để quay về. 2. Xưởng: danh sách bên trái dùng hình dụng cụ mới. 3. Chữ 125% không tràn ở Kho, Shop, Xưởng, Sổ tay, Báo cáo. 4. Lỗi mở trang nói tiếng Việt, không hiện "Failed to fetch" | Ảnh trước và sau từng màn, ở chữ 100% và 125% | `ui/`, `tools/`, `data/cai-dat.mjs`. Chữ lỗi ở `main.mjs` thì gửi Dev 6 |
| Dev 3 | Săn lỗi: cho người máy chơi trọn chương trên đúng dữ liệu game đang chạy. Bộ test hiện dùng map đóng băng không có hình dáng thật, nên lỗi hai đàn trùng mã lọt qua. Bắt: lỗi mã, NaN, trùng mã, kẹt, vật ngoài viền, tiếng kêu dồn | Danh sách lỗi có cách dựng lại, sửa ngay lỗi trong file mình giữ. Có phép kiểm chạy dữ liệu thật dưới 60 giây | `map/`, `creature/`, `hazard/`, `test/choi-chuong.mjs`, `test/bot.mjs` |
| Dev 1 | Chặn tiếng kêu dồn: một tiếng ngắn cùng loại quá 8 lần mỗi giây là bất thường, phải tự giảm và ghi cảnh báo. Rà mọi chỗ phát tiếng bằng cách so khung trước với khung này, đổi sang nghe sự kiện nếu có. Âm lượng tổng không vượt mức khi nhiều tiếng chồng | Dựng lại lỗi 28 tiếng mỗi giây thì tai không còn nghe rít. Khoan, cưa, Oxy cảnh báo vẫn kêu đủ | `am-thanh/`, `tools/am-thanh/` |
| Dev 2 | Vũ khí bậc 2 cầm trên tay đúng hình 3D bậc 2, theo hình Art đã có ở `art/C/20-vu-khi/bac-2/`. Đổi bậc ở Xưởng là đổi trên tay ngay | Ảnh trong game bảy món, bậc 1 cạnh bậc 2. Tay vẫn khóa đúng chỗ nắm | `nhan-vat/vu-khi.mjs`, `nhan-vat/dung.mjs`, `nhan-vat/khoi.mjs` |

Cần sửa file người khác giữ thì nhắn người đó một câu kèm đúng dòng cần đổi.

## Cách làm nhanh

- Đạt phần nào commit phần đó ngay, gửi Tech Lead mã và một dòng kết quả. Không gom, không đợi đủ cả việc.
- Chỉ chạy phép kiểm liên quan. Trọn bộ là việc của Tech Lead lúc ghép.
- Lead bảo đo áng chừng thôi: một lượt trước, một lượt sau, chạy liền nhau. Không xin máy yên, không đo lại cho đẹp.
- Script mở Edge phải tự tắt Edge kể cả khi lỗi, và có giới hạn 90 giây. Để sót Edge chạy ngầm là làm chậm cả nhóm.
- Vướng quá 10 phút thì nhắn Tech Lead kèm chỗ vướng.
- Không có dòng dở trên đĩa quá 30 phút: commit, hoặc lưu patch rồi trả file.
- Tech Lead ghép và đưa lên Artifact, HTML mỗi khi có phần Lead nhìn thấy hoặc nghe thấy được.
