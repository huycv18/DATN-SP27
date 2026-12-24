"""Bo day cam tay, them luong khi: giu dau Niamh ban -3, ra to hai nguoi chot-4.
Chay: OPENBLAS_NUM_THREADS=1 python -X utf8 -I -c "exec(open('ghep_bay_v1.py',encoding='utf-8').read())"
"""
from PIL import Image, ImageDraw, ImageFilter
goc = Image.open("gen/niamh-ngoai-a-chot-3.png").convert("RGB")
moi = Image.open("gen/niamh-ngoai-bay-1.png").convert("RGB")
m = Image.new("L", goc.size, 0)
ImageDraw.Draw(m).rectangle((345, 105, 580, 312), fill=255)
Image.composite(goc, moi, m.filter(ImageFilter.GaussianBlur(2.5))).save("gen/niamh-ngoai-bay-2.png")
s = open("ghep_chon_v7.py", encoding="utf-8").read()
i, j = s.index("ds = ["), s.index("to = Image.new")
s = s[:i] + 'ds = [("Việt", viet, sv, (242, 107, 29)), ("Niamh", tach("gen/niamh-ngoai-bay-2.png"), sn, (214, 48, 155))]\n' + s[j:]
for cu, thay in (('tach("gen/viet-ngoai-v3.png")', 'tach("gen/viet-ngoai-bay2-1.png")'), ("// 4", "// 3"), ("chon-niamh-ngoai-v7.png", "do-ngoai-hai-nguoi-chot-4.png")):
    assert cu in s
    s = s.replace(cu, thay)
# luong khi mo dan vao nen: thay mat na cung bang alpha mem va tru mau nen ra khoi diem anh
mem = '''
def tach_mem(p, hop):
    o = tach(p)
    a = np.array(Image.open(p).convert("RGB")).astype(float)
    nen = a[5, 5].copy()
    x0, y0, x1, y1 = hop
    khu = a[y0:y1, x0:x1]
    lech = np.abs(khu - nen).max(2)
    xanh = khu[..., 2] - khu[..., 0] > (nen[2] - nen[0]) + 2
    al = np.clip((lech - 1) / 40, 0, 1) * xanh
    al = ndimage.gaussian_filter(al, 1.5)
    loi = ndimage.binary_erosion(ndimage.binary_fill_holes(lech > 28), iterations=2)
    al = np.where(loi, 1, al)
    mau = np.clip((khu - nen * (1 - al[..., None])) / np.maximum(al, .05)[..., None], 0, 255)
    full = np.array(Image.open(p).convert("RGB").convert("RGBA"))
    goc_al = np.array(Image.open(p).convert("L")) * 0
    # mat na cung nhu tach, truoc khi cat khung
    l2 = np.abs(a - nen).max(2)
    lo, n = ndimage.label(l2 <= 7)
    bien = set(np.unique(np.concatenate([lo[0], lo[-1], lo[:, 0], lo[:, -1]])))
    giua = ndimage.median(l2, lo, range(1, n + 1))
    m = ~np.isin(lo, [i for i in range(1, n + 1) if i in bien or giua[i - 1] <= 3])
    lo, n = ndimage.label(m)
    co = ndimage.sum(m, lo, range(1, n + 1))
    goc_al = np.isin(lo, [i + 1 for i, c in enumerate(co) if c > 1500]) * 255.0
    than = goc_al[y0:y1, x0:x1] * (~xanh)  # giu phan khong phai khi trong khung
    goc_al[y0:y1, x0:x1] = np.maximum(than, al * 255)
    full[y0:y1, x0:x1, :3] = np.where((al > 0)[..., None] & xanh[..., None], mau, full[y0:y1, x0:x1, :3])
    full[..., 3] = goc_al
    r = Image.fromarray(full.astype(np.uint8), "RGBA")
    return r.crop(r.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())
'''
s = s.replace("def co(o, t):", mem + "def co(o, t):")
for cu, thay in (('tach("gen/viet-ngoai-bay2-1.png")', 'tach_mem("gen/viet-ngoai-bay2-1.png", (125, 645, 335, 990))'),
                 ('tach("gen/niamh-ngoai-bay-2.png")', 'tach_mem("gen/niamh-ngoai-bay-2.png", (585, 562, 735, 850))')):
    assert cu in s
    s = s.replace(cu, thay)
exec(s, {})
