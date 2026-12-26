import { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Fireworks from "./Fireworks";
import { scrollToTop } from "@/lib/scroll";

export default function Finale() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });

  const stars = useMemo(
    () =>
      Array.from({ length: 130 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 4,
        dur: 2 + Math.random() * 3,
      })),
    []
  );

  return (
    <section
      id="finale"
      ref={ref}
      className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden py-28"
      style={{
        background:
          "radial-gradient(1000px 620px at 50% 112%, rgba(255,107,157,.24), transparent 62%), linear-gradient(180deg, #0a0518 0%, #160a2e 45%, #2a1052 100%)",
      }}
    >
      {/* twinkling stars */}
      {stars.map((s, i) => (
        <span
          key={i}
          aria-hidden
          className="animate-twinkle absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}

      {/* glowing moon */}
      <div
        aria-hidden
        className="absolute right-[7%] top-[9%] h-24 w-24 rounded-full sm:h-36 sm:w-36"
        style={{
          background: "radial-gradient(circle at 35% 30%, #fffbe8, #ffe9a8 55%, #f5cf7d)",
          boxShadow:
            "0 0 60px 22px rgba(255,240,200,.35), 0 0 150px 70px rgba(255,200,150,.16)",
        }}
      >
        <span className="absolute left-[22%] top-[30%] h-5 w-5 rounded-full bg-[#eed9a0]/70 sm:h-7 sm:w-7" />
        <span className="absolute left-[52%] top-[55%] h-3.5 w-3.5 rounded-full bg-[#eed9a0]/60 sm:h-5 sm:w-5" />
        <span className="absolute left-[38%] top-[68%] h-2.5 w-2.5 rounded-full bg-[#eed9a0]/60" />
      </div>

      {/* shooting star */}
      <span
        aria-hidden
        className="animate-shooting absolute left-[8%] top-[16%] h-[2px] w-28 rounded-full bg-gradient-to-r from-white to-transparent"
        style={{ animationDelay: "2.5s" }}
      />

      {/* ambient fireworks */}
      <Fireworks active={inView} rate={850} />

      {/* drifting hearts */}
      {["8%", "16%", "84%", "90%"].map((l, i) => (
        <span
          key={i}
          aria-hidden
          className="animate-float pointer-events-none absolute top-[70%] select-none text-2xl opacity-40"
          style={{ left: l, animationDelay: `${i * 1.1}s` }}
        >
          ❤️
        </span>
      ))}

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-script text-4xl text-lav-300 text-glow-soft sm:text-6xl"
        >
          and always…
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.15 }}
          className="mx-auto mt-6 max-w-3xl font-display text-2xl font-medium leading-relaxed text-white/90 sm:text-4xl md:text-[2.7rem]"
        >
          “No matter how many birthdays come and go, I’ll always wish to celebrate every
          single one with you.”
        </motion.h2>

        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.5, duration: 0.9, type: "spring", stiffness: 110, damping: 14 }}
          className="mt-14"
        >
          <p className="font-display text-[13vw] font-black leading-[1.05] sm:text-7xl md:text-8xl">
            <span className="text-gradient-animated text-glow">I LOVE YOU</span>
          </p>
          <p className="mt-1 font-display text-[13vw] font-black leading-[1.05] sm:text-7xl md:text-8xl">
            <span className="text-gradient-animated text-glow">SO MUCH</span>{" "}
            <span className="animate-pulse-heart inline-block text-[11vw] sm:text-7xl md:text-8xl">❤️</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-10 font-script text-3xl text-blush-300 text-glow-soft sm:text-5xl"
        >
          happy birthday, my love 🎂🌹
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <button
            onClick={scrollToTop}
            className="glass-card mt-12 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm text-white/85 transition hover:scale-105 hover:bg-white/15"
          >
            <ArrowUp size={16} />
            Back to the beginning
          </button>
        </motion.div>
      </div>
    </section>
  );
}
