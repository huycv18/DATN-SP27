"""ART-68: hình lớn và vật vừa ở lớp sâu, chi tiết trôi, theo bảng DEC-### ở ban-giao/art/boi-canh-tung-noi.md mục 2."""
import mon_ben as B
from mon_ben import *
P_ = lambda x, y, z=0.: B.P_(x, y, z)
TUONG = {"dat": ((150, 104, 104), (118, 80, 92), (80, 56, 78)), "xam": ((120, 128, 132), (92, 100, 116), (62, 68, 94)), "tim": ((132, 110, 146), (102, 84, 124), (70, 58, 96)), "lam": ((104, 118, 152), (80, 92, 130), (54, 62, 98)), "hong": ((158, 122, 128), (126, 94, 112), (86, 64, 90)), "nau": ((132, 116, 112), (104, 90, 98), (70, 60, 80))}
VAI_G = ((186, 176, 178), (150, 140, 160), (104, 98, 134)); GO_ = ((136, 98, 84), (108, 76, 76), (74, 52, 68)); BANG_ = ((176, 192, 216), (128, 146, 186), (84, 98, 146)); DA_L = ((74, 78, 108), (56, 58, 90), (38, 40, 70)); CAP_ = ((78, 76, 110), (58, 56, 90), (40, 38, 68))

def gop(p, x0, x1, y0, y1, z0, z1, f):
    """Chỉ tính các khối trong một buồng cho những điểm ở gần buồng đó, chỗ khác dùng khoảng cách tới hộp bao."""
    d = np.maximum(hx(p, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, .0), 0); g = np.flatnonzero(d < .25); o = []
    for t, c, v in f(p[g] if len(g) else p[:1]): a = d + .1; a[g] = v[:len(g)]; o.append((t, c, a))
    return o
