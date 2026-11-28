from pydantic import BaseModel
from typing import Optional, Dict, Any, List

class ConverseRequest(BaseModel):
    text: str
    lang_mode: Optional[str] = "hinglish"
    session_id: Optional[str] = "default"

class ConverseResponse(BaseModel):
    intent: str
    confidence: float
    speech_text: str
    cards: List[Dict[str, Any]]
    pending: Optional[Dict[str, Any]] = None

class ReminderCreate(BaseModel):
    task: str
    time_desc: str
    due_at: Optional[str] = None

class LedgerEntryCreate(BaseModel):
    customer: str
    amount: float
    entry_type: str # 'udhaar', 'payment', 'sale'

class CivicComplaintCreate(BaseModel):
    category: str
    location_text: str
