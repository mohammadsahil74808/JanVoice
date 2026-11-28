/**
 * JanVoice Voice Engine
 * Handles Speech-to-Text (STT) via Web Speech API,
 * Text-to-Speech (TTS) via SpeechSynthesis,
 * and AudioContext waveform visualization.
 */

class JanVoiceEngine {
  constructor(options = {}) {
    this.langMode = options.langMode || 'hinglish'; // 'hindi', 'english', 'hinglish', 'auto'
    this.speechRate = options.speechRate || 1.0;
    this.state = 'idle'; // 'idle', 'listening', 'processing', 'speaking', 'error'
    
    // Callbacks
    this.onStateChange = options.onStateChange || (() => {});
    this.onInterimTranscript = options.onInterimTranscript || (() => {});
    this.onFinalTranscript = options.onFinalTranscript || (() => {});
    this.onError = options.onError || (() => {});
    this.onAudioLevel = options.onAudioLevel || (() => {});
    this.onSpeakingWord = options.onSpeakingWord || (() => {});
    
    // Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.isSupported = !!SpeechRecognition;
    this.recognition = null;
    this.synth = window.speechSynthesis;
    
    // Audio Context
    this.audioCtx = null;
    this.analyser = null;
    this.audioStream = null;
    this.animFrameId = null;

    if (this.isSupported) {
      this.initRecognition();
    }
  }

  getLocale() {
    const localeMap = {
      hindi: 'hi-IN',
      hinglish: 'hi-IN',
      english: 'en-IN',
      bengali: 'bn-IN',
      marathi: 'mr-IN',
      telugu: 'te-IN',
      tamil: 'ta-IN',
      gujarati: 'gu-IN',
      urdu: 'ur-IN',
      kannada: 'kn-IN',
      odia: 'or-IN',
      malayalam: 'ml-IN',
      punjabi: 'pa-IN',
      assamese: 'as-IN',
      maithili: 'hi-IN',
      santali: 'hi-IN',
      kashmiri: 'ks-IN',
      nepali: 'ne-NP',
      konkani: 'kok-IN',
      sindhi: 'sd-IN',
      dogri: 'doi-IN',
      bodo: 'hi-IN',
      sanskrit: 'sa-IN'
    };
    return localeMap[this.langMode] || 'hi-IN';
  }

  initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;
    this.recognition.lang = this.getLocale();

    this.recognition.onstart = () => {
      this.setState('listening');
      this.startAudioVisualizer();
    };

    this.recognition.onresult = (event) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }

      if (interim) {
        this.onInterimTranscript(interim);
      }
      if (final) {
        this.setState('processing');
        this.stopAudioVisualizer();
        this.onFinalTranscript(final.trim());
      }
    };

    this.recognition.onerror = (event) => {
      this.stopAudioVisualizer();
      this.setState('error');
      this.onError(event.error);
    };

    this.recognition.onend = () => {
      this.stopAudioVisualizer();
      if (this.state === 'listening') {
        this.setState('idle');
      }
    };
  }

  setState(newState) {
    this.state = newState;
    this.onStateChange(newState);
  }

  setLangMode(mode) {
    this.langMode = mode;
    if (this.recognition) {
      this.recognition.lang = this.getLocale();
    }
  }

  startListening() {
    if (!this.isSupported) {
      this.onError('speech_not_supported');
      return;
    }
    if (this.state === 'speaking') {
      this.stopSpeaking();
    }
    try {
      this.recognition.lang = this.getLocale();
      this.recognition.start();
    } catch (e) {
      // If already started, stop then restart
      try {
        this.recognition.stop();
      } catch (err) {}
      setTimeout(() => {
        try { this.recognition.start(); } catch (err) {}
      }, 200);
    }
  }

  stopListening() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {}
    }
    this.stopAudioVisualizer();
    this.setState('idle');
  }

  async startAudioVisualizer() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      this.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
      const source = this.audioCtx.createMediaStreamSource(this.audioStream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 64;
      source.connect(this.analyser);

      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const update = () => {
        if (this.state !== 'listening') return;
        this.analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const avg = sum / bufferLength;
        this.onAudioLevel(avg / 255);
        this.animFrameId = requestAnimationFrame(update);
      };
      update();
    } catch (e) {
      // Audio visualizer optional fallback
    }
  }

  stopAudioVisualizer() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.audioStream) {
      this.audioStream.getTracks().forEach(track => track.stop());
      this.audioStream = null;
    }
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      try { this.audioCtx.close(); } catch (e) {}
    }
  }

  speak(text, onComplete = null) {
    if (!this.synth) {
      if (onComplete) onComplete();
      return;
    }
    this.stopSpeaking();
    this.setState('speaking');

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = this.speechRate;
    
    // Choose voice
    const voices = this.synth.getVoices();
    let selectedVoice = null;
    
    if (this.langMode === 'hindi') {
      selectedVoice = voices.find(v => v.lang.startsWith('hi')) || 
                      voices.find(v => v.name.includes('Hindi')) ||
                      voices.find(v => v.lang.startsWith('en-IN'));
    } else {
      selectedVoice = voices.find(v => v.lang === 'en-IN') ||
                      voices.find(v => v.name.includes('India')) ||
                      voices.find(v => v.lang.startsWith('en'));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        this.onSpeakingWord(event.charIndex);
      }
    };

    utterance.onend = () => {
      this.setState('idle');
      if (onComplete) onComplete();
    };

    utterance.onerror = () => {
      this.setState('idle');
      if (onComplete) onComplete();
    };

    this.synth.speak(utterance);
  }

  stopSpeaking() {
    if (this.synth) {
      this.synth.cancel();
    }
    if (this.state === 'speaking') {
      this.setState('idle');
    }
  }
}

window.JanVoiceEngine = JanVoiceEngine;
