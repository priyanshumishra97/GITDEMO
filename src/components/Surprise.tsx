import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart, RotateCcw } from "lucide-react";
import Section from "./Section";
import { confettiBurst, heartBurst } from "@/lib/fx";

export default function Surprise() {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const openBox = () => {
    if (open) return;
    setOpen(true);
    const rect = boxRef.current?.getBoundingClientRect();
    const x = rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5;
    const y = rect ? (rect.top + rect.height / 2) / window.innerHeight : 0.5;
    setTimeout(() => {
      heartBurst(x, y, 100);
      confettiBurst(x, y, 90);
    }, 380);
    setTimeout(() => heartBurst(x, Math.max(0.1, y - 0.06), 55), 850);
    setTimeout(() => confettiBurst(x, y, 70), 1250);
  };

  // a few extra heart puffs while open
  useEffect(() => {
    if (!open) return;
    let n = 0;
    const id = setInterval(() => {
      n++;
      const rect = boxRef.current?.getBoundingClientRect();
      if (rect) {
        heartBurst(
          (rect.left + rect.width / 2 + (Math.random() * 180 - 90)) / window.innerWidth,
          (rect.top + Math.random() * 90) / window.innerHeight,
          22
        );
      }
      if (n > 7) clearInterval(id);
    }, 900);
    return () => clearInterval(id);
  }, [open]);

  return (
    <Section
      id="surprise"
      script="one last thing…"
      title="A Special Surprise 🎁"
      subtitle="I saved the best for last. Go on… tap the gift box!"
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* gift box */}
          <div
            ref={boxRef}
            onClick={openBox}
            className="group relative mt-8 h-44 w-40 cursor-pointer select-none sm:w-48"
            role="button"
            aria-label="open the surprise gift"
          >
            {!open && (
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="absolute -inset-7 -z-10 rounded-full bg-blush-500/25 blur-2xl"
              />
            )}

            {/* lid (flies off when opened) */}
            <AnimatePresence>
              {!open && (
                <motion.div
                  key="lid"
                  exit={{ y: -240, x: 110, rotate: -38, opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.34, 1.25, 0.64, 1] }}
                  className="absolute -top-7 left-[-10px] right-[-10px] z-20"
                >
                  <div className="relative h-11 rounded-lg bg-gradient-to-b from-rose-400 to-berry-600 shadow-lg transition group-hover:brightness-110">
                    <div className="absolute inset-y-0 left-1/2 w-9 -translate-x-1/2 bg-gradient-to-b from-amber-200 via-gold-300 to-amber-400" />
                    {/* bow */}
                    <div className="absolute -top-[22px] left-1/2 flex -translate-x-1/2 items-center">
                      <div className="h-5 w-8 -rotate-[32deg] rounded-[50%] border-4 border-amber-300 bg-amber-200/90" />
                      <div className="h-5 w-8 rotate-[32deg] rounded-[50%] border-4 border-amber-300 bg-amber-200/90" />
                      <div className="absolute h-4 w-4 rounded-full bg-amber-400 shadow" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* box body */}
            <motion.div
              animate={open ? { scale: [1, 1.14, 1] } : {}}
              transition={{ duration: 0.8 }}
              className="absolute inset-x-0 bottom-0 h-32 rounded-b-2xl rounded-t-md bg-gradient-to-br from-rose-500 via-berry-500 to-berry-600 shadow-[0_25px_70px_-10px_rgba(255,59,107,0.75)]"
            >
              <div className="absolute inset-y-0 left-1/2 w-9 -translate-x-1/2 bg-gradient-to-b from-amber-200 via-gold-300 to-amber-400 shadow-inner" />
              <div className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 bg-gradient-to-r from-amber-200 via-gold-300 to-amber-400" />
              <div className="absolute inset-0 rounded-b-2xl rounded-t-md bg-gradient-to-br from-white/25 via-transparent to-black/20" />
            </motion.div>

            {!open && (
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-white/70">
                <Gift className="h-6 w-6 animate-bounce-soft" />
              </div>
            )}
          </div>

          <p className="mt-6 text-[11px] uppercase tracking-[0.35em] text-white/50">
            {open ? "it's open! 💝" : "tap the gift to open it"}
          </p>
        </motion.div>

        {/* revealed message */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 130, damping: 14, delay: 0.55 }}
              className="glass-card relative mt-12 max-w-xl rounded-[2rem] border border-blush-300/40 bg-white/10 p-8 text-center shadow-[0_0_90px_-10px_rgba(255,107,157,0.65)] backdrop-blur-xl sm:p-12"
            >
              <motion.div
                animate={{ scale: [1, 1.28, 1] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blush-400 to-berry-500 text-white shadow-lg"
              >
                <Heart size={30} fill="currentColor" />
              </motion.div>
              <p className="font-display text-2xl font-semibold text-white text-glow sm:text-4xl">
                “My biggest gift is having you in my life.”
              </p>
              <p className="mt-4 font-script text-3xl text-blush-300 sm:text-4xl">
                ❤️ every day with you is a present 🎀
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {open && (
          <button
            onClick={() => setOpen(false)}
            className="glass-card mt-8 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm text-white/85 transition hover:bg-white/15"
          >
            <RotateCcw size={16} />
            Wrap it up again
          </button>
        )}
      </div>
    </Section>
  );
}
