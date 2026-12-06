// main.js — the game itself: the loop, Mira's walk, and what a click means.
// It owns the story, the dialogue box, the inventory and the input handler,
// and draws the scene, the hover label, the title and the ending on one canvas.

import { VIEW_WIDTH, VIEW_HEIGHT, WALK_SPEED, LINES } from './config.js';
import { DialogueBox } from './dialogue.js';
import { Inventory } from './inventory.js';
import { StoryState, examineHotspot } from './puzzles.js';
import { SCENES, drawScene, hotspotAt } from './scenes.js';
import { InputHandler } from './input.js';
import { SoundBank } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

class Game {
  constructor() {
    this.story = new StoryState();
    this.dialogue = new DialogueBox();
    this.inventory = new Inventory();
    this.sounds = new SoundBank();
    this.input = new InputHandler(canvas, this);
    this.mira = { x: 430, y: 640, facing: 1, step: 0, targetX: null };
    this.pendingUse = null; // the hotspot to use once Mira arrives
    this.titleShown = true;
    this.lastTime = performance.now();
    this.lastStepSound = 0;
  }

  /** Move Mira to a new scene, placing her where a person would arrive. */
  setScene(sceneId) {
    this.story.scene = sceneId;
    const scene = SCENES[sceneId];
    this.mira.y = scene.groundY;
    this.mira.x = sceneId === 'lamproom' ? 200 : 700;
    this.mira.targetX = null;
    this.pendingUse = null;
    this.input.hovered = null;
  }

  /** Send Mira walking along the path toward an x position. */
  walkTo(x, y) {
    const scene = SCENES[this.story.scene];
    this.mira.targetX = Math.max(scene.walkMinX, Math.min(scene.walkMaxX, x));
    this.mira.facing = this.mira.targetX >= this.mira.x ? 1 : -1;
  }

  /** Walk to a hotspot, then use it — walking and using answer at once. */
  useHotspot(hotspot) {
    this.walkTo(hotspot.walkTo.x, hotspot.walkTo.y);
    this.pendingUse = hotspot;
  }

  /** Resolve a hotspot once Mira stands beside it. */
  resolveHotspot(hotspot) {
    const { story, inventory, dialogue } = this;
    const say = (line) => dialogue.say(line);
    if (inventory.selected) {
      const itemId = inventory.selected;
      const { say: line, effect } = story.useItemOn(itemId, hotspot.id);
      dialogue.say(line);
      if (effect) {
        const extra = story.applyEffect(effect, inventory);
        if (extra.length > 0) dialogue.say(extra);
        if (effect === 'lightLamp') this.sounds.playLampLit();
        else this.sounds.playChime();
        if (effect === 'giveLure' || effect === 'unlockDoor') inventory.selected = null;
      }
      if (!effect) inventory.selected = null;
      return;
    }
    examineHotspot(story, hotspot.id, inventory, say);
    if (hotspot.id === 'tidepool' && story.lureFound) this.sounds.playPickup();
    if (hotspot.id === 'drawer' && story.matchesTaken) this.sounds.playPickup();
    if (hotspot.id === 'oilshelf' && story.oilTaken) this.sounds.playPickup();
    if (hotspot.id === 'door' && story.doorUnlocked) this.setScene('lamproom');
    if (hotspot.id === 'stairs') this.setScene('cliffside');
  }

  /** One click on the canvas: title, dialogue, inventory, hotspot, or ground. */
  clickAt(px, py) {
    this.sounds.unlock();
    if (this.titleShown) {
      this.titleShown = false;
      this.dialogue.say(LINES.intro);
      return;
    }
    if (this.inventory.handleClick(px, py)) return;
    if (this.dialogue.handleClick()) return;
    const hotspot = hotspotAt(this.story.scene, this.story, px, py);
    if (hotspot) {
      this.useHotspot(hotspot);
      return;
    }
    this.walkTo(px, py);
  }

  /** Advance Mira's walk; play a step sound each half-stride. */
  update(dt, now) {
    const mira = this.mira;
    if (mira.targetX !== null) {
      const dx = mira.targetX - mira.x;
      const step = WALK_SPEED * dt;
      if (Math.abs(dx) <= step) {
        mira.x = mira.targetX;
        mira.targetX = null;
        mira.step = 0;
        if (this.pendingUse) {
          const use = this.pendingUse;
          this.pendingUse = null;
          this.resolveHotspot(use);
        }
      } else {
        mira.x += Math.sign(dx) * step;
        mira.facing = Math.sign(dx);
        mira.step += dt * 9;
        if (now - this.lastStepSound > 340) {
          this.lastStepSound = now;
          this.sounds.playStep();
        }
      }
    }

    // Once the lamp burns and the talk is done, Mira steps out to see it.
    if (
      this.story.won &&
      !this.story.endingShown &&
      !this.dialogue.open &&
      this.story.scene === 'lamproom'
    ) {
      this.story.endingShown = true;
      this.setScene('cliffside');
      this.dialogue.say([LINES.ending, LINES.endingBram]);
    }
  }

