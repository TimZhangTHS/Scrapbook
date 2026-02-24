"use client";

/**
 * DESKTOP TOAST — "Best on desktop" notice (like sharyap.com)
 *
 * A small overlay that appears once and can be dismissed. We use
 * animation (fade-in) and local state so it doesn't show again after
 * the user clicks "okay".
 */
import { useSound } from "@/components/providers/SoundProvider";

type Props = { onDismiss: () => void };

export function DesktopToast({ onDismiss }: Props) {
  const { playClick } = useSound();

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-4 pointer-events-none">
      <div
        className="pointer-events-auto max-w-sm rounded-xl border-2 border-scrapbook-accent/40 bg-scrapbook-paper dark:bg-scrapbook-darkPaper p-4 shadow-xl animate-slide-up"
        style={{ animationDelay: "0ms" }}
      >
        <p className="text-sm text-scrapbook-ink dark:text-scrapbook-cream">
          This scrapbook is best experienced on desktop; some features may vary on smaller screens.
        </p>
        <button
          type="button"
          onClick={() => {
            playClick();
            onDismiss();
          }}
          className="mt-3 w-full rounded-lg py-2 bg-scrapbook-accent/30 hover:bg-scrapbook-accent/50 font-medium transition-colors"
        >
          okay
        </button>
      </div>
    </div>
  );
}
