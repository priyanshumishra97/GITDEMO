import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import FxCanvas from "@/components/FxCanvas";
import Welcome from "@/components/Welcome";
import Celebration from "@/components/Celebration";
import Memories from "@/components/Memories";
import Letter from "@/components/Letter";
import Reasons from "@/components/Reasons";
import Surprise from "@/components/Surprise";
import Finale from "@/components/Finale";
import MusicButton from "@/components/MusicButton";
import DotNav from "@/components/DotNav";
import { initLenis } from "@/lib/scroll";
import { startMusic } from "@/lib/music";
import { bigCelebration } from "@/lib/fx";

type Phase = "welcome" | "transition" | "open";

export default function App() {
  const [phase, setPhase] = useState<Phase>("welcome");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    initLenis();
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  const open = () => {
    if (phase !== "welcome") return;
    setPhase("transition");
    startMusic(); // user gesture — background music is allowed to start now
    bigCelebration();
    window.setTimeout(() => setPhase("open"), 1900);
  };

  return (
    <div className="relative min-h-screen">
      {/* floating hearts & falling petals, behind everything */}
      <FxCanvas />

      {/* scroll progress bar */}
      {phase === "open" && (
        <motion.div
          className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-blush-400 via-berry-500 to-lav-400"
          style={{ scaleX }}
        />
      )}

      {/* main experience */}
      {phase !== "welcome" && (
        <main className="relative z-10">
          <Celebration />
          <Memories />
          <Letter />
          <Reasons />
          <Surprise />
          <Finale />
        </main>
      )}

      <AnimatePresence>
        {/* welcome screen */}
        {phase !== "open" && <Welcome key="welcome" onOpen={open} />}

        {/* heart-wipe transition overlay */}
        {phase === "transition" && (
          <motion.div
            key="wipe"
            className="pointer-events-none fixed inset-0 z-[55]"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, #ff8fb3, #ff3b6b 42%, #7a1b4d 72%, #2d1245 100%)",
            }}
            initial={{ clipPath: "circle(0% at 50% 45%)" }}
            animate={{ clipPath: "circle(150% at 50% 45%)" }}
            exit={{ opacity: 0, transition: { duration: 0.7, delay: 0.1 } }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          />
        )}
      </AnimatePresence>

      {phase === "open" && <DotNav />}

      {/* music toggle — only plays after a user gesture */}
      <MusicButton />
    </div>
  );
}
