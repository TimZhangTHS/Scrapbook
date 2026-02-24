"use client";

/**
 * CONTACT SECTION — Email / CTA
 *
 * mailto: links open the user's default email client.
 */
export function ContactSection() {
  return (
    <div className="space-y-4 text-sm">
      <p className="text-scrapbook-ink dark:text-scrapbook-cream">
        Say hi! Replace with your real email.
      </p>
      <a
        href="mailto:you@example.com"
        className="inline-block rounded-lg px-4 py-2 bg-scrapbook-accent text-scrapbook-dark font-medium hover:opacity-90 transition-opacity"
      >
        Send email
      </a>
    </div>
  );
}
