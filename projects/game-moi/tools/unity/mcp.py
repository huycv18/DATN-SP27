"""Gọi MCP của Unity Editor đang mở. Chỉ Tech Lead dùng.

  python mcp.py list
  python mcp.py <tool> "<json>"
"""
import sys,json,urllib.request
U='http://127.0.0.1:8080/mcp'; sid=None
def post(o):
    global sid
    h={'Content-Type':'application/json','Accept':'application/json, text/event-stream'}
    if sid: h['mcp-session-id']=sid
    r=urllib.request.urlopen(urllib.request.Request(U,json.dumps(o).encode(),h),timeout=110)
    sid=r.headers.get('mcp-session-id') or sid
    t=r.read().decode()
    for l in t.splitlines():
        if l.startswith('data:'):
            d=json.loads(l[5:])
            if d.get('id')==o.get('id'): return d
    return json.loads(t) if t.strip().startswith('{') else None
post({'jsonrpc':'2.0','id':1,'method':'initialize','params':{'protocolVersion':'2025-03-26','capabilities':{},'clientInfo':{'name':'cli','version':'1'}}})
post({'jsonrpc':'2.0','method':'notifications/initialized'})
if sys.argv[1]=='list': print([t['name'] for t in post({'jsonrpc':'2.0','id':2,'method':'tools/list'})['result']['tools']])
else:
    d=post({'jsonrpc':'2.0','id':2,'method':'tools/call','params':{'name':sys.argv[1],'arguments':json.loads(sys.argv[2]) if len(sys.argv)>2 else {}}})
    print('\n'.join(c.get('text','') for c in d.get('result',{}).get('content',[])) or json.dumps(d))
