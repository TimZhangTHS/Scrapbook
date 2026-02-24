"use client";

/**
 * LINKS SECTION — Social / external links
 *
 * Use next/link for internal routes and <a target="_blank"> for external.
 * rel="noopener noreferrer" is good practice for external links.
 */
const LINKS = [
  { href: "https://github.com", label: "GitHub" },
  { href: "https://twitter.com", label: "Twitter" },
  { href: "https://linkedin.com", label: "LinkedIn" },
];

export function LinksSection() {
  return (
    <ul className="space-y-2">
      {LINKS.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-scrapbook-accent hover:underline"
          >
            {link.label} →
          </a>
        </li>
      ))}
    </ul>
  );
}
