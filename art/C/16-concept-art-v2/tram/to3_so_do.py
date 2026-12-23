"""Tờ 3: sơ đồ mặt bằng Ember, vẽ từ ember_hinh.py. python -X utf8 to3_so_do.py"""
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from ember_hinh import *
SS, U, OX, OY = 2, 24.5, 520, 590
NEN, NAVY, NHAT, TRANG, BONG = (243,239,230), (38,42,79), (96,97,130), (250,247,240), (196,188,214)
CAM, VANG, KIN = (242,107,29), (247,217,130), (52,60,104)
im = Image.new("RGB", (1920*SS, 1080*SS), NEN); d = ImageDraw.Draw(im)
F = lambda c, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), c*SS)
def px(p):
    s, t = st(*p); return ((OX+s*U)*SS, (OY-t*U)*SS)
def bo(p, r):  # bo góc bằng cong bậc hai
    q = []
    for i, b in enumerate(p):
        a, c = p[i-1], p[(i+1) % len(p)]
        def di(u):
            L = sqrt((u[0]-b[0])**2+(u[1]-b[1])**2); k = min(r, L/2.2)/L
            return b[0]+(u[0]-b[0])*k, b[1]+(u[1]-b[1])*k
        A, C = di(a), di(c)
        q += [((1-k)**2*A[0]+2*k*(1-k)*b[0]+k*k*C[0], (1-k)**2*A[1]+2*k*(1-k)*b[1]+k*k*C[1]) for k in [j/6 for j in range(7)]]
    return q
def hinh(p, mau, net=2.2, vien=NAVY, r=.35):
    q = [px(a) for a in bo(p, r)]; d.polygon(q, fill=mau)
    if net: d.line(q+q[:2], fill=vien, width=int(net*SS), joint="curve")
def noi(p, k):  # co giãn quanh tâm theo u
    cx = sum(a[0] for a in p)/len(p); cz = sum(a[1] for a in p)/len(p)
    m = max(max(abs(a[0]-cx), abs(a[1]-cz)) for a in p); f = (m+k)/m
    return [(cx+(a[0]-cx)*f, cz+(a[1]-cz)*f) for a in p]
def dut(a, b, mau, net=1.6, dai=.45):
    L = sqrt((a[0]-b[0])**2+(a[1]-b[1])**2); n = int(L/dai/2)+1
    for i in range(n):
        u, v = i/n, (i+.55)/n
        d.line([px((a[0]+(b[0]-a[0])*k, a[1]+(b[1]-a[1])*k)) for k in (u, v)], fill=mau, width=int(net*SS))
def tron(c, r, mau, net=2, vien=NAVY):
    x, y = px(c); r *= U*SS; d.ellipse((x-r, y-r, x+r, y+r), fill=mau, outline=vien, width=int(net*SS))
def nhan(c, ma, ten, dy=0, mo=False, dx=0):
    x, y = px(c); y += dy*SS; x += dx*SS; f1, f2 = F(14, True), F(14)
    w = max(d.textlength(ma, f1), max(d.textlength(t, f2) for t in ten.split("\n")))+14*SS; h = (20+18*len(ten.split("\n")))*SS
    d.rounded_rectangle((x-w/2, y-h/2, x+w/2, y+h/2), 5*SS, fill=NEN if mo else TRANG, outline=NHAT if mo else NAVY, width=SS)
    d.text((x, y-h/2+10*SS), ma, NHAT if mo else NAVY, f1, anchor="mm")
    for i, t in enumerate(ten.split("\n")): d.text((x, y-h/2+(28+18*i)*SS), t, NHAT if mo else NAVY, f2, anchor="mm")

# 1. ô chừa sau MVP
for k, (ten, cx, cz, w, h, goc) in SAU.items():
    p = hop(cx, cz, w, h)
    for i in range(4): dut(p[i], p[i-1], NHAT)
    dut(goc, (cx-(w/2 if goc[0] > 0 else -w/2)*.9, cz-(h/2 if cz > 0 else -h/2)*(.9 if k != "KH11" else 0)), NHAT)
    nhan((cx, cz), k, ten, mo=True)
