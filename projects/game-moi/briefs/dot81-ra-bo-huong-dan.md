# Đợt 81: rà bộ câu hướng dẫn (GD-181)

Slug: `game-moi`. Lead 2026-12-29 hỏi: "Phần Tutorial và Onboarding sao rồi đã cải tiến gì chưa". Mạch ngày đầu đã làm lại ở GD-166. Đợt này sửa chính các câu hướng dẫn.

## GDM thấy khi soi clip ngày 1 (`dev4-146/ngay1-962x325.webm`)

1. `tut.t04` "bay tới vòng sáng" hiện từ giây 50 tới giây 68 dù người chơi đã nhặt ba lần. Trong `src/tools/chi-dan.mjs` câu này đứng trên `tut.t07` và giữ tới 60 giây, nên câu dạy nhặt không bao giờ hiện đúng lúc.
2. Hơn 30 câu chữ, phần lớn là bảo người chơi bấm gì. Bốn lần liên tiếp trong 40 giây đầu.
3. Người chơi học bắt Driftlife bằng ba câu `t13`, `t19`, `t39` giữa lúc con vật đang chạy.

## Việc (gd-ux)

1. Bảng mọi câu: lúc hiện, câu này dạy gì, người chơi có tự hiểu được nếu bỏ không. Mỗi câu kết luận giữ, gộp, bỏ, hay thay bằng dấu hiệu trong cảnh (vật sáng lên, nút nhấp nháy, vệt chỉ trên sàn).
2. Đích: ngày 1 không quá 8 câu, mỗi câu tối đa 6 từ, mỗi lúc một câu. Làm được việc là câu tắt ngay.
3. Sửa thứ tự `t04`, `t07`: nhặt được món đầu là tắt `t04`.
4. Dạy bắt Driftlife bằng một tình huống an toàn: con Driftmoth đầu tiên trên đường về đứng yên lâu hơn, không bỏ chạy, chỉ một lần. gd-combat xem có phá luật nào không.
5. Giữ các câu cảnh báo Oxy và câu trong trận boss.

## Tiêu chí

- gd-qa cho hai người đọc chưa biết game xem chuỗi ảnh ngày 1, kể lại đúng: phải làm gì, vì sao cần sửa neo, bán hàng ở đâu.
- Không có hai câu dạy cùng một thứ. `strings.tsv`, `Tutorials.tsv`, `ux-ui.md` khớp nhau.

## Giới hạn

Không đổi mạch ngày 1 Lead đã chốt. Không thêm màn hướng dẫn hay hộp thoại bắt đọc. Riêng ý 3 vào bản 147, phần còn lại vào 148.
