// paint.js — paints the whole workshop scene on one canvas, from the game state.
// Every shape is drawn here by hand: warm dusk tones, layered brush-like strokes,
// a clear focal point (the hanging lantern), and Mira standing by the window.

(function () {
  'use strict';

  var W = 1280;
  var H = 720;

  function sky(ctx, lit) {
    // Warm dusk sky: amber horizon rising into deep teal. No purple, no blue gradient.
    var g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, '#1d4a50');
    g.addColorStop(0.55, '#c97e35');
    g.addColorStop(1, '#f2b45c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, 300);
    // Low sun, half sunk behind the bay (kept inside the window's view).
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(770, 255, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 217, 138, 0.35)';
    ctx.beginPath();
    ctx.arc(770, 255, 62, 0, Math.PI * 2);
    ctx.fill();
    // Drifting cloud strokes.
    ctx.fillStyle = 'rgba(247, 234, 210, 0.28)';
    cloud(ctx, 480, 90, 130);
    cloud(ctx, 620, 62, 100);
    cloud(ctx, 740, 120, 90);
    void lit;
  }

  function cloud(ctx, x, y, w) {
    ctx.beginPath();
    ctx.ellipse(x, y, w, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(x + w * 0.5, y + 8, w * 0.6, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function sea(ctx) {
    ctx.fillStyle = '#1e4a4c';
    ctx.fillRect(0, 300, W, 60);
    ctx.strokeStyle = 'rgba(242, 180, 92, 0.5)';
    ctx.lineWidth = 3;
    for (var i = 0; i < 7; i++) {
      var y = 312 + i * 7;
      ctx.beginPath();
      ctx.moveTo(450 + i * 30, y);
      ctx.lineTo(600 + i * 55, y);
      ctx.stroke();
    }
    // Sun path glitter on the water.
    ctx.fillStyle = 'rgba(255, 217, 138, 0.35)';
    for (var j = 0; j < 9; j++) {
      ctx.fillRect(720 + j * 12, 306 + j * 5, 60 - j * 4, 3);
    }
    // A little ship crossing the bay — the reason Mira keeps the light.
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath();
    ctx.moveTo(668, 296);
    ctx.lineTo(716, 296);
    ctx.lineTo(706, 306);
    ctx.lineTo(678, 306);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(690, 258, 3, 38);
    ctx.beginPath();
    ctx.moveTo(693, 262);
    ctx.lineTo(693, 290);
    ctx.lineTo(716, 290);
    ctx.closePath();
    ctx.fill();
  }

  function lighthouse(ctx) {
    // The old tower on the point, seen through the window (left pane).
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath();
    ctx.moveTo(470, 300);
    ctx.lineTo(488, 150);
    ctx.lineTo(512, 150);
    ctx.lineTo(530, 300);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f7ead2';
    ctx.fillRect(478, 216, 44, 26);
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(482, 128, 36, 24);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(489, 136, 22, 10);
  }

  function room(ctx) {
    // Plaster wall, warm and worn.
    ctx.fillStyle = '#8a5f36';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (var i = 0; i < 40; i++) {
      ctx.fillRect((i * 97) % W, (i * 53) % 420, 60, 3);
    }
    // Wooden floor.
    ctx.fillStyle = '#5d3d20';
    ctx.fillRect(0, 560, W, 160);
    ctx.fillStyle = '#6b4a2b';
    for (var p = 0; p < 8; p++) {
      ctx.fillRect(0, 560 + p * 20, W, 2);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    for (var q = 0; q < 12; q++) {
      ctx.fillRect((q * 113) % W, 560, 3, 160);
    }
    // Wall shelf with oil jars above the drawer cabinet.
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(150, 330, 220, 12);
    ctx.fillStyle = '#6b4a2b';
    ctx.fillRect(150, 326, 220, 6);
    var jarColors = ['#c97e35', '#2c5a60', '#7a3b2e'];
    for (var j = 0; j < 3; j++) {
      var jx = 180 + j * 70;
      ctx.fillStyle = jarColors[j];
      ctx.fillRect(jx, 292, 34, 34);
      ctx.fillStyle = '#2b1d12';
      ctx.fillRect(jx + 8, 284, 18, 8);
    }
    ctx.fillStyle = '#7a3b2e';
    ctx.beginPath();
    ctx.ellipse(640, 640, 330, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e8a33d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(640, 640, 300, 36, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  function windowFrame(ctx, lit) {
    // Big arched window, the room's eye on the bay.
    ctx.save();
    ctx.beginPath();
    ctx.rect(430, 60, 420, 360);
    ctx.clip();
    sky(ctx, lit);
    sea(ctx);
    lighthouse(ctx);
    ctx.restore();
    // Frame and mullions.
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(420, 50, 440, 16);
    ctx.fillRect(420, 410, 440, 16);
    ctx.fillRect(420, 50, 16, 376);
    ctx.fillRect(844, 50, 16, 376);
    ctx.fillRect(634, 50, 12, 376);
    ctx.fillRect(420, 232, 440, 12);
    // Sill.
    ctx.fillStyle = '#6b4a2b';
    ctx.fillRect(400, 426, 480, 18);
    // If the lantern burns, its beam sweeps out of the window.
    if (lit) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath();
      ctx.moveTo(640, 180);
      ctx.lineTo(1280, 60);
      ctx.lineTo(1280, 330);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function chartOnWall(ctx) {
    // The dusty sea chart, pinned beside the window.
    ctx.save();
    ctx.translate(1060, 380);
    ctx.rotate(0.03);
    ctx.fillStyle = '#e9d6a8';
    ctx.fillRect(-78, -58, 156, 116);
    ctx.strokeStyle = '#6b4a2b';
    ctx.lineWidth = 4;
    ctx.strokeRect(-78, -58, 156, 116);
    ctx.strokeStyle = '#3a5a60';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-60, 30);
    ctx.bezierCurveTo(-20, -30, 30, 40, 62, -20);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-60, -10);
    ctx.bezierCurveTo(0, -40, 20, 10, 62, 10);
    ctx.stroke();
    ctx.fillStyle = '#b96f1e';
    ctx.beginPath();
    ctx.arc(20, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2b1d12';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('The Bay', -52, -38);
    ctx.restore();
  }

  function drawerCabinet(ctx, open) {
    // The brass-key drawer: a squat oak cabinet left of the window.
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(150, 400, 220, 180);
    ctx.fillStyle = '#6b4a2b';
    ctx.fillRect(160, 410, 200, 160);
    ctx.strokeStyle = '#3a2410';
    ctx.lineWidth = 3;
    ctx.strokeRect(160, 410, 200, 160);
    // Two drawer fronts.
    ctx.strokeRect(176, 426, 168, 56);
    ctx.strokeRect(176, 498, 168, 56);
    // Brass knobs.
    ctx.fillStyle = '#e8a33d';
    ctx.beginPath();
    ctx.arc(260, 454, 9, 0, Math.PI * 2);
    ctx.arc(260, 526, 9, 0, Math.PI * 2);
    ctx.fill();
    if (open) {
      // Top drawer slid open, dark inside.
      ctx.fillStyle = '#2b1d12';
      ctx.fillRect(176, 426, 168, 56);
      ctx.fillStyle = '#8a5f36';
      ctx.fillRect(176, 426, 168, 10);
      ctx.fillStyle = '#e8a33d';
      ctx.beginPath();
      ctx.arc(240, 456, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function workbench(ctx) {
    // Low workbench with the oil can's usual spot, right of the window.
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(950, 500, 240, 16);
    ctx.fillRect(962, 516, 14, 64);
    ctx.fillRect(1164, 516, 14, 64);
    ctx.fillStyle = '#6b4a2b';
    ctx.fillRect(950, 496, 240, 8);
    // A coiled rope and a spare wick.
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(1000, 488, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(1000, 488, 9, 0, Math.PI * 2);
    ctx.stroke();
  }

  function hangingLantern(ctx, lit) {
    // The hanging lantern: the focal point, centre of the room.
    var x = 800;
    var y = 130;
    ctx.strokeStyle = '#2b1d12';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, y - 58);
    ctx.stroke();
    if (lit) {
      var glow = ctx.createRadialGradient(x, y, 10, x, y, 190);
      glow.addColorStop(0, 'rgba(255, 217, 138, 0.85)');
      glow.addColorStop(0.5, 'rgba(242, 180, 92, 0.35)');
      glow.addColorStop(1, 'rgba(242, 180, 92, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 190, 0, Math.PI * 2);
      ctx.fill();
    }
    // Cage.
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath();
    ctx.moveTo(x - 34, y - 58);
    ctx.lineTo(x + 34, y - 58);
    ctx.lineTo(x + 26, y + 52);
    ctx.lineTo(x - 26, y + 52);
    ctx.closePath();
    ctx.fill();
    // Glass and flame.
    ctx.fillStyle = lit ? '#ffe9ad' : 'rgba(120, 130, 120, 0.55)';
    ctx.beginPath();
    ctx.moveTo(x - 24, y - 46);
    ctx.lineTo(x + 24, y - 46);
    ctx.lineTo(x + 18, y + 42);
    ctx.lineTo(x - 18, y + 42);
    ctx.closePath();
    ctx.fill();
    if (lit) {
      ctx.fillStyle = '#ff9d2e';
      ctx.beginPath();
      ctx.moveTo(x, y - 28);
      ctx.quadraticCurveTo(x + 16, y + 2, x, y + 34);
      ctx.quadraticCurveTo(x - 16, y + 2, x, y - 28);
      ctx.fill();
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.moveTo(x, y - 8);
      ctx.quadraticCurveTo(x + 8, y + 10, x, y + 28);
      ctx.quadraticCurveTo(x - 8, y + 10, x, y - 8);
      ctx.fill();
    }
    // Base and top ring.
    ctx.fillStyle = '#2b1d12';
    ctx.fillRect(x - 30, y + 50, 60, 10);
    ctx.fillRect(x - 12, y - 70, 24, 14);
  }

  function mira(ctx) {
    // Mira, the young keeper: warm ochre coat, dark hair in a bun, standing by the window.
    var x = 560;
    var y = 560;
    // Shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 4, 52, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    // Coat.
    ctx.fillStyle = '#b96f1e';
    ctx.beginPath();
    ctx.moveTo(x - 34, y);
    ctx.lineTo(x - 26, y - 128);
    ctx.quadraticCurveTo(x, y - 142, x + 26, y - 128);
    ctx.lineTo(x + 34, y);
    ctx.closePath();
    ctx.fill();
    // Coat trim and belt.
    ctx.strokeStyle = '#7a3b2e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 30, y - 40);
    ctx.lineTo(x + 30, y - 40);
    ctx.stroke();
    ctx.fillStyle = '#7a3b2e';
    ctx.fillRect(x - 26, y - 88, 52, 8);
    // Head and hair.
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(x, y - 158, 24, 0, Math.PI * 2);
    ctx.fill();
    // Simple eyes, looking toward the lantern.
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath();
    ctx.arc(x + 6, y - 160, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 16, y - 160, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2b1d12';
    ctx.beginPath();
    ctx.arc(x, y - 164, 25, Math.PI, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 186, 12, 0, Math.PI * 2);
    ctx.fill();
    // Scarf, blowing toward the sea breeze.
    ctx.fillStyle = '#7a3b2e';
    ctx.fillRect(x - 24, y - 138, 48, 10);
    ctx.beginPath();
    ctx.moveTo(x + 20, y - 136);
    ctx.lineTo(x + 62, y - 128);
    ctx.lineTo(x + 58, y - 116);
    ctx.lineTo(x + 18, y - 126);
    ctx.closePath();
    ctx.fill();
    // Arm raised toward the lantern, pointing the way.
    ctx.strokeStyle = '#b96f1e';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 22, y - 118);
    ctx.lineTo(x + 66, y - 152);
    ctx.stroke();
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(x + 70, y - 154, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  function paintScene(canvas, state) {
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    room(ctx);
    windowFrame(ctx, state.lanternLit);
    chartOnWall(ctx);
    drawerCabinet(ctx, state.drawerOpen);
    workbench(ctx);
    hangingLantern(ctx, state.lanternLit);
    mira(ctx);
    if (state.lanternLit) {
      // Warm wash over the whole room once the light burns.
      ctx.fillStyle = 'rgba(255, 200, 110, 0.12)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  window.paintScene = paintScene;
})();
