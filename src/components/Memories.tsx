import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, ImagePlus, X } from "lucide-react";
import Section from "./Section";
import { cn } from "@/utils/cn";

type Slot = {
  id: string;
  kind: "slider" | "polaroid" | "collage";
  src?: string;
  caption: string;
  span?: string;
};

// 13 photo slots — pre-filled with romantic placeholders.
// Tap the little camera button on any photo to replace it with your own! 📸
const SLOTS: Slot[] = [
  { id: "s1", kind: "slider", src: "/images/mem-1.jpg", caption: "The day I knew you were my forever 🌅❤️" },
  { id: "s2", kind: "slider", src: "/images/mem-4.jpg", caption: "Under the stars, you felt like home 🌟" },
  { id: "s3", kind: "slider", src: "/images/mem-7.jpg", caption: "Every walk with you is my favorite adventure 💜" },
  { id: "s4", kind: "slider", src: "/images/mem-6.jpg", caption: "Candlelight dinners are better with you 🕯️" },
  { id: "p1", kind: "polaroid", src: "/images/mem-2.jpg", caption: "Roses are red… you're my everything 🌹" },
  { id: "p2", kind: "polaroid", src: "/images/mem-5.jpg", caption: "My heart, right in your hands 🤲" },
  { id: "p3", kind: "polaroid", src: "/images/mem-8.jpg", caption: "Letters for the days I miss you 💌" },
  { id: "p4", kind: "polaroid", src: "/images/mem-3.jpg", caption: "You light up my whole world ✨" },
  { id: "p5", kind: "polaroid", caption: "Tap to add our photo 📸" },
  { id: "c1", kind: "collage", src: "/images/mem-9.jpg", caption: "Your laugh is my favorite sound 😄❤️", span: "col-span-2 row-span-2" },
  { id: "c2", kind: "collage", src: "/images/mem-10.jpg", caption: "Sunsets & seashells with you 🐚🌊", span: "col-span-1 row-span-1" },
  { id: "c3", kind: "collage", caption: "Add a memory 📸", span: "col-span-1 row-span-1" },
  { id: "c4", kind: "collage", caption: "Add another one 💕", span: "col-span-2 row-span-1" },
];

const STORAGE_KEY = "hb-photos-v1";
const ROTATIONS = [-6, 5, -3, 7, -5];

function EditBadge({ onClick }: { onClick: (e: React.MouseEvent) => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="replace photo"
      title="Add your own photo 📸"
      className="absolute right-2 top-2 z-20 rounded-full bg-black/45 p-2 text-white opacity-70 backdrop-blur transition hover:scale-110 hover:bg-berry-500 hover:opacity-100"
    >
      <Camera size={15} />
    </button>
  );
}

function PlaceholderInner({ big }: { big?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-white/8 via-blush-500/10 to-lav-500/10 p-4 text-center">
      <ImagePlus size={big ? 36 : 26} className="text-blush-300" />
      <p className={cn("font-medium text-white/60", big ? "text-sm" : "text-xs")}>
        Tap to add our photo 📸
      </p>
    </div>
  );
}

