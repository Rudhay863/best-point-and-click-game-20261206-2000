// state.js — the game's memory: what Mira carries, what is open, what is lit.
// The puzzle chain is: chart hides the key -> key opens the drawer -> drawer
// holds the oil -> oil lights the lantern. Mira remembers each step.

(function () {
  'use strict';

  var KEY_SVG = '<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="10" cy="15" r="6" fill="none" stroke="#e8a33d" stroke-width="3"/><path d="M16 15 h10 M22 15 v5 M26 15 v4" stroke="#e8a33d" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  var OIL_SVG = '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M8 12 h12 v12 a2 2 0 0 1 -2 2 h-8 a2 2 0 0 1 -2 -2 z" fill="#2c5a60" stroke="#e8a33d" stroke-width="2"/><path d="M20 14 l6 -4 -2 8 z" fill="#e8a33d"/><path d="M12 8 h4 v4 h-4 z" fill="#e8a33d"/></svg>';

  function freshState() {
    return {
      started: false,
      hasKey: false,
      hasOil: false,
      drawerOpen: false,
      lanternLit: false,
      won: false,
      oilSelected: false
    };
  }

  // One hotspot click. Returns { dialogue, toast, sound } for main.js to show.
  function useHotspot(state, name) {
    if (name === 'chart') {
      if (!state.hasKey) {
        state.hasKey = true;
        return { dialogue: 'chartFirst', toast: 'Brass key added to your satchel', sound: 'find' };
      }
      return { dialogue: 'chartAgain', toast: '', sound: 'click' };
    }
    if (name === 'drawer') {
      if (!state.hasKey) {
        return { dialogue: 'drawerLocked', toast: '', sound: 'click' };
      }
      if (!state.drawerOpen) {
        state.drawerOpen = true;
        state.hasOil = true;
        return { dialogue: 'drawerKey', toast: 'Oil can added to your satchel', sound: 'find' };
      }
      return { dialogue: 'drawerEmpty', toast: '', sound: 'click' };
    }
    if (name === 'lantern') {
      if (state.lanternLit) {
        return { dialogue: 'lanternLit', toast: '', sound: 'click' };
      }
      if (!state.hasOil) {
        return { dialogue: state.hasKey ? 'lanternNoOil' : 'lanternDark', toast: '', sound: 'click' };
      }
      state.lanternLit = true;
      state.won = true;
      return { dialogue: 'end', toast: '', sound: 'light' };
    }
    return { dialogue: 'intro', toast: '', sound: 'click' };
  }

  window.gameState = {
    freshState: freshState,
    useHotspot: useHotspot,
    KEY_SVG: KEY_SVG,
    OIL_SVG: OIL_SVG
  };
})();