@mon("DEC-002_khoang-xe-doi", U=84, base=dict(w=10, d=6.4), dung="Khoang dân cư xẻ đôi, hai tầng sáu buồng", net=.026, sau=11, hat=(.03, .018))
def khoang_xe_doi():
    XV, H1 = (-4.9, -1.6, 1.8, 4.9), 2.3; TB = (("dat", "xam", "tim"), ("lam", "nau", "hong"))
    def rang(x, y, b): return .16 * np.sin(x * 5.1 + b) + .1 * np.sin(x * 11.3 + y * 7 + 2 * b)
    def giuong(p, x, y, z, tang=2): o = [("khung", "go", nhieu_([oz(p, x + a, y + b, z, z + (.32 + .72 * (tang - 1)) + .3, .035) for a in (-.36, .36) for b in (-.78, .78)] + [hx(p, x, y, z + .26 + .74 * i, .78, 1.62, .08) for i in range(tang)]))]; o += [("nem", "vai", nhieu_([hx(p, x, y, z + .36 + .74 * i, .7, 1.52, .13, .05) for i in range(tang)])), ("chan", "chan", nhieu_([hx(p, x, y - .3, z + .4 + .74 * i, .74, .88, .11, .05) for i in range(tang)])), ("goi", "goi", nhieu_([hx(p, x, y + .56, z + .46 + .74 * i, .46, .28, .11, .05) for i in range(tang)]))]; return o
    def gh(p, x, y, z, h=1): return nhieu_([hx(p, x, y, z + .33, .34, .34, .05), hx(p, x + .16 * h, y, z + .56, .04, .34, .4)] + [oz(p, x + a, y + b, z, z + .33, .022) for a in (-.13, .13) for b in (-.13, .13)])
    def canh(p):
        x, y, z = p @ X_, p @ Y_, p[:, 2]; o = []
        o.append(("san0", "san", np.maximum(hx(p, 0, 0, .1, 10, 6.4, .22, .02), -(y + 3.0 + rang(x, 0, 1.)) * .8))); o.append(("san1", "san", np.maximum(hx(p, 0, 1.7, H1 + .1, 10, 3.2, .2, .02), -(y - .32 + rang(x, 0, 3.)) * .8)))
        cao = lambda b: 4.75 - .2 * np.sin(x * 2.3 + b) - .16 * np.sin(x * 6.7 + y * 5)
        o.append(("t_bac", "tuong", np.maximum(hx(p, 0, 3.2, 2.4, 10, .14, 5, .01), (z - cao(0)) * .8))); o.append(("t_dong", "tuong", np.maximum(np.maximum(hx(p, 4.95, 0, 2.4, .14, 6.4, 5, .01), (z - cao(2)) * .8), np.minimum(z - (1.7 + .1 * np.sin(y * 7)), -(y - .5)) * .7)))
        for i, a in enumerate(XV[1:3]): o.append((f"v{i}", "tuong", np.minimum(np.maximum(hx(p, a, .1, 1.2, .1, 6.0, 2.2, .01), (z - (2.2 - np.clip(-.3 - y, 0, 3) * .62 - .09 * np.sin(y * 9))) * .75), np.maximum(hx(p, a, 1.8, 3.6, .1, 2.8, 2.4, .01), (z - (4.5 - np.clip(1.6 - y, 0, 3) * .8 - .1 * np.sin(y * 8 + 1))) * .75))))
        o.append(("t_tay", "tuong", np.minimum(np.maximum(hx(p, -4.95, .4, .8, .14, 5.6, 1.4, .01), (z - (.75 + .1 * np.sin(y * 6))) * .8), np.maximum(hx(p, -4.95, 1.9, 3.1, .14, 2.6, 1.6, .01), (z - (3.05 + .1 * np.sin(y * 7))) * .8))))
        k = H1 + .2
        o += gop(p, -4.9, -1.7, -3.0, .1, .2, 2.4, lambda p: [("ban", "go", nhieu_([hx(p, -3.3, -1.5, .78, 1.5, .84, .07)] + [oz(p, -3.3 + a, -1.5 + b, .2, .78, .035) for a in (-.6, .6) for b in (-.3, .3)])), ("dia", "goi", nhieu_([oz(p, -3.3 + a, -1.5 + b, .81, .84, .13) for a, b in ((-.42, -.18), (.0, .2), (.45, -.16))] + [oz(p, -3.0, -1.5, .81, .98, .05), oz(p, -3.55, -1.36, .81, .94, .045)])), ("ghe", "khung_", nhieu_([gh(p, -4.3, -1.5, .2, -1), gh(p, -3.3, -2.4, .2), gh(p, -2.3, -1.5, .2), gh(p, -3.4, -.5, .2)])), ("tham", "chan", hx(p, -3.3, -1.5, .22, 2.2, 1.7, .03)), ("day", "sat", oz(p, -3.3, -1.5, 1.9, 2.35, .012)), ("chup", "khung_", loe(p, P_(-3.3, -1.5, 1.72), P_(-3.3, -1.5, 1.94), .24, .07)), ("den", "den", cau(p, P_(-3.3, -1.5, 1.72), .1))])
        o += gop(p, -1.6, 1.8, -2.4, 1.0, .2, 1.9, lambda p: [("bep", "khung_", nhieu_([hx(p, .1, .55, .62, 2.6, .6, .84), hx(p, 1.3, -.6, .62, .6, 1.6, .84)])), ("matbep", "goi", nhieu_([hx(p, .1, .55, 1.06, 2.7, .66, .06), hx(p, 1.3, -.6, 1.06, .66, 1.66, .06)])), ("noi", "sat", nhieu_([oz(p, -.6, .5, 1.09, 1.3, .16), oz(p, -.1, .55, 1.09, 1.2, .13), oz(p, 1.3, -.9, 1.09, 1.36, .1)])), ("tulanh", "goi", hx(p, -1.2, .6, 1.0, .6, .62, 1.6, .04)), ("thung", "go", nhieu_([hx(p, -.5, -1.6, .42, .5, .5, .44), hx(p, .1, -2.0, .34, .4, .4, .28)]))])
        o += gop(p, 1.9, 4.9, -2.1, .8, .2, 1.7, lambda p: giuong(p, 4.3, -.1, .2) + [("ban2", "go", nhieu_([hx(p, 2.4, .1, .72, .7, 1.1, .06), hx(p, 2.4, .1, .46, .6, 1.0, .5)])), ("vali", "chan", hx(p, 3.1, -1.9, .42, .56, .24, .42, .05)), ("tham2", "tham", hx(p, 3.2, -1.3, .22, 1.8, 1.4, .03))])
        o += gop(p, -4.8, -1.6, 1.3, 3.1, k, k + 1.7, lambda p: [("giuong2", "go", hx(p, -4.0, 2.2, k + .2, 1.5, 1.7, .26)), ("nem2", "vai", hx(p, -4.0, 2.2, k + .4, 1.4, 1.6, .18, .06)), ("chan2", "chan", hx(p, -4.0, 1.9, k + .44, 1.46, 1.0, .18, .06)), ("goi2", "goi", nhieu_([hx(p, -4.35, 2.8, k + .54, .5, .3, .13, .05), hx(p, -3.65, 2.8, k + .54, .5, .3, .13, .05)])), ("ke", "go", np.maximum(hx(p, -2.1, 2.86, k + .8, .8, .4, 1.6), -nhieu_([hx(p, -2.1, 2.7, k + .32 + .5 * i, .7, .5, .4) for i in range(3)]))), ("sach", "chan", nhieu_([hx(p, -2.36 + .1 * j, 2.86, k + .26 + .5 * i, .07, .22, .26 - .05 * (j % 3)) for i in range(3) for j in range(5)])), ("cotden", "sat", oz(p, -3.05, 2.86, k, k + .84, .025)), ("den2", "den", cau(p, P_(-3.05, 2.86, k + .9), .1))])
        o += gop(p, -1.4, 1.2, 1.2, 3.1, k, k + 1.6, lambda p: [("tu", "khung_", nhieu_([hx(p, -1.0 + .62 * i, 2.8, k + .8, .58, .56, 1.6) for i in range(4)])), ("ao", "tham", nhieu_([hx(p, .1, 1.7, k + .12, .5, .34, .16, .06), hx(p, -.7, 1.5, k + .1, .4, .3, .12, .05)]))])
        o += gop(p, 1.9, 4.9, 1.1, 3.1, k, k + 1.0, lambda p: [(t + "3", c, d) for t, c, d in giuong(p, 4.25, 2.1, k, 1)] + [("banhoc", "go", nhieu_([hx(p, 2.5, 2.7, k + .55, 1.0, .5, .06)] + [oz(p, 2.5 + a, 2.7 + b, k, k + .55, .03) for a in (-.44, .44) for b in (-.2, .2)])), ("ghe3", "khung_", gh(p, 2.5, 2.05, k)), ("bong", "chan", cau(p, P_(3.3, 1.3, k + .16), .16)), ("den3", "den", cau(p, P_(2.2, 2.75, k + .74), .09))])
        return o + [("thep", "sat", nhieu_([thanh(p, P_(a, -3.05, .1), P_(a + .1, -3.5, .02), .035) for a in (-4, -2.7, -1.1, .6, 2.2, 3.9)] + [thanh(p, P_(a, .4, H1 + .1), P_(a + .06, -.05, H1 - .02), .03) for a in (-4.3, -2.4, -.4, 1.2, 3.1, 4.5)]))]
    def son(H):
        x, y, z = toa(H); den(H, "den", "den2", "den3"); m = H.la("t_bac", "t_dong", "v0", "v1", "t_tay"); cot = np.where(x + np.where(np.abs(H.N @ X_) > .7, -.1 * np.sign(H.N @ X_) * -1, 0) < XV[1], 0, np.where(x + np.where(np.abs(H.N @ X_) > .7, .1 * np.sign(H.N @ X_), 0) < XV[2], 1, 2))
        for t in (0, 1):
            for c in (0, 1, 2): q = m & ((z > H1 + .1) == bool(t)) & (cot == c) & (H.N[:, 2] < .6); H.mau[q] = np.array(TUONG[TB[t][c]], float)[H.bac[q]]
        H.mau[m & (H.N[:, 2] > .6)] = (160, 150, 170); s = H.la("san0", "san1") & len_(H); H.ve(s, np.abs(np.mod(y, .4) - .2), .005); H.ve(m & (H.N[:, 2] < .6), np.abs(np.mod(z - .2, 2.4) - .16), .007)      # ván sàn, chân tường
        w = H.la("t_bac")
        for a, b, r_, h in ((-3.6, 1.55, .3, .22), (.2, 1.7, .34, .2), (3.0, 1.6, .22, .28), (-3.9, 3.85, .26, .2), (3.6, 3.8, .3, .22)): k = np.maximum(np.abs(x - a) - r_, np.abs(z - b) - h); H.mau[w & (k < 0)] = np.array((168, 158, 172)) if a > 0 else np.array((96, 104, 146)); H.ve(w, np.abs(k), .014)      # khung tranh, ô cửa
        H.ve(H.la("tu") & phai_(H), np.abs(np.mod(x + 1.29, .62)), .012); H.ve(H.la("bep") & phai_(H), np.abs(np.mod(x, .65)), .008); H.ve(H.la("chan", "chan2", "tham"), np.abs(np.mod(x + y, .34) - .17), .004); H.ve(H.la("tulanh") & (H.N[:, 2] < .5), np.abs(z - 1.25), .01)
    return canh, {"san": SAT, "tuong": TUONG["xam"], "go": GO_, "vai": VAI_G, "chan": TUONG["dat"], "goi": ((206, 198, 200), (168, 160, 176), (118, 112, 146)), "khung_": TUONG["nau"], "sat": SAT, "tham": TUONG["lam"], "den": DEN_}, (-7.0, 7.0, -4.4, 7.3), son

