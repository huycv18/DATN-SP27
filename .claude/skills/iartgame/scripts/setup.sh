#!/usr/bin/env bash
# iartgame: dựng phòng Art (Art Leader + 8 vai subagent) vào một thư mục.
#
# Pha 1, chép khung:  bash setup.sh [--dry-run] <thư-mục-đích>
# Pha 2, cấu hình:    bash setup.sh [--dry-run] <thư-mục-đích> "<Tên phòng>" "<Tên PO>"
# Ví dụ:  bash "$(git rev-parse --show-toplevel)"/.claude/skills/iartgame/scripts/setup.sh "$PWD"
#         bash "$(git rev-parse --show-toplevel)"/.claude/skills/iartgame/scripts/setup.sh "$PWD" "iArtGame" "Lan"
#
# - Chép ../assets/template vào thư mục đích, KHÔNG ghi đè file đã có (in danh sách bỏ qua).
# - Quy ước tên: "dot-x" -> ".x"; đuôi ".tmpl" bị bỏ.
# - Pha 1 giữ nguyên {{...}}. Pha 2 thay {{STUDIO_NAME}} {{PO_NAME}} {{DATE}} tại chỗ,
#   chỉ trong các file của bộ khung còn chỗ giữ chỗ (file đã cấu hình xong không bị đụng).
# - git init nếu chưa là repo. Không commit, không push, không cài gì. Chạy lại an toàn.
set -euo pipefail

usage() {
  echo "Dùng: bash setup.sh [--dry-run] <thư-mục-đích> [\"<Tên phòng>\" \"<Tên PO>\"]" >&2
  exit 2
}

dry=0
args=()
for a in "$@"; do
  case "$a" in
    --dry-run | -n) dry=1 ;;
    -h | --help) usage ;;
    *) args+=("$a") ;;
  esac
done
n="${#args[@]}"
[ "$n" -eq 1 ] || [ "$n" -eq 3 ] || usage
target="${args[0]}"
[ -n "$target" ] || usage
configure=0
if [ "$n" -eq 3 ]; then
  configure=1
  studio="${args[1]}"
  po="${args[2]}"
  for v in "$studio" "$po"; do
    [ -n "$v" ] || usage
    case "$v" in *$'\n'*) echo "Tham số không được có xuống dòng" >&2; exit 2 ;; esac
  done
fi

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
template="$(cd "$here/../assets/template" && pwd)"
[ -f "$template/CLAUDE.md.tmpl" ] || { echo "Không thấy bộ khung ở $template" >&2; exit 1; }

if [ "$dry" -eq 0 ]; then
  mkdir -p "$target"
  target="$(cd "$target" && pwd)"
elif [ -d "$target" ]; then
  target="$(cd "$target" && pwd)"
fi

map_path() {
  local rel="$1" out="" part
  local IFS='/'
  read -ra parts <<<"$rel"
  for part in "${parts[@]}"; do
    case "$part" in dot-*) part=".${part#dot-}" ;; esac
    out="${out:+$out/}$part"
  done
  printf '%s' "${out%.tmpl}"
}

all=()
created=()
skipped=()
while IFS= read -r rel; do
  rel="${rel#./}"
  dest="$(map_path "$rel")"
  all+=("$dest")
  if [ -e "$target/$dest" ]; then
    skipped+=("$dest")
    continue
  fi
  created+=("$dest")
  [ "$dry" -eq 1 ] && continue
  mkdir -p "$(dirname "$target/$dest")"
  cp "$template/$rel" "$target/$dest"
done < <(cd "$template" && find . -type f | LC_ALL=C sort)

[ "$dry" -eq 1 ] && echo "DRY RUN (không ghi gì) vào $target" || echo "Dựng phòng Art vào $target"
echo "TẠO MỚI: ${#created[@]} file"
for f in "${created[@]}"; do echo "  + $f"; done
echo "BỎ QUA (đã có, không ghi đè): ${#skipped[@]} file"
for f in "${skipped[@]}"; do echo "  = $f"; done

[ "$dry" -eq 1 ] && exit 0

if [ -e "$target/.git" ]; then
  echo "Git: repo đã có"
elif git -C "$target" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Git: CHÚ Ý, thư mục nằm trong repo khác ($(git -C "$target" rev-parse --show-toplevel)). Không git init."
else
  git init -q "$target"
  echo "Git: đã git init"
fi

if [ "$configure" -eq 1 ]; then
  esc() { printf '%s' "$1" | sed -e 's/[\\&|]/\\&/g'; }
  sed_args=(
    -e "s|{{STUDIO_NAME}}|$(esc "$studio")|g"
    -e "s|{{PO_NAME}}|$(esc "$po")|g"
    -e "s|{{DATE}}|$(date +%Y-%m-%d)|g"
  )
  done_n=0
  for dest in "${all[@]}"; do
    f="$target/$dest"
    grep -q '{{[A-Z_]*}}' "$f" 2>/dev/null || continue
    sed "${sed_args[@]}" "$f" >"$f.iartgame-tmp" && mv "$f.iartgame-tmp" "$f"
    done_n=$((done_n + 1))
  done
  echo "CẤU HÌNH: phòng \"$studio\", PO $po; đã thay chỗ giữ chỗ trong $done_n file"
fi

left=""
for dest in "${all[@]}"; do
  grep -q '{{[A-Z_]*}}' "$target/$dest" 2>/dev/null && left="$left  $dest"$'\n'
done
if [ -n "$left" ]; then
  [ "$configure" -eq 1 ] && echo "CHÚ Ý: còn chỗ giữ chỗ chưa thay trong:" || echo "CHƯA CẤU HÌNH: chạy pha 2 (tên phòng, tên PO) để thay chỗ giữ chỗ trong:"
  printf '%s' "$left"
fi
[ -x "$target/tools/.venv/Scripts/python" ] || [ -x "$target/tools/.venv/bin/python" ] || echo "CHƯA CÓ VENV: cổng kiểm asset cần tools/.venv có Pillow và numpy (xem tools/README.md)."
