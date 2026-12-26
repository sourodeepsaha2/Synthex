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


class AgentCapabilities(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    llm_configured: bool = Field(alias="llmConfigured")
    orchestration_enabled: bool = Field(alias="orchestrationEnabled")
    sandbox_execution_enabled: bool = Field(alias="sandboxExecutionEnabled")


class StatusResponse(HealthResponse):
    api_version: str = Field(alias="apiVersion")
    capabilities: AgentCapabilities
