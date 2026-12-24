"""Hình của màn Cảng, Demo web (nhóm E): python -B -X utf8 cang_roi.py [--xoay ĐỘ] [--ra THƯ_MỤC] [mã ...]. Bỏ trống mã là vẽ hết, "to" là chỉ dựng tờ kiểm.
--xoay: quay mọi hình quanh trục đứng, ngược chiều kim đồng hồ nhìn từ trên. 0 là cạnh nằm ngang và dọc theo màn (mặc định), 45 là phòng hình thoi theo trục map: mặt trước máy quay xuống phải, dock 1 trên trái, dock 2 trên phải, dock 3 dưới phải (ART-59).
--ra: thư mục con trong E để xuất thử, ví dụ 45. Bỏ trống là ghi đè bộ đang dùng. Sàn và vách là vật liệu phẳng, code tự chiếu nên không đổi theo góc.
Vẽ bằng code theo tram/06-cang.png, dùng bộ dò khối của dung.py. Trục a là ngang màn, b là sâu về phía người xem. Hai tàu là hình tạm, chưa có concept."""
import argparse, json, sys
from pathlib import Path
from multiprocessing import Pool
from mon import *
from PIL import ImageDraw
D = Path(__file__).resolve().parent; ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; RA_ = ANH / "tam-concept/E"; KB = RA_ / "khai-bao-E.json"
NGA_ = ((240, 224, 210), (188, 172, 178), (132, 120, 150)); TIM = ((156, 138, 164), (120, 104, 138), (80, 72, 112)); HOC = ((84, 76, 112), (66, 60, 96), (48, 46, 80)); DO = ((226, 98, 88), (188, 62, 66), (134, 44, 64)); NGOC = ((168, 226, 210), (126, 196, 186), (82, 148, 150)); RAC = ((150, 136, 82), (118, 104, 70), (80, 72, 62)); LO = (255, 224, 128)
QUAY = ((122, 204, 184), (74, 146, 140), (48, 100, 112)); NAU = ((206, 146, 94), (168, 112, 76), (116, 78, 70)); NAU_S = ((224, 180, 134), (180, 136, 104), (126, 94, 86)); THAN_ = ((72, 74, 86), (52, 54, 70), (38, 40, 56)); LANH = ((128, 184, 236), (86, 138, 202), (52, 94, 156))      # mỗi món một họ màu: máy trắng ngà, quầy ngọc, ô cất nâu, khay than sọc cam, bình xanh lam
HP_T = ((214, 188, 146), (178, 148, 108), (126, 100, 88)); VA1 = ((168, 120, 86), (138, 94, 74), (100, 68, 68)); VA2 = ((180, 178, 186), (142, 140, 160), (100, 98, 130)); LUC = ((112, 152, 142), (78, 116, 114), (54, 80, 92)); LUC_V = ((176, 186, 172), (136, 146, 144), (94, 102, 114)); KINH = ((92, 104, 142), (58, 66, 106), (40, 44, 80))
E = {}
def mon_(ten, base, goc=0, **k):
    """goc: hướng riêng của hình, độ. Chưa cộng --xoay."""
    def gan(f): E[ten] = (f, base, goc, k); return f
    return gan
def hop_(p, x, y, z0, z1, w, d, bo=.03, T=np.eye(3)): return hop(p, v3(x, y, (z0 + z1) / 2), (w / 2, d / 2, (z1 - z0) / 2), T, bo)
def thuon(p, z0, z1, w0, d0, w1, d1, lui=0.):
    """Khối chóp cụt: đáy w0 x d0 ở z0, nóc w1 x d1 ở z1, nóc lùi về sau lui."""
    H_ = z1 - z0; t = (p[:, 2] - z0) / H_; o = np.maximum(z0 - p[:, 2], p[:, 2] - z1); kx, ky = (w0 - w1) / 2 / H_, (d0 - d1) / 2 / H_; y = p[:, 1] + lui * t
    return np.maximum(o, np.maximum((np.abs(p[:, 0]) - w0 / 2 + (w0 - w1) / 2 * t) / np.hypot(1, kx), (np.abs(y) - d0 / 2 + (d0 - d1) / 2 * t) / np.hypot(1, ky + abs(lui) / H_)))
def khung_o_(x, y, w, d): return np.maximum(np.abs(x) - w / 2, np.abs(y) - d / 2)      # âm ở trong ô chữ nhật
def dinh(H, m, x, y, w, d, r=.013): H.ve(m, np.hypot(np.abs(x) - w / 2, np.abs(y) - d / 2), r)      # bốn đầu đinh ở bốn góc
def mat(H, n, z=.8): return H.N @ n > z
TRUOC = v3(0, 1, 0)

# ---------------------------------------------------------------- máy và ô đặt đồ
def fab(hot):
    """Fabricator: thân hộp có cửa lò, vai vát, phễu ở nóc. hot: quá nhiệt, thân đỏ, cửa lò sáng."""
    def canh(p):
        than = np.minimum(hop_(p, 0, 0, 0, .6, 1.2, 1.2), thuon(p, .58, .98, 1.18, 1.18, .94, .8, .1)); than = np.minimum(than, hop_(p, 0, -.1, .9, 1.12, .94, .8)); cua = hop_(p, .06, .6, .14, .45, .78, .12, .02); q = p - v3(0, -.1, 0)
        pheu = thuon(q, .72, 1.3, .3, .22, .66, .54); return [("than", "than", np.maximum(np.maximum(than, -cua), -pheu)), ("vanh", "than", np.maximum(np.maximum(hop_(p, 0, -.1, 1.05, 1.2, .74, .62), -pheu), .95 - p[:, 2])), ("lo", "lo", hop_(p, .06, .5, .12, .47, .8, .1)), ("day", "hoc", hop_(p, 0, -.1, .66, .74, .5, .4)), ("tay", "cam", hop_(p, -.455, .6, .15, .47, .06, .07, .015)), ("gan", "tim", hop_(p, 0, 0, 0, .06, 1.22, 1.22))]
    def son(H):
        x, y, z = H.p.T; t = H.la("than"); f = t & mat(H, TRUOC) & (y > .57); H.mau[t & (khung_o_(x, y + .1, .64, .52) < 0) & (z > .7) & (H.N[:, 2] < .95)] = HOC[1]; dinh(H, f, x, z - .3, 1.06, .46); dut(H, f, z - .53, x, .006, .16, .04); n = H.la("vanh") & mat(H, Z); dinh(H, n, x, y + .1, .69, .57, .011); m = t & (z > .99) & mat(H, Z); dinh(H, m, x, y + .1, .85, .71)
        v = t & (z > .62) & (z < .97) & (H.N[:, 1] > .3); dut(H, v, z - .69, x, .005, .13, .03); l = H.la("lo"); s = np.clip(1.2 - np.abs(z - .3) / .16, 0, 1)[:, None]
        if hot: H.mau[l] = (np.array(LO) * s + np.array((250, 168, 76)) * (1 - s))[l]; H.tron |= l; H.mau[f & (np.abs(khung_o_(x - .06, z - .3, .8, .28) - .02) < .02)] = (250, 150, 96)
        else: H.ve(l, np.abs(np.mod(x + z, .07) - .035), .004)
    return canh, {"than": DO if hot else NGA_, "lo": phang(HOC[2]), "hoc": phang(HOC[2]), "cam": CAM, "tim": TIM}, son
