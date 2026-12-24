"""ART-54 vong 8: bon goc, dau mu thu 82%, va to hai nguoi ban chot.
Chay: OPENBLAS_NUM_THREADS=1 python -X utf8 -I -c "exec(open('ghep_bon_v3.py',encoding='utf-8').read())"
"""
import sys
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
sys.path[:0] = [".", "../../../05-nhan-vat/style-citizen-sleeper"]
from ghep_to import CHU, NEN, font
from ghep_bon_to_nv import MAU, VACH, XAM, bon_hinh

K = .82
a = np.array(Image.open("gen/niamh-ngoai-v8xoay-1.png").convert("RGB")).astype(int)
mau = np.array(Image.open("gen/niamh-ngoai-xoay3-mau.png").convert("RGB")).astype(int)
nen = a[10, 10].copy()

def hong(c):
    return (c[..., 0] - c[..., 1] > 60) & (c[..., 2] - c[..., 1] > 20)

a[hong(a)] += (np.median(mau[hong(mau)], 0) - np.median(a[hong(a)], 0)).astype(int)
a = a.clip(0, 255)
goc = Image.fromarray(a.astype(np.uint8))
ra = goc.copy()
# moi goc: tam mu cx, mep trai / phai vong co, day vong co
for cx, l, r, yb in ((185, 150, 218, 196), (549, 512, 578, 196), (932, 895, 963, 193), (1308, 1273, 1342, 191)):
    m = Image.new("L", goc.size, 0)
    d = ImageDraw.Draw(m)
    d.ellipse((cx - 74, 37, cx + 74, 185), fill=255)          # qua cau mu
    d.rectangle((cx - 81, 96, cx + 81, 138), fill=255)        # hai den vuong
    d.polygon([(l - 2, 172), (r + 2, 172), (r + 1, yb - 5), (cx + 16, yb + 1), (cx - 16, yb + 1), (l - 1, yb - 5)], fill=255)
    if cx == 1308:
        d.rectangle((1200, 145, 1252, 200), fill=0)  # chua ang-ten lai, khong cat theo mu
    cum = (np.array(m) > 0) & (np.abs(a - nen).max(2) > 9)
    cum = ndimage.binary_fill_holes(cum)
    lo, n = ndimage.label(cum)
    cum = lo == 1 + int(np.argmax(ndimage.sum(cum, lo, range(1, n + 1))))
    b = np.array(ra).astype(int)
    b[ndimage.binary_dilation(cum, iterations=2)] = nen
    lo, n = ndimage.label(np.abs(b - nen).max(2) > 9)  # manh vien mu cu con troi
    nho = 1 + np.where(ndimage.sum(lo > 0, lo, range(1, n + 1)) < 500)[0]
    vun = np.isin(lo, nho)
    vun[260:] = False
    b[ndimage.binary_dilation(vun)] = nen
    if cx == 932:
        b[95:177, 958:1014] = nen    # vien mu cu ben phai goc nghieng
    ra = Image.fromarray(b.astype(np.uint8))
    # dau tam vai lo ra hai ben vong co da thu
    if cx == 932:
        l, r = l + 4, r - 7
    mau_vai = a[yb + 3:yb + 14, cx - 25:cx + 25].reshape(-1, 3)
    mau_vai = tuple(int(v) for v in np.median(mau_vai[hong(mau_vai)], 0))
    lop = ra.resize((ra.width * 4, ra.height * 4), Image.NEAREST)
    d = ImageDraw.Draw(lop)
    dinh = [(l - 1, yb + 1), (l + 9, yb - 9), (r - 9, yb - 9), (r + 1, yb + 1)]
    d.polygon([(x * 4, y * 4) for x, y in dinh + [(r + 1, yb + 6), (l - 1, yb + 6)]], fill=mau_vai)
    d.line([(x * 4, y * 4) for x, y in dinh], fill=(40, 24, 45), width=10, joint="curve")
    khung = (cx - 60, yb - 20, cx + 60, yb + 12)
    ra.paste(lop.crop(tuple(v * 4 for v in khung)).resize((120, 32), Image.LANCZOS), khung[:2])
    # dat lai cum dau, neo o day vong co
    co = (round(goc.width * K), round(goc.height * K))
    mn = Image.fromarray((ndimage.binary_dilation(cum) * 255).astype(np.uint8)).resize(co, Image.LANCZOS)
    ra.paste(goc.resize(co, Image.LANCZOS), (round(cx - cx * K), round(yb - yb * K)), mn)
ra.save("gen/niamh-ngoai-xoay-v3.png")

to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 40), "NIAMH", font=font(46), fill=MAU["niamh"])
d.text((40, 108), "Đồ ngoài trạm, cao 0,94 u", font=font(22), fill=CHU)
tren, chan = 180, 740
for y, t in ((tren, "Đỉnh đầu"), (chan, "Đường chân")):
    d.line((150, y, 1890, y), fill=VACH)
    d.text((40, y - 10), t, font=font(15, False), fill=XAM)
d.text((40, 806), "Tô đen", font=font(22), fill=CHU)
for h, x, ten in zip(bon_hinh("gen/niamh-ngoai-xoay-v3.png"), (390, 790, 1190, 1590), ("Trước", "3/4", "Nghiêng", "Sau")):
    h = h.resize((round(h.width * (chan - tren) / h.height), chan - tren), Image.LANCZOS)
    to.paste(h, (x - h.width // 2, tren), h)
    nho = h.resize((round(h.width * .4), round(h.height * .4)), Image.LANCZOS)
    to.paste(Image.new("RGB", nho.size, (30, 34, 66)), (x - nho.width // 2, 806), nho.getchannel("A"))
    d.text((x, 750), ten, font=font(24), fill=MAU["niamh"], anchor="ma")
d.text((1890, 1050), "Ảnh AI, concept", font=font(14, False), fill=XAM, anchor="ra")
to.save("turnaround-niamh-ngoai-v3.png")

# to hai nguoi: dung lai ghep_chon_v7, chi Viet va Niamh A da don
s = open("ghep_chon_v7.py", encoding="utf-8").read()
i, j = s.index("ds = ["), s.index("to = Image.new")
s = s[:i] + 'ds = [("Việt", viet, sv, (242, 107, 29)), ("Niamh", tach("gen/niamh-ngoai-a-chot.png"), sn, (214, 48, 155))]\n' + s[j:]
s = s.replace("// 4", "// 3").replace("chon-niamh-ngoai-v7.png", "do-ngoai-hai-nguoi-chot.png")
exec(s, {})