@mon("DEC-003_suon-cong", U=108, base=dict(w=8, d=4), dung="Bốn xương sườn cong chung một sống", net=.03, sau=9)
def suon_cong():
    def cung(p, x, r, g0, g1): q = p - P_(x, 0, .3); a, b = q @ Y_, q[:, 2]; g = np.arctan2(b, a); d = np.maximum(np.abs(np.hypot(a, b) - r) - .16, np.abs(q @ X_) - .2); t = np.clip(g, g0, g1); return np.maximum(d, np.where((g > g0) & (g < g1), -9, np.minimum(np.abs(g - g0), np.abs(g - g1)) * r))
    def canh(p): return [("song", "sat", nhieu_([hx(p, 0, -2.0, .3, 8, .5, .4, .05), hx(p, 0, -2.0, .56, 8, .74, .1, .03)]))] + [(f"s{i}", "vo", cung(p, x, 2.0, .5 + .22 * (i % 2), 3.14) * .9) for i, x in enumerate((-3.1, -1.05, 1.0, 3.05))] + [("giang", "sat", nhieu_([thanh(p, P_(-3.1, 2 * cos(g), .3 + 2 * sin(g)), P_(3.05 if g > 1.8 else 1.0, 2 * cos(g), .3 + 2 * sin(g)), .06) for g in (1.4, 2.3)]))]
    def son(H): x, y, z = toa(H); g = np.arctan2(z - .3, y); m = np.zeros(len(x), bool); [m.__ior__(H.la(f"s{i}")) for i in range(4)]; H.ve(m, np.abs(np.mod(g, .3) - .15) * 2, .01); H.ve(H.la("song"), np.abs(np.mod(x, 1.) - .5), .01)
    return canh, {"sat": SAT, "vo": VO_L}, (-5.4, 5.4, -3.6, 4.6), son