export default function Memories() {
  const [custom, setCustom] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const targetId = useRef<string | null>(null);

  const sliderSlots = SLOTS.filter((s) => s.kind === "slider");
  const polaroidSlots = SLOTS.filter((s) => s.kind === "polaroid");
  const collageSlots = SLOTS.filter((s) => s.kind === "collage");

  const srcOf = (s: Slot) => custom[s.id] ?? s.src;

  // autoplay slider
  useEffect(() => {
    const id = setInterval(() => setSlide((p) => (p + 1) % sliderSlots.length), 4500);
    return () => clearInterval(id);
  }, [sliderSlots.length]);

  // lightbox keyboard controls
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((l) => (l === null ? l : (l + 1) % SLOTS.length));
      if (e.key === "ArrowLeft") setLightbox((l) => (l === null ? l : (l - 1 + SLOTS.length) % SLOTS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const pickFile = (id: string) => {
    targetId.current = id;
    fileRef.current?.click();
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    const id = targetId.current;
    if (!f || !id) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      setCustom((prev) => {
        const n = { ...prev, [id]: url };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(n));
        } catch {
          /* storage full — keep in memory only */
        }
        return n;
      });
    };
    reader.readAsDataURL(f);
    e.target.value = "";
  };

  const activate = (s: Slot) => {
    if (srcOf(s)) setLightbox(SLOTS.findIndex((x) => x.id === s.id));
    else pickFile(s.id);
  };

  const active = lightbox !== null ? SLOTS[lightbox] : null;
  const activeSrc = active ? srcOf(active) : undefined;

  return (
    <Section
      id="memories"
      script="our little world"
      title="Our Beautiful Memories 📸"
      subtitle="Every moment with you is a treasure I keep in my heart. Tap the little camera icon on any photo to swap in your own 💕"
    >
      {/* ---------- featured slider ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_25px_90px_-20px_rgba(255,107,157,0.45)]"
      >
        <div className="relative h-[300px] sm:h-[460px]">
          {sliderSlots.map(
            (s, i) =>
              i === slide && (
                <motion.img
                  key={s.id + (custom[s.id] ?? "")}
                  src={srcOf(s)}
                  alt={s.caption}
                  initial={{ scale: 1.18, opacity: 0.4 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 5.5, ease: "linear" }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-night-950/95 via-night-950/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.p
                key={slide}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="font-script text-3xl text-white text-glow-soft sm:text-4xl"
              >
                {sliderSlots[slide].caption}
              </motion.p>
            </AnimatePresence>
            <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-white/50">
              {slide + 1} / {sliderSlots.length}
            </p>
          </div>

          <button
            onClick={() => setSlide((p) => (p - 1 + sliderSlots.length) % sliderSlots.length)}
            aria-label="previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur transition hover:scale-110 hover:bg-berry-500"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => setSlide((p) => (p + 1) % sliderSlots.length)}
            aria-label="next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur transition hover:scale-110 hover:bg-berry-500"
          >
            <ChevronRight size={22} />
          </button>

          <div className="absolute right-5 top-4 flex gap-1.5">
            {sliderSlots.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`go to photo ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === slide ? "w-6 bg-blush-400" : "w-2 bg-white/40 hover:bg-white/70"
                )}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ---------- polaroid wall ---------- */}
      <h3 className="mt-20 text-center font-script text-4xl text-lav-300 text-glow-soft sm:text-5xl">
        pinned with love 💌
      </h3>
      <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-8">
        {polaroidSlots.map((s, i) => {
          const src = srcOf(s);
          const rot = ROTATIONS[i % ROTATIONS.length];
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 70, rotate: rot - 10, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, rotate: rot, scale: 1 }}
              whileHover={{ rotate: 0, scale: 1.07, y: -8, zIndex: 20 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, type: "spring", stiffness: 90 }}
              onClick={() => activate(s)}
              className="group relative w-44 cursor-pointer rounded-[4px] bg-white p-2.5 pb-3 shadow-[0_20px_55px_-12px_rgba(0,0,0,0.65)] sm:w-52"
            >
              <div className="tape" />
              <div className="relative aspect-square overflow-hidden rounded-[2px] bg-rose-100">
                {src ? (
                  <img
                    src={src}
                    alt={s.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                ) : (
                  <PlaceholderInner />
                )}
                <EditBadge onClick={(e) => { e.stopPropagation(); pickFile(s.id); }} />
              </div>
              <p className="min-h-[2.6rem] pt-2 text-center font-script text-xl leading-tight text-rose-700">
                {src ? s.caption : s.caption}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* ---------- collage ---------- */}
      <h3 className="mt-20 text-center font-script text-4xl text-blush-300 text-glow-soft sm:text-5xl">
        our story in frames 🌸
      </h3>
      <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:grid-cols-4 sm:gap-4">
        {collageSlots.map((s, i) => {
          const src = srcOf(s);
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              onClick={() => activate(s)}
              className={cn(
                "group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5",
                s.span
              )}
            >
              {src ? (
                <>
                  <img
                    src={src}
                    alt={s.caption}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-950/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                  <p className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-white sm:bottom-3.5 sm:left-4 sm:text-sm">
                    {s.caption}
                  </p>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 border-2 border-dashed border-blush-400/40" />
                  <PlaceholderInner big />
                  <p className="absolute bottom-2.5 left-3 right-3 text-center text-xs font-medium text-white/70">
                    {s.caption}
                  </p>
                </>
              )}
              <EditBadge onClick={(e) => { e.stopPropagation(); pickFile(s.id); }} />
            </motion.div>
          );
        })}
      </div>

      {/* hidden file input for photo uploads */}
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />

      {/* ---------- lightbox ---------- */}
      <AnimatePresence>
        {active && activeSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-night-950/85 p-4 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="close"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition hover:rotate-90 hover:bg-berry-500"
            >
              <X size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l === null ? l : (l - 1 + SLOTS.length) % SLOTS.length)); }}
              aria-label="previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:scale-110 hover:bg-berry-500 sm:left-6"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((l) => (l === null ? l : (l + 1) % SLOTS.length)); }}
              aria-label="next"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:scale-110 hover:bg-berry-500 sm:right-6"
            >
              <ChevronRight size={24} />
            </button>

            <motion.figure
              key={active.id + activeSrc}
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeSrc}
                alt={active.caption}
                className="mx-auto max-h-[70vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain shadow-[0_30px_90px_-20px_rgba(255,107,157,0.5)]"
              />
              <figcaption className="mt-5 text-center">
                <p className="font-script text-3xl text-blush-300 text-glow-soft sm:text-4xl">{active.caption}</p>
                <p className="mt-2 text-xs text-white/50">
                  {lightbox! + 1} / {SLOTS.length} · use ← → keys to browse · tap 📸 on any photo to make it yours
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
