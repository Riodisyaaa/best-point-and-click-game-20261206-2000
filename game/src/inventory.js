// inventory.js — the inventory strip along the bottom of the screen: the
// objects Mira carries, drawn as little painted icons. Click one to pick it
// up in her hand, then click a hotspot to use it there.

import { VIEW_WIDTH, VIEW_HEIGHT, ITEMS } from './config.js';
import {
  drawLureIcon,
  drawShellIcon,
  drawKeyIcon,
  drawOilCanIcon,
  drawMatchesIcon,
} from './characters.js';

const SLOT = 64;
const GAP = 10;
const STRIP_H = 84;

const ICON_DRAWERS = {
  lure: drawLureIcon,
  shell: drawShellIcon,
  key: drawKeyIcon,
  oilcan: drawOilCanIcon,
  matches: drawMatchesIcon,
};

export class Inventory {
  constructor() {
    this.items = []; // item ids, in the order Mira found them
    this.selected = null; // the item id in her hand, or null
  }

  has(id) {
    return this.items.includes(id);
  }

  add(id) {
    if (!this.has(id)) this.items.push(id);
  }

  remove(id) {
    this.items = this.items.filter((item) => item !== id);
    if (this.selected === id) this.selected = null;
  }

  /** The strip's left edge, so the slots centre under the scene. */
  stripX() {
    const total = this.items.length * SLOT + (this.items.length - 1) * GAP;
    return (VIEW_WIDTH - total) / 2;
  }

  stripY() {
    return VIEW_HEIGHT - STRIP_H - 8;
  }

  /** Which slot, if any, sits under a canvas point. */
  slotAt(px, py) {
    const y = this.stripY();
    if (py < y || py > y + SLOT + 8) return null;
    const x0 = this.stripX();
    for (let i = 0; i < this.items.length; i++) {
      const sx = x0 + i * (SLOT + GAP);
      if (px >= sx && px <= sx + SLOT) return this.items[i];
    }
    return null;
  }

  /** Click a slot: pick the item up, or put it back down. Returns true if a slot was hit. */
  handleClick(px, py) {
    const id = this.slotAt(px, py);
    if (!id) return false;
    this.selected = this.selected === id ? null : id;
    return true;
  }

  draw(ctx) {
    const y = this.stripY();
    const x0 = this.stripX();

    // The strip's own label, small and out of the way.
    ctx.save();
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(244, 232, 200, 0.85)';
    ctx.fillText('MIRA’S POCKETS', x0, y - 8);

    for (let i = 0; i < this.items.length; i++) {
      const id = this.items[i];
      const sx = x0 + i * (SLOT + GAP);
      const isSelected = this.selected === id;

      // Slot tile: parchment when idle, gold and lifted when in hand.
      ctx.fillStyle = isSelected ? '#ffd98a' : 'rgba(20, 14, 32, 0.78)';
      ctx.beginPath();
      ctx.roundRect(sx, y - (isSelected ? 8 : 0), SLOT, SLOT, 10);
      ctx.fill();
      ctx.strokeStyle = isSelected ? '#7e241f' : 'rgba(244, 232, 200, 0.5)';
      ctx.lineWidth = isSelected ? 3 : 1.5;
      ctx.stroke();

      const drawer = ICON_DRAWERS[id];
      if (drawer) drawer(ctx, sx + SLOT / 2, y + SLOT / 2 - (isSelected ? 8 : 0), 1.15);

      // The item's name under its icon.
      ctx.font = '12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = isSelected ? '#7e241f' : '#f4e8c8';
      ctx.fillText(ITEMS[id].name, sx + SLOT / 2, y + SLOT - 8 - (isSelected ? 8 : 0));
    }
    ctx.restore();
  }
}
