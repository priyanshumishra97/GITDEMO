import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { musicState, startMusic, toggleMute, type MusicState } from "@/lib/music";

export default function MusicButton() {
  const [state, setState] = useState<MusicState>(musicState());

  const onClick = () => {
    if (!state.playing) {
      startMusic(); // user gesture — audio is allowed to start here
      setState({ playing: true, muted: false });
    } else {
      const m = toggleMute();
      setState({ playing: true, muted: m });
    }
  };

  const audible = state.playing && !state.muted;

  return (
    <div className="group fixed bottom-5 right-5 z-[80] flex items-center gap-3">
      <span className="pointer-events-none rounded-full bg-white/10 px-3 py-1.5 text-xs text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
        {audible ? "romantic music playing 🎵" : state.playing ? "muted 🔇" : "tap for music 🎵"}
      </span>
      <button
        onClick={onClick}
        aria-label="toggle background music"
        className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_0_30px_-5px_rgba(255,107,157,0.7)] backdrop-blur-xl transition hover:scale-110 hover:bg-white/20 active:scale-95"
      >
        {audible ? <Volume2 size={22} /> : <VolumeX size={22} />}
        {audible && (
          <span className="absolute -right-1 -top-1 flex h-5 items-end gap-[2px] rounded-full bg-berry-500 px-[5px] pb-[5px] pt-[6px] shadow">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-[2.5px] origin-bottom animate-eq rounded-full bg-white"
                style={{ height: 8, animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </span>
        )}
      </button>
    </div>
  );
}
