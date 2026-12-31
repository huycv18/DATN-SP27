# mat-khoa.py <bản commit> <bản dựng lại>: khóa hình có trong bản commit mà bước dựng lại làm rơi
import json,sys; a,b=[json.load(open(f,encoding='utf8')) for f in sys.argv[1:3]]
m=[f'{n}:{k}' for n in ('images','icons','pictures','giaoDien') for k in a.get(n,{}) if k not in b.get(n,{})]
print('RƠI KHÓA HÌNH:',m) if m else print('khóa hình đủ'); sys.exit(bool(m))
