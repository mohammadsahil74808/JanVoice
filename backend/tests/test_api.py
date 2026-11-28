"""
API Integration Tests for JanVoice Backend
"""

import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

@pytest.fixture
def client():
    return TestClient(app)

def test_health_endpoint(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert data["version"] == "1.0.0"

def test_converse_endpoint(client):
    payload = {
        "text": "Sharma ji ka 450 rupaye udhaar likh do",
        "lang_mode": "hinglish"
    }
    res = client.post("/api/converse", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["intent"] == "business_udhaar"
    assert len(data["cards"]) > 0

def test_confirm_endpoint(client):
    payload = {
        "action": "create_reminder",
        "slots": {
            "task": "Test medicine reminder",
            "time": "Kal subah 9:00 AM"
        }
    }
    res = client.post("/api/converse/confirm", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "confirmed"
