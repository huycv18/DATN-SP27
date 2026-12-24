"""ART-58, nhóm Cinder: tờ so cỡ đồ cũ và mới trong phòng, Việt đứng cạnh từng món ở 83 px mỗi u. Hình cũ lấy từ commit trước khi sửa.
python -B -X utf8 ti_le_cinder.py [C1 C2 C3 C5 C6 C7 buong bang chung] -> to-kiem-ti-le-<phòng>.png, chan-de-moi-cinder.md. Chạy sau tach_phong.py và tach_buong.py."""
import io, json, subprocess, sys
from PIL import Image, ImageDraw
from tach_phong import C, PHONG, font, tach, to_kiem

CU, D = "96345a1", "projects/game-moi/greybox-web/anh/tam-concept/D"      # commit còn cỡ cũ
SOI = {      # tâm vùng cắt trên map, cỡ vùng cắt, chỗ Việt đứng
    "C1": ((3.3, 10.8), (820, 620), {"1": (3.6, 10.3), "2": (.8, 10.3), "3": (5.6, 11.3)}),
    "C2": ((34.3, 11.2), (520, 460), {"1": (34.5, 10.3), "2": (35.6, 11.3)}),
    "C5": ((34.3, 12.2), (520, 460), {"1": (34.2, 12.6), "2": (35.8, 12.9)}),
    "C3": ((12, 19.5), (520, 460), {"1": (11.2, 20.6), "2": (12.7, 19.3)}),
    "C6": ((43, 10.8), (820, 620), {"1": (43, 10.4), "2": (44.9, 11.2)}),
    "C7": ((61, 14), (820, 660), {"1": (60.75, 18.2), "2": (62.35, 13.1), "3": (60.2, 11.4), "4": (58.9, 13.3)})}


def lay(f): return subprocess.run(["git", "show", f"{CU}:{D}/{f}"], cwd=C.parents[2], capture_output=True, check=True).stdout


def to(ten):
    p, ((x, z), (w, h), ng) = PHONG[ten], SOI[ten]; x0, z0, x1, z1 = p["o"]; W, H = max(1920, round((x1 - x0 + z1 - z0) * .7071 * 83 + 260)), max(1080, round((x1 - x0 + z1 - z0) * .5 * 83 + 330))      # cỡ tờ như to_kiem
    u, v = W / 2 - ((x0 - z0) + (x1 - z1)) / 2 * .7071 * 83 + (x - z) * .7071 * 83, H - 60 + ((x0 + z0) - (x + z)) / 2 * 83; o = tuple(round(c) for c in (u - w / 2, v - h * .55, u + w / 2, v + h * .45)); q = {**p, "nguoi": ng, "sau": ()}; bang = {n: b for n, b in json.loads(lay("khai-bao-D.json"))["images"].items() if b["room"] == ten}; cu = {n.split("_", 1)[1]: Image.open(io.BytesIO(lay(f"{n}.webp"))).convert("RGBA") for n in bang}
    ngang = w * 2 + 60 <= 1920; t = Image.new("RGB", (w * 2 + 60, h + 130) if ngang else (w + 40, h * 2 + 200), "#121236"); d = ImageDraw.Draw(t); d.text((20, 14), f"ART-58, phòng {ten}: 83 px mỗi u, Việt cao 1 u", font=font(26), fill="#F3EFE6")
    for i, (chu, (hinh, b)) in enumerate((("Cỡ cũ", (cu, bang)), ("Cỡ mới", tach(ten, q)))):
        to_kiem(ten, q, hinh, b, duoi="-tam", net=False); f = C / f"to-kiem-D-{ten}-tam.png"; im = Image.open(f).crop(o); im.load(); f.unlink(); x, y = (20 + i * (w + 20), 110) if ngang else (20, 100 + i * (h + 50)); t.paste(im, (x, y)); d.text((x, y - 36), chu, font=font(22), fill="#FFDC5A")
    t.save(C / f"to-kiem-ti-le-{ten}.png")


def buong():
    """Ba hình buồng, tờ của tach_buong.py trước và sau khi thu."""
    cu = Image.open(io.BytesIO(subprocess.run(["git", "show", f"{CU}:art/C/17-demo-web/to-kiem-D-buong.png"], cwd=C.parents[2], capture_output=True, check=True).stdout)); moi = Image.open(C / "to-kiem-D-buong.png"); o = (20, 90, 1680, 640)
    t = Image.new("RGB", (1700, 1240), "#121236"); d = ImageDraw.Draw(t)
    for i, (im, chu) in enumerate(((cu, "Cỡ cũ, buồng dài 1,6 u"), (moi, "Cỡ mới, buồng dài 1,4 u"))): t.paste(im.crop(o), (20, 50 + i * 610)); d.text((20, 12 + i * 610), f"ART-58, buồng ngủ đông trong C3 và C5, 83 px mỗi u. {chu}", font=font(24), fill="#F3EFE6")
    t.save(C / "to-kiem-ti-le-buong.png")