mon_("PORT-FAB", dict(w=1.2, d=1.2))(lambda: fab(False)); mon_("PORT-FAB_hot", dict(w=1.2, d=1.2), state="hot")(lambda: fab(True))
@mon_("PORT-COUNTER", dict(w=.8, d=.8))
def _():
    """Ô quầy: bệ thấp, lòng vuông trũng, vành ngọc tròn đánh dấu chỗ đặt một món."""
    def canh(p): return [("be", "nga", np.maximum(hop_(p, 0, 0, 0, .5, .8, .8), -hop_(p, 0, 0, .42, .7, .62, .62, .02))), ("long", "hoc", hop_(p, 0, 0, .3, .43, .66, .66)), ("vanh", "ngoc", vanh(p, v3(0, 0, .44), Z, .215, .034))]
    def son(H): x, y, z = H.p.T; b = H.la("be"); f = b & mat(H, TRUOC) & (y > .37); dinh(H, f, x, z - .25, .68, .36); dut(H, f, z - .4, x, .006, .14, .035); l = H.la("long"); r = np.hypot(x, y); H.mau[l & (r < .19)] = (96, 128, 138)
    return canh, {"nga": QUAY, "hoc": HOC, "ngoc": ((206, 250, 236), (160, 220, 208), (104, 170, 168))}, son
@mon_("PORT-STASH", dict(w=1, d=.8))
def _():
    """Ô cất: thùng mở nắp, hai ngăn, đai thép ở mặt trước."""
    def canh(p): return [("thung", "tim", np.maximum(hop_(p, 0, 0, 0, .46, .96, .76), -np.minimum(hop_(p, -.22, 0, .14, .7, .38, .6, .02), hop_(p, .22, 0, .14, .7, .38, .6, .02)))), ("mieng", "nga", np.maximum(hop_(p, 0, 0, .42, .5, 1, .8, .02), -np.minimum(hop_(p, -.22, 0, .3, .7, .38, .6, .02), hop_(p, .22, 0, .3, .7, .38, .6, .02)))), ("day", "hoc", hop_(p, 0, 0, .1, .15, .86, .66)), ("dai", "cam", np.minimum(hop_(p, -.3, .385, .1, .44, .07, .05, .01), hop_(p, .3, .385, .1, .44, .07, .05, .01))), ("tay", "nga", np.minimum(thanh(p, v3(-.11, .43, .27), v3(.11, .43, .27), .022), np.minimum(thanh(p, v3(-.11, .43, .27), v3(-.11, .37, .27), .02), thanh(p, v3(.11, .43, .27), v3(.11, .37, .27), .02))))]
    def son(H): x, y, z = H.p.T; n = H.la("mieng") & mat(H, Z); dinh(H, n, x, y, .93, .73, .011); f = H.la("thung") & mat(H, TRUOC) & (y > .36); dut(H, f, z - .08, x, .006, .14, .035); i = H.la("thung") & (y < .34) & (z < .42) & (np.abs(x) < .44); H.mau[i] = np.array(HOC, float)[H.bac[i]]
    return canh, {"tim": NAU, "nga": NAU_S, "hoc": HOC, "cam": THEP}, son
@mon_("PORT-COOL", dict(r=.45))
def _():
    """Bình làm mát: bình đứng hai đai, van tay quay hub cam ngả về người xem như trên tranh."""
    n = v3(0, .45, .89); n /= np.linalg.norm(n); c = v3(0, .06, .8); T = he(n, RA); nan = [T[0] * cos(rad(g)) + T[1] * sin(rad(g)) for g in (45, 135, 225, 315)]
    def canh(p): return [("de", "tim", tru(p, Z * .05, Z, .45, .05, .02)), ("than", "tim", tru(p, Z * .33, Z, .37, .31, .13)), ("dai", "nga", np.minimum(tru(p, Z * .2, Z, .388, .035), tru(p, Z * .47, Z, .388, .035))), ("co", "tim", thanh(p, Z * .6, c, .075)), ("van", "nga", np.min([vanh(p, c, n, .275, .046)] + [thanh(p, c, c + e * .275, .026) for e in nan], 0)), ("hub", "cam", tru(p, c + n * .02, n, .08, .045))]
    def son(H): x, y, z = H.p.T; g = np.arctan2(x, y) * .37; k = np.hypot(np.maximum(np.abs(g) - .075, 0), z - .335) - .045; t = H.la("than"); H.mau[t & (k < 0)] = (150, 220, 210); H.tron |= t & (k < 0); H.ve(t, np.abs(k), .008); d = H.la("dai") & (H.N[:, 2] < .5); H.ve(d, np.hypot(np.abs(np.mod(g, .2) - .1), np.minimum(np.abs(z - .2), np.abs(z - .47))), .011)
    return canh, {"nga": NGA_, "tim": LANH, "cam": CAM}, son
