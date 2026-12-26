"""Danh sách hình sàn, vách, vật to hơn cỡ vẽ lớn nhất trên màn (ART-81 việc 4). Chỉ đọc bảng hình.
python -X utf8 art/C/27-hinh-den/qua_co.py -> qua-co.tsv và số gộp theo phòng"""
import collections
import json
from pathlib import Path
D = Path(__file__).resolve().parent
im = json.loads((D.parents[2] / 'projects/game-moi/greybox-web/anh/bang-anh.json').read_text('utf8'))['images']
NGOAI, PHONG, CANG, GONG = 5.7, 5.1, 6.5, 1.14 + .03   # Camera.Size, StationMovement.RoomCameraSize, PORT_SIZE, gong-suc.mjs (toiDa + day)


def co_khung(phong, lop):
    """Cỡ khung nhỏ nhất, tức gần nhất, mà hình này còn được vẽ."""
    if phong == 'KH07-giao-thuong':
        return CANG
    if phong.startswith('HUB-'):
        return PHONG if lop == 'ngoai' else NGOAI   # phần ngoài vách của Trung tâm lót dưới mọi phòng nhỏ
    if phong.startswith('KH07-'):
        return NGOAI
    return PHONG if phong.startswith('KH') else NGOAI / GONG   # ngoài trời và Cinder: phóng thêm lúc bắt con vật


tong = collections.defaultdict(lambda: [0, 0, 0, 0])
dong = []
xem = set()
for k, e in im.items():
    if e.get('type') != 'room' or e.get('lop') not in ('san', 'L1', 'ngoai') or e['file'] in xem:
        continue
    xem.add(e['file'])
    c = co_khung(e['room'], e['lop'])
    ve = 540 / c / e['pxPerU'] * 1   # px màn cho 1 px hình: 1080 px chia 2 lần cỡ khung là px mỗi u
    mb = e['px'][0] * e['px'][1] * 4 / 1e6
    con = mb * min(1, ve) ** 2
    t = tong[e['room'], e['lop']]
    t[0] += 1
    t[1] += mb
    t[2] += con
    t[3] = ve
    if ve < .95:
        dong.append((mb - con, e['room'], e['lop'], k.split('|')[-1], e['file'], *e['px'], round(e['px'][0] * ve), round(e['px'][1] * ve), f'{ve:.3f}', f'{mb:.2f}', f'{con:.2f}'))
dong.sort(reverse=True)
(D / 'qua-co.tsv').write_text('\n'.join('\t'.join(map(str, d)) for d in [('phong', 'lop', 'mon', 'file', 'rong', 'cao', 'rong_can', 'cao_can', 'ti_le', 'MB_nay', 'MB_neu_xuat_lai')] + [d[1:] for d in dong]) + '\n', 'utf8')
print('phòng lớp file tỉ lệ vẽ MB nay MB nếu xuất lại')
for (p, l), (n, a, b, v) in sorted(tong.items()):
    print(f'{p:18} {l:6} {n:3} {v:.3f} {a:7.1f} {b:7.1f}', '' if v >= .95 else 'QUÁ CỠ')
print('cộng', len(dong), 'file quá cỡ, bớt được', round(sum(d[0] for d in dong), 1), 'MB trên', round(sum(t[1] for t in tong.values()), 1))
