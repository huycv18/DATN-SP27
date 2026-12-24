"""ART-68: đồ bối cảnh của Mooring Basin, vẽ bằng bộ khối 3D của ../17-demo-web (dung.py, mon.py). Mỗi món trọn vẹn, tách rời được.
Đồ đứng thẳng theo hai trục map: X_ chạy lên phải màn, Y_ chạy lên trái màn. Mã DEC tạm, đổi khi gd-world ra bảng."""
import sys; from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "17-demo-web"))
from mon import *
import mon as _M
MON.clear()      # chỉ giữ món của bến
X_, Y_ = w2(1, 0), w2(0, 1); T_ = np.stack([X_, Y_, Z]); P_ = lambda x, y, z=0.: X_ * x + Y_ * y + Z * z      # điểm theo trục map
KEM = ((196, 188, 186), (160, 152, 170), (108, 104, 142)); GACH = ((168, 104, 74), (136, 82, 68), (94, 62, 76)); VAI = ((132, 128, 160), (98, 96, 134), (66, 66, 106)); SAT = ((122, 118, 146), (90, 88, 120), (58, 57, 92)); LAP = ((110, 140, 112), (78, 106, 96), (52, 74, 82)); DEN_ = phang((255, 214, 158)); TOI2 = ((58, 58, 94), (46, 46, 80), (36, 36, 66))
def hx(p, x, y, z, w, d, h, bo=.02): return hop(p, P_(x, y, z), (w / 2, d / 2, h / 2), T_, bo)      # hộp thẳng trục map, tâm (x, y, z)
def oy(p, x, y, z, r, L, bo=.012): return tru(p, P_(x, y, z), Y_, r, L / 2, bo)
def ox(p, x, y, z, r, L, bo=.012): return tru(p, P_(x, y, z), X_, r, L / 2, bo)
def oz(p, x, y, z0, z1, r, bo=.012): return tru(p, P_(x, y, (z0 + z1) / 2), Z, r, (z1 - z0) / 2, bo)
def nhieu_(ds): return np.min(ds, 0)
def trai(H): return H.N @ X_ < -.7
def phai_(H): return H.N @ Y_ < -.7
def len_(H): return H.N[:, 2] > .7
def toa(H): return (H.p @ X_, H.p @ Y_, H.p[:, 2])
def den(H, *t): H.tron |= H.la(*t)

def luoi(H, *t):
    """Lưới buộc chằng chéo trên mọi mặt của các khối t."""
    x, y, z = toa(H); m = H.la(*t); [H.ve(m & n, np.abs(np.mod(q, .26) - .13), .0045) for n, u, v in ((len_(H), x, y), (trai(H), y, z), (phai_(H), x, z)) for q in (u + v, u - v)]
def thung_(p, x, y, z): return [("than", hx(p, x, y, z + .27, .76, .76, .54, .05)), ("nap", hx(p, x, y, z + .57, .82, .82, .08, .03))]
def thung(ds):
    """Thùng nhựa vuông nắp phẳng, có gân dọc, lưới buộc. Không khóa, không tay xách, không đai."""
    MAU_ = ("vai", "kem", "gach")
    def canh(p): return [(f"{t}{i}", MAU_[k], d) for i, (x, y, z, k) in enumerate(ds) for t, d in thung_(p, x, y, z)]
    def son(H):
        x, y, z = toa(H)
        for i, (a_, b_, c_, k) in enumerate(ds):
            m = H.la(f"than{i}"); [H.ve(m & n, np.abs(np.abs(q) - .17) + 9 * (np.abs(z - c_ - .27) > .17), .008) for n, q in ((trai(H), y - b_), (phai_(H), x - a_))]
        luoi(H, *[f"{t}{i}" for i, d in enumerate(ds) if d[2] > 0 or len(ds) == 1 for t in ("nap",)])
        if len(ds) > 1: q = np.abs(x - ds[-1][0]); H.ve(H.lo >= 0, np.minimum(np.abs(q - .2), 9) + 9 * ((z < .62) | (H.N[:, 2] > .7) * 0), .012)
    return canh, {"vai": VAI, "kem": KEM, "gach": VO}, (-1.4, 1.4, -1.0, 1.9), son
