"""Rà hình trong game còn vẽ Cradle dáng dài hoặc dây neo (GD-207, GD-212). python -B -X utf8 ra_hinh.py -> to-ra-hinh.png"""
import json, pathlib, textwrap
from PIL import Image, ImageDraw, ImageFont
D = pathlib.Path(__file__).resolve().parent; A = D.parents[2] / "projects/game-moi/greybox-web/anh"; P = A.parent / "phong/montserrat.woff"; HOP = (430, 270)
def F(c, d=500): f = ImageFont.truetype(str(P), c); f.set_variation_by_axes([d]); return f
T = {}
def di(o):
    for k, v in o.items() if isinstance(o, dict) else ():
        if isinstance(v, dict) and "file" in v: T[k] = v
        else: di(v)
di(json.loads((A / "bang-anh.json").read_text("utf8")))
def nen(i, c=(58, 50, 88)): i = i.convert("RGBA"); b = Image.new("RGBA", i.size, (*c, 255)); b.alpha_composite(i); return b.convert("RGB")
def phong(n, hop):
    R = [(v, Image.open(A / v["file"]).convert("RGBA")) for v in T.values() if v.get("room") == n and v["lop"] != "sang"]; a = lambda v: [round(q) for q in v["anchor"]]; x0, y0 = (min(-a(v)[k] for v, _ in R) for k in (0, 1)); b = Image.new("RGBA", (max(-a(v)[0] + i.width for v, i in R) - x0, max(-a(v)[1] + i.height for v, i in R) - y0))
    for lop in ("ngoai", "san", "L1", "L0"): [b.alpha_composite(i, (-a(v)[0] - x0, -a(v)[1] - y0)) for v, i in reversed(R) if v["lop"] == lop]
    return nen(b.crop(hop))
