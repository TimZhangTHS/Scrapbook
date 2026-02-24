"use client";

/**
 * HEADER — Top bar with theme + SFX toggles
 *
 * Uses the custom hooks we defined in ThemeProvider and SoundProvider.
 * Tailwind: we use dark: to style for dark mode; the class on <html>
 * controls which variant is active.
 */
import { useTheme } from "@/components/providers/ThemeProvider";
import { useSound } from "@/components/providers/SoundProvider";

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  const { sfxEnabled, toggleSfx, playClick } = useSound();

  const handleThemeClick = () => {
    playClick();
    toggleTheme();
  };

  const handleSfxClick = () => {
    toggleSfx();
  };
      <h1 className="font-display text-lg font-semibold text-scrapbook-ink dark:text-scrapbook-cream">
        my scrapbook
      </h1>

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-scrapbook-paper/80 dark:bg-scrapbook-darkPaper/90 backdrop-blur-sm border-b border-scrapbook-accent/20">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleThemeClick}
          className="rounded-lg px-3 py-1.5 text-sm bg-scrapbook-accent/20 dark:bg-scrapbook-accent/30 hover:bg-scrapbook-accent/40 transition-colors"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? "☀️ light" : "🌙 dark"}
        </button>
        <button
          type="button"
          onClick={handleSfxClick}
          className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
            sfxEnabled
              ? "bg-scrapbook-accent/30 dark:bg-scrapbook-accent/40"
              : "bg-black/5 dark:bg-white/10 opacity-70"
          }`}
          aria-label={sfxEnabled ? "Turn off sound effects" : "Turn on sound effects"}
        >
          sfx {sfxEnabled ? "on" : "off"}
        </button>
      </div>
    </header>
  );
}