mon("DEC-040a_chong-thung", U=108, base=dict(w=1.6, d=.8), dung="Chồng ba thùng bến", net=.022, dam=1.4)(lambda: thung([(-.41, 0, 0, 1), (.42, .02, 0, 0), (-.02, -.02, .62, 2)]))
mon("DEC-040b_thung-le", U=108, base=dict(w=.8, d=.8), dung="Thùng bến lẻ", net=.022, dam=1.4)(lambda: thung([(0, 0, 0, 0)]))
@mon("DEC-041_cuon-day", U=108, base=dict(r=.45), dung="Cuộn dây neo, một đầu thả ra sàn", net=.02, dam=1.4)
def cuon_day():
    def canh(p): return [("day", "kem", nhieu_([vanh(p, P_(0, 0, .1 + .092 * i), Z, .31 + .015 * (i % 2), .062) for i in range(4)])), ("dia", "gach", nhieu_([oz(p, 0, 0, 0, .05, .45), oz(p, 0, 0, .45, .5, .45)])), ("loi", "sat", oz(p, 0, 0, 0, .54, .12)), ("duoi", "kem", nhieu_([thanh(p, P_(*a), P_(*b), .05) for a, b in (((.32, -.1, .16), (.55, -.34, .05)), ((.55, -.34, .05), (.86, -.3, .05)), ((.86, -.3, .05), (1.02, -.58, .05)))]))]
    def son(H):
        x, y, z = toa(H); m = H.la("dia") & len_(H); r = np.hypot(x, y); H.ve(m, np.abs(r - .36), .006); [H.ve(m & (r > .16), np.abs(x * sin(rad(g)) - y * cos(rad(g))), .006) for g in (20, 80, 140)]; t = np.arctan2(y, x); H.ve(H.la("day"), np.abs(np.mod(t * 3.2 + z * 9, .5) - .25) * .3, .004)
    return canh, {"kem": KEM, "gach": GACH, "sat": SAT}, (-.9, 1.4, -.8, .9), son
@mon("DEC-B18_do-lat-vat-a", U=108, base=dict(r=.4), dung="Đồ nghề nhỏ dưới sàn: hộp ốc, cờ lê, găng, cuộn băng", net=.016, dam=1.3)
def lat_vat_a():
    def canh(p): return [("hop", "gach", np.maximum(hx(p, -.22, .1, .08, .34, .24, .16, .02), -hx(p, -.22, .1, .13, .28, .18, .14, .01))), ("oc", "kem", nhieu_([oz(p, -.3 + .08 * i, .1 + .05 * (i % 2), .05, .11, .03) for i in range(3)])), ("cole", "sat", nhieu_([thanh(p, P_(.08, -.2, .03), P_(.42, -.08, .03), .026), vanh(p, P_(.47, -.06, .03), Z, .05, .024)])), ("bang", "vai", vanh(p, P_(.16, .22, .05), Z, .085, .042)), ("gang", "kem", nhieu_([np.linalg.norm((p - P_(-.2, -.3, .05)) * (1, 1, 1.8), axis=1) - .09] + [thanh(p, P_(-.2, -.3, .05), P_(-.2 + .16 * cos(g), -.3 + .16 * sin(g), .04), .026) for g in (3.4, 3.8, 4.2, 4.9)])), ("coc", "kem", np.minimum(oz(p, .44, .22, 0, .12, .055), vanh(p, P_(.5, .22, .06), Y_, .035, .012)))]
    return canh, {"gach": GACH, "kem": KEM, "sat": SAT, "vai": VAI}, (-.8, .8, -.6, .6), None
@mon("DEC-B19_do-lat-vat-b", U=108, base=dict(r=.4), dung="Bình nhỏ, phễu, thùng con, dây buộc", net=.016, dam=1.3)
def lat_vat_b():
    def canh(p): return [("binh", "gach", nhieu_([oz(p, -.25, .15, 0, .34, .1, .03), oz(p, -.25, .15, .32, .4, .04)])), ("binh2", "kem", nhieu_([oz(p, -.02, .24, 0, .26, .085, .03), oz(p, -.02, .24, .25, .31, .035)])), ("hop", "vai", hx(p, .26, .1, .12, .26, .26, .24)), ("pheu", "sat", loe(p, P_(.1, -.22, .0), P_(.1, -.22, .16), .1, .03)), ("day", "kem", nhieu_([vanh(p, P_(-.25, -.2, .035 + .03 * i), Z, .12 - .015 * i, .022) for i in range(2)])), ("que", "gach", thanh(p, P_(.3, -.25, .03), P_(.55, .1, .03), .02))]
    def son(H): x, y, z = toa(H); H.ve(H.la("hop") & phai_(H), np.abs(z - .14), .006); H.ve(H.la("binh", "binh2"), np.abs(z - .2), .007)
    return canh, {"gach": GACH, "kem": KEM, "vai": VAI, "sat": SAT}, (-.8, .8, -.6, .8), son