@mon("DEC-010_ang-ten", U=108, base=dict(r=.4), dung="Cột ăng ten giàn ba chân, đầu gãy gập", net=.022, sau=6)
def ang_ten():
    c = [v3(.26 * cos(rad(g)), .26 * sin(rad(g)), 0) for g in (90, 210, 330)]; T0, T1, T2 = v3(0, 0, 0), v3(0, 0, 3.6), v3(1.35, .1, 4.3)
    def canh(p): return [("chan", "kem", nhieu_([thanh(p, k, T1 + k * .5, .04) for k in c] + [thanh(p, T1 + k * .5, T2 + k * .3, .034) for k in c])), ("cheo", "sat", nhieu_([thanh(p, c[i % 3] * (1 - i / 22) + Z * 3.6 * i / 11, c[(i + 1) % 3] * (1 - (i + 1) / 22) + Z * 3.6 * (i + 1) / 11, .024) for i in range(11)])), ("de", "gach", tru(p, v3(0, 0, .06), Z, .42, .07)), ("nhanh", "sat", nhieu_([thanh(p, v3(-w, 0, h), v3(w, 0, h), .024) for w, h in ((.8, 1.9), (.62, 2.5), (.48, 3.0))])), ("dia", "kem", nhieu_([tru(p, v3(-.8, .1, 1.9), v3(0, .7, .7), .2, .02), tru(p, v3(.62, .1, 2.5), v3(0, .7, .7), .16, .02)])), ("den", "den", cau(p, T2 + v3(.1, 0, .05), .07)), ("day", "sat", nhieu_([thanh(p, T2, T2 + v3(.2, 0, -.7), .014), thanh(p, T1, T1 + v3(-.3, .1, -.9), .014)]))]
    return canh, {"kem": VO, "sat": SAT, "gach": GACH, "den": phang(HP)}, (-1.2, 1.9, -.6, 4.0), lambda H: den(H, "den")

@mon("DEC-011_gian-pin-gay", U=108, base=dict(w=6, d=2.5), xoay=-14, dung="Giàn pin gãy, thiếu hai tấm", net=.022, sau=7)
def gian_pin():
    TAM_ = [(-2.3, .66), (-1.1, .66), (1.3, .66), (2.5, .66), (-2.3, -.66), (.1, -.66), (1.3, -.66)]
    def canh(p): return [("song", "sat", nhieu_([ox(p, 0, 0, .5, .1, 6.2)] + [oy(p, x, 0, .5, .05, 2.6) for x in (-2.9, -1.7, -.5, .7, 1.9, 3.1)])), ("khung", "kem", nhieu_([hx(p, x, y, .52, 1.1, 1.14, .08) for x, y in TAM_])), ("tam", "pin", nhieu_([hx(p, x, y, .565, .98, 1.02, .03) for x, y in TAM_])), ("gay", "kem", hop(p, P_(.4, .95, .3), (.5, .5, .035), xoay(38, X_) @ T_, .01)), ("gay2", "pin", hop(p, P_(.4, .95, .3) + (xoay(38, X_) @ T_)[2] * .04, (.44, .44, .02), xoay(38, X_) @ T_, .01)), ("day", "sat", nhieu_([thanh(p, P_(-.5, 1.2, .5), P_(-.2, 1.7, .1), .02), thanh(p, P_(-3.0, -1.2, .5), P_(-3.5, -1.5, .2), .02)]))]
    def son(H): x, y, z = toa(H); m = H.la("tam") & len_(H); [H.ve(m, np.abs(np.mod(q, .33) - .165), .006) for q in (x + .02, y + .1)]; H.ve(m, np.abs(x + .4 * y - 1.5 - .06 * np.sin(y * 14)), .009)
    return canh, {"sat": SAT, "kem": VO, "pin": ((70, 80, 142), (50, 58, 118), (34, 40, 88))}, (-3.6, 3.6, -2.6, 2.6), son

@mon("DEC-013_ong-lon", U=108, base=dict(w=4, d=1), dung="Ống lớn gãy một đầu, có đai siết", net=.024)
def ong_lon(bang=False):
    def canh(p):
        x, y, z = p @ X_, p @ Y_, p[:, 2]; g = np.arctan2(z - .5, y); d = ox(p, 0, 0, .5, .46, 4.2); o = [("ong", "vo", np.maximum(np.maximum(d, -(np.hypot(y, z - .5) - .38)), -(x + 1.75 + .16 * np.sin(g * 3) + .1 * np.sin(g * 7 + 1)) * .8)), ("dai", "gach", nhieu_([np.maximum(ox(p, a, 0, .5, .53, .2), -(np.hypot(y, z - .5) - .44)) for a in (-.9, .5, 1.7)])), ("long", "toi", ox(p, 1.9, 0, .5, .4, .1)), ("bich", "sat", nhieu_([hx(p, a, -.5, .5, .16, .1, .16) for a in (-.9, .5, 1.7)]))]
        return o + ([("bang", "bang", nhieu_([elip(p @ T_.T, v3(a, b, c), r, (.55, 1, 1.5)) for a, b, c, r in ((-1.2, -.16, .84, .34), (.1, -.2, .8, .4), (1.2, -.12, .86, .3), (.5, .1, .9, .3))] + [elip(p, P_(a, -.46, .34), .1, (1, 1, .32)) for a, h in ((-1.4, .5), (-.9, .7), (-.2, .6), (.3, .8), (1.1, .5), (1.5, .6))]))] if bang else [])
    def son(H): x, y, z = toa(H); dut(H, H.la("ong"), y + .16, x, .007, .4, .1); H.ve(H.la("ong"), np.hypot(x - 1.1, z - .9) - .02, .01)
    return canh, {"vo": VO_L, "gach": GACH, "toi": TOI_, "sat": SAT, "bang": BANG_}, (-2.6, 2.6, -1.9, 2.1), son
