// audio.js — tiny synthesized sounds, made at runtime with WebAudio.
// No audio files are fetched; silence is fine when sound is unavailable.

(function () {
  'use strict';

  var ctx = null;

  function ensureCtx() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function blip(freq, dur, type, gain) {
    var ac = ensureCtx();
    if (!ac) return;
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.08, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  }

  function playClick() { blip(660, 0.08, 'triangle', 0.06); }
  function playFind() { blip(520, 0.12, 'sine', 0.08); setTimeout(function () { blip(780, 0.16, 'sine', 0.08); }, 90); }
  function playLight() {
    blip(392, 0.2, 'sine', 0.09);
    setTimeout(function () { blip(523, 0.2, 'sine', 0.09); }, 140);
    setTimeout(function () { blip(659, 0.35, 'sine', 0.09); }, 280);
  }

  window.gameAudio = { playClick: playClick, playFind: playFind, playLight: playLight };
})();
