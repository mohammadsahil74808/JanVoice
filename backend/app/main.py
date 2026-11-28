"""
JanVoice FastAPI Backend Application
One Voice. Every Problem. One Bharat.
"""

from fastapi import FastAPI, Depends, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import os
import sys

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from backend.app.models import init_db, SessionLocal, Reminder, Customer, LedgerEntry, CivicComplaint, ConversationMessage
from backend.app.schemas import ConverseRequest, ConverseResponse, ReminderCreate, LedgerEntryCreate, CivicComplaintCreate
from backend.nlu.engine import JanVoiceNLUEngine

# Initialize database
init_db()

app = FastAPI(
    title="JanVoice API",
    description="Voice-first assistant backend for everyday life in India",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

nlu_engine = JanVoiceNLUEngine()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Seed default demo records if empty
def seed_demo_data():
    db = SessionLocal()
    try:
        if db.query(Customer).count() == 0:
            db.add_all([
                Customer(name="Sharma ji", udhaar_paise=45000, last_payment="₹200"),
                Customer(name="Verma ji", udhaar_paise=0, last_payment="₹500"),
                Customer(name="Gupta ji", udhaar_paise=120000, last_payment="₹0")
            ])
            db.commit()
        if db.query(Reminder).count() == 0:
            db.add(Reminder(task="Bijli ka bill bharna", time_desc="Kal subah 9:00 baje"))
            db.commit()
        if db.query(CivicComplaint).count() == 0:
            db.add(CivicComplaint(category="Road Pothole", location_text="Sector 14 Market Road"))
            db.commit()
    finally:
        db.close()

seed_demo_data()

# -------------------------------------------------------------
# API Endpoints
# -------------------------------------------------------------

@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "version": "1.0.0",
        "theme": "Everyday Access for All",
        "providers": {
            "stt": "browser",
            "tts": "browser",
            "nlu": "rule-based",
            "llm": os.getenv("LLM_PROVIDER", "none")
        }
    }

@app.post("/api/converse", response_model=ConverseResponse)
def converse(req: ConverseRequest, db: Session = Depends(get_db)):
    # Save user message to history
    user_msg = ConversationMessage(role="user", text=req.text)
    db.add(user_msg)
    db.commit()

    # Process via NLU
    res = nlu_engine.process(req.text)

    # Save assistant reply to history
    asst_msg = ConversationMessage(role="assistant", text=res["speech_text"], intent=res["intent"])
    db.add(asst_msg)
    db.commit()

    return res

@app.post("/api/converse/confirm")
def confirm_action(payload: dict, db: Session = Depends(get_db)):
    action = payload.get("action")
    slots = payload.get("slots", {})

    if action == "create_reminder":
        r = Reminder(task=slots.get("task", "General Task"), time_desc=slots.get("time", "Soon"))
        db.add(r)
        db.commit()
        return {"status": "confirmed", "message": "Reminder saved"}

    if action == "business_entry":
        cust_name = slots.get("customer", "General")
        amount = slots.get("amount", 0)
        entry_type = slots.get("type", "udhaar")
        
        # Update or create customer
        cust = db.query(Customer).filter(Customer.name.ilike(cust_name)).first()
        if not cust:
            cust = Customer(name=cust_name, udhaar_paise=0)
            db.add(cust)
            db.commit()

        if entry_type == "udhaar":
            cust.udhaar_paise += int(amount * 100)
        elif entry_type == "payment":
            cust.udhaar_paise = max(0, cust.udhaar_paise - int(amount * 100))
            cust.last_payment = f"₹{int(amount)}"
        
        db.add(LedgerEntry(customer=cust_name, amount_paise=int(amount * 100), entry_type=entry_type))
        db.commit()
        return {"status": "confirmed", "message": "Ledger entry recorded"}

    if action == "civic_draft":
        c = CivicComplaint(category=slots.get("category", "General"), location_text=slots.get("location", "Nearby"))
        db.add(c)
        db.commit()
        return {"status": "confirmed", "message": "Civic draft created"}

    return {"status": "unknown_action"}

@app.get("/api/reminders")
def list_reminders(db: Session = Depends(get_db)):
    return db.query(Reminder).order_by(Reminder.id.desc()).all()

@app.get("/api/business/customers")
def list_customers(db: Session = Depends(get_db)):
    return db.query(Customer).all()

@app.get("/api/civic/complaints")
def list_complaints(db: Session = Depends(get_db)):
    return db.query(CivicComplaint).order_by(CivicComplaint.id.desc()).all()

# -------------------------------------------------------------
# Static Frontend Serving
# -------------------------------------------------------------
frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "frontend"))

if os.path.exists(frontend_dir):
    app.mount("/public", StaticFiles(directory=os.path.join(frontend_dir, "public")), name="public")

    @app.get("/")
    def serve_index():
        return FileResponse(os.path.join(frontend_dir, "index.html"))

    @app.get("/app")
    def serve_app():
        return FileResponse(os.path.join(frontend_dir, "app.html"))

    @app.get("/app.html")
    def serve_app_html():
        return FileResponse(os.path.join(frontend_dir, "app.html"))

    @app.get("/complaint")
    def serve_complaint():
        return FileResponse(os.path.join(frontend_dir, "complaint.html"))

    @app.get("/complaint.html")
    def serve_complaint_html():
        return FileResponse(os.path.join(frontend_dir, "complaint.html"))

    @app.get("/pitch-deck")
    def serve_pitch_deck():
        return FileResponse(os.path.join(frontend_dir, "pitch-deck.html"))

    @app.get("/pitch-deck.html")
    def serve_pitch_deck_html():
        return FileResponse(os.path.join(frontend_dir, "pitch-deck.html"))
