"""To hai nguoi v6: Viet v3, Niamh 7A, 7B."""
s = open("ghep_chon_v7.py", encoding="utf-8").read()
s = s.replace('"gen/niamh-ngoai-v7{c}.png"', '"gen/niamh-ngoai-v7{c}-2.png"').replace('f"gen/niamh-ngoai-v7{c}.png"', 'f"gen/niamh-ngoai-v7{c}-2.png"')
s = s.replace('"Niamh bản A"', '"A"').replace('"Niamh bản B"', '"B"').replace('(t, "a")', '(t, "a")').replace("chon-niamh-ngoai-v7.png", "do-ngoai-hai-nguoi-v6.png")
exec(s)
