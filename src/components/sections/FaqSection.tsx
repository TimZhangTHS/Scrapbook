"use client";

/**
 * FAQ SECTION — Expandable Q&A (optional)
 *
 * You could turn this into an accordion with state for "open" index.
 * For now it's a simple list.
 */
export function FaqSection() {
  const faqs = [
    { q: "What is this?", a: "A digital scrapbook + portfolio to practice design and web dev." },
    { q: "Tech stack?", a: "Next.js, React, Tailwind CSS, Howler.js." },
  ];

  return (
    <dl className="space-y-3">
      {faqs.map((faq) => (
        <div key={faq.q}>
          <dt className="font-semibold text-scrapbook-ink dark:text-scrapbook-cream">{faq.q}</dt>
          <dd className="text-sm text-scrapbook-ink/80 dark:text-scrapbook-cream/80 mt-1">{faq.a}</dd>
        </div>
      ))}
    </dl>
  );
}
