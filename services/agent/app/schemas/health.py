from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class HealthResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    status: Literal["ok", "degraded", "error"]
    service: Literal["agent"] = "agent"
    version: str
    environment: str
    timestamp: str
    uptime_seconds: int = Field(alias="uptimeSeconds")
