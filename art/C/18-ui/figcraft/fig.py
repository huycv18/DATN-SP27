"""ART-65: khối dựng file FigCraft bằng dòng lệnh không cửa sổ. Dùng: import từ các script trang.
Khung chín mảnh = một nền vector gắn biến màu + tám mảnh ảnh giữ nét mực, đường may, hạt giấy. Đổi biến thì nền đổi, chi tiết đứng yên."""
import json, subprocess, sys, tempfile
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parents[1]))
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
D = Path(__file__).resolve().parent; GOC = D.parents[3]; UI = GOC / "projects/game-moi/greybox-web/anh/ui"
CLI = Path.home() / "AppData/Local/Programs/ArtCraft/FigCraft/figcraft-cli.exe"; TAM = Path(tempfile.gettempdir()) / "fig-art65"; TAM.mkdir(exist_ok=True)
BANG = {}
for p in (*sorted(UI.glob("khai-bao-ui*.json")), UI / "dau/khai-bao-dau.json"): BANG |= json.loads(p.read_text("utf8"))["images"]
hinh = lambda ten: Image.open(UI.parent / BANG[ten]["file"]).convert("RGBA")
rgb = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)

class Kich:
    """Danh sách lệnh, chạy một lần. Lệnh sau trỏ tới lệnh trước bằng {"$ref": tên}."""
    def __init__(s): s.b, s.n = [], 0
    def __call__(s, lenh, ten=None, **p): s.n += 1; ten = ten or f"b{s.n}"; s.b.append(dict(command=lenh, params=p, **{"as": ten})); return {"$ref": ten}
    def chay(s, ra, vao=None):
        f = TAM / "kich.json"; f.write_text(json.dumps([dict(command="command.batch", params=dict(label="ART-65", commands=s.b))], ensure_ascii=False), "utf8")
        r = subprocess.run([str(CLI), "--no-system-fonts", "run", *(["--in", str(vao)] if vao else []), "--out", str(ra), str(f)], capture_output=True, text=True, encoding="utf8"); s.ra = r.stdout
        if r.returncode: sys.exit(r.stdout[:1500] + r.stderr[-1500:])
        return {b["as"]: q["id"] for b, q in zip(s.b, json.loads(r.stdout.splitlines()[0])["result"]) if isinstance(q, dict) and "id" in q}

def tach(ten, mau, lun=0):
    """Bỏ màu nền khỏi hình web, giữ phần còn lại thành lớp đắp: nền mau + lớp đắp = hình gốc. lun: nền vẽ thấp xuống mấy px (nút bấm)."""
    im = np.asarray(hinh(ten)).astype(float); h, w = im.shape[:2]; o = BANG[ten]["outset"]; C, A, F = im[..., :3], im[..., 3], rgb(mau); r = BO_GOC[ten.split("-")[0]]; S = 8
    m = Image.new("L", (w * S, h * S)); ImageDraw.Draw(m).rounded_rectangle((o * S, (o + lun) * S, (w - o) * S - 1, (h - o + lun) * S - 1), r * S, fill=255); trong = np.asarray(m.resize((w, h), Image.BOX)) == 255
    d = C - F; a = np.where(d > 0, d / np.maximum(255 - F, 1), -d / np.maximum(F, 1)).max(2).clip(0, 1); a = np.ceil(a * 255) / 255; mau_ = np.where(a[..., None] > 0, F + d / np.maximum(a, 1e-9)[..., None], F).clip(0, 255)
    trang = d.mean(2) > 0; dich = np.where(trang[..., None], 255 - F, -F); hat = np.abs(d).max(2) <= 14; ah = ((d * dich).sum(2) / (dich ** 2).sum(2)).clip(0, 1); a = np.where(hat, np.round(ah * 255) / 255, a); mau_ = np.where(hat[..., None], np.where(trang[..., None], 255, 0), mau_)      # hạt giấy: đắp trắng hoặc đen, không mang màu nền cũ
    trong &= A == 255; return Image.fromarray(np.dstack([np.where(trong[..., None], mau_, C), np.where(trong, a * 255, A)]).round().astype("uint8"))
