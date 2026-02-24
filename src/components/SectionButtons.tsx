"use client";

/**
 * SECTION BUTTONS — Grid of section links (like sharyap.com)
 *
 * Each button opens a modal. We use React state to track which modal
 * is open (null = none). The parent passes the section id and the
 * openModal callback so we can keep modal state in the page component.
 */
import { useSound } from "@/components/providers/SoundProvider";

export type SectionId = "about" | "links" | "work" | "faq" | "contact" | "downloads" | null;

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: "about", label: "about" },
  { id: "links", label: "links" },
  { id: "work", label: "work" },
  { id: "faq", label: "faq" },
  { id: "contact", label: "contact" },
  { id: "downloads", label: "downloads" },
];

type Props = {
  openSection: SectionId;
  onOpenSection: (id: SectionId) => void;
};

export function SectionButtons({ openSection, onOpenSection }: Props) {
  const { playClick } = useSound();

  return (
    <nav className="flex flex-wrap justify-center gap-3 px-4">
      {SECTIONS.filter((s): s is { id: NonNullable<SectionId>; label: string } => s.id !== null).map(
        (section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => {
              playClick();
              onOpenSection(openSection === section.id ? null : section.id);
            }}
            className={`rounded-xl px-5 py-2.5 font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
              openSection === section.id
                ? "bg-scrapbook-accent text-scrapbook-dark dark:text-scrapbook-dark"
                : "bg-scrapbook-paper dark:bg-scrapbook-darkPaper border border-scrapbook-accent/30 hover:border-scrapbook-accent/60"
            }`}
          >
            {section.label}
          </button>
        )
      )}
    </nav>
  );
}
