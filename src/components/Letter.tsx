import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, MailOpen, X } from "lucide-react";
import { CONFIG } from "@/config";

type Phase = "closed" | "opening" | "reading";

const FLOATING = [
  { left: "6%", top: "18%", d: "0s", s: "text-3xl" },
  { left: "12%", top: "70%", d: "1.2s", s: "text-2xl" },
  { left: "88%", top: "24%", d: "0.6s", s: "text-3xl" },
  { left: "92%", top: "66%", d: "1.8s", s: "text-2xl" },
  { left: "78%", top: "86%", d: "2.4s", s: "text-3xl" },
  { left: "22%", top: "8%", d: "2s", s: "text-2xl" },
];

export default function Letter() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [shown, setShown] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const openNow = phase !== "closed";

  useEffect(() => {
    if (phase === "reading") {
      setShown(0);
      timer.current = setInterval(() => {
        setShown((s) => {
          if (s >= CONFIG.letter.length) {
            if (timer.current) clearInterval(timer.current);
            return s;
          }
          return s + 2;
        });
      }, 26);
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [phase]);

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => setPhase("reading"), 2000);
  };
  const close = () => {
    setPhase("closed");
    setShown(0);
  };

  return (
    <section
      id="letter"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-rose-50 via-pink-50 to-purple-100 py-24 text-rose-950 sm:py-32"
    >
      {FLOATING.map((f, i) => (
        <span
          key={i}
          aria-hidden
          className={`animate-float pointer-events-none absolute select-none text-rose-300/50 ${f.s}`}
          style={{ left: f.left, top: f.top, animationDelay: f.d }}
        >
          ❤️
        </span>
      ))}

      <div className="mx-auto max-w-4xl px-5 text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="font-script text-4xl text-berry-500 sm:text-6xl"
        >
          with all my heart
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-3 font-display text-4xl font-bold text-rose-900 sm:text-6xl"
        >
          A Special Love Letter 💌
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-sm text-rose-800/70 sm:text-base"
        >
          I wrote this just for you. Go on… open the envelope.
        </motion.p>

        {/* ---------- envelope ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-14 flex flex-col items-center"
        >
          <p className="mb-8 animate-bounce-soft text-xs font-semibold uppercase tracking-[0.35em] text-rose-400">
            {openNow ? "opening…" : "click the envelope 💌"}
          </p>

          <div
            className="relative h-[210px] w-[300px] cursor-pointer select-none sm:h-[240px] sm:w-[370px]"
            style={{ perspective: "1200px" }}
            onClick={open}
          >
            {/* envelope back */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-rose-600 to-berry-600 shadow-[0_30px_70px_-15px_rgba(229,37,92,0.55)]" />

            {/* letter sliding out */}
            <motion.div
              className="absolute left-[6%] right-[6%] top-[7%] h-[110%] rounded-lg border border-rose-100 bg-white shadow-lg"
              animate={openNow ? { y: "-108%" } : { y: 0 }}
              transition={{ duration: 1.2, delay: openNow ? 0.55 : 0, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: openNow ? 6 : 2 }}
            >
              <div className="p-4 sm:p-5">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-berry-500">
                  <Heart size={20} fill="currentColor" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-3/4 rounded bg-rose-100" />
                  <div className="h-2 w-full rounded bg-rose-100/80" />
                  <div className="h-2 w-5/6 rounded bg-rose-100/80" />
                  <div className="h-2 w-2/3 rounded bg-rose-100/60" />
                </div>
              </div>
            </motion.div>

            {/* front pocket */}
            <div
              className="absolute inset-x-0 bottom-0 h-[88%] rounded-b-xl bg-gradient-to-br from-rose-400 via-pink-500 to-rose-500 [clip-path:polygon(0_0,50%_42%,100%_0,100%_100%,0_100%)]"
              style={{ zIndex: 3 }}
            />

            {/* flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[56%] origin-top rounded-t-xl bg-gradient-to-br from-rose-500 to-berry-500 [clip-path:polygon(0_0,100%_0,50%_100%)]"
              animate={{ rotateX: openNow ? 180 : 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              style={{ zIndex: openNow ? 1 : 4, transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
            />

            {/* wax seal */}
            <motion.div
              className="absolute left-1/2 top-[44%] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-white text-lg shadow-lg"
              animate={openNow ? { scale: 0, rotate: 140 } : { scale: 1 }}
              transition={{ delay: openNow ? 0.35 : 0, duration: 0.4 }}
              style={{ zIndex: 5 }}
            >
              ❤️
            </motion.div>
          </div>

          {phase !== "closed" && (
            <button
              onClick={close}
              className="mt-10 rounded-full border border-rose-300 bg-white/60 px-6 py-2.5 text-sm font-medium text-rose-600 shadow-sm backdrop-blur transition hover:bg-white"
            >
              💌 Seal it again
            </button>
          )}
        </motion.div>
      </div>

      {/* ---------- the letter (typewriter) ---------- */}
      <AnimatePresence>
        {phase === "reading" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-night-950/80 p-4 backdrop-blur-md"
            onClick={close}
          >
            <motion.div
              initial={{ y: 70, scale: 0.9, rotate: -2 }}
              animate={{ y: 0, scale: 1, rotate: -1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 110, damping: 18 }}
              onClick={(e) => {
                e.stopPropagation();
                if (shown < CONFIG.letter.length) setShown(CONFIG.letter.length); // click to skip typing
              }}
              className="relative my-8 w-full max-w-2xl rounded-2xl border border-rose-200 bg-[#fffaf3] p-7 shadow-[0_35px_100px_-20px_rgba(255,107,157,0.55)] sm:p-12"
            >
              <button
                onClick={close}
                aria-label="close letter"
                className="absolute right-4 top-4 rounded-full bg-rose-100 p-2 text-rose-500 transition hover:rotate-90 hover:bg-rose-200"
              >
                <X size={18} />
              </button>

              <div className="mb-6 flex items-center gap-2.5 text-berry-500">
                <MailOpen size={20} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.35em]">a letter for you</span>
              </div>

              <p className="whitespace-pre-line font-script text-[1.5rem] leading-[1.85] text-rose-900 sm:text-[1.75rem]">
                {CONFIG.letter.slice(0, shown)}
                <span className="animate-blink text-berry-500">▍</span>
              </p>

              {shown >= CONFIG.letter.length && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 text-right font-script text-3xl text-berry-500 sm:text-4xl"
                >
                  {CONFIG.signature}
                </motion.p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
