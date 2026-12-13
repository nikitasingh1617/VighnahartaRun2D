import { ctx } from '../core/canvas.js';
import { camera } from '../core/state.js';

const T = () => camera.time;

/* Obstacle shape (from buildObstacles): { x, y (TOP edge), w, h, air }
   Ground obstacles: y = GROUND_Y - h → y + h === GROUND_Y
   Air obstacles:    y is up in the sky → centre = y + h/2          */

export function drawSnowman(o) {
  const bx = o.x + o.w / 2;
  const by = o.y + o.h;
  const h  = o.h;

  const parts = [
    { r: h * 0.225, cy: by - h * 0.225 },
    { r: h * 0.160, cy: by - h * 0.610 },
    { r: h * 0.115, cy: by - h * 0.885 }
  ];
  for (const p of parts) {
    ctx.fillStyle = '#eef4fb';
    ctx.beginPath(); ctx.arc(bx, p.cy, p.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(170,195,220,0.35)';
    ctx.beginPath(); ctx.arc(bx + p.r * 0.25, p.cy + p.r * 0.25, p.r * 0.85, 0, Math.PI * 2); ctx.fill();
  }

  const hy = by - h * 0.885, hr = h * 0.115;

  ctx.fillStyle = '#20242e';
  ctx.beginPath(); ctx.arc(bx - hr * 0.38, hy - hr * 0.15, hr * 0.14, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(bx + hr * 0.38, hy - hr * 0.15, hr * 0.14, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#ff8a1e';
  ctx.beginPath();
  ctx.moveTo(bx - hr * 0.10, hy + hr * 0.22);
  ctx.lineTo(bx + hr * 1.15, hy + hr * 0.42);
  ctx.lineTo(bx - hr * 0.10, hy + hr * 0.62);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#d81f2a';
  ctx.fillRect(bx - hr * 1.05, hy + hr * 1.00, hr * 2.10, hr * 0.42);
  ctx.fillRect(bx + hr * 0.45, hy + hr * 1.30, hr * 0.48, hr * 1.10);

  ctx.fillStyle = '#20242e';
  ctx.fillRect(bx - hr * 0.85, hy - hr * 1.65, hr * 1.70, hr * 0.30);
  ctx.fillRect(bx - hr * 0.60, hy - hr * 2.35, hr * 1.20, hr * 0.72);
}

export function drawGiftPile(o) {
  const bx = o.x + o.w / 2, by = o.y + o.h;
  const boxes = [
    { dx: -o.w * 0.26, w: o.w * 0.50, h: o.h * 0.46, c: '#d81f2a', r: '#ffd24a' },
    { dx:  o.w * 0.20, w: o.w * 0.46, h: o.h * 0.40, c: '#1f8a4c', r: '#ffffff' },
    { dx: -o.w * 0.06, w: o.w * 0.40, h: o.h * 0.34, c: '#2a5fd8', r: '#ffd24a' }
  ];
  const tiers = [0, 0, 1];
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    const gx = bx + b.dx - b.w / 2;
    const gy = by - b.h - (tiers[i] ? o.h * 0.40 : 0);
    ctx.fillStyle = b.c; ctx.fillRect(gx, gy, b.w, b.h);
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(gx, gy + b.h * 0.66, b.w, b.h * 0.34);
    ctx.fillStyle = b.r;
    ctx.fillRect(gx + b.w / 2 - 2.5, gy, 5, b.h);
    ctx.fillRect(gx, gy + b.h / 2 - 2.5, b.w, 5);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.ellipse(bx, by - o.h * 0.74, o.w * 0.24, 4, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSled(o) {
  const bx = o.x + o.w / 2, by = o.y + o.h;

  ctx.strokeStyle = '#9aa7b8'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - o.w / 2, by - 2);
  ctx.lineTo(bx + o.w / 2 - 4, by - 2);
  ctx.quadraticCurveTo(bx + o.w / 2 + 4, by - 2, bx + o.w / 2 + 2, by - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - o.w / 2, by - 8);
  ctx.lineTo(bx + o.w / 2 - 4, by - 8);
  ctx.stroke();

  ctx.fillStyle = '#8a4a22';
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(bx - o.w / 2 + i * (o.w / 3.2), by - o.h + i * 3, o.w / 3.6, 6);
  }
  ctx.fillStyle = '#b5651d';
  ctx.fillRect(bx - o.w / 2, by - o.h, 4, o.h - 6);
  ctx.fillRect(bx + o.w / 2 - 4, by - o.h, 4, o.h - 6);

  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(bx - o.w / 2 + 2, by - o.h, o.w / 2, 2.5);
}

export function drawCandyCane(o) {
  const bx = o.x + o.w / 2, by = o.y + o.h;
  const r  = o.w * 0.34;
  const topY = o.y + r * 2;

  ctx.strokeStyle = '#fdf6ee';
  ctx.lineWidth = o.w * 0.46;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx, topY);
  ctx.arc(bx + r, topY, r, Math.PI, 0);
  ctx.stroke();

  ctx.strokeStyle = '#d81f2a';
  ctx.lineWidth = o.w * 0.46;
  const band = o.h / 7;
  for (let i = 0; i < 6; i++) {
    const y0 = by - i * band - band * 0.6;
    if (y0 < topY + band) continue;
    ctx.beginPath();
    ctx.moveTo(bx, y0);
    ctx.lineTo(bx, y0 - band * 0.42);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(bx + r, topY, r, Math.PI * 1.55, Math.PI * 0.55);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = o.w * 0.14;
  ctx.beginPath();
  ctx.moveTo(bx - o.w * 0.12, by - 4);
  ctx.lineTo(bx - o.w * 0.12, topY + 4);
  ctx.stroke();
}

export function drawSnowball(o) {
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const bob = Math.sin(T() * 3 + o.seed) * 4;
  const r = Math.min(o.w, o.h) * 0.48;

  ctx.fillStyle = 'rgba(190,225,255,0.25)';
  ctx.beginPath(); ctx.arc(cx, cy + bob, r * 1.9, 0, Math.PI * 2); ctx.fill();

  const g = ctx.createRadialGradient(cx - r * 0.3, cy + bob - r * 0.3, r * 0.1, cx, cy + bob, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(1, '#b9d4ea');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy + bob, r, 0, Math.PI * 2); ctx.fill();
}

export function drawStarOrnament(o) {
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const bob = Math.sin(T() * 2.4 + o.seed) * 5;
  const r = Math.min(o.w, o.h) * 0.46;

  ctx.strokeStyle = 'rgba(255,214,120,0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, cy + bob - r);
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy + bob);
  ctx.rotate(T() * 0.7);
  ctx.shadowColor = 'rgba(255,215,90,0.85)';
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#ffd24a';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rr = i % 2 === 0 ? r : r * 0.44;
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}