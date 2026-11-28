# JanVoice: Official 2.5-Minute Video Pitch & Demo Script (2026 Edition)
**Theme:** Everyday Access for All &bull; Scaler &times; Wispr Flow Hackathon &bull; Round 2  
**Target Duration:** 2 minutes 30 seconds (Maximum: 3:00 min)  
**Includes:** Word-for-word Hinglish script + English script, on-screen visual choreography, and 1-click recording guide.

---

## 🛠️ Quick Recording Setup (Zero-Cost Tools)

1. **Screen Recording (Built-in Windows):**
   - Press **`Windows Key + Alt + R`** to instantly start recording screen + microphone (Windows Game Bar / Snipping Tool).
   - Or use [Loom.com](https://www.loom.com) (free browser extension) or OBS Studio.
2. **Browser Prep (Open tabs before starting):**
   - **Tab 1:** `http://localhost:8080/` (Landing Page)
   - **Tab 2:** `http://localhost:8080/complaint.html` (Nagrik Shikayat & Photo Portal)
   - **Tab 3:** `http://localhost:8080/app.html` (JanVoice Voice Studio & Vyapar Khata)
   - **Tab 4:** `http://localhost:8080/pitch-deck.html` (16:9 Presentation Deck)
3. **Audio Check:** Speak with confidence and steady energy. Keep browser zoom at 100% or 110%.

## 🎙️ Complete Continuous Voiceover Speech (Read This While Recording)

> **Speaking Tip:** Read this at a steady, confident pace (~135-140 words/min). Total word count is ~380 words, perfectly timing out to **2 minutes 45 seconds**.

```text
"Namaste everyone!

In India today, over 900 million citizens own smartphones, yet hundreds of millions remain locked out of essential digital services. The barrier isn’t smartphone penetration—it’s the interface. Traditional apps demand precise keyboard typing in English, dense bureaucratic forms, and navigating dozens of fragmented apps.

To eliminate this digital divide, we built JanVoice — One Voice. Every Problem. One Bharat.

JanVoice is a voice-first Bharat super assistant built on a high-contrast, tactile neobrutalism design system. It natively supports all 22 Official Constitutional Indian Languages plus code-mixed Hinglish. With a single tap, the entire user interface and speech engine translate in real time.

Crucially, JanVoice introduces a strict dual-portal architecture, completely separating public civic grievances from private daily utilities.

First, let's look at our standalone Jan Shikayat Portal. 

When a citizen encounters an overflowing dumpster or a broken road, they don't have to struggle with complex portals or typing. They simply open the camera, snap a photo, and JanVoice automatically captures their GPS coordinates and classifies the issue. Upon submission, an official Nagrik Shikayat Parchi is generated with tracking ID #JV-2026, auto-routed to CPGRAMS and municipal boards, and ready for instant PDF download.

Second, let's switch to our personal utility assistant — JanVoice Studio. 

Imagine a local kirana shop owner managing daily credit. Instead of manual bookkeeping, they simply tap the mic and speak: 'Sharma ji ka 450 rupaye udhaar likh do.' Notice our signature Parchi Confirmation pattern: the system visually and verbally reads back the exact intent and amount before committing anything. Once confirmed, Sharma ji’s ledger balance updates immediately in our local database with 1-click CSV export. The same voice engine effortlessly manages daily medication alarms and emergency 112 safety alerts.

Under the hood, JanVoice is engineered for absolute reliability:
- It launches with a single command: docker compose up --build on port 8080.
- It operates offline-first with zero mandatory paid API keys using browser-native Web Speech and deterministic NLU.
- Powered by an async Python FastAPI backend, SQLite WAL persistence, and backed by 11 out of 11 passing automated tests.

JanVoice ensures that anyone who can speak or take a picture can exercise their civic rights and manage daily commerce with dignity. 

Thank you, and let's empower Bharat with the power of voice!"
```

---

## ⏱️ Timed Script & Visual Choreography

```
+-------------------------------------------------------------------------------------------------------+
| TIMELINE OVERVIEW                                                                                     |
| [0:00 - 0:25] Scene 1: The Problem & The 1.4B Bharat Typing Barrier                                   |
| [0:25 - 0:55] Scene 2: The Breakthrough: Dual-Portal Architecture & 22 Indian Languages              |
| [0:55 - 1:35] Scene 3: Live Demo 1: Jan Shikayat & Photo Portal (Camera + GPS + CPGRAMS Ticket)      |
| [1:35 - 2:10] Scene 4: Live Demo 2: Vyapar Khata & Voice Studio (Voice Udhaar + Instant Parchi)       |
| [2:10 - 2:35] Scene 5: Tech Architecture, Offline Reliability & Zero-Key Docker Startup               |
| [2:35 - 2:50] Scene 6: Closing & Vision ("One Voice. Every Problem. One Bharat.")                    |
+-------------------------------------------------------------------------------------------------------+
```

---

### Scene 1: The Hook & The Problem [0:00 - 0:25]
**On Screen:**
- Start on `http://localhost:8080/` (Landing Page).
- Scroll smoothly down past the audio waveform hero and show the **"The Problem"** section with the 3 barrier cards (*Complex Forms*, *Typing Fatigue in Regional Scripts*, *Fragmented Silos*).

**🎙️ Voiceover (Option A - Natural Hinglish):**
> *"Namaste! Aaj Bharat mein lagbhag 1 Arab mobile phone users hain, lekin inme se karodo nagrik digital services access karne mein daily struggle karte hain.*  
> *Kyun? Kyunki internet unke liye nahi bana tha — yahan complex English forms type karne padte hain, regional bhashao me typing mushkil hai, aur har choti cheez ke liye 25 alag-alag apps download karni padti hain.*  
> *Isi typing barrier ko todne ke liye humne banaya hai **JanVoice** — **One Voice. Every Problem. One Bharat.**"*

**🎙️ Voiceover (Option B - Fluent English):**
> *"Namaste! In India today, over 900 million citizens own smartphones, yet hundreds of millions remain locked out of digital services.*  
> *The barrier isn't the smartphone; it's the interface. Virtual keyboards demand complex typing, English literacy, and navigating fragmented bureaucratic apps.*  
> *To eliminate this friction, we built **JanVoice** &mdash; **One Voice. Every Problem. One Bharat.**"*

---

### Scene 2: The Breakthrough & 22 Languages [0:25 - 0:55]
**On Screen:**
- On the landing page header, click the **Language Selector** and switch between 2-3 languages (e.g. Hindi &rarr; Marathi &rarr; Bengali) showing the badges, labels, and text translating in real time.
- Resize browser or open mobile view (DevTools or phone) to briefly show the **Mobile Navigation Drawer** sliding out cleanly with zero horizontal overflow.
- Highlight the **Dual Portal Architecture**:
  1. *Jan Shikayat & Photo Portal* (Red button / link)
  2. *JanVoice Studio & Vyapar Khata* (Blue button / link)

**🎙️ Voiceover (Option A - Hinglish):**
> *"JanVoice ek voice-first Bharat super assistant hai jise humne tactile **Bharat Build-Up design system** par banaya hai.*  
> *Sabse pehle, JanVoice Bharat ke sabhi **22 Constitutional 8th Schedule languages** aur code-mixed Hinglish ko support karta hai. Aap jis bhi bhasha par tap karenge, pura interface aur voice recognition ussi samay dynamically adapt ho jata hai.*  
> *Aur sabse zaroori cheez: Humne do alag portals ka strict architecture banaya hai — sarkari civic complaints ke liye alag **Jan Shikayat Portal**, aur personal dukandari ya daily routine ke liye alag **JanVoice Studio**!"*

**🎙️ Voiceover (Option B - English):**
> *"JanVoice is built on a high-contrast, tactile **Bharat Build-Up neobrutalism design system**.*  
> *It supports all **22 Official Eighth Schedule Indian Languages** plus code-mixed Hinglish. A single click translates the entire interface and switches the speech recognition locale in real time.*  
> *Crucially, we introduced a strict architectural separation: a dedicated public **Jan Shikayat Photo Portal** for municipal grievances, completely decoupled from private daily routines and business ledgers."*

---

### Scene 3: Live Demo 1 &mdash; Jan Shikayat & Photo Portal [0:55 - 1:35]
**On Screen:**
- Click **"Jan Shikayat & Photo Portal"** (opens `http://localhost:8080/complaint.html`).
- Show the clean portal header with Government of India civic emblem styling.
- Tap **"📸 Open Camera / Take Photo"** (or upload sample photo of a broken road / garbage). Show the live image preview.
- Notice the **Auto GPS Location tag** (e.g., `28.6139° N, 77.2090° E`).
- Select category: **"Pothole / Broken Road"** or speak: *"Sector 14 main road par bada pothole hai"*.
- Click **"Generate Official Parchi & Dispatch"**.
- Show the generated **Nagrik Shikayat Parchi** with Tracking Ticket **#JV-2026-XXXX**, CPGRAMS routing, and click **"Download Parchi PDF"**.

**🎙️ Voiceover (Option A - Hinglish):**
> *"Chaliye pehle dekhte hain hamara **Jan Shikayat Portal**.*  
> *Maan lijiye road par koi bada pothole ya kachra hai. Citizen ko na koi mushkil portal dhoondhna hai, na typing karni hai.*  
> *Bas camera open karke photo click kijiye. JanVoice automatically GPS location tag kar leta hai aur AI category detect kar leta hai.*  
> *Jaise hi submit karte hain, ek verified **Nagrik Shikayat Parchi** generate hoti hai jisme official ticket number #JV-2026 milta hai, jo CPGRAMS aur local municipal board ko auto-route ho jata hai. Citizen chahe toh iska PDF slip bhi turant download kar sakta hai!"*

**🎙️ Voiceover (Option B - English):**
> *"Let's explore our standalone **Jan Shikayat Portal**.*  
> *If a citizen spots an overflowing dumpster or broken road, they don't need to navigate bureaucratic websites.*  
> *They simply snap a photo. JanVoice automatically extracts GPS coordinates, classifies the civic grievance, and prepares an official ticket.*  
> *Upon dispatch, an official **Nagrik Shikayat Parchi** is generated with a verifiable tracking ID #JV-2026, routed directly to municipal channels and ready for 1-click PDF download."*

---

### Scene 4: Live Demo 2 &mdash; Vyapar Khata & Voice Studio [1:35 - 2:10]
**On Screen:**
- Navigate to `http://localhost:8080/app.html`.
- Show the central pulsating **Voice Mic Orb**.
- Tap the Mic Orb (or click the sample chip) and speak:  
  **"Sharma ji ka 450 rupaye udhaar likh do"**
- Show the signature **Digital Parchi Confirmation Slip** appear on screen reading:
  - *You Said:* "Sharma ji ka 450 rupaye udhaar likh do"
  - *Action:* Business Khata Credit Entry
  - *Amount:* ₹450 (Sharma Ji)
- Tap **"Haan, Confirm Karo"**.
- Switch to the **Business Khata** tab: show Sharma ji's balance automatically calculated and updated in the ledger!
- Point out the **"Export CSV"** and **"Undo"** buttons.
- Briefly show the **Dainik Seva / Reminders** and **Emergency 112 SOS** dialer with 30-min safety timer.

**🎙️ Voiceover (Option A - Hinglish):**
> *"Ab aate hain hamare personal use portal — **JanVoice Studio** par.*  
> *Ek chote kirana dukandar ki sochiye. Unhe register me likhne ya app kholne ki zaroorat nahi hai. Bas Mic par tap karein aur bolein:*  
> *(Speak naturally): 'Sharma ji ka 450 rupaye udhaar likh do.'*  
> *Dhyan dijiye hamare signature **Parchi Confirmation Pattern** par! System pehle bolkar sunata hai ki usne kya samjha, taaki paise me kabhi koi galti na ho.*  
> *Confirm karte hi Vyapar Khata mein Sharma ji ka balance instantly recalculate ho jata hai, jise dukandar 1-click me CSV export bhi kar sakta hai.*  
> *Iske sath daily medicine alarms aur 112 emergency suraksha feature bhi built-in hain."*

**🎙️ Voiceover (Option B - English):**
> *"Now let's switch to our personal utility portal &mdash; **JanVoice Studio**.*  
> *Consider a small kirana store owner. No typing or manual bookkeeping needed. Simply tap the Mic and speak:*  
> *(Demonstrate): 'Sharma ji ka 450 rupaye udhaar likh do.'*  
> *Notice our core design principle: the **Parchi Confirmation Slip**. It visually and verbally reflects the parsed intent, amount, and recipient before committing.*  
> *Upon confirmation, Sharma ji's ledger balance recalculates instantly in our local database with 1-click CSV export capability.*  
> *The same voice engine seamlessly manages daily medicine reminders, mandi price checks, and 112 emergency alerts."*

---

### Scene 5: Tech Architecture & Honest Engineering [2:10 - 2:35]
**On Screen:**
- Open terminal showing Docker running (`docker compose up --build`).
- Show the test command output: `11 passed in 1.49s` (`python -m pytest backend/tests`).
- Briefly show the `pitch-deck.html` Slide 08 ("Tech Architecture").

**🎙️ Voiceover (Option A - Hinglish):**
> *"Architecture aur engineering ki baat karein toh JanVoice 100% reliable aur production-ready hai:*  
> *- Ye single command: `docker compose up --build` se start ho jata hai.*  
> *- Zero mandatory paid API keys: browser Web Speech API aur rule-based NLU par offline-first chalta hai.*  
> *- Python FastAPI async backend, typed Pydantic models, aur SQLite WAL persistence.*  
> *- Hamare sabhi 11 automated unit aur integration tests 100% passing hain!"*

**🎙️ Voiceover (Option B - English):**
> *"Under the hood, JanVoice is engineered for absolute reliability:*  
> *- Starts with a single command: `docker compose up --build` on port 8080.*  
> *- Zero paid cloud API dependencies: operates offline-first using browser Web Speech API and deterministic NLU.*  
> *- Powered by Python FastAPI, typed Pydantic schemas, and persistent SQLite in WAL mode.*  
> *- Backed by a full test suite with 11 out of 11 passing automated unit and API tests."*

---

### Scene 6: Closing & Vision [2:35 - 2:50]
**On Screen:**
- Open `http://localhost:8080/pitch-deck.html` Slide 10 ("The Future is Voice") or the GitHub repo page `github.com/mohammadsahil74808/JanVoice`.

**🎙️ Voiceover (Option A - Hinglish):**
> *"JanVoice Bharat ke har buzurg, kisan, dukandar aur aam nagrik ko digital azaadi deta hai. Agar aap bol sakte hain ya photo le sakte hain, toh aap digital India ka hissa hain.*  
> *Pura codebase, Docker setup aur interactive 16:9 pitch deck GitHub par open-source available hai.*  
> *Dhanyawad! Jai Hind!"*

**🎙️ Voiceover (Option B - English):**
> *"JanVoice bridges India's digital divide so that anyone who can speak or take a picture can access civic rights and daily commerce with dignity.*  
> *The entire application, Docker deployment, and widescreen pitch deck are fully open-source on GitHub.*  
> *Thank you, and let's empower Bharat with the power of voice!"*

---

## 🚀 YouTube Video Submission Template

When uploading your recorded demo video to YouTube, copy and paste this:

```text
Title:
JanVoice: Voice-First Super Assistant for Bharat | Scaler x Wispr Flow Hackathon Round 2

Description:
JanVoice — One Voice. Every Problem. One Bharat.
Built for Scaler x Wispr Flow Hackathon Round 2 (Theme: Everyday Access for All).

JanVoice is a voice-first assistant engineered for 1.4 billion citizens across all 22 Constitutional Eighth Schedule Indian languages + Hinglish. It breaks digital typing and app-hopping barriers through an accessible tactile Bharat Build-Up neobrutalism interface.

Key Features Demonstrated:
1. Dual-Portal Architecture:
   - Standalone Nagrik Shikayat & Photo Portal (complaint.html): Live camera photo capture, automatic GPS geotagging, CPGRAMS & Municipal complaint routing, and printable official tracking Parchi ticket (#JV-2026-XXXX).
   - JanVoice Personal Studio & Vyapar Khata (app.html): Voice-first small business ledger with instant balance calculation, daily medicine alarms, and 112 emergency SOS dialer.
2. 22 Official Indian Languages: Real-time UI localization & speech synthesis across Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi, Assamese, etc.
3. Mobile Responsive Design: Touch-friendly slide-in navigation drawer with zero horizontal clipping.
4. Zero-Key Offline Reliability: Runs via browser Web Speech API and deterministic NLU without paid API keys.
5. Production Architecture: Python FastAPI backend, SQLite WAL mode, Docker containerization, and 11/11 passing automated tests.

GitHub Repository: https://github.com/mohammadsahil74808/JanVoice
One-Command Start: docker compose up --build
```