mon("DEC-013b_ong-bang", U=108, base=dict(w=4, d=1), dung="Ống lớn phủ băng", net=.024)(lambda: ong_lon(True))

@mon("DEC-014_container", U=108, base=dict(w=3, d=1.4), xoay=12, dung="Container dân cư, sơn bạc màu, cửa hé", net=.024)
def container():
    def canh(p): return [("than", "son", np.maximum(hx(p, 0, 0, .72, 3, 1.4, 1.36, .04), -hx(p, -1.5, 0, .7, .3, 1.16, 1.1, .02))), ("goc", "sat", nhieu_([hx(p, a, b, c, .18, .18, .18, .02) for a in (-1.43, 1.43) for b in (-.63, .63) for c in (.1, 1.34)])), ("cua", "son2", nhieu_([hop(p, P_(-1.62, -.52, .7), (.28, .035, .55), xoay(-24) @ T_, .01), hx(p, -1.47, .3, .7, .05, .56, 1.1)])), ("trong", "toi", hx(p, -1.3, 0, .7, .06, 1.1, 1.06)), ("do", "chan", nhieu_([hx(p, -1.38, -.1, .3, .14, .3, .26, .04), hx(p, -1.38, .06, .5, .12, .24, .16, .04)])), ("day", "kem", nhieu_([hx(p, a, 0, 1.42, .1, 1.46, .035) for a in (-.6, .7)] + [hx(p, a, -.72, .72, .1, .035, 1.4) for a in (-.6, .7)]))]
    def son(H): x, y, z = toa(H); m = H.la("than"); H.ve(m & (phai_(H) | len_(H)), np.abs(np.mod(x, .25) - .125), .007); k = np.abs(z - 1.0) < .13; q = m & phai_(H) & k & (np.sin(x * 9) + np.sin(x * 23) > -.9); H.mau[q] = np.array(KEM, float)[H.bac[q]] * .86; [H.ve(m & phai_(H), np.abs(z - .55 - .03 * np.sin(x * 17 + a)) + 9 * (np.abs(x - .05 - a * .1) > .3), .009) for a in (0, 1)]      # hai dòng tên viết tay, chỉ là nét nguệch ngoạc
    return canh, {"son": TUONG["lam"], "son2": TUONG["lam"], "sat": SAT, "toi": TOI_, "chan": TUONG["dat"], "kem": KEM}, (-2.4, 2.4, -1.8, 2.2), son

def elip(p, c, r, k): return (np.linalg.norm((p - c) * k, axis=1) - r) / max(k)      # khối bầu, k là hệ số nén từng trục
def da_goc(p, c, r, h, mam, n=9):
    """Tảng đá góc cạnh: cắt khối tròn bằng vài mặt phẳng."""
    g = np.random.default_rng(mam); q = (p - c) / np.array((r, r, h)); d = np.linalg.norm(q, axis=1) - 1.12; a = g.normal(size=(n, 3)); a[:, 2] = np.abs(a[:, 2]) * .8; a /= np.linalg.norm(a, axis=1)[:, None]
    for k, t in zip(a, g.uniform(.72, .95, n)): d = np.maximum(d, q @ k - t)
    return np.maximum(d * min(r, h) * .8, -(p[:, 2] - c[2] + h * .55))
def nhon(p, c, r, h, ngh=(0, 0), n=6):
    """Trụ nhọn nhiều cạnh."""
    t = v3(ngh[0], ngh[1], 1); T = he(t); q = (p - c) @ T.T; w = np.abs(np.stack([q[:, 0] * cos(g) + q[:, 1] * sin(g) for g in np.arange(3) * pi / 3], 1)).max(1); k = q[:, 2] / h; return np.maximum((w - r * np.clip(1 - .55 * k, .2, 1)) * .9, np.maximum((w + (q[:, 2] - h) * .3) * .9, -q[:, 2] - .1))