def khay(day):
    """Khay chất thải: khay nông vát lòng, sọc cảnh báo quanh miệng và mặt trước. day: vụn chất cao quá miệng."""
    g = np.random.default_rng(4); cuc = [(v3(x + g.uniform(-.03, .03), y + g.uniform(-.03, .03), .26 + .16 * (x == 0) * (y == 0) + .04 * g.random()), g.uniform(.15, .19)) for x in (-.25, 0, .25) for y in (-.24, 0, .24)] + [(v3(-.13, -.1, .42), .15), (v3(.13, -.12, .4), .14)]; tam = [(v3(-.17, .1, .47), xoay(25) @ xoay(35, RA), (.15, .1, .02)), (v3(.24, -.16, .48), xoay(-40) @ xoay(-30, RA), (.13, .09, .02))]
    def canh(p):
        o = [("khay", "nga", np.maximum(hop_(p, 0, 0, 0, .3, .9, .9), -thuon(p, .09, .34, .5, .5, .76, .76))), ("day", "hoc", hop_(p, 0, 0, .04, .1, .56, .56))]
        if day: o += [("rac", "rac", np.min([cau(p * v3(1, 1, 1.15), c * v3(1, 1, 1.15), r) for c, r in cuc], 0) * .85), ("vo", "thep", np.min([hop(p, c, s, T) for c, T, s in tam], 0)), ("ong", "cam", thanh(p, v3(.02, .26, .4), v3(.32, .16, .54), .038))]
        return o
    def son(H):
        x, y, z = H.p.T; k = H.la("khay"); i = k & (khung_o_(x, y, .77, .77) < 0) & (z < .295); H.mau[i] = np.array(HOC, float)[H.bac[i]]; f = k & mat(H, TRUOC) & (y > .42); s = f & (np.abs(z - .15) < .07) & (np.abs(x) < .36); H.mau[s] = np.where((np.mod(x[s] + z[s], .16) < .08)[:, None], CAM[0], HOC[2]); H.ve(f, np.abs(khung_o_(x, z - .15, .72, .14)), .006); n = k & mat(H, Z) & (z > .28); s = n & (np.mod(x + y, .2) < .1); H.mau[s] = CAM[0]
        d = H.la("day"); [H.ve(d, np.hypot(np.maximum(np.abs(x) - .17, 0), y - v), .016) for v in (-.14, -.05, .04, .13)]
    return canh, {"nga": THAN_, "hoc": HOC, "rac": RAC, "thep": THEP, "cam": VA1}, son
mon_("PORT-WASTE", dict(w=.9, d=.9))(lambda: khay(False)); mon_("PORT-WASTE_full", dict(w=.9, d=.9), state="full")(lambda: khay(True))

# ---------------------------------------------------------------- hai tàu Oru. Trục riêng: x về mũi, y ngang thân, z lên cao
def bau(p, c, r, e=2.4): u = np.abs((p - c) / np.array(r)) + 1e-9; m = (u ** e).sum(1) ** (1 / e); return (m - 1) * min(r) * .8      # khối bầu, e lớn thì vuông hơn
def bolt(p):
    """Loose Bolt: bụng tròn, buồng lái kính ở mũi, lưng chở phế liệu, hai động cơ, bu lông to ở hông."""
    than = bau(p, v3(.02, 0, .4), (1.12, .56, .37), 2.7); khoang = hop_(p, -.42, 0, .56, 1.2, 1.0, .72, .06); T1, T2 = xoay(20), xoay(-14) @ xoay(18, v3(0, 1, 0))
    g = [thanh(p, v3(x, y, .06), v3(x, y * .7, .25), .045) for x in (-.6, .5) for y in (-.42, .42)] + [thanh(p, v3(-.72, y, .05), v3(.62, y, .05), .045) for y in (-.42, .42)]
    return [("than", "than", np.maximum(than, -khoang)), ("mieng", "va2", np.maximum(np.maximum(hop_(p, -.42, 0, .5, .74, 1.12, .84, .05), -khoang), -(than + .06))), ("kinh", "kinh", bau(p, v3(.62, 0, .62), (.34, .35, .28), 2.1)), ("vong", "va1", vanh(p, v3(.42, 0, .62), v3(.96, 0, .28), .33, .05)), ("chan", "thep", np.min(g, 0)),
            ("dc", "thep", np.minimum(loe(p, v3(-.92, -.27, .4), v3(-1.2, -.27, .4), .14, .19, .035), loe(p, v3(-.92, .27, .4), v3(-1.2, .27, .4), .14, .19, .035))), ("lua", "lua", np.minimum(tru(p, v3(-1.1, -.27, .4), RA, .14, .02), tru(p, v3(-1.1, .27, .4), RA, .14, .02))),
            ("t1", "va1", hop(p, v3(-.12, -.12, .68), (.17, .17, .15), T1)), ("t2", "lam", hop(p, v3(-.5, .12, .7), (.2, .14, .14), T2)), ("t3", "va2", tru(p, v3(-.76, -.14, .66), Z, .13, .16)), ("t4", "xam", thanh(p, v3(-.86, .2, .72), v3(-.1, .2, .88), .045)), ("t5", "rac", cau(p, v3(-.44, -.2, .72), .16)), ("bulong", "thep", np.maximum(lang(p, [(.17 * cos(rad(60 * i)), .17 * sin(rad(60 * i))) for i in range(6)], -.05, .05, v3(.05, .52, .42), np.stack([RA, Z, v3(0, 1, 0)]), .01), .075 - np.hypot(p[:, 0] - .05, p[:, 2] - .42)))]
def son_bolt(H, q, N):
    x, y, z = q.T; t = H.la("than")
    for (a, b, w, h, y0), m_ in (((.42, .3, .34, .26, 1), VA1), ((-.42, .36, .36, .3, 1), VA2), ((.3, .42, .3, .24, -1), VA2), ((-.5, .3, .4, .24, -1), VA1)): k = khung_o_(x - a, z - b, w, h); m = t & (y * y0 > .1); H.mau[m & (k < 0)] = np.array(m_, float)[H.bac[m & (k < 0)]]; dut(H, m, k, x + z, .007, .1, .03)
    k = khung_o_(x - .3, y + .05, .3, .34); m = t & (N[:, 2] > .6); H.mau[m & (k < 0)] = np.array(VA2, float)[H.bac[m & (k < 0)]]; dut(H, m, k, x + y, .007, .1, .03); dut(H, t, x - .14, z + y, .007, .12, .03)
    k = H.la("kinh"); H.ve(k, np.abs(y), .014); H.mau[k & (np.abs(x - .66 + .4 * (y + .15)) < .035) & (z > .72)] = (190, 204, 226)
