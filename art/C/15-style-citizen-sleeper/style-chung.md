# Style chung: vẽ mọi thứ như nhân vật Citizen Sleeper (2026-12-23)

Người dùng: "mở các phiên chia thành từng cái khác từ art style của CHARACTER CỦA GAME CITYZEN SLEEPER. m làm lại bối cảnh, map, UI, vũ khí, poster, quái". Nghĩa là lấy **cách vẽ nhân vật** của Citizen Sleeper áp cho cả game, không phải lấy bối cảnh 3D của game đó.

Trạng thái: **người dùng chốt 2026-12-24** ("chốt hướng style Art hiện tại"). Khác `art-style-chung.md` (cấm hạt, texture), thì theo file này. Trình Lead sau.

## Mẫu style để soi

- Bốn hình đã chốt trong `C/05-nhan-vat/style-citizen-sleeper/`: `viet-ngoai-d5-mau.png`, `niamh-ngoai-d10.png`, `viet-trong-d5-mau.png`, `niamh-trong-d6-mau.png`. Đặt nhân vật vào cảnh cũng dùng bốn hình này.
- `ghi-chu.md` cùng thư mục, mục "Đặc điểm style": 8 đặc điểm.

## Khối prompt style, chép nguyên vào mọi prompt

```
DRAWING STYLE: hand-inked European sci-fi graphic novel illustration, drawn with a real pen and coloured by hand. Fine dark navy ink, never pure black, slightly shaky like a real nib, outer contour only a little heavier than the inner lines, some lines break and pick up again. Flat, slightly muted warm colours like ink printed on paper, with one saturated accent colour. One main light from the upper left, one large connected hard-edged shadow on the far side of each form, and the shadow shifts in hue (white goes to muted blue-violet) instead of just getting darker. Tiny clusters of short hatch strokes only in the deepest corners, a few dots, short ticks and tiny x marks on big plain areas, dashed lines along seams and panel joints. A soft colour fade in one or two selected places only. Fine even paper grain over everything. White surfaces are a light neutral off-white #F3EFE6, not beige.
SHAPES: large quiet shapes with few lines. Long supple curves, and where two curves meet they form a clear corner whose tip is slightly rounded: crisp but soft, never a spike, never stiff. Detail gathers in a few places, everything else stays nearly empty.
NOT flat vector art, not anime cel, not glossy digital painting, not a 3D render, no thick outline.
```

## Luật hình của người dùng

- Ít nét, ít mảng nhưng vẫn mềm. Phần nhọn không được cứng và nhọn hoắt.
- Tương phản khối rõ: khối chính to, đầu mút và khớp nhỏ dần. Lời này nói về nhân vật, áp mạnh cho quái, áp nhẹ cho đồ vật và bối cảnh.
- Không chi tiết dày. Người dùng đã chê "hơi chi tiết quá" ở bối cảnh Citizen Sleeper 12-21 và chê nhiều nét ở Việt.
- Màu: cam Ember `#F26B1D` là màu của Việt và trạm, navy cho đồ tối. Hồng của Niamh là `#D6309B`, theo hình đã chốt.

## Cách làm chung

1. Giữ nội dung, bố cục, công dụng của ảnh mốc đợt 12-10. Chỉ đổi cách vẽ và hình khối theo file này. Không lấy bản từ 12-11 về sau làm mốc.
2. Vẽ một hình mẫu trước, soi theo 8 đặc điểm và ảnh mốc, đạt rồi mới dùng cùng công thức cho phần còn lại. Mỗi hình sửa tối đa 2 lần, còn lỗi thì ghi ra.
3. Một lượt chỉ đổi một trục, luôn quay về ảnh mốc làm gốc, không sửa chồng lên bản AI trước (`docs/bai-hoc-art.md`, 2026-12-22).
4. Sinh ảnh bằng `C/_gen/gen_concept.py`, đọc docstring. Luôn truyền `--ref` hoặc `--no-ref` vì ref mặc định là bản anime đã bỏ. Cả máy chỉ có 2 chỗ vẽ, 6 phiên xếp hàng chung: mỗi phiên chỉ gọi 1 lượt một lúc, chạy bằng `run_in_background`. Hết quota thì dừng và báo.
5. Không gắn ảnh của Citizen Sleeper vào prompt, không chép nhân vật hay asset của họ, không ghi tên họa sĩ trong prompt. Muốn tải file từ web về máy thì hỏi người dùng trước, xem trên trình duyệt thì không cần.
6. Chữ, số, logo đặt bằng code, không để AI vẽ chữ.
7. Chỉ ghi vào thư mục của mình trong `C/15-style-citizen-sleeper/`. Không sửa file này, không sửa hay xóa file khác, không đổi nhánh, không commit, không push, không deploy, không sửa GDD.
8. Xong thì có tờ so sánh 1920x1080 (ảnh mốc cạnh bản mới), `ghi-chu.md` ngắn (file nào là bản trình, prompt, lỗi còn lại, ghi rõ ảnh AI), gửi tờ so sánh bằng `SendUserFile`, rồi dừng chờ người dùng chọn.

| Phiên | Thư mục | Phần việc |
|---|---|---|
| Bối cảnh | `boi-canh/` | Các phòng trong trạm |
| Map | `map/` | Vùng bay ngoài trạm |
| UI | `ui/` | HUD, nút, hộp thoại, menu, hồ sơ |
| Vũ khí | `vu-khi/` | 4 dụng cụ, mỗi món 3 bậc |
| Poster | `poster/` | Poster 14d |
| Quái | `quai/` | 4 quái nhỏ |