@mon("DEC-012_can-cau", U=108, base=dict(w=1.2, d=1.2), dung="Cần cẩu tay gập khớp, móc treo dây", net=.026, sau=6)
def cau_gap():
    A, B, C_ = P_(0, 0, 1.5), P_(-1.5, .0, 2.75), P_(-3.2, .1, 2.2)
    def canh(p): return [("de", "sat", hx(p, 0, 0, .14, 1.2, 1.2, .28, .05)), ("bulong", "toi", nhieu_([oz(p, x, y, .26, .33, .06) for x in (-.46, .46) for y in (-.46, .46)])), ("tru", "kem", loe(p, P_(0, 0, .26), P_(0, 0, 1.1), .3, .24)), ("mam", "gach", oz(p, 0, 0, 1.05, 1.24, .34, .03)), ("hop", "gach", hx(p, .1, 0, 1.5, .72, .56, .54, .07)), ("doi", "sat", hx(p, .62, 0, 1.46, .4, .5, .42, .05)), ("k1", "sat", nhieu_([oy(p, 0, 0, 1.62, .2, .66), oy(p, -1.5, 0, 2.75, .19, .5), oy(p, -3.2, .1, 2.2, .12, .3)])), ("tay1", "gach", nhieu_([thanh(p, A + Y_ * w, B + Y_ * w, .1) for w in (-.13, .13)])), ("tay2", "gach", thanh(p, B, C_, .1)), ("pit", "kem", thanh(p, P_(-.2, 0, 1.35), P_(-.95, 0, 2.2), .055)), ("ong", "toi", nhieu_([thanh(p, P_(-.1, -.24, 1.8), P_(-.7, -.26, 2.35), .025), thanh(p, P_(-.7, -.26, 2.35), P_(-1.4, -.24, 2.6), .025), thanh(p, P_(-1.6, -.2, 2.62), P_(-2.4, -.1, 2.35), .025)])), ("cap", "toi", thanh(p, C_, C_ - Z * 1.0, .02)), ("moc", "kem", nhieu_([oz(p, -3.2, .1, 1.05, 1.24, .1), np.where(p[:, 2] < 1.0, vanh(p, C_ - Z * 1.26, Y_, .12, .034), 9.)])), ("den", "den", cau(p, B + Z * .26, .07))]
    def son(H): x, y, z = toa(H); den(H, "den"); m = H.la("de") & (H.N[:, 2] < .5); q = np.mod(x - y + z, .3) < .15; H.mau[m & q] = np.array(GACH, float)[H.bac[m & q]]; m = H.la("hop") & phai_(H); [H.ve(m, np.abs(z - h) + 9 * (np.abs(x - .1) > .22), .009) for h in (1.42, 1.5, 1.58)]; m = H.la("k1") & (np.abs(H.N @ Y_) > .7); [H.ve(m, np.abs(np.hypot(x - a, z - b) - .09), .009) for a, b in ((0, 1.62), (-1.5, 2.75))]
    return canh, {"sat": SAT, "kem": KEM, "gach": GACH, "toi": TOI2, "den": DEN_}, (-3.2, 1.8, -1.2, 3.8), son
@mon("DEC-B03_phuy", U=108, base=dict(w=1.1, d=1), dung="Ba phuy, một phuy nằm", net=.02, dam=1.4)
def phuy():
    A = [(-.28, .3, 0), (.32, .34, 0)]
    def canh(p): return [(f"p{i}", "sat" if i else "kem", oz(p, x, y, 0, .74, .27, .03)) for i, (x, y, _) in enumerate(A)] + [("dai", "gach", nhieu_([vanh(p, P_(x, y, z), Z, .27, .022) for x, y, _ in A for z in (.24, .5)])), ("nam", "vai", ox(p, .02, -.32, .27, .27, .74, .03)), ("dai2", "sat", nhieu_([vanh(p, P_(x, -.32, .27), X_, .27, .022) for x in (-.12, .16)]))]
    def son(H):
        x, y, z = toa(H); [H.ve(H.la(f"p{i}") & len_(H), np.abs(np.hypot(x - a, y - b) - r), .006) for i, (a, b, _) in enumerate(A) for r in (.21,)]; [H.ve(H.la(f"p{i}") & len_(H), np.hypot(x - a - .1, y - b + .06) - .035, .006) for i, (a, b, _) in enumerate(A)]; H.ve(H.la("nam") & trai(H), np.abs(np.hypot(y + .32, z - .27) - .2), .006)
    return canh, {"sat": SAT, "kem": KEM, "gach": GACH, "vai": VAI}, (-1.2, 1.2, -.8, 1.3), son

