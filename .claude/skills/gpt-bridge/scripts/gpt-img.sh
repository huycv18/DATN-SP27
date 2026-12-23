#!/usr/bin/env bash
# Sinh một ảnh trong phiên GPT và cập nhật trang xem.
# Dùng: bash gpt-img.sh <thư-mục-phiên> <tên> [-i ref.png]... [-e medium] <prompt.txt>
#   Ảnh ra <phiên>/out/<tên>.png. Tên đã có thì tự thêm -v2, -v3 (không ghi đè vòng trước).
set -uo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
gen="$here/codex-img.sh"

d="${1:?thư mục phiên}"; name="${2:?tên ảnh}"; shift 2
mkdir -p "$d/out"
base="$name"; n=1
while [ -e "$d/out/$base.png" ] || [ -e "$d/out/$base.prompt.txt" ]; do n=$((n + 1)); base="$name-v$n"; done

# Ghi prompt trước để trang xem hiện "đang vẽ" (codex-img.sh sẽ ghi đè bằng bản đầy đủ)
cp "${@: -1}" "$d/out/$base.prompt.txt"
python -P "$here/gallery.py" "$d" >/dev/null
bash "$gen" -o "$d/out/$base.png" "$@"
code=$?
python -P "$here/gallery.py" "$d" >/dev/null
exit $code
