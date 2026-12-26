import { motion } from "framer-motion";
import { Gift } from "lucide-react";

export default function Welcome({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.section
      exit={{ opacity: 0, scale: 1.12, filter: "blur(14px)" }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden px-6"
      style={{
        background:
          "radial-gradient(900px 600px at 50% 18%, rgba(255,107,157,.20), transparent 60%), radial-gradient(700px 520px at 82% 85%, rgba(167,139,250,.18), transparent 60%), radial-gradient(700px 520px at 12% 82%, rgba(255,59,107,.15), transparent 60%)",
      }}
    >
      {/* soft vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 180px 60px rgba(10,2,20,.8)" }}
      />

      <div className="relative z-10 max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="font-script text-4xl text-blush-300 text-glow-soft sm:text-6xl"
        >
          shhh… a little surprise for you 🎀
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-8 font-display text-3xl font-semibold leading-snug text-white sm:text-5xl md:text-[3.4rem]"
        >
          “Today is not just another day…
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-4 font-display text-2xl font-bold sm:text-4xl md:text-5xl"
        >
          <span className="text-gradient-animated">
            It’s the birthday of my favourite person
          </span>{" "}
          <span className="inline-block animate-pulse-heart">❤️</span>
        </motion.p>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.1, duration: 0.7, type: "spring", stiffness: 160 }}>
          <button
            onClick={onOpen}
            className="btn-primary group relative mt-14 inline-flex items-center gap-3 rounded-full px-9 py-4 text-base font-semibold text-white sm:px-11 sm:py-5 sm:text-lg"
          >
            <span className="absolute -inset-1.5 -z-10 animate-pulse rounded-full bg-gradient-to-r from-blush-500/60 to-berry-500/60 blur-xl transition group-hover:from-blush-400 group-hover:to-berry-400" />
            <Gift className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            Open Your Surprise 🎁
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1 }}
          className="mt-10 text-[10px] uppercase tracking-[0.4em] text-white/40 sm:text-xs"
        >
          made with love, just for you
        </motion.p>
      </div>
    </motion.section>
  );
}
