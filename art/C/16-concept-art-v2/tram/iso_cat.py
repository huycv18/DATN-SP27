"""Khung tờ 4: Ember cắt mái lúc hỏng, cùng ember_hinh.py nên khớp tờ 3. python -X utf8 iso_cat.py -> khung/cat.png"""
from iso import *
HOAT = ("KH01", "KH02", "KH03")  # trạng thái đầu game, mục Khoang của Ember
def toi(m, f=.62): return tuple(int(v*f) for v in m)
CUA = [hop(cx, cz, w+.3, h+.3) for cx, cz, w, h in CO.values()]
def trong(p, q):
    d = [(p[i][0]-p[i-1][0])*(q[1]-p[i-1][1])-(p[i][1]-p[i-1][1])*(q[0]-p[i-1][0]) for i in range(len(p))]
    return all(v >= 0 for v in d) or all(v <= 0 for v in d)

def tuong(c, p, cao, cua, day=.3):
    cx = sum(a[0] for a in p)/len(p); cz = sum(a[1] for a in p)/len(p)
    for i in range(len(p)):
        a, b = p[i-1], p[i]; L = sqrt((b[0]-a[0])**2+(b[1]-a[1])**2)
        if L < .05: continue
        nx, nz = (b[1]-a[1])/L, (a[0]-b[0])/L
        if nx*((a[0]+b[0])/2-cx)+nz*((a[1]+b[1])/2-cz) < 0: nx, nz = -nx, -nz
        h = .45 if nx+nz < -.01 else cao
        n = max(1, int(L/.55))
        for j in range(n):
            u, v = (a[0]+(b[0]-a[0])*j/n, a[1]+(b[1]-a[1])*j/n), (a[0]+(b[0]-a[0])*(j+1)/n, a[1]+(b[1]-a[1])*(j+1)/n)
            g = ((u[0]+v[0])/2, (u[1]+v[1])/2)
            if any(trong(r, g) for r in cua): continue
            q = [u, v, (v[0]-nx*day, v[1]-nz*day), (u[0]-nx*day, u[1]-nz*day)]
            f = 1-.16*((nx-nz)/R2)
            m = [(a_[0], 0, a_[1]) for a_ in q]
            for k in range(4):
                e, g2 = q[k-1], q[k]
                c.mat([(e[0],0,e[1]), (g2[0],0,g2[1]), (g2[0],h,g2[1]), (e[0],h,e[1])], (178,170,208) if (nx-nz) < 0 else (150,142,186))
            c.mat([(a_[0], h, a_[1]) for a_ in q], TR, .05)

def san(c, p, mau, y=0): c.mat([(a[0], y, a[1]) for a in p], mau, -100)

def dung():
    c = Canh3D()
    san(c, HUB, (110,104,142)); tuong(c, HUB, 1.6, CUA+[CO_CANG])
    for k, (cx, cz, w, h) in CO.items():
        san(c, hop(cx, cz, w, h), (120,112,150), .01)
    san(c, CO_CANG, (120,112,150), .01)
    for k, (t, x, z, w, h, m) in PHONG.items():
        p = vat(hop(x, z, w, h), 1); san(c, p, m if k in HOAT else toi(m), .02); tuong(c, p, 2.2, CUA)
    san(c, CANG, toi(CANG_SAN, .7), .02); tuong(c, CANG, 2, [CO_CANG])
    o = lambda cx, cz, w, d, h, mau=TR, y=0: c.lang(vat(hop(cx, cz, w, d), min(w, d)*.18), y, y+h, mau, uu=.1)
    for i in range(4):  # 4 buồng ngủ đông, buồng 4 đang mở
        x = -5.35+i*1.3; o(x, 12.2, 1, 1.5, 1.7); o(x, 11.95, .55, .9, .15, VG if i == 3 else KIN, 1.7)
    o(-1.4, 9.4, 1.1, 2.1, .6); o(-1.4, 10.2, .9, .5, .2, TM, .6)
    o(2.6, 12.5, 3, .9, .9); o(5.4, 10.8, .8, 2, 1.9); o(1.1, 12.4, .9, 1, 1.3, TM)                  # xưởng
    o(10.3, 4.4, 2.6, .55, 1.2)                                                                       # cửa khí
    c.loa(13, 13.6, 1.1, 2.6, 1.1, 1.1, TM, uu=.2)
    for x, z, w, d in ((12.3, -2.9, .7, 2.6), (10.2, -4.4, 2.8, .65)):                                # kệ kho
        o(x, z, w, d, 1.9, TM)
        for e in (-.8, .05, .85): o(x+(e if w > d else 0), z+(e if d > w else 0), .55, .55, .45, TR, 1.9)
    o(5.3, -10.6, .9, 3, 1); o(5.45, -10.6, .2, 2.6, .9, KIN, 1); o(1.2, -12, 1, 1, 1.2, TM)          # liên lạc
    o(-3.25, -10.6, 2.6, 1.8, .5, TM); o(-3.25, -10.6, 2, 1.5, 1.2, KIN, .5); o(-3.25, -12.6, .7, .7, 1.4)  # tời neo
    for z in (-4.3, -2.2, -.1): o(-12.9, z, 2.6, 1.6, 1.5, TM); c.loa(-14.9, -16.6, 1.1, z, .55, .85, TM)
    for i in range(5): o(-10.4, -4.7+i*1.25, .55, .85, 1.3, KIN)                                      # 5 khối đèn
    for k, (s, t, w, d) in MAY.items():
        p = o_cang(s, t, w, d); c.lang(p, 0, {"Quầy": .9, "Fabricator": 2}.get(k, 1.2), TR if k == "Quầy" else TM, uu=.1)
    for k, (s, t) in DOCK.items():
        dai = 1.8
        for e in (-1, 1):
            p = (s+e*1.4, t+dai/2, .6, dai) if k == 1 else (s+dai/2, t+e*1.4, dai, .6) if k == 2 else (s+e*1.4, t-dai/2, .6, dai)
            c.lang(o_cang(*p), 0, .8, TR, uu=.1)
        c.lang(o_cang(s-(.3 if k == 2 else 0), t-(.3 if k == 1 else -.3 if k == 3 else 0), .5 if k == 2 else 2, 2 if k == 2 else .5), 0, 1.5, TM, uu=.2)
    for x, dz in CANH.values(): o(x, dz*13.9, .5, 1.7, .3, TM, .2); c.pin(x, dz*16.9, 4.4, 5, .5)
    c.lang(hop(.4, -13.8, .4, 3), .4, .8, TM); o(.4, -15.2, .8, .8, 1.6, TM); c.chao(.4, 2.4, -15.2, 1.6)
    return c

def khung_nhin(c, co=(1672, 941), le=40):
    pt = [((a[0]-a[2])/R2, ((a[0]+a[2])/R2+a[1])*.7071) for p, _, _ in c.m for a in p]
    s0, s1 = min(p[0] for p in pt), max(p[0] for p in pt); t0, t1 = min(p[1] for p in pt), max(p[1] for p in pt)
    U = min((co[0]-2*le)/(s1-s0), (co[1]-2*le)/(t1-t0))
    return U, co[0]/2-(s0+s1)/2*U, co[1]/2+(t0+t1)/2*U

def diem(x, y, z, U, ox, oy): return ox+(x-z)/R2*U, oy-((x+z)/R2+y)*.7071*U

if __name__ == "__main__":
    c = dung(); c.ve("cat", *khung_nhin(c), nen=(38,42,79))
