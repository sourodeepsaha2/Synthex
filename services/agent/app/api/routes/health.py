from datetime import UTC, datetime
from time import monotonic

from fastapi import APIRouter, Request

from app.core.config import get_settings
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


def _build_health_response(request: Request) -> HealthResponse:
    settings = get_settings()
    started_at: float = getattr(request.app.state, "started_at", monotonic())
    uptime_seconds = max(0, int(monotonic() - started_at))

    return HealthResponse(
        status="ok",
        service="agent",
        version=settings.app_version,
        environment=settings.app_env,
        timestamp=datetime.now(UTC).isoformat(),
        uptimeSeconds=uptime_seconds,
    )


@router.get("/health", response_model=HealthResponse, response_model_by_alias=True)
def get_health(request: Request) -> HealthResponse:
    return _build_health_response(request)


@router.get(
    "/api/v1/health",
    response_model=HealthResponse,
    response_model_by_alias=True,
)
def get_v1_health(request: Request) -> HealthResponse:
    return _build_health_response(request)
