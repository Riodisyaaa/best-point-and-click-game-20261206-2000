// scenes.js — the two places Mira can stand, and the glowing spots in them.
// Each hotspot names where it is, where Mira walks to use it, and what it is
// called when the cursor rests on it. The scene draws its painted background,
// its people, and the soft glow that says "this answers back".

import { GROUND_Y } from './config.js';
import {
  paintDuskSky,
  paintSea,
  paintCliffPath,
  paintTidePool,
  paintLighthouseTower,
  paintLightBeams,
  paintBoat,
  paintGullPost,
  paintLampRoom,
  paintGreatLamp,
  paintFleetShip,
} from './art.js';
import { drawMira, drawBram, drawSeagull } from './characters.js';

/**
 * A hotspot: a circle on the scene the cursor can find.
 * `walkTo` is where Mira stands to use it; `when` hides it when its story
 * beat is done (the lure leaves the pool once it is found).
 */
function hotspot(id, label, x, y, radius, walkTo, when = null) {
  return { id, label, x, y, radius, walkTo, when };
}

export const SCENES = {
  cliffside: {
    name: 'The Cliffside',
    groundY: GROUND_Y,
    walkMinX: 60,
    walkMaxX: 1220,
    hotspots: [
      hotspot('door', 'Lighthouse Door', 640, 600, 46, { x: 640, y: 660 }),
      hotspot('bram', 'Talk to Bram', 930, 600, 52, { x: 880, y: 660 }),
      hotspot('tidepool', 'Tide Pool', 180, 700, 60, { x: 240, y: 690 }),
      hotspot('shell', 'Spiral Shell', 300, 716, 26, { x: 300, y: 690 }, (s) => !s.shellFound),
      hotspot('seagull', 'Seagull', 335, 592, 30, { x: 380, y: 660 }),
      hotspot('boat', 'Bram’s Boat', 1090, 690, 58, { x: 1010, y: 680 }),
    ],
  },
  lamproom: {
    name: 'The Lamp Room',
    groundY: 700,
    walkMinX: 120,
    walkMaxX: 1160,
    hotspots: [
      hotspot('lamp', 'The Great Lamp', 640, 380, 90, { x: 640, y: 700 }),
      hotspot('crank', 'Crank Wheel', 1150, 520, 66, { x: 1060, y: 700 }),
      hotspot('oilshelf', 'Oil Can', 150, 300, 60, { x: 260, y: 700 }, (s) => !s.oilTaken),
      hotspot('drawer', 'Drawer', 135, 505, 56, { x: 260, y: 700 }, (s) => !s.matchesTaken),
      hotspot('window', 'Round Window', 1010, 250, 100, { x: 950, y: 700 }),
      hotspot('stairs', 'Stairs Down', 60, 700, 44, { x: 120, y: 700 }),
    ],
  },
};

/** The hotspots a scene shows right now, with spent ones filtered out. */
export function visibleHotspots(sceneId, story) {
  return SCENES[sceneId].hotspots.filter((h) => !h.when || h.when(story));
}

/** The hotspot under a canvas point, if any. */
export function hotspotAt(sceneId, story, px, py) {
  for (const h of visibleHotspots(sceneId, story)) {
    const dx = px - h.x;
    const dy = py - h.y;
    if (dx * dx + dy * dy <= h.radius * h.radius) return h;
  }
  return null;
}

/** Draw one scene: background, people, Mira, then the hotspot glow. */
export function drawScene(ctx, sceneId, story, mira, hovered, time) {
  if (sceneId === 'cliffside') {
    paintDuskSky(ctx, time);
    if (story.lampLit) paintLightBeams(ctx, time);
    paintSea(ctx, time);
    // The fleet waits on the horizon once the light is back.
    if (story.lampLit) {
      paintFleetShip(ctx, 300, 500, 0.9);
      paintFleetShip(ctx, 980, 512, 0.7);
    }
    paintCliffPath(ctx);
    paintTidePool(ctx, time, !story.lureFound);
    paintLighthouseTower(ctx, story.lampLit, time);
    paintBoat(ctx);
    paintGullPost(ctx);
    drawSeagull(ctx, 335, 592, time);
    drawBram(ctx, 930, 668);
    drawMira(ctx, mira.x, mira.y, mira.facing, mira.step);
  } else {
    paintLampRoom(ctx, story.lampLit, time);
    paintGreatLamp(ctx, story.lampLit, story.oilInLamp, time);
    // The oil can waits on its shelf until Mira takes it.
    if (!story.oilTaken) {
      ctx.fillStyle = '#c9a86a';
      ctx.fillRect(150, 268, 52, 32);
      ctx.fillStyle = '#8a6a2e';
      ctx.fillRect(168, 256, 16, 12);
    }
    drawMira(ctx, mira.x, mira.y, mira.facing, mira.step);
  }

  // The hovered hotspot glows gold and names itself beside the cursor.
  if (hovered) {
    ctx.save();
    const pulse = 0.35 + 0.15 * Math.sin(time * 0.006);
    ctx.strokeStyle = `rgba(255, 217, 138, ${pulse + 0.35})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(hovered.x, hovered.y, hovered.radius + 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
}
