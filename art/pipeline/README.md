# Pipeline gen asset bằng Codex ImageGen

Dựng ngày 2026-12-02. Claude chuẩn bị dữ liệu, điều phối và kiểm kỹ thuật. Codex trên máy tạo ảnh. Người duyệt style, reference và từng asset. **Chưa gen ảnh nào bằng pipeline này.**

Cần Windows, Python 3.12 có Pillow và PyYAML, app Codex đã đăng nhập bằng ChatGPT. Chạy mọi lệnh ở gốc repo.

## Đã xác minh (2026-12-02)

| Mục | Kết quả | Bằng chứng |
|---|---|---|
| Codex CLI | 0.171.0-alpha.13.2, đi kèm app desktop, không có trong PATH. Script tự tìm bản mới nhất, hoặc đặt biến `CODEX_EXE` | `codex --version` |
| Đăng nhập | ChatGPT. Script bỏ `OPENAI_API_KEY`, `CODEX_API_KEY` khỏi môi trường và dừng nếu không phải đăng nhập ChatGPT | `codex login status` |
| `gpt-6-luna`, low | Có trong catalog và thấy tool `image_gen__imagegen`. **Chưa từng gen ảnh trên máy này** | `codex debug models`, 2 câu hỏi chữ không gen ảnh |
| `gpt-6.2-sol`, medium | Có trong catalog. Sol đã gen 192 ảnh (152 low, 40 medium) | Đối chiếu phiên trong `~/.codex` |
| Ảnh tham chiếu | Truyền qua `referenced_image_paths`, 124 lệnh cũ đã dùng | File phiên trong `~/.codex/sessions` |
| Nền trong suốt | Tool có tham số `transparent_background`. **Chưa lệnh nào bật**, nên 0/199 ảnh cũ có alpha | Như trên |
| Lấy ảnh | Codex lưu ở `~/.codex/generated_images/<thread id>/`. Script lấy thẳng từ đó | 199 ảnh cũ |
| `--ignore-user-config` | Vẫn thấy tool. Đầu vào của câu hỏi thử giảm từ 22.092 xuống 18.069 token. Chưa thử cùng lượt gen thật | 2 câu hỏi chữ |
| Credit | Log 2026-12-01 18:33 báo `out of credits`. Ngày 2026-12-02 câu hỏi chữ chạy được. **Chưa biết còn đủ cho ImageGen không** | Log `sf2-ai-v11.log`, câu hỏi thử |
| Model ảnh, mức quota tốn | `unknown`, Codex không báo | |

Job chạy trong thư mục tạm ngoài repo, nên không nạp `AGENTS.md` (tốn token). Sandbox `workspace-write` chỉ cho ghi ở thư mục tạm đó. Sau mỗi lượt, pipeline đọc lại lệnh gọi tool để kiểm reference có được truyền thật không và đếm số lượt gọi. Cập nhật Codex thì kiểm lại bảng này. Định dạng file phiên không có tài liệu chính thức. Nếu nó đổi, `references_passed` sẽ là `unknown`.

## File

| File | Nội dung |
|---|---|
| `config.yaml` | Model, giới hạn, spec từng nhóm |
| `art-bible.md` | Style trong prompt và trạng thái duyệt |
| `references/` | `reference-index.json` và bản gốc đã duyệt trong `master/` |
| `templates/` | Prompt gốc và phần riêng của 6 nhóm |
| `manifests/assets.jsonl` | 10 asset pilot (8 icon, 2 prop), mỗi dòng có `source` |
| `jobs/completed/` | Mỗi lượt gọi: prompt, reference hash, model, token, lệnh gọi tool, kết quả |
| `output/` | `raw`, `review`, `rejected`, `logs`. **Chỉ nằm trên máy này, không vào git, phải tự sao lưu** |
| `reports/` | Báo cáo review. Contact sheet PNG không vào git |

## Lệnh

Mẫu: `python art/pipeline/scripts/pipeline.py <lệnh>`. Lệnh nhận nhiều ID thì bỏ trống ID nghĩa là tất cả.

