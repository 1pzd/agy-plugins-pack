#!/usr/bin/env sh
set -eu

REPO="${AGY_PACK_REPO:-1pzd/agy-plugins-pack}"
REF="${AGY_PACK_REF:-main}"
PRESET="${AGY_PRESET:-all}"
ONLY="${AGY_ONLY:-}"
TARGET="${AGY_TARGET:-$HOME/.gemini/config/plugins}"

TMP_DIR="$(mktemp -d)"
cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

URL="https://github.com/${REPO}/archive/refs/heads/${REF}.tar.gz"
echo "[agy-plugins-pack] Downloading bundle from ${URL}..."
curl -fsSL "$URL" -o "${TMP_DIR}/pack.tar.gz"
tar -xzf "${TMP_DIR}/pack.tar.gz" -C "$TMP_DIR"

EXTRACTED_DIR="$(find "$TMP_DIR" -mindepth 1 -maxdepth 1 -type d | head -n 1)"
if [ -z "$EXTRACTED_DIR" ]; then
  echo "[agy-plugins-pack] Failed to extract archive." >&2
  exit 1
fi

if command -v node >/dev/null 2>&1; then
  if [ -n "$ONLY" ]; then
    node "${EXTRACTED_DIR}/scripts/install.mjs" --only "$ONLY" --target "$TARGET"
  else
    node "${EXTRACTED_DIR}/scripts/install.mjs" --preset "$PRESET" --target "$TARGET"
  fi
else
  mkdir -p "$TARGET"
  if [ -n "$ONLY" ]; then
    OLD_IFS="$IFS"
    IFS=","
    for id in $ONLY; do
      id_trim="$(printf '%s' "$id" | tr -d '[:space:]')"
      [ -n "$id_trim" ] || continue
      if [ -d "${EXTRACTED_DIR}/plugins/${id_trim}" ]; then
        cp -R "${EXTRACTED_DIR}/plugins/${id_trim}" "${TARGET}/"
      fi
    done
    IFS="$OLD_IFS"
  else
    for dir in "${EXTRACTED_DIR}/plugins"/*; do
      [ -d "$dir" ] || continue
      name="$(basename "$dir")"
      if [ "$PRESET" = "dev" ]; then
        case "$name" in
          agy-claude-studio|usage-monitor|agy-fast|agy-tokless|agy-slash-deck|modern-web-guidance-plugin) ;;
          *) continue ;;
        esac
      elif [ "$PRESET" = "science" ]; then
        case "$name" in
          science-overview|chemistry|genomics|scientific-literature|structural-biology) ;;
          *) continue ;;
        esac
      fi
      cp -R "$dir" "${TARGET}/"
    done
  fi
  echo "[agy-plugins-pack] Installed into ${TARGET}. Restart Antigravity to activate."
fi
