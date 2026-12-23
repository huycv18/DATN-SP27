#!/usr/bin/env bash
# In đường dẫn codex.exe (dạng Git Bash). codex không có trong PATH và đường dẫn đổi theo bản app,
# nên tìm theo thứ tự: gói Appx OpenAI.Codex -> CODEX_CLI_PATH trong ~/.codex/config.toml -> tiến trình codex đang chạy.
#
# Dùng:  C="$(bash find-codex.sh)"          chỉ in đường dẫn
#        bash find-codex.sh --check          kiểm đủ: bản, đăng nhập, image_generation, proxy
set -uo pipefail

ps() { powershell -NoProfile -Command "$1" 2>/dev/null | tr -d '\r'; }

find_codex() {
  local p
  p="$(ps '$p = Get-AppxPackage -Name OpenAI.Codex | Sort-Object Version -Descending | Select-Object -First 1; if ($p) { Join-Path $p.InstallLocation "app\resources\codex.exe" }')"
  [ -n "$p" ] && [ -f "$(cygpath -u "$p")" ] && { cygpath -u "$p"; return 0; }
  p="$(grep -m1 'CODEX_CLI_PATH' ~/.codex/config.toml 2>/dev/null | sed -E 's/.*=[[:space:]]*"?([^"]+)"?.*/\1/')"
  [ -n "$p" ] && [ -f "$(cygpath -u "$p")" ] && { cygpath -u "$p"; return 0; }
  p="$(ps '(Get-Process codex -ErrorAction SilentlyContinue | Select-Object -First 1).Path')"
  [ -n "$p" ] && [ -f "$(cygpath -u "$p")" ] && { cygpath -u "$p"; return 0; }
  return 1
}

C="$(find_codex)" || { echo "Không tìm thấy codex.exe. Cài app Codex (Microsoft Store, gói OpenAI.Codex) rồi đăng nhập ChatGPT." >&2; exit 1; }

if [ "${1:-}" != "--check" ]; then
  echo "$C"
  exit 0
fi

echo "codex:   $C"
echo "bản:     $("$C" --version 2>&1 | tail -1)"
echo "login:   $("$C" login status 2>&1 | tail -1)"
echo "ảnh:     $("$C" features list 2>&1 | grep -i image_generation || echo 'không thấy image_generation')"
url="$(grep -m1 -E '^(openai_base_url|base_url)[[:space:]]*=' ~/.codex/config.toml 2>/dev/null | sed -E 's/.*"([^"]+)".*/\1/')"
if [[ "$url" =~ ^http://(127\.0\.0\.1|localhost):([0-9]+) ]]; then
  port="${BASH_REMATCH[2]}"
  if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then
    echo "proxy:   $url đang nghe"
  else
    echo "proxy:   CHÚ Ý $url KHÔNG nghe; codex exec sẽ lỗi. Bật lại proxy (Headroom: ~/.headroom/deploy/codex-local/run-headroom.cmd) hoặc báo người dùng."
    exit 3
  fi
else
  echo "proxy:   không dùng proxy local"
fi