# KH12 nối thêm vào cảng
p = o_cang(22.8, -8.7, 9, 2.6)
for i in range(4): dut(p[i], p[i-1], NHAT)
nhan(xz(22.8, -8.7), "KH12", "Bến mở rộng và tiện ích cảng", mo=True)
# 2. cánh pin
for x, dz in CANH.values():
    hinh(hop(x, dz*13.9, .7, 1.6), BONG); c = canh(x, dz); hinh(c, KIN, 2.6)
    for i in (1, 2, 3): d.line([px((x-2.2, dz*(14.3+5.2*i/4))), px((x+2.2, dz*(14.3+5.2*i/4)))], fill=(120,130,180), width=SS)
    d.line([px((x, dz*14.4)), px((x, dz*19.4))], fill=(120,130,180), width=SS)
# 3. loa động cơ, chảo ăng-ten
for z in (-4.1, -2, .1): hinh([(-14.6,z-.7),(-14.6,z+.7),(-16.4,z+1),(-16.4,z-1)], (150,142,178), r=.2)
# 4. cổ nối rồi vỏ rồi sàn
for v in CO.values(): hinh(hop(*v), TRANG, r=.05)
hinh(CO_CANG, TRANG, r=.05)
for k, (s, t) in DOCK.items():
    a = {1: (s, t+.7, 2.6, 1.4), 2: (s+.7, t, 1.4, 2.6), 3: (s, t-.7, 2.6, 1.4)}[k]; hinh(o_cang(*a), BONG)
for k, v in TAU.items():
    p = o_cang(*v); p = vat(p, .8); q = [px(a) for a in p]; d.polygon(q, fill=(226,221,214))
    for i in range(len(p)): dut(p[i], p[i-1], NAVY, 1.6, .3)
    s, t = st(*xz(v[0], v[1])); d.text(px(xz(v[0], v[1])), "Tàu mẫu", NAVY, F(13), anchor="mm")
hinh(noi(HUB, .3), TRANG, 2.8); hinh(HUB, (140,132,170), 1.4)
for k, (ten, cx, cz, w, h, san) in PHONG.items(): hinh(hop(cx, cz, w, h), TRANG, 2.8, r=1.1); hinh(hop(cx, cz, w-.7, h-.7), san, 1.4, r=.9)
hinh(CANG, TRANG, 2.8, r=.6); hinh(noi(CANG, -.4), CANG_SAN, 1.4, r=.5)
# 5. cửa: mở lối qua hai lớp tường
for k, (cx, cz, w, h) in CO.items():
    doc = k in ("KH02", "KH03", "KH13")
    _, rx, rz, rw, rh, _ = PHONG[k]
    if doc: q = 1 if rx > 0 else -1; m, n = 6.4, abs(rx)-rw/2+.4; p = hop(q*(m+n)/2, cz, n-m, h-.6)
    else: q = 1 if rz > 0 else -1; m, n = 5.9, abs(rz)-rh/2+.4; p = hop(cx, q*(m+n)/2, w-.6, n-m)
    hinh(p, (140,132,170), 0, r=.02)
    g = (min(a[0] for a in p)+max(a[0] for a in p))/2, (min(a[1] for a in p)+max(a[1] for a in p))/2
    d.line([px((g[0]-(0 if doc else .7), g[1]-(.7 if doc else 0))), px((g[0]+(0 if doc else .7), g[1]+(.7 if doc else 0)))], fill=CAM, width=4*SS)
hinh([xz(*p) for p in [(6.4,-.7),(11.6,-.7),(11.6,.7),(6.4,.7)]], (140,132,170), 0, r=.02)
d.line([px(xz(9.2,-.7)), px(xz(9.2,.7))], fill=CAM, width=4*SS)
for k, v in SAU.items():  # vách bịt
    gx, gz = v[5]
    if k == "KH11": e = [(gx, gz-.9), (gx, gz+.9)]
    else: q = 1 if gx*gz < 0 else -1; e = [(gx-.65, gz-.65*q), (gx+.65, gz+.65*q)]
    d.line([px(a) for a in e], fill=NAVY, width=9*SS); d.line([px(a) for a in e], fill=(170,166,186), width=5*SS)
