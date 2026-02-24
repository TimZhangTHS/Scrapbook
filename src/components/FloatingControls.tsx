"use client";

import Image from "next/image";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSound } from "@/components/providers/SoundProvider";

export function FloatingControls() {
  const { isDark, toggleTheme } = useTheme();
  const { sfxEnabled, toggleSfx, playClick } = useSound();

  return (
    <div className="fixed top-3 right-3 z-50 flex items-center gap-2">
      <button
        type="button"
        onClick={() => { playClick(); toggleTheme(); }}
        className="rounded-lg p-1.5 hover:opacity-70 transition-opacity"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        <Image
          src={isDark ? "/moon.png": "/sun.png" }
          alt={isDark ? "light mode" : "dark mode"}
          width={56}
          height={56}
        />
      </button>
      <button
        type="button"
        onClick={toggleSfx}
        className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
          sfxEnabled
            ? "bg-scrapbook-accent/30 dark:bg-scrapbook-accent/40"
            : "bg-black/5 dark:bg-white/10 opacity-70"
        }`}
      >
        sfx {sfxEnabled ? "on" : "off"}
      </button>
    </div>
  );
}
