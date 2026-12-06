// characters.js — the people (and one gull) of Gull Rock, drawn as flat painted
// figures with silhouettes that read at a glance: Mira's red hood, Bram's
// yellow oilskin and white beard, the gull's grey wings.

import { PALETTE } from './config.js';

/**
 * Draw Mira mid-stride. `facing` is -1 (left) or 1 (right); `step` is the walk
 * phase in radians; `x, y` is the ground point under her feet.
 */
export function drawMira(ctx, x, y, facing, step, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);
  const bob = Math.abs(Math.sin(step)) * 3;
  const swing = Math.sin(step) * 9;
  ctx.translate(0, -bob);

  // Shadow.
  ctx.fillStyle = 'rgba(10, 8, 20, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs: dark boots stepping.
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(swing, 0);
  ctx.moveTo(0, -34);
  ctx.lineTo(-swing, 0);
  ctx.stroke();

  // Cloak: the red shape that reads as Mira from across the scene.
  ctx.fillStyle = PALETTE.cloakRed;
  ctx.beginPath();
  ctx.moveTo(0, -96);
  ctx.quadraticCurveTo(22, -92, 24, -66);
  ctx.quadraticCurveTo(26, -46, 18, -32);
  ctx.lineTo(-18, -32);
  ctx.quadraticCurveTo(-26, -46, -24, -66);
  ctx.quadraticCurveTo(-22, -92, 0, -96);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.cloakDark;
  ctx.beginPath();
  ctx.moveTo(-18, -32);
  ctx.lineTo(18, -32);
  ctx.lineTo(12, -52);
  ctx.lineTo(-12, -52);
  ctx.closePath();
  ctx.fill();

  // Hood and face: a pale oval under the red hood.
  ctx.fillStyle = PALETTE.cloakRed;
  ctx.beginPath();
  ctx.arc(2, -104, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2d7b6';
  ctx.beginPath();
  ctx.arc(7, -102, 11, 0, Math.PI * 2);
  ctx.fill();
  // Hair escaping the hood.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.arc(0, -112, 10, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  // Her arm, reaching a little as she walks.
  ctx.strokeStyle = PALETTE.cloakRed;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(8, -78);
  ctx.lineTo(16 + swing * 0.4, -58);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draw Bram, the old fisherman, sitting by his boat with his rod. He never
 * walks — he remembers, and that is his whole job in the story.
 */
export function drawBram(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Shadow and the rock he sits on.
  ctx.fillStyle = 'rgba(10, 8, 20, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b5a52';
  ctx.beginPath();
  ctx.ellipse(0, -6, 34, 16, 0, Math.PI, 0);
  ctx.fill();

  // Legs stretched out, boots in the sand.
  ctx.strokeStyle = '#4a3a2e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -16);
  ctx.lineTo(26, 0);
  ctx.moveTo(4, -16);
  ctx.lineTo(34, -2);
  ctx.stroke();

  // Yellow oilskin coat, the second silhouette of the scene.
  ctx.fillStyle = PALETTE.oilskinYellow;
  ctx.beginPath();
  ctx.moveTo(0, -78);
  ctx.quadraticCurveTo(24, -74, 26, -48);
  ctx.quadraticCurveTo(28, -28, 16, -14);
  ctx.lineTo(-16, -14);
  ctx.quadraticCurveTo(-28, -28, -26, -48);
  ctx.quadraticCurveTo(-24, -74, 0, -78);
  ctx.closePath();
  ctx.fill();

  // Head, beard, and his flat cap.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(2, -88, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-10, -82);
  ctx.quadraticCurveTo(2, -58, 14, -82);
  ctx.quadraticCurveTo(2, -74, -10, -82);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a4a3a';
  ctx.beginPath();
  ctx.ellipse(2, -98, 16, 6, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-14, -100, 32, 5);

  // His fishing rod, leaning on the sky.
  ctx.strokeStyle = '#7a5a34';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, -60);
  ctx.lineTo(72, -150);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240, 230, 200, 0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(72, -150);
  ctx.quadraticCurveTo(60, -110, 66, -72);
  ctx.stroke();
  ctx.restore();
}

/** The gull on its post, unimpressed, occasionally ruffling its wings. */
export function drawSeagull(ctx, x, y, time, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const ruffle = Math.sin(time * 0.002) > 0.92 ? -6 : 0;

  ctx.fillStyle = '#dfe4ea';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing.
  ctx.fillStyle = '#aeb8c4';
  ctx.beginPath();
  ctx.ellipse(-2, -2 + ruffle, 12, 6, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Head and beak.
  ctx.fillStyle = '#f4f6f8';
  ctx.beginPath();
  ctx.arc(14, -10, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a33d';
  ctx.beginPath();
  ctx.moveTo(20, -11);
  ctx.lineTo(28, -8);
  ctx.lineTo(20, -6);
  ctx.closePath();
  ctx.fill();
  // Eye.
  ctx.fillStyle = '#1c2438';
  ctx.beginPath();
  ctx.arc(15, -11, 1.6, 0, Math.PI * 2);
  ctx.fill();
  // Legs on the post.
  ctx.strokeStyle = '#e8a33d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, 9);
  ctx.lineTo(-4, 16);
  ctx.moveTo(4, 9);
  ctx.lineTo(4, 16);
  ctx.stroke();
  ctx.restore();
}

/** A small oil can, drawn for the inventory strip. */
export function drawOilCanIcon(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(-14, -8, 28, 16);
  ctx.beginPath();
  ctx.moveTo(14, -4);
  ctx.lineTo(26, -14);
  ctx.lineTo(26, -2);
  ctx.lineTo(14, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6a2e';
  ctx.fillRect(-10, -16, 12, 8);
  ctx.restore();
}

/** A brass key, drawn for the inventory strip. */
export function drawKeyIcon(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#e8c86a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-8, 0, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(22, 0);
  ctx.moveTo(16, 0);
  ctx.lineTo(16, 8);
  ctx.moveTo(22, 0);
  ctx.lineTo(22, 8);
  ctx.stroke();
  ctx.restore();
}

/** A silver lure, drawn for the inventory strip. */
export function drawLureIcon(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#dfe8f0';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 6, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9fb4c8';
  ctx.beginPath();
  ctx.ellipse(-2, 0, 10, 4, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-16, 6);
  ctx.quadraticCurveTo(-22, 12, -16, 16);
  ctx.stroke();
  ctx.restore();
}

/** A spiral shell, drawn for the inventory strip. */
export function drawShellIcon(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#f0d9b5';
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c98a5a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 1.5);
  ctx.stroke();
  ctx.restore();
}

/** A box of matches, drawn for the inventory strip. */
export function drawMatchesIcon(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#b3372f';
  ctx.fillRect(-14, -9, 28, 18);
  ctx.fillStyle = '#f4e8c8';
  ctx.fillRect(-14, -9, 28, 6);
  ctx.fillStyle = '#2a2118';
  ctx.font = 'bold 7px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MATCH', 0, 5);
  ctx.restore();
}