| Lệnh | Việc |
|---|---|
| `validate`, `status` | Chỉ đọc. `validate` trả mã 1 khi sai cấu trúc. Mục `CHẶN` không làm đổi mã |
| `prepare [ID...]` | Ghi job và file prompt vào `jobs/pending/` |
| `generate [ID...]` | Mặc định dry-run. `--execute` mới gọi Codex. `--limit N` chỉ hạ trần. `--fallback` dùng Sol và bắt buộc kèm ID |
| `ingest ID [--file ảnh]` | Nhập ảnh chạy tay, hoặc dò lại lượt bị ngắt mà không gọi Codex |
| `process [ID...]` | Crop theo alpha, padding, thu nhỏ, kiểm kỹ thuật. Không phóng to, không sửa raw |
| `review [ID...]` | Contact sheet cạnh reference, trang cỡ thật 1:1, báo cáo |
| `approve ID --by tên`, `reject ID --reason lý do [--fail palette outline]` | **Người** chấm phần nhìn |
| `reset ID --reason lý do` | Cho gen lại asset lỗi, bị loại hoặc bị ngắt. Số lần thử giữ nguyên |
| `approve-ref ID --by tên` | **Người** duyệt reference. Chép vào `master/` và khóa hash |
| `split ID --by tên` | Cắt sheet sau khi **người** kiểm thứ tự ô |
| `export [ID...]` | Chỉ chép asset `approved`, không bao giờ ghi đè |

Claude không tự chạy `approve`, `approve-ref`, `split`, không tự đổi `status: approved` hay `pilot_approved`, trừ khi người dùng yêu cầu rõ.

## Quy tắc khi gen

- Batch chạy tuần tự. Dừng khi chạm trần lượt gọi, gặp lỗi quota, asset lỗi, hoặc reference không được truyền.
- Trần được kiểm giữa các job. Codex được yêu cầu gọi tool đúng một lần. Nếu nó gọi nhiều hơn thì lượt thừa vẫn được tính, nhưng job cuối có thể vượt trần.
- Lỗi quota mà không có ảnh: trạng thái `blocked_quota`, không tính là một lần thử, `calls` vẫn tăng. Lần `generate --execute` sau sẽ chạy tiếp.
- Bị ngắt: dòng ở lại `generating` và không tự chạy lại. Chạy `ingest ID` để dò ảnh. Chỉ `reset` khi đã chắc không có ảnh.
- Có nhiều ảnh: người chọn một ảnh bằng `ingest ID --file`.
- Đã có kết quả cùng fingerprint và chưa bị loại thì không gen lại.
- Không tự đổi sang Sol, không gọi API trả phí.

## Chạy pilot

1. Chốt camera với Lead. Cỡ icon, prop và `scale_rules` đã điền ngày 2026-12-02, xem mục Cỡ ảnh.
2. Xem 5 reference `proposed`. `ref_prop_01` là tờ nhiều ô, nên cắt riêng hình chính thành file mới, rồi sửa `path` và `sha256`. Sau đó chạy `approve-ref` cho từng ảnh sẽ dùng.
3. Duyệt Art Bible: đổi `status`, `approved_by`, `approved_at`. Muốn đổi luôn tên version thì đổi ở Art Bible, config, reference và manifest.
4. Chạy `validate` tới khi hết dòng `CHẶN`. Chạy `prepare` rồi đọc vài prompt trong `jobs/pending/`.
5. **Gen thử đúng 1 ảnh:** `generate icon_res_101_hull_shard --execute --limit 1`. Kiểm Luna gen được ảnh, `references_passed` là `true`, rồi chạy `process` và `review`. Không có alpha thật thì dừng, chưa chạy tiếp.
6. Chạy `generate` để xem danh sách, rồi `generate --execute` cho 9 asset còn lại.
7. Chạy `process`, `review`, rồi người chấm `approve` hoặc `reject`.
8. Chạy `status`. Mục tiêu nội bộ là ít nhất 8/10 đạt ngay lượt đầu và không lỗi hệ thống về camera hay style. Đạt thì người đổi `pilot_approved: true`. Không đạt thì sửa Art Bible hoặc reference trước.