@mon("DEC-042_xe-day", U=108, base=dict(w=1.3, d=.7), xoay=20, dung="Xe bốn bánh thấp, tay cầm, sàn trống", net=.02, dam=1.4)
def xe_day():
    def canh(p): return [("san", "gach", hx(p, 0, 0, .24, 1.3, .72, .09, .03)), ("vien", "sat", np.maximum(hx(p, 0, 0, .3, 1.3, .72, .07, .02), -hx(p, 0, 0, .3, 1.2, .62, .2, .02))), ("banh", "toi", nhieu_([oy(p, x, y, .12, .12, .1, .02) for x in (-.46, .46) for y in (-.3, .3)])), ("tay", "sat", nhieu_([thanh(p, P_(.6, y, .28), P_(.8, y, .8), .033) for y in (-.28, .28)] + [thanh(p, P_(.8, -.28, .8), P_(.8, .28, .8), .038)])), ("day", "kem", nhieu_([thanh(p, P_(-.3, y, .33), P_(.1, y + .1, .33), .025) for y in (-.12,)] + [vanh(p, P_(.22, .02, .33), Z, .11, .03)]))]
    def son(H): x, y, z = toa(H); m = H.la("san") & len_(H); [H.ve(m, np.abs(y - a), .005) for a in (-.16, 0, .16)]
    return canh, {"gach": GACH, "toi": TOI2, "sat": SAT, "kem": KEM}, (-1.3, 1.3, -.9, 1.3), son

@mon("DEC-B05_den-cot", U=108, base=dict(r=.25), dung="Cột đèn bến, đèn ấm", net=.018, dam=1.5)
def den_cot():
    def canh(p): return [("de", "sat", oz(p, 0, 0, 0, .12, .24, .03)), ("cot", "kem", oz(p, 0, 0, .1, 1.72, .055)), ("tay", "kem", thanh(p, P_(0, 0, 1.68), P_(.42, 0, 1.86), .045)), ("chup", "gach", loe(p, P_(.46, 0, 1.72), P_(.46, 0, 1.94), .2, .08)), ("den", "den", cau(p, P_(.46, 0, 1.72), .12)), ("hop", "vai", hx(p, 0, 0, .5, .2, .16, .3))]
    return canh, {"sat": SAT, "kem": KEM, "gach": GACH, "vai": VAI, "den": DEN_}, (-.7, 1.0, -.4, 1.8), lambda H: den(H, "den")

@mon("DEC-B08_ban-tho", U=108, base=dict(w=1.7, d=.7), dung="Bàn thợ có ê tô, đèn kẹp, hộp ốc", net=.02, dam=1.4)
def ban_tho():
    def canh(p): return [("mat", "gach", hx(p, 0, 0, .58, 1.7, .72, .08)), ("chan", "sat", nhieu_([hx(p, x, y, .28, .09, .09, .56) for x in (-.74, .74) for y in (-.27, .27)] + [hx(p, 0, 0, .2, 1.5, .56, .05)])), ("bang", "vai", hx(p, 0, .33, .98, 1.7, .06, .74)), ("eto", "sat", nhieu_([hx(p, -.6, -.12, .7, .16, .3, .16), hx(p, -.6, -.3, .74, .2, .07, .2), oy(p, -.6, -.42, .7, .03, .22)])), ("hop", "kem", nhieu_([hx(p, .1 + .2 * i, .16, .67, .17, .2, .1) for i in range(3)])), ("ongdau", "kem", oz(p, .66, -.1, .62, .82, .08)), ("den_tay", "sat", nhieu_([thanh(p, P_(.7, .28, .62), P_(.62, .2, 1.12), .022), thanh(p, P_(.62, .2, 1.12), P_(.4, -.02, 1.2), .022)])), ("chup", "gach", loe(p, P_(.36, -.05, 1.06), P_(.42, 0, 1.2), .13, .05)), ("den", "den", cau(p, P_(.36, -.05, 1.07), .075)), ("cuon", "vai", nhieu_([vanh(p, P_(-.45, 0, .3), Z, .16, .045), vanh(p, P_(-.42, .02, .38), Z, .14, .045)])), ("thung", "sat", hx(p, .3, 0, .34, .5, .4, .24))]
    def son(H):
        x, y, z = toa(H); den(H, "den"); m = H.la("bang") & phai_(H)      # đồ nghề treo trên bảng
        for a, h in ((-.62, .34), (-.42, .26), (-.24, .38), (.0, .22)): H.ve(m, np.hypot(x - a, z - np.clip(z, 1.2 - h, 1.2)) - .012, .012); H.ve(m, np.maximum(np.abs(x - a) - .05, np.abs(z - 1.2) - .03), .006)
        H.ve(m, np.abs(np.hypot(x - .24, z - 1.1) - .09), .014); dut(H, H.la("mat") & len_(H), y + .1, x, .006, .3, .1)
    return canh, {"gach": GACH, "sat": SAT, "vai": VAI, "kem": KEM, "den": DEN_}, (-1.5, 1.5, -1.0, 1.7), son

