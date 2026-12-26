#!/usr/bin/env bash
set -euo pipefail

WEB_HEALTH_URL="${WEB_HEALTH_URL:-http://localhost:3000/api/health}"
API_HEALTH_URL="${API_HEALTH_URL:-http://localhost:4000/api/health}"
API_V1_HEALTH_URL="${API_V1_HEALTH_URL:-http://localhost:4000/api/v1/health}"
AGENT_HEALTH_URL="${AGENT_HEALTH_URL:-http://localhost:8000/health}"
AGENT_STATUS_URL="${AGENT_STATUS_URL:-http://localhost:8000/api/v1/status}"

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
check_endpoint "Web Health (Next.js)" "$WEB_HEALTH_URL" || failures=$((failures + 1))
check_endpoint "API Health (Express)" "$API_HEALTH_URL" || failures=$((failures + 1))
check_endpoint "API v1 Health (Express)" "$API_V1_HEALTH_URL" || failures=$((failures + 1))
check_endpoint "Agent Health (FastAPI)" "$AGENT_HEALTH_URL" || failures=$((failures + 1))
check_endpoint "Agent v1 Status (FastAPI)" "$AGENT_STATUS_URL" || failures=$((failures + 1))

if [[ "$failures" -gt 0 ]]; then
  echo "$failures endpoint check(s) failed."
  exit 1
fi

echo "All service health and status endpoints are healthy."
