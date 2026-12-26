"""So bản xuất thử của một cảnh với bản đang có trong greybox-web/anh/canh/ (GD-135). Chỉ đọc anh/.
python -X utf8 doi_chieu.py <thư mục bản mới> [mã cảnh ...]      thiếu món, sai thứ tự, đổi trường hay lệch chỗ thì in LỖI, mã thoát 1
python -X utf8 doi_chieu.py <thư mục bản mới> --giu-co          ghi den-giu-co.json: hình đèn còn cỡ cũ, theo cảnh và tên món"""
import json
import sys
from collections import Counter
from pathlib import Path
import numpy as np
from PIL import Image
from thu_den import khung_net, nhan, phong

D = Path(__file__).resolve().parent
CU = D.parents[1] / 'greybox-web/anh/canh'
DOI = ('file', 'pxPerU', 'anchor', 'px')   # chỉ bốn trường này được khác


def nhom(bang):
    """Các mục theo thứ tự vẽ, ô của cùng một hình gộp làm một: [((mon, lớp, tên, nhịp), [khai báo])]."""
    ra = []
    (ds,) = bang['use'].values() if bang['use'] else ([*bang['images']],)
    for k in ds:
        e = bang['images'][k]
        khoa = (e.get('mon'), e['lop'], k.split('|')[-1], tuple(e.get('nhip') or ()))
        if ra and ra[-1][0] == khoa:
            ra[-1][1].append(e)
        else:
            ra.append((khoa, [e]))
    return ra


def lech_diem(moi, cu, thu, goc):
    """Dán từng mảnh mới lên các mảnh cũ ở cùng chỗ trên map. Trả (lệch trung bình trên phần có hình, lệch nhỏ nhất khi cố ý dời 1 px).
    Hình được nén lại nên luôn lệch vài mức. Sai chỗ thì dời đi 1 px lại khớp hơn đứng yên."""
    tong, so = np.zeros(5), 0
    for e in moi:
        k = 2 if e['pxPerU'] * 2 == cu[0]['pxPerU'] else 1
        p = nhan(Image.open(thu / e['file'].removeprefix('canh/')))[..., :3]
        p = phong(p) if k == 2 else p
        x0, y0 = round(-e['anchor'][0] * k), round(-e['anchor'][1] * k)
        for c in cu:
            cx, cy = round(-c['anchor'][0]), round(-c['anchor'][1])
            with Image.open(goc / c['file'].removeprefix('canh/')) as i:
                x1, y1, x2, y2 = max(x0, cx) + 1, max(y0, cy) + 1, min(x0 + p.shape[1], cx + i.width) - 1, min(y0 + p.shape[0], cy + i.height) - 1
                if x1 >= x2 or y1 >= y2:
                    continue
                q = nhan(i.crop((x1 - cx, y1 - cy, x2 - cx, y2 - cy)))
            co = q[..., 3] > 2
            for j, (dx, dy) in enumerate(((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1))):
                tong[j] += np.abs(p[y1 - y0 + dy:y2 - y0 + dy, x1 - x0 + dx:x2 - x0 + dx] - q[..., :3]).max(2)[co].sum()
            so += int(co.sum())
    tb = tong / max(so, 1)
    return float(tb[0]), float(tb[1:].min())


def mep_thua(bang, thu):
    """Hình còn hàng, cột gần trong suốt ở mép: [(khóa, cỡ, khung có hình)]. Các khung của một món đèn dùng chung một khổ nên bỏ qua, hình quay cũng vậy."""
    chay = {(e['lop'], e.get('mon')) for e in bang['images'].values() if e.get('nhip')}
    ra = []
    for k, e in bang['images'].items():
        if e['lop'] not in ('san', 'L1', 'ngoai', 'sang') or 'quay' in e or 'canh/mon/' in e['file'] or (e['lop'] == 'sang' and (e['lop'], e.get('mon')) in chay):
            continue
        al = np.asarray(Image.open(thu / e['file'].removeprefix('canh/')).convert('RGBA'))[..., 3]
        q = khung_net(al)
        if q and q != (0, 0, al.shape[1], al.shape[0]):
            ra.append((k, al.shape[::-1], q))
    return ra


def so(ma, moi):
    a, b = (json.loads((g / f'{ma}.json').read_text('utf8')) for g in (CU, moi))
    A, B = nhom(a), nhom(b)
    loi = [f'{k}: còn mép trong suốt, cỡ {c}, có hình ở {q}' for k, c, q in mep_thua(b, moi)]
    if [*a['use']] != [*b['use']]:
        loi.append(f"khóa dùng {[*a['use']]} thành {[*b['use']]}")
    if [k for k, _ in A] != [k for k, _ in B]:
        ca, cb = Counter(k for k, _ in A), Counter(k for k, _ in B)
        loi.append(f'thiếu {[*(ca - cb)][:5]}, thừa {[*(cb - ca)][:5]}' if ca != cb else 'sai thứ tự vẽ')
    mb = [0, 0]
    xau = []
    for (k, u), (k2, v) in zip(A, B):
        if k != k2:
            break
        truong = lambda e: {t: w for t, w in e.items() if t not in DOI}
        if any(truong(e) != truong(u[0]) for e in v):
            loi.append(f'{k[2]}: trường đổi {truong(u[0])} thành {truong(v[0])}')
        for i, (ds, g) in enumerate(((u, CU), (v, moi))):
            mb[i] += sum(w * h * 4 for w, h in (Image.open(g / e['file'].removeprefix('canh/')).size for e in ds)) / 1e6
        if 'canh/mon/' not in u[0]['file']:
            # đủ số thì so từng cặp: một món có thể gồm bóng và thân chồng nhau. Khác số là do ô, ô không chồng nhau nên so cả cụm
            tb, doi = max((lech_diem([n], [c], moi, CU) for n, c in zip(v, u)), key=lambda t: t[0]) if len(u) == len(v) else lech_diem(v, u, moi, CU)
            if tb > doi or tb > 12:
                loi.append(f'{k[1]} "{k[2]}" lệch {tb:.2f}, dời 1 px thì {doi:.2f}: sai chỗ')
            xau.append((tb, doi, k[1], k[2]))
    xau.sort(reverse=True)
    print(f"{ma}: {len(A)} hình cũ, {len(B)} hình mới, {mb[0]:.1f} MB còn {mb[1]:.1f} MB, {'ĐẠT' if not loi else 'LỖI'}" + (f'. Lệch nhiều nhất: {xau[0][2]} "{xau[0][3]}" {xau[0][0]:.1f}, dời 1 px {xau[0][1]:.1f}' if xau else ''), flush=True)
    for l in loi:
        print('  LỖI', l)
    return not loi


def giu_co(moi):
    ra = {}
    for f in sorted(moi.glob('*.json')):
        ds = {k.split('|')[-1] for k, e in json.loads(f.read_text('utf8'))['images'].items() if e['lop'] == 'sang' and e['pxPerU'] > 54}
        if ds:
            ra[f.stem] = sorted(ds)
    (D / 'den-giu-co.json').write_text(json.dumps(ra, ensure_ascii=False, indent=1) + '\n', 'utf8')
    print(sum(map(len, ra.values())), 'món giữ cỡ ở', len(ra), 'cảnh')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf8')
    moi = Path(sys.argv[1]).resolve()
    if '--giu-co' in sys.argv:
        giu_co(moi)
    else:
        sys.exit(0 if all([so(m, moi) for m in sys.argv[2:] or sorted(f.stem for f in moi.glob('*.json'))]) else 1)