@mon("DEC-B09_lan-can", U=108, base=dict(w=2.4, d=.1), dung="Lan can 2,4 u, nối tiếp được theo trục x", net=.018, dam=1.3)
def lan_can():
    def canh(p): return [("cot", "kem", nhieu_([oz(p, x, 0, 0, .74, .045) for x in (-1.12, 0, 1.12)])), ("chan", "sat", nhieu_([oz(p, x, 0, 0, .06, .11) for x in (-1.12, 0, 1.12)])), ("tay", "gach", ox(p, 0, 0, .74, .05, 2.4)), ("giua", "kem", ox(p, 0, 0, .4, .028, 2.4))]
    return canh, {"kem": KEM, "sat": SAT, "gach": GACH}, (-1.3, 1.3, -1.1, 1.5), None
@mon("DEC-B10_lan-can-y", U=108, base=dict(w=.1, d=2.4), dung="Lan can 2,4 u theo trục y", net=.018, dam=1.3)
def lan_can_y():
    def canh(p): return [("cot", "kem", nhieu_([oz(p, 0, y, 0, .74, .045) for y in (-1.12, 0, 1.12)])), ("chan", "sat", nhieu_([oz(p, 0, y, 0, .06, .11) for y in (-1.12, 0, 1.12)])), ("tay", "gach", oy(p, 0, 0, .74, .05, 2.4)), ("giua", "kem", oy(p, 0, 0, .4, .028, 2.4))]
    return canh, {"kem": KEM, "sat": SAT, "gach": GACH}, (-1.3, 1.3, -1.1, 1.5), None

@mon("DEC-B11_ong-cuon", U=108, base=dict(r=.5), dung="Ống dẫn khí cuộn trên sàn", net=.018, dam=1.3)
def ong_cuon():
    def canh(p): return [("ong", "gach", nhieu_([vanh(p, P_(.03 * i, .02 * i, .07 + .1 * i), Z, .4 - .025 * i, .058) for i in range(3)] + [thanh(p, P_(-.4, 0, .07), P_(-.75, -.35, .06), .058)])), ("dau", "kem", thanh(p, P_(-.75, -.35, .06), P_(-.92, -.52, .06), .08))]
    def son(H): x, y, z = toa(H); g = np.arctan2(y, x); H.ve(H.la("ong") & (np.hypot(x, y) < .52), np.abs(np.mod(g, .35) - .175) * .4, .005)
    return canh, {"gach": VAI, "kem": KEM}, (-1.2, .9, -.8, .8), son

@mon("DEC-B12_chau-cay", U=108, base=dict(w=1.3, d=.6), dung="Luống rau kính của trạm, dấu hiệu có người ở", net=.02, dam=1.4)
def chau_cay():
    g = np.random.default_rng(6); la = [(x + g.normal(0, .03), g.uniform(-.14, .14), g.uniform(.1, .2)) for x in np.linspace(-.5, .5, 9)]
    def canh(p):
        o = [("hop", "kem", hx(p, 0, 0, .19, 1.3, .6, .38, .03)), ("dat", "toi", hx(p, 0, 0, .385, 1.16, .46, .04)), ("khung", "sat", nhieu_([thanh(p, P_(x, s * .27, .38), P_(x, 0, .95), .022) for x in (-.62, 0, .62) for s in (-1, 1)] + [ox(p, 0, 0, .95, .026, 1.26)])), ("den", "den", ox(p, 0, 0, .89, .03, 1.1))]
        return o + [("la", "la", nhieu_([np.linalg.norm((p - P_(x, y, .42 + h * .8)) @ T_.T * (1, 1, .62), axis=1) - h * .62 for x, y, h in la])), ("than", "la", nhieu_([thanh(p, P_(x, y, .4), P_(x, y, .5), .02) for x, y, h in la]))]
    def son(H): x, y, z = toa(H); den(H, "den"); m = H.la("hop") & phai_(H); dut(H, m, z - .28, x, .006, .16, .04); m = H.la("la"); H.ve(m, np.abs(np.mod(x * 1.4 + z * 2.2, .16) - .08), .005)
    return canh, {"kem": KEM, "toi": TOI2, "sat": SAT, "la": LAP, "den": DEN_}, (-1.2, 1.2, -.8, 1.2), son

