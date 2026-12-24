"""ART-65: khối dựng màn cho trang 3, 4, 5. Mỗi hàm chép cách xếp của một hàm trong greybox-web/src/ui/bo.mjs và kieu.mjs, nên số đo là của web."""
from fig import *
from PIL import ImageFont
NEN = D / "nen"; TRANH = UI / "tranh"; _F = {}
def rong(c, kieu="Chữ", dam=None):
    """Bề rộng chữ, đo bằng đúng phông. Chữ số cùng bề rộng (tnum) như web."""
    co, d, _ = KIEU[kieu]; k = co, dam or d
    if k not in _F: f = ImageFont.truetype(str(GOC / "projects/game-moi/tools/phong-goc/montserrat-wght.ttf"), co); f.set_variation_by_axes([k[1]]); _F[k] = f, max(f.getlength(n) for n in "0123456789")
    f, so = _F[k]; return f.getlength("".join(t for t in c if not t.isdigit())) + so * sum(t.isdigit() for t in c)
def cao(c, kieu, w):
    """Chiều cao một đoạn chữ khi ngắt dòng ở bề rộng w."""
    n, d = 1, ""
    for t in c.split(): moi = f"{d} {t}".strip(); n, d = (n + 1, t) if d and rong(moi, kieu) > w else (n, moi)
    return n * KIEU[kieu][0] * KIEU[kieu][2]