TEN = {"tu-do": ("Tủ đồ", "Mỗi cánh rộng 0,8 u. Chiều cao đo ở cạnh trước là 1,13 u trên màn"), "be-nhat-ky": ("Máy nhật ký", "Mặt máy cao 0,55 u"), "ban-may": ("Bàn máy", "Trước dính nền nên chưa có va chạm. Mặt bàn cao 0,57 u"), "o-V1": ("Ổ V1", "GDM chưa cho số, thu 0,7"), "ghe-1": ("Ghế đứng", "Cao 0,9 u trên màn. Cách bàn lái 0,9 u, Việt đứng lọt"), "ghe-2": ("Ghế đổ", "Dời lại gần bàn lái"), "be-M3": ("Máy liên lạc M3", "Mặt máy cao 0,56 u"), "ban-lai": ("Bàn lái", "Lưng dời sát vách cửa sổ, tâm dọc giữ nguyên"), "tru-nguon": ("Trụ nguồn cạnh D1", "Ổ cắm trước to hơn đầu Việt. C2 và C5 vẽ cùng một trụ, va chạm lấy số ở C5")}


def bang_chan():
    """Bảng chân đế cũ và mới cho gd-world, số lấy thẳng từ khai báo và chính số đã dùng để thu."""
    from tach_phong import RA
    import phong_khac as pk
    moi = json.loads((RA / "khai-bao-D.json").read_text("utf8"))["images"]; cu = json.loads(lay("khai-bao-D.json"))["images"]; so = lambda v: f"{v:.2f}".rstrip("0").rstrip(".").replace(".", ","); hop = lambda q: (min(p[0] for p in q), min(p[1] for p in q), max(p[0] for p in q), max(p[1] for p in q))
    moc = lambda b: "Dính nền | Chưa khai | Chưa khai" if b is None else (lambda q: f"({so((q[0] + q[2]) / 2)}, {so((q[1] + q[3]) / 2)}) | {so(q[2] - q[0])} x {so(q[3] - q[1])} | {so(b['h'])}")(hop(b["foot"]))
    r = ["# Chân đế mới, nhóm Cinder (ART-58)", "", "`ti_le_cinder.py` sinh ra từ `khai-bao-D.json`. Tâm là (x, z) trên map trạm, dài theo x, rộng theo z, đơn vị u. Cao là chiều cao khối dùng để xếp thứ tự vẽ, không phải chiều cao trên màn.", "", "| Mã hình | Vật | Tâm cũ | Chân cũ | Cao cũ | Tâm mới | Chân mới | Cao mới | Hệ số | Ghi chú |", "|---|---|---|---|---|---|---|---|---|---|"]
    he = {**pk.MON5, **pk.MON1, **pk.MON3, **pk.MON6, **pk.MON7}
    for n, b in moi.items():
        t = n.split("_", 1)[1]
        if t in TEN: r.append(f"| `{n}` | {TEN[t][0]} | {moc(cu.get(n))} | {moc(b)} | {so(he[t]['f']) if t in he else '1'} | {TEN[t][1]} |")
    r += ["", "## Buồng ngủ đông", "", "| Mã hình | Dài x rộng cũ | Dài x rộng mới | Hệ số |", "|---|---|---|---|"] + [f"| `{t}` | 1,6 x 0,8 | 1,4 x 0,7 | 0,875 |" for t in ("POD-INGRID", "POD-LINH", "POD-tat")] + ["", "Tâm bốn buồng trên map không đổi.", ""]
    (C / "chan-de-moi-cinder.md").write_text("\n".join(r), "utf8")


def chung():
    """Một tờ gồm mọi phòng và buồng ngủ đông, giữ 83 px mỗi u."""
    cot = [[Image.open(C / f"to-kiem-ti-le-{t}.png") for t in q] for q in (("C7", "C1", "C6"), ("C3", "C2", "C5", "buong"))]; t = Image.new("RGB", (sum(max(i.width for i in q) for q in cot), max(sum(i.height for i in q) for q in cot)), "#121236"); x = 0
    for q in cot:
        y = 0
        for i in q: t.paste(i, (x, y)); y += i.height
        x += max(i.width for i in q)
    t.save(C / "to-kiem-ti-le-cinder.png", optimize=True)


if __name__ == "__main__":
    for t in sys.argv[1:] or [*SOI, "buong", "bang", "chung"]: {"buong": buong, "bang": bang_chan, "chung": chung}.get(t, lambda: to(t))()