BO_GOC = {"nut": 9, "khung": 13}; ANH = UI.parent

def manh(ten, im):
    """Cắt chín mảnh ra file, trả {(cột, hàng): đường dẫn}."""
    t, p, d, l = BANG[ten]["slice"]; w, h = im.size; x, y = (0, l, w - p, w), (0, t, h - d, h); ra = {}
    for i in range(3):
        for j in range(3):
            if x[i + 1] > x[i] and y[j + 1] > y[j]: f = TAM / f"{ten}-{i}{j}.png"; a = np.asarray(im.crop((x[i], y[j], x[i + 1], y[j + 1]))); 0 if i != 1 or j == 1 else (a := np.concatenate([a, a[-1:], a[-1:] * 0])); 0 if j != 1 or i == 1 else (a := np.concatenate([a, a[:, -1:], a[:, -1:] * 0], 1)); Image.fromarray(a).save(f); ra[i, j] = str(f)      # cạnh chỉ lát một chiều: thêm hai hàng đệm để mép kia không lem sang khi thu phóng
    return ra
def chin_manh(K, cha, ten, w, h, bien=None, mau=None, lop="Khung", dy=0, lun=0, hop=None, lot=True):
    """Đặt chín mảnh (và nền gắn biến nếu có bien) vào khung cha cỡ w x h, cỡ hộp nội dung. Mọi lớp bỏ qua auto layout và bám cạnh. hop: (x, y) của hộp trong cha."""
    b = BANG[ten]; im = tach(ten, mau, lun) if bien else hinh(ten); o = b["outset"]; ot, op, od, ol = o if isinstance(o, list) else [o] * 4; t, p, d, l = b["slice"]; bx, by = hop or (0, 0); by += dy
    if bien: K("node.create", type="rectangle", x=bx, y=by + lun, width=w, height=h, parent=cha, name="Nền, đổi màu ở đây", select=False, props=dict(fill={"$var": bien}, cornerRadius=BO_GOC[ten.split("-")[0]], absolute=True, constraints=dict(horizontal="leftRight", vertical="topBottom")))
    elif lot and np.asarray(im)[im.height // 2, im.width // 2, 3] == 255: m = np.asarray(im)[im.height // 2 - 6:im.height // 2 + 6, im.width // 2 - 20:im.width // 2 + 20, :3].reshape(-1, 3).mean(0); K("node.create", type="rectangle", x=bx + 3, y=by + 3, width=w - 6, height=h - 6, parent=cha, name="Lót", select=False, props=dict(fill="#%02X%02X%02X" % tuple(int(v) for v in m), cornerRadius=7, absolute=True, locked=True, constraints=dict(horizontal="leftRight", vertical="topBottom")))      # che khe hở giữa các mảnh khi thu phóng lẻ
    X, W = (-ol, l - ol, w + op - p), (l, w + ol + op - l - p, p); Y, H = (-ot, t - ot, h + od - d), (t, h + ot + od - t - d, d); cot, hang = ("trái", "giữa", "phải"), ("trên", "giữa", "dưới"); k = ("left", "leftRight", "right"), ("top", "topBottom", "bottom")
    for (i, j), f in manh(ten, im).items():
        if W[i] > 0 and H[j] > 0: K("image.place", target=K("node.create", type="rectangle", x=bx + X[i], y=by + Y[j], width=W[i], height=H[j], parent=cha, name=f"{lop} {hang[j]} {cot[i]}", select=False, props=dict(fill="none", absolute=True, locked=True, constraints=dict(horizontal=k[0][i], vertical=k[1][j]))), path=f, mode="fill" if i != 1 and j != 1 else "tile")

# ---------------------------------------------------------------- khối nhỏ dùng ở mọi trang
KIEU = {"Số chính": (56, 700, 1.15), "Tên màn": (42, 700, 1.2), "Câu nói": (32, 500, 1.35), "Tên khung": (30, 600, 1.3), "Tiêu đề khối": (26, 600, 1.25), "Chữ": (22, 500, 1.4), "Chữ vừa": (22, 600, 1.4), "Chữ đậm": (22, 700, 1.4), "Chữ nhỏ": (20, 500, 1.3), "Chữ nhỏ đậm": (20, 700, 1.3)}
def chu(K, cha, c, kieu="Chữ", mau="Chữ sáng", ten=None, x=0, y=0, w=None, can="left", ma=None, **p):
    co, dam, dong = KIEU[kieu]; q = K("node.create", ma, type="text", text=c, x=x, y=y, parent=cha, name=ten or c[:40], select=False, **(dict(width=w) if w else {}), props=dict(fontFamily="Montserrat", fontWeight=dam, fontSize=co, lineHeight=f"{round(dong * 100)}%", textAlign=can) | p); K("style.apply", ids=[q], style=kieu); K("node.set", ids=[q], fill={"$var": mau}, **{k: v for k, v in p.items() if k in ("fontWeight", "lineHeight")}); return q
def khung(K, cha, ten, x=0, y=0, w=100, h=100, ma=None, loai="frame", **p):
    q = K("node.create", ma, type=loai, x=x, y=y, width=w, height=h, name=ten, select=False, **(dict(parent=cha) if cha is not None else {}), props=dict(clip=False) | ({} if "fill" in p else dict(fill="none")) | p); return q
def hang(K, q, huong="horizontal", gap=0, pad=0, chinh="min", phu="center", **p): K("node.set", ids=[q], layout=huong, gap=gap, padding=pad, mainAlign=chinh, crossAlign=phu, **p); return q
def anh(K, cha, f, ten, x=0, y=0, w=None, h=None, che="fit", **p):
    """Một lớp ảnh. f: đường dẫn hoặc tên món trong khai báo."""
    f = Path(f) if "/" in str(f) or "\\" in str(f) else ANH / BANG[f]["file"]; W, H = Image.open(f).size; w, h = w or W, h or H; q = K("node.create", type="rectangle", x=x, y=y, width=w, height=h, parent=cha, name=ten, select=False, props=dict(fill="none") | p); K("image.place", target=q, path=str(f), mode=che); return q
def ban(K, goc, cha, x, y, w=None, h=None, ten=None, ma=None, **p):
    """Một bản sao của component goc (id). p: giá trị thuộc tính."""
    q = K("instance.create", ma, component=goc, x=x, y=y, parent=cha)
    if p: K("instance.setProperties", ids=[q], properties=p)
    d = {k: v for k, v in (("width", w), ("height", h), ("name", ten)) if v}
    if d: K("node.set", ids=[q], **d)
    return q
def o_icon(K, cha, goc, x, y, co, ten="Icon", **p):
    """Ô vuông chứa icon, icon luôn đầy ô nên đổi icon khác không đổi cỡ. Trả về (ô, icon)."""
    f = khung(K, cha, f"Ô {ten.lower()}", x, y, co, co, **p); hang(K, f, sizingH="fixed", sizingV="fixed"); i = ban(K, goc, f, 0, 0, ten=ten); K("node.set", ids=[i], sizingH="fill", sizingV="fill"); return f, i
def bo(K, ten, ds, truc="Trạng thái", props=()):
    """Gộp biến thể. ds: [(tên biến thể, component, {thuộc tính: lớp})]. props: [(tên, loại, mặc định, trường)]."""
    for t, c, _ in ds: K("node.set", ids=[c], name=f"{truc}={t}" if len(ds) > 1 else ten)
    q = K("component.combineVariants", ten, ids=[c for _, c, _ in ds]) if len(ds) > 1 else ds[0][1]
    if len(ds) > 1: K("node.set", ids=[q], name=ten)
    for p, loai, mac, truong in props:
        co = [m[p] for _, _, m in ds if p in m]; K("component.addProperty", id=q, name=p, type=loai, **({} if mac is None else dict(default=mac)), layer=co[0]); [K("component.bindProperty", layer=l, property=p, field=truong) for l in co[1:]]
    return q
