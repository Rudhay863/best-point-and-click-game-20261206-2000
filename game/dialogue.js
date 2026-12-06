// dialogue.js — every spoken line in the game, kept in one place so the story
// stays consistent. Mira remembers what the player has already done.

(function () {
  'use strict';

  var LINES = {
    intro: 'Dusk is coming fast, and the lantern is still dark. The ships out on the bay are counting on us.',
    lanternDark: 'The lantern is cold and dry. It needs oil before it will burn — and the oil is locked away somewhere in this room.',
    lanternNoOil: 'I have the key now, but the lantern still needs oil. Something in that drawer, maybe?',
    lanternLit: 'There it is — warm and steady. The ships will see us all the way home.',
    drawerLocked: 'Locked tight. The brass key must be somewhere in this room. The chart hides things, sometimes.',
    drawerKey: 'The drawer swings open. Inside, wrapped in cloth: the oil can, full and heavy. That is the last of it.',
    drawerEmpty: 'Just dust and an old wick now. Everything useful is already in my satchel.',
    chartFirst: 'The old chart of the bay… wait, something is tucked behind its corner. A brass key! It was here all along.',
    chartAgain: 'The chart shows the bay, the rocks, and the safe channel home. Mira knows it by heart.',
    oilReady: 'Oil can in hand. One careful pour, and the lantern will drink it up.',
    end: 'The light is lit — the ships are safe tonight.'
  };

  function lineFor(key) {
    return LINES[key] || LINES.intro;
  }

  window.gameDialogue = { lineFor: lineFor, LINES: LINES };
})();
