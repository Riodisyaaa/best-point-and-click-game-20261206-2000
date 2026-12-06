// config.js — the game's constants: canvas size, palette, items, and every line
// of dialogue. Nothing here draws or decides; it only names things.

export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 800;
export const GROUND_Y = 640; // the cliff path Mira walks along
export const WALK_SPEED = 150; // pixels per second

export const PALETTE = {
  duskSkyTop: '#1b2350',
  duskSkyMid: '#4a3a72',
  duskSkyLow: '#c96f4a',
  seaDeep: '#123a5c',
  seaLight: '#2e7d9e',
  cliffDark: '#3a2f3d',
  cliffLight: '#6b4f4a',
  lampGold: '#ffd98a',
  lampGlow: '#ffbf47',
  cloakRed: '#b3372f',
  cloakDark: '#7e241f',
  oilskinYellow: '#d9a441',
  parchment: '#f4e8c8',
  ink: '#2a2118',
};

export const ITEMS = {
  lure: { id: 'lure', name: 'Silver Lure', blurb: 'Bram’s lucky lure, bright as a minnow.' },
  shell: { id: 'shell', name: 'Spiral Shell', blurb: 'A shell that hums when the tide turns.' },
  key: { id: 'key', name: 'Brass Key', blurb: 'Heavy, warm, and cut for the lighthouse door.' },
  oilcan: { id: 'oilcan', name: 'Oil Can', blurb: 'Full to the brim. It sloshes when you walk.' },
  matches: { id: 'matches', name: 'Box of Matches', blurb: 'Three matches left. Strike them wisely.' },
};

export const LINES = {
  intro: 'The lamp is dark, and the fishing fleet comes home tonight.',
  doorLocked: 'Locked tight. The brass key hangs with Bram, most likely.',
  doorUnlocked: 'The key turns! The lamp room smells of oil and old rain.',
  bramFirst: 'Bram: “Evening, Mira. Lamp’s dark, fleet’s due, and my lucky lure’s at the bottom of the tide pool.”',
  bramAfterLure: 'Bram: “My lure! You found her! Take the brass key, lass — the light is yours to wake.”',
  bramRemembers: 'Bram: “The key’s yours, Mira. The tide waits for no one — go on, light her up.”',
  tidePoolEmpty: 'Just crabs and cold water now. The lure is already in my pocket.',
  tidePoolFound: 'Something glints in the pool — Bram’s silver lure, tangled in seaweed!',
  shellFound: 'A spiral shell, humming faintly. The tide sings through it.',
  seagull: 'The gull eyes me, unimpressed. It has seen a hundred keepers come and go.',
  boat: 'Bram’s boat, the “Patient Gull”. It has waited out worse storms than this.',
  lampDark: 'The great lamp, cold and dark. It needs oil before any flame.',
  lampOiled: 'Oil glugs into the lamp’s belly. Now it needs a spark.',
  lampLit: 'The wick catches! Gold floods the room — the lamp is alive again!',
  crank: 'The crank raises the lamp to the lens. It groans, then holds.',
  drawer: 'The drawer sticks… there! A box of matches, three left.',
  window: 'Through the glass: the fleet’s lanterns, far out, waiting for our light.',
  noOilYet: 'The wick is dry as old rope. Oil first, then flame.',
  needMatches: 'The lamp is oiled and ready — but I need a spark. Matches, somewhere.',
  useKeyOnDoor: 'The brass key fits. The door swings open on the lamp room stairs.',
  wrongItem: 'That won’t help here.',
  ending: 'The light is back! The fleet will find its way home.',
  endingBram: 'Bram: “There she burns! You did it, Mira — Gull Rock shines again.”',
};

// Which item, used on which hotspot, solves what. Story first: no puzzle is
// solved by combining everything with everything.
export const USE_RULES = {
  'key:door': { say: LINES.useKeyOnDoor, effect: 'unlockDoor' },
  'lure:bram': { say: LINES.bramAfterLure, effect: 'giveLure' },
  'oilcan:lamp': { say: LINES.lampOiled, effect: 'oilLamp' },
  'matches:lamp': { say: LINES.lampLit, effect: 'lightLamp' },
};
