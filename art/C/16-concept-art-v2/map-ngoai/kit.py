"""Tách gen/*.png thành cụm nền trong ở kit/, ép hộp bao khớp khối gốc trong khung/, ghi điểm neo và độ lệch trước khi ép.
python -X utf8 kit.py """
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import binary_dilation, label
D = Path(__file__).resolve().parent
sys.path.insert(0, str(D.parent / "driftlife/trang-thai"))
from dung import tach, cat
MOC = json.loads((D / "khung/moc.json").read_text("utf8"))
# cụm: (ảnh gen, ô cắt, mã điểm neo). Lượt được chọn nằm ở CHON
CHON = {"ember-san": "v1", "ember-vat": "v1", "ember-cua": "v1", "cinder-cua": "v2", "cinder-than": "v1", "den": "v1", "ran-a": "v2", "ran-b": "v2", "da": "v2", "hazard": "v2"}
CUM = {"ember-san": ("ember-san", (0, 0, 1672, 941), "san"), "ember-cua-khi": ("ember-cua", (0, 0, 1672, 941), "cua"),
       "ember-coc-neo-v1": ("ember-vat", (600, 0, 1040, 470), "V1"), "ember-coc-neo-v2": ("ember-vat", (600, 470, 1040, 941), "V2"),
       "ember-da-v3": ("ember-vat", (1040, 0, 1672, 470), "V3"), "ember-da-v4": ("ember-vat", (1040, 470, 1672, 941), "V4"),
       "cinder-than": ("cinder-than", (0, 0, 1090, 941), "goc"), "cinder-v4-cua": ("cinder-cua", (0, 0, 1672, 941), "cua"),
       "cinder-v5": ("cinder-than", (1090, 660, 1345, 941), "V5"), "cinder-v6": ("cinder-than", (1345, 600, 1672, 941), "V6"),
       "corridor-phao": ("den", (0, 0, 640, 941), "phao"), "cinder-den-sang": ("den", (640, 0, 1130, 480), "vach-sang"),
       "cinder-den-tat": ("den", (1130, 0, 1672, 480), "vach-tat"), "cinder-den-hieu": ("den", (640, 480, 1672, 941), "hieu"),
       "ran-a": ("ran-a", (0, 0, 1672, 941), "goc"), "ran-b": ("ran-b", (0, 0, 1672, 941), "goc"),
       "da-a": ("da", (0, 0, 563, 941), "da-a"), "da-b": ("da", (563, 0, 1109, 941), "da-b"), "da-c": ("da", (1109, 0, 1672, 941), "da-c"),
       "cap": ("hazard", (0, 0, 760, 941), "cap"), "ong": ("hazard", (760, 0, 1672, 941), "ong")}

