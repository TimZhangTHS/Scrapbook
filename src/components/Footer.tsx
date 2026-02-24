"use client";

/**
 * FOOTER — Bottom bar with optional links
 *
 * Simple presentational footer. You can add more links or a copyright.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 right-0 py-3 px-4 border-t border-scrapbook-accent/20 bg-scrapbook-paper/80 dark:bg-scrapbook-darkPaper/90 backdrop-blur-sm">
      <div className="flex items-center justify-center gap-4 text-sm text-scrapbook-ink/70 dark:text-scrapbook-cream/70">
        <span>© {year} My Scrapbook</span>
      </div>
    </footer>
  );
}
