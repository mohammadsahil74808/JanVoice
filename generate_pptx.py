"""
Generate native PowerPoint (.pptx) file for JanVoice Pitch Deck
Widescreen 16:9 format with high-contrast Bharat Build-Up theme.
Updated with Civic Grievance Photo Portal, Dainik Seva Separation, and 22 Official Indian Languages.
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_deck():
    prs = Presentation()
    # Exact PowerPoint Widescreen 16:9
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Theme Colors (Bharat Build-Up Palette)
    COLOR_DARK = RGBColor(0x11, 0x14, 0x13)
    COLOR_LIGHT = RGBColor(0xFF, 0xFF, 0xEB)
    COLOR_BLUE = RGBColor(0x00, 0x41, 0xCA)
    COLOR_ORANGE = RGBColor(0xFF, 0xA9, 0x46)
    COLOR_MINT = RGBColor(0x34, 0xD3, 0x99)
    COLOR_RED = RGBColor(0xC8, 0x32, 0x1F)
    COLOR_LAV = RGBColor(0xF0, 0xD7, 0xFF)
    COLOR_CARD_DARK = RGBColor(0x19, 0x1E, 0x1C)
    COLOR_CARD_LIGHT = RGBColor(0xFF, 0xFF, 0xFF)
    COLOR_MUTED = RGBColor(0x8C, 0x8C, 0x80)

    def set_bg(slide, color):
        bg = slide.background
        fill = bg.fill
        fill.solid()
        fill.fore_color.rgb = color

    def add_badge(slide, text, left, top, bg_color, text_color):
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, Inches(2.4), Inches(0.38))
        shape.fill.solid()
        shape.fill.fore_color.rgb = bg_color
        shape.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        shape.line.width = Pt(1.5)
        tf = shape.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = text
        p.alignment = PP_ALIGN.CENTER
        p.font.size = Pt(10)
        p.font.bold = True
        p.font.color.rgb = text_color
        p.font.name = "Plus Jakarta Sans"

    def add_footer(slide, text, page_num, dark=True):
        tx_box = slide.shapes.add_textbox(Inches(0.8), Inches(6.8), Inches(11.733), Inches(0.4))
        tf = tx_box.text_frame
        p = tf.paragraphs[0]
        p.text = f"{text}   |   Slide {page_num:02d} / 10"
        p.font.size = Pt(10)
        p.font.color.rgb = COLOR_MUTED
        p.font.name = "Plus Jakarta Sans"

    # ==========================================
    # SLIDE 01: COVER (DARK)
    # ==========================================
    s1 = prs.slides.add_slide(blank_layout)
    set_bg(s1, COLOR_DARK)
    add_badge(s1, "01. JANVOICE BHARAT", Inches(0.8), Inches(0.6), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))
    
    # Title box
    tb = s1.shapes.add_textbox(Inches(0.8), Inches(1.3), Inches(7.5), Inches(3.6))
    tf = tb.text_frame
    p1 = tf.paragraphs[0]
    p1.text = "One Voice.\nEvery Problem.\nOne Bharat."
    p1.font.size = Pt(46)
    p1.font.bold = True
    p1.font.color.rgb = COLOR_LIGHT
    p1.font.name = "DM Sans"

    p2 = tf.add_paragraph()
    p2.text = "A voice-first assistant removing typing, reading, and form barriers for 1.4B citizens across all 22 Official Indian Languages, Hindi, English & Hinglish."
    p2.font.size = Pt(15.5)
    p2.font.color.rgb = COLOR_LIGHT
    p2.font.name = "Plus Jakarta Sans"

    # Feature Highlight Card on Right
    card1 = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(8.5), Inches(1.4), Inches(4.0), Inches(4.8))
    card1.fill.solid()
    card1.fill.fore_color.rgb = COLOR_LIGHT
    card1.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    card1.line.width = Pt(2.5)
    ctf = card1.text_frame
    ctf.word_wrap = True
    cp = ctf.paragraphs[0]
    cp.text = "NAGRIK SHIKAYAT PARCHI\n[Verified Civic Dispatch]\n\nCitizen Action:\n• Clicked photo of broken road\n• Auto-detected GPS coordinates\n• Selected: Potholes / Broken Road\n\nJanVoice Generated:\n• Ticket: #JV-2026-8491\n• Destination: CPGRAMS & Municipal Corp\n• Parchi read aloud in user's mother tongue"
    cp.font.size = Pt(13)
    cp.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    cp.font.name = "Plus Jakarta Sans"

    add_footer(s1, "JanVoice • Built for Scaler x Wispr Flow Round 2 (Everyday Access for All)", 1, dark=True)

    # ==========================================
    # SLIDE 02: THE PROBLEM (LIGHT)
    # ==========================================
    s2 = prs.slides.add_slide(blank_layout)
    set_bg(s2, COLOR_LIGHT)
    add_badge(s2, "02. THE PROBLEM", Inches(0.8), Inches(0.5), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))

    tb = s2.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Digital India is thriving, but inaccessible to hundreds of millions."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    cards_data = [
        ("80%+", "Form Filling Friction", "Complex dropdowns, captchas, and bureaucratic English exclude elders & rural citizens.", COLOR_BLUE),
        ("3x", "Typing Fatigue", "Typing Indian scripts or Hinglish on mobile is slow, error-prone, and frustrating.", COLOR_ORANGE),
        ("22+", "Language Exclusion", "Mainstream voice bots cater to English/Hindi, ignoring 22 constitutional languages.", COLOR_RED),
        ("Siloed", "Scattered Portals", "Civic complaints, daily reminders, and shop ledgers require dozens of separate apps.", COLOR_MINT),
    ]
    for i, (stat, title, desc, col) in enumerate(cards_data):
        c = s2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8 + i*2.95), Inches(2.4), Inches(2.8), Inches(3.6))
        c.fill.solid()
        c.fill.fore_color.rgb = COLOR_CARD_LIGHT
        c.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        c.line.width = Pt(2)
        ctf = c.text_frame
        ctf.word_wrap = True
        p1 = ctf.paragraphs[0]
        p1.text = stat + "\n" + title + "\n\n" + desc
        p1.font.size = Pt(13.5)
        p1.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        p1.font.name = "Plus Jakarta Sans"

    add_footer(s2, "Sources: TRAI Telecom Reports, NSSO 75th Round, Census of India", 2, dark=False)

    # ==========================================
    # SLIDE 03: OUR SOLUTION (DARK)
    # ==========================================
    s3 = prs.slides.add_slide(blank_layout)
    set_bg(s3, COLOR_DARK)
    add_badge(s3, "03. OUR SOLUTION", Inches(0.8), Inches(0.5), COLOR_MINT, RGBColor(0x02, 0x38, 0x1F))

    tb = s3.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "The Bharat Super Assistant: Voice-First, Modular & Transparent."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "DM Sans"

    # Left solution box
    c_left = s3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(2.2), Inches(5.6), Inches(4.2))
    c_left.fill.solid()
    c_left.fill.fore_color.rgb = COLOR_CARD_DARK
    c_left.line.color.rgb = RGBColor(0x38, 0x42, 0x3D)
    ctf = c_left.text_frame
    ctf.word_wrap = True
    p = ctf.paragraphs[0]
    p.text = "1. Universal 22 Official Indian Languages\nFull speech-to-text, synthesis, and UI translation for Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, etc.\n\n2. Dedicated Civic Photo Complaint Portal\nCapture photo, auto-detect GPS, choose category & dispatch directly to CPGRAMS with tracking ticket.\n\n3. Dedicated Dainik Seva & Vyapar Khata\nPrivate utility bill alarms, medication schedule, and offline kirana ledger kept strictly separate from civic issues.\n\n4. Digital Parchi Transparency\nEvery action produces an open slip read aloud before confirmation."
    p.font.size = Pt(13)
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "Plus Jakarta Sans"

    # Right architecture mockup
    c_right = s3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(2.2), Inches(5.7), Inches(4.2))
    c_right.fill.solid()
    c_right.fill.fore_color.rgb = RGBColor(0x19, 0x1E, 0x1C)
    c_right.line.color.rgb = COLOR_BLUE
    c_right.line.width = Pt(2.5)
    ctf = c_right.text_frame
    ctf.word_wrap = True
    p = ctf.paragraphs[0]
    p.text = "Architecture & Execution Loop\n\n🎙️ Speech In: Web Speech API (22 BCP-47 Locales)\n🧠 Multilingual NLU: Rule-first parser + slot-filler\n📸 Civic Camera/GPS: HTML5 FileReader + Geolocation\n📜 Digital Parchi: Voice readback before commit\n⚡ Persistent Action: SQLite WAL mode + CPGRAMS router\n🛡️ Safety & Fallback: Zero-key local execution, 100% private"
    p.font.size = Pt(13.5)
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "Plus Jakarta Sans"

    add_footer(s3, "JanVoice Architecture • Zero External API Keys Required • 100% Reliable", 3, dark=True)

    # ==========================================
    # SLIDE 04: WHO WE BUILD FOR (LIGHT)
    # ==========================================
    s4 = prs.slides.add_slide(blank_layout)
    set_bg(s4, COLOR_LIGHT)
    add_badge(s4, "04. TARGET CITIZENS", Inches(0.8), Inches(0.5), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))

    tb = s4.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Designed for Every Corner and Community of Bharat."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    segments = [
        ("NAGRIKS & CITIZENS", "Civic Complaints", "Report potholes, broken lights, and water leaks via photo + GPS with official tracking tickets.", COLOR_RED),
        ("13M+ KIRANA SHOPS", "Vyapar & Small Trade", "Voice bookkeeping: record daily sales, customer udhaar balances, and 1-click CSV export.", COLOR_BLUE),
        ("140M+ ELDERS", "Dainik Seva & Routine", "Spoken electricity bill reminders, medication alerts, daily schedule read-out, and 112 SOS.", COLOR_ORANGE),
        ("22 LINGUISTIC REGIONS", "Multilingual Access", "Speak in your native dialect (Bengali, Tamil, Gujarati, etc.) without having to type English.", COLOR_MINT)
    ]
    for i, (badge_txt, title, desc, col) in enumerate(segments):
        c = s4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8 + i*2.95), Inches(2.3), Inches(2.8), Inches(3.8))
        c.fill.solid()
        c.fill.fore_color.rgb = COLOR_CARD_LIGHT
        c.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        c.line.width = Pt(2)
        ctf = c.text_frame
        ctf.word_wrap = True
        p1 = ctf.paragraphs[0]
        p1.text = badge_txt + "\n\n" + title + "\n\n" + desc
        p1.font.size = Pt(13.5)
        p1.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        p1.font.name = "Plus Jakarta Sans"

    add_footer(s4, "Total Addressable Reach: 500M+ Everyday Smartphone Citizens in India", 4, dark=False)

    # ==========================================
    # SLIDE 05: THE JANVOICE ECOSYSTEM (DARK)
    # ==========================================
    s5 = prs.slides.add_slide(blank_layout)
    set_bg(s5, COLOR_DARK)
    add_badge(s5, "05. THE ECOSYSTEM", Inches(0.8), Inches(0.5), COLOR_BLUE, COLOR_LIGHT)

    tb = s5.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Eight Modules. Clear Separation. One Voice Interface."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "DM Sans"

    modules = [
        ("01. Civic Photo Portal", "Photo capture, GPS & CPGRAMS dispatch", "[Govt Router]"),
        ("02. Dainik Seva & Tasks", "Bill reminders & medication alerts", "[Saved In App]"),
        ("03. Vyapar Khata", "Kirana sales, udhaar & CSV export", "[Saved In App]"),
        ("04. Sarkari Schemes", "PM-Kisan & Ayushman eligibility", "[Verified Router]"),
        ("05. Spoken Learning", "Curated concepts & oral voice quiz", "[Interactive]"),
        ("06. Swasthya Guide", "First-aid terms & emergency gate", "[Safety Gated]"),
        ("07. Krishi Calendar", "Kharif/Rabi sowing & Agmarknet", "[Agri Router]"),
        ("08. Suraksha & 112", "1-Tap emergency dialer & check-in", "[1-Tap Dial]")
    ]
    for i, (m_title, m_desc, m_badge) in enumerate(modules):
        col_idx = i % 4
        row_idx = i // 4
        c = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8 + col_idx*2.95), Inches(2.2 + row_idx*2.1), Inches(2.8), Inches(1.9))
        c.fill.solid()
        c.fill.fore_color.rgb = COLOR_CARD_DARK
        c.line.color.rgb = RGBColor(0x38, 0x42, 0x3D)
        ctf = c.text_frame
        ctf.word_wrap = True
        p1 = ctf.paragraphs[0]
        p1.text = m_title + "\n" + m_desc + "\n" + m_badge
        p1.font.size = Pt(12.5)
        p1.font.color.rgb = COLOR_LIGHT
        p1.font.name = "Plus Jakarta Sans"

    add_footer(s5, "Strict Modular Separation: Public Civic Grievances vs Private Personal Reminders", 5, dark=True)

    # ==========================================
    # SLIDE 06: HOW IT WORKS (LIGHT)
    # ==========================================
    s6 = prs.slides.add_slide(blank_layout)
    set_bg(s6, COLOR_LIGHT)
    add_badge(s6, "06. HOW IT WORKS", Inches(0.8), Inches(0.5), COLOR_MINT, RGBColor(0x02, 0x38, 0x1F))

    tb = s6.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "From Spoken Voice & Photo to Real Citizen Action."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    steps = [
        ("Step 1", "Speak / Snap", "Audio captured via 22-lang STT or camera photo snapped."),
        ("Step 2", "Understand", "NLU parses intent, slots, amounts, and dates."),
        ("Step 3", "Detect / Geotag", "Auto-fetches GPS coordinates or asks slot clarification."),
        ("Step 4", "Digital Parchi", "Transparent slip generated & read aloud in native voice."),
        ("Step 5", "Execute Action", "User confirms -> SQLite write or CPGRAMS dispatch."),
        ("Step 6", "Voice Receipt", "Official ticket #JV-2026-XXXX confirmed in speech.")
    ]
    for i, (st, name, d) in enumerate(steps):
        c = s6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8 + i*1.95), Inches(2.4), Inches(1.85), Inches(2.6))
        c.fill.solid()
        c.fill.fore_color.rgb = COLOR_CARD_LIGHT
        c.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        c.line.width = Pt(1.5)
        ctf = c.text_frame
        ctf.word_wrap = True
        p = ctf.paragraphs[0]
        p.text = st + "\n" + name + "\n\n" + d
        p.font.size = Pt(12)
        p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        p.font.name = "Plus Jakarta Sans"

    # Walkthrough Box
    c_w = s6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(5.3), Inches(11.733), Inches(1.2))
    c_w.fill.solid()
    c_w.fill.fore_color.rgb = RGBColor(0xF6, 0xF6, 0xE0)
    c_w.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    ctf = c_w.text_frame
    ctf.word_wrap = True
    p = ctf.paragraphs[0]
    p.text = "Two Distinct Real Flows:\n• Civic: Citizen uploads photo of overflowing garbage -> GPS tags Sector 14 -> Ticket #JV-2026-9214 sent to Municipal Corp.\n• Personal: Citizen speaks 'Kal sham 4 baje bijli bill bharna yaad dilana' -> Dainik Seva stores offline alarm with voice readback."
    p.font.size = Pt(12.5)
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)

    add_footer(s6, "Deterministic 6-Stage Loop • No Hallucinations • Zero Unverified Actions", 6, dark=False)

    # ==========================================
    # SLIDE 07: THE WORKING PROTOTYPE (DARK)
    # ==========================================
    s7 = prs.slides.add_slide(blank_layout)
    set_bg(s7, COLOR_DARK)
    add_badge(s7, "07. WORKING PROTOTYPE", Inches(0.8), Inches(0.5), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))

    tb = s7.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "100% Tested & Functional Prototype."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "DM Sans"

    proto_cards = [
        ("JanVoice Daily App (/app.html)", "Voice Engine & 22 Languages:\n• Central Mic Orb with 5 visual states\n• All 22 Eighth Schedule Indian Languages\n• Dynamic UI translation dictionary\n• Full keyboard fallback for quiet areas\n• Fast response on phone & desktop."),
        ("Nagrik Shikayat Portal (/complaint.html)", "Dedicated Civic Grievance Portal:\n• Real camera photo upload & preview\n• 1-Tap live GPS location tagging\n• 6 municipal categories (potholes, leaks, etc.)\n• CPGRAMS dispatch + Ticket #JV-2026-XXXX\n• Completely separate standalone web portal."),
        ("Dainik Seva & Vyapar Khata", "Private Daily Routine & Ledger:\n• Personal bill reminders & medication alerts\n• Kirana ledger: sales, udhaar, balances\n• 1-Click CSV export & instant undo\n• 11 / 11 CI backend tests passing\n• 100% offline-ready SQLite WAL mode.")
    ]
    for i, (title, content) in enumerate(proto_cards):
        c = s7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8 + i*3.95), Inches(2.2), Inches(3.8), Inches(4.2))
        c.fill.solid()
        c.fill.fore_color.rgb = COLOR_CARD_DARK
        c.line.color.rgb = RGBColor(0x38, 0x42, 0x3D)
        ctf = c.text_frame
        ctf.word_wrap = True
        p = ctf.paragraphs[0]
        p.text = title + "\n\n" + content
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_LIGHT
        p.font.name = "Plus Jakarta Sans"

    add_footer(s7, "Live Prototype Tested on Chromium, Edge, iOS Safari, and Android Mobile", 7, dark=True)

    # ==========================================
    # SLIDE 08: TECHNOLOGY & DEPENDENCIES (LIGHT)
    # ==========================================
    s8 = prs.slides.add_slide(blank_layout)
    set_bg(s8, COLOR_LIGHT)
    add_badge(s8, "08. TECH ARCHITECTURE", Inches(0.8), Inches(0.5), COLOR_BLUE, COLOR_LIGHT)

    tb = s8.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Built for Zero-Key Reliability & High Performance."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    tech_items = [
        ("Speech & Frontend", "Web Speech API (22 BCP-47 Indian locales), Geolocation API, HTML5 FileReader camera compression."),
        ("Backend Services", "Python 3.12, FastAPI async REST API, typed Pydantic schemas, OpenAPI docs on port 8080."),
        ("Data Persistence", "SQLite in WAL mode on Docker volume, zero external database setup, instant CSV ledger export."),
        ("Multilingual NLU", "Zero-dependency deterministic rule engine for Hindi/Hinglish/English numerals, dates & intents.")
    ]
    for i, (tech, d) in enumerate(tech_items):
        c = s8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8 + i*2.95), Inches(2.3), Inches(2.8), Inches(3.0))
        c.fill.solid()
        c.fill.fore_color.rgb = COLOR_CARD_LIGHT
        c.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        c.line.width = Pt(2)
        ctf = c.text_frame
        ctf.word_wrap = True
        p = ctf.paragraphs[0]
        p.text = tech + "\n\n" + d
        p.font.size = Pt(13.5)
        p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        p.font.name = "Plus Jakarta Sans"

    # Fallback bar
    fb = s8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(5.5), Inches(11.733), Inches(1.0))
    fb.fill.solid()
    fb.fill.fore_color.rgb = RGBColor(0x11, 0x14, 0x13)
    fbtf = fb.text_frame
    fbtf.word_wrap = True
    p = fbtf.paragraphs[0]
    p.text = "Triple Resilience Guarantee: Mic Blocked -> Keyboard text input | No Camera -> Manual category select | Zero External Keys -> 100% rule NLU"
    p.font.size = Pt(13)
    p.font.color.rgb = COLOR_ORANGE

    add_footer(s8, "Infrastructure & Resilience Architecture • 11 Unit & Integration Tests Passing", 8, dark=False)

    # ==========================================
    # SLIDE 09: IMPACT & ROADMAP (DARK)
    # ==========================================
    s9 = prs.slides.add_slide(blank_layout)
    set_bg(s9, COLOR_DARK)
    add_badge(s9, "09. ROADMAP & IMPACT", Inches(0.8), Inches(0.5), COLOR_MINT, RGBColor(0x02, 0x38, 0x1F))

    tb = s9.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "From Hackathon Prototype to National Scale."
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "DM Sans"

    phases = [
        ("PHASE 1 (ACHIEVED NOW)", "Hackathon Foundation", "• All 22 Constitutional Indian Languages.\n• Dedicated Civic Photo & GPS Complaint Portal.\n• Separate Dainik Seva & Kirana Khata.\n• 11/11 Passing Automated Tests."),
        ("PHASE 2 (Q1-Q2 2027)", "Ecosystem Expansion", "• WhatsApp voice-note bot integration.\n• CPGRAMS & Municipal API live webhooks.\n• Server-side Whisper STT for extreme noisy markets.\n• 100 Kirana store pilot in Indore & Lucknow."),
        ("PHASE 3 (2027+)", "National Public Good", "• Offline Android APK for low-connectivity villages.\n• Gram Panchayat & NGO field dashboards.\n• Real-time Agmarknet mandi & IMD weather feeds.\n• Open developer API for regional civic apps.")
    ]
    for i, (ph, title, details) in enumerate(phases):
        c = s9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8 + i*3.95), Inches(2.2), Inches(3.8), Inches(4.2))
        c.fill.solid()
        c.fill.fore_color.rgb = COLOR_CARD_DARK
        c.line.color.rgb = RGBColor(0x38, 0x42, 0x3D)
        ctf = c.text_frame
        ctf.word_wrap = True
        p = ctf.paragraphs[0]
        p.text = ph + "\n" + title + "\n\n" + details
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_LIGHT
        p.font.name = "Plus Jakarta Sans"

    add_footer(s9, "Target Metrics: < 1.5s Voice Latency • 22 Constitutional Languages • Zero Barriers", 9, dark=True)

    # ==========================================
    # SLIDE 10: THE FUTURE IS VOICE (DARK CLOSING)
    # ==========================================
    s10 = prs.slides.add_slide(blank_layout)
    set_bg(s10, COLOR_DARK)
    add_badge(s10, "10. THE FUTURE IS VOICE", Inches(0.8), Inches(0.6), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))

    tb = s10.shapes.add_textbox(Inches(1.8), Inches(1.8), Inches(9.7), Inches(2.5))
    tf = tb.text_frame
    p1 = tf.paragraphs[0]
    p1.text = "One Voice. Every Problem. One Bharat."
    p1.alignment = PP_ALIGN.CENTER
    p1.font.size = Pt(44)
    p1.font.bold = True
    p1.font.color.rgb = COLOR_LIGHT
    p1.font.name = "DM Sans"

    p2 = tf.add_paragraph()
    p2.text = "Bridging India's digital divide so that anyone who can speak or take a picture can exercise civic rights and manage daily life with dignity."
    p2.alignment = PP_ALIGN.CENTER
    p2.font.size = Pt(17)
    p2.font.color.rgb = COLOR_LIGHT
    p2.font.name = "Plus Jakarta Sans"

    # 2 Info boxes at bottom
    c1 = s10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(2.2), Inches(4.5), Inches(4.2), Inches(1.6))
    c1.fill.solid()
    c1.fill.fore_color.rgb = COLOR_CARD_DARK
    c1.line.color.rgb = COLOR_BLUE
    c1.line.width = Pt(2.5)
    ctf = c1.text_frame
    ctf.word_wrap = True
    p = ctf.paragraphs[0]
    p.text = "OPEN SOURCE REPOSITORY\ngithub.com/mohammadsahil74808/JanVoice\nMIT Licensed • 22 Official Indian Languages"
    p.font.size = Pt(13)
    p.font.color.rgb = COLOR_LIGHT

    c2 = s10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(4.5), Inches(4.2), Inches(1.6))
    c2.fill.solid()
    c2.fill.fore_color.rgb = COLOR_CARD_DARK
    c2.line.color.rgb = COLOR_ORANGE
    c2.line.width = Pt(2.5)
    ctf = c2.text_frame
    ctf.word_wrap = True
    p = ctf.paragraphs[0]
    p.text = "1-COMMAND DOCKER EXECUTION\ndocker compose up --build\nRuns on Port 8080 • Zero Required API Keys"
    p.font.size = Pt(13)
    p.font.color.rgb = COLOR_LIGHT

    add_footer(s10, "JanVoice • Built by Sahil for Scaler × Wispr Flow Hackathon Round 2", 10, dark=True)

    # Save PPTX
    output_path = "JanVoice_Pitch_Deck.pptx"
    prs.save(output_path)
    print(f"Presentation saved successfully as '{output_path}'")

if __name__ == "__main__":
    create_deck()
