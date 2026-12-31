import sys, json
p, tin = sys.argv[1:]; t = open(p, encoding='utf8', newline='').read(); a = '  "them": ['; assert t.count(a) == 1
nl = '\r\n' if '\r\n' in t else '\n'
t = t.replace(a + nl, a + nl + '    ' + json.dumps(tin, ensure_ascii=False) + ',' + nl); json.loads(t); open(p, 'w', encoding='utf8', newline='').write(t)
