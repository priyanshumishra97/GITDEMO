import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Infinity as InfinityIcon, Smile, Sparkles, Star, Sunrise } from "lucide-react";
import Section from "./Section";
import { cn } from "@/utils/cn";

const REASONS = [
  {
    icon: Smile,
    title: "Your beautiful smile",
    msg: "It lights up my entire world — every single day, without fail. ☀️",
    grad: "from-amber-300 to-rose-400",
  },
  {
    icon: Sparkles,
    title: "Your cute nature",
    msg: "Every little thing you do makes my heart melt a little more. 🥹",
    grad: "from-pink-400 to-fuchsia-500",
  },
  {
    icon: Sunrise,
    title: "The way you make me happy",
    msg: "You turn ordinary moments into pure magic. ✨",
    grad: "from-orange-300 to-rose-500",
  },
  {
    icon: Heart,
    title: "Your beautiful heart",
    msg: "Kind, warm, gentle and endlessly loving. 💗",
    grad: "from-rose-500 to-red-500",
  },
  {
    icon: Star,
    title: "Every little thing about you",
    msg: "From your laugh to the exact way you say my name. 🌟",
    grad: "from-violet-400 to-purple-600",
  },
  {
    icon: InfinityIcon,
    title: "Simply because you are YOU ❤️",
    msg: "The greatest gift life has ever given me. You are my home. 🏠❤️",
    grad: "from-berry-500 to-pink-600",
  },
];

export default function Reasons() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  return (
    <Section
      id="reasons"
      script="a hundred reasons…"
      title="Why I Love You 💖"
      subtitle="I could write a whole book — but here are my favourites. Tap a card to flip it!"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map((r, i) => {
          const Icon = r.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={cn("flip-card h-60 cursor-pointer sm:h-64", flipped[i] && "flipped")}
              onClick={() => setFlipped((p) => ({ ...p, [i]: !p[i] }))}
            >
              <div className="flip-inner">
                {/* front */}
                <div className="flip-face glass-card flex flex-col items-center justify-center gap-5 rounded-3xl p-6 text-center">
                  <div
                    className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br text-white",
                      r.grad
                    )}
                    style={{ boxShadow: "0 12px 32px -6px rgba(255,107,157,0.6)" }}
                  >
                    <Icon size={30} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{r.title}</h3>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">tap to reveal</p>
                </div>
                {/* back */}
                <div
                  className={cn(
                    "flip-face flip-back flex flex-col items-center justify-center gap-4 rounded-3xl border border-white/25 bg-gradient-to-br p-6 text-center shadow-[0_20px_60px_-15px_rgba(255,59,107,0.5)]",
                    r.grad
                  )}
                >
                  <Icon size={28} className="text-white/95" />
                  <p className="text-sm font-light leading-relaxed text-white sm:text-base">{r.msg}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