@mon("DEC-B13_ghe", U=108, base=dict(r=.25), dung="Ghế gấp và cốc trên thùng nhỏ", net=.018, dam=1.4)
def ghe():
    def canh(p): return [("vai", "gach", nhieu_([hx(p, 0, 0, .34, .4, .4, .04), hx(p, .2, 0, .56, .04, .4, .3)])), ("khung", "sat", nhieu_([thanh(p, P_(-.18, y, 0), P_(.2, y, .36), .022) for y in (-.19, .19)] + [thanh(p, P_(.2, y, 0), P_(-.18, y, .34), .022) for y in (-.19, .19)] + [thanh(p, P_(.18, y, .3), P_(.22, y, .74), .022) for y in (-.19, .19)])), ("hop", "vai", hx(p, -.05, -.52, .14, .34, .34, .28)), ("coc", "kem", np.minimum(oz(p, -.08, -.5, .28, .4, .05), vanh(p, P_(-.14, -.5, .34), Y_, .035, .012)))]
    return canh, {"gach": GACH, "sat": SAT, "vai": VAI, "kem": KEM}, (-.7, .9, -.6, .9), None

@mon("DEC-B14_coc-bich", U=108, base=dict(w=.9, d=.5), dung="Cọc bích quấn dây neo", net=.02, dam=1.4)
def coc_bich():
    def canh(p): return [("de", "sat", hx(p, 0, 0, .06, .95, .5, .12, .04))] + [(f"c{i}", "kem", np.minimum(oz(p, x, 0, .1, .46, .13), oz(p, x, 0, .44, .54, .18, .03))) for i, x in enumerate((-.26, .26))] + [("day", "gach", nhieu_([vanh(p, P_(x, 0, z), Z, .16, .035) for x, z in ((-.26, .18), (-.26, .25), (.26, .2), (.26, .27))] + [thanh(p, P_(-.26, .15, .2), P_(.26, -.15, .24), .035), thanh(p, P_(.26, .15, .24), P_(-.26, -.15, .2), .035)]))]
    return canh, {"sat": SAT, "kem": KEM, "gach": GACH}, (-.9, .9, -.6, .9), None

@mon("DEC-B15_chao-nho", U=108, base=dict(r=.4), dung="Chảo ăng ten nhỏ trên ba chân", net=.02, dam=1.4)
def chao_nho():
    n = v3(-.45, .5, .74); n /= np.linalg.norm(n); c = v3(0, 0, 1.0)
    def canh(p): r = np.linalg.norm(p - c - n * .9, axis=1); return [("chan", "sat", nhieu_([thanh(p, v3(0, 0, .8), v3(.42 * cos(rad(g)), .42 * sin(rad(g)), 0), .03) for g in (40, 160, 280)])), ("chao", "kem", np.maximum(np.abs(r - .95) - .02, (p - c) @ n - .09)), ("kim", "sat", thanh(p, c, c + n * .5, .018)), ("dau", "gach", cau(p, c + n * .5, .05)), ("hop", "vai", tru(p, v3(0, 0, .8), Z, .12, .1))]
    def son(H): q = H.p - c; r = np.linalg.norm(q - (q @ n)[:, None] * n, axis=1); H.ve(H.la("chao"), np.abs(r - .22), .006)
    return canh, {"sat": SAT, "kem": KEM, "gach": GACH, "vai": VAI}, (-.9, .9, -.6, 1.4), son

@mon("DEC-B16_bien", U=108, base=dict(r=.2), dung="Biển chỉ đường về cửa khí, mũi tên, không chữ", net=.018, dam=1.4)
def bien():
    A = [(-.5, 1.12), (-.3, 1.32), (.42, 1.32), (.42, .96), (-.3, .96)]
    def canh(p): return [("de", "sat", oz(p, 0, 0, 0, .08, .18)), ("cot", "kem", oz(p, 0, 0, .06, 1.4, .04)), ("bang", "gach", lang(p, A, -.03, .03, -Y_ * .06, np.stack([X_, Z, np.cross(X_, Z)]), .01)), ("den", "den", oz(p, 0, 0, 1.38, 1.46, .055))]
    def son(H): x, y, z = toa(H); den(H, "den"); m = H.la("bang") & (np.abs(H.N @ Y_) > .7); k = np.minimum(np.maximum(np.abs(z - 1.14) - .035, np.abs(x + .02) - .24), np.maximum(np.abs(np.abs(z - 1.14) - (x + .3)) * R - .025, np.abs(x + .2) - .1)); H.mau[m & (k < 0)] = KEM[0]
    return canh, {"sat": SAT, "kem": KEM, "gach": GACH, "den": DEN_}, (-.8, .8, -.4, 1.4), son

