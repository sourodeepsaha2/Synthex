from fastapi.testclient import TestClient

from app.main import create_app


def test_generates_request_id_header_when_absent() -> None:
    with TestClient(create_app()) as client:
        response = client.get("/health")

    assert response.status_code == 200
    request_id = response.headers.get("x-request-id")
    assert request_id is not None
    assert len(request_id) > 0


def test_propagates_incoming_request_id_header_and_error_envelope() -> None:
    incoming_id = "agent-trace-98765"
    with TestClient(create_app()) as client:
        response = client.get(
            "/api/v1/does-not-exist", headers={"x-request-id": incoming_id}
        )

    assert response.status_code == 404
    assert response.headers.get("x-request-id") == incoming_id
    payload = response.json()
    assert payload["error"]["code"] == "NOT_FOUND"
    assert payload["error"]["requestId"] == incoming_id
