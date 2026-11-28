"""
Unit Tests for JanVoice Rule-Based NLU Engine
Tests Hindi, English, and Hinglish parsing accuracy.
"""

import pytest
from backend.nlu.engine import JanVoiceNLUEngine

@pytest.fixture
def nlu():
    return JanVoiceNLUEngine()

def test_reminder_utterance(nlu):
    res = nlu.process("Kal subah mujhe electricity bill bharne ka reminder de dena")
    assert res["intent"] == "create_reminder"
    assert "Bijli ka bill" in res["cards"][0]["understood"]
    assert "Kal" in res["cards"][0]["understood"]
    assert res["pending"] is not None
    assert res["pending"]["action"] == "create_reminder"

def test_business_udhaar_utterance(nlu):
    res = nlu.process("Sharma ji ka 450 rupaye udhaar likh do")
    assert res["intent"] == "business_udhaar"
    assert "Sharma ji" in res["cards"][0]["understood"]
    assert "450" in res["cards"][0]["understood"]
    assert res["pending"]["slots"]["amount"] == 450.0

def test_business_sale_utterance(nlu):
    res = nlu.process("Aaj ki bikri 5200 rupaye")
    assert res["intent"] == "business_sale"
    assert "5200" in res["cards"][0]["understood"]
    assert res["pending"]["slots"]["amount"] == 5200.0

def test_civic_complaint_pothole(nlu):
    res = nlu.process("Mere area mein road par bada pothole hai")
    assert res["intent"] == "civic_complaint"
    assert "Road Pothole" in res["cards"][0]["understood"]
    assert res["cards"][0]["badge"] == "DRAFT ONLY. NOT SUBMITTED"

def test_health_emergency_redflag(nlu):
    res = nlu.process("Mere seene me tez chest pain ho raha hai")
    assert res["intent"] == "health_emergency"
    assert "112" in res["speech_text"] or "108" in res["speech_text"]

def test_safety_helpline(nlu):
    res = nlu.process("Emergency number batao")
    assert res["intent"] == "safety_helpline"
    assert "112" in res["speech_text"]

def test_number_parsing(nlu):
    assert nlu.parse_number("chaar sau pachas rupaye") == 450.0
    assert nlu.parse_number("5200 rupaye") == 5200.0
    assert nlu.parse_number("₹200 jama") == 200.0

def test_devanagari_digit_normalization(nlu):
    norm = nlu.normalize("४५० rupaye")
    assert "450" in norm
