// dialogue.js — the dialogue box at the foot of the scene: one line at a time,
// a name when someone else speaks, and a "click to continue" nudge. Lines are
// queued so a chain of story beats can play in order without waiting on the
// player to do anything but read.

import { VIEW_WIDTH, VIEW_HEIGHT, PALETTE } from './config.js';

// The dialogue panel sits at the TOP of the screen, as a caption over the sky,
// so it never covers the cliff path, the tide pool, or the inventory strip
// along the bottom — both stay readable in one screenshot.
const BOX_X = 90;
const BOX_Y = 20;
const BOX_W = VIEW_WIDTH - 180;
const BOX_H = 96;

export class DialogueBox {
  constructor() {
    this.queue = [];
    this.current = null; // the line on screen now, or null
    this.shownAt = 0;
  }

  /** Queue a line (or several). The first shows at once if the box is empty. */
  say(line) {
    if (Array.isArray(line)) this.queue.push(...line);
    else this.queue.push(line);
    if (!this.current) this.advance();
  }

  /** Move to the next queued line, or close the box when the queue is empty. */
  advance() {
    this.current = this.queue.shift() ?? null;
    this.shownAt = performance.now();
  }

  get open() {
    return this.current !== null;
  }

  /** A click anywhere while a line is up moves the story on. Returns true if it ate the click. */
  handleClick() {
    if (!this.open) return false;
    this.advance();
    return true;
  }

  draw(ctx) {
    if (!this.current) return;
    ctx.save();

    // Parchment panel with a dark rim.
    ctx.fillStyle = 'rgba(20, 14, 32, 0.82)';
    ctx.beginPath();
    ctx.roundRect(BOX_X - 6, BOX_Y - 6, BOX_W + 12, BOX_H + 12, 12);
    ctx.fill();
    ctx.fillStyle = PALETTE.parchment;
    ctx.beginPath();
    ctx.roundRect(BOX_X, BOX_Y, BOX_W, BOX_H, 10);
    ctx.fill();
    ctx.strokeStyle = '#8a6a45';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(BOX_X, BOX_Y, BOX_W, BOX_H, 10);
    ctx.stroke();

    // Split a "Name: words" line into a name tag and the spoken words.
    const split = this.current.indexOf(': ');
    const name = split > 0 && split < 24 ? this.current.slice(0, split) : null;
    const text = name ? this.current.slice(split + 2) : this.current;

    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    if (name) {
      ctx.font = 'bold 20px Georgia, serif';
      ctx.fillStyle = '#7e241f';
      ctx.fillText(name, BOX_X + 24, BOX_Y + 34);
      ctx.font = 'italic 21px Georgia, serif';
      ctx.fillStyle = PALETTE.ink;
      wrapText(ctx, text, BOX_X + 24, BOX_Y + 64, BOX_W - 48, 26);
    } else {
      ctx.font = 'italic 22px Georgia, serif';
      wrapText(ctx, text, BOX_X + 24, BOX_Y + 42, BOX_W - 48, 28);
    }

    // A blinking "click to continue" nudge, bottom right.
    if (Math.floor(performance.now() / 500) % 2 === 0) {
      ctx.font = '13px Georgia, serif';
      ctx.fillStyle = '#8a6a45';
      ctx.textAlign = 'right';
      ctx.fillText('click to continue ▸', BOX_X + BOX_W - 18, BOX_Y + BOX_H - 12);
    }
    ctx.restore();
  }
}

/** Word-wrap a string inside a box, one line per row. */
export function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let row = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + row * lineHeight);
      line = word;
      row++;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, y + row * lineHeight);
}