@mon("DEC-015_da-bang", U=108, base=dict(w=3, d=2.5), dung="Cụm đá băng, gốc phủ băng", net=.024)
def da_bang():
    K = [(v3(-.7, .1, .55), 1.0, .95, 3), (v3(.75, .2, .45), .85, .75, 8), (v3(.1, -.75, .8), .9, 1.25, 11), (v3(1.35, -.35, .3), .5, .5, 21), (v3(-1.45, .5, .25), .42, .42, 25)]
    def canh(p): return [(f"d{i}", "da", da_goc(p, *k)) for i, k in enumerate(K)] + [("bang", "bang", nhieu_([elip(p, v3(a, b, .1), r, (1, 1, 2.6)) for a, b, r in ((-.6, .9, .6), (.5, 1.0, .6), (1.3, .5, .5), (-1.4, .8, .4), (0, 1.1, .5))] + [nhon(p, v3(a, b, 0), r, h, (n_, 0)) for a, b, r, h, n_ in ((.05, .95, .13, .8, .1), (-.95, .95, .1, .55, -.25), (1.05, .85, .1, .6, .3))]))]
    def son(H): x, y, z = H.p.T; m = ~H.la("bang"); H.ve(m, np.abs(x * .7 + z - 1.0 - .12 * np.sin(y * 6)) + 9 * (x < -.2), .012); q = m & (np.abs(x * .5 - z + .35 + .1 * np.sin(x * 9)) < .05); H.mau[q] = BANG_[1]
    return canh, {"da": DA_L, "bang": BANG_}, (-2.4, 2.4, -1.6, 2.4), son
@mon("DEC-016_cot-bang", U=108, base=dict(r=.6), dung="Cột băng mọc thành trụ nhọn, đục ở gốc", net=.022, sau=5)
def cot_bang():
    K = [(0, 0, .36, 2.6, (.04, 0)), (-.44, .16, .24, 1.7, (-.12, .02)), (.42, .2, .22, 1.35, (.16, .0)), (.14, .44, .19, .95, (.1, .1)), (-.2, -.34, .24, 2.0, (-.05, -.08)), (-.7, .34, .13, .8, (-.25, .1)), (.72, .42, .12, .62, (.3, .1))]
    def canh(p): return [(f"c{i}", "bang", nhon(p, v3(a, b, 0), r, h, n)) for i, (a, b, r, h, n) in enumerate(K)] + [("goc", "duc", nhieu_([elip(p, v3(a, b, 0), r, (1, 1, 2.2)) for a, b, r in ((0, .2, .75), (-.5, .4, .42), (.55, .45, .4))]))]
    def son(H): x, y, z = H.p.T; m = ~H.la("goc"); t = np.clip(1 - z / .9, 0, 1)[:, None] * .5; H.mau[m] = (H.mau * (1 - t) + np.array((196, 204, 226)) * t)[m]; [H.ve(m, np.abs(x + a - .05 * z) + 9 * ((z < b) | (z > b + .5)), .006) for a, b in ((.06, .9), (-.42, .5), (.48, .6))]
    return canh, {"bang": BANG_, "duc": ((184, 194, 216), (144, 154, 188), (100, 110, 154))}, (-1.4, 1.4, -.9, 2.3), son

def cap_cong(p, A, B_, r, vong, n=14):
    """Cáp cong từ A tới B_, võng xuống vong u, có gợn."""
    t = np.linspace(0, 1, n); q = [A + (B_ - A) * k + v3(.12 * sin(9 * k + A[0] * 3), .08 * sin(7 * k), -vong * 4 * k * (1 - k)) for k in t]; return nhieu_([thanh(p, a, b, r * (1.15 - .4 * k)) for a, b, k in zip(q, q[1:], t)])
@mon("DEC-017_bui-cap-re", U=108, base=dict(w=5, d=3), dung="Búi cáp to đan nhau, rủ xuống như rễ cây", net=.024, sau=8)
def bui_cap():
    g = np.random.default_rng(7); D_ = [(v3(g.uniform(-1.1, 1.1), g.uniform(-.4, .4), 5.2 + g.uniform(-.2, .2)), v3(g.uniform(-2.5, 2.5), g.uniform(-.6, .8), g.uniform(-.3, 2.4)), g.uniform(.07, .17), g.uniform(-.35, .5)) for _ in range(15)]
    def canh(p): return [(f"c{i % 5}_{i}", "cap2" if i % 5 == 2 else "cap", cap_cong(p, *d)) for i, d in enumerate(D_)] + [("goc", "sat", nhieu_([tru(p, v3(0, 0, 5.1), Z, 1.35, .22, .05), tru(p, v3(0, 0, 4.86), Z, 1.1, .1, .03)])), ("dau", "kem", nhieu_([thanh(p, d[1], d[1] + v3(.05, 0, -.16), d[2] * .5) for d in D_[::2]])), ("dai", "gach", nhieu_([vanh(p, v3(0, 0, z), Z, r, .05) for z, r in ((4.4, .92),)]))]
    def son(H): x, y, z = H.p.T; H.ve(~H.la("goc", "dau"), np.abs(np.mod(z * 1. + x * .3, .5) - .25) * .8, .006)
    return canh, {"cap": CAP_, "cap2": ((112, 78, 84), (86, 58, 74), (58, 40, 60)), "sat": SAT, "kem": BANG_, "gach": SAT}, (-3.6, 3.6, -.9, 4.4), son
