#!/usr/bin/env bash
set -euo pipefail

WEB_URL="${WEB_HEALTH_URL:-http://localhost:3000/api/health}"
API_URL="${API_HEALTH_URL:-http://localhost:4000/health}"
AGENT_URL="${AGENT_HEALTH_URL:-http://localhost:8000/health}"

check_endpoint() {
  local name="$1"
  local url="$2"
  local body
  local status

  body=$(curl -sS -w "\n%{http_code}" --max-time 5 "$url" || true)
  status=$(echo "$body" | tail -n1)
  body=$(echo "$body" | sed '$d')

  if [[ "$status" == "200" ]]; then
    echo "[PASS] $name ($url) -> HTTP $status: $body"
  else
    echo "[FAIL] $name ($url) -> HTTP ${status:-UNREACHABLE}"
    return 1
  fi
}

failures=0
check_endpoint "Web (Next.js)" "$WEB_URL" || failures=$((failures + 1))
check_endpoint "API (Express)" "$API_URL" || failures=$((failures + 1))
check_endpoint "Agent (FastAPI)" "$AGENT_URL" || failures=$((failures + 1))

if [[ "$failures" -gt 0 ]]; then
  echo "$failures health check(s) failed."
  exit 1
fi

echo "All services are healthy."
