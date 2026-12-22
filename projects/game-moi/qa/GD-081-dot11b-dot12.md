# Kết quả QA: GD-081 game-moi - nghiệm thu đợt 11b và đợt 12 (2026-12-23)

Kết luận: **TRẢ LẠI** - đợt 11b đạt, luật Sơ cứu trong `gdd/` đã sạch, nhưng `strings/strings.tsv` (file dev nạp chữ) còn luật cũ và `book/phan-2` chưa sửa.
Môi trường: nhánh `claude-g15`, commit 1e196b6, Node của VS Code. `tools/validate-gdd.mjs` 0 lỗi (10 file, 391 ID). `tools/selftest.mjs` 45 ĐẠT.

## Theo tiêu chí
| # | Tiêu chí | Kết quả | Bằng chứng |
|---|---|---|---|
| 1 | L1 tới L11 và M1, M2 của đợt 11, 11b | Đạt | grep "hình thoi" chỉ còn câu phủ định và lịch sử. Không còn "357 px", "trong 17,8 u ngang", "14,1 u dọc mặt đất", "1514". `ky-thuat.md:363` ghi TOL-102, `ky-thuat.md:270` raycast bỏ qua sinh vật cảnh. Hướng hàng cảng nay đã Lead chốt (`DECISIONS.md:564`), `ux-ui.md`, `ky-thuat.md`, `tram-va-cang.md` đã theo |
| 2 | S1 tới S6 của đợt 12 | Đạt | `00-khung-game.md` K27 và C6, `combat-driftlife.md:548`, `map.md:562`, `vat-pham.md:582`, `nguoi-choi.md` ("từ 27"), `chuyen.json:252` ("trong 9 giây đầu") |
| 3 | 8 TSV có Sơ cứu khớp `nguoi-choi.md` | Đạt, trừ Q3 | Player 6, 8, 11, 12, 26, CORE LOOP 22 và 44, Assets 7 và 28, AUDIO 16, Event Tracking 16, 75, 76, Tutorials 35, WIREFRAME 24 và 30, MVP 28: F, 3 giây, 1,5 u, từ 60 Oxy, nửa Oxy, đồng hồ không dừng, điều kiện hủy đều khớp `nguoi-choi.md:105, 168, 310 tới 315, 362 tới 365` |
| 4 | Không còn luật cứu cũ trong `gdd/` | Đạt | Các chỗ "chia Oxy" còn lại là chia cho đồng đội còn tỉnh, hoặc "đồng hồ dừng" của Giữ chỗ khi rớt mạng |
| 5 | Không còn luật cứu cũ trong `strings/` | **Không đạt** | Q1 |
| 6 | Không còn luật cứu cũ trong `book/` | **Không đạt** | Q2 |
| 7 | Không còn luật cứu cũ trong `wiki/` | Đạt | grep "chia Oxy", "30 Oxy", "Sơ cứu" trong `wiki/index.html`: 0. Wiki không có nội dung cứu người, bản sinh từ 2026-11-27 |

## Lỗi
| # | Mức | File và dòng | Thực tế | Mong đợi | Ai sửa |
|---|---|---|---|---|---|
| Q1 | nặng | `strings/strings.tsv` dòng 174, 148 | `tut.t34` còn "Giữ {share} để chia Oxy cho bạn" (luật cũ). Thiếu `prompt.first_aid`, `prompt.first_aid_low`, `toast.aided`, `lbl.being_aided`. `lbl.being_shared` không còn trong `ux-ui.md` | Khớp bảng strings `ux-ui.md:635, 636, 649, 760, 786` (303 khóa trong md, 300 trong tsv, lệch đúng 1 chuỗi) | gd-ux |
| Q2 | vừa | `book/phan-2/02-nguoi-choi.md:82, 138, 256`, `03-map-va-chuyen.md:125, 141, 151`, `04-combat-driftlife.md:131`, `08-co-op-va-luu.md:200` | Sách còn cứu bằng chia Oxy (trùng S8 đợt 12, chưa làm) | Sơ cứu. Riêng `08:200` đúng nếu khách còn tỉnh, soát khi sửa | GDM giao |
| Q3 | nhẹ | `gdd/sheet/Assets.tsv:28` so với `nguoi-choi.md:429`, `ho-so-nhan-vat.md:233` | Sheet: vòng 3 giây quanh người cứu. GDD: vòng nạp quanh người Ngạt | Một chỗ đặt vòng. Sheet là bản Lead sửa tay nên GDD theo Sheet | gd-character |
| Q4 | nhẹ, ngoài Sơ cứu | `gdd/sheet/Assets.tsv:7` | "17 clip x 3 hướng vẽ = 51 bộ", `ho-so-nhan-vat.md:218` ghi số hướng chưa chốt, đề xuất 2 hướng (trùng S7 đợt 12) | GDM xác nhận số hướng hoặc ghi "chưa chốt" trên tab | GDM |

Sửa Q1 và Q2 là ĐẠT. Q3, Q4 không chặn.

## Bỏ qua
Không có build. Không chạy `doi-chieu-sheet` và không đọc Sheet thật (đợt này không dán). Không chạy lại sim (brief: chỉ gd-tech chạy), số sim đợt 12 đã được chạy lại độc lập ở `production/reports/2026-12-20-qa-dot11.md`. Script `.py` không chạy được trên máy này.

## Vòng 2 (2026-12-23)

| Lỗi | Kết quả | Bằng chứng |
|---|---|---|
| Q1 | Hết | gd-ux xuất lại `strings/strings.tsv`. Đối chiếu bảng strings `ux-ui.md`: 306 khóa hai bên, 0 thiếu, 0 lệch, 0 thừa. `ux/kiem-ux.mjs` 0 lỗi (gd-qa chạy lại) |
| Q2 | Còn | `book/phan-2` chưa sửa, chờ GDM giao |
| Q3 | Hết | `nguoi-choi.md:429`, `ho-so-nhan-vat.md:233` ghi vòng quanh người cứu, khớp `Assets.tsv:28` |
| Q4 | Còn, không chặn | Chờ GDM |

Kết luận vòng 2: phần GDD, TSV, strings **ĐẠT**. Còn TRẢ LẠI đúng một việc là `book/phan-2` (Q2, mức vừa, không chặn chấm GD-083).