def vel(p):
    """Tàu vội: thân thuôn mũi nhọn tù, vòng ống trước buồng lái như Loose Bolt, hai vây cụt, một động cơ to, một kiện hàng buộc sau lưng."""
    mui = np.clip((p[:, 0] + .5) / 1.7, 0, 1); r = (1 - mui ** 2.3); b, h = .37 * r + .07, .25 * r + .06; than = np.maximum((np.sqrt((p[:, 1] / b) ** 2 + ((p[:, 2] - .4) / h) ** 2) - 1) * np.minimum(b, h) * .6, np.abs(p[:, 0] - .15) - 1.05)
    P = [(-.85, 0), (-.95, .55), (-.5, .57), (.1, .3), (.3, 0)]; canh_ = np.minimum(lang(p, P, .3, .37), lang(p, [(a, -c) for a, c in P][::-1], .3, .37)); V = [(-1.0, .4), (-.98, .72), (-.72, .74), (-.42, .4)]; Tv = np.stack([RA, Z, v3(0, -1, 0)])
    vay = np.minimum(lang(p, V, -.045, .045, v3(0, .42, 0), Tv, .03), lang(p, V, -.045, .045, v3(0, -.42, 0), Tv, .03)); g = [thanh(p, v3(x, y, .05), v3(x, y * .7, .3), .035) for x, y in ((-.55, .34), (-.55, -.34), (.35, 0))] + [hop_(p, x, y, 0, .06, .24, .09, .02) for x, y in ((-.55, .34), (-.55, -.34), (.35, 0))]
    return [("than", "than", than), ("canh", "than", canh_), ("vay", "va", vay), ("kinh", "kinh", bau(p, v3(.3, 0, .57), (.34, .24, .19), 2)), ("vong", "va1", vanh(p, v3(.08, 0, .56), v3(.96, 0, .28), .245, .04)), ("dc", "thep", loe(p, v3(-.8, 0, .42), v3(-1.18, 0, .42), .2, .25, .04)), ("lua", "lua", tru(p, v3(-1.08, 0, .42), RA, .19, .02)), ("chan", "thep", np.min(g, 0)), ("kien", "va1", hop_(p, -.42, 0, .55, .84, .4, .36, .04)), ("day", "cam", np.minimum(hop_(p, -.42, 0, .55, .855, .05, .385, .01), hop_(p, -.42, 0, .55, .855, .425, .05, .01)))]
def son_vel(H, q, N):
    x, y, z = q.T; t = H.la("than"); m = t & (x > .72); H.mau[m] = np.array(LUC_V, float)[H.bac[m]]; H.ve(t, np.abs(x - .72), .007); dut(H, t, x - .02, z + y, .006, .1, .03); c = H.la("canh") & (N[:, 2] > .8)
    for s in (1, -1): k = khung_o_(x + .6, y - .42 * s, .26, .18); H.mau[c & (k < 0)] = np.array(VA2, float)[H.bac[c & (k < 0)]]; dut(H, c, k, x + y, .007, .1, .03)
    k = H.la("kinh"); H.mau[k & (np.abs(x - .3 + .4 * y) < .03) & (z > .6)] = (190, 204, 226); H.ve(k, np.abs(x - .4), .01)
def tau(khoi, son, chat): return khoi, chat, (lambda H: (H.mau.__setitem__(H.la("lua"), HOC[2]), son(H, H.p, H.N)))
CH1 = {"than": HP_T, "va1": VA1, "va2": VA2, "kinh": KINH, "thep": THEP, "lua": phang(HOC[2]), "lam": ((120, 140, 160), (88, 106, 134), (62, 74, 106)), "xam": XAM, "rac": RAC}; CH2 = {"than": LUC, "va": LUC_V, "kinh": KINH, "thep": THEP, "lua": phang(HOC[2]), "va1": VA1, "cam": CAM}
for t, kh, s, ch in (("PORT-TA01", bolt, son_bolt, CH1), ("PORT-TA02", vel, son_vel, CH2)):
    mon_(t, dict(w=2.4, d=1.2), 180)(lambda kh=kh, s=s, ch=ch: tau(kh, s, ch)); mon_(f"{t}_doc", dict(w=1.2, d=2.4), 90, state="doc")(lambda kh=kh, s=s, ch=ch: tau(kh, s, ch))      # mũi luôn quay về người xem cho thấy buồng lái, doc là tàu ở dock 2

# ---------------------------------------------------------------- càng neo của dock, vật liệu sàn và vách
def dock(gan):
    """Càng neo mở. Trục riêng: x hướng ra ngoài phòng, x = 0 là mép sàn, y dọc mép. Mỗi bên một trụ có đèn ngọc và một tay vươn ra ôm tàu, bậc cửa thấp nối hai bên.
    gan: (phía y, có bậc cửa hay không). Mỗi dock tách hai lớp: bên xa kèm bậc cửa vẽ trước tàu, bên gần vẽ sau tàu."""
    phia, bac = gan; hai = lambda f: f(1.5 * phia)
    def canh(p): return ([] if not bac else [("bac", "tim", hop_(p, .17, 0, 0, .1, .34, 2.7, .02))]) + [ ("tru", "tim", hai(lambda y: hop_(p, .17, y, 0, .72, .42, .38))), ("mu", "nga", hai(lambda y: hop_(p, .17, y, .7, .95, .46, .42))), ("tay", "tim", hai(lambda y: hop_(p, .95, y, .1, .4, 1.3, .24))), ("mong", "tim", hai(lambda y: hop_(p, 1.62, y, .06, .36, .44, .44))), ("mu2", "nga", hai(lambda y: hop_(p, 1.62, y, .34, .56, .46, .46))), ("den", "den", hai(lambda y: np.minimum(hop_(p, .17, y, .9, .97, .2, .18, .01), hop_(p, -.045, y, .36, .58, .03, .16, .008))))]
    def son(H):
        x, y, z = H.p.T; w = np.abs(y) - 1.5; n = H.la("mu") & mat(H, Z); dinh(H, n, x - .17, w, .34, .3, .012); n = H.la("mu2") & mat(H, Z); dinh(H, n, x - 1.62, w, .34, .34, .012); n = H.la("tay") & mat(H, Z); dut(H, n, w - .07, x, .006, .16, .04); dut(H, H.la("bac") & mat(H, Z), x - .17, y, .008, .3, .1); H.tron |= H.la("den")
        dut(H, H.la("tru") & (np.abs(H.N[:, 2]) < .3), z - .62, x + y, .006, .12, .03); dut(H, H.la("mong") & (np.abs(H.N[:, 2]) < .3), z - .14, x + y, .006, .12, .03)
    return canh, {"tim": TIM, "nga": NGA_, "den": ((132, 240, 224), (108, 220, 208), (84, 190, 186))}, son
