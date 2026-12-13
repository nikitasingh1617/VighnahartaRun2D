import { ctx, W, H } from '../core/canvas.js';
import { state, camera } from '../core/state.js';

let flakes = null;
let lastT = 0;

export function drawSnowAmbient() {
  const t = state.time ?? state.t ?? 0;
  const dt = Math.min(0.05, Math.max(0, t - lastT));
  lastT = t;

  if (!flakes) {
    flakes = [];
    for (let i = 0; i < 130; i++) {
      flakes.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 1 + Math.random() * 2.6,
        vy: 26 + Math.random() * 52,
        vx: -16 + Math.random() * 32,
        ph: Math.random() * 6.28,
        sp: 0.6 + Math.random() * 1.6,
        a: 0.35 + Math.random() * 0.55
      });
    }
  }

  // cancel the world translate so snow stays screen-space
  ctx.save();
  ctx.translate(camera.x || 0, 0);

  for (const f of flakes) {
    f.y += f.vy * dt;
    f.x += (f.vx + Math.sin(t * f.sp + f.ph) * 14) * dt;

    if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
    if (f.x < -8)  f.x += W + 16;
    if (f.x > W + 8) f.x -= W + 16;

    ctx.fillStyle = `rgba(255,255,255,${f.a})`;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}