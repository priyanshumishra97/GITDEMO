import confetti from "canvas-confetti";

export const ROMANTIC_COLORS = [
  "#ff6b9d",
  "#ff8fb3",
  "#ff3b6b",
  "#ffd1e3",
  "#c4b5fd",
  "#e9e2ff",
  "#ffffff",
  "#ffc94d",
];

const heartShape = confetti.shapeFromText({ text: "❤️", scalar: 2 });
const sparkleShape = confetti.shapeFromText({ text: "✨", scalar: 1.7 });
const starShape = confetti.shapeFromText({ text: "⭐", scalar: 1.6 });

export function heartBurst(x = 0.5, y = 0.5, count = 60) {
  confetti({
    particleCount: count,
    spread: 110,
    startVelocity: 42,
    scalar: 1.1,
    gravity: 0.7,
    ticks: 260,
    shapes: [heartShape],
    origin: { x, y },
    zIndex: 999,
    disableForReducedMotion: true,
  });
}

export function confettiBurst(x = 0.5, y = 0.45, count = 110) {
  const base = {
    spread: 65,
    origin: { x, y },
    colors: ROMANTIC_COLORS,
    zIndex: 999,
    disableForReducedMotion: true,
  };
  confetti({ ...base, particleCount: count, angle: 60, startVelocity: 55 });
  confetti({ ...base, particleCount: count, angle: 120, startVelocity: 55 });
}

export function bigCelebration() {
  const end = Date.now() + 2600;
  (function frame() {
    heartBurst(Math.random(), 0.25 + Math.random() * 0.4, 24);
    confetti({
      particleCount: 7,
      spread: 90,
      startVelocity: 50,
      colors: ROMANTIC_COLORS,
      shapes: [sparkleShape],
      origin: { x: Math.random(), y: Math.random() * 0.5 },
      zIndex: 999,
      disableForReducedMotion: true,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  confettiBurst(0.2, 0.6, 90);
  confettiBurst(0.8, 0.6, 90);
  confettiBurst(0.5, 0.3, 120);
  setTimeout(() => {
    confetti({
      particleCount: 170,
      spread: 180,
      startVelocity: 32,
      gravity: 0.8,
      ticks: 340,
      scalar: 1.2,
      colors: ROMANTIC_COLORS,
      shapes: [heartShape, sparkleShape, starShape],
      origin: { x: 0.5, y: 0.35 },
      zIndex: 999,
      disableForReducedMotion: true,
    });
  }, 450);
}

export function gentleRain() {
  confetti({
    particleCount: 22,
    spread: 140,
    startVelocity: 16,
    gravity: 0.45,
    ticks: 340,
    scalar: 0.8,
    colors: ROMANTIC_COLORS,
    origin: { y: -0.05 },
    zIndex: 5,
    disableForReducedMotion: true,
  });
}
