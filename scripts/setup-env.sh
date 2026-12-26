#!/usr/bin/env bash
set -euo pipefail

copy_if_missing() {
  local src="$1"
  local dest="$2"

  if [[ -f "$dest" ]]; then
    echo "[SKIP] $dest already exists"
  else
    cp "$src" "$dest"
    echo "[CREATED] $dest (from $src)"
  fi
}

copy_if_missing "apps/web/.env.example" "apps/web/.env.local"
copy_if_missing "apps/api/.env.example" "apps/api/.env"
copy_if_missing "services/agent/.env.example" "services/agent/.env"

echo "Environment setup complete. Local .env files are git-ignored."
