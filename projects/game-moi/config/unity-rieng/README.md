# Bảng chỉ có ở bản Unity

Sáu bảng này Hào lập khi làm bản Unity, vì ở bản web chúng nằm trong mã chứ không trong CSV. Từ GD-223 nguồn chuẩn là thư mục này. Sửa ở đây rồi chạy `node projects/game-moi/tools/xuat-unity.mjs <tên bảng>`, không sửa bản trong Unity.

| Bảng | Nguồn của số và chữ (bản web 130) |
|---|---|
| `Dialogue` | Thứ tự câu, người nói, nét mặt: `greybox-web/src/data/thoai.mjs`. Chữ của câu nằm ở `strings/strings.tsv` |
| `Equipment` | Tên và bản vẽ của dụng cụ: `gdd/he-thong/vat-pham.md`. `IsKey`, `IsStarting`, `Color` do bản Unity đặt |
| `GameRule` | Số lẻ nằm trong mã web: `src/game/so-tam.mjs` (Hạng cảng, hồi Dash, Suit), `src/game/index.mjs` (seed chuyến đầu), `src/trade/so-tam.mjs` (Waste). Mục GDD ghi ở cột `Note` |
| `Milestone` | `MOC` trong `greybox-web/src/game/so-tam.mjs`, theo `gdd/he-thong/cot-truyen.md` |
| `RecipeOutput` | Công thức cho ra món nào: `gdd/he-thong/vat-pham.md`. Công thức ở `chuong-1/Ingredient.csv` chỉ có đầu vào |
| `Room` | `KHOANG` trong `greybox-web/src/game/so-tam.mjs`, theo `gdd/he-thong/tram-va-cang.md` A3, A4, A8 |

`them/`: dòng thêm vào bảng chung ở `chuong-1` chỉ cho bản Unity. Giờ có `QST-FIZZO`, `QST-DOBU` (GD-195, GD-198), vì ở web chúng nằm trong `src/game/fizzo.mjs`.
