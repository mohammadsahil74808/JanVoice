/**
 * JanVoice Universal Internationalization (i18n) Engine
 * Supports: Hinglish (Default), हिन्दी (Hindi), Indian English
 * Dynamically translates the entire studio interface, forms, tabs, chips, and parchi slips.
 */

const JanVoiceI18N = (function () {
  const DICT = {
    hinglish: {
      // Header
      nav_website: "← Website",
      nav_tour: "🎬 2-Min Demo Tour",
      nav_reset: "🔄 Reset Data",

      // Voice Console
      console_status_ready: "READY TO LISTEN • MIC ACTIVE",
      console_status_listening: "LISTENING... (BOLNA SHURU KAREIN)",
      console_status_processing: "PROCESSING INTENT...",
      console_status_speaking: "SPEAKING RESPONSE...",
      console_title: "Boliye Ya Type Karein",
      console_subtitle: "Natural voice control for Kirana accounts, pothole reports, reminders & welfare schemes.",
      console_feed_idle: "Tap the orange microphone or type below",
      console_feed_listening: "🎙️ Listening to your voice... Speak naturally in Hindi, English or Hinglish.",
      console_feed_processing: "⚡ Understanding what you said...",
      console_feed_speaking: "🔊 Speaking response aloud...",
      console_input_ph: "Try: 'Sharma ji ka 450 udhaar likho'...",
      console_run_btn: "↵ Run",
      chips: [
        { text: "💰 Sharma ji 450 udhaar", say: "Sharma ji ka 450 rupaye udhaar likh do" },
        { text: "🏛️ Sadak par pothole", say: "Mere area mein road par bada pothole hai" },
        { text: "⏰ Bijli bill reminder", say: "Kal subah mujhe electricity bill bharne ka reminder de dena" },
        { text: "📜 PM-Kisan yojana", say: "Kisan samman nidhi yojana ke baare me batao" }
      ],

      // Parchi Labels
      parchi_you_said: "You Said (Aapne Kaha):",
      parchi_understood: "We Understood (JanVoice ne samjha):",
      parchi_will_happen: "Will Happen (Yeh hoga):",
      parchi_confirm: "✓ Haan (Save)",
      parchi_cancel: "✕ Radd",
      parchi_cancelled_feed: "Parchi cancelled. Try another voice command anytime!",

      // Tabs
      tab_business: "Business Khata",
      tab_tasks: "Tasks & Alarms",
      tab_civic: "Civic Services",
      tab_schemes: "Govt Schemes",
      tab_education: "Education Quiz",
      tab_healthcare: "Health Compass",
      tab_agri: "Kisan Agri",
      tab_safety: "Emergency 112",
      tab_history: "History Log",
      tab_settings: "Settings",

      // Module 1: Business
      mod1_tag: "Module 01 • Kirana Ledger",
      mod1_title: "Small Business Khata",
      mod1_subtitle: "Voice-recorded credit (udhaar) & daily counter sales ledger.",
      mod1_undo: "↩️ Undo",
      mod1_export: "📥 Export CSV",
      mod1_metric1_title: "TOTAL UDHAAR (CREDIT)",
      mod1_metric1_sub: "Pending customer balance",
      mod1_metric2_title: "TODAY'S CASH SALES",
      mod1_metric2_sub: "Counter cash collections",
      mod1_metric3_title: "ACTIVE CUSTOMERS",
      mod1_metric3_sub: "Listed in your book",
      mod1_form_title: "+ Record Transaction (Manual or Voice)",
      mod1_ph_name: "Customer Name (e.g. Verma ji)",
      mod1_ph_amount: "Amount ₹",
      mod1_opt_udhaar: "Udhaar (Credit)",
      mod1_opt_sale: "Cash Sale (Bikri)",
      mod1_btn_save: "+ Save",

      // Module 2: Tasks
      mod2_tag: "Module 02 • Everyday Life",
      mod2_title: "Tasks & Spoken Reminders",
      mod2_subtitle: "Never miss utility bills, medicines, or appointments.",
      mod2_btn_read: "🗣️ Read Schedule Aloud",
      mod2_form_title: "+ Set New Reminder",
      mod2_ph_task: "Task (e.g. Bijli ka bill bharna)",
      mod2_ph_time: "When? (e.g. Kal subah 9 baje)",
      mod2_btn_set: "+ Set",

      // Module 3: Civic
      mod3_tag: "Module 03 • Municipal Grievances",
      mod3_title: "Civic Grievance Drafts",
      mod3_subtitle: "Bilingual CPGRAMS-compliant complaint drafts with GPS coordinates.",
      mod3_badge: "CPGRAMS Ready",
      mod3_form_title: "+ Create Municipal Grievance",
      mod3_opt_pothole: "Road Pothole / Khadda",
      mod3_opt_garbage: "Garbage / Kachra Dumping",
      mod3_opt_streetlight: "Streetlight Kharab",
      mod3_opt_water: "Water Pipeline Leakage",
      mod3_ph_location: "Location (e.g. Ward 12 Main Road)",
      mod3_btn_save: "+ Save Grievance Draft",
      mod3_btn_gps: "📍 Detect Current GPS",

      // Module 4: Schemes
      mod4_tag: "Module 04 • Verified Portals",
      mod4_title: "Government Welfare Schemes",
      mod4_subtitle: "Plain-language checklists, required documents, and official direct links.",
      mod4_badge: "Verified Govt Data",

      // Module 5: Education
      mod5_tag: "Module 05 • Concept Explainers",
      mod5_title: "Education & Interactive Quiz",
      mod5_subtitle: "Everyday science concepts explained in plain Hindi/Hinglish with spoken audio.",
      mod5_card1_tag: "Audio Explainer",
      mod5_card1_title: "How Plants Make Food (Photosynthesis)",
      mod5_card1_desc: "Paudhe suraj ki dhoop (sunlight), hawa se carbon dioxide aur mitti se paani lekar apna khana banate hain aur humare saans lene ke liye taaza oxygen gas chhodte hain.",
      mod5_card1_btn: "🗣️ Listen Spoken Explanation",
      mod5_card2_tag: "Voice Quiz",
      mod5_card2_q: "Q: Paudhe photosynthesis ke dauraan kaunsi gas chhodte hain?",

      // Module 6: Healthcare
      mod6_tag: "Module 06 • Plain Medical Guidance",
      mod6_title: "Healthcare Compass",
      mod6_subtitle: "Bilingual medical glossary, doctor visit prep, and red-flag emergency detection.",
      mod6_alert_title: "🚨 Critical Emergency Red Flags",
      mod6_alert_desc: "Severe chest pain (seene me tezz dard), breathing trouble (saans me takleef), or facial drooping are immediate emergencies. JanVoice routes immediately to 108 / 112.",
      mod6_bp_title: "Blood Pressure (BP)",
      mod6_bp_desc: "Khoon ki naliyon par padne wala dabav. Normal BP 120/80 mmHg hota hai.",
      mod6_ecg_title: "ECG Test",
      mod6_ecg_desc: "Dil ki electrical activity ki bina dard wali jaanch jo dil ki sehat batati hai.",

      // Module 7: Agriculture
      mod7_tag: "Module 07 • ICAR Verified Guidelines",
      mod7_title: "Kisan Agriculture & Crop Calendars",
      mod7_subtitle: "Scientific sowing windows, optimum temperature, certified seeds, and official mandi rates.",
      mod7_wheat_title: "Wheat / Gehu (गेहूं)",
      mod7_wheat_desc: "Sowing: 15 Oct – 15 Nov. Temperature: 20°C – 25°C. Certified seed varieties: HD-2967, PBW-550.",
      mod7_mustard_title: "Mustard / Sarson (सरसों)",
      mod7_mustard_desc: "Sowing: 01 Oct – 20 Oct. Pusa Bold, RH-30 certified seeds.",
      mod7_mandi_title: "Official Mandi Verification",
      mod7_mandi_desc: "Real-time mandi prices are never faked in the prototype. Access official government data:",
      mod7_mandi_btn: "Open Agmarknet Portal →",

      // Module 8: Emergency
      mod8_tag: "Module 08 • 24x7 Helplines & Timer",
      mod8_title: "Emergency Helplines & Safety",
      mod8_subtitle: "Instant 1-tap dialling for national emergency hotlines and 30-min safety timer.",
      mod8_h112_sub: "Police, Fire & Medical unified hotline.",
      mod8_h112_btn: "📞 Call 112",
      mod8_h108_sub: "Emergency Medical Transport Service.",
      mod8_h108_btn: "📞 Call 108",
      mod8_h1091_sub: "24x7 Women in distress support hotline.",
      mod8_h1091_btn: "📞 Call 1091",
      mod8_h1098_sub: "National emergency service for children.",
      mod8_h1098_btn: "📞 Call 1098",
      mod8_timer_tag: "Automated Check-in",
      mod8_timer_title: "30-Minute Safety Timer",
      mod8_timer_desc: "When travelling or walking alone, start this timer. If not cancelled in 30 minutes, an alert sound triggers with a ready WhatsApp alert.",
      mod8_timer_btn: "Start 30-Min Timer",

      // Module 9: History
      mod9_tag: "Conversation History",
      mod9_title: "Activity Log",
      mod9_clear: "Clear",

      // Module 10: Settings
      mod10_title: "Settings & Data",
      mod10_speed_title: "Speech Voice Speed",
      mod10_data_title: "Data Privacy & Backup",
      mod10_data_desc: "All data is stored locally in your browser & Docker SQLite instance.",
      mod10_btn_export: "Export JSON",
      mod10_btn_reset: "Reset All",

      // Landing Page Elements (if present)
      hero_title: "One Voice. <em>Every Problem.</em><br>One Bharat.",
      hero_lede: "Digital services in India are rich but hard to reach. JanVoice turns spoken Hindi, English, and Hinglish into immediate actions — shop bookkeeping, daily reminders, civic complaints, and verified government guidance without the typing barrier.",
      hero_launch_btn: "Launch Voice Assistant Studio →",
      hero_try_btn: "Try Instant Voice In-Browser"
    },

    hindi: {
      // Header
      nav_website: "← मुख्य वेबसाइट",
      nav_tour: "🎬 2-मिनट डेमो टूर",
      nav_reset: "🔄 डेटा रीसेट",

      // Voice Console
      console_status_ready: "सुनने के लिए तैयार • माइक सक्रिय",
      console_status_listening: "सुन रहे हैं... (बोलना शुरू करें)",
      console_status_processing: "आशय समझ रहे हैं...",
      console_status_speaking: "उत्तर बोल रहे हैं...",
      console_title: "बोलिए या टाइप करें",
      console_subtitle: "किराना बहीखाता, गड्ढे की शिकायत, दैनिक रिमाइंडर और सरकारी योजनाओं के लिए आवाज से नियंत्रण।",
      console_feed_idle: "ऑरेंज माइक पर टैप करें या नीचे अपनी बात लिखें",
      console_feed_listening: "🎙️ आपकी आवाज सुन रहे हैं... हिन्दी, हिंग्लिश या अंग्रेजी में बोलें।",
      console_feed_processing: "⚡ आपके कहे का अर्थ निकाला जा रहा है...",
      console_feed_speaking: "🔊 उत्तर जोर से बोलकर सुना रहे हैं...",
      console_input_ph: "उदाहरण: 'शर्मा जी का 450 रुपये उधार लिखो'...",
      console_run_btn: "↵ चलाएं",
      chips: [
        { text: "💰 शर्मा जी ₹450 उधार", say: "शर्मा जी का 450 रुपये उधार लिख दो" },
        { text: "🏛️ सड़क पर गड्ढा", say: "मेरे इलाके में सड़क पर बड़ा गड्ढा है" },
        { text: "⏰ बिजली बिल रिमाइंडर", say: "कल सुबह मुझे बिजली का बिल भरने का रिमाइंडर दे देना" },
        { text: "📜 पीएम किसान योजना", say: "किसान सम्मान निधि योजना के बारे में बताओ" }
      ],

      // Parchi Labels
      parchi_you_said: "आपने कहा:",
      parchi_understood: "जनवॉइस ने समझा:",
      parchi_will_happen: "कार्रवाई होगी:",
      parchi_confirm: "✓ हाँ (सहेजें)",
      parchi_cancel: "✕ रद्द करें",
      parchi_cancelled_feed: "पर्ची रद्द कर दी गई। आप कभी भी नया कमांड दे सकते हैं!",

      // Tabs
      tab_business: "व्यापार खाता",
      tab_tasks: "कार्य व अलार्म",
      tab_civic: "नागरिक सेवाएं",
      tab_schemes: "सरकारी योजनाएं",
      tab_education: "शिक्षा व क्विज़",
      tab_healthcare: "स्वास्थ्य साथी",
      tab_agri: "किसान कृषि",
      tab_safety: "आपातकाल 112",
      tab_history: "इतिहास लॉग",
      tab_settings: "सेटिंग्स",

      // Module 1: Business
      mod1_tag: "मॉड्यूल 01 • किराना बहीखाता",
      mod1_title: "छोटा व्यापार बहीखाता",
      mod1_subtitle: "आवाज से दर्ज ग्राहक उधार और दैनिक काउन्टर नकद बिक्री का लेखा-जोखा।",
      mod1_undo: "↩️ पूर्ववत",
      mod1_export: "📥 सीएसवी डाउनलोड",
      mod1_metric1_title: "कुल उधार (क्रेडिट)",
      mod1_metric1_sub: "ग्राहकों पर कुल बाकी रकम",
      mod1_metric2_title: "आज की नकद बिक्री",
      mod1_metric2_sub: "काउन्टर की नकद आमदनी",
      mod1_metric3_title: "सक्रिय ग्राहक",
      mod1_metric3_sub: "खाते में दर्ज कुल ग्राहक",
      mod1_form_title: "+ नया लेन-देन दर्ज करें (मैनुअल या आवाज से)",
      mod1_ph_name: "ग्राहक का नाम (जैसे: वर्मा जी)",
      mod1_ph_amount: "रकम ₹",
      mod1_opt_udhaar: "उधार (क्रेडिट)",
      mod1_opt_sale: "नकद बिक्री",
      mod1_btn_save: "+ सेव करें",

      // Module 2: Tasks
      mod2_tag: "मॉड्यूल 02 • दैनिक जीवन",
      mod2_title: "कार्य व दैनिक रिमाइंडर",
      mod2_subtitle: "बिजली बिल, दवाइयों या आवश्यक मुलाकातों को कभी न भूलें।",
      mod2_btn_read: "🗣️ दिनचर्या बोलकर सुनाएं",
      mod2_form_title: "+ नया रिमाइंडर सेट करें",
      mod2_ph_task: "काम (जैसे: बिजली का बिल भरना)",
      mod2_ph_time: "कब? (जैसे: कल सुबह 9 बजे)",
      mod2_btn_set: "+ सेट करें",

      // Module 3: Civic
      mod3_tag: "मॉड्यूल 03 • नगर निगम शिकायतें",
      mod3_title: "नागरिक शिकायत ड्राफ्ट",
      mod3_subtitle: "जीपीएस लोकेशन और फोटो के साथ CPGRAMS अनुरूप शिकायत ड्राफ्ट।",
      mod3_badge: "CPGRAMS तैयार",
      mod3_form_title: "+ नगर निगम शिकायत दर्ज करें",
      mod3_opt_pothole: "सड़क का गड्ढा (Road Pothole)",
      mod3_opt_garbage: "कचरा / गंदगी का ढेर",
      mod3_opt_streetlight: "स्ट्रीट लाइट खराब",
      mod3_opt_water: "पानी पाइपलाइन लीकेज",
      mod3_ph_location: "स्थान (जैसे: वार्ड 12 मुख्य सड़क)",
      mod3_btn_save: "+ शिकायत ड्राफ्ट सेव करें",
      mod3_btn_gps: "📍 वर्तमान जीपीएस खोजें",

      // Module 4: Schemes
      mod4_tag: "मॉड्यूल 04 • सत्यापित पोर्टल",
      mod4_title: "सरकारी कल्याणकारी योजनाएं",
      mod4_subtitle: "सरल भाषा में पात्रता, आवश्यक दस्तावेज़ और आधिकारिक सरकारी लिंक।",
      mod4_badge: "सत्यापित सरकारी डेटा",

      // Module 5: Education
      mod5_tag: "मॉड्यूल 05 • संकल्पना व्याख्या",
      mod5_title: "शिक्षा व मौखिक क्विज़",
      mod5_subtitle: "दैनिक विज्ञान की बातें सरल बोलचाल में ऑडियो के साथ समझें।",
      mod5_card1_tag: "ऑडियो व्याख्या",
      mod5_card1_title: "पौधे भोजन कैसे बनाते हैं (प्रकाश संश्लेषण)",
      mod5_card1_desc: "पौधे सूरज की धूप, हवा से कार्बन डाइऑक्साइड और मिट्टी से पानी लेकर अपना भोजन बनाते हैं और हमारे सांस लेने के लिए ताजी ऑक्सीजन गैस छोड़ते हैं।",
      mod5_card1_btn: "🗣️ बोलकर व्याख्या सुनें",
      mod5_card2_tag: "मौखिक क्विज़",
      mod5_card2_q: "प्रश्न: पौधे प्रकाश संश्लेषण (Photosynthesis) के दौरान कौनसी गैस छोड़ते हैं?",

      // Module 6: Healthcare
      mod6_tag: "मॉड्यूल 06 • सरल चिकित्सा मार्गदर्शन",
      mod6_title: "स्वास्थ्य साथी",
      mod6_subtitle: "चिकित्सा शब्दावली, डॉक्टर की तैयारी और आपातकालीन चेतावनी।",
      mod6_alert_title: "🚨 गंभीर आपातकालीन चेतावनी",
      mod6_alert_desc: "सीने में तेज दर्द, सांस लेने में तकलीफ या बेहोशी तुरंत आपातकाल हैं। JanVoice तुरंत 108 / 112 पर कॉल करने की सुविधा देता है।",
      mod6_bp_title: "रक्तचाप (Blood Pressure)",
      mod6_bp_desc: "खून की नलियों पर पड़ने वाला दबाव। सामान्य बीपी 120/80 mmHg होता है।",
      mod6_ecg_title: "ईसीजी टेस्ट (ECG)",
      mod6_ecg_desc: "दिल की विद्युत गतिविधि की बिना दर्द वाली जांच जो हृदय का स्वास्थ्य बताती है।",

      // Module 7: Agriculture
      mod7_tag: "मॉड्यूल 07 • आईसीएआर सत्यापित जानकारी",
      mod7_title: "किसान कृषि व फसल कैलेंडर",
      mod7_subtitle: "वैज्ञानिक बुवाई समय, अनुकूल तापमान, प्रमाणित बीज और आधिकारिक मंडी दरें।",
      mod7_wheat_title: "गेहूं (Wheat)",
      mod7_wheat_desc: "बुवाई: 15 अक्टूबर – 15 नवंबर। तापमान: 20°C – 25°C। प्रमाणित बीज किस्में: HD-2967, PBW-550।",
      mod7_mustard_title: "सरसों (Mustard)",
      mod7_mustard_desc: "बुवाई: 01 अक्टूबर – 20 अक्टूबर। पूसा बोल्ड, RH-30 प्रमाणित बीज।",
      mod7_mandi_title: "आधिकारिक मंडी सत्यापन",
      mod7_mandi_desc: "प्रोटोटाइप में कभी नकली लाइव मंडी भाव नहीं दिखाए जाते। आधिकारिक पोर्टल देखें:",
      mod7_mandi_btn: "आगमार्कनेट पोर्टल खोलें →",

      // Module 8: Emergency
      mod8_tag: "मॉड्यूल 08 • 24x7 हेल्पलाइन व टाइमर",
      mod8_title: "आपातकालीन हेल्पलाइन व सुरक्षा",
      mod8_subtitle: "राष्ट्रीय आपातकालीन नंबरों पर एक-टैप कॉल और 30-मिनट सुरक्षा टाइमर।",
      mod8_h112_sub: "पुलिस, अग्निशमन और चिकित्सा एकीकृत आपातकालीन हेल्पलाइन।",
      mod8_h112_btn: "📞 112 पर कॉल करें",
      mod8_h108_sub: "आपातकालीन एम्बुलेंस परिवहन सेवा।",
      mod8_h108_btn: "📞 108 पर कॉल करें",
      mod8_h1091_sub: "महिला सुरक्षा व संकट सहायता 24x7 हेल्पलाइन।",
      mod8_h1091_btn: "📞 1091 पर कॉल करें",
      mod8_h1098_sub: "बच्चों के लिए राष्ट्रीय आपातकालीन सेवा।",
      mod8_h1098_btn: "📞 1098 पर कॉल करें",
      mod8_timer_tag: "स्वचालित चेक-इन",
      mod8_timer_title: "30-मिनट सुरक्षा टाइमर",
      mod8_timer_desc: "यात्रा करते समय या अकेले जाते समय यह टाइमर शुरू करें। 30 मिनट में रद्द न करने पर व्हाट्सएप अलर्ट तैयार हो जाता है।",
      mod8_timer_btn: "30-मिनट टाइमर शुरू करें",

      // Module 9: History
      mod9_tag: "बातचीत इतिहास",
      mod9_title: "इतिहास लॉग",
      mod9_clear: "साफ करें",

      // Module 10: Settings
      mod10_title: "सेटिंग्स व डेटा",
      mod10_speed_title: "आवाज बोलने की गति",
      mod10_data_title: "डेटा गोपनीयता व बैकअप",
      mod10_data_desc: "सभी डेटा आपके ब्राउज़र और स्थानीय SQLite में सुरक्षित रखा जाता है।",
      mod10_btn_export: "JSON डाउनलोड",
      mod10_btn_reset: "सभी डेटा हटाएं",

      // Landing Page Elements
      hero_title: "एक आवाज़। <em>हर समस्या।</em><br>एक भारत।",
      hero_lede: "भारत में डिजिटल सेवाएं भरपूर हैं लेकिन उपयोग में कठिन। JanVoice आपकी बोली (हिन्दी, हिंग्लिश) को तुरंत कार्यों में बदलता है — किराना बहीखाता, दैनिक रिमाइंडर, नागरिक शिकायत और सरकारी योजनाएं बिना टाइपिंग की बाधा के।",
      hero_launch_btn: "वॉइस असिस्टेंट स्टूडियो खोलें →",
      hero_try_btn: "ब्राउज़र में तुरंत आवाज़ आजमाएं"
    },

    english: {
      // Header
      nav_website: "← Main Website",
      nav_tour: "🎬 2-Min Demo Tour",
      nav_reset: "🔄 Reset Data",

      // Voice Console
      console_status_ready: "READY TO LISTEN • MIC ACTIVE",
      console_status_listening: "LISTENING... (START SPEAKING)",
      console_status_processing: "PROCESSING INTENT...",
      console_status_speaking: "SPEAKING RESPONSE...",
      console_title: "Speak or Type a Command",
      console_subtitle: "Voice control for Kirana shop accounts, pothole reports, reminders & welfare schemes.",
      console_feed_idle: "Tap the orange microphone or type a command below",
      console_feed_listening: "🎙️ Listening to your voice... Speak naturally in English, Hindi, or Hinglish.",
      console_feed_processing: "⚡ Understanding what you said...",
      console_feed_speaking: "🔊 Speaking response aloud...",
      console_input_ph: "Try: 'Record 450 credit for Sharma ji'...",
      console_run_btn: "↵ Run",
      chips: [
        { text: "💰 Sharma ji ₹450 credit", say: "Sharma ji ka 450 rupaye udhaar likh do" },
        { text: "🏛️ Road pothole report", say: "Mere area mein road par bada pothole hai" },
        { text: "⏰ Electricity bill reminder", say: "Kal subah mujhe electricity bill bharne ka reminder de dena" },
        { text: "📜 PM-Kisan scheme", say: "Kisan samman nidhi yojana ke baare me batao" }
      ],

      // Parchi Labels
      parchi_you_said: "You Said:",
      parchi_understood: "We Understood:",
      parchi_will_happen: "Action To Be Taken:",
      parchi_confirm: "✓ Confirm (Save)",
      parchi_cancel: "✕ Cancel",
      parchi_cancelled_feed: "Parchi cancelled. Try another voice command anytime!",

      // Tabs
      tab_business: "Business Khata",
      tab_tasks: "Tasks & Alarms",
      tab_civic: "Civic Services",
      tab_schemes: "Govt Schemes",
      tab_education: "Education Quiz",
      tab_healthcare: "Health Compass",
      tab_agri: "Kisan Agri",
      tab_safety: "Emergency 112",
      tab_history: "History Log",
      tab_settings: "Settings",

      // Module 1: Business
      mod1_tag: "Module 01 • Kirana Ledger",
      mod1_title: "Small Business Khata",
      mod1_subtitle: "Voice-recorded customer credit & daily counter sales ledger.",
      mod1_undo: "↩️ Undo",
      mod1_export: "📥 Export CSV",
      mod1_metric1_title: "TOTAL CREDIT (UDHAAR)",
      mod1_metric1_sub: "Pending customer balance",
      mod1_metric2_title: "TODAY'S CASH SALES",
      mod1_metric2_sub: "Counter cash collections",
      mod1_metric3_title: "ACTIVE CUSTOMERS",
      mod1_metric3_sub: "Listed in your book",
      mod1_form_title: "+ Record Transaction (Manual or Voice)",
      mod1_ph_name: "Customer Name (e.g. Verma ji)",
      mod1_ph_amount: "Amount ₹",
      mod1_opt_udhaar: "Credit (Udhaar)",
      mod1_opt_sale: "Cash Sale",
      mod1_btn_save: "+ Save",

      // Module 2: Tasks
      mod2_tag: "Module 02 • Everyday Life",
      mod2_title: "Tasks & Spoken Reminders",
      mod2_subtitle: "Never miss utility bills, medicines, or appointments.",
      mod2_btn_read: "🗣️ Read Schedule Aloud",
      mod2_form_title: "+ Set New Reminder",
      mod2_ph_task: "Task (e.g. Pay electricity bill)",
      mod2_ph_time: "When? (e.g. Tomorrow 9:00 AM)",
      mod2_btn_set: "+ Set",

      // Module 3: Civic
      mod3_tag: "Module 03 • Municipal Grievances",
      mod3_title: "Civic Grievance Drafts",
      mod3_subtitle: "Bilingual CPGRAMS-compliant complaint drafts with GPS coordinates.",
      mod3_badge: "CPGRAMS Ready",
      mod3_form_title: "+ Create Municipal Grievance",
      mod3_opt_pothole: "Road Pothole",
      mod3_opt_garbage: "Garbage / Waste Dumping",
      mod3_opt_streetlight: "Broken Streetlight",
      mod3_opt_water: "Water Pipeline Leakage",
      mod3_ph_location: "Location (e.g. Ward 12 Main Road)",
      mod3_btn_save: "+ Save Grievance Draft",
      mod3_btn_gps: "📍 Detect Current GPS",

      // Module 4: Schemes
      mod4_tag: "Module 04 • Verified Portals",
      mod4_title: "Government Welfare Schemes",
      mod4_subtitle: "Plain-language checklists, required documents, and official direct links.",
      mod4_badge: "Verified Govt Data",

      // Module 5: Education
      mod5_tag: "Module 05 • Concept Explainers",
      mod5_title: "Education & Interactive Quiz",
      mod5_subtitle: "Everyday science concepts explained in plain English with spoken audio.",
      mod5_card1_tag: "Audio Explainer",
      mod5_card1_title: "How Plants Make Food (Photosynthesis)",
      mod5_card1_desc: "Plants use sunlight, carbon dioxide from the air, and water from soil to produce their food, releasing fresh oxygen for us to breathe.",
      mod5_card1_btn: "🗣️ Listen Spoken Explanation",
      mod5_card2_tag: "Voice Quiz",
      mod5_card2_q: "Question: Which gas do plants release during photosynthesis?",

      // Module 6: Healthcare
      mod6_tag: "Module 06 • Plain Medical Guidance",
      mod6_title: "Healthcare Compass",
      mod6_subtitle: "Medical glossary, doctor visit prep, and emergency red-flag detection.",
      mod6_alert_title: "🚨 Critical Emergency Red Flags",
      mod6_alert_desc: "Severe chest pain, breathing difficulty, or facial drooping are immediate emergencies. JanVoice routes immediately to 108 / 112.",
      mod6_bp_title: "Blood Pressure (BP)",
      mod6_bp_desc: "The pressure of circulating blood against blood vessel walls. Normal BP is 120/80 mmHg.",
      mod6_ecg_title: "ECG Test",
      mod6_ecg_desc: "A painless test measuring the heart's electrical signals to evaluate cardiac health.",

      // Module 7: Agriculture
      mod7_tag: "Module 07 • ICAR Verified Guidelines",
      mod7_title: "Kisan Agriculture & Crop Calendars",
      mod7_subtitle: "Scientific sowing windows, optimum temperature, certified seeds, and official mandi rates.",
      mod7_wheat_title: "Wheat (Gehu)",
      mod7_wheat_desc: "Sowing: 15 Oct – 15 Nov. Temperature: 20°C – 25°C. Certified seed varieties: HD-2967, PBW-550.",
      mod7_mustard_title: "Mustard (Sarson)",
      mod7_mustard_desc: "Sowing: 01 Oct – 20 Oct. Pusa Bold, RH-30 certified seeds.",
      mod7_mandi_title: "Official Mandi Verification",
      mod7_mandi_desc: "Real-time mandi prices are never faked in the prototype. Access official government data:",
      mod7_mandi_btn: "Open Agmarknet Portal →",

      // Module 8: Emergency
      mod8_tag: "Module 08 • 24x7 Helplines & Timer",
      mod8_title: "Emergency Helplines & Safety",
      mod8_subtitle: "Instant 1-tap dialling for national emergency hotlines and 30-min safety timer.",
      mod8_h112_sub: "Police, Fire & Medical unified emergency hotline.",
      mod8_h112_btn: "📞 Call 112",
      mod8_h108_sub: "Emergency Medical Transport Service.",
      mod8_h108_btn: "📞 Call 108",
      mod8_h1091_sub: "24x7 Women in distress support hotline.",
      mod8_h1091_btn: "📞 Call 1091",
      mod8_h1098_sub: "National emergency service for children.",
      mod8_h1098_btn: "📞 Call 1098",
      mod8_timer_tag: "Automated Check-in",
      mod8_timer_title: "30-Minute Safety Timer",
      mod8_timer_desc: "When travelling or walking alone, start this timer. If not cancelled in 30 minutes, an alert sound triggers with a ready WhatsApp alert.",
      mod8_timer_btn: "Start 30-Min Timer",

      // Module 9: History
      mod9_tag: "Conversation History",
      mod9_title: "Activity Log",
      mod9_clear: "Clear",

      // Module 10: Settings
      mod10_title: "Settings & Data",
      mod10_speed_title: "Speech Voice Speed",
      mod10_data_title: "Data Privacy & Backup",
      mod10_data_desc: "All data is stored locally in your browser & Docker SQLite instance.",
      mod10_btn_export: "Export JSON",
      mod10_btn_reset: "Reset All",

      // Landing Page Elements
      hero_title: "One Voice. <em>Every Problem.</em><br>One Bharat.",
      hero_lede: "Digital services in India are rich but hard to reach. JanVoice turns spoken Hindi, English, and Hinglish into immediate actions — shop bookkeeping, daily reminders, civic complaints, and verified government guidance without the typing barrier.",
      hero_launch_btn: "Launch Voice Assistant Studio →",
      hero_try_btn: "Try Instant Voice In-Browser"
    }
  };

  let currentLang = localStorage.getItem('janvoice_ui_lang') || 'hinglish';

  function t(key, fallback = '') {
    const langDict = DICT[currentLang] || DICT.hinglish;
    return langDict[key] !== undefined ? langDict[key] : (DICT.hinglish[key] || fallback || key);
  }

  function getLang() {
    return currentLang;
  }

  function applyLanguage(lang) {
    if (!DICT[lang]) lang = 'hinglish';
    currentLang = lang;
    localStorage.setItem('janvoice_ui_lang', lang);

    const d = DICT[lang];

    // 1. Sync dropdown selectors
    document.querySelectorAll('#languageSelect, #homeLangSelect').forEach(sel => {
      if (sel && sel.value !== lang) sel.value = lang;
    });

    // 2. Elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (d[key] !== undefined) {
        if (d[key].includes('<') && d[key].includes('>')) {
          el.innerHTML = d[key];
        } else {
          el.textContent = d[key];
        }
      }
    });

    // 3. Elements with data-i18n-ph (placeholders)
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (d[key] !== undefined) {
        el.setAttribute('placeholder', d[key]);
      }
    });

    // 4. Update Tab Ribbons
    const tabMap = {
      business: d.tab_business,
      tasks: d.tab_tasks,
      civic: d.tab_civic,
      schemes: d.tab_schemes,
      education: d.tab_education,
      healthcare: d.tab_healthcare,
      agri: d.tab_agri,
      safety: d.tab_safety,
      history: d.tab_history,
      settings: d.tab_settings
    };

    document.querySelectorAll('.tab-pill-btn').forEach(btn => {
      const tab = btn.getAttribute('data-tab');
      if (tabMap[tab]) {
        const textSpan = btn.querySelector('span:nth-child(2)');
        if (textSpan) textSpan.textContent = tabMap[tab];
      }
    });

    // 5. Update Prompt Chips in Studio
    const promptChipsWrap = document.querySelector('.prompt-chips-wrap');
    if (promptChipsWrap && d.chips) {
      promptChipsWrap.innerHTML = d.chips.map(c => 
        `<button class="prompt-chip chip-btn" data-say="${c.say}">${c.text}</button>`
      ).join('');
    }

    // 6. Update Input Bar & Mic feed status if in idle state
    const transcriptInput = document.getElementById('transcriptInput');
    if (transcriptInput && d.console_input_ph) {
      transcriptInput.setAttribute('placeholder', d.console_input_ph);
    }
    const sendBtn = document.getElementById('sendBtn');
    if (sendBtn && d.console_run_btn) {
      sendBtn.textContent = d.console_run_btn;
    }
    const micStatusText = document.getElementById('micStatusText');
    if (micStatusText && d.console_status_ready) {
      micStatusText.textContent = d.console_status_ready;
    }
    const feedStatus = document.getElementById('feedStatus');
    if (feedStatus && d.console_feed_idle) {
      feedStatus.textContent = d.console_feed_idle;
    }

    // 7. Update Civic Category Select Options
    const civicSelect = document.getElementById('civicCategorySelect');
    if (civicSelect) {
      const opts = civicSelect.options;
      if (opts.length >= 4) {
        opts[0].text = d.mod3_opt_pothole;
        opts[1].text = d.mod3_opt_garbage;
        opts[2].text = d.mod3_opt_streetlight;
        opts[3].text = d.mod3_opt_water;
      }
    }

    // 8. Update Entry Type Select Options in Business Khata
    const entryTypeSelect = document.getElementById('manualEntryType');
    if (entryTypeSelect) {
      const opts = entryTypeSelect.options;
      if (opts.length >= 2) {
        opts[0].text = d.mod1_opt_udhaar;
        opts[1].text = d.mod1_opt_sale;
      }
    }

    // 9. Dispatch custom event for app.js or dynamic re-renders
    window.dispatchEvent(new CustomEvent('janvoice:languagechange', { detail: { lang } }));
  }

  return {
    t,
    getLang,
    applyLanguage,
    DICT
  };
})();

// Auto-apply saved language when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const initialLang = localStorage.getItem('janvoice_ui_lang') || 'hinglish';
  JanVoiceI18N.applyLanguage(initialLang);
});
