"""Nghiệm thu "đổi màu nút chính thì mọi màn đổi theo", và so nút với hình web. Chỉ làm trên bản sao trong TAM."""
from soat import *; from trang0 import ve; from so_khop import lech, web
M = json.loads((TAM / "ma.json").read_text("utf8")); v = TAM / "v2-t4.figcraft"; TR = {2: "2. Ngoài không gian", 3: "3. Trạm", 4: "4. Cảng"}
def sua(ra, *ds): f = TAM / "sua.json"; f.write_text(json.dumps([dict(command=c, params=p) for c, p in ds]), "utf8"); r = subprocess.run([str(CLI), "--no-system-fonts", "run", "--in", str(v), "--out", str(ra), str(f)], capture_output=True, text=True, encoding="utf8", timeout=300); assert not r.returncode, r.stdout[:500]
sua(TAM / "doi.figcraft", ("variable.set", dict(variable="Nút chính", value="#2E9E86"))); cam = lambda p: int((np.abs(np.asarray(Image.open(p).convert("RGB")).astype(int) - (242, 107, 29)).max(2) < 14).sum())
CO = ("UI-31 Cargo, có", "UI-35", "UI-36", "UI-39", "UI-11 Cửa khí, đủ", "UI-13 Xưởng, đủ", "UI-16 Nâng cấp, đủ", "UI-15 Shop, đủ", "UI-17 Sửa khoang, đủ", "UI-18 Động cơ, đủ", "UI-44 Ngủ, buổi", "UI-14 Chuẩn bị bán, đã", "UI-43")      # màn có nút chính đang bật
for n, trang in TR.items():
    for t, i in json.loads((TAM / f"man{n}.json").read_text("utf8")).items():
        if t.startswith(CO): ve(TAM / "doi.figcraft", TAM / "doi.png", str(i), trang); a, b = cam(TAM / ("man/" + t.replace(" ", "-").replace(",", "") + ".png")), cam(TAM / "doi.png"); print(t, "px cam trước", a, "sau", b); assert a - b > 2000, t
for ten, k in (("Nút chính", "nut-chinh"), ("Nút phụ", "nut-phu")):
    for tt, s in (("Thường", "thuong"), ("Trỏ", "tro"), ("Bấm", "bam")):
        sua(TAM / "nut.figcraft", ("command.batch", dict(commands=[dict(command="instance.create", params=dict(component=M[ten], x=0, y=-900), **{"as": "q"}), dict(command="instance.setProperties", params=dict(ids=[{"$ref": "q"}], properties={"Trạng thái": tt, "Chữ": " "})), dict(command="node.set", params=dict(ids=[{"$ref": "q"}], name="thu-nut", width=220, height=60))]))); ve(TAM / "nut.figcraft", TAM / "nut.png", "thu-nut", "0. Nền tảng"); a, b = Image.open(TAM / "nut.png").convert("RGBA"), web(f"{k}-{s}"); print(ten, tt, a.size, b.size, "lệch TB %.2f, %.2f%% px quá 8" % lech(a, b) if a.size == b.size else "khác cỡ")