# 6. đồ trong phòng, theo 5 phòng đã vẽ
V, X = TRANG, (176,170,204)
for i in range(4): hinh(hop(-5.35+i*1.15, 12.3, .9, 1.5), V, 1.5); hinh(hop(-5.35+i*1.15, 12.4, .5, .8), VANG if i == 3 else KIN, 1, r=.2)
hinh(hop(-1.2, 9.6, 1, 1.9), V, 1.5)                                                        # giường hồi sức
hinh(hop(2.6, 12.5, 3, .9), V, 1.5); hinh(hop(5.5, 10.9, .8, 2), V, 1.5); hinh(hop(1, 12.4, .9, 1), X, 1.5)  # bàn, kệ, máy
tron((12.75, 2.6), .95, V); tron((12.75, 2.6), .6, KIN)                                       # vòng cửa khí
hinh(hop(10.2, 4.3, 2.6, .5), V, 1.5)
hinh(hop(12.4, -2.9, .7, 2.6), V, 1.5); hinh(hop(10.2, -4.5, 2.8, .6), V, 1.5)                 # kệ kho
hinh(hop(5.4, -10.6, .9, 3), V, 1.5); hinh(hop(5.4, -10.6, .4, 2.4), KIN, 1, r=.1); hinh(hop(1, -12.2, 1, 1), X, 1.5)  # bàn liên lạc
hinh(hop(-3.25, -10.9, 2.4, 1.7), X, 1.5)                                                     # trống tời
for i in range(5): d.line([px((-4.2+i*.48, -10.05)), px((-4.2+i*.48, -11.75))], fill=NAVY, width=SS)
hinh(hop(-3.25, -12.9, .7, .7), V, 1.5); d.line([px((-3.25,-11.8)), px((-3.25,-13.7))], fill=NAVY, width=3*SS)
for z in (-4.1, -2, .1): hinh(hop(-13, z, 2.4, 1.5), X, 1.5)                                   # thân máy, 5 phần sáng dần
for i in range(5): hinh(hop(-10.9, -4.6+i*1.3, .6, .9), KIN, 1.2, r=.1)
for k, v in MAY.items(): hinh(o_cang(*v), V if k == "Quầy" else X, 1.6, r=.2)
for i in range(3): hinh(o_cang(16.6, 1-1.1*i, .55, .7), VANG, 1, r=.1)
for k, (s, t) in DOCK.items():
    tron(xz(s-(1.1 if k == 2 else 0), t-(1.1 if k == 1 else -1.1 if k == 3 else 0)), .62, NAVY, 2, TRANG)
    d.text(px(xz(s-(1.1 if k == 2 else 0), t-(1.1 if k == 1 else -1.1 if k == 3 else 0))), str(k), TRANG, F(18, True), anchor="mm")
tron((5.0,-8.0), .75, V, 1.6); tron((5.0,-8.0), .2, CAM, 1)                                       # chảo ăng-ten trên mái KH06
# 7. nhãn
nhan((0, 0), "Trung tâm kết nối", "một tầng, không thang")
nhan((-3.3, 9.6), "KH01", "Ngủ đông,\nhồi sức", 4); nhan((3.3, 9.8), "KH05", "Xưởng"); nhan((10.1, 2.4), "KH02", "Cửa khí", dx=-8)
nhan((10.1, -2.4), "KH03", "Kho"); nhan((2.9, -10.4), "KH06", "Liên lạc,\nShop", dx=-6); nhan((-3.25, -8.9), "KH04", "Khoang neo"); nhan((-9.4, -2), "KH13", "Động cơ", dx=14)
nhan(xz(20.4, 0), "KH07", "Cảng chữ U", dx=-6)
f = F(13, True)
for k, (s, t, w, h) in MAY.items():
    if k == "Quầy": continue
    x, y = px(xz(s, t)); w = d.textlength(k, f)+8*SS
    d.rounded_rectangle((x-w/2, y-9*SS, x+w/2, y+9*SS), 4*SS, fill=TRANG); d.text((x, y), k, NAVY, f, anchor="mm")
