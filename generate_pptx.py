"""
Generate native PowerPoint (.pptx) file for JanVoice Pitch Deck
Widescreen 16:9 format with high-contrast Bharat Build-Up theme.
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

    # Theme Colors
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
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, Inches(2.2), Inches(0.38))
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
    add_badge(s1, "01. JANVOICE", Inches(0.8), Inches(0.6), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))
    
    # Title box
    tb = s1.shapes.add_textbox(Inches(0.8), Inches(1.4), Inches(7.5), Inches(3.5))
    tf = tb.text_frame
    p1 = tf.paragraphs[0]
    p1.text = "One Voice.\nEvery Problem.\nOne Bharat."
    p1.font.size = Pt(46)
    p1.font.bold = True
    p1.font.color.rgb = COLOR_LIGHT
    p1.font.name = "DM Sans"

    p2 = tf.add_paragraph()
    p2.text = "A voice-first assistant removing the typing, reading, and form-filling barriers for 1.4 billion citizens in Hindi, English, and Hinglish."
    p2.font.size = Pt(16)
    p2.font.color.rgb = COLOR_LIGHT
    p2.font.name = "Plus Jakarta Sans"

    # Parchi Card on Right
    card1 = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(8.5), Inches(1.6), Inches(4.0), Inches(4.5))
    card1.fill.solid()
    card1.fill.fore_color.rgb = COLOR_LIGHT
    card1.line.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    card1.line.width = Pt(2.5)
    ctf = card1.text_frame
    ctf.word_wrap = True
    cp = ctf.paragraphs[0]
    cp.text = "DIGITAL VYAPAR PARCHI\n[Saved in this app]\n\nUser Spoke:\n\"Sharma ji ka 450 rupaye udhaar likh do\"\n\nUnderstood & Acted:\nCustomer: Sharma ji • Credit: ₹450\nRecorded in offline SQLite Khata ledger with voice readback."
    cp.font.size = Pt(14)
    cp.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    cp.font.name = "Plus Jakarta Sans"

    add_footer(s1, "JanVoice • Team Sahil • Scaler x Wispr Flow Round 2", 1, dark=True)

    # ==========================================
    # SLIDE 02: THE PROBLEM (LIGHT)
    # ==========================================
    s2 = prs.slides.add_slide(blank_layout)
    set_bg(s2, COLOR_LIGHT)
    add_badge(s2, "02. THE PROBLEM", Inches(0.8), Inches(0.5), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))

    tb = s2.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Digital India, but not accessible to everyone."
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    # 4 Barrier Cards
    cards_data = [
        ("80%+", "Complex Forms", "Dropdowns, captchas, and English jargon exclude elders & rural users.", COLOR_BLUE),
        ("3x", "Typing Fatigue", "Typing in Devanagari or Hinglish on mobile takes 3x longer than speaking.", COLOR_ORANGE),
        ("25+", "Siloed Portals", "Civic complaints, ledgers, and crop info live across 25+ scattered apps.", COLOR_RED),
        ("0", "Trust Indicators", "Citizens rely on fake WhatsApp forwards without official verification.", COLOR_MINT),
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
        p1.font.size = Pt(14)
        p1.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        p1.font.name = "Plus Jakarta Sans"

    add_footer(s2, "Data Sources: NSSO 75th Round & TRAI Telecom Reports", 2, dark=False)

    # ==========================================
    # SLIDE 03: OUR SOLUTION (DARK)
    # ==========================================
    s3 = prs.slides.add_slide(blank_layout)
    set_bg(s3, COLOR_DARK)
    add_badge(s3, "03. OUR SOLUTION", Inches(0.8), Inches(0.5), COLOR_MINT, RGBColor(0x02, 0x38, 0x1F))

    tb = s3.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "The Bharat Super Assistant: One Voice Loop."
    p.font.size = Pt(32)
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
    p.text = "1. Voice-First Interface\nOperate everything by speaking Hindi, English, or Hinglish.\n\n2. One Conversation → Many Services\nNo need to know which portal handles which civic or agri task.\n\n3. The Parchi Slip\nOpen digital slip read aloud before any data is saved or drafted."
    p.font.size = Pt(14)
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
    p.text = "Conversational Architecture Loop\n\n🎙️ Speech In: Web Speech API (hi-IN / en-IN)\n🧠 Rule NLU: Normalizer & Relative Date Engine\n📜 Digital Parchi: Verified Readback & Slots\n⚡ Persistent Action: SQLite WAL mode + CPGRAMS router"
    p.font.size = Pt(14)
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "Plus Jakarta Sans"

    add_footer(s3, "JanVoice Solution Architecture • Zero Keys Required", 3, dark=True)

    # ==========================================
    # SLIDE 04: WHO WE BUILD FOR (LIGHT)
    # ==========================================
    s4 = prs.slides.add_slide(blank_layout)
    set_bg(s4, COLOR_LIGHT)
    add_badge(s4, "04. TARGET CITIZENS", Inches(0.8), Inches(0.5), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))

    tb = s4.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "One Assistant. Every Indian."
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    segments = [
        ("150M+ CITIZENS", "Farmers & Rural", "PM-Kisan checklists, crop calendars, and official Agmarknet router.", COLOR_MINT),
        ("13M+ SHOPS", "Kirana Stores", "Voice bookkeeping: sales, udhaar, balances, and 1-click CSV export.", COLOR_BLUE),
        ("140M+ ELDERS", "Elders & Low-Vision", "Spoken bill reminders, daily schedule read-out, and 1-tap 112 dialing.", COLOR_ORANGE),
        ("40M+ LEARNERS", "Students", "Spoken science explanations (Photosynthesis) and oral voice quizzes.", COLOR_LAV)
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
        p1.font.size = Pt(14)
        p1.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        p1.font.name = "Plus Jakarta Sans"

    add_footer(s4, "Total Market: 500M+ Voice-First Citizens (Census, MSME)", 4, dark=False)

    # ==========================================
    # SLIDE 05: THE JANVOICE ECOSYSTEM (DARK)
    # ==========================================
    s5 = prs.slides.add_slide(blank_layout)
    set_bg(s5, COLOR_DARK)
    add_badge(s5, "05. THE ECOSYSTEM", Inches(0.8), Inches(0.5), COLOR_BLUE, COLOR_LIGHT)

    tb = s5.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Eight Modules. One Voice Interface."
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "DM Sans"

    modules = [
        ("01. Civic", "Grievance drafts with GPS", "[Draft Only]"),
        ("02. Tasks", "Reminders & daily schedule", "[Saved In App]"),
        ("03. Business", "Kirana khata & CSV export", "[Saved In App]"),
        ("04. Schemes", "PM-Kisan & Ayushman lists", "[Verify]"),
        ("05. Learn", "Spoken concepts & quiz", "[Curated]"),
        ("06. Health", "Medical terms & safety gate", "[Gated]"),
        ("07. Agri", "Crop sowing calendars", "[Router]"),
        ("08. Safety", "112 dialer & 30-min timer", "[1-Tap Dial]")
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
        p1.font.size = Pt(13)
        p1.font.color.rgb = COLOR_LIGHT
        p1.font.name = "Plus Jakarta Sans"

    add_footer(s5, "Comprehensive 8-Module Voice Ecosystem", 5, dark=True)

    # ==========================================
    # SLIDE 06: HOW IT WORKS (LIGHT)
    # ==========================================
    s6 = prs.slides.add_slide(blank_layout)
    set_bg(s6, COLOR_LIGHT)
    add_badge(s6, "06. HOW IT WORKS", Inches(0.8), Inches(0.5), COLOR_MINT, RGBColor(0x02, 0x38, 0x1F))

    tb = s6.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "From Voice to Action: Deterministic Loop."
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    steps = [
        ("Step 1", "Listen", "Audio captured via Web Speech API."),
        ("Step 2", "Understand", "NLU parses numerals & dates."),
        ("Step 3", "Clarify", "Asks exactly 1 slot question."),
        ("Step 4", "Confirm", "Parchi slip read aloud."),
        ("Step 5", "Execute", "User says 'Haan' -> DB write."),
        ("Step 6", "Respond", "Assistant speaks confirmation.")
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
        p.font.size = Pt(12.5)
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
    p.text = "Real Walkthrough: User says 'Mere area me road par pothole hai' -> JanVoice asks 'Yeh kaun si jagah hai?' -> User says 'Sector 14 market' -> Parchi generated: Stamped [Draft only. Not submitted] with official portal link."
    p.font.size = Pt(13.5)
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)

    add_footer(s6, "6-Stage Deterministic Process Loop", 6, dark=False)

    # ==========================================
    # SLIDE 07: THE WORKING PROTOTYPE (DARK)
    # ==========================================
    s7 = prs.slides.add_slide(blank_layout)
    set_bg(s7, COLOR_DARK)
    add_badge(s7, "07. WORKING PROTOTYPE", Inches(0.8), Inches(0.5), COLOR_ORANGE, RGBColor(0x1A, 0x1A, 0x1A))

    tb = s7.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Designed to work, not just demonstrate."
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "DM Sans"

    proto_cards = [
        ("Voice Studio (/app)", "Central Mic Orb with 5 visual states:\n• Idle (breathing haldi)\n• Listening (sindoor ripple)\n• Processing (blue spinner)\n• Speaking (mint wave)\n• Error (fallback)\n\nFull keyboard fallback included."),
        ("Vyapar Khata (/app#business)", "Live small business ledger:\n• Today Sales: ₹5,200\n• Sharma ji Udhaar: ₹450\n• Gupta ji Udhaar: ₹1,200\n\n1-Click CSV export and Undo entry."),
        ("Civic & Schemes (/app#civic)", "Grievance & welfare desks:\n• Road Pothole Draft ready\n• CPGRAMS link provided\n• PM-Kisan & Ayushman checklists\n\n11 / 11 CI unit & API tests passing.")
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
        p.font.size = Pt(13.5)
        p.font.color.rgb = COLOR_LIGHT
        p.font.name = "Plus Jakarta Sans"

    add_footer(s7, "Live Prototype Tested on Chromium, Edge, and Android Chrome", 7, dark=True)

    # ==========================================
    # SLIDE 08: TECHNOLOGY & DEPENDENCIES (LIGHT)
    # ==========================================
    s8 = prs.slides.add_slide(blank_layout)
    set_bg(s8, COLOR_LIGHT)
    add_badge(s8, "08. TECH ARCHITECTURE", Inches(0.8), Inches(0.5), COLOR_BLUE, COLOR_LIGHT)

    tb = s8.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Built for Resilience. Zero-Key Startup."
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
    p.font.name = "DM Sans"

    tech_items = [
        ("Frontend", "Browser PWA, Web Speech API, Web Audio API, responsive CSS tokens."),
        ("Backend", "Python 3.12, FastAPI, typed REST endpoints, OpenAPI docs on port 8080."),
        ("Database", "SQLite (WAL Mode) on named Docker volume with automated seeding."),
        ("NLU Engine", "Rule-first Hindi/Hinglish engine with optional LLM adapter.")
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
        p.font.size = Pt(14)
        p.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
        p.font.name = "Plus Jakarta Sans"

    # Fallback bar
    fb = s8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(5.5), Inches(11.733), Inches(1.0))
    fb.fill.solid()
    fb.fill.fore_color.rgb = RGBColor(0x11, 0x14, 0x13)
    fbtf = fb.text_frame
    fbtf.word_wrap = True
    p = fbtf.paragraphs[0]
    p.text = "Graceful Fallback Strategy: Mic Blocked -> Keyboard text input | Zero AI Keys -> 100% rule NLU | Offline -> Cached cards readable"
    p.font.size = Pt(13)
    p.font.color.rgb = COLOR_ORANGE

    add_footer(s8, "Infrastructure & Resilience Guarantee", 8, dark=False)

    # ==========================================
    # SLIDE 09: IMPACT & ROADMAP (DARK)
    # ==========================================
    s9 = prs.slides.add_slide(blank_layout)
    set_bg(s9, COLOR_DARK)
    add_badge(s9, "09. ROADMAP & IMPACT", Inches(0.8), Inches(0.5), COLOR_MINT, RGBColor(0x02, 0x38, 0x1F))

    tb = s9.shapes.add_textbox(Inches(0.8), Inches(1.0), Inches(11.5), Inches(1.2))
    tf = tb.text_frame
    p = tf.paragraphs[0]
    p.text = "Start Local. Scale Across Bharat."
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = COLOR_LIGHT
    p.font.name = "DM Sans"

    phases = [
        ("PHASE 1 (Q1 2027)", "Pilot Validation", "• 100 Kirana store pilot in Indore & Lucknow.\n• Accent and background noise benchmarks.\n• Server Whisper STT evaluation."),
        ("PHASE 2 (Q2 2027)", "Regional Languages", "• Tamil, Telugu, Bengali, Marathi expansion.\n• WhatsApp voice-note bot integration.\n• CPGRAMS municipal API partnership."),
        ("PHASE 3 (2027+)", "Nation-Wide Scale", "• Native offline Android app with local speech.\n• Panchayat & NGO partner dashboards.\n• Live Agmarknet & IMD verified feeds.")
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
        p.font.size = Pt(13.5)
        p.font.color.rgb = COLOR_LIGHT
        p.font.name = "Plus Jakarta Sans"

    add_footer(s9, "Metrics: < 1.5s Voice Latency • > 90% Intent Accuracy • WCAG 2.1 AA", 9, dark=True)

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
    p2.text = "Closing the digital divide so that anyone who can speak can participate independently in modern digital life."
    p2.alignment = PP_ALIGN.CENTER
    p2.font.size = Pt(18)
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
    p.text = "OPEN SOURCE REPOSITORY\ngithub.com/sahil/janvoice\nMIT Licensed • 300+ Original Lines"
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
    p.text = "1-COMMAND DOCKER EXECUTION\ndocker compose up --build\nRuns on Port 8080 • Zero Required Keys"
    p.font.size = Pt(13)
    p.font.color.rgb = COLOR_LIGHT

    add_footer(s10, "JanVoice • Built by Sahil for Scaler × Wispr Flow Hackathon Round 2", 10, dark=True)

    # Save PPTX
    output_path = "JanVoice_Pitch_Deck.pptx"
    prs.save(output_path)
    print(f"Presentation saved successfully as '{output_path}'")

if __name__ == "__main__":
    create_deck()
