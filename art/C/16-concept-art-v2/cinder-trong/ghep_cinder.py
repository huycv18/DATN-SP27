"""Ghép 3 tờ khu và tờ gộp Cinder, 1920x1080. python -X utf8 ghep_cinder.py"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

C = Path(__file__).resolve().parent
ART = C.parents[2]
G = ART / "C/05-nhan-vat/style-citizen-sleeper"
sys.path[:0] = [str(G)]
from ghep_to import cat_nen, font  # noqa: E402

TRANG, MO, NEN, NAVY, TIM = (243, 239, 230), (176, 168, 206), (38, 36, 72), (30, 35, 69), (196, 120, 190)
K = 1920 / 1672  # toạ độ dưới đây đo trên ảnh sinh
def cat_alpha(im, nguong=140):
    """Bỏ quầng mờ quanh hình nền trong rồi cắt sát."""
    im.putalpha(im.getchannel("A").point(lambda v: 0 if v < nguong else v))
    return im.crop(im.getchannel("A").getbbox())


def nguoi_bay():
    """Hình bay của phiên vành đai, cắt đôi ở x=555, xóa đốm trắng thừa cạnh lửa của Niamh."""
    im = Image.open(C.parent / "vanh-dai/bay-v1-1.png").convert("RGBA")
    a = im.getchannel("A")
    ImageDraw.Draw(a).polygon([(215, 556), (248, 529), (262, 523), (264, 540), (236, 581), (218, 582)], fill=0)
    im.putalpha(a)
    return cat_alpha(im.crop((555, 0, 1536, 1024))), cat_alpha(im.crop((0, 0, 555, 1024)))


def vat(ten, cao=None, rong=None):
    im = cat_alpha(Image.open(C.parent / f"icon-vat-pham/{ten}.png").convert("RGBA"))
    s = cao / im.height if cao else rong / im.width
    return im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)


VIET, NIAMH = nguoi_bay()


def bay(to, hinh, cao, x, y, san):
    """Dán nhân vật bay, tâm (x, y), bóng nằm trên sàn ở độ cao san."""
    im = hinh.resize((round(hinh.width * cao / hinh.height), cao), Image.LANCZOS)
    bong_san(to, x, san, cao * .3, cao * .09)
    to.paste(im, (round(x - im.width / 2), round(y - im.height / 2)), im)


def bong_san(to, x, y, rx, ry):
    q = Image.new("L", to.size)
    ImageDraw.Draw(q).ellipse((x - rx, y - ry, x + rx, y + ry), fill=130)
    to.paste((18, 16, 40), mask=q.filter(ImageFilter.GaussianBlur(5)))


def quang(to, x, y, rx, ry, mau, dam):
    q = Image.new("L", to.size)
    ImageDraw.Draw(q).ellipse((x - rx, y - ry, x + rx, y + ry), fill=dam)
    to.paste(mau, mask=q.filter(ImageFilter.GaussianBlur(rx / 2.5)))


def scrapmaw(cao):
    im = Image.open(C.parent / "driftlife/scrapmaw-pha1-v1-1.png").convert("RGBA")
    im.putalpha(im.getchannel("A").point(lambda v: 0 if v < 140 else 255).filter(ImageFilter.MinFilter(3)))
    im = im.crop(im.getchannel("A").getbbox())
    return im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)


def nhan(d, x, y, ten, phu, diem, mau=TRANG):
    """Hộp chữ góc trái trên (x, y), đường chỉ tới diem (toạ độ ảnh sinh)."""
    f1, f2 = font(19), font(15, False)
    w = max(d.textlength(ten, font=f1), d.textlength(phu, font=f2)) + 24
    X, Y = diem[0] * K, diem[1] * K
    a = (x + w if X > x + w else x if X < x else x + w / 2, y + 29 if not x <= X <= x + w else (y if Y < y else y + 58))
    d.line((*a, X, Y), fill=mau, width=2)
    d.ellipse((X - 5, Y - 5, X + 5, Y + 5), fill=mau, outline=NAVY, width=2)
    d.rounded_rectangle((x, y, x + w, y + 58), 8, fill=NAVY, outline=mau, width=2)
    d.text((x + 12, y + 6), ten, font=f1, fill=TRANG)
    d.text((x + 12, y + 33), phu, font=f2, fill=MO)


def dau(d, tieu, phu):
    d.text((32, 22), tieu, font=font(30), fill=TRANG)
    d.text((32, 66), phu, font=font(17, False), fill=MO)
    d.text((1888, 30), "Ảnh AI, concept, duyệt 2026-12-24", font=font(16, False), fill=MO, anchor="ra")


def tia(to, x, y):
    """Tia lửa hổ phách ở chỗ cáp chập."""
    q = Image.new("L", to.size)
    ImageDraw.Draw(q).ellipse((x - 26, y - 20, x + 26, y + 20), fill=150)
    to.paste((255, 176, 70), mask=q.filter(ImageFilter.GaussianBlur(11)))
    d = ImageDraw.Draw(to)
    for nhanh in (((0, 0), (10, -11), (7, -15), (21, -27)), ((0, 0), (-13, -6), (-12, -13), (-26, -17)), ((0, 0), (14, 4), (17, -2), (29, 6)), ((0, 0), (-7, 11), (-15, 9), (-19, 19))):
        d.line([(x + a, y + b) for a, b in nhanh], fill=(255, 226, 150), width=3, joint="curve")


def nen(k):
    return Image.open(C / f"gen/{k}-a-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS)


def c1(co_nhan=True):
    to = nen("c1")
    # xóa bệ đèn cũ: chỉ lấy đúng vùng đó từ bản --edit, phần còn lại giữ nguyên bản gốc
    q = Image.new("L", to.size)
    ImageDraw.Draw(q).rounded_rectangle((870, 500, 1150, 815), 60, fill=255)
    to.paste(Image.open(C / "gen/c1-b-1.png").convert("RGB").resize(to.size, Image.LANCZOS), mask=q.filter(ImageFilter.GaussianBlur(14)))
    b = vat("gp_recall_beacon", cao=210)
    quang(to, 1008, 750, 150, 70, (60, 215, 215), 90)
    quang(to, 1008, 605, 80, 70, (90, 235, 235), 120)
    bong_san(to, 1012, 772, 80, 26)
    to.paste(b, (1008 - b.width // 2, 778 - b.height), b)
    bay(to, VIET, 140, 800, 700, 822)
    bay(to, NIAMH, 112, 1095, 450, 555)
    if not co_nhan:
        return to
    d = ImageDraw.Draw(to)
    dau(d, "C1. Cửa khí hỏng", "Lối vào và lối ra ra The Wake. Nguồn sáng duy nhất là Recall Beacon B1. Không trọng lực")
    nhan(d, 1440, 270, "Cửa khí hỏng", "Cánh cửa bung, trôi ngoài vỏ", (1040, 240))
    nhan(d, 1440, 620, "Recall Beacon B1", "Lối về, đứng cố định trong map", (878, 522), (95, 224, 225))
    nhan(d, 110, 380, "Tủ đồ phi hành", "Trống, cửa mở", (470, 420))
    nhan(d, 110, 760, "Lối vào hành lang C2", "Đi sâu vào trạm", (545, 690))
    nhan(d, 110, 170, "Vệt tím và lỗ thủng", "Dấu có thứ đang sống bên trong", (570, 195), TIM)
    return to


def c3(co_nhan=True):
    to = nen("c3")
    so = vat("gp_sty101_nhat_ky", rong=62)
    bong_san(to, 815, 763, 34, 12)
    to.paste(so, (812 - so.width // 2, 748 - so.height // 2), so)
    bay(to, VIET, 140, 1040, 735, 850)
    bay(to, NIAMH, 112, 1105, 575, 660)
    if not co_nhan:
        return to
    d = ImageDraw.Draw(to)
    dau(d, "C3. Khoang ngủ đông trái", "Buồng của Ingrid còn chạy. Đường sang C5 bị vách sập C4 chặn")
    nhan(d, 80, 700, "Buồng của Ingrid", "Còn chạy, chỉ thấy bóng mờ sau sương", (600, 520))
    nhan(d, 80, 250, "Buồng đã tắt", "Biển tên trống, khe manh mối M1", (745, 390))
    nhan(d, 230, 930, "Nhật ký trạm", "Quyển sổ STY-101, khe manh mối M4", (707, 651), (175, 150, 225))
    nhan(d, 1540, 650, "Hòm kỹ thuật SLV-111", "Luôn có thêm bản vẽ Stasis Gun", (1150, 540))
    nhan(d, 1540, 250, "C4 vách sập", "Khe nứt lọt đèn buồng của Linh", (1105, 300), (95, 224, 225))
    return to


def c6(co_nhan=True):
    to = nen("c6")
    m = scrapmaw(420)
    x, y = 952, 560
    for x0, y0 in ((713, 578), (1118, 432)):
        tia(to, x0, y0)
    bong = Image.new("L", to.size)
    ImageDraw.Draw(bong).ellipse((x - 190, y + 130, x + 190, y + 235), fill=140)
    to.paste((18, 16, 40), mask=bong.filter(ImageFilter.GaussianBlur(10)))
    to.paste(m, (x - m.width // 2, y - 220), m)
    bay(to, VIET, 140, 1240, 720, 815)
    bay(to, NIAMH, 112, 945, 815, 880)
    if not co_nhan:
        return to
    d = ImageDraw.Draw(to)
    dau(d, "C6. Khoang máy", "Tổ của BS-1 Scrapmaw, pha 1. Lõi năng lượng của phòng nằm trong vòng cuốn của nó")
    nhan(d, 80, 210, "Ba điểm neo", "Phá bằng Plasma Tether, thứ tự tùy ý", (668, 362))
    nhan(d, 80, 480, "Lõi năng lượng", "Hổ phách, còn nguyên sau trận", (805, 610), (255, 190, 80))
    nhan(d, 80, 900, "Hai cáp chập", "Cáp đứt, tia lửa", (621, 503), (255, 190, 80))
    nhan(d, 1540, 210, "Cửa đi C7", "Mở khi Scrapmaw bị hạ", (1060, 210))
    nhan(d, 1540, 560, "Kho SLV-112", "Mở được sau trận", (1185, 450))
    nhan(d, 1540, 920, "Cửa D2 từ C2", "Đóng tới mốc C1.8", (1100, 690))
    return to


def gop(to_khu):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    dau(d, "Station Cinder, bên trong", "Trạm anh em đã chết của Ember: cùng module, mất điện, vỡ, và có thứ đang sống. Ba khu mở lần lượt theo truyện")
    for i, (k, ten, mo) in enumerate((("c1", "C1. Cửa khí hỏng", "Mở từ C1.2"), ("c3", "C3. Khoang ngủ đông trái", "Mở từ C1.2"), ("c6", "C6. Khoang máy", "Mở từ C1.8"))):
        x = 30 + i * 625
        o = to_khu[k].crop((400, 0, 1520, 1000)).resize((610, 545), Image.LANCZOS)
        to.paste(o, (x, 110))
        d.text((x + 12, 620), ten, font=font(20), fill=TRANG, stroke_width=3, stroke_fill=NAVY)
        d.text((x + 598, 624), mo, font=font(15, False), fill=MO, anchor="ra", stroke_width=3, stroke_fill=NAVY)
    # sơ đồ nối khu theo map.md 2.10.1
    nut = {"C1": (240, 830, "Cửa khí, Beacon B1", 1), "C2": (660, 830, "Hành lang trục, B3", 0), "C3": (660, 700, "Ngủ đông trái: Ingrid", 1),
           "C5": (1200, 700, "Ngủ đông phải: Linh", 0), "C6": (1200, 960, "Khoang máy: Scrapmaw", 1), "C7": (1660, 960, "Khoang lái, B2", 0)}
    def duong(a, b, ghi="", dut=False):
        (x0, y0), (x1, y1) = nut[a][:2], nut[b][:2]
        for i in range(0, 40, 2 if dut else 1):
            d.line((x0 + (x1 - x0) * i / 40, y0 + (y1 - y0) * i / 40, x0 + (x1 - x0) * (i + 1) / 40, y0 + (y1 - y0) * (i + 1) / 40), fill=MO, width=3)
        if ghi:
            d.text(((x0 + x1) / 2, (y0 + y1) / 2 - 16), ghi, font=font(16, False), fill=TRANG, anchor="mm", stroke_width=4, stroke_fill=NEN)
    duong("C1", "C2"); duong("C2", "C3"); duong("C2", "C5", "D1, cần Bộ kích nguồn"); duong("C2", "C6", "D2, mở từ C1.8")
    duong("C6", "C7", "mở khi hạ Scrapmaw"); duong("C3", "C5", "C4 vách sập, không qua được", True)
    for ma, (x, y, ten, co) in nut.items():
        d.rounded_rectangle((x - 140, y - 32, x + 140, y + 32), 10, fill=NAVY, outline=(242, 107, 29) if co else MO, width=3 if co else 2)
        d.text((x, y - 11), ma, font=font(19), fill=TRANG, anchor="mm")
        d.text((x, y + 14), ten, font=font(15, False), fill=MO, anchor="mm")
    d.text((32, 1045), "Viền cam: khu có hình ở trên", font=font(14, False), fill=MO)
    return to


if __name__ == "__main__":
    ra = {"c1": c1(), "c3": c3(), "c6": c6()}
    for k, ten in (("c1", "c1-cua-khi"), ("c3", "c3-ngu-dong"), ("c6", "c6-khoang-may")):
        ra[k].save(C / f"{ten}.png")
    gop({"c1": c1(False), "c3": c3(False), "c6": c6(False)}).save(C / "cinder-ba-khu.png")
    print("ok")
