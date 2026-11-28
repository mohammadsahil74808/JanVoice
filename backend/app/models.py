from sqlalchemy import create_engine, Column, Integer, String, Boolean, Float, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime
import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./janvoice.db")

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Reminder(Base):
    __tablename__ = "reminders"
    id = Column(Integer, primary_key=True, index=True)
    task = Column(String, nullable=False)
    time_desc = Column(String, nullable=False)
    due_at = Column(DateTime, nullable=True)
    done = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    udhaar_paise = Column(Integer, default=0)
    last_payment = Column(String, default="₹0")

class LedgerEntry(Base):
    __tablename__ = "ledger_entries"
    id = Column(Integer, primary_key=True, index=True)
    customer = Column(String, nullable=False)
    amount_paise = Column(Integer, nullable=False)
    entry_type = Column(String, nullable=False) # 'udhaar', 'payment', 'sale'
    entry_date = Column(DateTime, default=datetime.utcnow)

class CivicComplaint(Base):
    __tablename__ = "civic_complaints"
    id = Column(Integer, primary_key=True, index=True)
    category = Column(String, nullable=False)
    location_text = Column(String, nullable=False)
    status = Column(String, default="Draft only. Not submitted")
    created_at = Column(DateTime, default=datetime.utcnow)

class ConversationMessage(Base):
    __tablename__ = "conversation_messages"
    id = Column(Integer, primary_key=True, index=True)
    role = Column(String, nullable=False) # 'user' or 'assistant'
    text = Column(String, nullable=False)
    intent = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

def init_db():
    Base.metadata.create_all(bind=engine)
