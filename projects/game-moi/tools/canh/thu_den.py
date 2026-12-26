"""Thu hình ánh đèn xuống nửa cỡ và cắt mép trong suốt (GD-135, ART-81). Mã vẽ của game không đổi, chỉ đổi file, anchor, pxPerU.

Hai chỗ gọi chung hàm thu():
  xuat.mjs --den-nua-co             gửi việc qua stdin: python -X utf8 thu_den.py viec
  python -X utf8 thu_den.py thu <thư mục ra> [mã cảnh ...]    chạy trên hình đang có trong greybox-web/anh/, chỉ đọc anh/
  python -X utf8 thu_den.py kiem    tự kiểm

Trung bình từng ô 2 x 2 theo màu đã nhân độ đục: không viền tối ở mép, và hai ô ghép cạnh nhau ra đúng như thu cả tấm."""
import hashlib
import io
import json
import math
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ANH = Path(__file__).resolve().parents[2] / 'greybox-web/anh'
NGUONG = 2        # độ đục, bằng tools/do-nang-hinh.py: cao hơn thì cụt phần loang ở rìa
LECH, TOI_DA = 12, .005  # quá 0,5% điểm lệch hơn 12 mức thì giữ cỡ cũ
O_LON, TU = 1024, 4e6    # khớp chiaO trong xuat.mjs: hình từ 4 triệu điểm thì cắt ô 1024


def khung_net(al):
    """[x0, y0, x1, y1] phần có hình, None là trống."""
    m = al > NGUONG
    x, y = np.flatnonzero(m.any(0)), np.flatnonzero(m.any(1))
    return (int(x[0]), int(y[0]), int(x[-1]) + 1, int(y[-1]) + 1) if len(x) else None


def nhan(im):
    """Ảnh thành màu đã nhân độ đục, độ đục ở kênh cuối, 0 tới 255."""
    a = np.asarray(im.convert('RGBA')).astype(np.float32)
    a[..., :3] *= a[..., 3:] / 255
    return a


def bo_nhan(p):
    al = p[..., 3:]
    rgb = np.where(al > 0, p[..., :3] * 255 / np.maximum(al, 1e-3), 0)
    ra = np.dstack([rgb, al]).round().clip(0, 255).astype(np.uint8)
    ra[ra[..., 3] == 0] = 0
    return Image.fromarray(ra, 'RGBA')


