// main.js — wires the scene, the hotspots, the dialogue box and the satchel
// together, and repaints the canvas whenever the state changes.

(function () {
  'use strict';

  var state = window.gameState.freshState();
  var canvas = document.getElementById('scene');
  var stage = document.getElementById('stage');
  var titleBox = document.getElementById('sceneTitle');
  var hotspotsBox = document.getElementById('hotspots');
  var dialogueBox = document.getElementById('dialogue');
  var dialogueLine = document.getElementById('dialogueLine');
  var dialogueSpeaker = document.getElementById('dialogueSpeaker');
  var inventoryHint = document.getElementById('inventoryHint');
  var endingBox = document.getElementById('ending');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  var HOTSPOT_ORDER = ['lantern', 'drawer', 'chart'];

  function repaint() {
    window.paintScene(canvas, state);
  }

  function showToast(text) {
    if (!text) return;
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  function showDialogue(key) {
    dialogueLine.textContent = window.gameDialogue.lineFor(key);
    dialogueSpeaker.textContent = state.won ? 'Mira — the light is lit' : 'Mira';
    dialogueBox.hidden = false;
  }

  function hideDialogue() {
    dialogueBox.hidden = true;
  }

  function renderInventory() {
    var keySlot = document.getElementById('slot-key');
    var oilSlot = document.getElementById('slot-oil');
    keySlot.classList.toggle('filled', state.hasKey);
    oilSlot.classList.toggle('filled', state.hasOil);
    document.getElementById('icon-key').innerHTML = state.hasKey ? window.gameState.KEY_SVG : '';
    document.getElementById('icon-oil').innerHTML = state.hasOil ? window.gameState.OIL_SVG : '';
    oilSlot.classList.toggle('selected', state.hasOil && state.oilSelected);
    if (state.won) {
      inventoryHint.textContent = 'The lantern burns. The ships are safe tonight.';
    } else if (state.hasOil) {
      inventoryHint.textContent = 'Oil can ready — use it on the lantern.';
    } else if (state.hasKey) {
      inventoryHint.textContent = 'Key found — try the drawer.';
    } else {
      inventoryHint.textContent = 'Find the key, then the oil. The lantern waits.';
    }
  }

  function markHotspotDone(name) {
    var el = document.getElementById('hotspot-' + name);
    if (el) el.classList.add('done');
  }

  function playSound(kind) {
    if (kind === 'find') window.gameAudio.playFind();
    else if (kind === 'light') window.gameAudio.playLight();
    else window.gameAudio.playClick();
  }

  function onHotspot(name) {
    if (!state.started || state.won) return;
    var result = window.gameState.useHotspot(state, name);
    if (name === 'drawer' && state.drawerOpen) markHotspotDone('drawer');
    if (name === 'chart' && state.hasKey) markHotspotDone('chart');
    if (name === 'lantern' && state.lanternLit) markHotspotDone('lantern');
    if (state.hasOil) state.oilSelected = true;
    playSound(result.sound);
    showDialogue(result.dialogue);
    showToast(result.toast);
    renderInventory();
    repaint();
    if (state.won) {
      toastEl.classList.remove('show');
      clearTimeout(toastTimer);
      setTimeout(function () {
        hideDialogue();
        endingBox.hidden = false;
        hotspotsBox.hidden = true;
        document.getElementById('againButton').focus();
      }, 2200);
    }
  }

  function beginGame() {
    state.started = true;
    titleBox.hidden = true;
    hotspotsBox.hidden = false;
    renderInventory();
    repaint();
    showDialogue('intro');
  }

  function resetGame() {
    state = window.gameState.freshState();
    endingBox.hidden = true;
    hotspotsBox.hidden = true;
    titleBox.hidden = false;
    hideDialogue();
    document.querySelectorAll('.hotspot').forEach(function (el) { el.classList.remove('done'); });
    renderInventory();
    repaint();
    document.getElementById('beginButton').focus();
  }

  // Screenshot presets: reach each shot's state through the game's own
  // hotspot logic, so every screenshot is a real render of the game.
  function applyShotPreset() {
    var shot = new URLSearchParams(window.location.search).get('shot');
    if (!shot) return;
    beginGame();
    if (shot === 'start') return;
    if (shot === 'dialogue') {
      onHotspot('chart');
      return;
    }
    if (shot === 'play') {
      onHotspot('chart');
      hideDialogue();
      onHotspot('drawer');
      hideDialogue();
      return;
    }
    if (shot === 'end') {
      onHotspot('chart');
      onHotspot('drawer');
      onHotspot('lantern');
      hideDialogue();
      endingBox.hidden = false;
      hotspotsBox.hidden = true;
    }
  }

  document.getElementById('beginButton').addEventListener('click', beginGame);
  document.getElementById('againButton').addEventListener('click', resetGame);
  document.getElementById('dialogueClose').addEventListener('click', hideDialogue);
  document.querySelectorAll('.hotspot').forEach(function (el) {
    el.addEventListener('click', function () { onHotspot(el.dataset.hotspot); });
  });
  document.getElementById('slot-oil').addEventListener('click', function () {
    if (state.hasOil) { state.oilSelected = !state.oilSelected; renderInventory(); }
  });
  document.getElementById('slot-key').addEventListener('click', function () {
    if (state.hasKey) showDialogue('chartAgain');
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { hideDialogue(); return; }
    if (!state.started || state.won) {
      if (ev.key === 'Enter' && !titleBox.hidden) beginGame();
      return;
    }
    var idx = ['1', '2', '3'].indexOf(ev.key);
    if (idx >= 0) onHotspot(HOTSPOT_ORDER[idx]);
  });

  renderInventory();
  repaint();
  applyShotPreset();
})();
