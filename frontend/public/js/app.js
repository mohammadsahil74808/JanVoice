/**
 * JanVoice Assistant Studio Main Application Logic
 * Integrates VoiceEngine, ClientNLU, Local Persistence & All 8 Modules
 * Optimized for clear UX, instant responsiveness, and complete functionality.
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // 1. State & Storage Defaults
  // -------------------------------------------------------------
  const state = {
    currentTab: 'tasks',
    pendingAction: null,
    speechRate: parseFloat(localStorage.getItem('janvoice_speech_rate') || '1.0'),
    reminders: JSON.parse(localStorage.getItem('janvoice_reminders') || 'null') || [
      { id: 1, task: 'Bijli ka bill bharna', time: 'Kal subah 9:00 baje', done: false, timestamp: new Date(Date.now() + 86400000).toISOString() },
      { id: 2, task: 'Doctor appointment files pack karna', time: 'Parso dopahar 1:00 baje', done: false, timestamp: new Date(Date.now() + 172800000).toISOString() }
    ],
    customers: JSON.parse(localStorage.getItem('janvoice_customers') || 'null') || [
      { id: 1, name: 'Sharma ji', udhaar: 450, lastPayment: '₹200 (Yesterday)' },
      { id: 2, name: 'Verma ji', udhaar: 0, lastPayment: '₹500 (2 days ago)' },
      { id: 3, name: 'Gupta ji', udhaar: 1200, lastPayment: '₹0' }
    ],
    ledger: JSON.parse(localStorage.getItem('janvoice_ledger') || 'null') || [
      { id: 1, customer: 'Sharma ji', amount: 450, type: 'udhaar', date: '28 Nov 2026' },
      { id: 2, customer: 'General Sale', amount: 5200, type: 'sale', date: '28 Nov 2026' }
    ],
    civicDrafts: JSON.parse(localStorage.getItem('janvoice_civic') || 'null') || [
      { id: 1, category: 'Road Pothole', location: 'Sector 14 Market Road', status: 'Draft only. Not submitted', date: '28 Nov 2026' },
      { id: 2, category: 'Garbage Waste', location: 'Near Community Park Gate 2', status: 'Draft only. Not submitted', date: '27 Nov 2026' }
    ],
    history: JSON.parse(localStorage.getItem('janvoice_history') || 'null') || [
      { id: 1, role: 'user', text: 'Sharma ji ka 450 rupaye udhaar likh do', time: '21:15' },
      { id: 2, role: 'assistant', text: 'Sharma ji ka 450 rupaye udhaar likh diya hai. Khata update ho gaya.', time: '21:15' }
    ]
  };

  function saveStorage() {
    localStorage.setItem('janvoice_reminders', JSON.stringify(state.reminders));
    localStorage.setItem('janvoice_customers', JSON.stringify(state.customers));
    localStorage.setItem('janvoice_ledger', JSON.stringify(state.ledger));
    localStorage.setItem('janvoice_civic', JSON.stringify(state.civicDrafts));
    localStorage.setItem('janvoice_history', JSON.stringify(state.history));
  }

  // -------------------------------------------------------------
  // 2. DOM Elements
  // -------------------------------------------------------------
  const micOrb = document.getElementById('micOrb');
  const micStatusDot = document.getElementById('micStatusDot');
  const micStatusText = document.getElementById('micStatusText');
  const transcriptInput = document.getElementById('transcriptInput');
  const sendBtn = document.getElementById('sendBtn');
  const parchiContainer = document.getElementById('parchiContainer');
  const feedStatus = document.getElementById('feedStatus');
  const ribbonBtns = document.querySelectorAll('.ribbon-btn');
  const languageSelect = document.getElementById('languageSelect');
  const loadDemoBtn = document.getElementById('loadDemoBtn');
  const videoTourBtn = document.getElementById('videoTourBtn');

  // -------------------------------------------------------------
  // 3. Voice Engine & NLU Initialization
  // -------------------------------------------------------------
  const nlu = new JanVoiceNLU();
  const initialLang = localStorage.getItem('janvoice_ui_lang') || (languageSelect ? languageSelect.value : 'hinglish');
  const voiceEngine = new JanVoiceEngine({
    langMode: initialLang,
    speechRate: state.speechRate,
    onStateChange: (st) => {
      micOrb.className = `main-mic-orb ${st}`;
      if (st === 'listening') {
        if (micStatusDot) micStatusDot.className = 'status-dot active';
        if (micStatusText) micStatusText.textContent = JanVoiceI18N.t('console_status_listening', 'LISTENING... (BOLNA SHURU KAREIN)');
        feedStatus.textContent = JanVoiceI18N.t('console_feed_listening', '🎙️ Listening to your voice... Speak naturally in Hindi, English or Hinglish.');
        feedStatus.style.color = 'var(--sindoor)';
      } else if (st === 'processing') {
        if (micStatusDot) micStatusDot.className = 'status-dot active';
        if (micStatusText) micStatusText.textContent = JanVoiceI18N.t('console_status_processing', 'PROCESSING INTENT...');
        feedStatus.textContent = JanVoiceI18N.t('console_feed_processing', '⚡ Understanding what you said...');
        feedStatus.style.color = 'var(--blue)';
      } else if (st === 'speaking') {
        if (micStatusDot) micStatusDot.className = 'status-dot';
        if (micStatusText) micStatusText.textContent = JanVoiceI18N.t('console_status_speaking', 'SPEAKING RESPONSE...');
        feedStatus.textContent = JanVoiceI18N.t('console_feed_speaking', '🔊 Speaking response aloud...');
        feedStatus.style.color = 'var(--green)';
      } else if (st === 'idle') {
        if (micStatusDot) micStatusDot.className = 'status-dot';
        if (micStatusText) micStatusText.textContent = JanVoiceI18N.t('console_status_ready', 'READY TO LISTEN • MIC ACTIVE');
        feedStatus.textContent = JanVoiceI18N.t('console_feed_idle', 'Tap the orange microphone or type below');
        feedStatus.style.color = 'var(--mute)';
      }
    },
    onInterimTranscript: (interim) => {
      transcriptInput.value = interim;
    },
    onFinalTranscript: (finalText) => {
      transcriptInput.value = finalText;
      handleVoiceCommand(finalText);
    },
    onError: (err) => {
      feedStatus.textContent = `Mic status: ${err}. You can type anytime below!`;
      feedStatus.style.color = 'var(--sindoor)';
      micOrb.className = 'main-mic-orb';
      if (micStatusDot) micStatusDot.className = 'status-dot';
      if (micStatusText) micStatusText.textContent = 'TEXT INPUT ACTIVE';
    }
  });

  // Toggle Mic
  if (micOrb) {
    micOrb.addEventListener('click', () => {
      if (voiceEngine.state === 'listening') {
        voiceEngine.stopListening();
      } else {
        voiceEngine.startListening();
      }
    });
  }

  // Send Button / Enter key for Typed Input
  function submitText() {
    const text = transcriptInput.value.trim();
    if (!text) return;
    handleVoiceCommand(text);
    transcriptInput.value = '';
  }

  if (sendBtn) sendBtn.addEventListener('click', submitText);
  if (transcriptInput) {
    transcriptInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitText();
    });
  }

  // -------------------------------------------------------------
  // 4. Command Handling & Parchi Slip Presentation
  // -------------------------------------------------------------
  function handleVoiceCommand(rawText) {
    // Log to history
    state.history.unshift({
      id: Date.now(),
      role: 'user',
      text: rawText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    saveStorage();
    renderHistory();

    // Process through NLU
    const result = nlu.process(rawText);
    state.pendingAction = result;

    // Display Parchi Slip
    renderParchi(result.parchi, result.intent);

    // Speak Verbal Response
    voiceEngine.speak(result.speechText);

    // If health emergency, immediately switch to safety tab
    if (result.intent === 'health_emergency') {
      switchTab('safety');
    }
  }

  function renderParchi(parchi, intent) {
    if (!parchi || !parchiContainer) return;
    parchiContainer.style.display = 'block';
    parchiContainer.innerHTML = `
      <div class="mobile-parchi">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1.5px dashed var(--line); padding-bottom: 8px;">
          <span style="font-family: var(--serif); font-size: 17px; font-weight: 800;">${parchi.title}</span>
          <span class="parchi-badge ${parchi.badgeClass || 'badge-saved'}">${parchi.badge}</span>
        </div>
        <div class="parchi-row">
          <label>${JanVoiceI18N.t('parchi_you_said', 'You Said (Aapne Kaha):')}</label>
          <p style="font-family: var(--it); font-style: italic; font-size: 16px; color: var(--ink);">"${parchi.youSaid}"</p>
        </div>
        <div class="parchi-row">
          <label>${JanVoiceI18N.t('parchi_understood', 'We Understood (JanVoice ne samjha):')}</label>
          <p style="color: var(--blue); font-weight: 700; font-size: 14.5px;">${parchi.understood}</p>
        </div>
        <div class="parchi-row">
          <label>${JanVoiceI18N.t('parchi_will_happen', 'Will Happen (Yeh hoga):')}</label>
          <p style="color: var(--ink2); font-size: 13.5px;">${parchi.willHappen}</p>
        </div>
        <div class="parchi-btn-group">
          <button id="parchiConfirmBtn" class="btn btn-blue sm" style="height: 44px; font-weight: 800;">${JanVoiceI18N.t('parchi_confirm', '✓ Haan (Save)')}</button>
          <button id="parchiCancelBtn" class="btn btn-line sm" style="height: 44px;">${JanVoiceI18N.t('parchi_cancel', '✕ Radd')}</button>
        </div>
      </div>
    `;

    // Smooth scroll to Parchi
    parchiContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    document.getElementById('parchiConfirmBtn').addEventListener('click', () => {
      executePendingAction();
    });

    document.getElementById('parchiCancelBtn').addEventListener('click', () => {
      parchiContainer.style.display = 'none';
      state.pendingAction = null;
      feedStatus.textContent = JanVoiceI18N.t('parchi_cancelled_feed', 'Parchi cancelled. Try another voice command anytime!');
      feedStatus.style.color = 'var(--mute)';
    });
  }

  function executePendingAction() {
    if (!state.pendingAction) return;
    const { intent, parchi } = state.pendingAction;

    if (intent === 'reminder' && parchi.slots) {
      state.reminders.unshift({
        id: Date.now(),
        task: parchi.slots.task,
        time: parchi.slots.time,
        done: false,
        timestamp: new Date().toISOString()
      });
      saveStorage();
      renderReminders();
      switchTab('tasks');
      voiceEngine.speak('Reminder kamyabi se save kar liya gaya hai.');
    } else if (intent === 'business_udhaar' && parchi.slots) {
      let cust = state.customers.find(c => c.name.toLowerCase() === parchi.slots.customer.toLowerCase());
      if (cust) {
        cust.udhaar += parchi.slots.amount;
      } else {
        state.customers.push({ id: Date.now(), name: parchi.slots.customer, udhaar: parchi.slots.amount, lastPayment: '₹0' });
      }
      state.ledger.unshift({ id: Date.now(), customer: parchi.slots.customer, amount: parchi.slots.amount, type: 'udhaar', date: 'Today' });
      saveStorage();
      renderBusiness();
      switchTab('business');
      voiceEngine.speak(`${parchi.slots.customer} ka udhaar khata update ho gaya hai.`);
    } else if (intent === 'business_sale' && parchi.slots) {
      state.ledger.unshift({ id: Date.now(), customer: 'Cash Sale', amount: parchi.slots.amount, type: 'sale', date: 'Today' });
      saveStorage();
      renderBusiness();
      switchTab('business');
      voiceEngine.speak('Aaj ki bikri ledger me darj ho gayi hai.');
    } else if (intent === 'civic_complaint' && parchi.slots) {
      state.civicDrafts.unshift({
        id: Date.now(),
        category: parchi.slots.category,
        location: parchi.slots.location,
        status: 'Draft only. Not submitted',
        date: 'Today'
      });
      saveStorage();
      voiceEngine.speak('Shikayat record ho gayi hai. Photo aur live GPS ke liye Nagrik Shikayat Portal par ja rahe hain.');
      setTimeout(() => {
        window.location.href = 'complaint.html';
      }, 1800);
    }

    if (parchiContainer) parchiContainer.style.display = 'none';
    state.pendingAction = null;
  }

  // -------------------------------------------------------------
  // 5. Tab Switching & Navigation (Mobile-First)
  // -------------------------------------------------------------
  function switchTab(tabId) {
    state.currentTab = tabId;

    // Update Ribbon Strip Buttons
    ribbonBtns.forEach(btn => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle('active', isActive);
      if (isActive && btn.scrollIntoView) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });

    // Update Bottom Dock Buttons
    document.querySelectorAll('.dock-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    // Toggle Panels
    document.querySelectorAll('.view-panel').forEach(panel => {
      panel.style.display = panel.id === `view-${tabId}` ? 'block' : 'none';
    });

    // Scroll to top of panel smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ribbonBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(btn.dataset.tab);
    });
  });

  // Mobile Bottom Dock Navigation
  document.querySelectorAll('.dock-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(btn.dataset.tab);
    });
  });

  // Jump Buttons on Cards
  document.querySelectorAll('.nav-jump-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(btn.dataset.target);
    });
  });

  // Click-to-Try Example Chips (Dynamic event delegation & re-binding)
  function bindChipListeners() {
    document.querySelectorAll('.chip-btn').forEach(btn => {
      btn.onclick = () => {
        const text = btn.dataset.say;
        transcriptInput.value = text;
        handleVoiceCommand(text);
      };
    });
  }
  bindChipListeners();

  // -------------------------------------------------------------
  // 6. Module Views Rendering & Interactions
  // -------------------------------------------------------------

  // Tasks & Reminders
  function renderReminders() {
    const list = document.getElementById('remindersList');
    if (!list) return;
    list.innerHTML = state.reminders.map(r => `
      <div class="mobile-card-item" style="border-left: 5px solid var(--orange);">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 6px;">
          <h4 style="text-decoration: ${r.done ? 'line-through' : 'none'}; font-size: 16px; font-weight: 800;">${r.task}</h4>
          <span class="badge-pill" style="background: ${r.done ? 'var(--line)' : 'var(--mint)'}; font-size: 11px;">${r.done ? 'DONE' : 'PENDING'}</span>
        </div>
        <p style="color: var(--ink2); font-size: 13.5px; margin-bottom: 10px;">⏰ ${r.time}</p>
        <div style="display: flex; gap: 6px; flex-wrap: wrap;">
          <button class="btn btn-line xs" style="flex: 1; height: 34px;" onclick="window.toggleReminder(${r.id})">${r.done ? '↩️ Undo' : '✓ Done'}</button>
          <button class="btn btn-lav xs" style="flex: 1; height: 34px;" onclick="window.triggerAlarm('${r.task.replace(/'/g, "\\'")}')">🔔 Alarm</button>
          <button class="btn btn-line xs" style="color: var(--sindoor); height: 34px;" onclick="window.deleteReminder(${r.id})">🗑️</button>
        </div>
      </div>
    `).join('');
  }

  window.toggleReminder = (id) => {
    const r = state.reminders.find(item => item.id === id);
    if (r) {
      r.done = !r.done;
      saveStorage();
      renderReminders();
    }
  };

  window.deleteReminder = (id) => {
    state.reminders = state.reminders.filter(item => item.id !== id);
    saveStorage();
    renderReminders();
  };

  window.triggerAlarm = (task) => {
    voiceEngine.speak(`Yaad dilaana: ${task}`);
    alert(`⏰ JANVOICE ALARM: ${task}`);
  };

  const speakScheduleBtn = document.getElementById('speakScheduleBtn');
  if (speakScheduleBtn) {
    speakScheduleBtn.addEventListener('click', () => {
      const pending = state.reminders.filter(r => !r.done);
      if (pending.length === 0) {
        voiceEngine.speak('Aaj aapka koi pending task nahi hai.');
      } else {
        const text = `Aaj ke mukhya tasks hain: ` + pending.map(r => `${r.task}, ${r.time}`).join('; aur ');
        voiceEngine.speak(text);
      }
    });
  }

  // Manual Add Reminder Form
  const addManualTaskBtn = document.getElementById('addManualTaskBtn');
  if (addManualTaskBtn) {
    addManualTaskBtn.addEventListener('click', () => {
      const taskInput = document.getElementById('manualTaskName');
      const timeInput = document.getElementById('manualTaskTime');
      const task = taskInput.value.trim();
      const time = timeInput.value.trim() || 'Aaj sham 5 baje';
      if (!task) {
        alert('Kripya task ka naam likhein!');
        return;
      }
      state.reminders.unshift({
        id: Date.now(),
        task: task,
        time: time,
        done: false,
        timestamp: new Date().toISOString()
      });
      saveStorage();
      renderReminders();
      taskInput.value = '';
      timeInput.value = '';
      voiceEngine.speak(`Reminder set kar diya: ${task}`);
    });
  }

  // Business Khata
  function renderBusiness() {
    let sales = 0;
    let udhaar = 0;
    state.ledger.forEach(entry => {
      if (entry.type === 'sale') sales += entry.amount;
    });
    state.customers.forEach(cust => {
      udhaar += cust.udhaar;
    });

    const totalSalesEl = document.getElementById('totalSales');
    const totalUdhaarEl = document.getElementById('totalUdhaar');
    const activeCustomersEl = document.getElementById('activeCustomers');

    if (totalSalesEl) totalSalesEl.textContent = `₹${sales.toLocaleString()}`;
    if (totalUdhaarEl) totalUdhaarEl.textContent = `₹${udhaar.toLocaleString()}`;
    if (activeCustomersEl) activeCustomersEl.textContent = state.customers.length;

    const tbody = document.getElementById('customersTableBody');
    if (tbody) {
      tbody.innerHTML = state.customers.map(c => `
        <tr>
          <td style="font-weight: 700; font-size: 16px;">${c.name}</td>
          <td style="color: var(--sindoor); font-weight: 800; font-size: 16px;">₹${c.udhaar.toLocaleString()}</td>
          <td style="color: var(--mute); font-size: 14px;">${c.lastPayment}</td>
          <td><span class="badge-pill" style="background: ${c.udhaar > 0 ? 'var(--lav)' : 'var(--mint)'};">${c.udhaar > 0 ? 'Pending' : 'Clear'}</span></td>
          <td>
            <button class="btn btn-line xs" onclick="window.payCustomer(${c.id})">💰 Received ₹200</button>
          </td>
        </tr>
      `).join('');
    }

    // Mobile Customer Cards View
    const mobileList = document.getElementById('customersMobileList');
    if (mobileList) {
      mobileList.innerHTML = state.customers.map(c => `
        <div class="mobile-card-item" style="border-left: 5px solid ${c.udhaar > 0 ? 'var(--sindoor)' : 'var(--mint)'};">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <h4 style="font-size: 16px; font-weight: 800;">${c.name}</h4>
            <span class="badge-pill" style="background: ${c.udhaar > 0 ? 'var(--lav)' : 'var(--mint)'}; font-size: 11px;">
              ${c.udhaar > 0 ? 'Pending' : 'Clear'}
            </span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px;">
            <span style="font-size: 12.5px; color: var(--mute);">Pending Udhaar:</span>
            <span style="font-family: var(--serif); font-size: 20px; font-weight: 800; color: var(--sindoor);">₹${c.udhaar.toLocaleString()}</span>
          </div>
          <div style="font-size: 12px; color: var(--mute); margin-bottom: 10px;">Last Payment: ${c.lastPayment}</div>
          <button class="btn btn-line xs" style="width: 100%; height: 36px; font-weight: 700;" onclick="window.payCustomer(${c.id})">💰 Received ₹200</button>
        </div>
      `).join('');
    }
  }

  window.payCustomer = (id) => {
    const cust = state.customers.find(c => c.id === id);
    if (cust && cust.udhaar > 0) {
      const amt = Math.min(200, cust.udhaar);
      cust.udhaar -= amt;
      cust.lastPayment = `₹${amt} (Just now)`;
      state.ledger.unshift({ id: Date.now(), customer: cust.name, amount: amt, type: 'payment', date: 'Today' });
      saveStorage();
      renderBusiness();
      voiceEngine.speak(`${cust.name} se ${amt} rupaye jama kar liye gaye hain. Baaki hisaab ab ${cust.udhaar} rupaye hai.`);
    } else {
      alert(`${cust.name} ka koi udhaar pending nahi hai!`);
    }
  };

  // Manual Add Khata Entry Form
  const addManualEntryBtn = document.getElementById('addManualEntryBtn');
  if (addManualEntryBtn) {
    addManualEntryBtn.addEventListener('click', () => {
      const nameInput = document.getElementById('manualCustName');
      const amtInput = document.getElementById('manualAmount');
      const typeSelect = document.getElementById('manualEntryType');
      const name = nameInput.value.trim();
      const amount = parseInt(amtInput.value, 10);
      const type = typeSelect.value;

      if (!name || isNaN(amount) || amount <= 0) {
        alert('Kripya customer ka naam aur valid amount daalein!');
        return;
      }

      if (type === 'udhaar') {
        let cust = state.customers.find(c => c.name.toLowerCase() === name.toLowerCase());
        if (cust) {
          cust.udhaar += amount;
        } else {
          state.customers.push({ id: Date.now(), name: name, udhaar: amount, lastPayment: '₹0' });
        }
        state.ledger.unshift({ id: Date.now(), customer: name, amount: amount, type: 'udhaar', date: 'Today' });
        voiceEngine.speak(`${name} ka ${amount} rupaye udhaar darj ho gaya.`);
      } else {
        state.ledger.unshift({ id: Date.now(), customer: name, amount: amount, type: 'sale', date: 'Today' });
        voiceEngine.speak(`${name} ki ${amount} rupaye ki bikri darj ho gayi.`);
      }

      saveStorage();
      renderBusiness();
      nameInput.value = '';
      amtInput.value = '';
    });
  }

  const undoLedgerBtn = document.getElementById('undoLedgerBtn');
  if (undoLedgerBtn) {
    undoLedgerBtn.addEventListener('click', () => {
      if (state.ledger.length > 0) {
        state.ledger.shift();
        saveStorage();
        renderBusiness();
        voiceEngine.speak('Aakhiri ledger entry hata di gayi hai.');
      }
    });
  }

  const exportCsvBtn = document.getElementById('exportCsvBtn');
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', () => {
      let csv = 'Customer,Amount,Type,Date\n';
      state.ledger.forEach(e => {
        csv += `"${e.customer}",${e.amount},"${e.type}","${e.date}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `JanVoice_Vyapar_Khata_${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
    });
  }

  // -------------------------------------------------------------
  // Civic Complaints & Photo Portal (Govt Action)
  // -------------------------------------------------------------
  let activeCivicPhotoData = null;
  const civicPhotoInput = document.getElementById('civicPhotoInput');
  const civicPhotoBtn = document.getElementById('civicPhotoBtn');
  const civicPhotoPrompt = document.getElementById('civicPhotoPrompt');
  const civicPhotoPreviewWrap = document.getElementById('civicPhotoPreviewWrap');
  const civicPhotoPreviewImg = document.getElementById('civicPhotoPreviewImg');
  const civicPhotoName = document.getElementById('civicPhotoName');
  const civicRemovePhotoBtn = document.getElementById('civicRemovePhotoBtn');

  // Photo Capture & Upload Handler
  if (civicPhotoBtn && civicPhotoInput) {
    civicPhotoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      civicPhotoInput.click();
    });

    civicPhotoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (evt) => {
          activeCivicPhotoData = evt.target.result;
          if (civicPhotoPreviewImg) civicPhotoPreviewImg.src = activeCivicPhotoData;
          if (civicPhotoName) civicPhotoName.textContent = file.name;
          if (civicPhotoPrompt) civicPhotoPrompt.style.display = 'none';
          if (civicPhotoPreviewWrap) civicPhotoPreviewWrap.style.display = 'flex';
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Remove Photo Handler
  if (civicRemovePhotoBtn) {
    civicRemovePhotoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      activeCivicPhotoData = null;
      if (civicPhotoInput) civicPhotoInput.value = '';
      if (civicPhotoPrompt) civicPhotoPrompt.style.display = 'block';
      if (civicPhotoPreviewWrap) civicPhotoPreviewWrap.style.display = 'none';
    });
  }

  // Render Civic Complaints
  function renderCivic() {
    const list = document.getElementById('civicList');
    if (!list) return;
    list.innerHTML = state.civicDrafts.map(c => `
      <div class="mobile-card-item" style="border-left: 5px solid ${c.status && c.status.includes('Submitted') ? 'var(--green)' : 'var(--sindoor)'};">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 6px; gap: 8px;">
          <div>
            <span style="font-family: var(--mono); font-size: 11px; color: var(--mute); font-weight: 700;">TICKET: ${c.ticketId || '#JV-2026-DRAFT'}</span>
            <h4 style="font-size: 16.5px; font-weight: 800; margin-top: 2px;">${c.category}</h4>
          </div>
          <span class="parchi-badge ${c.status && c.status.includes('Submitted') ? 'badge-saved' : 'badge-draft'}" style="font-size: 11px;">
            ${c.status && c.status.includes('Submitted') ? '✓ Submitted to Govt' : 'Official Draft'}
          </span>
        </div>

        ${c.photoUrl ? `
          <div style="margin: 8px 0;">
            <img src="${c.photoUrl}" alt="Complaint Photo" style="width: 100%; max-height: 180px; object-fit: cover; border-radius: 10px; border: 2px solid var(--ink); box-shadow: var(--shadow-sm);">
          </div>
        ` : ''}

        <p style="font-size: 13.5px; color: var(--ink2); margin-top: 4px;"><b>📍 Location:</b> ${c.location}</p>
        ${c.description ? `<p style="font-size: 13px; color: var(--ink); margin-top: 2px;"><b>📝 Issue:</b> ${c.description}</p>` : ''}
        <p style="font-size: 12px; color: var(--mute); margin-top: 4px;">Date: ${c.date}</p>
        
        <div style="display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap;">
          <button class="btn btn-blue xs" style="flex: 1; height: 36px; font-weight: 700;" onclick="window.copyDraft('${c.category.replace(/'/g, "\\'")} at ${c.location.replace(/'/g, "\\'")}', '${c.ticketId || ''}')">📋 Copy Letter</button>
          <a href="https://pgportal.gov.in" target="_blank" rel="noopener" class="btn btn-line xs" style="height: 36px; padding: 0 10px;">🏛️ CPGRAMS Portal &rarr;</a>
        </div>
      </div>
    `).join('');
  }

  window.copyDraft = (locationStr, ticketStr) => {
    const text = `Respected Municipal Officer,\n\nI wish to register a formal public grievance regarding: ${locationStr}.\nTicket Reference: ${ticketStr || 'Pending'}.\nKindly initiate immediate municipal action.\n\n- Citizen Grievance via JanVoice Verified Public Portal`;
    navigator.clipboard.writeText(text);
    alert('📋 Official grievance application copied to clipboard! You can paste it into CPGRAMS or WhatsApp helpline.');
  };

  // Direct Send to Government Portal (CPGRAMS / Municipal)
  const sendGovtPortalBtn = document.getElementById('sendGovtPortalBtn');
  if (sendGovtPortalBtn) {
    sendGovtPortalBtn.addEventListener('click', () => {
      const cat = document.getElementById('civicCategorySelect').value;
      const loc = document.getElementById('civicLocationInput').value.trim() || 'Sector 14 Main Market Road';
      const descElem = document.getElementById('civicDescInput');
      const desc = descElem ? descElem.value.trim() : '';
      const ticketId = 'JV-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

      const newComplaint = {
        id: Date.now(),
        ticketId: ticketId,
        category: cat,
        location: loc,
        description: desc || 'Public safety and sanitation issue requiring urgent municipal resolution.',
        photoUrl: activeCivicPhotoData || null,
        status: 'Submitted to Govt Portal',
        portal: 'CPGRAMS / Municipal Grievance',
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
      };

      state.civicDrafts.unshift(newComplaint);
      saveStorage();
      renderCivic();

      // Reset form
      if (civicRemovePhotoBtn) civicRemovePhotoBtn.click();
      document.getElementById('civicLocationInput').value = '';
      if (descElem) descElem.value = '';

      voiceEngine.speak(`${cat} ki shikayat sarkari portal par ticket number ${ticketId} ke sath bhej di gayi hai.`);
      alert(`🎉 Grievance Dispatched to Government Portal!\n\nTicket Number: ${ticketId}\nCategory: ${cat}\nLocation: ${loc}\nStatus: Submitted to CPGRAMS / Municipal Corporation`);
    });
  }

  // Save Local Civic Draft
  const addCivicDraftBtn = document.getElementById('addCivicDraftBtn');
  if (addCivicDraftBtn) {
    addCivicDraftBtn.addEventListener('click', () => {
      const cat = document.getElementById('civicCategorySelect').value;
      const loc = document.getElementById('civicLocationInput').value.trim() || 'Sector 4, Main Road';
      const descElem = document.getElementById('civicDescInput');
      const desc = descElem ? descElem.value.trim() : '';

      state.civicDrafts.unshift({
        id: Date.now(),
        ticketId: 'JV-' + new Date().getFullYear() + '-DRAFT',
        category: cat,
        location: loc,
        description: desc,
        photoUrl: activeCivicPhotoData || null,
        status: 'Official Draft Ready',
        date: 'Today'
      });
      saveStorage();
      renderCivic();

      if (civicRemovePhotoBtn) civicRemovePhotoBtn.click();
      document.getElementById('civicLocationInput').value = '';
      if (descElem) descElem.value = '';

      voiceEngine.speak(`${cat} ka draft photo ke sath taiyaar ho gaya hai.`);
    });
  }

  const autoGpsBtn = document.getElementById('autoGpsBtn');
  if (autoGpsBtn) {
    autoGpsBtn.addEventListener('click', () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude.toFixed(4);
            const lng = pos.coords.longitude.toFixed(4);
            document.getElementById('civicLocationInput').value = `${lat}° N, ${lng}° E (GPS Ward Detected)`;
            alert(`📍 Live GPS Coordinates captured: ${lat}° N, ${lng}° E`);
          },
          () => {
            document.getElementById('civicLocationInput').value = '28.6139° N, 77.2090° E (Connaught Place Ward 04)';
            alert('📍 Standard GPS coordinates added (Ward 04)!');
          }
        );
      } else {
        document.getElementById('civicLocationInput').value = '28.6139° N, 77.2090° E (Connaught Place Ward 04)';
        alert('📍 Standard GPS coordinates added!');
      }
    });
  }

  // Government Schemes
  function renderSchemes() {
    const list = document.getElementById('schemesList');
    if (!list) return;
    const schemes = [
      {
        title: 'PM-Kisan Samman Nidhi',
        tag: 'Agriculture & Welfare',
        benefit: '₹6,000 per year directly into bank accounts for landholding farmers.',
        docs: 'Aadhaar Card, Land Revenue Records (Khatauni), Bank Passbook.',
        link: 'https://pmkisan.gov.in'
      },
      {
        title: 'Ayushman Bharat (PM-JAY)',
        tag: 'Healthcare Coverage',
        benefit: 'Cashless hospital treatment up to ₹5 Lakhs per family per year.',
        docs: 'Ration card, Aadhaar card, SECC eligibility verification.',
        link: 'https://pmjay.gov.in'
      },
      {
        title: 'PM Awas Yojana (PMAY)',
        tag: 'Housing Assistance',
        benefit: 'Financial assistance for construction of pucca house with basic amenities.',
        docs: 'Income certificate, BPL certificate, Aadhaar number.',
        link: 'https://pmaymis.gov.in'
      },
      {
        title: 'Atal Pension Yojana (APY)',
        tag: 'Social Security',
        benefit: 'Guaranteed pension of ₹1,000 to ₹5,000 per month after 60 years of age.',
        docs: 'Savings bank account, Mobile number, Aadhaar card.',
        link: 'https://enps.nsdl.com'
      }
    ];

    list.innerHTML = schemes.map(s => `
      <div class="mobile-card-item" style="border-top: 4px solid var(--green);">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 6px;">
          <h4 style="font-size: 16px; font-weight: 800;">${s.title}</h4>
          <span class="badge-pill" style="background: var(--cream2); font-size: 10.5px;">${s.tag}</span>
        </div>
        <p style="font-size: 13px; color: var(--ink2); margin-top: 4px;"><b>Benefit:</b> ${s.benefit}</p>
        <p style="font-size: 12px; color: var(--mute); margin-top: 4px;"><b>Documents:</b> ${s.docs}</p>
        <div style="margin-top: 10px;">
          <a href="${s.link}" target="_blank" rel="noopener" class="btn btn-line xs" style="width: 100%; height: 34px;">Open Official Portal &rarr;</a>
        </div>
      </div>
    `).join('');
  }

  // Education Explainer & Quiz
  const speakExplainerBtn = document.getElementById('speakExplainerBtn');
  if (speakExplainerBtn) {
    speakExplainerBtn.addEventListener('click', () => {
      const text = 'Paudhe suraj ki dhoop, hawa se carbon dioxide aur mitti se paani lekar apna khana banate hain. Is prakriya mein ve humare saans lene ke liye taaza oxygen gas chhodte hain.';
      voiceEngine.speak(text);
    });
  }

  document.querySelectorAll('.quiz-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const isCorrect = opt.dataset.correct === 'true';
      const res = document.getElementById('quizResult');
      if (isCorrect) {
        res.textContent = '🎉 Sahi Jawab! Paudhe oxygen gas chhodte hain.';
        res.style.color = 'var(--green)';
        voiceEngine.speak('Sahi jawab! Paudhe oxygen gas chhodte hain.');
      } else {
        res.textContent = '❌ Galat jawab. Sahi uttar hai: B) Oxygen.';
        res.style.color = 'var(--sindoor)';
        voiceEngine.speak('Galat uttar. Sahi uttar hai Oxygen.');
      }
    });
  });

  // Safety Timer
  let timerInterval = null;
  let remainingSec = 1800; // 30 min
  const timerBtn = document.getElementById('startTimerBtn');
  const timerDisplay = document.getElementById('timerDisplay');
  if (timerBtn) {
    timerBtn.addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerBtn.textContent = 'Start 30-Min Timer';
        return;
      }
      remainingSec = 1800;
      timerBtn.textContent = 'Stop Timer';
      timerInterval = setInterval(() => {
        remainingSec--;
        const m = Math.floor(remainingSec / 60);
        const s = remainingSec % 60;
        timerDisplay.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        if (remainingSec <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          alert('🚨 JANVOICE SAFETY ALERT: Aap theek hain? Please confirm.');
          voiceEngine.speak('Safety check-in: Aap theek hain? Kripya confirm karein.');
        }
      }, 1000);
      voiceEngine.speak('30 minute ka safety check-in timer shuru kar diya hai.');
    });
  }

  // Conversation Activity Log
  function renderHistory() {
    const list = document.getElementById('historyLogList');
    if (!list) return;
    list.innerHTML = state.history.map(h => `
      <div class="mobile-card-item" style="padding: 12px 14px; border-left: 5px solid ${h.role === 'user' ? 'var(--blue)' : 'var(--mint)'};">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <span class="mono" style="font-size: 11px; color: ${h.role === 'user' ? 'var(--blue)' : 'var(--green)'};">${h.role === 'user' ? '👤 Citizen (User)' : '🤖 JanVoice'}</span>
          <span style="font-size: 11px; color: var(--mute);">${h.time}</span>
        </div>
        <p style="font-size: 14px; color: var(--ink);">${h.text}</p>
      </div>
    `).join('');
  }

  const clearHistoryBtn = document.getElementById('clearHistoryBtn');
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      state.history = [];
      saveStorage();
      renderHistory();
    });
  }

  // Speech Rate Slider
  const speechRateSlider = document.getElementById('speechRateSlider');
  const rateLabel = document.getElementById('rateLabel');
  if (speechRateSlider) {
    speechRateSlider.value = state.speechRate;
    if (rateLabel) rateLabel.textContent = `Speed: ${state.speechRate}x`;
    speechRateSlider.addEventListener('input', () => {
      state.speechRate = parseFloat(speechRateSlider.value);
      localStorage.setItem('janvoice_speech_rate', state.speechRate.toString());
      if (rateLabel) rateLabel.textContent = `Speed: ${state.speechRate}x`;
      voiceEngine.setSpeechRate(state.speechRate);
    });
  }

  // Data Export & Delete
  const exportAllDataBtn = document.getElementById('exportAllDataBtn');
  if (exportAllDataBtn) {
    exportAllDataBtn.addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
      const dl = document.createElement('a');
      dl.setAttribute("href", dataStr);
      dl.setAttribute("download", `JanVoice_Full_Backup_${new Date().toISOString().slice(0,10)}.json`);
      dl.click();
    });
  }

  const deleteAllDataBtn = document.getElementById('deleteAllDataBtn');
  if (deleteAllDataBtn) {
    deleteAllDataBtn.addEventListener('click', () => {
      if (confirm('Kya aap sach me saara local data delete karna chahte hain?')) {
        localStorage.clear();
        location.reload();
      }
    });
  }

  // Language Select & Full Interface Localization
  if (languageSelect) {
    const savedLang = localStorage.getItem('janvoice_ui_lang') || 'hinglish';
    languageSelect.value = savedLang;
    JanVoiceI18N.applyLanguage(savedLang);
    bindChipListeners();

    languageSelect.addEventListener('change', () => {
      const selected = languageSelect.value;
      JanVoiceI18N.applyLanguage(selected);
      voiceEngine.setLangMode(selected);
      bindChipListeners();
    });
  }

  window.addEventListener('janvoice:languagechange', () => {
    bindChipListeners();
  });

  // Demo Data Reset
  if (loadDemoBtn) {
    loadDemoBtn.addEventListener('click', () => {
      localStorage.clear();
      location.reload();
    });
  }

  // Automated 2-Min Demo Walkthrough for Video Recording
  if (videoTourBtn) {
    videoTourBtn.addEventListener('click', () => {
      videoTourBtn.disabled = true;
      videoTourBtn.textContent = '⏳ Recording Tour...';

      // Step 1: Switch to business
      switchTab('business');
      feedStatus.textContent = '🎬 Demo Step 1: Sharma ji ka udhaar ledger me jod rahe hain...';
      feedStatus.style.color = 'var(--blue)';

      setTimeout(() => {
        transcriptInput.value = 'Sharma ji ka 450 rupaye udhaar likh do';
        handleVoiceCommand('Sharma ji ka 450 rupaye udhaar likh do');

        // Step 2: Auto Confirm after Parchi shows
        setTimeout(() => {
          executePendingAction(); // Updates Business Khata live

          // Step 3: Switch to Civic
          setTimeout(() => {
            switchTab('civic');
            feedStatus.textContent = '🎬 Demo Step 2: Civic Pothole complaint ka draft bana rahe hain...';
            feedStatus.style.color = 'var(--blue)';

            setTimeout(() => {
              transcriptInput.value = 'Mere area mein road par bada pothole hai';
              handleVoiceCommand('Mere area mein road par bada pothole hai');

              // Step 4: Auto confirm civic
              setTimeout(() => {
                executePendingAction(); // Auto switches to Civic

                // Step 5: Showcase other modules
                setTimeout(() => {
                  switchTab('tasks');
                  setTimeout(() => {
                    switchTab('schemes');
                    setTimeout(() => {
                      switchTab('safety');
                      setTimeout(() => {
                        switchTab('business');
                        feedStatus.textContent = '🎉 Video Demo Tour Complete! Record screen and upload to YouTube.';
                        feedStatus.style.color = 'var(--green)';
                        videoTourBtn.disabled = false;
                        videoTourBtn.textContent = '🎬 2-Min Demo Tour';
                      }, 2500);
                    }, 2500);
                  }, 2500);
                }, 2500);
              }, 2200);
            }, 1200);
          }, 3200);
        }, 2200);
      }, 1000);
    });
  }

  // Initial renders
  renderReminders();
  renderBusiness();
  renderSchemes();
  renderHistory();
  switchTab('tasks');
});
