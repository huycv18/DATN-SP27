"""Khung sửa tay trái Linh: đuôi khăn rủ sát thân, tay áo trắng nằm ngoài (trước, 3/4, nghiêng), góc sau giữ nguyên.
Chạy trong chinh/: python -X utf8 khung_linh_tay_v4.py   (ra khung/tay-linh-v4.png, khung sinh lại bốn góc)
"""
from PIL import Image, ImageDraw, ImageOps

NEN, VIEN = (229, 229, 229), (48, 36, 70)


def mn(size, cac):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).polygon(cac, fill=255)
    return m


def cat(im, cac):
    c = im.convert("RGBA")
    c.putalpha(mn(im.size, cac))
    return c.crop(c.getbbox())


def to(im, cac, mau):
    ImageDraw.Draw(im).polygon(cac, fill=mau)


def net(im, cac, mau):
    ImageDraw.Draw(im).polygon(cac, fill=mau, outline=VIEN, width=2)


def truoc(goc, im):
    # nửa thân phải = gương nửa trái sau khi che hộp dịch; hộp dịch giữ nguyên bên trái
    nua = goc.copy()
    tim = goc.getpixel((165, 470))
    to(nua, [(92, 448), (100, 448), (100, 530), (92, 530)], NEN)
    to(nua, [(98, 448), (160, 448), (160, 530), (98, 530)], tim)
    to(nua, [(98, 448), (128, 448), (106, 530), (98, 530)], NEN)
    im.paste(ImageOps.mirror(nua.crop((40, 284, 207, 640))), (207, 284))
    im.paste(goc.crop((196, 295, 250, 325)), (196, 295))  # thẻ tên
    duoi = cat(goc, [(244, 292), (290, 296), (303, 345), (312, 360), (323, 505), (263, 512), (251, 445), (243, 345)])
    duoi = duoi.resize((round(duoi.width * .86), duoi.height), Image.LANCZOS)
    im.paste(duoi, (226, 290), duoi)


def nghieng(goc, im):
    tim = goc.getpixel((915, 470))
    tay = [(922, 296), (948, 298), (962, 400), (978, 505), (986, 520), (984, 575), (960, 575), (954, 512), (940, 420), (922, 320)]
    to(im, [(950, 340), (1030, 340), (1030, 520), (978, 520), (962, 400)], NEN)
    to(im, [(944, 296), (952, 296), (958, 390), (1000, 520), (970, 520), (950, 390)], tim)
    duoi = cat(goc, [(955, 292), (995, 300), (1010, 345), (1022, 505), (976, 512), (962, 445), (948, 345)])
    im.paste(duoi, (897, 290), duoi)
    im.paste(goc, (0, 0), mn(goc.size, tay))


def ba_tu(goc, im):
    tim, trang = goc.getpixel((500, 800)), (240, 231, 224)
    to(im, [(598, 640), (660, 640), (660, 880), (598, 880)], NEN)
    to(im, [(545, 560), (606, 575), (598, 720), (648, 875), (545, 875)], tim)
    to(im, [(555, 868), (602, 868), (602, 962), (555, 962)], tim)
    duoi = cat(goc, [(528, 550), (590, 535), (607, 640), (640, 700), (640, 868), (562, 872), (545, 760), (532, 640)])
    duoi = duoi.resize((round(duoi.width * .82), duoi.height), Image.LANCZOS)
    im.paste(duoi, (486, 540), duoi)
    net(im, [(578, 582), (608, 592), (628, 735), (622, 878), (598, 878), (600, 738)], trang)
    ban = cat(goc, [(558, 878), (592, 878), (600, 955), (562, 958)])
    im.paste(ban, (594, 875), ban)


def main():
    goc = Image.open("gen/v4-linh-xoay-a-1.png").convert("RGB")
    goc_34 = Image.open("gen/v4-linh-batu-a-1.png").convert("RGB")
    khung = goc.copy()
    truoc(goc, khung)
    nghieng(goc, khung)
    im_34 = goc_34.copy()
    ba_tu(goc_34, im_34)
    o = im_34.crop((340, 330, 720, 1495))
    o = o.resize((round(o.width * .707), round(o.height * .707)), Image.LANCZOS)
    to(khung, [(440, 100), (720, 100), (720, 990), (440, 990)], NEN)
    khung.paste(o, (458, 942 - round((1487 - 330) * .707)))
    khung.save("khung/tay-linh-v4.png")


if __name__ == "__main__":
    main()
