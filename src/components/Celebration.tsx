import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Wind, RotateCcw } from "lucide-react";
import Section from "./Section";
import Countdown from "./Countdown";
import Fireworks from "./Fireworks";
import { bigCelebration, gentleRain } from "@/lib/fx";
import { cn } from "@/utils/cn";

const TITLE = "HAPPY BIRTHDAY";

const BALLOONS = [
  { left: "3%", top: "4%", color: "#ff6b9d", dur: 5.2, delay: 0, size: 1 },
  { left: "13%", top: "30%", color: "#c4b5fd", dur: 6.4, delay: 0.8, size: 0.8 },
  { left: "24%", top: "0%", color: "#a78bfa", dur: 6.8, delay: 1.6, size: 0.72 },
  { left: "84%", top: "6%", color: "#ff3b6b", dur: 5.8, delay: 0.4, size: 1.05 },
  { left: "93%", top: "32%", color: "#ffd1e3", dur: 7.1, delay: 1.2, size: 0.85 },
  { left: "71%", top: "0%", color: "#ffc94d", dur: 6.0, delay: 0.2, size: 0.7 },
];

function Balloon({ b }: { b: (typeof BALLOONS)[number] }) {
  return (
    <motion.div
      className="pointer-events-none absolute hidden sm:block"
      style={{ left: b.left, top: b.top }}
      animate={{ y: [0, -26, 0], rotate: [-3, 3, -3] }}
      transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="relative" style={{ width: 56 * b.size, height: 68 * b.size }}>
        <div
          className="h-full w-full rounded-[50%_50%_50%_50%/55%_55%_45%_45%]"
          style={{
            background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.85), ${b.color} 48%, rgba(0,0,0,.16))`,
            boxShadow: `0 10px 26px -6px ${b.color}99`,
          }}
        />
        <div
          className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 rotate-45"
          style={{ background: b.color }}
        />
      </div>
      <div className="mx-auto h-16 w-[2px] bg-gradient-to-b from-white/50 to-transparent" />
    </motion.div>
  );
}

type Sprinkle = { left: number; top: number; rot: number; color: string };

function Tier({
  bodyClass,
  wClass,
  icing,
  sprinkles,
  children,
}: {
  bodyClass: string;
  wClass: string;
  icing: string;
  sprinkles: Sprinkle[];
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("relative rounded-t-xl shadow-[inset_0_-12px_26px_rgba(0,0,0,0.2)]", wClass, bodyClass)}>
      <div
        className="absolute inset-x-0 top-0 h-[26px] rounded-t-xl"
        style={{
          background: `
            linear-gradient(${icing}, ${icing}) top/100% 12px no-repeat,
            radial-gradient(circle at 11px 0, ${icing} 10px, transparent 11px) top/22px 26px repeat-x,
            radial-gradient(circle at 31px 6px, ${icing} 7px, transparent 8px) top/40px 26px repeat-x`,
        }}
      />
      {sprinkles.map((s, i) => (
        <span
          key={i}
          className="absolute h-[5px] w-2 rounded-full"
          style={{ left: `${s.left}%`, top: `${s.top}%`, background: s.color, transform: `rotate(${s.rot}deg)`, opacity: 0.9 }}
        />
      ))}
      {children}
    </div>
  );
}

function Cake({ blown }: { blown: boolean[] }) {
  const sprinkles = useMemo(() => {
    const colors = ["#ffffff", "#ffc94d", "#c4b5fd", "#ff8fb3", "#7dd3fc"];
    const mk = (offset: number): Sprinkle[] =>
      Array.from({ length: 16 }, (_, i) => ({
        left: 4 + Math.random() * 92,
        top: 34 + Math.random() * 60,
        rot: Math.random() * 180,
        color: colors[(i + offset) % colors.length],
      }));
    return [mk(0), mk(3), mk(5)];
  }, []);

  return (
    <div className="relative mx-auto mt-4 w-fit">
      {/* warm glow under the cake */}
      <div className="absolute -inset-12 -z-10 rounded-full bg-blush-500/25 blur-3xl" />

      {/* sparkles */}
      {[
        { left: "-8%", top: "18%", d: "0s", c: "text-gold-300" },
        { left: "104%", top: "10%", d: ".7s", c: "text-blush-300" },
        { left: "-4%", top: "62%", d: "1.3s", c: "text-lav-300" },
        { left: "100%", top: "58%", d: ".4s", c: "text-gold-300" },
        { left: "30%", top: "-16%", d: "1s", c: "text-blush-300" },
        { left: "66%", top: "-12%", d: "1.7s", c: "text-lav-300" },
      ].map((s, i) => (
        <span
          key={i}
          className={cn("animate-twinkle absolute text-xl sm:text-2xl", s.c)}
          style={{ left: s.left, top: s.top, animationDelay: s.d }}
        >
          ✦
        </span>
      ))}

      {/* plate */}
      <div className="mx-auto h-5 w-[24rem] max-w-[88vw] rounded-[50%] bg-gradient-to-b from-white/30 to-white/5 shadow-[0_14px_34px_rgba(0,0,0,0.45)]" />

      <div className="-mt-1 flex flex-col items-center">
        <Tier
          wClass="w-[86vw] max-w-[24rem] h-24"
          bodyClass="bg-gradient-to-b from-pink-400 via-rose-500 to-rose-600"
          icing="#ffe3ee"
          sprinkles={sprinkles[0]}
        />
        <Tier
          wClass="w-[68vw] max-w-[19rem] h-20"
          bodyClass="bg-gradient-to-b from-rose-300 via-pink-400 to-rose-500"
          icing="#fff0f5"
          sprinkles={sprinkles[1]}
        />
        <Tier
          wClass="w-[52vw] max-w-[14rem] h-16"
          bodyClass="bg-gradient-to-b from-rose-200 via-pink-300 to-pink-400"
          icing="#ffffff"
          sprinkles={sprinkles[2]}
        >
          {/* candles */}
          <div className="absolute -top-[68px] left-1/2 flex -translate-x-1/2 items-end gap-2.5 sm:gap-3">
            {blown.map((b, i) => (
              <div key={i} className="relative flex flex-col items-center">
                {b ? (
                  <div className="h-[22px] w-2 animate-smoke rounded-full bg-white/60 blur-[3px]" />
                ) : (
                  <div className="flame" />
                )}
                <div className="h-[3px] w-[3px] rounded-full bg-neutral-800" />
                <div
                  className="h-9 w-2.5 rounded-[3px]"
                  style={{
                    background: "repeating-linear-gradient(45deg,#ffffff 0 4px,#ff8fb3 4px 8px)",
                    boxShadow: "inset -2px 0 3px rgba(0,0,0,.22)",
                  }}
                />
              </div>
            ))}
          </div>
        </Tier>
      </div>
    </div>
  );
}

export default function Celebration() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px -10% 0px" });
  const [blown, setBlown] = useState<boolean[]>([false, false, false, false, false]);
  const [allBlown, setAllBlown] = useState(false);
  const [boost, setBoost] = useState(false);

  // gentle confetti rain while the section is on screen
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(gentleRain, 4200);
    return () => clearInterval(id);
  }, [inView]);

  const blow = () => {
    if (allBlown) return;
    blown.forEach((b, i) => {
      if (!b) {
        setTimeout(() => {
          setBlown((prev) => {
            const n = [...prev];
            n[i] = true;
            return n;
          });
        }, 200 + i * 260);
      }
    });
    setTimeout(
      () => {
        setAllBlown(true);
        bigCelebration();
        setBoost(true);
        setTimeout(() => setBoost(false), 9000);
      },
      200 + blown.length * 260 + 500
    );
  };

  const relight = () => {
    setBlown([false, false, false, false, false]);
    setAllBlown(false);
  };

  return (
    <Section id="celebrate" className="pt-28 sm:pt-36">
      <div ref={ref} className="relative">
        <Fireworks active={inView} rate={boost ? 380 : 950} />

        {BALLOONS.map((b, i) => (
          <Balloon key={i} b={b} />
        ))}

        <div className="relative text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-script text-4xl text-blush-400 text-glow-soft sm:text-6xl"
          >
            make a wish… ✨
          </motion.p>

          <h2 className="mt-4 font-display font-black leading-[1.02]">
            <span className="block text-[10.5vw] sm:text-7xl md:text-8xl">
              {TITLE.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 70, rotateX: -90 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 * i, duration: 0.7, type: "spring", stiffness: 110 }}
                  className="text-gradient-animated inline-block"
                >
                  {ch === " " ? "\u00A0" : ch}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 0.7, type: "spring", stiffness: 140 }}
              className="mt-3 block font-script text-[13vw] font-normal text-blush-400 text-glow sm:text-8xl"
            >
              My Love <span className="inline-block animate-pulse-heart not-italic">❤️</span>
            </motion.span>
          </h2>

          <Countdown />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 flex justify-center"
          >
            <Cake blown={blown} />
          </motion.div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {!allBlown ? (
              <button
                onClick={blow}
                className="btn-primary inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-base font-semibold text-white sm:text-lg"
              >
                <Wind className="h-5 w-5" />
                Blow out the candles 💨
              </button>
            ) : (
              <>
                <motion.p
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 150, damping: 14 }}
                  className="font-script text-4xl text-gold-300 text-glow-soft sm:text-6xl"
                >
                  ✨ Wish made! May all your dreams come true ✨
                </motion.p>
                <button
                  onClick={relight}
                  className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/85 transition hover:bg-white/15"
                >
                  <RotateCcw className="h-4 w-4" />
                  Relight the candles 🔥
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
