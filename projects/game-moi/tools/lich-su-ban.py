"""Dựng lịch sử từng bản web từ git: ghi chú bản tin đổi gì so với bản trước, và các commit nằm trong bản.
Chạy ở gốc repo: python -X utf8 projects/game-moi/tools/lich-su-ban.py > projects/game-moi/ban-giao/unity/lich-su-ban.md"""
import json, re, subprocess

P = 'projects/game-moi/greybox-web/artifact/ban-tin.json'
git = lambda *a: subprocess.run(['git', *a], capture_output=True, encoding='utf-8', check=False).stdout


def tin(h):
    try:
        d = json.loads(git('show', f'{h}:{P}'))
        return [x for k in d.values() if isinstance(k, list) for x in k if isinstance(x, str)]
    except ValueError:
        return []


ban = []
for l in git('log', '--reverse', '--format=%h|%ad|%s', '--date=format:%Y-%m-%d %H:%M', '--', 'projects/game-moi/greybox-web/artifact/').splitlines():
    h, luc, s = l.split('|', 2)
    m = re.search(r'[Bb]ản (\d{2,3})\b', s)  # số đứng ngay sau chữ "bản", không lấy số của GD-123 hay ART-80
    if not m: continue
    so, cuoi = int(m[1]), ban[-1][0] if ban else 0
    if so == cuoi: ban[-1][1:3] = [h, luc]  # bản cập nhật nhiều lần: lấy lần cuối
    elif so > cuoi and (not ban or so - cuoi < 10): ban.append([so, h, luc, s])
assert len(ban) > 20, 'không đọc được số bản từ git'
print('# Lịch sử các bản web\n\nDựng tự động bằng `tools/lich-su-ban.py`. Mới nhất ở trên. "Người chơi thấy" lấy từ ghi chú bản, chỉ ghi dòng mới so với bản trước.\n')
ra = []
for i, (so, h, luc, s) in enumerate(ban):
    truoc = ban[i - 1][1] if i else None
    cu = set(tin(truoc)) if truoc else set()
    moi = [t for t in tin(h) if t not in cu]
    viec = [x for x in git('log', '--format=%h %s', f'{truoc}..{h}', '--', 'projects/game-moi/greybox-web/src', 'projects/game-moi/config').splitlines()] if truoc else []
    ra.append(f'## Bản {so}, {luc} ({h})\n\n' + (('**Người chơi thấy**\n\n' + '\n'.join(f'- {t}' for t in moi) + '\n\n') if moi else '') + ((f'<details><summary>{len(viec)} thay đổi mã và số</summary>\n\n' + '\n'.join(f'- {v}' for v in viec) + '\n\n</details>\n') if viec else ''))
print('\n'.join(reversed(ra)))