@mon("DEC-B17_ban-dieu-khien", U=108, base=dict(w=.8, d=.5), dung="Trụ điều khiển bến, mặt xiên, màn chờ mờ", net=.018, dam=1.4)
def ban_dk():
    N_ = -Y_ * .7 - X_ * .0 + Z * .72; N_ /= np.linalg.norm(N_)
    def canh(p): return [("than", "vai", hx(p, 0, 0, .34, .72, .4, .68, .03)), ("mat", "kem", hop(p, P_(0, -.06, .78), (.42, .26, .05), np.stack([X_, np.cross(N_, X_), N_]), .02)), ("can", "gach", nhieu_([thanh(p, P_(.24, -.16, .78), P_(.24, -.22, .98), .022), cau(p, P_(.24, -.22, .98), .045)]))]
    def son(H): x, y, z = toa(H); m = H.la("mat") & (H.N @ N_ > .8); v = (H.p - P_(0, -.06, .78)) @ np.cross(N_, X_); k = np.maximum(np.abs(x + .12) - .2, np.abs(v) - .13); H.mau[m & (k < 0)] = (110, 122, 168); H.tron |= m & (k < 0); H.ve(m, np.abs(k), .008); [H.ve(m, np.abs(v - a) + 9 * (np.abs(x + .12) > .15), .006) for a in (-.06, 0, .06)]; m = H.la("than") & phai_(H); [H.ve(m, np.abs(z - a) + 9 * (np.abs(x) > .2), .008) for a in (.2, .27, .34)]
    return canh, {"vai": SAT, "kem": KEM, "gach": GACH}, (-.8, .8, -.5, 1.1), son

def tam_giac8(p, r0, r1, z0, z1, c=(0, 0)):
    """Khối tám cạnh thon dần từ bán kính r0 (đáy) tới r1 (đỉnh)."""
    x, y, z = p @ X_ - c[0], p @ Y_ - c[1], p[:, 2]; w = np.abs(np.stack([x * cos(g) + y * sin(g) for g in np.arange(4) * pi / 4], 1)).max(1); r = r0 + (r1 - r0) * np.clip((z - z0) / (z1 - z0), 0, 1); k = cos(np.arctan2(abs(r0 - r1), z1 - z0)); return np.maximum((w - r) * k, np.abs(z - (z0 + z1) / 2) - (z1 - z0) / 2)
VO_E = ((222, 214, 206), (178, 170, 188), (124, 119, 156))
def cua_tron(H, m, u, v, r):
    """Ô cửa tròn sáng cam ấm, có vành."""
    d = np.hypot(u, v); H.mau[m & (d < r)] = (255, 206, 142); H.tron |= m & (d < r); H.mau[m & (d >= r) & (d < r * 1.28)] = VO_E[1]; H.ve(m, np.abs(d - r), .013); H.ve(m, np.abs(d - r * 1.28), .01); H.ve(m & (d < r), np.minimum(np.abs(u), np.abs(v)), .011)
