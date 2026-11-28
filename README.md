# JanVoice

> **One Voice. Every Problem. One Bharat.**  
> *Theme: Everyday access for all &mdash; Hackathon Round 2 Build Baseline*

JanVoice is an accessible voice-first assistant engineered for everyday life across India. It enables users to speak naturally in Hindi, English, or Hinglish to handle everyday tasks, maintain shop accounts, prepare civic complaints, access government schemes, and reach emergency helplines without typing or navigating complex digital forms.

---

## Key Highlights

- **Voice-First Loop:** Seamless speech capture, intent extraction, spoken verification, and persistent action.
- **Eight Integrated Modules:**
  1. **Civic Services:** Report potholes, sanitation issues, and streetlights with GPS and photos.
  2. **Everyday Tasks:** Reminders, to-dos, and spoken daily agendas.
  3. **Small Business Khata:** Voice-recorded sales, credit (*udhaar*), customer ledgers, and CSV export.
  4. **Government Schemes:** Curated checklists for PM-Kisan, Ayushman Bharat, PMAY, and APY with verified links.
  5. **Education:** Spoken concept explainers and interactive voice quizzes.
  6. **Healthcare Compass:** Plain-language medical glossary, doctor appointment checklists, and emergency gates.
  7. **Agriculture:** Sowing calendars for major Indian crops and official Agmarknet links.
  8. **Safety & Helplines:** 112, 100, 108, 1091 directory with one-tap dialing and a 30-minute check-in timer.
- **Bharat Build-Up Design Language:** Tactile paper tones (`#FFFFEB`), bold ink typography (`DM Serif Display` and `DM Sans`), audio waveforms, and the *Parchi* (confirmation slip) motif.
- **Zero API Keys Required:** Starts and runs fully offline with built-in rule-based NLU and browser speech synthesis.
- **16:9 Pitch Deck Included:** Complete 10-slide pitch deck matching the exact hackathon structure in both PowerPoint (`JanVoice_Pitch_Deck.pptx`) and 16:9 print-ready HTML/PDF format (`frontend/pitch-deck.html`).

---

## Quickstart with Docker

Run the entire stack with one command:

```bash
docker compose up --build
```

Then open your browser at:
```
http://localhost:8080
```

---

## Local Development (Without Docker)

### 1. Requirements
- Python 3.10+
- Modern Web Browser (Chrome, Edge, or Android Chrome recommended for Web Speech recognition)

### 2. Setup & Execution

```bash
# Clone the repository
git clone https://github.com/mohammadsahil74808/JanVoice.git
cd JanVoice

# Install Python requirements
pip install -r backend/requirements.txt

# Run the test suite
python -m pytest backend/tests

# Launch the server
python -m uvicorn backend.app.main:app --host 0.0.0.0 --port 8080 --reload
```

---

## Pitch Deck (PPTX & PDF)

The repository includes a 16:9 widescreen presentation deck covering:
1. **JanVoice Overview:** Introduction, tagline, Everyday Access for All.
2. **The Problem:** 900M users, language barriers, complex UI, fragmented services.
3. **Our Solution:** The Bharat Super Assistant and voice-first paradigm.
4. **Who We Build For:** Rural citizens, farmers, students, shopkeepers, elderly, accessibility needs.
5. **The JanVoice Ecosystem:** The 8 core voice modules.
6. **How It Works:** 6-step loop (Listen → Understand → Clarify → Confirm → Execute → Respond).
7. **The Working Prototype:** UI architecture, mic orb, Parchi confirmation.
8. **Technology & Dependencies:** Resilient offline-first stack and cost safeguards.
9. **Impact & Launch Roadmap:** Pilot strategy, localized trust, measurable milestones.
10. **The Future is Voice:** Vision, team, links, and next frontiers.

- **PowerPoint File:** [JanVoice_Pitch_Deck.pptx](JanVoice_Pitch_Deck.pptx) (13.333" × 7.5" standard 16:9).
- **HTML / PDF Version:** Open `http://localhost:8080/pitch-deck.html` in your browser and press `Ctrl+P` (Save as PDF, 16:9 widescreen, no borders).
- **Generate / Update PPTX:** `python generate_pptx.py`.

---

## Architecture

- **Frontend:** Responsive client interface using CSS custom properties, self-hosted web fonts, Web Speech API (`SpeechRecognition` & `SpeechSynthesis`), Web Audio API visualizers, and offline storage.
- **Backend:** FastAPI REST service with SQLite persistence in WAL mode.
- **NLU Engine:** Rule-based classifier supporting code-mixed Hinglish, relative date resolution, number conversion, and health red-flag safety gates.

---

## License

This project is licensed under the MIT License.