for t, g, gan in (("len", -90, -1), ("phai", 0, 1), ("xuong", 90, 1)):      # gan: phía y gần camera khi phòng xoay 45 độ
    for d, v in (("", (-gan, True)), ("_truoc", (gan, False))): mon_(f"PORT-DOCK_{t}{d}", dict(w=3.5, d=1.85) if g else dict(w=1.85, d=3.5), g, state=t + d)(lambda v=v: dock(v))
U = 108; SAN, VACH, NOC = np.array((106, 91, 126.)), np.array((168, 136, 158.)), np.array((238, 214, 196.)); VL = {"PORT-FLOOR": (4, 4), "PORT-WALL_top": (4, .5), "PORT-WALL_side": (4, 2)}
def vat_lieu(ten):
    """Lát liền mạch theo trục ngang, sàn liền cả hai trục. Vách tính từ mép trên xuống: vách thấp 0,4 u và vách cao 1,4 u dùng chung một hình."""
    from xuat import nhieu
    w, h = VL[ten]; W, C = w * U, round(h * U); X, Y = np.meshgrid((np.arange(W) + .5) / U, (np.arange(C) + .5) / U); nen = {"PORT-FLOOR": SAN, "PORT-WALL_top": NOC, "PORT-WALL_side": VACH}[ten]; o = np.ones((C, W, 3)) * nen * (1 + .013 * nhieu(W, C, 31 + W + C, 1.5)[..., None])
    aa = lambda d, r: np.clip((r - d) * U + .5, 0, 1); vong = lambda a, m, c=0.: np.abs(np.mod(a - c + m / 2, m) - m / 2); net = np.zeros((C, W)); them = lambda m, k=1.: np.maximum(net, m * k, out=net)
    if ten == "PORT-FLOOR":      # ô 1 u, tấm sàn 2 u, vài vết xước
        o *= 1 + .022 * ((np.floor(X / 2) + np.floor(Y / 2)) % 2 * 2 - 1)[..., None]; them(aa(vong(X, 2), .011), .6); them(aa(vong(Y, 2), .011), .6); them(aa(vong(X, 2, 1), .008) * (np.mod(Y, .25) < .19), .42); them(aa(vong(Y, 2, 1), .008) * (np.mod(X, .25) < .19), .42)
        for a, b in ((.14, .14), (1.86, .14), (.14, 1.86), (1.86, 1.86)): them(aa(np.hypot(vong(X, 2, a), vong(Y, 2, b)), .016), .55)
        for a, b in ((1.4, .6), (3.3, 2.5), (.6, 3.4)): [them(aa(np.hypot(X - a - .06 * k - np.clip((X - a - .06 * k + Y - b) / 2, -.06, .06), Y - b - np.clip((X - a - .06 * k + Y - b) / 2, -.06, .06)), .007), .45) for k in range(3)]
    elif ten == "PORT-WALL_top": them(aa(vong(X, 2), .014), .9); them(aa(np.abs(Y - .29), .007) * (np.mod(X, .25) < .19), .6); [them(aa(np.hypot(vong(X, 2, c), Y - .1), .014), .7) for c in (.12, 1.88)]
    else:
        o *= (1 - .3 * np.clip(1 - Y / .16, 0, 1) - .1 * np.clip((Y - .5) / 1.2, 0, 1))[..., None]; them(aa(vong(X, 2), .014), .85); [them(aa(np.abs(Y - v), .008) * (np.mod(X, .25) < .19), .6) for v in (.17, 1.24)]; [them(aa(np.hypot(vong(X, 2, c), Y - v), .016), .75) for c in (.14, 1.86) for v in (.28, 1.12)]
    return Image.fromarray(np.clip(o * (1 - net[..., None]) + MUC * net[..., None], 0, 255).astype("uint8"))

def chieu(ten, xoay_, u=108, net=.02):
    """Dựng một món ở góc riêng của nó cộng góc xoay chung."""
    f, base, goc, k = E[ten]; canh, chat, son = f(); a = rad(goc + xoay_); T = np.array([[cos(a), sin(a), 0], [-sin(a), cos(a), 0], [0, 0, 1.]]); r = 2.8 if "DOCK" in ten else .55 * np.hypot(base.get("w", .9), base.get("d", .9)) + .2
    def son2(H): p, N = H.p, H.N; H.p, H.N = p @ T.T, N @ T.T; son(H); H.p, H.N = p, N
    return ve(lambda p: canh(p @ T.T), chat, (-r, r, -r * R - .1, r * R + 1.0), u, son2, S=3, net=net, hat=(.03, .02), nguong=(.5, .0), sau=5)
def lam(v):
    ten, xoay_, ra = v; _, base, goc, k = E[ten]; im, neo = chieu(ten, -xoay_); f = f"tam-concept/E/{ra}{ten}.webp"; im.save(ANH / f, quality=90, method=6, exact=True); print(ten, im.size, neo, flush=True)
    return ten, dict(type="sprite", file=f, pxPerU=108, anchorUp=neo, base=base, **k, nguon="vẽ bằng code, art/C/17-demo-web/cang_roi.py")
