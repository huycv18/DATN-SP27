"""Tờ 2: buồng ngủ đông 4 trạng thái. python -X utf8 to2.py"""
from chung import *
art = can_mau("02-buong-v1-1.png")
nen = art.getpixel((8,8))
im, d = to_moi("Buồng ngủ đông, 4 trạng thái", "Một thân buồng cho cả bốn. Phân biệt bằng đèn, cửa kính và đường ống, đọc được không cần chữ", nen, NEN, (178,176,206))
k = 1920/art.width; a = art.resize((1920, round(art.height*k)), Image.LANCZOS)
im.paste(a.crop((0, 120, 1920, 120+860)), (0, 96))
for x, ten, mo in ((285, "Đang mở", ("Lúc tỉnh dậy: nắp nâng, đệm trống,", "hơi lạnh, đèn kem trong lòng")),
                   (737, "Còn chạy", ("Trong xác trạm: kính đóng băng,", "đèn xanh ngọc nháy chậm, có nhịp tim")),
                   (1202, "Về trạm", ("Cắm vào trạm: hai ống vào hộp nguồn,", "đèn đổi sang cam")),
                   (1660, "Hòm", ("Đã tắt: không đèn, tấm che kính,", "biển tên để trống, nút ống đậy"))):
    d.text((x, 978), ten, NEN, F(26,True), anchor="ma")
    for i, t in enumerate(mo): d.text((x, 1016+22*i), t, (178,176,206), F(16), anchor="ma")
im.save("02-buong-ngu-dong-v1.png")