def nua(p):
    """Thu một nửa. Cạnh phải chẵn, để điểm i mới phủ đúng hai điểm 2i và 2i+1."""
    h, w, k = p.shape
    return p.reshape(h // 2, 2, w // 2, 2, k).mean((1, 3))


def phong(p):
    """Phóng gấp đôi như canvas: nội suy hai chiều, mép lấy điểm ngoài cùng."""
    def truc(v, t):
        n = v.shape[t]
        i = (np.arange(n * 2) + .5) / 2 - .5
        a = np.floor(i).astype(int)
        f = (i - a).astype(np.float32).reshape([-1 if j == t else 1 for j in range(3)])
        return np.take(v, a.clip(0, n - 1), t) * (1 - f) + np.take(v, (a + 1).clip(0, n - 1), t) * f
    return truc(truc(p, 0), 1)


def do_lech(p, h):
    """Lệch trên nền đen, tính theo độ sáng như do-nang-hinh.py. Tỉ lệ điểm lệch quá LECH, bốn mẫu số:
    phanHinh trên khung cắt mép (dùng để quyết), caKho trên cả khổ, diemSang chỉ trên điểm có sáng, kenh như phanHinh nhưng theo kênh màu lệch nhất."""
    d = np.abs(p[..., :3] - phong(h)[..., :3])
    sang = d @ np.array([.299, .587, .114], np.float32)
    k = khung_net(p[..., 3])
    if not k:
        return dict(phanHinh=0., caKho=0., diemSang=0., kenh=0., lonNhat=0., soSang=0)
    net, co = (slice(k[1], k[3]), slice(k[0], k[2])), p[..., 3] > NGUONG
    return dict(phanHinh=float((sang[net] > LECH).mean()), caKho=float((sang > LECH).mean()), kenh=float((d.max(2)[net] > LECH).mean()), lonNhat=float(sang.max()),
                diemSang=float((sang[co] > LECH).mean()), soSang=int(co.sum()))


def thu(nhom, px=108):
    """nhom: các khung hình của MỘT món, [(ảnh RGBA liền, (neo x, neo y))]. Trả (px mới, [[(ảnh, neo), ...] theo từng khung], số đo).
    Cả món cùng nửa cỡ hoặc cùng giữ cỡ. Nửa cỡ thì mọi khung cùng khổ, cùng neo, nên không nhảy khi đổi khung."""
    gx, gy = max(n[0] for _, n in nhom), max(n[1] for _, n in nhom)   # góc trái trên chung, tính ngược từ điểm (0; 0) của map
    le = [(gx - n[0], gy - n[1]) for _, n in nhom]
    for d in le:
        assert all(abs(v - round(v)) < .02 for v in d), f'các khung lệch nhau lẻ điểm ảnh {le}'
    le = [(round(x), round(y)) for x, y in le]
    w = max(x + im.width for (im, _), (x, _) in zip(nhom, le))
    h = max(y + im.height for (im, _), (_, y) in zip(nhom, le))
    W, H = w + w % 2, h + h % 2
    to, do = [], []
    for (im, _), (x, y) in zip(nhom, le):
        p = np.zeros((H, W, 4), np.float32)
        p[y:y + im.height, x:x + im.width] = nhan(im)
        n = nua(p)
        do.append(do_lech(p, n))
        to.append(n)
    so = {k: max(d[k] for d in do) for k in do[0]}
    if so['phanHinh'] > TOI_DA:
        ra = []
        for im, n in nhom:
            k = khung_net(np.asarray(im.convert('RGBA'))[..., 3])
            ra.append([m for m in chia(im, n, k, im.width * im.height >= TU, O_LON)] if k else [])
        return px, ra, dict(so, nua=False)
    hinh = [bo_nhan(n) for n in to]
    ks = [k for k in (khung_net(np.asarray(i)[..., 3]) for i in hinh) if k]
    if not ks:
        return px / 2, [[] for _ in hinh], dict(so, nua=True)
    k = (min(a[0] for a in ks), min(a[1] for a in ks), max(a[2] for a in ks), max(a[3] for a in ks))
    return px / 2, [chia(i, (gx / 2, gy / 2), k, w * h >= TU, O_LON // 2) for i in hinh], dict(so, nua=True)


def chia(im, neo, k, cat_o, o):
    """Cắt theo khung k. Hình to thì cắt ô, lưới tính từ góc hình gốc, ô không chồng nhau, mỗi ô cắt mép riêng theo số điểm nguyên."""
    if not cat_o:
        return [(im.crop(k), (neo[0] - k[0], neo[1] - k[1]))]
    ra = []
    for y in range(0, im.height, o):
        for x in range(0, im.width, o):
            m = im.crop((x, y, min(x + o, im.width), min(y + o, im.height)))
            q = khung_net(np.asarray(m.convert('RGBA'))[..., 3])
            if q:
                ra.append((m.crop(q), (neo[0] - x - q[0], neo[1] - y - q[1])))
    return ra


def ghi(im, thu_muc):
    b = io.BytesIO()
    im.save(b, 'WEBP', quality=82, method=4)
    ten = hashlib.sha256(b.getvalue()).hexdigest()[:12] + '.webp'
    if not (thu_muc / ten).exists():
        (thu_muc / ten).write_bytes(b.getvalue())
    return ten


tron = lambda v: math.floor(v * 1000 + .5) / 1000


def viec():
    """stdin: {"ra": thư mục, "nhom": [[{"duong", "neo", "khoa"}, ...], ...], "px"}. stdout: {khoa: {"px", "manh": [{"file", "anchor"}], "nua"}}."""
    v = json.load(sys.stdin)
    ra = {}
    for n in v['nhom']:
        px, hinh, so = thu([(Image.open(o['duong']), o['neo']) for o in n], v['px'])
        for o, manh in zip(n, hinh):
            ra[o['khoa']] = dict(px=px, nua=so['nua'], manh=[dict(file=ghi(i, Path(v['ra'])), anchor=[tron(a) for a in neo]) for i, neo in manh])
    json.dump(ra, sys.stdout)


def nhom_tu_bang(images, ma=()):
    """Hình đèn trong bảng thành từng món: [(khoá đầu, [(ảnh liền, neo, các khoá)])]. Các ô của một hình được ghép lại."""
    mon = {}
    for k, e in images.items():
        if e.get('lop') == 'sang' and 'quay' not in e and (not ma or e['room'] in ma):
            mon.setdefault((e['room'], e['mon']), []).append((k, e))
    for ds in mon.values():
        khung = {}
        for k, e in ds:
            khung.setdefault(tuple(e.get('nhip') or ()), []).append((k, e))   # cùng khung hình mà nhiều file là các ô
        ra = []
        for o in khung.values():
            gx, gy = max(e['anchor'][0] for _, e in o), max(e['anchor'][1] for _, e in o)
            anh = [(Image.open(ANH / e['file']).convert('RGBA'), round(gx - e['anchor'][0]), round(gy - e['anchor'][1])) for _, e in o]
            to = anh[0][0] if len(anh) == 1 else Image.new('RGBA', (max(x + i.width for i, x, _ in anh), max(y + i.height for i, _, y in anh)))
            if len(anh) > 1:
                for i, x, y in anh:
                    to.paste(i, (x, y))
            ra.append((to, (gx, gy), [k for k, _ in o]))
        yield ds[0][0], ra


def thu_tat_ca(ra, ma):
    """Bản thử: hình vào <ra>/<mã cảnh>/, bảng khai mới vào <ra>/<mã cảnh>.json, số đo vào <ra>/<mã cảnh>-do.json. Xong cảnh nào ghi cảnh đó, chạy lại thì bỏ qua cảnh đã xong."""
    ra = Path(ra).resolve()
    assert ANH not in ra.parents and ra != ANH, 'không ghi vào greybox-web/anh/'
    images = json.loads((ANH / 'bang-anh.json').read_text('utf8'))['images']
    for c in ma or sorted({e['room'] for e in images.values() if e.get('lop') == 'sang'}):
        if (ra / f'{c}-do.json').exists():
            continue
        (ra / c).mkdir(parents=True, exist_ok=True)
        moi, do = {}, []
        for khoa, ds in nhom_tu_bang(images, [c]):
            px, hinh, so = thu([(i, n) for i, n, _ in ds])
            cu = [images[k] for _, _, ks in ds for k in ks]
            sau = 0
            for (_, _, ks), manh in zip(ds, hinh):
                goc = {k: v for k, v in images[ks[0]].items() if k not in ('file', 'pxPerU', 'anchor', 'px')}
                dau = ks[0].split('|')
                for j, (i, neo) in enumerate(manh):
                    sau += i.width * i.height * 4
                    moi['|'.join([*dau[:2], dau[2] + (f'.{j}' if j else ''), *dau[3:]])] = dict(goc, file=f'canh/{c}/{ghi(i, ra / c)}', pxPerU=px, anchor=[tron(v) for v in neo], px=[i.width, i.height])
            do.append(dict(khoa=khoa, khung=len(ds), truoc=sum(e['px'][0] * e['px'][1] * 4 for e in cu), sau=sau, **so))
        (ra / f'{c}.json').write_text(json.dumps(dict(images=moi), ensure_ascii=False, indent=1), 'utf8')
        (ra / f'{c}-do.json').write_text(json.dumps(do, ensure_ascii=False, indent=1), 'utf8')
        print(f"{c}: {len(do)} món, {sum(d['truoc'] for d in do) / 1e6:.1f} MB còn {sum(d['sau'] for d in do) / 1e6:.1f} MB, giữ cỡ {sum(not d['nua'] for d in do)}", flush=True)


def ve(manh, px, W, H):
    """Cộng các mảnh lên khổ W x H ở cỡ 108 px mỗi u, gốc map ở (0; 0) của khổ dời theo neo. Chỉ để tự kiểm, k = 108 / px là 1 hoặc 2."""
    ra = np.zeros((H, W, 4), np.float32)
    k = round(108 / px)
    for im, neo in manh:
        p = nhan(im)
        p = phong(p) if k == 2 else p
        x, y = round(-neo[0] * k), round(-neo[1] * k)
        ra[y:y + p.shape[0], x:x + p.shape[1]] += p[:H - y, :W - x]
    return ra


def kiem():
    y, x = np.mgrid[0:1500, 0:3001].astype(np.float32)
    den = lambda cx, cy, r: np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / r ** 2)
    # 1. hình to, vệt sáng vắt qua ranh ô: phóng lại khớp, không có vạch ở ranh ô, mép ngoài lệch dưới nửa điểm
    al = np.clip(den(1024, 1024, 300) * 230 + den(2500, 300, 160) * 180, 0, 255)
    im = Image.fromarray(np.dstack([np.full_like(al, 255), np.full_like(al, 170), np.full_like(al, 80), al]).astype(np.uint8), 'RGBA')
    px, (manh,), so = thu([(im, (0., 0.))])
    assert px == 54 and so['nua'] and len(manh) > 3, 'phải nửa cỡ và cắt ô'
    a, b = nhan(im), ve(manh, px, 3002, 1500)[:, :3001]
    lech = np.abs(a - b)[..., :3].max(2)
    ranh = np.zeros_like(lech, bool)
    ranh[1022:1026], ranh[:, 1022:1026], ranh[:, 2046:2050] = True, True, True
    assert lech.max() <= 3.5 and lech[ranh].max() <= lech[~ranh].max() + 1, f'vạch ở ranh ô: {lech[ranh].max()} so với {lech[~ranh].max()}'
    k = khung_net(np.asarray(im)[..., 3])
    mx = [min(-n[0] * 2 for _, n in manh), min(-n[1] * 2 for _, n in manh), max(-n[0] * 2 + i.width * 2 for i, n in manh), max(-n[1] * 2 + i.height * 2 for i, n in manh)]
    assert all(abs(u - v) <= 3 for u, v in zip(k, mx)), f'khung {k} thành {mx}'   # nới tối đa một điểm mới và phần loang dưới ngưỡng
    # 2. tâm vệt sáng không dời, neo và khổ lẻ
    for w0, neo in ((401, (1555.23, -96.5)), (400, (-33.77, 12.)), (287, (0.23, 0.))):
        yy, xx = np.mgrid[0:300, 0:w0].astype(np.float32)
        al = 200 * np.exp(-((xx - w0 / 2) ** 2 + (yy - 151) ** 2) / 60 ** 2)
        im = Image.fromarray(np.dstack([np.full_like(al, 255)] * 3 + [al]).astype(np.uint8), 'RGBA')
        px, (manh,), so = thu([(im, neo)])
        assert so['nua']
        (i, n), = manh
        g = np.asarray(im)[..., 3].astype(float)
        m = np.asarray(i)[..., 3].astype(float)
        tam = lambda v, t: (v.sum(1 - t) * (np.arange(v.shape[t]) + .5)).sum() / v.sum()
        for t in (0, 1):
            truoc = tam(g, 1 - t) - neo[t]
            sau = (tam(m, 1 - t) - n[t]) * 2
            assert abs(truoc - sau) < .5, f'tâm dời {truoc - sau}'
    # 3. nét sắc thì giữ cỡ và không đổi điểm nào, chỉ cắt mép
    v = np.zeros((120, 160, 4), np.uint8)
    v[30:90:2, 40:120] = (255, 255, 255, 255)
    im = Image.fromarray(v, 'RGBA')
    px, (manh,), so = thu([(im, (10., 20.))])
    assert px == 108 and not so['nua'] and manh[0][1] == (-30., -10.) and (np.asarray(manh[0][0]) == v[30:89, 40:120]).all()
    # 4. các khung của một món: cùng khổ, cùng neo
    mem = lambda cx: Image.fromarray(np.dstack([np.full((90, 131), 255, np.uint8)] * 3 + [(220 * np.exp(-((np.arange(131) - cx) ** 2)[None] / 500 - ((np.arange(90) - 45) ** 2)[:, None] / 300)).astype(np.uint8)]), 'RGBA')
    px, ds, so = thu([(mem(40), (100.23, 50.)), (mem(90), (93.23, 61.))])
    assert so['nua'] and ds[0][0][0].size == ds[1][0][0].size and ds[0][0][1] == ds[1][0][1]
    # 5. mép không viền tối: màu ở chỗ trong suốt là đen vẫn không ngấm vào
    v = np.zeros((40, 40, 4), np.uint8)
    v[11:31, 11:31] = (250, 200, 90, 120)
    i = bo_nhan(nua(nhan(Image.fromarray(v, 'RGBA'))))
    c = np.asarray(i)
    assert (np.abs(c[c[..., 3] > 0][:, :3].astype(int) - (250, 200, 90)) <= 2).all(), 'mép bị tối'
    print('ĐẠT thu_den')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf8')
    lenh = sys.argv[1] if len(sys.argv) > 1 else ''
    if lenh == 'viec':
        viec()
    elif lenh == 'thu':
        thu_tat_ca(sys.argv[2], sys.argv[3:])
    elif lenh == 'kiem':
        kiem()
    else:
        raise SystemExit(__doc__)