def tikko():
    """Ảnh thay mặt Tikko ở khung thoại: tàu Loose Bolt phóng to, mũi chếch về người xem, viền liền trong hình."""
    im, _ = chieu("PORT-TA01", 38 - 180, 205, .013); im = im.crop(im.getchannel("A").getbbox()); im.thumbnail((484, 484), Image.LANCZOS); o = Image.new("RGBA", (512, 512)); o.paste(im, ((512 - im.width) // 2, (512 - im.height) // 2)); a = np.asarray(o.getchannel("A")) > 127
    v = Image.fromarray((np.clip(6.5 - distance_transform_edt(~a), 0, 1) * 255).astype("uint8")); n = Image.new("RGBA", o.size, tuple(int(c) for c in MUC) + (255,)); n.putalpha(v); n.alpha_composite(o); n.save(RA_ / "tikko_tau.webp", quality=90, method=6)
def lab(c): c = np.array(c, float) / 255; c = np.where(c > .04045, ((c + .055) / 1.055) ** 2.4, c / 12.92) @ np.array([[.4124, .2126, .0193], [.3576, .7152, .1192], [.1805, .0722, .9505]]) / (.9505, 1, 1.089); f = np.where(c > .008856, np.cbrt(c), 7.787 * c + 16 / 116); return np.array((116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])))
def do_mau(RA_):
    """Cổng màu: màu trung bình của các món người chơi chạy qua lại phải khác nhau và khác sàn ít nhất 15 đơn vị Lab."""
    ds = {"sàn": SAN}
    for t in ("PORT-FAB", "PORT-COUNTER", "PORT-STASH", "PORT-WASTE", "PORT-COOL"): a = np.asarray(Image.open(RA_ / f"{t}.webp").convert("RGBA")).astype(float); ds[t] = a[a[..., 3] > 200][:, :3].mean(0)
    c = [(float(np.linalg.norm(lab(ds[a]) - lab(ds[b]))), a, b) for i, a in enumerate(ds) for b in list(ds)[i + 1:]]; [print(f"{d:5.1f}  {a} / {b}") for d, a, b in sorted(c)[:6]]; return min(c)[0]
