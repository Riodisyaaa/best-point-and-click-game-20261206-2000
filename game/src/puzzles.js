// puzzles.js — the story's memory: what Mira has done, what Bram remembers,
// and what each hotspot does. Puzzles are solved from the story, not by
// combining everything with everything: the lure belongs to Bram, the key
// opens the door, the oil feeds the lamp, the matches wake it.

import { LINES, USE_RULES } from './config.js';

export class StoryState {
  constructor() {
    this.scene = 'cliffside'; // 'cliffside' | 'lamproom'
    this.lureFound = false;
    this.shellFound = false;
    this.bramMet = false; // Bram has been talked to at least once
    this.bramHelped = false; // the lure is back in Bram's hands
    this.doorUnlocked = false;
    this.oilInLamp = false;
    this.lampLit = false;
    this.crankTurned = false;
    this.matchesTaken = false;
    this.oilTaken = false;
    this.endingShown = false;
  }

  /** Bram's memory: he greets Mira differently depending on what she did. */
  bramGreeting() {
    if (this.bramHelped) return LINES.bramRemembers;
    if (this.bramMet) return LINES.bramFirst;
    return LINES.bramFirst;
  }

  /**
   * Use an inventory item on a hotspot. Returns the line to say, and applies
   * the effect. A wrong pairing gets a gentle refusal, never a punishment.
   */
  useItemOn(itemId, hotspotId) {
    const rule = USE_RULES[`${itemId}:${hotspotId}`];
    if (!rule) return { say: LINES.wrongItem, effect: null };
    return { say: rule.say, effect: rule.effect };
  }

  /** Apply a named effect from useItemOn. Returns extra lines to say after. */
  applyEffect(effect, inventory) {
    switch (effect) {
      case 'giveLure':
        this.bramHelped = true;
        inventory.remove('lure');
        inventory.add('key');
        return [];
      case 'unlockDoor':
        this.doorUnlocked = true;
        this.scene = 'lamproom';
        return [LINES.doorUnlocked];
      case 'oilLamp':
        this.oilInLamp = true;
        inventory.remove('oilcan');
        return [];
      case 'lightLamp':
        this.lampLit = true;
        inventory.remove('matches');
        return [];
      default:
        return [];
    }
  }

  /** The game is won when the lamp burns. */
  get won() {
    return this.lampLit;
  }
}

/**
 * What happens when Mira clicks a hotspot with empty hands. Returns the lines
 * to say and any immediate state change. `ctx` carries the inventory and the
 * dialogue box so a hotspot can hand Mira an object or move her somewhere.
 */
export function examineHotspot(story, hotspotId, inventory, say) {
  switch (hotspotId) {
    case 'door':
      if (story.doorUnlocked) {
        story.scene = 'lamproom';
        say(LINES.doorUnlocked);
      } else {
        say(LINES.doorLocked);
      }
      return;
    case 'bram':
      story.bramMet = true;
      say(story.bramGreeting());
      return;
    case 'tidepool':
      if (!story.lureFound) {
        story.lureFound = true;
        inventory.add('lure');
        say(LINES.tidePoolFound);
      } else {
        say(LINES.tidePoolEmpty);
      }
      return;
    case 'shell':
      if (!story.shellFound) {
        story.shellFound = true;
        inventory.add('shell');
        say(LINES.shellFound);
      } else {
        say('The tide pool keeps its other secrets for another night.');
      }
      return;
    case 'seagull':
      say(LINES.seagull);
      return;
    case 'boat':
      say(LINES.boat);
      return;
    case 'lamp':
      if (story.lampLit) {
        say(LINES.ending);
      } else if (!story.oilInLamp) {
        say(LINES.lampDark);
      } else {
        say(LINES.needMatches);
      }
      return;
    case 'crank':
      if (!story.crankTurned) {
        story.crankTurned = true;
        say(LINES.crank);
      } else {
        say('The lamp already sits high in the lens, waiting for its flame.');
      }
      return;
    case 'drawer':
      if (!story.matchesTaken) {
        story.matchesTaken = true;
        inventory.add('matches');
        say(LINES.drawer);
      } else {
        say('The drawer is empty now, save for a smell of struck matches.');
      }
      return;
    case 'oilshelf':
      if (!story.oilTaken) {
        story.oilTaken = true;
        inventory.add('oilcan');
        say('The oil can, full and heavy. The lamp will drink well tonight.');
      } else {
        say('The shelf holds only dust and an old wick-trimmer now.');
      }
      return;
    case 'window':
      say(LINES.window);
      return;
    case 'stairs':
      story.scene = 'cliffside';
      say('Back down the winding stair, into the salt air.');
      return;
    default:
      say('Nothing to do here.');
  }
}
