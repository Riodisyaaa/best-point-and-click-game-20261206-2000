// art.js — every painted background in the game, drawn fresh on the canvas each
// frame. No image files: the dusk sky, the sea, the lighthouse and the lamp room
// are all gradients and shapes, so the game loads nothing over the network.

import { PALETTE, VIEW_WIDTH, VIEW_HEIGHT, GROUND_Y } from './config.js';

/** The dusk sky: indigo at the top melting into ember orange at the horizon. */
export function paintDuskSky(ctx, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, PALETTE.duskSkyTop);
  sky.addColorStop(0.55, PALETTE.duskSkyMid);
  sky.addColorStop(1, PALETTE.duskSkyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, 520);

  // Early stars, only high in the sky.
  ctx.fillStyle = 'rgba(255, 244, 214, 0.9)';
  for (let i = 0; i < 46; i++) {
    const x = (i * 271) % VIEW_WIDTH;
    const y = (i * 137) % 240;
    const twinkle = 0.45 + 0.45 * Math.sin(time * 0.001 + i * 1.7);
    ctx.globalAlpha = twinkle;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;

  // A low, tired moon.
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(1050, 120, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(247, 234, 208, 0.25)';
  ctx.beginPath();
  ctx.arc(1050, 120, 58, 0, Math.PI * 2);
  ctx.fill();

  // Slow clouds catching the last light.
  ctx.fillStyle = 'rgba(233, 150, 110, 0.35)';
  for (let i = 0; i < 3; i++) {
    const cx = ((i * 430 + time * 0.008) % (VIEW_WIDTH + 320)) - 160;
    const cy = 120 + i * 90;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 150, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The sea: layered bands with travelling wave lines. */
export function paintSea(ctx, time) {
  const sea = ctx.createLinearGradient(0, 470, 0, 660);
  sea.addColorStop(0, PALETTE.seaLight);
  sea.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, 470, VIEW_WIDTH, 190);

  ctx.strokeStyle = 'rgba(255, 240, 200, 0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const y = 495 + row * 32;
    ctx.beginPath();
    for (let x = 0; x <= VIEW_WIDTH; x += 16) {
      const wave = Math.sin((x + time * 0.05 + row * 90) * 0.02) * 5;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
}

/** The cliff path Mira walks on, with grass tufts and a tide pool at its edge. */
export function paintCliffPath(ctx) {
  const cliff = ctx.createLinearGradient(0, 620, 0, VIEW_HEIGHT);
  cliff.addColorStop(0, PALETTE.cliffLight);
  cliff.addColorStop(1, PALETTE.cliffDark);
  ctx.fillStyle = cliff;
  ctx.beginPath();
  ctx.moveTo(0, 660);
  ctx.quadraticCurveTo(320, 615, 640, 648);
  ctx.quadraticCurveTo(960, 678, VIEW_WIDTH, 640);
  ctx.lineTo(VIEW_WIDTH, VIEW_HEIGHT);
  ctx.lineTo(0, VIEW_HEIGHT);
  ctx.closePath();
  ctx.fill();

  // Grass tufts along the path's edge.
  ctx.strokeStyle = '#7d8f5a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = (i * 97 + 30) % VIEW_WIDTH;
    const y = 648 + ((i * 53) % 18) - 8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y - 12);
    ctx.moveTo(x + 3, y);
    ctx.lineTo(x + 6, y - 10);
    ctx.stroke();
  }
}

/** The tide pool: a still, glassy hollow in the rock, left of the lighthouse. */
export function paintTidePool(ctx, time, lureStillThere) {
  ctx.fillStyle = '#1d4e63';
  ctx.beginPath();
  ctx.ellipse(180, 700, 110, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(120, 200, 220, 0.5)';
  ctx.beginPath();
  ctx.ellipse(180, 696, 96, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // The glint of the lost lure, while it is still there to find.
  if (lureStillThere) {
    const glint = 0.5 + 0.5 * Math.sin(time * 0.004);
    ctx.fillStyle = `rgba(255, 246, 200, ${0.4 + glint * 0.6})`;
    ctx.beginPath();
    ctx.moveTo(180, 686);
    ctx.lineTo(196, 700);
    ctx.lineTo(180, 706);
    ctx.lineTo(164, 700);
    ctx.closePath();
    ctx.fill();
  }
}

/** The lighthouse tower with its dark (or lit) lamp room, the scene's focal point. */
export function paintLighthouseTower(ctx, lit, time) {
  // Tower: whitewashed stone with a red band, tapering upward.
  ctx.fillStyle = '#e8ddc4';
  ctx.beginPath();
  ctx.moveTo(560, 640);
  ctx.lineTo(590, 250);
  ctx.lineTo(690, 250);
  ctx.lineTo(720, 640);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b3372f';
  ctx.beginPath();
  ctx.moveTo(572, 470);
  ctx.lineTo(582, 380);
  ctx.lineTo(698, 380);
  ctx.lineTo(708, 470);
  ctx.closePath();
  ctx.fill();
  // Stone seams.
  ctx.strokeStyle = 'rgba(120, 100, 80, 0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 6; i++) {
    const y = 300 + i * 52;
    ctx.beginPath();
    ctx.moveTo(588 + (y - 250) * 0.08, y);
    ctx.lineTo(692 - (y - 250) * 0.08, y);
    ctx.stroke();
  }
  // The door at the tower's foot.
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.moveTo(612, 640);
  ctx.lineTo(616, 552);
  ctx.quadraticCurveTo(640, 536, 664, 552);
  ctx.lineTo(668, 640);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(656, 600, 5, 0, Math.PI * 2);
  ctx.fill();

  // Lamp room: the cap goes on first, then the gallery rail and the glass,
  // so the lamp itself is never painted over by its own roof.
  ctx.fillStyle = '#7e241f';
  ctx.beginPath();
  ctx.moveTo(572, 228);
  ctx.lineTo(640, 148);
  ctx.lineTo(708, 228);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(576, 226, 128, 26);
  ctx.fillStyle = lit ? '#ffe9a8' : '#33404f';
  ctx.beginPath();
  ctx.arc(640, 196, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1c22';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(640, 196, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(640, 162);
  ctx.lineTo(640, 230);
  ctx.moveTo(606, 196);
  ctx.lineTo(674, 196);
  ctx.stroke();

  if (lit) {
    // Warm halo around the burning lamp.
    const halo = ctx.createRadialGradient(640, 196, 10, 640, 196, 220);
    halo.addColorStop(0, 'rgba(255, 200, 90, 0.55)');
    halo.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(640, 196, 220, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Golden beams sweeping the sea once the lamp burns. */
export function paintLightBeams(ctx, time) {
  const sweep = Math.sin(time * 0.0004) * 0.35;
  ctx.save();
  ctx.translate(640, 196);
  ctx.rotate(-0.5 + sweep);
  const beam = ctx.createLinearGradient(0, 0, 560, 0);
  beam.addColorStop(0, 'rgba(255, 214, 120, 0.5)');
  beam.addColorStop(1, 'rgba(255, 214, 120, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(560, -90);
  ctx.lineTo(560, 90);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Bram's beached boat, the "Patient Gull", resting by the cliff's right edge. */
export function paintBoat(ctx) {
  ctx.fillStyle = '#5a3d28';
  ctx.beginPath();
  ctx.moveTo(1000, 668);
  ctx.quadraticCurveTo(1090, 700, 1180, 668);
  ctx.lineTo(1160, 700);
  ctx.quadraticCurveTo(1090, 726, 1020, 700);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(1078, 640, 8, 60);
  ctx.fillStyle = '#f4e8c8';
  ctx.beginPath();
  ctx.moveTo(1086, 644);
  ctx.lineTo(1120, 676);
  ctx.lineTo(1086, 676);
  ctx.closePath();
  ctx.fill();
}

/** A wooden post where the gull keeps its watch. */
export function paintGullPost(ctx) {
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(330, 600, 10, 48);
  ctx.fillRect(318, 596, 34, 8);
}

/** The lamp room interior: round walls, a great brass lamp, window, shelf, crank. */
export function paintLampRoom(ctx, lit, time) {
  const wall = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  wall.addColorStop(0, '#3d3358');
  wall.addColorStop(0.6, '#5a4a68');
  wall.addColorStop(1, '#2c2438');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

  // Curved wall panels.
  ctx.strokeStyle = 'rgba(20, 14, 32, 0.5)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 190;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + 40, 400, x, VIEW_HEIGHT);
    ctx.stroke();
  }

  // The round window, looking out over the waiting sea.
  ctx.fillStyle = '#0e2a44';
  ctx.beginPath();
  ctx.arc(1010, 250, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#123a5c';
  ctx.beginPath();
  ctx.arc(1010, 290, 104, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 5; i++) {
    const sx = 950 + i * 28;
    const sy = 300 + ((i * 37) % 26);
    ctx.fillRect(sx, sy, 4, 4);
  }
  ctx.strokeStyle = '#2c2438';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(1010, 250, 110, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(900, 250);
  ctx.lineTo(1120, 250);
  ctx.moveTo(1010, 140);
  ctx.lineTo(1010, 360);
  ctx.stroke();

  // Wooden floor.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(0, 620, VIEW_WIDTH, 180);
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.6)';
  ctx.lineWidth = 2;
  for (let y = 650; y < VIEW_HEIGHT; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_WIDTH, y);
    ctx.stroke();
  }

  // Shelf with the oil can's home, left wall.
  ctx.fillStyle = '#5a3d28';
  ctx.fillRect(60, 300, 220, 14);
  ctx.fillRect(60, 420, 220, 14);
  ctx.fillStyle = '#8a6a45';
  ctx.fillRect(90, 250, 60, 50);
  ctx.fillRect(180, 258, 44, 42);

  // The crank wheel on the right wall, which raises the lamp to the lens.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(1150, 520, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 6;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(1150, 520);
    ctx.lineTo(1150 + Math.cos(a) * 62, 520 + Math.sin(a) * 62);
    ctx.stroke();
  }
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.arc(1150, 520, 14, 0, Math.PI * 2);
  ctx.fill();

  // The drawer under the shelf, where the matches sleep.
  ctx.fillStyle = '#6b4a2e';
  ctx.fillRect(60, 470, 150, 70);
  ctx.strokeStyle = '#3a2812';
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 470, 150, 70);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(135, 505, 8, 0, Math.PI * 2);
  ctx.fill();
}

/** The great brass lamp at the room's heart, dark or burning. */
export function paintGreatLamp(ctx, lit, oiled, time) {
  const cx = 640;
  const baseY = 620;
  // Brass stand and body.
  ctx.fillStyle = '#8a6a2e';
  ctx.fillRect(cx - 70, baseY - 18, 140, 18);
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.moveTo(cx - 46, baseY - 18);
  ctx.lineTo(cx - 30, baseY - 220);
  ctx.lineTo(cx + 30, baseY - 220);
  ctx.lineTo(cx + 46, baseY - 18);
  ctx.closePath();
  ctx.fill();
  // The glass globe.
  ctx.fillStyle = lit ? '#ffe9a8' : 'rgba(150, 170, 190, 0.55)';
  ctx.beginPath();
  ctx.arc(cx, baseY - 260, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6b4a2e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, baseY - 260, 56, 0, Math.PI * 2);
  ctx.stroke();
  // The wick and its flame.
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(cx - 5, baseY - 236, 10, 26);
  if (lit) {
    const flicker = Math.sin(time * 0.012) * 4;
    const flame = ctx.createRadialGradient(cx, baseY - 268 + flicker, 2, cx, baseY - 268 + flicker, 46);
    flame.addColorStop(0, 'rgba(255, 240, 170, 0.95)');
    flame.addColorStop(0.5, 'rgba(255, 170, 60, 0.7)');
    flame.addColorStop(1, 'rgba(255, 140, 40, 0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.arc(cx, baseY - 268 + flicker, 46, 0, Math.PI * 2);
    ctx.fill();
    // The room drinks the lamplight.
    const glow = ctx.createRadialGradient(cx, baseY - 260, 20, cx, baseY - 260, 420);
    glow.addColorStop(0, 'rgba(255, 200, 90, 0.28)');
    glow.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, baseY - 260, 420, 0, Math.PI * 2);
    ctx.fill();
  } else if (oiled) {
    // Oiled but unlit: a wet sheen on the glass.
    ctx.fillStyle = 'rgba(255, 220, 130, 0.25)';
    ctx.beginPath();
    ctx.arc(cx - 14, baseY - 278, 22, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** A small fishing boat with lanterns on the horizon, for the ending scene. */
export function paintFleetShip(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#1c2438';
  ctx.beginPath();
  ctx.moveTo(-70, 0);
  ctx.quadraticCurveTo(0, 26, 70, 0);
  ctx.lineTo(52, 22);
  ctx.quadraticCurveTo(0, 44, -52, 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c2438';
  ctx.fillRect(-4, -64, 8, 66);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(-4, -70, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(40, -8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