def to():
    """Tờ kiểm: xếp đúng BO_CUC của trade/so-tam.mjs ở 83 px mỗi u, viền ngoài 2 px như game vẽ. Chỉ đúng với --xoay 0."""
    sys.modules.pop("dung", None); import to_kiem as K      # map-ngoai cũng có một dung.py khác, ghep cần bản đó
    G = K.G; K.BANG.update(json.loads(KB.read_text("utf8"))["images"]); o = Image.new("RGB", (1920, 1080), K.TROI); G.dau(o, "Màn Cảng cho Demo web, nhóm E", "Chỗ đứng theo bố cục đang chạy trong game. Vách sau cao 1,4 u, ba vách kia 0,4 u, chừa cửa ở ba dock. Hai tàu là hình tạm, chưa có concept.", nhan=K.NHAN)
    W, C, u_ = 1440, 890, 83; m = K.may(u_, W, C, (0, 0)); O = lambda u, v, h=0: (656 + u * u_, 490 - (v + h) * u_ * R)
    vl = {t: Image.open(RA_ / f"{t}.webp").convert("RGB") for t in VL}
    def lat(t, x0, y0, x1, y1, sang=1., doc=False, ngan=R):
        """Lát một mặt chữ nhật trên màn. ngan: tỉ lệ thu theo chiều dọc màn."""
        im = vl[t].transpose(Image.ROTATE_90) if doc else vl[t]; im = im.resize((round(im.width * u_ / 108), max(1, round(im.height * u_ / 108 * ngan))), Image.LANCZOS); w, h = round(x1 - x0), round(y1 - y0); n = Image.new("RGB", (w, h)); [n.paste(im, (a, b)) for a in range(0, w, im.width) for b in range(0, h, im.height)]; m.to.paste(Image.fromarray((np.asarray(n) * sang).astype("uint8")), (round(x0), round(y0)))
    def vach(u0, u1, v0, v1, h):
        doc = v1 - v0 > u1 - u0; a, b = O(u0, v1, h), O(u1, v0, h); c = O(u1, v0); lat("PORT-WALL_side", a[0], b[1], c[0], c[1], .69); lat("PORT-WALL_top", *a, *b, doc=doc); e = ImageDraw.Draw(m.to); e.rectangle((*a, *c), outline=K.MUC, width=2); e.line((a[0], b[1], b[0], b[1]), fill=K.MUC, width=2)
    v_ = G.tach(D.parent / "16-concept-art-v2/tram/gen/nguoi-tram-a-1.png", khe=60); v_ = v_.crop((0, 0, v_.width // 2, v_.height)); NGUOI = v_.crop(v_.getchannel("A").point(lambda q: 255 * (q > 128)).getbbox())
    def dat(m, t, x, y): im, neo = K.hinh(t, u_); m.dan(im, x - im.width / 2, y + neo - im.height)
    def nguoi(m, x, y): im = NGUOI.resize((round(NGUOI.width * u_ / NGUOI.height), u_)); m.dan(im, x - im.width / 2, y - im.height)
    def mon(t, u, v):
        nguoi(m, *O(u, v)) if t == "viet" else dat(m, t, *O(u, v))
        if t == "PORT-COUNTER" and v == 0: q = G.sat(ANH / "tam-concept/B/CGO-103.webp"); q.thumbnail((48, 48)); x, y = O(u, v, .5); m.dan(q, x - q.width / 2, y - q.height / 2 - 6)      # món thử trên quầy
    lat("PORT-FLOOR", *O(-7.5, 5), *O(7.5, -5)); g = 1.7; lop = [(5.35, lambda: vach(-7.85, 2.6 - g, 5, 5.35, 1.4)), (5.35, lambda: vach(2.6 + g, 7.85, 5, 5.35, 1.4)), (4.9, lambda: vach(-7.85, -7.5, -5, 5, .4)), (4.9, lambda: vach(7.5, 7.85, g, 5, .4)), (-g, lambda: vach(7.5, 7.85, -5, -g, .4)), (-5.1, lambda: vach(-7.85, 2.6 - g, -5.35, -5, .4)), (-5.1, lambda: vach(2.6 + g, 7.85, -5.35, -5, .4))]
    for t, u, v, z in (("PORT-DOCK_len", 2.6, 5, 5.3), ("PORT-DOCK_len_truoc", 2.6, 5, 5.3), ("PORT-DOCK_phai", 7.5, 0, 1.6), ("PORT-DOCK_xuong", 2.6, -5, -5.05), ("PORT-DOCK_xuong_truoc", 2.6, -5, -5.05), ("PORT-DOCK_phai_truoc", 7.5, 0, -1.5), ("PORT-TA01", 2.6, 5.2, 5.2), ("PORT-TA02_doc", 7.6, 0, 0), ("PORT-TA02", 2.6, -5.2, -5.2), ("PORT-FAB", -5.2, 0, 0), *[("PORT-COUNTER", -3.6, v, v) for v in (1.1, 0, -1.1)], ("PORT-STASH", -3.6, -2.4, -2.4), ("PORT-COOL", -5.6, 2.6, 2.6), ("PORT-WASTE", -5.6, -2.6, -2.6), ("viet", -2.3, .3, .3)): lop.append((z, lambda t=t, u=u, v=v: mon(t, u, v)))
    for _, f in sorted(lop, key=lambda q: -q[0]): f()
    G.khung_o(o, m.to, 40, 150, "Màn Cảng thử, 83 px mỗi u")
    m2 = K.may(u_, 396, C, (0, 0)); m2.to.paste(vl["PORT-FLOOR"].resize((332, 235)), (0, 0)); m2.to.paste(tuple(int(c) for c in SAN), (0, 0, 410, C)); e = ImageDraw.Draw(m2.to)
    for t, x, y, n in (("PORT-FAB", 80, 130, "Máy chế"), ("PORT-FAB_hot", 205, 130, "hot"), ("PORT-COOL", 330, 125, "Bình làm mát"), ("PORT-COUNTER", 80, 265, "Ô quầy"), ("PORT-STASH", 205, 265, "Ô cất"), ("viet", 330, 280, "Việt, 1 u"), ("PORT-WASTE", 80, 385, "Khay"), ("PORT-WASTE_full", 205, 385, "Khay, full"), ("PORT-TA02_doc", 330, 420, "TA02 doc"), ("PORT-TA01", 200, 560, "TA01 Loose Bolt, tạm")): nguoi(m2, x, y) if t == "viet" else dat(m2, t, x, y); G.chu(e, x, y + (75 if t.endswith("_doc") else 38), n, 14, mau="#F3EFE6", neo="ma", nen=(60, 52, 84))
    q = Image.open(RA_ / "tikko_tau.webp").resize((220, 220), Image.LANCZOS); m2.dan(q, 95, 625); G.chu(e, 205, 850, "tikko_tau, cỡ khung thoại 220 px", 14, mau="#F3EFE6", neo="ma", nen=(60, 52, 84)); G.khung_o(o, m2.to, 1494, 150, "Từng món"); o.save(D / "to-kiem-E.png")
def to_45(tep):
    """Tờ kiểm phòng hình thoi: chỗ đứng lấy từ BO_CUC của trade/so-tam.mjs, trục u là X, v là Z. Cỡ thật 83 px mỗi u."""
    sys.modules.pop("dung", None); import to_kiem as K; G = K.G; hinh = json.loads(tep.read_text("utf8"))["images"]; u_ = 83; W, C = 1920, 1330; m = K.may(u_, W, C, (900, 700))
    vl = {t: np.asarray(Image.open(RA_ / f"{t}.webp").convert("RGB")).astype(float) for t in VL}; YY, XX = np.mgrid[0:C, 0:W] + .5; e = lambda: ImageDraw.Draw(m.to)
    def lat(t, g, a, b, la, lb, sang=1.):
        """Lát một mặt phẳng: g góc, a và b là hai bước 1 u (x, z, h), la và lb chiều dài. Dò ngược từng điểm ảnh về texture."""
        p0 = np.array(m.p(*g)); q = lambda v: np.array(m.p(*np.add(g, v))) - p0; A = np.linalg.inv(np.stack([q(a), q(b)], 1)); s_ = A[0, 0] * (XX - p0[0]) + A[0, 1] * (YY - p0[1]); t_ = A[1, 0] * (XX - p0[0]) + A[1, 1] * (YY - p0[1]); k = (s_ >= 0) & (s_ < la) & (t_ >= 0) & (t_ < lb); v = vl[t]; o = np.asarray(m.to).copy(); o[k, :3] = np.clip(v[(t_[k] * U).astype(int) % v.shape[0], (s_[k] * U).astype(int) % v.shape[1]] * sang, 0, 255); o[k, 3] = 255; m.to = Image.fromarray(o)
        P = [m.p(*np.add(g, np.multiply(a, i) + np.multiply(b, j))) for i, j in ((0, 0), (la, 0), (la, lb), (0, lb), (0, 0))]; e().line(P, fill=K.MUC, width=2)
    def vach(x0, z0, x1, z1, h):      # thấy mặt -X (trái) và -Z (phải), rồi tới nóc
        lat("PORT-WALL_side", (x0, z1, h), (0, -1, 0), (0, 0, -1), z1 - z0, h, .82); lat("PORT-WALL_side", (x0, z0, h), (1, 0, 0), (0, 0, -1), x1 - x0, h, .56); lat("PORT-WALL_top", (x0, z1, h), (1, 0, 0), (0, -1, 0), x1 - x0, z1 - z0) if x1 - x0 > z1 - z0 else lat("PORT-WALL_top", (x1, z1, h), (0, -1, 0), (-1, 0, 0), z1 - z0, x1 - x0)
    v_ = G.tach(D.parent / "16-concept-art-v2/tram/gen/nguoi-tram-a-1.png", khe=60); v_ = v_.crop((0, 0, v_.width // 2, v_.height)); NG = v_.crop(v_.getchannel("A").point(lambda q: 255 * (q > 128)).getbbox()); NG = NG.resize((round(NG.width * u_ / NG.height), u_), Image.LANCZOS)
    def dat(t, x, z, vien=False):
        X, Y = m.p(x, z)
        if t == "viet": return m.dan(NG, X - NG.width / 2, Y - NG.height + 4)
        i = hinh[t]; im = Image.open(ANH / i["file"]).convert("RGBA"); f = u_ / i["pxPerU"]; im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); m.dan(im, X - im.width / 2, Y + i["anchorUp"] * f - im.height)
        if vien and "w" in i["base"]: a, b = i["base"]["w"] / 2, i["base"]["d"] / 2; e().line([m.p(x + p, z + q) for p, q in ((-a, -b), (a, -b), (a, b), (-a, b), (-a, -b))], fill="#FF00FF", width=1)
    g, dy = 1.75, .3; tau_ = lambda k, t, x, z: [dat(f"PORT-DOCK_{k}", x, z), dat(t, x, z), dat(f"PORT-DOCK_{k}_truoc", x, z)]
    tau_("len", "PORT-TA01", 2.6, 5.2); tau_("phai", "PORT-TA02_doc", 7.6, 0); lat("PORT-FLOOR", (-7.5, 5, 0), (1, 0, 0), (0, -1, 0), 15, 10)
    for w in ((2.6 + g, 5, 7.5 + dy, 5 + dy, 1.4), (-7.5 - dy, 5, 2.6 - g, 5 + dy, 1.4), (7.5, g, 7.5 + dy, 5, 1.4), (7.5, -5, 7.5 + dy, -g, 1.4)): vach(*w)
    do = [("PORT-FAB", -5.2, 0), *[("PORT-COUNTER", -3.6, z) for z in (1.1, 0, -1.1)], ("PORT-STASH", -3.6, -2.4), ("PORT-COOL", -5.6, 2.6), ("PORT-WASTE", -5.6, -2.6), ("viet", -4.4, -1.2), ("viet", -2.6, .2), ("viet", 5.9, .3), ("viet", 1.2, 3.7)]
    for t, x, z in sorted(do, key=lambda q: -q[1] - q[2]):
        dat(t, x, z)
        if t == "PORT-COUNTER" and z == 0: q = G.sat(ANH / "tam-concept/B/CGO-103.webp"); q.thumbnail((42, 42)); X, Y = m.p(x, z, .5); m.dan(q, X - q.width / 2, Y - q.height / 2 - 6)
    for w in ((-7.5 - dy, -5, -7.5, 5, .4), (-7.5 - dy, -5 - dy, 2.6 - g, -5, .4), (2.6 + g, -5 - dy, 7.5 + dy, -5, .4)): vach(*w)
    tau_("xuong", "PORT-TA02", 2.6, -5.2); o = Image.new("RGB", (W, C + 90 + 300), K.TROI); o.paste(m.to.convert("RGB"), (0, 90)); G.dau(o, "Màn Cảng xoay 45 độ, ART-59", "Cỡ thật 83 px mỗi u, chỗ đứng theo so-tam.mjs. Vách +X, +Z cao 1,4 u, hai vách kia 0,4 u. Món trên quầy thử ở 0,5 u.", nhan=K.NHAN)
    m = K.may(u_, W, 300, (0, 0)); m.to.paste(tuple(int(c) for c in SAN), (0, 0, W, 300)); x = 92
    for t, n in (("PORT-FAB", "Máy chế"), ("PORT-FAB_hot", "hot"), ("PORT-COUNTER", "Ô quầy"), ("PORT-STASH", "Ô cất"), ("PORT-COOL", "Bình làm mát"), ("PORT-WASTE", "Khay"), ("PORT-WASTE_full", "full"), ("PORT-TA01", "TA01"), ("PORT-TA02", "TA02"), ("PORT-TA01_doc", "TA01 doc"), ("PORT-TA02_doc", "TA02 doc")):
        i = hinh[t]; im = Image.open(ANH / i["file"]).convert("RGBA"); f = u_ / i["pxPerU"]; im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); r_ = im.getbbox(); w = (r_[2] - r_[0]) / 2; x += w - 60; m.dan(im, x - im.width / 2, 190 + i["anchorUp"] * f - im.height); m.dan(NG, x + w - 4, 190 - u_ + 16); G.chu(ImageDraw.Draw(m.to), x + 20, 255, n, 15, mau="#F3EFE6", neo="ma", nen=(60, 52, 84)); x += w + 88
    o.paste(m.to.convert("RGB"), (0, C + 90)); o.save(D / "to-kiem-E-45.png")
if __name__ == "__main__":
    a = argparse.ArgumentParser(); a.add_argument("--xoay", type=float, default=0); a.add_argument("--ra", default=""); a.add_argument("ma", nargs="*"); a = a.parse_args(); ra = a.ra + "/" if a.ra else ""; DEN = RA_ / a.ra; DEN.mkdir(parents=True, exist_ok=True); kb_ = DEN / "khai-bao-E.json"; cu = json.loads(kb_.read_text("utf8"))["images"] if kb_.exists() else {}
    if a.ma != ["to"]:
        with Pool(6) as p: cu |= dict(p.imap_unordered(lam, [(t, a.xoay, ra) for t in E if not a.ma or t in a.ma]))
        if not ra: [vat_lieu(t).save(RA_ / f"{t}.webp", lossless=True, method=6) for t in VL]; tikko()      # sàn, vách, ảnh Tikko không theo góc phòng nên bản thử dùng chung
        tep = lambda t: f"tam-concept/E/{t}.webp"; ng = "vẽ bằng code, art/C/17-demo-web/cang_roi.py"
        hinh = {t: cu[t] for t in E if t in cu} | {"PORT-FLOOR": dict(type="floor", pxPerU=U, file=tep("PORT-FLOOR"), nguon=ng), "PORT-WALL": dict(type="block", pxPerU=U, top=tep("PORT-WALL_top"), side=tep("PORT-WALL_side"), nguon=ng), "tikko_tau": dict(type="portrait", file=tep("tikko_tau"), nguoi="tikko", state="binh_thuong", nguon=ng)}
        use = {}; [use.setdefault(t.split("_")[0], []).append(t) for t in hinh if t != "tikko_tau"]; kb_.write_text(json.dumps(dict(images=hinh, use=use | {"tikko:binh_thuong": ["tikko_tau"]}), ensure_ascii=False, indent=1), "utf8")
    kb = sum(p.stat().st_size for p in DEN.glob("*.webp")) / 1024; print(f"{kb:.0f} KB"); assert len(E) == 17 and kb < 400 and do_mau(DEN) > 15
    if a.xoay == 45: to_45(kb_)
    elif not ra: to()
