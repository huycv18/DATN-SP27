"""Rút gọn phông biến thiên TrueType cho bản web: chỉ giữ chữ tiếng Việt, số, dấu câu. Chỉ dùng thư viện chuẩn.
python -X utf8 tools/rut-phong.py <goc.ttf> <ra.woff>
Số thứ tự glyph giữ nguyên, nét của glyph không dùng thì bỏ trống. Chữ số trỏ thẳng sang bộ số cùng bề ngang (.tf).
shortcut: bỏ GPOS nên mất kerning, cần kerning thì phải rút bằng fontTools."""
import struct, sys, zlib

VN = 'ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ'
GIU = {*range(0x20, 0x7F), *range(0xA0, 0x100), *map(ord, VN + VN.upper()), *range(0x2010, 0x2027), 0x2030, 0x2039, 0x203A, 0x20AB, 0x20AC, 0x2122, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212, 0x2248, 0x2264, 0x2265}
BO = {'GPOS', 'GSUB', 'GDEF'}


def rut(b):
    n, = struct.unpack('>H', b[4:6])
    T = {}
    for i in range(n):
        t, _, o, l = struct.unpack('>4sLLL', b[12 + 16 * i:28 + 16 * i])
        T[t.decode()] = b[o:o + l]
    so, = struct.unpack('>H', T['maxp'][4:6])
    dai = struct.unpack('>h', T['head'][50:52])[0]
    loca = struct.unpack(f'>{so + 1}L', T['loca']) if dai else [v * 2 for v in struct.unpack(f'>{so + 1}H', T['loca'])]

    # Bảng chữ -> glyph, lấy từ bảng con kiểu 4.
    c, chu = T['cmap'], {}
    for i in range(struct.unpack('>H', c[2:4])[0]):
        q, = struct.unpack('>L', c[8 + 8 * i:12 + 8 * i])
        if struct.unpack('>H', c[q:q + 2])[0] != 4: continue
        k = struct.unpack('>H', c[q + 6:q + 8])[0] // 2
        doc = lambda o, f: struct.unpack(f'>{k}{f}', c[o:o + 2 * k])
        cuoi, dau, lech, xa = doc(q + 14, 'H'), doc(q + 16 + 2 * k, 'H'), doc(q + 16 + 4 * k, 'h'), doc(q + 16 + 6 * k, 'H')
        for j in range(k):
            for m in range(dau[j], min(cuoi[j], 0xFFFE) + 1):
                if xa[j]:
                    o = q + 16 + 6 * k + 2 * j + xa[j] + 2 * (m - dau[j])
                    g, = struct.unpack('>H', c[o:o + 2])
                    g = (g + lech[j]) & 0xFFFF if g else 0
                else: g = (m + lech[j]) & 0xFFFF
                if g: chu[m] = g
    # Tên glyph, để tìm số cùng bề ngang.
    p = T['post']
    chi = struct.unpack(f'>{so}H', p[34:34 + 2 * so])
    ten, q = [], 34 + 2 * so
    while q < len(p): ten.append(p[q + 1:q + 1 + p[q]].decode()); q += 1 + p[q]
    theo = {ten[v - 258]: g for g, v in enumerate(chi) if v >= 258}
    chu = {m: g for m, g in chu.items() if m in GIU}
    for i, s in enumerate('zero one two three four five six seven eight nine'.split()): chu[0x30 + i] = theo[s + '.tf']
    thieu = [chr(ord(k)) for k in VN + VN.upper() if ord(k) not in chu]
    if thieu: raise SystemExit(f'Phông thiếu chữ: {thieu}')

    glyf = T['glyf']
    giu, cho = {0}, list(chu.values())
    while cho:  # chữ ghép (có dấu) kéo theo các phần của nó
        g = cho.pop()
        if g in giu: continue
        giu.add(g)
        d = glyf[loca[g]:loca[g + 1]]
        if len(d) < 10 or struct.unpack('>h', d[:2])[0] >= 0: continue
        o, co = 10, 0x20
        while co & 0x20:
            co, con = struct.unpack('>HH', d[o:o + 4]); cho.append(con)
            o += 4 + (4 if co & 1 else 2) + (2 if co & 8 else 4 if co & 0x40 else 8 if co & 0x80 else 0)
    ra, vt = b'', [0]
    for g in range(so):
        if g in giu:
            ra += glyf[loca[g]:loca[g + 1]]; ra += b'\0' * (-len(ra) % 4)
        vt.append(len(ra))
    T['glyf'], T['loca'] = ra, struct.pack(f'>{so + 1}L', *vt)
    T['head'] = T['head'][:8] + b'\0' * 4 + T['head'][12:50] + struct.pack('>h', 1) + T['head'][52:]

    v = T['gvar']
    truc, chung, o_chung, sg, co, o_du = struct.unpack('>HHLHHL', v[4:20])
    of = struct.unpack(f'>{sg + 1}L', v[20:20 + 4 * (sg + 1)]) if co & 1 else [x * 2 for x in struct.unpack(f'>{sg + 1}H', v[20:20 + 2 * (sg + 1)])]
    du, vt = b'', [0]
    for g in range(sg):
        if g in giu:
            du += v[o_du + of[g]:o_du + of[g + 1]]; du += b'\0' * (-len(du) % 4)
        vt.append(len(du))
    bo = v[o_chung:o_chung + 2 * truc * chung]
    dau = 20 + 4 * (sg + 1)
    T['gvar'] = v[:4] + struct.pack('>HHLHHL', truc, chung, dau, sg, 1, dau + len(bo)) + struct.pack(f'>{sg + 1}L', *vt) + bo + du

    T['post'] = struct.pack('>L', 0x30000) + p[4:32]
    doan = []
    for m in sorted(chu):
        if doan and m == doan[-1][1] + 1 and chu[m] - m == doan[-1][2]: doan[-1][1] = m
        else: doan.append([m, m, chu[m] - m])
    doan.append([0xFFFF, 0xFFFF, 1])
    k = len(doan); mu = 1
    while mu * 2 <= k: mu *= 2
    f4 = struct.pack('>HHHH', 2 * k, 2 * mu, mu.bit_length() - 1, 2 * (k - mu)) + b''.join(struct.pack('>H', d[1]) for d in doan) + b'\0\0' \
        + b''.join(struct.pack('>H', d[0]) for d in doan) + b''.join(struct.pack('>H', d[2] & 0xFFFF) for d in doan) + b'\0\0' * k
    T['cmap'] = struct.pack('>HHHHL', 0, 1, 3, 1, 12) + struct.pack('>HHH', 4, len(f4) + 6, 0) + f4
    return {t: d for t, d in T.items() if t not in BO}, len(giu)


def woff(b, T):
    tong = lambda d: sum(struct.unpack(f'>{(len(d) + 3) // 4}L', d + b'\0' * (-len(d) % 4))) & 0xFFFFFFFF
    n = len(T); bang, than, q, sfnt = b'', b'', 44 + 20 * n, 12 + 16 * n
    for t in sorted(T):
        d = T[t]; z = zlib.compress(d, 9); z = z if len(z) < len(d) else d
        bang += struct.pack('>4sLLLL', t.encode(), q + len(than), len(z), len(d), tong(d))
        than += z + b'\0' * (-len(z) % 4); sfnt += len(d) + (-len(d) % 4)
    return struct.pack('>4s4sLHHLHHLLLLL', b'wOFF', b[:4], q + len(than), n, 0, sfnt, 1, 0, 0, 0, 0, 0, 0) + bang + than


if __name__ == '__main__':
    b = open(sys.argv[1], 'rb').read()
    T, so = rut(b)
    ra = woff(b, T)
    open(sys.argv[2], 'wb').write(ra)
    print(f'{so} glyph, {len(ra) / 1000:.0f} KB')
