"use client";

/**
 * SCRAPBOOK STICKER — Simple animation practice
 *
 * This component uses Tailwind's hover: and animate-wiggle (defined in
 * tailwind.config.ts). The animation runs when the user hovers. This
 * is a good place to try CSS keyframes or later add Framer Motion.
 */
export function ScrapbookSticker() {
  return (
    <div className="flex justify-center mt-8">
      <span
        className="inline-block text-4xl cursor-default hover:animate-wiggle transition-transform"
        role="img"
        aria-label="Decorative sticker"
      >
        📖
      </span>
    </div>
  );
}