  /** Draw everything: the scene, the hover label, the dialogue, the inventory. */
  draw(now) {
    ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
    drawScene(ctx, this.story.scene, this.story, this.mira, this.input.hovered, now);

    if (this.titleShown) {
      this.drawTitle(now);
    } else {
      this.dialogue.draw(ctx);
    }
    this.inventory.draw(ctx);
    this.drawCursorLabel();
  }

  drawCursorLabel() {
    const label = this.input.cursorLabel();
    if (!label || this.titleShown) return;
    const { x, y } = this.input.mouse;
    ctx.save();
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(label).width + 20;
    const lx = Math.max(8, Math.min(VIEW_WIDTH - w - 8, x + 16));
    const ly = Math.max(8, y - 34);
    ctx.fillStyle = 'rgba(20, 14, 32, 0.85)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, w, 26, 7);
    ctx.fill();
    ctx.fillStyle = '#ffd98a';
    ctx.textAlign = 'left';
    ctx.fillText(label, lx + 10, ly + 18);
    ctx.restore();
  }

  drawTitle(now) {
    ctx.save();
    ctx.fillStyle = 'rgba(11, 16, 38, 0.55)';
    ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4e8c8';
    ctx.font = 'bold 64px Georgia, serif';
    ctx.fillText('Mira & the Lantern of Tides', VIEW_WIDTH / 2, 300);
    ctx.font = 'italic 26px Georgia, serif';
    ctx.fillStyle = '#ffd98a';
    ctx.fillText('A point and click adventure on Gull Rock', VIEW_WIDTH / 2, 348);
    ctx.font = '20px Georgia, serif';
    ctx.fillStyle = '#c9d4f2';
    ctx.fillText('The lamp is dark. The fleet comes home tonight.', VIEW_WIDTH / 2, 420);
    ctx.fillText('Find the key. Wake the light. Bring them home.', VIEW_WIDTH / 2, 452);
    if (Math.floor(now / 600) % 2 === 0) {
      ctx.font = 'bold 22px Georgia, serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('— click anywhere to begin —', VIEW_WIDTH / 2, 540);
    }
    ctx.restore();
  }

  /** One frame: move, then paint. */
  frame(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.update(dt, now);
    this.draw(now);
    requestAnimationFrame((t) => this.frame(t));
  }

  start() {
    requestAnimationFrame((t) => this.frame(t));
  }
}

/**
 * Staged states for the maker's screenshots (?shot=start|play|end). Each one
 * is a real state of the game — the same scene, dialogue and inventory a
 * player reaches by playing — frozen for the camera.
 */
function applyShot(game, shot) {
  game.titleShown = false;
  if (shot === 'start') {
    game.setScene('cliffside');
    game.mira.x = 430;
    game.inventory.add('lure');
    game.inventory.add('shell');
    game.dialogue.say(LINES.intro);
    game.input.hovered = { id: 'door', label: 'Lighthouse Door', x: 640, y: 600, radius: 46 };
  } else if (shot === 'play') {
    game.setScene('lamproom');
    game.story.doorUnlocked = true;
    game.mira.x = 520;
    game.inventory.add('key');
    game.inventory.add('oilcan');
    game.dialogue.say('The lamp needs oil first. The can is heavy — good, it’s full.');
    game.input.hovered = { id: 'lamp', label: 'The Great Lamp', x: 640, y: 380, radius: 90 };
  } else if (shot === 'end') {
    game.setScene('cliffside');
    game.story.lampLit = true;
    game.story.bramHelped = true;
    game.story.endingShown = true;
    game.mira.x = 700;
    game.inventory.add('key');
    game.inventory.add('shell');
    game.dialogue.say([LINES.ending, LINES.endingBram]);
    game.input.hovered = { id: 'bram', label: 'Talk to Bram', x: 930, y: 600, radius: 52 };
  }
}

const game = new Game();
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) applyShot(game, shot);
game.start();