Muốn chạy tay thì đặt `execution_mode: manual_until_verified`, chạy `prepare`, dán file `.prompt.txt` và đính kèm reference vào Codex, rồi `ingest ID --file ảnh`. Chạy xong đừng sửa spec trước khi ingest.

## Cỡ ảnh

Người dùng đồng ý ngày 2026-12-02. Import prop vào Unity với Pixels Per Unit 432.

| Asset | Khung | Phần hình tối đa | Cỡ phần hình ở 1080p | Nguồn |
|---|---|---|---|---|
| Icon | 256 x 256 | 224 px | 56 px (cả khung 64 px) | Giả định 64 px theo bản nháp `art/C/09-icon`, GDD đã tra không có cỡ ô |
| Thùng phế liệu | 288 x 288 | 256 px (0,59 u) | 64 px | Giả định, GDD đã tra không có cỡ thùng |
| Dụng cụ khai thác | 224 x 224 | 192 px (0,44 u) | 48 px | `art/C/11-vu-khi-trang-bi/ngon-ngu-thiet-ke.md` mục 4.1 (0,45 u) |

Prop mới phải có `target_size` trong manifest, thiếu thì bị chặn. Mỗi cạnh khung bằng số u của phần hình nhân 432, cộng 2 lần padding, rồi làm tròn tới bội số của 4. Cỡ tính theo khung bao, nên vật vẽ chéo sẽ có thân thật dài hơn. Dụng cụ trong pilot chỉ để thử style, pivot đáy giữa là tạm, dev đặt lại vào điểm cầm tay.

## Sheet nhiều asset

Chỉ thử sau pilot, với icon hoặc prop nhỏ, bắt đầu từ 2x2. Thêm một dòng manifest cùng category, style và `transparent: true`, có thêm `"grid": [2, 2]` (cột, hàng) và `"cells"` gồm 4 asset ID theo thứ tự trái sang phải, trên xuống dưới. Dòng sheet vẫn cần `subject` và `variant`, nhưng prompt sẽ lấy từ các ô. Các ô phải đang `pending` và chưa gen lần nào. Cỡ lấy theo từng ô, nên với prop thì mỗi ô cần `target_size`, dòng sheet thì không.

`split` dừng khi không có alpha, có hình chạm đường cắt hoặc có ô trống. So `đạt mỗi lượt gọi` trong `status` trước khi dùng sheet nhiều hơn.

## Test

`python art/pipeline/scripts/test_pipeline.py`. 45 test dùng backend giả và ảnh fixture, không gọi Codex. Các test này không chứng minh ImageGen thật chạy được, phần đó phải chờ bước 5 của pilot.

## Giả định và điểm cần chốt

| Điểm | Ghi chú |
|---|---|
| Dùng ảnh AI làm asset cuối | `art/ke-hoach-to-chuc.md` mục 4 ghi "AI không vẽ asset cuối trong game". Pipeline này đi ngược câu đó, cần chốt trước khi `export` |
| Camera | Artist chọn isometric, Lead chốt top-down 45 độ. Gen trước khi chốt có thể phải làm lại |
| Icon | Tab Assets ghi "Icon vector", còn ImageGen tạo PNG |
| Cỡ | Ô icon 64 px và thùng 0,59 u là giả định, chờ gd-ux và gd-quan. 4 nhóm ngoài pilot còn TBD |
| Reference | Chưa có ứng viên cho `character` và `ui`. Không đề xuất `ref-3-style.webp` vì có ảnh chụp game khác |
| Thư mục export | Không thấy The-Novent trên máy này. Artist 2D hoặc dev điền `engine_asset_directory` sau |
| Ảnh và git | Chưa chọn phương án A hay B ở `ke-hoach-to-chuc.md` mục 5, nên `output/` để ngoài git |
