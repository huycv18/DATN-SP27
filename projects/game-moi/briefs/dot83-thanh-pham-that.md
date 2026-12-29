# Đợt 83: hàng bán là thành phẩm trộn từ nhiều nguyên liệu (GD-183)

Slug: `game-moi`. Lead 2026-12-29, xem mười hình hàng mới của GD-180: "Mấy cái này thôi quá nó không giống mặt hàng lắm nhỉ kiểu các nguyên liệu thôi khi mix với nhau ra một cái thành phẩm nào đó, giống trong Dave ấy. Đồng ý là các món có thể chế tạo ra các đồ cơ bản vậy game mình có các đồ thành phẩm khi mix với nhau chưa?"

## Hiện trạng

Chưa có. Mười mã CGO đều là một loại nguyên liệu ra một món (`config/chuong-1/Ingredient.csv`, RCP-601 tới 654). Tên cũng là tên nguyên liệu: Hàng cáp, Hàng băng. Vì vậy vẽ kiểu gì cũng ra nguyên liệu. Luật C2 (D-ST-04, LOCKED) đã cho phép công thức cao dùng nhiều thứ, nên không phải phá luật nào.

## Mục tiêu

Mỗi món bán là một đồ vật làm ra để dùng, nhìn hình là biết nó là gì, và phần lớn cần trộn hai nguyên liệu. Trộn phế liệu với Driftlife để cả hai thứ người chơi mang về đều cần nhau.

## Luật đề xuất

1. 10 tới 12 món cho chương 1. Hai tới ba món cơ bản một nguyên liệu cho ngày đầu, còn lại hai nguyên liệu, tối đa ba. Không chế hai bước.
2. Mỗi con Driftlife vào ít nhất một món trộn. Mỗi vật liệu vào ít nhất hai món, để hết một thứ thì đổi món được.
3. Món là đồ mà dân Oru và khách tàu cần dùng. Tên ngắn, tối đa ba từ, không bắt đầu bằng "Hàng".
4. Giá món trộn cao hơn tổng giá từng nguyên liệu bán riêng 20 tới 40%, để trộn luôn đáng nhưng tốn công chuẩn bị hơn.
5. Số sao của con sống vẫn quyết giá món có nó.
6. Đơn đầu của Tikko vẫn chỉ cần phế liệu.
7. Giữ mã CGO cũ khi còn hợp nghĩa. Menu bốn ô, Fabricator, cách nạp nguyên liệu trước phiên giữ nguyên.
8. Đồ dành cho sửa trạm không bị món bán hút hết: đo.

Ví dụ hướng nghĩ, vai được đổi hết: đèn lồng Driftmoth (Driftmoth và phế liệu), pin Arc Eel (Arc Eel và cáp), nước khoáng lạnh (băng và quặng), miếng vá tàu (phế liệu), hộp nhạc Trái Đất (đồ Trái Đất và cáp).

## Ai làm

| Bước | Vai | Ra gì |
|---|---|---|
| 1 | gd-items | Bảng món: tên, vì sao khách cần, nguyên liệu, hình dáng một câu, thời gian chế, giá tạm |
| 2 | gd-quan | Người chơi có xoay kịp trong phiên không, menu và thẻ đơn đọc được không |
| 3 | gd-economy | Tally mỗi phiên, phút cả chương, có kẹt vật liệu sửa trạm không. Giá nâng cấp giữ nguyên |
| 4 | GDM | Trình Lead bảng món |
| 5 | Art Lead | Vẽ theo bảng món đã duyệt, dùng luật hình của đợt 80 |

## Tiêu chí

- Đọc tên và nhìn hình thì biết là đồ gì, không cần giải thích.
- Tally mỗi phiên của người trung bình lệch không quá 10% so với hiện nay (1.168 tới 1.189).
- Không đổi GDD, config, mã tới khi Lead duyệt bảng món.
