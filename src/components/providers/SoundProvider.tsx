"use client";

/**
 * SOUND PROVIDER (Howler.js)
 *
 * Howler.js plays audio in the browser with a simple API. We use it for
 * optional SFX (click, open modal, etc.). The provider:
 * - Keeps "sfxEnabled" in state and localStorage
 * - Exposes playClick() so any component can trigger a sound
 * - We don't load real audio files in this starter; you can add .mp3/.ogg
 *   and use new Howl({ src: ['/sounds/click.mp3'] }) to play them
 */
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type SoundContextType = {
  sfxEnabled: boolean;
  toggleSfx: () => void;
  playClick: () => void;
};

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("sfx");
    setSfxEnabled(saved === "true");
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("sfx", String(sfxEnabled));
  }, [sfxEnabled, mounted]);

  const toggleSfx = () => setSfxEnabled((prev) => !prev);

  // Lazy-load Howler only when we need to play (and when enabled)
  const playClick = useCallback(() => {
    if (!sfxEnabled || typeof window === "undefined") return;
    import("howler").then(({ Howl }) => {
      // Optional: replace with your own click.mp3 in /public/sounds/
      const sound = new Howl({
        src: ["/sounds/click.mp3"],
        volume: 0.3,
        onloaderror: () => {}, // Silently fail if file missing
      });
      sound.play();
    });
  }, [sfxEnabled]);

  return (
    <SoundContext.Provider value={{ sfxEnabled, toggleSfx, playClick }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (ctx === undefined) throw new Error("useSound must be used within SoundProvider");
  return ctx;
}
