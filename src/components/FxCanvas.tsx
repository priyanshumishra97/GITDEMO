import { useEffect, useRef } from "react";

// Global fixed canvas: floating hearts rising + rose petals falling.
type Heart = {
  x: number; y: number; vy: number; s: number; rot: number; vr: number;
  color: string; a: number; sway: number; phase: number;
};
type Petal = Heart;

const HEART_COLORS = ["255,107,157", "255,143,179", "255,59,107", "196,181,253", "255,255,255", "255,201,77"];
const PETAL_COLORS = ["255,143,179", "255,107,157", "255,179,201", "216,204,255", "255,209,227"];

function drawHeartPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.45, -s, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.45, -s, s, -s * 0.35, 0, s * 0.35);
  ctx.closePath();
}

export default function FxCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const hearts: Heart[] = [];
    const petals: Petal[] = [];
    const heartTarget = Math.max(10, Math.min(24, Math.floor(w / 55)));
    const petalTarget = Math.max(6, Math.min(14, Math.floor(w / 110)));

    const spawnHeart = (initial = false): Heart => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 30,
      vy: 0.35 + Math.random() * 0.75,
      s: 7 + Math.random() * 15,
      rot: (Math.random() - 0.5) * 0.6,
      vr: (Math.random() - 0.5) * 0.01,
      color: HEART_COLORS[(Math.random() * HEART_COLORS.length) | 0],
      a: 0.12 + Math.random() * 0.32,
      sway: 0.4 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
    });
    const spawnPetal = (initial = false): Petal => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -30,
      vy: 0.5 + Math.random() * 1.1,
      s: 5 + Math.random() * 8,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
      color: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
      a: 0.35 + Math.random() * 0.4,
      sway: 0.6 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
    });

    for (let i = 0; i < heartTarget; i++) hearts.push(spawnHeart(true));
    for (let i = 0; i < petalTarget; i++) petals.push(spawnPetal(true));

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < hearts.length; i++) {
        const p = hearts[i];
        p.phase += dt * 2;
        p.y -= p.vy * 60 * dt;
        p.x += Math.sin(p.phase) * p.sway * 24 * dt;
        p.rot += p.vr;
        if (p.y < -40) hearts[i] = spawnHeart();
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot + Math.sin(p.phase) * 0.25);
        ctx.fillStyle = `rgba(${p.color},${p.a})`;
        drawHeartPath(ctx, p.s);
        ctx.fill();
        ctx.restore();
      }

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.phase += dt * 1.6;
        p.y += p.vy * 60 * dt;
        p.x += Math.sin(p.phase) * p.sway * 20 * dt;
        p.rot += p.vr;
        if (p.y > h + 40) petals[i] = spawnPetal();
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = `rgba(${p.color},${p.a})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.s * 0.55, p.s * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(${p.color},${Math.min(1, p.a + 0.2)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-p.s * 0.45, 0);
        ctx.lineTo(p.s * 0.45, 0);
        ctx.stroke();
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[1]" />;
}
