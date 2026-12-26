import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

type Props = {
  active: boolean;
  rate?: number; // ms between rocket launches
  className?: string;
};

type Rocket = {
  x: number; y: number; vy: number; targetY: number; color: string;
  trail: { x: number; y: number }[];
};
type Particle = {
  x: number; y: number; vx: number; vy: number;
  life: number; max: number; color: string; size: number;
};

const COLORS = ["#ff6b9d", "#ff3b6b", "#ff8fb3", "#c4b5fd", "#e9e2ff", "#ffffff", "#ffc94d"];

export default function Fireworks({ active, rate = 750, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (!active) return;

    let w = canvas.clientWidth || window.innerWidth;
    let h = canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rockets: Rocket[] = [];
    const particles: Particle[] = [];

    const launch = () => {
      const targetY = h * (0.12 + Math.random() * 0.35);
      const distance = h + 10 - targetY;
      rockets.push({
        x: w * (0.08 + Math.random() * 0.84),
        y: h + 10,
        vy: -distance / 52, // reaches target in ~0.87s at 60fps
        targetY,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        trail: [],
      });
    };

    const explode = (r: Rocket) => {
      const n = 70 + ((Math.random() * 40) | 0);
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.3;
        const sp = 90 + Math.random() * 240;
        particles.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          max: 0.9 + Math.random() * 0.9,
          color: Math.random() < 0.75 ? r.color : COLORS[(Math.random() * COLORS.length) | 0],
          size: 1.4 + Math.random() * 1.6,
        });
      }
    };

    launch();
    const t2 = setTimeout(launch, 220);
    const t3 = setTimeout(launch, 480);
    const spawner = setInterval(launch, rate);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();
        r.y += r.vy * 60 * dt;
        r.x += Math.sin(r.y * 0.02) * 0.5;
        if (r.y <= r.targetY) {
          explode(r);
          rockets.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let j = 0; j < r.trail.length; j++) {
          const t = r.trail[j];
          if (j === 0) ctx.moveTo(t.x, t.y);
          else ctx.lineTo(t.x, t.y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 150 * dt;
        p.vx *= 1 - 1.6 * dt;
        p.vy *= 1 - 1.1 * dt;
        p.life -= dt / p.max;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.5 + p.life * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onResize = () => {
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(spawner);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("resize", onResize);
    };
  }, [active, rate]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
