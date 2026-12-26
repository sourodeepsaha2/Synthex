from datetime import UTC, datetime
from time import monotonic

from fastapi import APIRouter, Request

from app.core.config import get_settings
from app.schemas.health import AgentCapabilities, StatusResponse

router = APIRouter(prefix="/api/v1", tags=["status"])


@router.get("/status", response_model=StatusResponse, response_model_by_alias=True)
def get_status(request: Request) -> StatusResponse:
    settings = get_settings()
    started_at: float = getattr(request.app.state, "started_at", monotonic())
    uptime_seconds = max(0, int(monotonic() - started_at))

    return StatusResponse(
        status="ok",
        service="agent",
        version=settings.app_version,
        apiVersion="v1",
        environment=settings.app_env,
        timestamp=datetime.now(UTC).isoformat(),
        uptimeSeconds=uptime_seconds,
        capabilities=AgentCapabilities(
            llmConfigured=False,
            orchestrationEnabled=False,
            sandboxExecutionEnabled=False,
        ),
    )
