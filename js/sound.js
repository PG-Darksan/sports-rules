/* ==========================================================================
   Web Audio API Sound Effects (Whistle / Correct / Wrong / Fanfare)
   No external audio files required; respects user mute toggle.
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY = "sporuru.sound.v1";
  let ctx = null;
  let enabled = true;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "off") enabled = false;
  } catch (_) {}

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function isEnabled() {
    return enabled;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
    } catch (_) {}
    if (enabled) playClick();
  }

  function playClick() {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  function playWhistle() {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const lfo = audio.createOscillator();
    const lfoGain = audio.createGain();
    const gain = audio.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(2680, now);
    osc.frequency.linearRampToValueAtTime(2840, now + 0.08);
    osc.frequency.setValueAtTime(2760, now + 0.24);

    // Subtle pea-whistle trill
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(36, now);
    lfoGain.gain.setValueAtTime(85, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.025);
    gain.gain.setValueAtTime(0.085, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.36);
    lfo.stop(now + 0.36);
  }

  function playCorrect() {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const notes = [587.33, 880.0]; // D5 -> A5
    notes.forEach(function (freq, idx) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const t = now + idx * 0.09;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  function playWrong() {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.linearRampToValueAtTime(165, now + 0.22);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function playFanfare() {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (freq, idx) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const t = now + idx * 0.09;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.32);
    });
  }

  global.SportRules = global.SportRules || {};
  global.SportRules.sound = {
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    playClick: playClick,
    playWhistle: playWhistle,
    playCorrect: playCorrect,
    playWrong: playWrong,
    playFanfare: playFanfare
  };
})(window);
