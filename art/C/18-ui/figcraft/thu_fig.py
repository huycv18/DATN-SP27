"""ART-65 bước thử: nút chính bốn trạng thái và khung trắng ngà. python -B -X utf8 thu_fig.py"""
from fig import *
from ve import keo      # so với cách trình duyệt kéo khung
PHA = {"Nút chính, trỏ": ("Nút chính", "#FFFFFF", .2), "Nút chính, bấm": ("Nút chính", "#000000", .045)}      # pha từ nút chính nên đổi một màu là ba trạng thái đổi theo
pha = lambda a, b, t: "#%02X%02X%02X" % tuple(np.round(rgb(a) * (1 - t) + rgb(b) * t).astype(int))
MAU = {"Nút chính": "#F26B1D", "Nút khóa": "#ABA8BE", "Khung trắng ngà": "#F3EFE6", "Khung navy": "#1B2050", "Chữ mực": "#1D2045"}
def dung(ra, mau):
    K = Kich(); K("page.rename", name="0. Nền tảng"); K("page.setBackground", color="#4A4468"); K("variable.createCollection", "mau", name="Màu", modes=["Chuẩn"])
    for t, v in mau.items(): K("variable.create", collection={"$ref": "mau"}, name=t, type="color", value=v)
    for t, (goc, den, k) in PHA.items(): K("variable.create", collection={"$ref": "mau"}, name=t, type="color", value={"mix": {"from": {"variable": goc}, "to": {"literal": den}, "t": k}})
    GOC_ = MAU | {t: pha(MAU[g], d, k) for t, (g, d, k) in PHA.items()}
    for i, (t, ten, bien) in enumerate((("khung-chinh", "Khung chính", "Khung trắng ngà"), ("khung-phu", "Khung phụ", "Khung navy"))):
        c = K("node.create", f"k{i}", type="component", x=40 + i * 380, y=40, width=340, height=340, name=ten, select=False, props=dict(fill="none", clip=False, minWidth=276, minHeight=276)); chin_manh(K, c, t, 340, 340, bien, GOC_[bien])
    nut = []
    for i, (tt, t, bien) in enumerate((("Thường", "thuong", "Nút chính"), ("Trỏ", "tro", "Nút chính, trỏ"), ("Bấm", "bam", "Nút chính, bấm"), ("Khóa", "khoa", "Nút khóa"))):
        dy = -4 if t == "tro" else 0; d = {"tro": -4, "bam": 3}.get(t, 0); h = 60
        c = K("node.create", f"n{i}", type="component", x=40 + i * 260, y=440, width=220, height=h, name=f"Trạng thái={tt}", select=False, props=dict(fill="none", clip=False)); chin_manh(K, c, f"nut-chinh-{t}", 220, h, bien, GOC_[bien], "Nút", dy, 3 if t == "bam" else 0)
        K("node.set", ids=[c], layout="horizontal", gap=12, padding=[8 + d, 24, 8 - d, 24], mainAlign="center", crossAlign="center", sizingH="fixed", sizingV="fixed", minHeight=48, minWidth=96)
        if t == "khoa": K("image.place", path=str(UI / "huy-hieu-khoa.webp"), parent=c, name="Dấu khóa", width=28, height=28)
        K("node.create", f"chu{i}", type="text", text="Tiếp tục", parent=c, name="Chữ", select=False, props=dict(fontFamily="Montserrat", fontWeight=700, fontSize=22, fill={"$var": "Chữ mực"})); nut.append(c)
    bo = K("component.combineVariants", "bo", ids=nut); K("node.set", ids=[bo], name="Nút chính"); K("component.addProperty", id=bo, name="Chữ", type="text", default="Tiếp tục", layer={"$ref": "chu0"}); [K("component.bindProperty", layer={"$ref": f"chu{i}"}, property="Chữ", field="characters") for i in (1, 2, 3)]
    # bản kéo giãn: cỡ có ô lát chẵn, cỡ lẻ, cỡ nhỏ nhất, cỡ lớn nhất
    for ten, c, w, h, x, y in (("khung-chinh@608x608", "k0", 596, 596, 40, 620), ("khung-chinh@700x400", "k0", 688, 388, 680, 620), ("khung-phu@608x608", "k1", 596, 596, 1420, 620), ("khung-chinh@1612x912", "k0", 1600, 900, 40, 1270), ("nut-chinh-thuong@432x96", "bo", 412, 76, 1100, 60), ("nut-chinh-thuong@300x76", "bo", 280, 56, 1100, 180)):
        q = K("instance.create", component={"$ref": c}, x=x, y=y); K("node.set", ids=[q], name=ten, width=w, height=h)
    return K.chay(ra)
if __name__ == "__main__":
    (TAM / "khop").mkdir(exist_ok=True); r = dung(TAM / "thu.figcraft", MAU); print(r.stdout[-300:]); dung(TAM / "thu-doi-mau.figcraft", MAU | {"Nút chính": "#2E9E86", "Khung trắng ngà": "#D9E6F2"})
    for f in ("thu", "thu-doi-mau"): x = subprocess.run([str(CLI), "--no-system-fonts", "render", str(TAM / f"{f}.figcraft"), "-o", str(TAM / f"{f}.png")], capture_output=True, text=True, encoding="utf8"); print(x.stdout[-300:], x.stderr[-400:])
    for n in ("khung-chinh@608x608", "khung-chinh@700x400", "khung-phu@608x608", "khung-chinh@1612x912"): subprocess.run([str(CLI), "--no-system-fonts", "export", str(TAM / "thu.figcraft"), "--node", n, "--out", str(TAM / f"khop/{n}.png")], check=True, capture_output=True)
    a, b = (Image.open(TAM / f"{f}.png").convert("RGB") for f in ("thu", "thu-doi-mau")); o = Image.new("RGB", (1920, 1560), "#4A4468")      # trái: màu đang dùng. phải: chỉ đổi biến Nút chính và Khung trắng ngà
    for x, im in ((0, a), (960, b)):
        o.paste(im.crop((0, 380, 540, 475)), (x + 20, 20)); o.paste(im.crop((500, 380, 1040, 475)), (x + 20, 125)); o.paste(im.crop((1060, 0, 1520, 220)), (x + 500, 20)); o.paste(im.crop((0, 0, 760, 350)), (x + 20, 250)); o.paste(im.crop((640, 580, 1390, 985)), (x + 20, 620)); o.paste(im.crop((0, 1230, 1660, 2130)).resize((900, 488), Image.LANCZOS), (x + 20, 1050))
    o.save(D / "thu-nut-khung.png")