@mon("DEC-005_nen-da-bang", U=108, base=dict(w=12, d=9), dung="Mảng đá liền có mạch băng, mặt vát lớn", net=.03, sau=14, hat=(.03, .02))
def nen_da():
    g = np.random.default_rng(15); K = [(v3(a, b, g.uniform(-.4, .2)), g.uniform(1.9, 3.0), g.uniform(1.4, 2.6), 40 + i) for i, (a, b) in enumerate(((-4.4, .6), (-1.8, -.9), (1.0, .3), (3.9, -.7), (-2.6, 2.4), (.4, 2.8), (3.2, 2.2), (5.6, 1.2), (-5.9, 2.2)))]
    def canh(p): return [(f"d{i}", "da", da_goc(p, *k, n=11)) for i, k in enumerate(K)] + [("bang", "bang", nhieu_([elip(p, v3(a, b, .0), r, (1, 1, 3)) for a, b, r in ((-3.2, 1.2, 1.0), (-.6, 1.6, 1.1), (2.2, 1.4, 1.0), (4.6, 1.2, .9), (-.4, 3.6, .9), (-4.4, 3.0, .8))]))]
    def son(H):
        x, y, z = H.p.T; m = ~H.la("bang")
        for a, b, c in ((.5, .8, .6), (-.6, .7, 1.2), (.2, 1, -.8)): v = np.abs(np.mod(x * a + z * b + y * .2 + c + .16 * np.sin(x * 3.1 + y * 2), 2.6) - 1.3); q = m & (v < .06); H.mau[q] = np.array(BANG_[1]) * .8; H.ve(m, np.abs(v - .06), .008)
        v = np.hypot(np.mod(x * 1.7 + z, 1.9) - .95, np.mod(y * 1.3 - z * .9, 1.7) - .8); H.mau[m & (v < .07)] = (136, 156, 206); H.tron |= m & (v < .07)      # DEC-034 đốm khoáng lam xám
    return canh, {"da": DA_L, "bang": ((124, 142, 180), (94, 110, 156), (62, 74, 120))}, (-9, 9, -5, 5.6), son

# ---------------------------------------------------------------- chi tiết trôi
def vun(mam, n=11):
    g = np.random.default_rng(mam); V = [(v3(g.normal(0, .5), g.normal(0, .3), g.uniform(0, .5)), g.uniform(.05, .2), g.integers(4), xoay(g.uniform(0, 180), v3(*g.normal(size=3)) + 1e-3)) for _ in range(n)]
    V = [(c, r, k, xoay(g.uniform(0, 180), (lambda q: q / np.linalg.norm(q))(g.normal(size=3)))) for c, r, k, _ in V]
    def canh(p): return [(f"m{i}", ("vo", "sat", "kem", "gach")[k], hop(p, c, (r, r * (.7 if k < 2 else .35), r * .16), T, .005) if k != 1 else tru(p, c, T[2], r * .5, r * .35)) for i, (c, r, k, T) in enumerate(V)]
    return canh, {"vo": VO, "sat": SAT, "kem": VO_L, "gach": GACH}, (-1.7, 1.7, -1.2, 1.3), None
for i, t in enumerate("abc"): mon(f"DEC-020{t}_vun", U=108, base=dict(r=.7), dung="Đám vụn vỏ, bu lông", net=.016)(lambda i=i: vun(5 + i))
@mon("DEC-021_cap-dut", U=108, base=dict(w=2, d=.3), dung="Sợi cáp đứt uốn sóng, đầu toác", net=.018)
def cap_dut():
    q = [v3(-1 + 2 * t, .16 * sin(7 * t), .25 + .22 * sin(5 * t + 1)) for t in np.linspace(0, 1, 16)]
    def canh(p): return [("cap", "cap", nhieu_([thanh(p, a, b, .05) for a, b in zip(q, q[1:])])), ("soi", "kem", nhieu_([thanh(p, q[-1], q[-1] + v3(.16 * cos(g), .06, .16 * sin(g)), .014) for g in (-.7, -.1, .5, 1.1)] + [thanh(p, q[0], q[0] - v3(.14 * cos(g), .05, .14 * sin(g)), .014) for g in (-.4, .4)]))]
    return canh, {"cap": CAP_, "kem": KEM}, (-1.5, 1.5, -.7, .9), None
@mon("DEC-022_bang-vun", U=108, base=dict(r=.6), dung="Đám băng vụn", net=.014)
def bang_vun():
    g = np.random.default_rng(3); V = [(v3(g.normal(0, .34), g.normal(0, .2), g.uniform(0, .36)), g.uniform(.03, .13), i) for i in range(15)]
    def canh(p): return [(f"b{i}", "bang", da_goc(p, c, r, r, 60 + i, 7)) for c, r, i in V]
    return canh, {"bang": BANG_}, (-1.3, 1.3, -.8, 1.0), None
def do_nha(ten, f, U=162, base=.3, **k): mon(f"DEC-024_{ten}", U=U, base=dict(r=base), dung="Đồ nhà trôi", net=.018, dam=1.3, **k)(f)
def _ghe():
    T = xoay(34, v3(.6, .5, .62) / np.linalg.norm((.6, .5, .62))); c = v3(0, 0, .35)
    def canh(p): q = (p - c) @ T.T; h = lambda a, b, d, w, l, e: np.linalg.norm(np.maximum(np.abs(q - (a, b, d)) - np.array((w, l, e)) / 2 + .01, 0), axis=1) - .01; return [("ngoi", "dat", nhieu_([h(0, 0, 0, .4, .4, .06), h(.19, 0, .26, .05, .4, .36)])), ("chan", "sat", nhieu_([h(a, b, -.2, .04, .04, .38) for a in (-.16, .16) for b in (-.16, .16)]))]
    return canh, {"dat": TUONG["dat"], "sat": SAT}, (-.7, .7, -.5, .9), None
