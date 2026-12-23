#!/usr/bin/env bash
# Hỏi GPT bằng chữ (góp ý ảnh, ý tưởng, review prompt) trong phiên GPT, giữ mạch hội thoại.
# Dùng: bash gpt-ask.sh <thư-mục-phiên> [-n] [-i ảnh.png]... <câu-hỏi.txt>
#   Mặc định nối tiếp mạch hỏi trước của phiên (codex exec resume). -n mở mạch mới.
#   Trả lời in ra stdout và lưu <phiên>/hoi/NN.md. Sandbox read-only: GPT chỉ đọc, không sửa file.
set -uo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
d="${1:?thư mục phiên}"; shift
fresh=0; imgs=()
while getopts "ni:" opt; do
  case "$opt" in
    n) fresh=1 ;;
    i) [ -f "$OPTARG" ] || { echo "Không thấy ảnh: $OPTARG" >&2; exit 2; }
       imgs+=(-i "$(cygpath -w "$(cd "$(dirname "$OPTARG")" && pwd)/$(basename "$OPTARG")")") ;;
    *) exit 2 ;;
  esac
done
shift $((OPTIND - 1))
q="${1:?file câu hỏi}"
C="$(bash "$here/find-codex.sh")" || exit 1

mkdir -p "$d/hoi"
nn="$(printf '%02d' $(( $(ls "$d/hoi"/*.q.txt 2>/dev/null | wc -l) + 1 )))"
cp "$q" "$d/hoi/$nn.q.txt"
python -P "$here/gallery.py" "$d" >/dev/null
sidf="$d/hoi/.thread"
sid="$( [ $fresh -eq 0 ] && cat "$sidf" 2>/dev/null )"
log="$d/hoi/$nn.log"
common=(--skip-git-repo-check -c sandbox_mode="read-only" -c model_reasoning_effort="low" -o "$(cygpath -w "$d/hoi/$nn.md")")

if [ -n "$sid" ]; then
  "$C" exec resume "$sid" "${common[@]}" "${imgs[@]}" - <"$q" >"$log" 2>&1
  code=$?
else
  "$C" exec -C "$(cygpath -w "$d")" "${common[@]}" "${imgs[@]}" - <"$q" >"$log" 2>&1
  code=$?
  grep -m1 -i 'session id' "$log" | awk '{print $NF}' | tr -d '\r' >"$sidf"
  : >"$d/hoi/.turns"
fi
echo "$nn" >>"$d/hoi/.turns"
# shortcut: mạch resume nặng dần (từng ~435K token/lượt ở mạch dài); quá 8 lượt thì nhắc mở mạch mới
turns=$(wc -l <"$d/hoi/.turns")
python -P "$here/gallery.py" "$d" >/dev/null
grep -i -m3 'spend cap\|usage limit\|rate limit\|unauthorized' "$log" && echo "CHÚ Ý: lỗi hạn mức hoặc đăng nhập, xem $log"
[ -s "$d/hoi/$nn.md" ] || { echo "Không có trả lời (exit $code), xem $log" >&2; exit 1; }
cat "$d/hoi/$nn.md"; echo
[ "$turns" -ge 8 ] && echo "(Mạch đã $turns lượt, lượt sau nên dùng -n để mở mạch mới)"
exit 0