def vo(ra):
    """Mặt vỏ nối được: bỏ viền, san phẳng độ sáng để ô này sang ô kia không lộ vạch. Miệng ống theo +y là bản lật ngang của +x."""
    from scipy.ndimage import gaussian_filter
    im = Image.open(D / "gen/vo-v1-1.png").convert("RGB").resize((1672, 941), Image.LANCZOS)
    for k, (x0, y0, x1, y1) in ((k, v) for k, v in MOC["vo"].items() if k != "U"):
        a = np.asarray(im.crop((x0 + 5, y0 + 5, x1 - 5, y1 - 5))).astype(float); n = np.stack([gaussian_filter(a[..., i], 60 if "tren" in k else (25, 60), mode="nearest") for i in range(3)], 2)
        a = np.clip(a / n * a.mean((0, 1)), 0, 255)
        if "ben" in k: a[-60:, -50:] = a[-60:, :50] = a[-60:, 180:230]      # che nhúm gạch chéo ở góc, nó lộ khi nối ô
        for _ in range(2):      # hai mép đối nhau hòa vào nhau trong 16 px, làm cho cả hai chiều
            w = (.5 * np.linspace(1, 0, 16))[:, None, None]; t, d = a[:16].copy(), a[-16:][::-1].copy(); a[:16] = (1 - w) * t + w * d; a[-16:] = ((1 - w) * d + w * t)[::-1]; a = a.transpose(1, 0, 2)
        Image.fromarray(a.astype("uint8")).save(D / f"kit/vo-{k}.png")
    o = Image.open(D / "kit/ong.png"); o.transpose(0).save(D / "kit/ong-y.png"); ra["ong-y"] = {**ra["ong"], "neo": [o.width - ra["ong"]["neo"][0], ra["ong"]["neo"][1]]}
    # H01 dùng lại hình của phiên Cinder (chỉ đọc), mảnh bên phải, bề ngang 2 u, neo ở tâm
    o = cat(tach(D.parent / "cinder-trong/gen/c2-manh-troi-a-1.png", khe=60), (836, 0, 1671, 941)); o.save(D / "kit/manh-troi.png"); ra["manh-troi"] = {"U": o.width / 2, "neo": [o.width // 2, o.height // 2], "lech_u": 0}
    # ran-b về đúng tông của ran-a để tường nối không loang
    a, b = (np.asarray(Image.open(D / f"kit/{k}.png")).astype(float) for k in ("ran-a", "ran-b")); A, B = a[a[..., 3] > 250][:, :3], b[b[..., 3] > 250][:, :3]
    b[..., :3] = np.clip((b[..., :3] - B.mean(0)) * A.std(0) / B.std(0) + A.mean(0), 0, 255)
    for k, q in (("ran-a", a), ("ran-b", b)): q[..., 0] = np.minimum(q[..., 0], q[..., 2] * .96); Image.fromarray(q.astype("uint8")).save(D / f"kit/{k}.png")      # bỏ mảng ám cam

def hop_khung(ten, o):
    a = np.asarray(Image.open(D / f"khung/{ten}.png").convert("RGB")).astype(int)
    m = np.abs(a - (120, 200, 120)).max(2) > 40; m = m[o[1]:o[3], o[0]:o[2]]
    y, x = np.where(m); return x.min() + o[0], y.min() + o[1], x.max() + o[0] + 1, y.max() + o[1] + 1

if __name__ == "__main__":
    (D / "kit").mkdir(exist_ok=True); p = D / "kit/kit.json"; ra = json.loads(p.read_text("utf8")) if p.exists() else {}
    anh = {}
    for k, (g, o, neo) in CUM.items():
        if g not in anh:
            anh[g] = tach(D / f"gen/{g}-{CHON[g]}-1.png", khe=60).resize((1672, 941), Image.LANCZOS)
            if g == "den":      # AI thêm bóng đổ xuống nền: giữ phần nằm trong khối gốc nới 5 px
                q = np.asarray(Image.open(D / "khung/den.png").convert("RGB")).astype(int); q = binary_dilation(np.abs(q - (120, 200, 120)).max(2) > 40, iterations=5)
                anh[g].putalpha(Image.fromarray((np.asarray(anh[g].getchannel("A")) * q).astype("uint8")))
        U = MOC[g]["U"]; h = hop_khung(g, o); q = anh[g].crop(o); im = cat(anh[g], o)
        al = np.asarray(q.getchannel("A"))
        l, _ = label(al > 0); d = np.bincount(l.ravel()); d[0] = 0; y, x = np.where(l == d.argmax())
        b = (x.min() + o[0], y.min() + o[1], x.max() + o[0] + 1, y.max() + o[1] + 1)
        lech = max(abs(i - j) for i, j in zip(b, h)) / U
        im = im.resize((h[2] - h[0], h[3] - h[1]), Image.LANCZOS); im.save(D / f"kit/{k}.png")
        nx, ny = MOC[g][neo]; ra[k] = {"U": U, "neo": [int(nx - h[0]), int(ny - h[1])], "lech_u": round(lech, 2)}
        print(k, im.size, "lệch mép trước khi ép", ra[k]["lech_u"], "u")
    vo(ra); p.write_text(json.dumps(ra, indent=1), "utf8")
