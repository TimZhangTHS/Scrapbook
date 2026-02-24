"use client";

/**
 * WORK SECTION — Projects / portfolio items
 *
 * You can later add images with next/image and link to project pages
 * or external demos.
 */
export function WorkSection() {
  const projects = [
    { title: "This scrapbook", desc: "Learning Next.js, React, Tailwind, and Howler.js." },
    { title: "Your next project", desc: "Add your own projects here." },
  ];

  return (
    <div className="space-y-4">
      {projects.map((p) => (
        <div
          key={p.title}
          className="p-3 rounded-lg border border-scrapbook-accent/30 bg-scrapbook-cream/50 dark:bg-scrapbook-dark/50"
        >
          <h3 className="font-display font-semibold">{p.title}</h3>
          <p className="text-sm text-scrapbook-ink/80 dark:text-scrapbook-cream/80 mt-1">{p.desc}</p>
        </div>
      ))}
    </div>
  );
}
