"""Khối isometric dựng từ ember_hinh.py, camera pitch 45. Ra ảnh nền cho GPT đồ nét, và bản tô đen để chọn dáng.
python -X utf8 iso.py  ->  khung/*.png"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
from ember_hinh import *
K = Path("khung"); K.mkdir(exist_ok=True)
TR, TM, NV, KIN, VG, CM = (243,239,230), (176,168,206), (38,42,79), (52,60,104), (247,217,130), (242,107,29)
class Canh3D:
    def __init__(s): s.m = []
    def mat(s, p, mau, uu=0): s.m.append((p, mau, uu))  # p: [(x, y cao, z)]
    def lang(s, p, y0, y1, mau, dinh=None, uu=0, thu=1.0):
        cx = sum(a[0] for a in p)/len(p); cz = sum(a[1] for a in p)/len(p)
        q = [(cx+(a[0]-cx)*thu, cz+(a[1]-cz)*thu) for a in p]
        n = len(p); dt = sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(n))
        for i in range(n):
            a, b, c, e = p[i-1], p[i], q[i], q[i-1]
            nx, nz = (b[1]-a[1], a[0]-b[0]) if dt > 0 else (a[1]-b[1], b[0]-a[0])
            if nx+nz >= .01 and thu > .97: continue  # quay lưng camera
            L = max(1e-6, sqrt(nx*nx+nz*nz)); sg = (nx-nz)/R2/L  # +1 quay phải: tối, -1 quay trái: sáng
            f = 1 - .16 - .16*sg if mau != TR else None
            m = tuple(int(v*f) for v in mau) if f else ((214,206,226) if sg < .2 else (168,160,200))
            s.mat([(a[0],y0,a[1]), (b[0],y0,b[1]), (c[0],y1,c[1]), (e[0],y1,e[1])], m, uu)
        s.mat([(a[0],y1,a[1]) for a in q], dinh or mau, uu+.01)
    def vom(s, p, y0, cao, mau, tang=4, uu=0):
        """Vòm: xếp vài vành thu dần."""
        cx = sum(a[0] for a in p)/len(p); cz = sum(a[1] for a in p)/len(p); k0 = 1; y = y0
        for i in range(1, tang+1):
            g = i/tang*pi/2*.86; k = cos(g); y2 = y0+cao*sin(g)
            s.lang([(cx+(a[0]-cx)*k0, cz+(a[1]-cz)*k0) for a in p], y, y2, mau, uu=uu+i*.02, thu=k/k0); k0, y = k, y2
    def loa(s, x0, x1, y, z, r0, r1, mau, uu=0):
        """Ống nằm theo trục x."""
        n = 14; v = lambda x, r: [(x, y+r*sin(2*pi*i/n), z+r*cos(2*pi*i/n)) for i in range(n)]
        a, b = v(x0, r0), v(x1, r1)
        s.mat(b if x1 < x0 else a, NV, uu+.02)
        for i in range(n):
            g = 2*pi*(i-.5)/n
            if sin(g)-cos(g) > -.2: s.mat([a[i-1], a[i], b[i], b[i-1]], tuple(int(c*(.72+.28*max(0, sin(g)))) for c in mau), uu)
    def chao(s, x, y, z, r, mau=TR):
        n = 22  # chảo nghiêng về phía camera trái
        a = [(x-.5*r*.7+r*cos(2*pi*i/n)*.8, y+r*.55*(1+cos(2*pi*i/n)*.75), z+r*sin(2*pi*i/n)) for i in range(n)]
        s.lang(hop(x, z, .5, .5), y-r*.8, y+r*.45, TM, uu=3); s.mat(a, mau, 4)
        c = (x-.35*r, y+r*.55, z); s.mat([(c[0]+(q[0]-c[0])*.86, c[1]+(q[1]-c[1])*.86, c[2]+(q[2]-c[2])*.86) for q in a], (214,206,226), 4.1)
        e = (x-1.0*r, y+r*1.25, z-.1)
        for q in (a[0], a[8], a[14]): s.mat([q, e, (e[0], e[1]+.1, e[2])], NV, 4.2)
        s.lang(hop(e[0], e[2], .3, .3), e[1]-.1, e[1]+.2, CM, uu=4.3)
    def pin(s, x, z, w, d, y, gay=False, uu=0):
        p = vat(hop(x, z, w, d), 1.1)
        if gay: p = p[:4]+[(x+w*.1, z+d*.05), (x-w*.12, z+d*.22), (x-w*.2, z-d*.08), (x-w/2, z-d*.1)]+p[-1:]
        s.lang(p, y-.18, y, TR, TR, uu); c = [(x+(a[0]-x)*.88, z+(a[1]-z)*.88) for a in p]
        s.mat([(a[0], y+.02, a[1]) for a in c], KIN, uu+(.6 if gay else .05))
        if not gay:
            for i in (1, 2, 3):
                zz = z-d/2+d*i/4; s.mat([(x-w*.42, y+.03, zz), (x+w*.42, y+.03, zz), (x+w*.42, y+.03, zz+.06), (x-w*.42, y+.03, zz+.06)], (120,130,180), uu+.06)
            s.mat([(x-.03, y+.03, z-d*.42), (x+.03, y+.03, z-d*.42), (x+.03, y+.03, z+d*.42), (x-.03, y+.03, z+d*.42)], (120,130,180), uu+.06)
    def ve(s, ten, U, ox, oy, den=False, nen=TR, co=(1672, 941), net=2):
        S = 2; im = Image.new("RGB", (co[0]*S, co[1]*S), nen); d = ImageDraw.Draw(im)
        def sau(f): return max if False else sum((a[0]+a[2])/R2*.7071 - a[1]*.7071 for a in f[0])/len(f[0]) - f[2]
        for p, mau, _ in sorted(s.m, key=sau, reverse=True):
            q = [((ox+(a[0]-a[2])/R2*U)*S, (oy-((a[0]+a[2])/R2*.7071+a[1]*.7071)*U)*S) for a in p]
            d.polygon(q, fill=(24,24,34) if den else mau); d.line(q+q[:1], fill=(24,24,34) if den else NV, width=(1 if den else net)*S)
        im = im.resize(co, Image.LANCZOS); im.save(K/f"{ten}.png"); return im

def tron_p(cx, cz, r, n=20): return [(cx+r*cos(2*pi*i/n), cz+r*sin(2*pi*i/n)) for i in range(n)]
def ember_vo(kieu):
    c = Canh3D()
    co = 1.5 if kieu != "B" else 1.3
    for k, v in CO.items(): c.lang(hop(*v), .3, co, TM, uu=-1)
    c.lang(CO_CANG, .3, co, TM, uu=-1)
    if kieu == "A":    # vòng pod tròn, cánh pin đủ bốn phía như cánh hoa
        for k, (t, x, z, w, h, _) in PHONG.items():
            c.lang(tron_p(x, z, w/2), 0, 1.1, TR); c.vom(tron_p(x, z, w/2), 1.1, 1.7, TR, uu=.3)
        c.lang(HUB, 0, 1.8, TR, uu=.2); c.vom(HUB, 1.8, 3.2, TR, 5, uu=.6); c.lang(hop(0,0,.45,.45), 4.8, 6.6, TM, uu=2.5); c.chao(0, 7.4, 0, 2)
        for x, z in ((-3.25, 16.6), (3.25, 16.6), (3.25, -16.6), (-3.25, -16.6)):
            c.lang(hop(x, z*.83, .5, 2), 1.2, 1.6, TM); c.pin(x, z, 4.6, 5, 1.7)
        for z in (-3.6, -.4): c.loa(-14.6, -16, 1.3, z, .6, 1, TM)
        cg, ch = 1.3, 1.2
    elif kieu == "B":  # hộp vát xếp chồng cao thấp, cột ăng-ten cao, cánh pin dài
        cao = {"KH01": 2.4, "KH05": 4.6, "KH02": 1.4, "KH03": 3.4, "KH06": 5, "KH04": 1.6, "KH13": 3}
        for k, (t, x, z, w, h, _) in PHONG.items():
            p = vat(hop(x, z, w, h), 1); c.lang(p, 0, cao[k], TR, uu=.1); c.lang(hop(x+.5, z+.4, w*.45, h*.4), cao[k], cao[k]+.8, TM, uu=1)
        c.lang(HUB, 0, 3, TR, uu=.2); c.lang(vat(hop(0, 0, 8, 7), 1.5), 3, 6, TR, uu=1.2); c.lang(vat(hop(0, 0, 4.4, 4), 1), 6, 8.4, TR, uu=1.6)
        c.lang(hop(0, 0, .6, .6), 8.4, 15, TM, uu=2); c.lang(hop(0, 0, 4.6, .3), 11.4, 11.7, TM, uu=2.2); c.lang(hop(0, 0, 3, .3), 13, 13.3, TM, uu=2.2); c.chao(0, 16.2, 0, 2)
        for x in (-3.25, 3.25): c.lang(hop(x, 14, .5, 1.6), 1.2, 1.6, TM); c.lang(vat(hop(x, 20, 2.4, 11), .5), 1.5, 1.7, TR, KIN)
        for z in (-3.6, -.4): c.lang(hop(-15.2, z, 1.4, 1.8), .5, 2.2, TM)
        cg, ch = 1.6, 1.6
    else:              # C: đầu nặng động cơ, trung tâm vòm, càng cảng chữ U vươn ra
        pod = lambda x, z, w, h, y, v: (c.lang(vat(hop(x, z, w, h), 1.5), 0, y, TR, uu=.1), c.lang(vat(hop(x, z, w, h), 1.5), y, y+v, TR, uu=.5, thu=.72))
        for k, y, v in (("KH01", 1.4, .9), ("KH05", 1.4, .9), ("KH02", 1, .6), ("KH03", 1.2, .8), ("KH06", 1.6, .9), ("KH04", 1.2, .7), ("KH13", 2.6, 1.4)):
            t, x, z, w, h, _ = PHONG[k]; pod(x, z, w, h, y, v)
        c.lang(HUB, 0, 2, TR, uu=.2); c.vom(HUB, 2, 2.6, TR, 4, uu=.6)
        c.lang(hop(3.25, -10.3, .7, .7), 2.5, 6.4, TM, uu=2.5); c.chao(3.25, 7.2, -10.3, 2.7)
        for z in (-4.6, -1.8, 1): c.loa(-14.4, -18.6, 1.7, z, .75, 1.5, TM)
        c.loa(13, 13.7, 1.1, 2.6, 1.1, 1.1, TM)
        for i, (x, dz) in enumerate(CANH.values()): c.lang(hop(x, dz*13.9, .5, 1.6), 1, 1.4, TM); c.pin(x, dz*16.9, 4.6, 5.2, 1.5, uu=.1)
        cg, ch = 1.2, .9
    c.lang(CANG, 0, cg, TR, uu=.1); c.lang(CANG, cg, cg+ch, TR, uu=.5, thu=.8)
    for k, (s, t) in DOCK.items():  # càng neo ôm chữ U
        dai = 2.6 if kieu == "C" else 1.6
        for e in (-1, 1):
            p = (s+e*1.5, t+dai/2, .6, dai) if k == 1 else (s+dai/2, t+e*1.5, dai, .6) if k == 2 else (s+e*1.5, t-dai/2, .6, dai)
            c.lang(o_cang(*p), .3, .9, TM)
            q = (s+e*1.15, t+dai, 1.2, .5) if k == 1 else (s+dai, t+e*1.15, .5, 1.2) if k == 2 else (s+e*1.15, t-dai, 1.2, .5)
            c.lang(o_cang(*q), .3, 1, TR, uu=.05)
    return c

def cinder():
    """Seed Station khác, cùng bộ module: hành lang trục thay trung tâm. Khu theo map.md 2.10.1, ô 32 x 16 u."""
    c = Canh3D()
    pod = lambda x, z, w, h, y, v: (c.lang(vat(hop(x, z, w, h), 1.5), 0, y, TR, uu=.1), c.lang(vat(hop(x, z, w, h), 1.5), y, y+v, TR, uu=.5, thu=.72))
    c.lang(hop(-4, -1.5, 22, 3), 0, 1.8, TR, uu=.05); c.lang(hop(-4, -1.5, 22, 1.6), 1.8, 2.4, TM, uu=.2)  # C2
    pod(-10, -5.6, 4.6, 4.4, 1.1, .6)    # C1 cửa khí
    pod(-9, 3.6, 7, 6.4, 1.8, 1)         # C3
    pod(2, 3.6, 7, 6.4, 1.8, 1)          # C5
    c.lang([(-5.2,.2),(-2.6,.4),(-1.8,3),(-3.6,5.4),(-5.4,3.8)], 0, .7, TM, uu=-.5)  # C4 sập
    pod(10, -1.5, 7, 8, 2.4, 1.3)        # C6
    pod(15.4, -1.5, 3.8, 4.6, 1.6, .8)   # C7
    for z in (-3.8, .8): c.loa(-15, -17.4, 1.3, z, .6, 1.1, TM)
    c.loa(-7.7, -7.1, 1, -5.6, 1, 1, TM)
    c.lang(hop(-9, 8, .5, 2.4), 1, 1.4, TM); c.pin(-9, 11.4, 4.6, 5.2, 1.5, True)
    c.lang(hop(2, 7.6, .5, 1.6), 1, 1.4, TM)
    c.lang(hop(2, -5, .5, 4), 1, 1.4, TM); c.pin(3.2, -9.6, 4.6, 5.2, .6, True)
    c.lang(hop(10, -1.5, .7, .7), 3.6, 5.4, TM, uu=2.5); c.chao(10, 6, -1.5, 2.1)
    return c

if __name__ == "__main__":
    for k in "ABC":
        c = ember_vo(k); c.ve(f"ember-{k}-den", 25, 650, 560, True); c.ve(f"ember-{k}", 29, 700, 530)
    c = cinder(); c.ve("cinder-den", 27, 836, 500, True); c.ve("cinder", 40, 836, 490)
    w = Image.new("RGB", (1672, 1900), "white")
    for i, k in enumerate(["ember-A","ember-B","ember-C","cinder"]):
        for j, t in enumerate((k, f"{k}-den")): w.paste(Image.open(K/f"{t}.png").resize((836, 470)), (j*836, i*480))
    w.save(K/"_xem.png")