def _vali():
    T = xoay(-28, v3(.3, .9, .3) / np.linalg.norm((.3, .9, .3)))
    def canh(p): q = p - v3(0, 0, .3); return [("than", "go", hop(q, v3(0, 0, 0), (.32, .12, .22), T, .05)), ("dai", "kem", nhieu_([hop(q, T.T @ v3(a, 0, 0), (.035, .13, .235), T, .02) for a in (-.17, .17)])), ("quai", "sat", np.maximum(vanh(q, T.T @ v3(0, 0, .23), T[1], .08, .018), -(q @ T[2] - .22)))]
    return canh, {"go": TUONG["tim"], "kem": KEM, "sat": SAT}, (-.7, .7, -.4, .8), None
def _goi():
    T = xoay(24, v3(.8, .2, .5) / np.linalg.norm((.8, .2, .5)))
    def canh(p): return [("goi", "vai", hop(p, v3(-.1, 0, .25), (.26, .19, .06), T, .06)), ("chan", "chan", np.minimum(hop(p, v3(.28, .1, .16), (.24, .2, .03), T @ xoay(50), .03), hop(p, v3(.42, .12, .05), (.12, .2, .03), T @ xoay(50) @ xoay(40, RA), .03)))]
    def son(H): H.ve(H.la("chan"), np.abs(np.mod(H.p[:, 0] + H.p[:, 2], .1) - .05), .004)
    return canh, {"vai": VAI_G, "chan": TUONG["dat"]}, (-.8, .9, -.5, .7), son
def _den():
    T = v3(.35, .1, .93); T /= np.linalg.norm(T)
    def canh(p): return [("de", "sat", tru(p, v3(0, 0, .06), T, .14, .03)), ("cot", "kem", thanh(p, v3(0, 0, .06), T * .46, .022)), ("chup", "gach", loe(p, T * .36, T * .62, .2, .11)), ("den", "den", tru(p, T * .36, T, .15, .012))]
    return canh, {"sat": SAT, "kem": KEM, "gach": TUONG["hong"], "den": DEN_}, (-.5, .7, -.3, .7), lambda H: den(H, "den")
def _gau():
    def canh(p): return [("than", "nau", nhieu_([np.linalg.norm((p - v3(0, 0, .2)) * (1, 1, .85), axis=1) - .15, cau(p, v3(.04, .02, .42), .12)] + [cau(p, v3(.04 + a, .0, .53), .045) for a in (-.09, .09)] + [thanh(p, v3(a, .05, .26), v3(a * 1.9, .12, .3 + a * .4), .05) for a in (-.13, .13)] + [thanh(p, v3(a, .05, .1), v3(a * 1.5, .16, .0), .055) for a in (-.08, .08)])), ("mom", "kem", cau(p, v3(.05, .12, .4), .05))]
    def son(H): [H.ve(H.la("than"), np.linalg.norm(H.p - v3(.04 + a, .105, .46), axis=1) - .014, .012) for a in (-.045, .045)]; H.ve(H.la("than"), np.abs(H.p[:, 2] - .2) + 9 * (np.abs(H.p[:, 0]) > .05), .006)
    return canh, {"nau": TUONG["hong"], "kem": VAI_G}, (-.5, .5, -.25, .6), son
for t, f, b in (("ghe", _ghe, .3), ("vali", _vali, .35), ("goi-chan", _goi, .4), ("den-ban", _den, .2), ("gau-vai", _gau, .2)): do_nha(t, f, base=b)
@mon("DEC-025_bien", U=108, base=dict(w=1.2, d=.1), dung="Biển hành lang, mũi tên và ký hiệu buồng ngủ", net=.02)
def bien_hl():
    e = v3(.96, .28, 0); T = np.stack([e, Z, np.cross(e, Z)]); T = T @ xoay(-14, np.cross(e, Z)); P = [(-.6, -.2), (.6, -.2), (.6, .2), (-.6, .2)]
    def canh(p): return [("bang", "lam", lang(p, P, -.035, .035, v3(0, 0, .5), T, .01)), ("dai", "sat", nhieu_([thanh(p, v3(0, 0, .5) + T[0] * a + T[1] * .2, v3(0, 0, .5) + T[0] * a + T[1] * .46, .02) for a in (-.45, .45)]))]
    def son(H):
        q = (H.p - v3(0, 0, .5)) @ T.T; x, y = q[:, 0], q[:, 1]; m = H.la("bang") & (np.abs(H.N @ T[2]) > .7); k = np.minimum(np.maximum(np.abs(y) - .03, np.abs(x + .3) - .15), np.maximum(np.abs(np.abs(y) - (x + .47)) * R - .024, np.abs(x + .41) - .07)); k = np.minimum(k, np.minimum(np.maximum(np.abs(y + .04) - .028, np.abs(x - .26) - .2), np.hypot(x - .14, y - .05) - .05)); H.mau[m & (k < 0)] = KEM[0]
    return canh, {"lam": TUONG["lam"], "sat": SAT}, (-1.0, 1.0, -.7, 1.0), son
