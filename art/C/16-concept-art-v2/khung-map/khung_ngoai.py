"""Khung tọa độ 01 đến 04 của vành đai ngoài, dựng từ map-dang-a.json. Ghi bốn ảnh và phần bảng 01 đến 04 của README.
python -X utf8 khung_ngoai.py. px mỗi u và tâm khung nằm ở KHUNG trong ../map-ngoai/dang.py, tranh dùng chung số đó."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np
D = Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "map-ngoai"))
import dang, xac
from dang import J
MUC, NHAT, NEN, CAM, CUA, BEACON, CACHE = "#262A4F", "#8C8FA8", "#F3EFE6", "#D4500A", "#7A2FD0", "#0089A8", "#1E9650"
MAU_KHU, MAU_HZ = ("#DCE6EE", "#E3DDEE", "#EADFDC"), {"H01": "#D9640A", "H02": "#A98600", "H03": "#1F7F9C"}
F = lambda n, b=True: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)
so = lambda v: str(round(float(v), 2)).removesuffix(".0").replace(".", ",")
TEN = {"01-khu-gan": ("Vành đai ngoài, khu Gần", 0), "02-khu-giua": ("Vành đai ngoài, khu Giữa", 1), "03-khu-xa": ("Vành đai ngoài, khu Xa", 2), "04-tong-the-chuong-1": ("Tổng thể map chương 1", None)}
LOAI = {"da": "Vật cản, đá"}
def khung(tep):
    U, (cx, cy) = dang.KHUNG[tep]; ten, khu = TEN[tep]; X0, Y0 = 1920 - U * .5 ** .5 * (cx - cy), 1080 + U * .5 * (cx + cy); p = lambda x, y, h=0: (X0 + U * .5 ** .5 * (x - y), Y0 - U * (.5 * (x + y) + h * .5 ** .5))
    im = Image.new("RGB", (3840, 2160), NEN); d = ImageDraw.Draw(im); o = lambda v: khu is None or (v["khu"] if isinstance(v["khu"], int) else dang.TEN_KHU[v["khu"]]) == khu; dong = []
    chu = lambda t, X, Y, n=26, c=MUC, a="mm": d.text((X, Y), t, font=F(n), fill=c, anchor=a, stroke_width=5, stroke_fill=NEN)
    def ghi(loai, vat, x, y, them=""): X, Y = p(x, y); dong.append(f"| {loai} | {vat} | {so(x)} | {so(y)} | {round(X)} | {round(Y)} | {them} |")
    # vùng chơi tô theo khu
    lop = Image.new("L", im.size); q = ImageDraw.Draw(lop)
    for i, v in enumerate(dang.VIEN.vong): q.polygon([p(*c) for c in v], fill=255 * (i == 0))
    Y, X = np.mgrid[:2160, :3840]; A, B = (X - X0) / (U * .5 ** .5), (Y0 - Y) * 2 / U; x, y = (A + B) / 2, (B - A) / 2; k = np.argmin(dang.cach_khu(x, y), 0); im.paste(Image.fromarray(np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for c in MAU_KHU], "uint8")[k]), (0, 0), lop)
    for v in range(-120, 501, 40):
        for a, b in (((v, -120), (v, 220)), ((0, v), (480, v)))[: 2 if -120 <= v <= 220 else 1]: d.line((*p(*a), *p(*b)), fill="#D2CEDA", width=1)
        chu(f"x {v}", *p(v, -132), 20, NHAT) if v >= 0 else 0; chu(f"y {v}", *p(-14, v), 20, NHAT) if v <= 220 else 0
    for v in dang.VIEN.vong: d.line([p(*c) for c in v + v[:1]], fill=MUC, width=5)
    for v in sorted(dang.VAT, key=lambda v: -v["x"] - v["y"]):
        n = v["nhom"]; mo = not o(v) or n in ("bo_dac", "vien_mo", "bo_lon")
        c = [(v["x"] + v["r"] * np.cos(a), v["y"] + v["r"] * np.sin(a)) for a in np.linspace(0, 2 * np.pi, 20, endpoint=False)] if "r" in v else xac.xoay([(a * v["w"] / 2, b * v["d"] / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], v["x"], v["y"], v["do"])
        d.polygon([p(*q) for q in c], fill="#D9D5DE" if mo else "#A08D80" if "r" in v else "#C39BC6" if n == "cum_moc" else "#8A8A9A", outline=NHAT if mo else MUC)
        if o(v) and n not in ("bo_dac", "vien_mo") and khu is not None: ghi("Vật cản, đá" if "r" in v else "Vật cản, xác", v["ma"], v["x"], v["y"], (f"tròn, bán kính {so(v['r'])}" if "r" in v else f"{so(v['w'])} x {so(v['d'])} u" + (f", xoay {so(v['do'])} độ" if v["do"] else "")) + f", cao {so(v['h'])} u")
    d.line([p(*c) for c in dang.LONG + dang.LONG[:1]], fill=CUA, width=4)
    for x0, x1, y0, y1, c in ((*J["moc"]["recovery_corridor"]["x"], *dang.PHAO_Y, "#C9E3C6"), (*dang.RAN_X, *dang.RAN_Y, "#5C4A3C")): d.polygon([p(x0, y0), p(x1, y0), p(x1, y1), p(x0, y1)], fill=c, outline=MUC)
    if khu in (None, 0): chu("Recovery Corridor", *p(-26, 52)); ghi("Lối về", "Recovery Corridor", -3, 36, f"x từ -6 đến 0, y từ {so(dang.PHAO_Y[0])} đến {so(dang.PHAO_Y[1])}"); ghi("Trạm", "Vỏ Station Ember", -23, 30.5, "x từ -40 đến -6, y từ 14 đến 47"); ghi("Cửa", "Cửa khí", 0, 36, "lòng 4 u giữa hai trụ thấp")
    if khu in (None, 1): chu("Cửa vào Cinder", *p(100, 48), c=CUA); ghi("Cửa", "Cửa vào Station Cinder", 100, 56, "rộng 4 u, mở về nam")
    if khu in (None, 2): chu("Rạn vụn", *p(500, 48)); ghi("Tường", "Rạn vụn", 484, 48, f"x từ {dang.RAN_X[0]} đến {dang.RAN_X[1]}, y từ {dang.RAN_Y[0]} đến {dang.RAN_Y[1]}, chặn cứng")
    for c in J["cum_moc"]:
        if o(c): v = max(dang.CUM[c["ma"]]["vat"], key=lambda v: v.get("w", 0) * v.get("d", 0)); chu(c["ten"], *p(v["x"], v["y"]), 28, CAM); ghi("Cụm mốc", c["ten"], v["x"], v["y"], c["ma"])
    for v in J["vung"]:
        if o(v): chu(v["ten"], *p(*v["nhan"]), 36)
    for h in J["hem"]:
        if khu is None or any(dang.khu_cua(*q) == khu for q in h["duong"][::2]): chu(h["ten"], *p(*h["duong"][1]), 26, CUA); ghi("Hẻm", h["ten"], *h["duong"][1], f"hẹp nhất {so(h['rong_nho_nhat'])} u")
    for g in J["ngach"]:
        if o(g): a = g["mieng"][0]; chu(f"{g['so']} {g['ten']}", *p(*(lambda q: (q["x"], q["y"]))(g.get("phong", g["mieng"])[0])), 26, CUA); X, Y = p(a["x"], a["y"]); d.ellipse((X - 12, Y - 12, X + 12, Y + 12), outline=CUA, width=5); ghi("Miệng ngách", f"{g['so']} {g['ten']}", a["x"], a["y"], f"rộng {so(a['rong'])} u. {g['dau_hieu']}")
    for h in J["hazard"]:
        if o(h): d.line((*p(*h["tu"]), *p(*h["toi"])), fill=MAU_HZ[h["loai"]], width=max(4, round(h["rong"] * U * .8)))
        if o(h) and khu is not None: ghi("Hazard", f"{h['loai']} {h['ten']}", *np.add(h["tu"], h["toi"]) / 2, f"từ x {so(h['tu'][0])} y {so(h['tu'][1])} tới x {so(h['toi'][0])} y {so(h['toi'][1])}")
    for k, loai, t, c in (("beacon", "Beacon", "Recall Beacon", BEACON), ("oxygen_cache", "Bình nạp", "Oxygen Cache", CACHE)):
        for v in J[k]:
            if o(v): X, Y = p(v["x"], v["y"]); d.ellipse((X - 9, Y - 9, X + 9, Y + 9), fill=c, outline=MUC); chu(t, X, Y + 24, 22, c); ghi(loai, t, v["x"], v["y"], v["ma"])
    for v in J["tai_nguyen"]:
        if o(v) and khu is not None: X, Y = p(v["x"], v["y"]); d.ellipse((X - 6, Y - 6, X + 6, Y + 6), fill="#F0D23C", outline=MUC); ghi("Vật khai thác", f"{v['loai']} {v['ten']}", v["x"], v["y"])
    chu(ten, 60, 70, 52, a="lm"); chu(f"1 u = {so(U)} px trên ảnh này (3840 x 2160). Trong game 108 px mỗi u ở 1080p. Nguồn: map-dang-a.json", 60, 136, 28, a="lm"); chu("Khung để dò tọa độ, không phải mẫu hình khối hay màu. Khối vẽ phẳng ở tầm bay.", 60, 180, 28, NHAT, "lm"); im.save(D / f"{tep}.png")
    dau = lambda v: f"{'-' if v > 0 else '+'} {so(abs(v))}"
    return f"## {tep}\n\n{ten}. 1 u = {so(U)} px. Đổi sang px: X = 1920 + {so(U)} x 0,7071 x (x - y {dau(cx - cy)}), Y = 1080 - {so(U)} x 0,5 x (x + y {dau(cx + cy)}).{'' if khu is not None else ' Bảng chỉ ghi các mốc chính, vật khác xem ba khung khu.'}\n\n| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |\n|---|---|---|---|---|---|---|\n" + "\n".join(dong) + "\n"
if __name__ == "__main__":
    b = "\n".join(khung(t) for t in dang.KHUNG); f = D / "README.md"; s = f.read_bytes().decode("utf8"); crlf = "\r\n" in s; s = s.replace("\r\n", "\n"); i, j = s.index("## 01-khu-gan"), s.index("## 05-cinder"); s = s[:i] + b + "\n" + s[j:]; f.write_bytes((s.replace("\n", "\r\n") if crlf else s).encode("utf8")); print("xong", b.count("\n| "), "hàng")
