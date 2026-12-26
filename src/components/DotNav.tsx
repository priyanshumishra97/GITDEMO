import { useEffect, useState } from "react";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/utils/cn";

const ITEMS = [
  { id: "celebrate", label: "Celebration 🎉" },
  { id: "memories", label: "Memories 📸" },
  { id: "letter", label: "Love letter 💌" },
  { id: "reasons", label: "Reasons 💖" },
  { id: "surprise", label: "Surprise 🎁" },
  { id: "finale", label: "Forever 🌙" },
];

export default function DotNav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ITEMS.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
      {ITEMS.map((i) => (
        <button
          key={i.id}
          onClick={() => scrollToId(i.id)}
          aria-label={i.label}
          className="group relative flex items-center"
        >
          <span className="absolute right-6 whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-xs text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
            {i.label}
          </span>
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-all duration-300",
              active === i.id
                ? "scale-125 bg-blush-400 shadow-[0_0_12px_4px_rgba(255,107,157,0.6)]"
                : "bg-white/25 group-hover:bg-white/60"
            )}
          />
        </button>
      ))}
    </nav>
  );
}