class Man:
    def __init__(s, K, M, cot=3): s.K, s.M, s.ds, s.ten, s.cot = K, M, [], None, cot
    icon = lambda s, t: s.M[f"Icon/{t}"]
    def ban(s, ten, cha, x, y, w=None, h=None, lop=None, **p): return ban(s.K, s.M[ten], cha, x, y, w, h, lop, **p)
    def chu(s, cha, c, kieu="Chữ", mau="Chữ sáng", x=0, y=0, w=None, can="left", ten=None, **p): return chu(s.K, cha, c, kieu, mau, ten, x, y, w, can, **p)
    def net(s, cha, P, ten, mau="Viền", day=2, x=0, y=0, dut=None, **p): return s.K("node.create", type="vector", path=P, x=x, y=y, parent=cha, name=ten, select=False, props=dict(fill="none", stroke={"$var": mau}, strokeWeight=day, **({"dashes": dut} if dut else {})) | p)
    def giua(s, cha, ten, x, y, w=700, h=60, phu="center", chinh="center"): return hang(s.K, khung(s.K, cha, ten, x - w / 2, y, w, h), gap=12, chinh=chinh, phu=phu, sizingH="fixed", sizingV="fixed")
    def man(s, ma, ten, canh, mo=False):
        """Khung 1920x1080. canh: ảnh cảnh khóa. mo: phủ nền màn 86% như .ui-man."""
        K = s.K; ma, ten, s.ten = *(s.ten or (ma, ten)), None; i = len(s.ds); x, y = i % s.cot * 2080, i // s.cot * 1260; f = khung(K, None, f"{ma} {ten}", x, y, 1920, 1080, ma=f"man{i}", clip=True, fill={"$var": "Nền màn"}); s.ds.append(f"{ma} {ten}"); K("node.create", type="text", text=f"{ma} {ten}", x=x, y=y - 64, name=f"Nhãn {ma}", select=False, props=dict(fontFamily="Montserrat", fontWeight=600, fontSize=32, fill="#EAF1FF"))
        if canh: anh(K, f, canh if isinstance(canh, Path) else NEN / f"{canh}.webp", "Cảnh", 0, 0, 1920, 1080, "fill", locked=True)
        if mo: K("node.create", type="rectangle", x=0, y=0, width=1920, height=1080, parent=f, name="Nền che", select=False, props=dict(fill={"$var": "Nền màn"}, opacity=.86, locked=True))
        return f
    def rong_nut(s, c, phim=None): return round(rong(c, "Chữ vừa") + 52 + (max(36, rong(phim, "Chữ nhỏ đậm") + 22) + 12 if phim else 0))
    def nut(s, cha, x, y, c, phim=None, loai="Nút phụ", tt="Thường", w=None, h=56): w = w or s.rong_nut(c, phim); s.ban(loai, cha, x, y, w, h, f"Nút {c}", **{"Trạng thái": tt, "Chữ": c, "Hiện phím": bool(phim)} | ({"Phím": phim} if phim else {})); return w
    def dau(s, f, ten, phu=None, phai=(), khe=24):
        """.ui-dau: tên màn, dòng phụ, cụm nút bên phải xếp từ mép 1862. phai: (chữ, phím), phím None là chữ thường."""
        d = hang(s.K, khung(s.K, f, "Đầu màn", 58, 32, 1100, 64), gap=32, sizingH="fixed", sizingV="fixed"); s.chu(d, ten, "Tên màn"); phu and s.chu(d, phu, "Chữ", "Chữ sáng phụ"); x = 1862
        for c, p in reversed(phai):
            if p is None: w = rong(c, "Chữ đậm"); s.chu(f, c, "Chữ đậm", x=x - w, y=48.5)
            else: w = s.rong_nut(c, p); s.nut(f, x - w, 36, c, p)
            x -= w + khe
    def chan(s, f, c, phim=None, ly_do=None, focus=True):
        """.ui-chan: nút đáy màn. Có lý do thì nút khóa, lý do nằm bên trái."""
        s.ban("Nút lớn", f, 1444, 972 if ly_do else 968, 418, 72 if ly_do else 80, f"Nút {c}", **{"Trạng thái": "Khóa" if ly_do else "Thường", "Chữ": c, "Hiện phím": bool(phim)} | ({"Phím": phim} if phim else {}))
        if ly_do: s.chu(f, ly_do, "Chữ", x=820, y=993, w=600, can="right")
        elif focus: s.ban("Focus", f, 1444, 968, 418, 80)
    def panel(s, f, ten, x, w, y=128, h=808, trang=False, tieu=None, hinh=None):
        """.ui-panel. Trả (khung, y nơi nội dung bắt đầu). Nội dung lề trái 26, rộng w - 52."""
        p = khung(s.K, f, ten, x, y, w, h); s.ban("Khung chính" if trang else "Khung phụ", p, 0, 0, w, h, "Khung"); y0 = 40
        if tieu: ch = 88 if hinh else 39; hinh and s.ban(f"Icon/{hinh}", p, 26, 26, 88, 88, "Hình món"); s.chu(p, tieu, "Tên khung", "Chữ mực" if trang else "Chữ sáng", x=126 if hinh else 26, y=26 + (ch - 39) / 2, w=w - (152 if hinh else 52)); y0 = 26 + ch + 30
        return p, y0
    def dong(s, p, y, w, ten, gia="", tt="Thường", icon=None, phu=None, khoa=False, du=None, x=26, cao=None):
        """.ui-hang trên khung navy, trả y của dòng sau."""
        h = cao or (70 if phu else 60); s.ban("Dòng việc", p, x, y, w, h, f"Dòng {ten}", **{"Trạng thái": tt, "Tên": ten, "Hiện giá trị": bool(gia), "Hiện icon": bool(icon), "Hiện dòng phụ": bool(phu), "Khóa": bool(khoa)} | ({"Giá trị": gia} if gia else {}) | ({"Icon": s.icon(icon)} if icon else {}) | ({"Dòng phụ": phu} if phu else {}) | ({f"Hiện {du}": True} if du else {})); return y + h + 10
    def dong_trang(s, p, y, w, ten, gia="", icon=None, tt="Thường", x=26):
        h = 54 if icon else 52; s.ban("Dòng trắng", p, x, y, w, h, f"Dòng {ten}", **{"Trạng thái": tt, "Tên": ten, "Giá trị": gia or " ", "Hiện icon": bool(icon)} | ({"Icon": s.icon(icon)} if icon else {})); return y + h + 10
    def vat_lieu(s, p, y, w, ds, x=26, trang=True):
        for t, co, can in ds: y = (s.dong_trang if trang else s.dong)(p, y, w, t, f"{co}/{can}", icon=t, tt="Đủ" if co >= can else "Thiếu", x=x)
        return y
    def luoi(s, p, y, w, mon, x=26):
        """.ui-luoi: thẻ vật phẩm không có dòng phụ. mon: (icon, số, sao, trạng thái)."""
        cot = int((w + 16) // 248); r = (w - 16 * (cot - 1)) / cot
        for i in range(0, len(mon), cot):
            h = 206 if all(rong(m[0].replace(" chết", "")) <= r - 44 for m in mon[i:i + cot]) else 237
            for j, (t, so, sao, tt) in enumerate(mon[i:i + cot]): s.ban("Thẻ vật phẩm", p, x + j * (r + 16), y, r, h, f"Thẻ {t}", **{"Trạng thái": tt, "Icon": s.icon(t), "Tên": t.replace(" chết", ""), "Số": so, "Hiện sao": sao > 0, "Hiện dòng phụ": False} | ({"Sao": s.M[f"Sao/{sao}"]} if sao else {}))
            y += h + 20
        return y
    def chinh_so(s, p, x, y, n, tru=True, cong=True):
        """.ui-so: bộ - số +. Nút tắt có chữ ở dưới nên cả cụm cao 92 và phần còn lại canh giữa. Trả bề rộng, chiều cao."""
        h = 56 if tru and cong else 92
        for ten, on, dx, ly in (("Nút trừ", tru, 0, "Ít nhất"), ("Nút cộng", cong, None, "Tối đa")):
            r = 56 if on else max(56, rong(ly, "Chữ nhỏ")); dx = x if dx == 0 else x_; s.ban(ten, p, dx, y if not on else y + (h - 56) / 2, **{"Trạng thái": "Thường" if on else "Khóa"})
            if not on: s.chu(p, ly, "Chữ nhỏ", "Chữ sáng", x=dx, y=y + 64)
            if ten == "Nút trừ": s.chu(p, str(n), "Chữ đậm", x=dx + r + 8, y=y + (h - 31) / 2, w=64, can="center"); x_ = dx + r + 80
        return x_ + r - x, h
    def hop(s, f, ten, w, ds, nut_):
        """.ui-hop: hộp trắng giữa màn. ds: [(cao, hàm vẽ(p, y))], nut_: [(chữ, phím, loại, lý do)] xếp từ phải."""
        K = s.K; ds = [(39, lambda p, y: s.chu(p, ten, "Tên khung", "Chữ mực", x=46, y=y)), *ds, (92 if any(n[3] for n in nut_) else 56, None)]; H = 92 + sum(h for h, _ in ds) + 24 * (len(ds) - 1); p = khung(K, f, f"Hộp {ten}", (1920 - w) / 2, (1080 - H) / 2, w, H); s.ban("Khung chính", p, 0, 0, w, H, "Khung"); y = 46
        for h, ve_ in ds: ve_ and ve_(p, y); y += h + 24
        y -= ds[-1][0] + 24; x = w - 46
        for c, phim, loai, ly in reversed(nut_):
            b = s.rong_nut(c, phim) + (40 if ly else 0); r = max(b, rong(ly, "Chữ nhỏ") if ly else 0); x -= r; s.nut(p, x, y, c, phim, loai, "Khóa" if ly else "Thường", b)
            if ly: s.chu(p, ly, "Chữ nhỏ", "Chữ mực", x=x, y=y + 64)
            if loai == "Nút chính" and not ly: s.ban("Focus", p, x, y, b, 56)
            x -= 16
        return p
    def tranh(s, cha, f, ten, x, y, w, h, che="fit", **p): return anh(s.K, cha, f, ten, x, y, w, h, che, **p)
