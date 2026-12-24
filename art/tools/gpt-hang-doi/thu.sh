#!/usr/bin/env bash
# Tự kiểm hàng đợi bằng máy vẽ giả: không quá 4 lượt cùng lúc giữa hai loạt, hết tín dụng thì dừng, không để sót chỗ giữ.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; T="$(mktemp -d)"; export GPT_SLOT="$T/s" GPT_CHO=0.1 GPT_IMG="$T/gia.sh" DEM="$T/dem"
cat >"$T/gia.sh" <<'G'
d=""; while getopts "o:i:e:" o; do [ "$o" = o ] && d="$OPTARG"; done; shift $((OPTIND-1))
ls -d "$GPT_SLOT"/cho-* | wc -l >>"$DEM"; sleep 0.4
grep -q HET "$1" && { echo "Your workspace is out of credits" >"${d%.*}.log"; exit 1; }
echo anh >"$d"
G
echo ve >"$T/p.txt"; echo HET >"$T/h.txt"; echo m >"$T/m.png"
for l in a b; do for i in 1 2 3 4 5; do printf '%s\t%s\t%s,%s\n' "$T/ra/$l$i.png" "$T/p.txt" "$T/m.png" "$T/m.png"; done >"$T/$l.tsv"; done
bash "$here/chay.sh" "$T/a.tsv" >/dev/null & bash "$here/chay.sh" "$T/b.tsv" >/dev/null; wait
[ "$(ls "$T/ra" | grep -c png)" = 10 ]; [ "$(sort -n "$DEM" | tail -1)" -le 4 ]; [ -z "$(ls -d "$T"/s/cho-* 2>/dev/null)" ]
bash "$here/chay.sh" "$T/a.tsv" | grep -c "BỎ QUA" | grep -qx 5
printf '%s\t%s\t%s\n' "$T/ra/h.png" "$T/h.txt" "$T/m.png" >"$T/h.tsv"; bash "$here/chay.sh" "$T/h.tsv" >/dev/null || true
[ -f "$T/s/het-luot" ]; printf '%s\t%s\t%s\n' "$T/ra/z.png" "$T/p.txt" "$T/m.png" >"$T/z.tsv"; { bash "$here/chay.sh" "$T/z.tsv" || true; } | grep -q "DỪNG"
echo ĐẠT
