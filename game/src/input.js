// input.js — the mouse and the keyboard. Hovering a hotspot changes the
// cursor and names the spot; clicking the ground sends Mira walking; clicking
// a hotspot walks her there first and then uses it, so walking and using
// answer at once. Tab cycles the spots for keyboard players.

import { hotspotAt, visibleHotspots } from './scenes.js';

export class InputHandler {
  constructor(canvas, game) {
    this.canvas = canvas;
    this.game = game; // the Game object in main.js, which owns the state
    this.hovered = null;
    this.mouse = { x: 0, y: 0 };
    this.focusIndex = -1; // which hotspot Tab has focused, or -1

    canvas.addEventListener('mousemove', (e) => this.onMove(e));
    canvas.addEventListener('click', (e) => this.onClick(e));
    window.addEventListener('keydown', (e) => this.onKey(e));
  }

  /** Translate a browser event into canvas coordinates (the canvas is 1280x800). */
  toCanvas(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * this.canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * this.canvas.height,
    };
  }

  onMove(e) {
    const p = this.toCanvas(e);
    this.mouse = p;
    const { story } = this.game;
    this.hovered = hotspotAt(this.game.story.scene, story, p.x, p.y);
    this.updateCursor();
  }

  /** The cursor says what will answer back: a hand on a hotspot, feet on the ground. */
  updateCursor() {
    const { inventory } = this.game;
    if (this.hovered) {
      this.canvas.style.cursor = inventory.selected ? 'copy' : 'pointer';
    } else if (this.game.dialogue.open) {
      this.canvas.style.cursor = 'pointer';
    } else {
      this.canvas.style.cursor = 'default';
    }
  }

  onClick(e) {
    const p = this.toCanvas(e);
    this.game.clickAt(p.x, p.y);
  }

  onKey(e) {
    const { game } = this;
    if (e.key === 'Escape') {
      if (game.dialogue.open) game.dialogue.advance();
      else game.inventory.selected = null;
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const spots = visibleHotspots(game.story.scene, game.story);
      if (spots.length === 0) return;
      this.focusIndex = (this.focusIndex + 1) % spots.length;
      this.hovered = spots[this.focusIndex];
      this.updateCursor();
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && this.hovered) {
      e.preventDefault();
      game.useHotspot(this.hovered);
      return;
    }
    // Arrow keys nudge Mira along the path without the mouse.
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const dir = e.key === 'ArrowLeft' ? -1 : 1;
      game.walkTo(game.mira.x + dir * 60, game.mira.y);
    }
  }

  /** The label drawn beside the cursor: what this spot is, or what the held item will do. */
  cursorLabel() {
    if (!this.hovered) return null;
    const { inventory } = this.game;
    if (inventory.selected) {
      const itemName = inventory.selected === 'key' ? 'Brass Key'
        : inventory.selected === 'lure' ? 'Silver Lure'
        : inventory.selected === 'oilcan' ? 'Oil Can'
        : inventory.selected === 'matches' ? 'Matches'
        : 'Shell';
      return `Use ${itemName} on ${this.hovered.label}`;
    }
    return this.hovered.label;
  }
}