def module(r, cao, cua, mai):
    """DEC-006: module vỏ trạm Ember nhìn từ ngoài, cùng ngôn ngữ hình với ENV-12: tám cạnh, vai vát, đai cam, ô cửa sáng."""
    z1, z2 = cao * .52, cao; rv = r * .62
    def canh(p): return [("than", "vo", tam_giac8(p, r, r, 0, z1)), ("vai", "vo", tam_giac8(p, r, rv, z1, z2)), ("dai", "cam", np.maximum(tam_giac8(p, r + .035, r + .035, z1 - .34, z1 - .14), -tam_giac8(p, r - .1, r - .1, z1 - .5, z1)))] + mai(p, z2, rv)
    def son(H):
        den(H, "den"); x, y, z = toa(H); m = H.la("than", "vai") & (H.N[:, 2] < .95); g = np.arctan2(y, x); goc = np.abs(np.mod(g + pi / 8, pi / 4) - pi / 8); w = np.hypot(x, y); dut(H, m, (pi / 8 - goc) * w, z, .012, .34, .08); H.ve(m, np.abs(z - z1), .013); t = H.la("vai") & len_(H); dut(H, t, w * np.cos(goc) - rv * .74, g * w, .009, .3, .08); dut(H, t, (pi / 8 - goc) * w + 9 * (w < rv * .8), w, .009, .3, .08)
        k_ = np.sqrt(1 + ((r - rv) / (z2 - z1)) ** 2); xien = (z - (z1 + z2) / 2) * k_      # ô cửa trên vai vát, nhìn thấy từ trên
        for n, u in ((-X_, y), (-Y_, x)):
            q = H.la("vai") & (H.N @ n > .35) & (H.N[:, 2] < .95)
            for a in ((-r * .2, r * .2) if r > 2.6 else (0,)): cua_tron(H, q, u - a, xien, r * .1)
        cua_tron(H, H.la("vai") & len_(H), x + r * .08, y + r * .3, r * .105)
        for ten, a, b, c_ in cua:      # mặt trái nhìn từ -x, mặt phải nhìn từ -y
            n, u = (trai(H), y - a) if ten == "trai" else (phai_(H), x - a)
            if c_ > 0: cua_tron(H, H.la("than") & n, u, z - b, c_)
            else: k = np.maximum(np.abs(u) - .62, np.abs(z - b) - .17); q = H.la("than") & n; H.mau[q & (k < 0)] = (255, 200, 134); H.tron |= q & (k < 0); H.ve(q, np.abs(k), .013); H.ve(q & (k < 0), np.abs(np.mod(u + .62, .31) - .155) * 1. + 0, .012)
        q = H.la("than") & phai_(H); k = np.maximum(np.abs(x - r * .24) - .24, np.abs(z - .42) - .26); H.ve(q, np.abs(k), .01); [H.ve(q, np.hypot(np.abs(x - r * .24) - .18, np.abs(z - .42) - .2) - .018, .008)]
    return canh, {"vo": VO_E, "cam": ((214, 118, 62), (178, 92, 56), (126, 66, 66)), "sat": SAT, "toi": TOI2, "kem": VO_E, "den": DEN_, "gach": GACH}, (-r * 1.5, r * 1.5, -r * .95, r + cao * .75 + 2.2), son
def mai_a(p, z, r): return [("hop", "sat", nhieu_([hx(p, -.5, .5, z + .16, .9, .7, .34, .04), hx(p, .75, -.4, z + .1, .5, .5, .22, .04)])), ("ong", "kem", nhieu_([thanh(p, P_(-.1, .5, z + .2), P_(.75, -.2, z + .2), .06), oz(p, .2, 1.1, z, z + 1.5, .035), oz(p, .5, 1.0, z, z + 1.05, .03)])), ("den", "den", cau(p, P_(.2, 1.1, z + 1.56), .07)), ("quat", "toi", oz(p, -.5, .5, z + .33, z + .36, .24)), ("tay", "gach", nhieu_([ox(p, 0, -r * .82, z + .26, .024, r * 1.1), oz(p, -r * .5, -r * .82, z, z + .26, .02), oz(p, 0, -r * .82, z, z + .26, .02), oz(p, r * .5, -r * .82, z, z + .26, .02)]))]
def mai_b(p, z, r): c = P_(0, 0, z + .9); n = -Y_ * .5 - X_ * .25 + Z * .7; n /= np.linalg.norm(n); q = np.linalg.norm(p - c - n * 1.15, axis=1); return [("cot", "sat", oz(p, 0, 0, z, z + .9, .07)), ("chao", "kem", np.maximum(np.abs(q - 1.2) - .03, (p - c) @ n - .24)), ("kim", "sat", thanh(p, c, c + n * .72, .022)), ("dau", "gach", cau(p, c + n * .72, .07)), ("hop", "sat", hx(p, .5, .6, z + .12, .6, .4, .26, .04))]
mon("DEC-006a_module", U=108, base=dict(r=3), dung="Module trạm Ember to, cửa sổ sáng cam", net=.026, sau=10)(lambda: module(3.0, 3.5, [("trai", -.55, 1.0, .34), ("trai", .6, 1.0, .34), ("phai", -.65, 1.12, 0)], mai_a))
mon("DEC-006b_module", U=108, base=dict(r=2.4), dung="Module trạm Ember vừa, có chảo liên lạc", net=.026, sau=9)(lambda: module(2.4, 2.7, [("trai", 0, .82, .32), ("phai", -.3, .84, .3)], mai_b))

def lam_hinh(t):
    """Dựng một món, trả (ảnh, neo). xoay: quay món quanh trục đứng, độ, mà nguồn sáng giữ nguyên."""
    global X_, Y_, T_
    f, k = MON[t]; giu = X_, Y_, T_; g = rad(k.get("xoay", 0)); X_, Y_ = w2(cos(g), sin(g)), w2(-sin(g), cos(g)); T_ = np.stack([X_, Y_, Z])
    try: c, ch, kh, son = f(); return ve(c, ch, kh, k["U"], son, **{a: k[a] for a in ("net", "hat", "nguong", "sau", "dam") if a in k})
    finally: X_, Y_, T_ = giu