def hang(*n):
    L = [nen(Image.open(A / f)) for f in n]; h = max(i.height for i in L); o = Image.new("RGB", (sum(i.width for i in L) + 24 * (len(L) - 1), h), (58, 50, 88)); x = 0
    for i in L: o.paste(i, (x, (h - i.height) // 2)); x += i.width + 24
    return o
V = [("1. Khoang neo KH04, hỏng và đã sửa", "Trống tời quấn cáp cam giữa phòng. Người chơi sửa nó đầu tiên.", "Vẽ lại: thay tời bằng cụm bình nén và van chia khí của các vòi hãm xoay. Hỏng thì xì khí, đồng hồ đỏ. Sửa xong đèn xanh. Vỏ phòng giữ.", "VẼ LẠI", lambda: hang_phong()),
 ("2. Cảnh sửa neo xong (neo-canh)", "Tay móc bắn cáp, móc ngoạm mảnh vỏ, tàu Tikko cập vào.", "Vẽ lại: các vòi quanh thân phụt đều, trạm hết xoay, rồi Tikko cập vào. Bỏ móc và cáp, giữ tàu Tikko.", "VẼ LẠI", lambda: nen(Image.open(A / "ui/tranh/neo-canh.webp"))),
 ("3. Tranh trạm nhìn từ trên (hỏng, đã sửa)", "Có tời ở KH04, dùng ở màn trạm và bảng trạm.", "Đổi riêng món trong ô KH04 theo mục 1, ở cả bốn tranh.", "SỬA Ô", lambda: nen(Image.open(A / "ui/tranh/tram-da-sua.webp")).crop((640, 560, 1290, 1000))),
 ("4. Tời, cáp và cọc neo trên bến", "Cụm tời và cáp, hai cọc neo ở mép bến Ember.", "Vẽ lại: tời thành cụm vòi phụt khí lớn. Hai cọc thành trụ dẫn tàu cập, chỗ đứng giữ nguyên.", "VẼ LẠI", lambda: hang("canh/BEN-EMBER/cd5eb6603f50.webp", "canh/BEN-EMBER/8baeb9e14d59.webp", "canh/BEN-EMBER/f9c2f6130306.webp")),
 ("5. Ảnh mở màn: buồng ngủ đông", "Ngoài cửa sổ là xác Cradle dài, mũi nhọn.", "Vẽ lại lớp xa: đĩa vỡ làm nhiều mảng cong, vành khoang trống.", "VẼ LẠI", lambda: nen(Image.open(A / "splash/ngu-dong-xa.webp")).crop((300, 60, 1800, 940))),
 ("6. Ảnh mở màn: trạm Ember ở xa (hai tranh)", "Ember sáng kem trắng giữa nền tối.", "Hạ tông theo màu thân Cradle, chỉ sáng ở mặt có đèn rọi.", "ĐỔI MÀU", lambda: hang_cat()),
 ("7. Bản đồ lớn", "Một cạnh dầm thẳng rất dài ở góc trên phải, mảng giữa hình chữ nhật.", "Đường đi và chỗ đặt giữ. Vẽ đè nét cong của vành đĩa ở phần nền ngoài vùng bay, dầm thẳng thành cung.", "SỬA NHẸ", lambda: nen(Image.open(A / "ui/tranh/map-khong-chu.webp"))),
 ("8. Nền xa quanh bến và tuyến Keel", "Mái và mạn Cradle: tấm vỏ, ống, tòa nhà thấp.", "Giữ. Đây là mặt trên của đĩa nhìn gần, không lộ dáng dài.", "GIỮ", lambda: nen(Image.open(A / "canh/mon/xa-cradle-eb653cbc2d37.webp")))]
def hang_phong(): a, b = (phong(n, (1340, 600, 2040, 1300)) for n in ("KH04-hong", "KH04-da-sua")); o = Image.new("RGB", (1420, 700)); o.paste(a, (0, 0)); o.paste(b, (720, 0)); return o
def hang_cat(): a = nen(Image.open(A / "splash/xac-tau-giua.webp")).crop((1000, 360, 1340, 520)); b = nen(Image.open(A / "splash/nhin-tren-giua.webp")).crop((830, 330, 1170, 580)); o = Image.new("RGB", (700, 250), (58, 50, 88)); o.paste(a, (0, 45)); o.paste(b, (355, 0)); return o
MAU = {"VẼ LẠI": "#B3261E", "SỬA Ô": "#C24A2C", "ĐỔI MÀU": "#C24A2C", "SỬA NHẸ": "#8A6A1C", "GIỮ": "#176B58"}
if __name__ == "__main__":
    o = Image.new("RGB", (1940, 80 + 4 * 356), "#ECEAF0"); d = ImageDraw.Draw(o); d.text((20, 18), "Hình trong game cần đổi khi tàu mẹ thành đĩa bay và bỏ neo", "#1D2045", F(36, 700))
    for k, (ten, la, dx, loai, f) in enumerate(V):
        x, y = 20 + k % 2 * 960, 80 + k // 2 * 356; i = f(); r = min(HOP[0] / i.width, HOP[1] / i.height); i = i.resize((round(i.width * r), round(i.height * r)), Image.LANCZOS); b = Image.new("RGB", HOP, (58, 50, 88)); b.paste(i, ((HOP[0] - i.width) // 2, (HOP[1] - i.height) // 2)); o.paste(b, (x, y + 36)); d.text((x, y), ten, "#1D2045", F(24, 700)); d.text((x + 930, y + 40), loai, MAU[loai], F(22, 700), anchor="ra"); t = y + 76
        for q in textwrap.wrap("Đang vẽ: " + la, 40): d.text((x + 446, t), q, "#4A4D70", F(20)); t += 27
        t += 6
        for q in textwrap.wrap("Đề xuất: " + dx, 40): d.text((x + 446, t), q, "#1D2045", F(20, 600)); t += 27
    o.save(D / "to-ra-hinh.png")
