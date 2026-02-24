"use client";

/**
 * DOWNLOADS SECTION — Freebies / resources
 *
 * Link to PDFs, wallpapers, or other files in /public.
 */
export function DownloadsSection() {
  return (
    <div className="space-y-4 text-sm">
      <p className="text-scrapbook-ink dark:text-scrapbook-cream">
        Add links to things you want to share: resumes, stickers, wallpapers, etc. Put files in{" "}
        <code className="bg-black/10 dark:bg-white/10 px-1 rounded">/public</code> and link to them
        with <code className="bg-black/10 dark:bg-white/10 px-1 rounded">/filename.pdf</code>.
      </p>
    </div>
  );
}
