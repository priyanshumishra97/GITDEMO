import { Fragment, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "@/config";

function nextBirthday(): Date {
  const now = new Date();
  const y = now.getFullYear();
  let t = new Date(y, CONFIG.birthdayMonth - 1, CONFIG.birthdayDay, 0, 0, 0);
  if (t.getTime() <= now.getTime()) {
    t = new Date(y + 1, CONFIG.birthdayMonth - 1, CONFIG.birthdayDay, 0, 0, 0);
  }
  return t;
}

export default function Countdown() {
  const target = useMemo(nextBirthday, []);
  const isToday = useMemo(() => {
    const n = new Date();
    return n.getMonth() === CONFIG.birthdayMonth - 1 && n.getDate() === CONFIG.birthdayDay;
  }, []);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target.getTime() - now);
  const tiles = [
    { label: "days", val: Math.floor(diff / 86400000) },
    { label: "hours", val: Math.floor(diff / 3600000) % 24 },
    { label: "minutes", val: Math.floor(diff / 60000) % 60 },
    { label: "seconds", val: Math.floor(diff / 1000) % 60 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8 }}
      className="mt-10 flex flex-col items-center gap-4"
    >
      <p className="text-[11px] uppercase tracking-[0.4em] text-white/50 sm:text-xs">
        {isToday ? "🎉 today is the day 🎉" : "counting down to your next birthday"}
      </p>
      {isToday ? (
        <p className="font-script text-4xl text-gold-300 text-glow-soft sm:text-6xl">
          Today is YOUR day! 🎂❤️
        </p>
      ) : (
        <div className="flex items-start gap-2 sm:gap-3">
          {tiles.map((t) => (
            <Fragment key={t.label}>
              <div className="glass-card min-w-[62px] rounded-2xl px-3 py-3 text-center sm:min-w-[86px] sm:px-4 sm:py-4">
                <div className="font-display text-2xl font-bold tabular-nums text-white text-glow-soft sm:text-4xl">
                  {String(t.val).padStart(2, "0")}
                </div>
                <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/50 sm:text-[11px]">
                  {t.label}
                </div>
              </div>
              {t.label !== "seconds" && (
                <span className="animate-pulse-heart pt-2 text-xl text-blush-400 sm:pt-3 sm:text-3xl">:</span>
              )}
            </Fragment>
          ))}
        </div>
      )}
    </motion.div>
  );
}
