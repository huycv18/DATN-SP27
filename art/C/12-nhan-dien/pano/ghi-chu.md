# Pa-nô in 1200 x 1700 mm

Người dùng yêu cầu 2026-12-25: "t cần 1 pano 1m2x1m7 sắp xếp bao gồm logo, poster 40x60, hệ thống nhân vật, UIUX và bối cảnh", rồi đưa ảnh mẫu một pa-nô khác: "đây sắp xếp như này. m nhớ cái nhân vật có tiểu cảnh ấy. thì xếp và đưa vào đây nhé". Bản v2 theo ảnh mẫu, chưa duyệt.

| File | Là gì |
|---|---|
| `pano-1200x1700.pdf` | File in, đúng khổ, chữ vector, 39,5 MB. Không commit vì nặng, chạy lại script là ra |
| `pano-xem.png` | Ảnh xem trước 50 dpi. Không commit vì có poster mang logo Funtap, chỉ giữ trên máy |
| `dung.py` | Dựng lại cả hai: `python -X utf8 dung.py`. Thử màu nền: `python -X utf8 dung.py cam=#E8661C` |

`v1/` (bố cục trước ảnh mẫu), `tam/`, `pano.html` chỉ ở máy, không commit.

## Hình đang dùng

| Phần | Nguồn trong `C/` |
|---|---|
| Logo | `08-ui-art/logo/lead/the-novent-logo.png`, phóng 4 lần và siết mép, không đổi hình |
| Poster | `12-nhan-dien/poster/dien-anh/14c-bai-xac-tau-funtap.png`, đúng 400 x 600 mm, viền sáng nằm ngoài khổ |
| Hai người chơi | `do-ngoai-hai-nguoi-chot-10`, `turnaround-viet-v3`, `turnaround-niamh-v3` |
| Dải tiểu cảnh | Bộ `theo-keo` ở `16-concept-art-v2/boi-canh-roi/`, cảnh Việt và Niamh lấy `-v2`. Sáu cảnh cùng một thước |
| Cột trái | `menu-v6`, `thoai-v5`, `cai-dat-v6`, bốn màn chơi cắt từ `18-ui/figcraft/trang-2, 3, 4` (bộ cũ font Montserrat) |
| Cột giữa | `n1-bai-xe-v7`, `t3-cang-v4`, `t2-xuong-v4`, `n2-vuong-mien-da-v4`, bản không tối rìa vì in ra sẫm hơn màn hình |
| Cột phải | `18-ui/figcraft/nen/tram-xong.webp`, bốn Driftlife, sáu trang bị, mười hai vật phẩm |

## Trước khi in

- File màu RGB, chưa có phần xén. Hỏi nhà in có cần CMYK và phần xén không. Nền tím dễ lệch màu khi in, nên in thử một mảnh.
- Poster sinh ở cỡ 1024 x 1536 rồi phóng lên, nên nét thật ở khổ 40 x 60 cm chỉ khoảng 65 dpi. Các hình khác từ 91 dpi.
