from fastapi.testclient import TestClient

from app.main import create_app


def test_v1_status_endpoint() -> None:
    with TestClient(create_app()) as client:
        response = client.get("/api/v1/status")

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "agent"
    assert payload["apiVersion"] == "v1"
    assert payload["version"] == "0.1.0"
    assert payload["capabilities"] == {
        "llmConfigured": False,
        "orchestrationEnabled": False,
        "sandboxExecutionEnabled": False,
    }


def test_not_found_returns_structured_error() -> None:
    with TestClient(create_app()) as client:
        response = client.get("/api/v1/nonexistent")

    assert response.status_code == 404
    payload = response.json()
    assert payload["error"]["code"] == "NOT_FOUND"
    assert isinstance(payload["error"]["message"], str)
