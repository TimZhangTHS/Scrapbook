"use client";

/**
 * MODAL — Reusable overlay with close button
 *
 * We use a fixed overlay that covers the viewport. Clicking the backdrop
 * or the [x] button closes the modal. We use React's useEffect to add
 * body overflow hidden when open (so the page doesn't scroll behind the modal)
 * and to listen for Escape key.
 */
import { useEffect } from "react";
import { useSound } from "@/components/providers/SoundProvider";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export function Modal({ isOpen, onClose, title, children }: Props) {
  const { playClick } = useSound();

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playClick();
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-scrapbook-paper dark:bg-scrapbook-darkPaper border-2 border-scrapbook-accent/40 shadow-xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 p-4 border-b border-scrapbook-accent/20 bg-scrapbook-paper dark:bg-scrapbook-darkPaper z-10">
          <h2 id="modal-title" className="font-display text-xl font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => {
              playClick();
              onClose();
            }}
            className="rounded-lg p-2 hover:bg-scrapbook-accent/20 transition-colors text-lg leading-none"
            aria-label="Close"
          >
            [×]
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
