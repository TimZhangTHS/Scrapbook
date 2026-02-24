"use client";

/**
 * ABOUT SECTION — Content for the About modal
 *
 * Just presentational content. You can replace with your own bio, avatar, etc.
 */
export function AboutSection() {
  return (
    <div className="space-y-4 text-sm">
      <p className="text-scrapbook-ink dark:text-scrapbook-cream">
        Replace this with your own intro: who you are, what you do, and what you&apos;re learning.
      </p>
      <ul className="list-disc list-inside space-y-1 text-scrapbook-ink/90 dark:text-scrapbook-cream/90">
        <li>Design & animation practice</li>
        <li>Web development (React, Next.js, Tailwind)</li>
        <li>This scrapbook is your playground!</li>
      </ul>
    </div>
  );
}