# khung camera của cảng
x0, y0 = px(xz(11.2, 7)); x1, y1 = px(xz(28.98, -7.14))
for a, b in (((11.2,7),(28.9,7)),((28.9,7),(28.9,-7)),((28.9,-7),(11.2,-7)),((11.2,-7),(11.2,7))): dut(xz(*a), xz(*b), CAM, 1.6, .3)
d.text((x1, y0-20*SS), "Một khung camera 17,8 x 14,1 u", CAM, F(14, True), anchor="ra")
# 8. tiêu đề, chú giải
d.text((24*SS, 12*SS), "Sơ đồ mặt bằng Ember", NAVY, F(28, True)); d.text((24*SS, 50*SS), "Nhìn thẳng từ trên, xoay theo camera isometric: cạnh phải của tờ là bên phải màn hình", NHAT, F(15))
d.text((1896*SS, 20*SS), "Dựng bằng code, concept, duyệt 2026-12-24", NHAT, F(15), anchor="ra")
L = 1290; y = 70
def cot(tieu, dong, y):
    d.text((L*SS, y*SS), tieu, NAVY, F(18, True)); y += 28
    for t in dong:
        tu, h = t.split(" "), ""; dau = True
        for w in tu+[None]:
            if w is None or d.textlength(h+" "+w, F(15)) > 590*SS:
                if dau: d.ellipse((L*SS, (y+8)*SS, (L+6)*SS, (y+14)*SS), fill=CAM)
                d.text(((L+14)*SS, y*SS), h, NAVY, F(15)); y += 21; h = w or ""; dau = False
            else: h = (h+" "+w).strip()
        y += 3
    return y+10
y = cot("GDD đã chốt", ["Một tầng, cụm module quanh trung tâm, bố cục cố định (D-C1-18)", "8 chức năng chương 1: KH01 tới KH07 và KH13 giai đoạn 1",
    "Cảng là khu riêng, 3 dock chữ U đối diện Fabricator và khu bảo trì (D-TRADE-22)", "Trục cảng chạy ngang màn (P-GDM-04)"], y)
y = cot("Vì sao xếp như vậy", ["Cửa khí, Kho nằm cạnh nhau, Xưởng ở cạnh kề: về chuyến là xem đồ rồi chế ngay", "Kho sát cổ nối ra Cảng: liếc kho rồi sang chuẩn bị menu", "Liên lạc sát Cảng vì cùng do Thông dịch viên phụ trách",
    "Buồng ngủ đông và Xưởng nằm phía xa camera nên thấy trọn tường trong. Động cơ quay loa ra ngoài, 5 khối đèn quay vào trung tâm", "Quãng đi dài nhất, động cơ tới dock 2, khoảng 35 u, 6,4 giây ở tốc độ 5,5 u/s (REFERENCE)"], y)
cot("GDD chưa chốt, tờ này là đề xuất", ["Kích thước phòng, vị trí cửa, thứ tự phòng quanh trung tâm (TBD-20). Phòng 6 x 6 u lấy theo 5 phòng đã vẽ",
    "Khoảng cách và vị trí máy trong cảng (TBD-20, TBD-24)", "Chỗ của 5 khoang sau MVP. Trong MVP bốn chỗ nối là vách bịt trơn, không phải cửa khóa (T3, PROPOSED)",
    "Vỏ trạm ở map.md là ô 40 x 24 u, cụm này rộng 34 x 33 u chưa tính cánh pin. Phải sửa một bên", "Phòng Cảng vẽ ngày 23/12 xếp 3 cửa neo thẳng hàng ở tường sau, khác chữ U. Cần vẽ lại"], y)
d.line([(L*SS, 1000*SS), ((L+44)*SS, 1000*SS)], fill=CAM, width=4*SS); d.text(((L+56)*SS, 990*SS), "Cửa đi được", NAVY, F(15))
d.line([((L+200)*SS, 1000*SS), ((L+244)*SS, 1000*SS)], fill=NAVY, width=9*SS); d.line([((L+200)*SS, 1000*SS), ((L+244)*SS, 1000*SS)], fill=(170,166,186), width=5*SS); d.text(((L+256)*SS, 990*SS), "Vách bịt", NAVY, F(15))
for i in range(4): d.line([((L+380+i*12)*SS, 1000*SS), ((L+387+i*12)*SS, 1000*SS)], fill=NHAT, width=2*SS)
d.text(((L+436)*SS, 990*SS), "Chừa cho sau MVP", NAVY, F(15))
im = im.resize((1920, 1080), Image.LANCZOS)
im.save("03-so-do-ember-v1.png")
